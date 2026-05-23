#!/usr/bin/env bash
set -euo pipefail

APP_NAME="${APP_NAME:-cicd-practice}"
IMAGE_NAME="${IMAGE_NAME:?IMAGE_NAME is required}"
IMAGE_TAG="${IMAGE_TAG:-latest}"
HOST_PORT="${HOST_PORT:-3000}"
CONTAINER_PORT="${CONTAINER_PORT:-3000}"
DEPLOY_PATH="${DEPLOY_PATH:-$HOME/cicd-practice}"

mkdir -p "$DEPLOY_PATH/logs"

cat > "$DEPLOY_PATH/docker-compose.yml" <<COMPOSE
services:
  app:
    image: ${IMAGE_NAME}:${IMAGE_TAG}
    container_name: ${APP_NAME}
    restart: unless-stopped
    ports:
      - "${HOST_PORT}:${CONTAINER_PORT}"
    environment:
      NODE_ENV: production
      PORT: ${CONTAINER_PORT}
      APP_VERSION: ${IMAGE_TAG}
    volumes:
      - ${DEPLOY_PATH}/logs:/app/logs
    healthcheck:
      test: ["CMD", "node", "-e", "fetch('http://127.0.0.1:${CONTAINER_PORT}/health').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"]
      interval: 30s
      timeout: 5s
      retries: 3
COMPOSE

cd "$DEPLOY_PATH"
docker compose pull
docker compose up -d --remove-orphans
docker image prune -f
docker compose ps

