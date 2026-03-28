# JS Fastify Blog

Проект упакован в Docker Compose для локального запуска, тестов и CI.

## Требования

- Docker Desktop
- Docker Compose

## Подготовка

```bash
cp .env.example .env
```

Для PowerShell:

```powershell
Copy-Item .env.example .env
```

## Запуск проекта

```bash
docker compose up --build
```

После запуска приложение доступно по адресу:

`http://localhost:8080`

## Остановка

```bash
docker compose down -v
```

## Проверка

Линтер:

```bash
docker compose run --rm app npm run lint
```

Тесты:

```bash
docker compose run --rm -e NODE_ENV=test app npm test -s
```

## Сборка production-образа

```bash
docker build --target production -t js-fastify-blog:latest .
```

## CI

Workflow в `.github/workflows/ci.yml`:

- собирает контейнеры;
- запускает линтер и тесты внутри Docker Compose;
- при пуше в `main` может публиковать production-образ в Docker Hub.

Для публикации образа в Docker Hub нужно добавить секреты репозитория:

- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`
