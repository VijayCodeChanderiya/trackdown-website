#!/usr/bin/env bash
# One-command deploy to Hostinger (www.trackdown.in).
#
# Why it works this way: this is shared hosting, not a VPS. There's no
# hPanel "Node.js App" feature on this plan, so the app runs by hand-wiring
# Phusion Passenger via .htaccess (see htaccess-deploy.txt in this repo).
# Two hosting quirks this script routes around:
#   1. The account's CloudLinux LVE container caps concurrent
#      processes/threads well below what Turbopack/esbuild want by
#      default — building *on* the server hits `EAGAIN`/`newosproc`
#      crashes. So the production build happens locally instead, through
#      an SSH tunnel to the live database (pages that query the DB at
#      build time need a real connection to prerender correctly).
#   2. Prisma's schema-engine subprocess hangs indefinitely inside that
#      same CageFS jail (raw queries work fine, just not that specific
#      RPC). So schema changes (`prisma db push`) also run locally via
#      the tunnel, not on the server.
#
# Usage:
#   scripts/deploy.sh          # code-only change: rebuild + upload + restart
#   scripts/deploy.sh --full   # also sync package.json and reinstall on
#                               # the server (new/changed dependency) and
#                               # push schema changes (edited schema.prisma)
set -euo pipefail
cd "$(dirname "$0")/.."

SSH_HOST="trackdown-hostinger"          # see ~/.ssh/config
REMOTE_DIR="~/domains/trackdown.in/public_html"
TUNNEL_PORT=3307
DB_NAME="u658008705_Vijaytrackdown"
DB_USER="u658008705_Trackbyvijay"
DB_PASS='Vijay@872005'
TUNNEL_DATABASE_URL="mysql://${DB_USER}:${DB_PASS//@/%40}@127.0.0.1:${TUNNEL_PORT}/${DB_NAME}"
FULL=false
[ "${1:-}" = "--full" ] && FULL=true

echo "==> Opening SSH tunnel to production database..."
ssh -f -N -o BatchMode=yes -L "${TUNNEL_PORT}:127.0.0.1:3306" "$SSH_HOST"
TUNNEL_PID=$(pgrep -f "L ${TUNNEL_PORT}:127.0.0.1:3306" | head -1 || true)
cleanup() { [ -n "${TUNNEL_PID:-}" ] && kill "$TUNNEL_PID" 2>/dev/null || true; }
trap cleanup EXIT

sleep 1

echo "==> Regenerating Prisma client..."
npx prisma generate

if $FULL; then
  echo "==> Pushing schema changes to production database..."
  DATABASE_URL="$TUNNEL_DATABASE_URL" npx prisma db push
fi

echo "==> Building production bundle locally (using live data)..."
rm -rf .next
DATABASE_URL="$TUNNEL_DATABASE_URL" npm run build

echo "==> Packaging build output..."
rm -f /tmp/trackdown-deploy.tar.gz
tar -czf /tmp/trackdown-deploy.tar.gz .next public src/generated

echo "==> Uploading to server..."
scp -o BatchMode=yes -q /tmp/trackdown-deploy.tar.gz "${SSH_HOST}:${REMOTE_DIR}/trackdown-deploy.tar.gz"

if $FULL; then
  echo "==> Syncing package.json / package-lock.json..."
  scp -o BatchMode=yes -q package.json package-lock.json "${SSH_HOST}:${REMOTE_DIR}/"
fi

echo "==> Extracting on server and restarting..."
ssh -o BatchMode=yes "$SSH_HOST" "
  set -e
  cd ${REMOTE_DIR}
  rm -rf .next src/generated
  tar -xzf trackdown-deploy.tar.gz
  rm -f trackdown-deploy.tar.gz
  $(if $FULL; then
    echo 'export PATH=/opt/alt/alt-nodejs20/root/usr/bin:\$PATH'
    echo 'export GOMAXPROCS=1'
    echo 'npm install --no-audit --no-fund'
  fi)
  # Prisma 7's new client generator (custom `output` path) references
  # itself internally as a hashed package name (@prisma/client-<hash>)
  # that npm never actually installs anywhere — nothing creates it.
  # Without this, every DB-touching route 500s with 'Cannot find module'.
  # The hash can differ per build, so detect it fresh each deploy and
  # symlink it to the real @prisma/client package (identical shape).
  for pkg in \$(grep -rho '@prisma/client-[a-f0-9]\{16\}' .next --include='*.nft.json' 2>/dev/null | sort -u); do
    target=\"node_modules/\$pkg\"
    if [ ! -e \"\$target\" ]; then
      ln -s \"\$(pwd)/node_modules/@prisma/client\" \"\$target\"
      echo \"linked missing \$pkg -> @prisma/client\"
    fi
  done
  mkdir -p tmp
  touch tmp/restart.txt
"

echo "==> Verifying..."
sleep 3
STATUS=$(curl -s -o /dev/null -w "%{http_code}" https://trackdown.in/ --max-time 20)
if [ "$STATUS" = "200" ]; then
  echo "✅ Deploy successful — https://trackdown.in is live (200)"
else
  echo "⚠️  Site returned HTTP $STATUS after deploy — check it manually."
  exit 1
fi
