require('dotenv').config({ quiet: true });
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
const { rateLimit } = require('express-rate-limit');
const session = require('express-session');
const PgStore = require('connect-pg-simple')(session);
const { Pool } = require('pg');
const { Op } = require('sequelize');
const { user, post, sequelize } = require('./db/models');
const config = require('./db/database')[process.env.NODE_ENV || 'development'];
const Bcrypt = require('./utils/bcrypt');

const isProduction = process.env.NODE_ENV === 'production';
if (isProduction && !process.env.SECRET) throw new Error('SECRET is required in production');

const app = express();
const pool = new Pool({
  user: config.username,
  password: config.password,
  database: config.database,
  host: config.host,
  port: config.port,
});

// Behind a reverse proxy that terminates HTTPS set TRUST_PROXY=1
if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY));
app.use(helmet());
app.use(express.json({ limit: '50kb' }));
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));
app.use('/api', session({
  name: 'cook',
  secret: process.env.SECRET || 'dev-only-secret',
  store: new PgStore({ pool, createTableIfMissing: true }),
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProduction && process.env.COOKIE_SECURE !== 'false',
    maxAge: 1000 * 60 * 60 * 24,
  },
  resave: false,
  saveUninitialized: false,
}));

// Never send the password hash to the client
const publicUser = ({ id, name, email }) => ({ id, name, email });
const withAuthor = { model: user, attributes: ['id', 'name'] };
const text = (value) => (typeof value === 'string' ? value.trim() : '');
const fail = (res, status, error) => res.status(status).json({ error });

const requireAuth = (req, res, next) => (
  req.session.userId ? next() : fail(res, 401, 'Sign in first')
);

// A new session id on sign in protects from session fixation
const signIn = (req, res, account) => req.session.regenerate((error) => {
  if (error) return fail(res, 500, 'Could not sign in');
  req.session.userId = account.id;
  return res.json(publicUser(account));
});

// Emails saved before may contain capital letters
const findByEmail = (email) => user.findOne({
  where: sequelize.where(sequelize.fn('lower', sequelize.col('email')), email),
});

const authLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  skip: () => process.env.NODE_ENV === 'test',
  message: { error: 'Too many attempts, try again later' },
});

app.get('/api/auth', async (req, res) => {
  const account = req.session.userId && await user.findByPk(req.session.userId);
  res.json(account ? publicUser(account) : null);
});

app.post('/api/register', authLimit, async (req, res) => {
  const name = text(req.body?.name);
  const email = text(req.body?.email).toLowerCase();
  const password = req.body?.password;
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return fail(res, 400, 'Enter a name and a valid email');
  if (name.length > 100 || email.length > 254) return fail(res, 400, 'Name or email is too long');
  if (typeof password !== 'string' || password.length < 8) return fail(res, 400, 'Password must be at least 8 characters');
  // bcrypt reads only the first 72 bytes
  if (Buffer.byteLength(password) > 72) return fail(res, 400, 'Password is too long');
  const taken = () => fail(res, 409, 'This email is already registered');
  if (await findByEmail(email)) return taken();
  let account;
  try {
    account = await user.create({ name, email, password: await Bcrypt.hash(password) });
  } catch (error) {
    // the same email was registered a moment ago
    if (error.name === 'SequelizeUniqueConstraintError') return taken();
    throw error;
  }
  return signIn(req, res, account);
});

app.post('/api/login', authLimit, async (req, res) => {
  const email = text(req.body?.email).toLowerCase();
  const password = req.body?.password;
  const account = email && await findByEmail(email);
  if (!account || typeof password !== 'string' || !await Bcrypt.compare(password, account.password)) {
    return fail(res, 401, 'Wrong email or password');
  }
  return signIn(req, res, account);
});

app.post('/api/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('cook');
    res.sendStatus(204);
  });
});

// Checks that :id is a number and the post exists
const findPost = async (req, res, next) => {
  const id = Number(req.params.id);
  req.post = Number.isInteger(id) && id > 0 && id < 2 ** 31
    ? await post.findByPk(id, { include: withAuthor })
    : null;
  return req.post ? next() : fail(res, 404, 'Note not found');
};

const onlyAuthor = (req, res, next) => (
  req.post.user_id === req.session.userId ? next() : fail(res, 403, 'This is not your note')
);

const readPost = (req, res, next) => {
  const title = text(req.body?.title);
  const body = text(req.body?.body);
  if (!title || !body) return fail(res, 400, 'Title and text are required');
  if (title.length > 255 || body.length > 10000) return fail(res, 400, 'The note is too long');
  req.note = { title, body };
  return next();
};

// GET /api/posts?q=word&offset=12 — newest first
app.get('/api/posts', async (req, res) => {
  const limit = 12;
  const offset = Math.min(Math.max(parseInt(req.query.offset, 10) || 0, 0), 1000000);
  const q = text(req.query.q).slice(0, 100).replace(/[\\%_]/g, '\\$&');
  const where = q
    ? { [Op.or]: [{ title: { [Op.iLike]: `%${q}%` } }, { body: { [Op.iLike]: `%${q}%` } }] }
    : {};
  const { rows, count } = await post.findAndCountAll({
    where,
    include: withAuthor,
    order: [['createdAt', 'DESC'], ['id', 'DESC']],
    limit,
    offset,
  });
  res.json({ items: rows, total: count });
});

app.get('/api/posts/:id', findPost, (req, res) => res.json(req.post));

app.post('/api/posts', requireAuth, readPost, async (req, res) => {
  const { id } = await post.create({ ...req.note, user_id: req.session.userId });
  res.status(201).json(await post.findByPk(id, { include: withAuthor }));
});

app.put('/api/posts/:id', requireAuth, findPost, onlyAuthor, readPost, async (req, res) => {
  res.json(await req.post.update(req.note));
});

app.delete('/api/posts/:id', requireAuth, findPost, onlyAuthor, async (req, res) => {
  await req.post.destroy();
  res.sendStatus(204);
});

app.use('/api', (req, res) => fail(res, 404, 'Not found'));

// Production: the same server gives out the built client
const dist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('/{*splat}', (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

// Express 5 passes errors of async handlers here
app.use((error, req, res, next) => {
  const status = error.status || 500;
  if (status === 500) console.error(error);
  if (res.headersSent) return next(error);
  return fail(res, status, status === 500 ? 'Server error' : 'Bad request');
});

app.close = () => Promise.all([pool.end(), sequelize.close()]);

if (require.main === module) {
  const port = Number(process.env.PORT) || 3003;
  app.listen(port, () => console.log(`Server: http://localhost:${port}`));
}

module.exports = app;
