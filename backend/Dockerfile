FROM node:20-alpine

WORKDIR /app

# Install tools needed for wait-for-db (nc)
RUN apk add --no-cache netcat-openbsd

ENV NODE_ENV=production

COPY package*.json ./
COPY tsconfig.json ./
COPY prisma ./prisma
RUN npm install --include=dev && npx prisma generate

COPY src ./src
COPY scripts ./scripts
RUN npm run build

# Optionally remove devDependencies to slim the image
RUN npm prune --omit=dev

EXPOSE 4000

# Start script waits for DB, applies migrations, then runs the server
CMD sh -c "until nc -z db 5432; do echo 'Waiting for db...'; sleep 1; done; npx prisma migrate deploy && node --experimental-specifier-resolution=node dist/src/server.js"
