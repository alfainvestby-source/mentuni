#!/usr/bin/env bash
# Build the static site and deploy it to the Hostinger VPS (same host as presslio).
# The nginx container and Traefik routing live in /docker/mentuni on the VPS
# (mirrored from deploy/). Restart, not reload: rsync replaces the bind-mounted
# nginx.conf, so a reload would keep reading the old file.
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci
npm run build
ssh majengo-vps 'mkdir -p /docker/mentuni/app'
rsync -az deploy/docker-compose.yml deploy/nginx.conf majengo-vps:/docker/mentuni/
rsync -az --delete dist/ majengo-vps:/docker/mentuni/app/
ssh majengo-vps 'cd /docker/mentuni && docker compose up -d && docker restart mentuni'
echo "Deployed. Check https://www.mentuni.com/en/ai-workshop-for-ceos"
