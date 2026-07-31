#!/bin/sh
set -e

echo "Waiting for PostgreSQL and applying migrations..."

until npx prisma migrate deploy; do
  echo "Database not ready yet. Retrying in 3 seconds..."
  sleep 3
done

echo "Database ready. Starting API server..."

# Fastify API + scheduler (not dist/main.js worker stub)
exec node dist/server/server.js

