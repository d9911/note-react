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
