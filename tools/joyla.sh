#!/bin/bash
# GitHub Pages'ga joylash: yig'adi, deploy/ (alohida git repo) ga ko'chiradi va push qiladi.
# Ishlatish: python D:\Dasturlar\Navbat\navbat.py --kim starmix-sayt --qulf starmix-pages -- bash tools/joyla.sh "xabar"
set -euo pipefail
cd "$(dirname "$0")/.."
node src/build.mjs
mkdir -p deploy
cd deploy
[ -d .git ] || { git init -q -b main; git remote add origin https://github.com/linverno-tm/starmix-site.git; }
git fetch -q origin main 2>/dev/null && git reset -q --soft origin/main || true
find . -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -r ../dist/starmix-site/. .
touch .nojekyll
git add -A
git commit -q -m "${1:-Saytni yangilash}" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" || { echo "o'zgarish yo'q"; exit 0; }
git push -q origin main
echo "joylandi: https://linverno-tm.github.io/starmix-site/"
