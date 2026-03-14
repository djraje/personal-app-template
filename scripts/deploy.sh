#!/usr/bin/env bash
set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
RAILWAY=$(command -v railway || echo /opt/homebrew/bin/railway)

# ── Fill these in after `railway init` ──
BACKEND_SERVICE="YOUR_BACKEND_SERVICE_ID"
FRONTEND_SERVICE="YOUR_FRONTEND_SERVICE_ID"

deploy_backend() {
    echo "==> Deploying backend..."
    cd "$PROJECT_ROOT/backend"
    $RAILWAY up --path-as-root . --service "$BACKEND_SERVICE" --detach
    echo "    Backend uploaded. ~2 min to build."
}

deploy_frontend() {
    echo "==> Building frontend (catching TS errors before deploy)..."
    cd "$PROJECT_ROOT/frontend"
    npm run build || { echo "!! TypeScript build failed — aborting deploy"; exit 1; }
    echo "==> Deploying frontend..."
    $RAILWAY up --path-as-root . --service "$FRONTEND_SERVICE" --detach
    echo "    Frontend uploaded. ~2 min to build."
}

case "${1:-all}" in
    backend)  deploy_backend ;;
    frontend) deploy_frontend ;;
    all)      deploy_backend; deploy_frontend ;;
    *)        echo "Usage: $0 [backend|frontend|all]"; exit 1 ;;
esac
