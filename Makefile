# Short names for the npm scripts from package.json
.DEFAULT_GOAL := help
.PHONY: help setup db seed dev test lint build start

help:
	@echo make setup - install dependencies and create server/.env
	@echo make db    - create the database and apply migrations
	@echo make seed  - add demo data, run once
	@echo make dev   - run server and client
	@echo make test  - API tests
	@echo make lint  - check the client code
	@echo make build - build the client
	@echo make start - run the server

setup:
	npm run setup

db:
	npm run db

seed:
	npm run seed

dev:
	npm run dev

test:
	npm run test

lint:
	npm run lint

build:
	npm run build

start:
	npm run start
