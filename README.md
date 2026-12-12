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

## Run in containers

Only Podman (or Docker) with Compose is needed: no Node.js or PostgreSQL on the computer.

```bash
podman compose up --build -d
podman compose exec app npm run db:seed
```

Open http://localhost:3000. Stop with `podman compose down` (data is kept; `down -v` deletes it). Demo data is added once. For Docker replace `podman` with `docker`.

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

## Commands

`make` shows the same list. Without `make` use the command in the second column.

| Command | Command without make | What it does |
| --- | --- | --- |
| `make setup` | `npm run setup` | install server and client packages, create server/.env |
| `make setup-server` | `npm ci --prefix server` | install server packages only |
| `make setup-client` | `npm ci --prefix client` | install client packages only |
| `make env` | `npm run env` | create server/.env if it is missing |
| `make db` | `npm run db` | create the database and apply migrations |
| `make db-create` | `npm run db:create --prefix server` | create the database only |
| `make db-migrate` | `npm run db:migrate --prefix server` | apply migrations only |
| `make seed` | `npm run seed` | add demo data, run once |
| `make dev` | `npm run dev` | run server and client |
| `make dev-server` | `npm run dev --prefix server` | run the server only |
| `make dev-client` | `npm run dev --prefix client` | run the client only |
| `make test` | `npm run test` | API tests |
| `make lint` | `npm run lint` | check the client code |
| `make build` | `npm run build` | build the client |
| `make preview` | `npm run preview --prefix client` | preview the built client |
| `make start` | `npm run start` | run the server |
| `make podman-up` | `podman compose up --build -d` | build and start app and database |
| `make podman-seed` | `podman compose exec app npm run db:seed` | add demo data, run once |
| `make podman-logs` | `podman compose logs -f app` | show application logs |
| `make podman-ps` | `podman compose ps` | list containers |
| `make podman-down` | `podman compose down` | stop containers, data is kept |
| `make podman-clean` | `npm run podman:clean` | remove containers, images and database of this project |
| `make docker-up` | `docker compose up --build -d` | build and start app and database |
| `make docker-seed` | `docker compose exec app npm run db:seed` | add demo data, run once |
| `make docker-logs` | `docker compose logs -f app` | show application logs |
| `make docker-ps` | `docker compose ps` | list containers |
| `make docker-down` | `docker compose down` | stop containers, data is kept |
| `make docker-clean` | `npm run docker:clean` | remove containers, images and database of this project |
| `make clean` | `node scripts/clean.mjs` | remove node_modules and the client build |
| `make clean-all` | `npm run clean`, `podman:clean`, `docker:clean` | clean, podman-clean and docker-clean together |
| `make db-drop` | `npm run db:drop` | DELETE the local PostgreSQL database |

## Cleanup

After trying the project, `make clean-all` removes its `node_modules`, build, containers, images and container database. `server/.env`, base images (node, postgres) and the engine build cache stay. A database created in your local PostgreSQL is removed only by `make db-drop`.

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
