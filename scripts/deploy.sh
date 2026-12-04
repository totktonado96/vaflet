#!/bin/bash
# Ships this working tree to the server and releases it (deploy/receive.sh does the work there).
# Uncommitted changes go too, and the tag says so. Needs root SSH on the server; GitHub Actions
# deploys main with its own key, which can do nothing but this.
#
#   scripts/deploy.sh
#
# When HEAD is already on GitHub, the server downloads that commit itself and only the files that
# differ from it leave this machine — the photos alone are 50 MB, and the uplink here is slow.
#
# VAFLET_SSH (default root@179.236.92.176) and VAFLET_SSH_KEY (default ~/.hypa/deploy_ed25519)
# point it elsewhere.
set -euo pipefail
cd "$(dirname "$0")/.."

HOST=${VAFLET_SSH:-root@179.236.92.176}
KEY=${VAFLET_SSH_KEY:-$HOME/.hypa/deploy_ed25519}
SSH=(ssh -i "$KEY" -o IdentitiesOnly=yes -o ServerAliveInterval=30 "$HOST")
TAR=(env COPYFILE_DISABLE=1 tar --no-xattrs --no-mac-metadata)

HEAD=$(git rev-parse HEAD)
TAG=${HEAD:0:8}
if [ -n "$(git status --porcelain)" ]; then
  TAG="$TAG-dirty-$(date -u +%Y%m%d%H%M%S)"
fi

"${SSH[@]}" 'mkdir -p /srv/vaflet/bin && cat > /srv/vaflet/bin/receive.new && chmod 755 /srv/vaflet/bin/receive.new && mv -f /srv/vaflet/bin/receive.new /srv/vaflet/bin/receive' < deploy/receive.sh

existing() { while IFS= read -r -d '' f; do [ -e "$f" ] && printf '%s\0' "$f"; done; }

git fetch -q origin 2>/dev/null || true
if [ -n "$(git branch -r --contains HEAD 2>/dev/null)" ]; then
  stage=$(mktemp -d)
  trap 'rm -rf "$stage"' EXIT
  git diff -z --name-only --diff-filter=D HEAD > "$stage/.deploy-deleted"
  { git diff -z --name-only --diff-filter=d HEAD; git ls-files -z -o --exclude-standard; } \
    | existing > "$stage/files"
  echo "overlay on ${HEAD:0:8}: $(tr -cd '\0' < "$stage/files" | wc -c | tr -d ' ') changed, $(tr -cd '\0' < "$stage/.deploy-deleted" | wc -c | tr -d ' ') deleted"
  { "${TAR[@]}" --null -T "$stage/files" -cf -; } > "$stage/overlay.tar"
  "${TAR[@]}" -rf "$stage/overlay.tar" -C "$stage" .deploy-deleted
  gzip -c "$stage/overlay.tar" | "${SSH[@]}" "/srv/vaflet/bin/receive $TAG $HEAD"
else
  echo "HEAD is not on GitHub yet: sending the whole tree"
  git ls-files -z -c -o --exclude-standard | existing \
    | "${TAR[@]}" --null -T - -czf - | "${SSH[@]}" "/srv/vaflet/bin/receive $TAG"
fi
