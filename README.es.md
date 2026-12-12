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

## Ejecutar en contenedores

Solo se necesita Podman (o Docker) con Compose: no hace falta instalar Node.js ni PostgreSQL.

```bash
podman compose up --build -d
podman compose exec app npm run db:seed
```

Abra http://localhost:3000. Para detener: `podman compose down` (los datos se conservan; `down -v` los borra). Los datos de demostración se añaden una sola vez. Con Docker, sustituya `podman` por `docker`.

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

## Comandos

`make` muestra la misma lista. Sin `make`, use la orden de la segunda columna.

| Orden | Sin make | Qué hace |
| --- | --- | --- |
| `make setup` | `npm run setup` | instalar paquetes del servidor y cliente, crear server/.env |
| `make setup-server` | `npm ci --prefix server` | solo paquetes del servidor |
| `make setup-client` | `npm ci --prefix client` | solo paquetes del cliente |
| `make env` | `npm run env` | crear server/.env si falta |
| `make db` | `npm run db` | crear la base y aplicar migraciones |
| `make db-create` | `npm run db:create --prefix server` | solo crear la base |
| `make db-migrate` | `npm run db:migrate --prefix server` | solo aplicar migraciones |
| `make seed` | `npm run seed` | añadir datos de demostración, una vez |
| `make dev` | `npm run dev` | ejecutar servidor y cliente |
| `make dev-server` | `npm run dev --prefix server` | solo el servidor |
| `make dev-client` | `npm run dev --prefix client` | solo el cliente |
| `make test` | `npm run test` | pruebas de la API |
| `make lint` | `npm run lint` | revisar el código del cliente |
| `make build` | `npm run build` | compilar el cliente |
| `make preview` | `npm run preview --prefix client` | previsualizar el cliente compilado |
| `make start` | `npm run start` | ejecutar el servidor |
| `make podman-up` | `podman compose up --build -d` | construir e iniciar la aplicación y la base |
| `make podman-seed` | `podman compose exec app npm run db:seed` | añadir datos de demostración, una vez |
| `make podman-logs` | `podman compose logs -f app` | registros de la aplicación |
| `make podman-ps` | `podman compose ps` | lista de contenedores |
| `make podman-down` | `podman compose down` | detener contenedores, los datos se conservan |
| `make podman-clean` | `npm run podman:clean` | eliminar contenedores, imágenes y base de este proyecto |
| `make docker-up` | `docker compose up --build -d` | construir e iniciar la aplicación y la base |
| `make docker-seed` | `docker compose exec app npm run db:seed` | añadir datos de demostración, una vez |
| `make docker-logs` | `docker compose logs -f app` | registros de la aplicación |
| `make docker-ps` | `docker compose ps` | lista de contenedores |
| `make docker-down` | `docker compose down` | detener contenedores, los datos se conservan |
| `make docker-clean` | `npm run docker:clean` | eliminar contenedores, imágenes y base de este proyecto |
| `make clean` | `node scripts/clean.mjs` | eliminar node_modules y el cliente compilado |
| `make clean-all` | `npm run clean`, `podman:clean`, `docker:clean` | clean, podman-clean y docker-clean juntos |
| `make db-drop` | `npm run db:drop` | BORRAR la base del PostgreSQL local |

## Limpieza

Cuando termine de probar, `make clean-all` elimina `node_modules`, la compilación, los contenedores, las imágenes y la base del contenedor. Se conservan `server/.env`, las imágenes base (node, postgres) y la caché de compilación. La base de su PostgreSQL local solo se borra con `make db-drop`.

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
