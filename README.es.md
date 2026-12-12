# Notes

[English](README.md) · [Русский](README.ru.md) · [Español](README.es.md)

![React](https://img.shields.io/badge/React-19-087EA4?logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
[![Check](https://github.com/d9911/note-react/actions/workflows/check.yml/badge.svg)](https://github.com/d9911/note-react/actions/workflows/check.yml)

Aplicación de notas full-stack: React y Redux en el cliente, Express y PostgreSQL en el servidor. Comenzó en 2022 como proyecto de estudio y luego se actualizó.

![Notes](docs/screenshot.png)

## Funciones

- Registro e inicio de sesión con contraseñas cifradas (hash) y sesiones en el servidor.
- Crear, editar y borrar notas; solo el autor puede cambiarlas.
- Búsqueda por título y texto, las más recientes primero, carga por páginas.
- Diseño adaptable.

## Ejecución local

Requiere Node.js 22+ y PostgreSQL. Todas las órdenes se ejecutan desde la raíz del repositorio.

```bash
npm run setup
# Después de setup, complete los datos de la base en server/.env.
npm run db
npm run seed
npm run dev
```

Después de `setup`, complete los datos de la base en `server/.env`.

`make` es opcional: cada orden también funciona como `npm run <nombre>` (Windows no incluye `make`).

Después abra http://localhost:3000. Cuenta de demostración tras el seed: `m@m.mm` / `123` (solo en local).

## Producción

Compile el cliente e inicie el servidor con `NODE_ENV=production` y un `SECRET` largo y aleatorio: sirve la API y el sitio. Las cookies seguras necesitan HTTPS (detrás de un proxy, `TRUST_PROXY=1`).

```bash
npm run build
npm start
```

## Pruebas

```bash
npm test
```

Las pruebas usan la base de `.env` y eliminan las cuentas que crean.

## API

| Method | Path |
| --- | --- |
| GET | `/api/auth` |
| POST | `/api/register, /api/login, /api/logout` |
| GET | `/api/posts?q=&page=` |
| GET | `/api/posts/:id` |
| POST | `/api/posts` |
| PUT, DELETE | `/api/posts/:id` |

## Tecnologías

React 19, Redux Toolkit, React Router 7, Vite, Express 5, Sequelize, PostgreSQL, express-session, bcrypt, Helmet.

## Autor

Denis Gutsuliak ([d9911.org](https://d9911.org/))
