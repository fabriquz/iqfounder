#!/usr/bin/env bash
# Sunucuya gidecek dosyaları dist/ içinde toplar (deponun geri kalanı yayınlanmaz).
set -euo pipefail
cd "$(dirname "$0")/.."
PLATFORM=$(python3 -c "import json; print(json.load(open('vercel.json'))['functions']['api/platform.js']['includeFiles'])")
rm -rf dist
mkdir -p dist/api dist/deploy "dist/$(dirname "$PLATFORM")"
cp -R public dist/public
cp api/platform.js dist/api/
cp deploy/server.js dist/deploy/
cp "$PLATFORM" "dist/$PLATFORM"
git rev-parse HEAD > dist/.surum
