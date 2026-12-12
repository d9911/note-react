# All project commands. Run "make" to see the list.
PODMAN_COMPOSE ?= podman compose
DOCKER_COMPOSE ?= docker compose

.DEFAULT_GOAL := help
.PHONY: help clean clean-all db-drop setup setup-server setup-client env db db-create db-migrate seed dev dev-server dev-client test lint build preview start podman-up podman-seed podman-logs podman-ps podman-down podman-clean docker-up docker-seed docker-logs docker-ps docker-down docker-clean

help:
	@echo --- Without containers, Node.js and PostgreSQL are needed
	@echo make setup - install server and client packages, create server/.env
	@echo make setup-server - install server packages only
	@echo make setup-client - install client packages only
	@echo make env - create server/.env if it is missing
	@echo make db - create the database and apply migrations
	@echo make db-create - create the database only
	@echo make db-migrate - apply migrations only
	@echo make seed - add demo data, run once
	@echo make dev - run server and client
	@echo make dev-server - run the server only
	@echo make dev-client - run the client only
	@echo make test - API tests
	@echo make lint - check the client code
	@echo make build - build the client
	@echo make preview - preview the built client
	@echo make start - run the server
	@echo make clean - remove node_modules and the client build
	@echo make db-drop - DELETE the database in your local PostgreSQL
	@echo --- Cleanup
	@echo make clean-all - clean, podman-clean and docker-clean together
	@echo --- Podman, nothing else to install
	@echo make podman-up - build and start app and database
	@echo make podman-seed - add demo data, run once
	@echo make podman-logs - show application logs
	@echo make podman-ps - list containers
	@echo make podman-down - stop containers, data is kept
	@echo make podman-clean - remove containers, images and the database of this project
	@echo --- Docker, nothing else to install
	@echo make docker-up - build and start app and database
	@echo make docker-seed - add demo data, run once
	@echo make docker-logs - show application logs
	@echo make docker-ps - list containers
	@echo make docker-down - stop containers, data is kept
	@echo make docker-clean - remove containers, images and the database of this project

setup:
	npm run setup

setup-server:
	npm ci --prefix server

setup-client:
	npm ci --prefix client

env:
	npm run env

db:
	npm run db

db-create:
	npm run db:create --prefix server

db-migrate:
	npm run db:migrate --prefix server

seed:
	npm run seed

dev:
	npm run dev

dev-server:
	npm run dev --prefix server

dev-client:
	npm run dev --prefix client

test:
	npm run test

lint:
	npm run lint

build:
	npm run build

preview:
	npm run preview --prefix client

start:
	npm run start

podman-up:
	$(PODMAN_COMPOSE) up --build -d

podman-seed:
	$(PODMAN_COMPOSE) exec app npm run db:seed

podman-logs:
	$(PODMAN_COMPOSE) logs -f app

podman-ps:
	$(PODMAN_COMPOSE) ps

podman-down:
	$(PODMAN_COMPOSE) down

podman-clean:
	$(PODMAN_COMPOSE) down -v --remove-orphans
	-podman image rm note-react-app
	-podman image prune -f --filter label=project=note-react

docker-up:
	$(DOCKER_COMPOSE) up --build -d

docker-seed:
	$(DOCKER_COMPOSE) exec app npm run db:seed

docker-logs:
	$(DOCKER_COMPOSE) logs -f app

docker-ps:
	$(DOCKER_COMPOSE) ps

docker-down:
	$(DOCKER_COMPOSE) down

docker-clean:
	$(DOCKER_COMPOSE) down -v --remove-orphans
	-docker image rm note-react-app
	-docker image prune -f --filter label=project=note-react

clean:
	node scripts/clean.mjs

db-drop:
	npm run db:drop --prefix server

# a missing engine is not an error here
clean-all: clean
	-$(MAKE) podman-clean
	-$(MAKE) docker-clean
