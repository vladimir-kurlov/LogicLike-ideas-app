# LogicLike голосование за идеи

## Быстрый старт (Docker Compose)

Требования: 
- Docker
- Docker Compose

### Запуск
```bash
docker compose up
```

Это поднимет:
- Postgres
- Backend
- Frontend
- Nginx

Откройте в браузере: `http://localhost:8000`

## Примечания
- Миграции и сиды применяются автоматически при старте бэка (`prisma migrate deploy`).
- Если нужно переинициализировать базу с нуля, выполните удаление volume: `docker compose down -v` и снова `up`.
- Nginx проксирует:
  - `/ideas*` → backend
  - все остальное → frontend

## Не быстрый старт

Следуйте инструкциям для [бэкенда](./backend/README.md) и [фронтенда](./frontend/README.md)
