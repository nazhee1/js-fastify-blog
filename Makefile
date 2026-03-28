prepare-env:
	cp -n .env.example .env

install:
	npm install

build:
	npm run build

start:
	NODE_ENV=production npm run start

dev:
	npm run dev

compose-up:
	docker compose up --build

compose-down:
	docker compose down -v

compose-logs:
	docker compose logs -f app

lint:
	docker compose run --rm app npm run lint

test:
	docker compose run --rm -e NODE_ENV=test app npm test -s
