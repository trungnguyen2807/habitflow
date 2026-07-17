#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CONTAINER_NAME="habitflow-postgres"

if docker container inspect "$CONTAINER_NAME" >/dev/null 2>&1; then
  docker start "$CONTAINER_NAME" >/dev/null
  echo "HabitFlow PostgreSQL container started."
else
  docker run -d \
    --name "$CONTAINER_NAME" \
    --restart unless-stopped \
    -e POSTGRES_DB=habitflow \
    -e POSTGRES_USER=habitflow \
    -e POSTGRES_PASSWORD=habitflow_dev \
    -e TZ=Australia/Brisbane \
    -p 5432:5432 \
    -v habitflow_postgres_data:/var/lib/postgresql/data \
    -v "$ROOT_DIR/server/schema.sql:/docker-entrypoint-initdb.d/01-schema.sql:ro" \
    --health-cmd="pg_isready -U habitflow -d habitflow" \
    --health-interval=5s \
    --health-timeout=5s \
    --health-retries=10 \
    postgres:16-alpine >/dev/null
  echo "HabitFlow PostgreSQL container created."
fi

echo "Waiting for PostgreSQL to become healthy..."
for _ in {1..20}; do
  STATUS="$(docker inspect --format='{{.State.Health.Status}}' "$CONTAINER_NAME")"
  if [[ "$STATUS" == "healthy" ]]; then
    echo "PostgreSQL is ready at localhost:5432."
    exit 0
  fi
  sleep 2
done

echo "PostgreSQL did not become healthy in time. Run: docker logs $CONTAINER_NAME" >&2
exit 1
