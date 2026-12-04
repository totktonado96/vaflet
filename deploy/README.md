# vaflet.com in production

The site runs as one container on the Hypa server, `179.236.92.176` (8 cores, 31 GB). It moved
off Vercel on 2026-12-04: Vercel's addresses were not reliably reachable over HTTPS for our
visitors.

```
visitor ──https──▶ Hypa's Caddy (hypa-menu-caddy-1, owns :80/:443, Let's Encrypt)
                        │  vaflet.com      → vaflet:3000   (this container)
                        │  www.vaflet.com  → 301 https://vaflet.com
                        ▼
                   vaflet-web-1  (network hypa-menu_default, alias `vaflet`)
```

## Releasing

- **Push to `main`.** `.github/workflows/deploy.yml` sends the commit over SSH to
  `/srv/vaflet/bin/receive`. Its key (`DEPLOY_SSH_KEY`) is pinned in the server's
  `authorized_keys` to that one script.
- **From a laptop:** `scripts/deploy.sh` ships the working tree, uncommitted changes included. When
  HEAD is already on GitHub, the server downloads it and only the changed files are uploaded.

`deploy/receive.sh` builds the image on the server, switches the container, then requests the page
from inside Caddy. If that fails, it puts the previous release back. Each step logs with a
timestamp, and the last line is `DEPLOYED <tag>`.

## On the server

| Path | What |
| --- | --- |
| `/srv/vaflet/compose.yml` | `deploy/compose.yml`, installed by every release |
| `/srv/vaflet/.env` | `TAG=` of the running image (`vaflet-web:<tag>`) |
| `/srv/vaflet/runtime/production.env` | runtime secrets (SMTP); never in git |
| `/srv/vaflet/releases/` | the last five releases' sources |
| `/srv/hypa/app/docker/Caddyfile` | Hypa's live Caddyfile; the vaflet block sits at the end between `# >>> vaflet.com` and `# <<< vaflet.com` (copy: `deploy/Caddyfile.vaflet`) |

**Rollback:** set `TAG=` in `/srv/vaflet/.env` to an earlier tag (`docker images vaflet-web`), then
run `docker compose -f /srv/vaflet/compose.yml up -d --wait`.

**Logs:** `docker logs -f vaflet-web-1`.

## DNS

The nameservers are Vercel's. Two A records point `vaflet.com` and `www` at `179.236.92.176`
(`vercel dns ls vaflet.com`). Mail records (MX, SPF, DKIM, DMARC, autoconfig) are Hostinger's;
leave them alone.

## Contact form

`/api/contact` sends through Hostinger SMTP and needs `SMTP_USER` and `SMTP_PASS` in
`/srv/vaflet/runtime/production.env`. Until both are filled in, Caddy forwards `/api/contact` to
the old Vercel deployment, which has them. Once they are on the server:

1. Run `docker compose -f /srv/vaflet/compose.yml up -d --force-recreate`.
2. Delete the `handle /api/contact { … }` block from the live Caddyfile. Edit the file in place:
   the container holds the file's inode, so an editor that saves by renaming leaves Caddy reading
   the old copy.
3. Run `docker exec hypa-menu-caddy-1 caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile`.
