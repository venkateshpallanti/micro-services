.PHONY: up down build rebuild logs clean help

help:
	@echo "Available commands:"
	@echo "  make up       - Start all services"
	@echo "  make down     - Stop all services"
	@echo "  make build    - Build all Docker images"
	@echo "  make rebuild  - Rebuild all Docker images"
	@echo "  make logs     - View logs from all services"
	@echo "  make clean    - Remove containers, volumes, and images"
	@echo "  make ps       - Show running containers"

up:
	docker-compose up -d

down:
	docker-compose down

build:
	docker-compose build

rebuild:
	docker-compose build --no-cache

logs:
	docker-compose logs -f

ps:
	docker-compose ps

clean:
	docker-compose down -v --remove-orphans
	docker image prune -f

restart:
	docker-compose restart
