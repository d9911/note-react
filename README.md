# Notes

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![React](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
[![Check](https://github.com/d9911/note-react/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/note-react/actions/workflows/check.yml)

Full-stack notes app: React and Redux on the client, Express and PostgreSQL on the server. Started in 2022 as a study project, then updated.

![Notes](docs/screenshot.png)

## Features

- Registration and login with hashed passwords and server-side sessions.
- Create, edit and delete notes; only the author can change a note.
- Search by title and text, newest first, "Show more" pagination.
- Responsive layout.

## Run locally

Requires Node.js 22+ and PostgreSQL. All commands run from the repository root.

```bash
npm run setup
# Fill in the database values in server/.env after setup.
npm run db
npm run seed
npm run dev
```

Fill in the database values in `server/.env` after `setup`.

`make` is optional: every command also works as `npm run <name>` (Windows has no `make` out of the box).

Then open http://localhost:3000. Demo account after seeding: `m@m.mm` / `123` (local use only).

## Production

Build the client, then start the server with `NODE_ENV=production` and a long random `SECRET`; it serves both the API and the site. Secure cookies need HTTPS (behind a proxy set `TRUST_PROXY=1`).

```bash
npm run build
npm start
```

## Tests

```bash
npm test
```

Tests use the database from `.env` and remove the accounts they create.

## API

| Method | Path |
| --- | --- |
| GET | `/api/auth` |
| POST | `/api/register, /api/login, /api/logout` |
| GET | `/api/posts?q=&page=` |
| GET | `/api/posts/:id` |
| POST | `/api/posts` |
| PUT, DELETE | `/api/posts/:id` |

## Stack

React 19, Redux Toolkit, React Router 7, Vite, Express 5, Sequelize, PostgreSQL, express-session, bcrypt, Helmet.

## Author

Denis Gutsuliak ([d9911.org](https://d9911.org/))
