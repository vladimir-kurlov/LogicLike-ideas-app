## LogicLike голосование за идеи - Backend

### Требования

- Node.js 18+
- PostgreSQL

### Установка

1. Создайте `.env` в папке `backend` (можно взять за основу `env.example`) со следующим содержимым:

   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/logiclike?schema=public"
   PORT=4000
   VOTE_LIMIT_PER_IP=10
   TRUST_PROXY=true
   ```

2. Установите зависимости и сгенерируйте Prisma-клиент:

   ```bash
   npm install
   npx prisma generate
   ```

3. Примените миграции и сиды:

   ```bash
   npx prisma migrate deploy
   npm run seed
   ```

4. Запустите дев сервер:

   ```bash
   npm run dev
   ```

### Переменные окружения

- `DATABASE_URL` — строка подключения к Postgres
- `PORT` — порт HTTP сервера (по умолчанию 4000)
- `VOTE_LIMIT_PER_IP` — лимит уникальных идей на IP (по умолчанию 10)
- `TRUST_PROXY` — доверять заголовку `x-forwarded-for` (true/false)
