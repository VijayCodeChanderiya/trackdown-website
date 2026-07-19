# How trackdown.in is actually deployed (Hostinger Premium Web Hosting)

This documents the **real** setup in production, which differs from
`hostinger-deployment.md`'s Option A (VPS) and Option B (hPanel's official
Node.js App feature) — this account's plan is **Premium Web Hosting**,
which doesn't expose a Node.js App UI in hPanel at all. The underlying
server infrastructure supports it anyway (CloudLinux + Phusion Passenger
are installed system-wide), so the app is wired up by hand via SSH.
Read this before touching the deploy pipeline — several steps here exist
specifically to route around limits of this hosting tier.

## Architecture

- **App location:** `~/domains/trackdown.in/public_html/` — the app's
  code lives directly in the domain's document root (not a separate
  `public/` subfolder; Passenger proxies *all* requests to Node, and
  Next.js serves its own static assets, so Apache never needs to serve
  files from this directory directly).
- **Routing:** `.htaccess` in that folder (copy in
  `web/scripts/htaccess-deploy.txt`) tells Apache's `mod_passenger` to
  hand every request to a Node process running `server.js`.
- **Runtime:** `/opt/alt/alt-nodejs20/root/usr/bin/node` — a CloudLinux
  "alt-nodejs" install, not on the default `$PATH` for SSH sessions.
- **Database:** MySQL (Hostinger's included database), not SQLite.
  SQLite was the original local-dev choice, but `better-sqlite3` needs a
  native compile step (`node-gyp`) and this shared host has no compiler
  (`gcc`/`make`/`python3`) available to any user. MySQL's Node driver
  (`mariadb` npm package) is pure JS, so it installs without compiling
  anything.

## Two hosting-tier quirks the deploy script routes around

1. **CloudLinux LVE process/thread cap.** `nproc` reports 64 (the host's
   real CPU count), but the account's actual container limit is much
   lower. Anything that spawns a worker per CPU — Turbopack's build,
   `tsx`'s bundled `esbuild` (a Go binary) — crashes with
   `EAGAIN`/`newosproc`/`ERR_WORKER_INIT_FAILED`. Fix: run
   `npx prisma db seed` with `GOMAXPROCS=1`, and **never run `npm run
   build` on the server** — build locally instead (see below).
2. **Prisma's schema-engine subprocess hangs inside CageFS.** Raw
   queries through the `mariadb` adapter work fine on the server (tested
   directly), but `prisma db push` / `migrate dev`'s schema-engine RPC
   hangs indefinitely when run over SSH on the server itself. Fix: run
   schema pushes from the **local machine** through an SSH tunnel to the
   server's MySQL (`ssh -L 3307:127.0.0.1:3306 trackdown-hostinger`) —
   identical database, just executed from outside the jail.

Because of #1, production builds happen locally (through the same
tunnel, so pages that query the DB at build time prerender with real
data), and only the compiled `.next` output gets uploaded — the server
never runs `next build` or `next dev`.

## Day-to-day deploy

```bash
cd web
npm run deploy          # code-only change
npm run deploy:full     # + schema change and/or new/changed dependency
```

See `scripts/deploy.sh` for exactly what each step does — it's the
authoritative version of this doc; if they disagree, trust the script.

## Credentials on file (rotate if this doc or the server is ever exposed)

- SSH: key-based, `~/.ssh/trackdown_hostinger` locally, host alias
  `trackdown-hostinger` in `~/.ssh/config` — IP `145.79.212.214`, port
  `65002`, user `u658008705`.
- MySQL: database `u658008705_Vijaytrackdown`, user
  `u658008705_Trackbyvijay` — password is in `.env` on the server
  (`DATABASE_URL`), not duplicated here.
- Admin portal: `trackdown.in@gmail.com` — password was generated at
  first deploy and given to the site owner directly; not stored in this
  repo.

## Known follow-ups

- `www.trackdown.in` was timing out at last check (bare domain works
  fine) — likely SSL/CDN provisioning lag for the subdomain, needs
  re-verification and possibly a DNS/SSL check in hPanel.
- `/sitemap.xml` was returning a 500 at last check — needs the
  server-side error log to diagnose (SSH access was temporarily rate
  limited after heavy use during initial setup).
