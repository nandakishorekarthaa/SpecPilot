#!/usr/bin/env sh
# Post-deploy smoke check for NFR-DEPLOY-SMOKE.
# Verifies the running container answers the health route within the timeout.
set -eu

BASE_URL="${1:-http://localhost:3000}"
DEADLINE=$((60))

echo "Smoke check against ${BASE_URL}/health"
if wget -qO- --timeout="${DEADLINE}" "${BASE_URL}/health" | grep -q '"status":"ok"'; then
  echo "Smoke check passed."
  exit 0
fi

echo "Smoke check failed." >&2
exit 1
