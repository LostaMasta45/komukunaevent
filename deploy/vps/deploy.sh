#!/usr/bin/env bash
set -euo pipefail
cd /opt/komukuna
docker compose -f compose.production.yml pull
docker compose -f compose.production.yml up -d --no-build
echo "=== WAITING FOR HEALTHY ==="
for i in $(seq 1 30); do
  ST=$(docker inspect -f '{{.State.Health.Status}}' komukuna-app 2>/dev/null || echo 'starting')
  echo "try=$i status=$ST"
  if [ "$ST" = "healthy" ]; then
    break
  fi
  sleep 2
done
docker ps --filter name=komukuna-app --format 'table {{.Names}}\t{{.Status}}\t{{.Image}}'
docker stats --no-stream --format 'table {{.Name}}\t{{.CPUPerc}}\t{{.MemUsage}}' komukuna-app pojokaqiqah-app proxy-caddy
