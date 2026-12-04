#!/bin/bash
# Releases vaflet.com on the server. Installed as /srv/vaflet/bin/receive.
#
#   receive TAG          stdin is a tar.gz of the whole repository
#   receive TAG BASE     the server downloads commit BASE (40 hex) from GitHub, and stdin is a
#                        tar.gz of only what differs from it; a NUL-separated `.deploy-deleted`
#                        in that archive lists files the working tree no longer has
#
# The arguments come on the command line when run by hand (scripts/deploy.sh), or as
# SSH_ORIGINAL_COMMAND when GitHub Actions calls in with its key, which authorized_keys pins to
# this script and nothing else.
#
# Builds the image on the server, switches the container, then asks for the page the way Caddy
# will — from inside Caddy, by the name `vaflet`. If any of it fails, the release before is put
# back and the deploy exits non-zero.
set -euo pipefail

if [ $# -eq 0 ] && [ -n "${SSH_ORIGINAL_COMMAND:-}" ]; then
  read -r -a args <<< "$SSH_ORIGINAL_COMMAND"
  set -- "${args[@]}"
fi
TAG=${1:-}
BASE=${2:-}
if ! [[ "$TAG" =~ ^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$ ]]; then
  echo "refusing tag '$TAG'" >&2
  exit 2
fi
if [ -n "$BASE" ] && ! [[ "$BASE" =~ ^[0-9a-f]{40}$ ]]; then
  echo "refusing base '$BASE'" >&2
  exit 2
fi
REPO=totktonado96/vaflet

ROOT=/srv/vaflet
REL=$ROOT/releases/$TAG
CADDY=hypa-menu-caddy-1
SITE_URL=https://vaflet.com
KEEP=5

log() { printf '%s %s\n' "$(date -u +%H:%M:%S)" "$*"; }

mkdir -p "$ROOT/releases" "$ROOT/bin" "$ROOT/runtime"
exec 9>"$ROOT/.deploy.lock"
flock -w 900 9 || { log "another deploy still holds $ROOT/.deploy.lock"; exit 3; }

if [ ! -s "$ROOT/runtime/production.env" ]; then
  log "ABORT: $ROOT/runtime/production.env is missing"
  exit 4
fi

rm -rf "$REL"
mkdir -p "$REL"
if [ -n "$BASE" ]; then
  curl -fsSL "https://codeload.github.com/$REPO/tar.gz/$BASE" | tar -xz -C "$REL" --strip-components=1
  log "fetched $REPO@${BASE:0:8} from GitHub"
fi
tar -xzf - -C "$REL" --warning=no-unknown-keyword
if [ -f "$REL/.deploy-deleted" ]; then
  while IFS= read -r -d '' gone; do
    target=$(realpath -m -- "$REL/$gone")
    case "$target" in "$REL"/*) ;; *) log "ABORT: will not delete '$gone'"; exit 2 ;; esac
    rm -f -- "$target"
  done < "$REL/.deploy-deleted"
  rm -f "$REL/.deploy-deleted"
fi
log "unpacked $TAG ($(du -sh "$REL" | cut -f1))"

docker build --pull -t "vaflet-web:$TAG" --build-arg "NEXT_PUBLIC_SITE_URL=$SITE_URL" "$REL"
log "built vaflet-web:$TAG"

PREV=$(sed -n 's/^TAG=//p' "$ROOT/.env" 2>/dev/null || true)
install -m 644 "$REL/deploy/compose.yml" "$ROOT/compose.yml"

switch() {
  printf 'TAG=%s\n' "$1" > "$ROOT/.env"
  docker compose -f "$ROOT/compose.yml" up -d --wait --wait-timeout 120
}

probe() {
  local i
  for i in $(seq 1 15); do
    if docker exec "$CADDY" wget -q -O /dev/null -T 5 http://vaflet:3000/; then return 0; fi
    sleep 2
  done
  return 1
}

if switch "$TAG" && probe; then
  log "LIVE vaflet-web:$TAG (was ${PREV:-nothing})"
else
  log "FAILED: vaflet-web:$TAG did not come up"
  docker compose -f "$ROOT/compose.yml" logs --tail 60 web || true
  if [ -n "$PREV" ] && [ "$PREV" != "$TAG" ]; then
    switch "$PREV" && log "ROLLED BACK to vaflet-web:$PREV"
  fi
  exit 1
fi

# The receiver ships with the release; the next deploy runs the new one. A rename, never a write
# over this file: bash is still reading it.
cp "$REL/deploy/receive.sh" "$ROOT/bin/receive.new"
chmod 755 "$ROOT/bin/receive.new"
mv -f "$ROOT/bin/receive.new" "$ROOT/bin/receive"

# Keep the newest releases and their images; the one running and the one before always stay.
ls -1t "$ROOT/releases" | tail -n +$((KEEP + 1)) | while read -r old; do
  [ "$old" = "$TAG" ] || [ "$old" = "$PREV" ] && continue
  rm -rf "${ROOT:?}/releases/$old"
  docker image rm "vaflet-web:$old" >/dev/null 2>&1 || true
done
log "DEPLOYED $TAG"
