#!/bin/sh
# Build bilibi.app and let the running Caddy service pick up the new dist/.
# Caddy serves dist/ directly, so a build is the whole deploy.
set -eu
cd "$(dirname "$0")"
npm ci --no-audit --no-fund
npm run build
echo "Built. Live as soon as Caddy serves the new dist/ files."
