# Notes

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![React](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
[![Check](https://github.com/d9911/note-react/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/note-react/actions/workflows/check.yml)

Full-stack приложение для заметок: React и Redux на клиенте, Express и PostgreSQL на сервере. Начато в 2022 году как учебный проект, затем обновлено.

![Notes](docs/screenshot.png)

## Возможности

- Регистрация и вход: пароли хранятся в виде хеша, сессии — на сервере.
- Создание, редактирование и удаление заметок; менять заметку может только автор.
- Поиск по заголовку и тексту, сначала новые, постраничная загрузка.
- Адаптивная вёрстка.

## Запуск в контейнерах

Нужен только Podman (или Docker) с Compose: Node.js и PostgreSQL на компьютер ставить не надо.

```bash
podman compose up --build -d
podman compose exec app npm run db:seed
```

Откройте http://localhost:3000. Остановка: `podman compose down` (данные сохраняются, `down -v` удаляет их). Демо-данные добавляются один раз. Для Docker замените `podman` на `docker`.

## Локальный запуск

Нужны Node.js 22+ и PostgreSQL. Все команды запускаются из корня репозитория.

```bash
npm run setup
# После setup заполните параметры базы в server/.env.
npm run db
npm run seed
npm run dev
```

После `setup` заполните параметры базы в `server/.env`.

`make` необязателен: каждая команда работает и как `npm run <имя>` (в Windows `make` по умолчанию нет).

Затем откройте http://localhost:3000. Демо-аккаунт после заполнения базы: `m@m.mm` / `123` (только для локального запуска).

## Продакшен

Соберите клиент и запустите сервер с `NODE_ENV=production` и длинным случайным `SECRET`: он отдаёт и API, и сайт. Защищённым cookie нужен HTTPS (за прокси задайте `TRUST_PROXY=1`).

```bash
npm run build
npm start
```

## Тесты

```bash
npm test
```

Тесты используют базу из `.env` и удаляют созданные ими аккаунты.

## Команды

`make` без аргументов показывает тот же список. Без `make` выполняйте команду из второго столбца.

| Команда | Без make | Что делает |
| --- | --- | --- |
| `make setup` | `npm run setup` | установить пакеты сервера и клиента, создать server/.env |
| `make setup-server` | `npm ci --prefix server` | только пакеты сервера |
| `make setup-client` | `npm ci --prefix client` | только пакеты клиента |
| `make env` | `npm run env` | создать server/.env, если его нет |
| `make db` | `npm run db` | создать базу и применить миграции |
| `make db-create` | `npm run db:create --prefix server` | только создать базу |
| `make db-migrate` | `npm run db:migrate --prefix server` | только применить миграции |
| `make seed` | `npm run seed` | добавить демо-данные, один раз |
| `make dev` | `npm run dev` | запустить сервер и клиент |
| `make dev-server` | `npm run dev --prefix server` | только сервер |
| `make dev-client` | `npm run dev --prefix client` | только клиент |
| `make test` | `npm run test` | тесты API |
| `make lint` | `npm run lint` | проверить код клиента |
| `make build` | `npm run build` | собрать клиент |
| `make preview` | `npm run preview --prefix client` | просмотр собранного клиента |
| `make start` | `npm run start` | запустить сервер |
| `make podman-up` | `podman compose up --build -d` | собрать и запустить приложение и базу |
| `make podman-seed` | `podman compose exec app npm run db:seed` | добавить демо-данные, один раз |
| `make podman-logs` | `podman compose logs -f app` | логи приложения |
| `make podman-ps` | `podman compose ps` | список контейнеров |
| `make podman-down` | `podman compose down` | остановить контейнеры, данные сохраняются |
| `make podman-clean` | `npm run podman:clean` | удалить контейнеры, образы и базу этого проекта |
| `make docker-up` | `docker compose up --build -d` | собрать и запустить приложение и базу |
| `make docker-seed` | `docker compose exec app npm run db:seed` | добавить демо-данные, один раз |
| `make docker-logs` | `docker compose logs -f app` | логи приложения |
| `make docker-ps` | `docker compose ps` | список контейнеров |
| `make docker-down` | `docker compose down` | остановить контейнеры, данные сохраняются |
| `make docker-clean` | `npm run docker:clean` | удалить контейнеры, образы и базу этого проекта |
| `make clean` | `node scripts/clean.mjs` | удалить node_modules и сборку клиента |
| `make clean-all` | `npm run clean`, `podman:clean`, `docker:clean` | clean, podman-clean и docker-clean вместе |
| `make db-drop` | `npm run db:drop` | УДАЛИТЬ базу в локальном PostgreSQL |

## Очистка

Когда посмотрели проект, `make clean-all` удалит его `node_modules`, сборку, контейнеры, образы и базу в контейнере. Останутся `server/.env`, базовые образы (node, postgres) и кеш сборки движка. Базу в вашем локальном PostgreSQL удаляет только `make db-drop`.

## API

| Method | Path |
| --- | --- |
| GET | `/api/auth` |
| POST | `/api/register, /api/login, /api/logout` |
| GET | `/api/posts?q=&page=` |
| GET | `/api/posts/:id` |
| POST | `/api/posts` |
| PUT, DELETE | `/api/posts/:id` |

## Стек

React 19, Redux Toolkit, React Router 7, Vite, Express 5, Sequelize, PostgreSQL, express-session, bcrypt, Helmet.

## Автор

Denis Gutsuliak ([d9911.org](https://d9911.org/))
