// Integration tests: need a migrated PostgreSQL database (settings in .env).
process.env.NODE_ENV = 'test';
const { test, after } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('../app');
const { user } = require('../db/models');

const stamp = Date.now();
const emails = [`a${stamp}@test.dev`, `b${stamp}@test.dev`, `c${stamp}@test.dev`];
const account = (email) => ({ name: 'Tester', email, password: 'password123' });

after(async () => {
  await user.destroy({ where: { email: emails } });
  await app.close();
});

test('register, notes, search and access rules', async () => {
  const author = request.agent(app);
  const other = request.agent(app);

  const registered = await author.post('/api/register').send(account(emails[0])).expect(200);
  assert.strictEqual(registered.body.password, undefined);
  await request(app).post('/api/register').send(account(emails[0])).expect(409);
  await request(app).post('/api/login').send({ email: emails[0], password: 'wrong' }).expect(401);
  await request(app).post('/api/posts').send({ title: 't', body: 'b' }).expect(401);
  await author.post('/api/posts').send({ title: ' ', body: 'b' }).expect(400);

  const { body: note } = await author.post('/api/posts').send({ title: `Find ${stamp}`, body: '100% text' }).expect(201);
  const found = await request(app).get(`/api/posts?q=${stamp}`).expect(200);
  assert.strictEqual(found.body.total, 1);
  assert.strictEqual(found.body.items[0].user.name, 'Tester');

  await other.post('/api/register').send(account(emails[1])).expect(200);
  await other.put(`/api/posts/${note.id}`).send({ title: 'x', body: 'y' }).expect(403);
  await other.delete(`/api/posts/${note.id}`).expect(403);

  await author.put(`/api/posts/${note.id}`).send({ title: 'New', body: 'Body' }).expect(200);
  await author.delete(`/api/posts/${note.id}`).expect(204);
  await request(app).get(`/api/posts/${note.id}`).expect(404);
  await request(app).get('/api/posts/abc').expect(404);

  await author.post('/api/logout').expect(204);
  const me = await author.get('/api/auth').expect(200);
  assert.strictEqual(me.body, null);
});

test('input limits and email case', async () => {
  const register = (extra) => request(app).post('/api/register').send({ ...account(emails[2]), ...extra });
  await register({ name: 'x'.repeat(101) }).expect(400);
  await register({ password: 'a'.repeat(73) }).expect(400);
  const both = await Promise.all([register(), register()]);
  assert.deepStrictEqual(both.map((r) => r.status).sort(), [200, 409]);
  await request(app).post('/api/login').send({ email: emails[2].toUpperCase(), password: 'password123' }).expect(200);
});
