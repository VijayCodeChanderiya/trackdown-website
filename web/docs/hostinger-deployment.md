# Deploying the Trackdown Website to Hostinger

This site is a Next.js app with a live server component — the Contact and
Dealer forms POST to `/api/lead`, a Route Handler that runs on Node.js. That
rules out plain static hosting (Hostinger's basic shared/static plans): you
need something that keeps a Node.js process running. Two paths, in order of
reliability:

- **Option A — VPS** (recommended): full control, works exactly like the
  standard Next.js deployment model. Use this unless you already know your
  shared plan's Node.js support handles custom startup files.
- **Option B — Shared/Cloud hosting with hPanel's Node.js app feature**:
  works on Hostinger's Business/Cloud plans, but Passenger (the app server
  behind it) expects a specific startup-file shape and the UI changes over
  time — budget extra troubleshooting time versus the VPS path.

Either way, do the **pre-deploy checklist** first — the site currently has
placeholder content that must not go live as-is.

---

## 0. Pre-deploy checklist (do this before either option)

- [ ] Replace placeholder contact details in `src/lib/site.ts` (phone,
      WhatsApp number, email, address) with Trackdown's real ones.
- [ ] **Set up the admin portal's database and auth secret** — see "Setting
      up the admin portal (database, auth, uploads)" below. The site will
      not build without `DATABASE_URL` and `AUTH_SECRET` set.
- [ ] **Set the SMTP environment variables** so `/api/lead` actually emails
      leads instead of only logging them — see "Setting up lead email
      delivery" below. The code is wired up; it just needs real credentials
      in the environment it's deployed to. Do not launch without this set.
- [ ] Update `metadataBase` in `src/app/layout.tsx` and the URLs in
      `src/app/sitemap.ts` / `src/app/robots.ts` if the live domain isn't
      `www.trackdown.in`.
- [ ] Get the real domain pointed at Hostinger (see DNS section below) before
      requesting SSL — Let's Encrypt validates ownership over DNS/HTTP.
- [ ] Decide on Privacy Policy / Terms — both are marked as drafts pending
      legal review in the code comments.

---

## Setting up the admin portal (database, auth, uploads)

The site has a self-serve CMS at `/admin` (blog posts, products, reviews,
news) backed by a SQLite database via Prisma. It needs three things set up
before the first build on the server: a persistent database file location,
an auth secret, and an admin login.

### 1. Pick a persistent path for the SQLite file
`npm run build` and `git pull` redeploys should **never** touch the
database, so don't put it inside the git working directory where a stray
`git clean` or a fresh clone could wipe it. On the VPS, put it somewhere
outside `/var/www/trackdown`, e.g.:
```bash
sudo mkdir -p /var/data/trackdown
sudo chown $(whoami) /var/data/trackdown
```
Then set `DATABASE_URL="file:/var/data/trackdown/prod.db"` (absolute path)
in `.env.production.local` — see step 2.

### 2. Set the environment variables
In `web/.env.production.local` on the server (copy from `.env.example`,
never commit the filled-in file):
```bash
DATABASE_URL="file:/var/data/trackdown/prod.db"
AUTH_SECRET=<output of: openssl rand -base64 32>
ADMIN_EMAIL=vijay@trackdown.in
ADMIN_PASSWORD=<a real password — change this from any dev/test value>
```
`AUTH_SECRET` signs admin session cookies — keep it stable across restarts
(rotating it logs every admin out) and never reuse the dev value from
`.env` in this repo.

### 3. Create the schema and seed the admin login
Run once, after `npm ci` and before the first `npm run build`/start:
```bash
cd /var/www/trackdown/web
npx prisma migrate deploy   # applies committed migrations, no prompts
npx prisma db seed          # creates the AdminUser row + starter content
```
`prisma db seed` is safe to re-run — it upserts the admin user by email
(so re-running with a new `ADMIN_PASSWORD` updates the password) and skips
content that's already been imported.

### 4. Persist uploaded images across redeploys
Admin-uploaded images (blog covers, product photos) are written to
`web/public/uploads/` on disk — there's no cloud storage integration.
Because `git pull` only tracks the repo (uploads are gitignored), a plain
`git pull && npm run build` redeploy won't touch existing uploads in place,
but a fresh clone or a wiped working directory will lose them. If you
expect to ever rebuild the deploy directory from scratch, symlink
`public/uploads` to the same persistent location as the database instead:
```bash
sudo mkdir -p /var/data/trackdown/uploads
rm -rf /var/www/trackdown/web/public/uploads
ln -s /var/data/trackdown/uploads /var/www/trackdown/web/public/uploads
```

### 5. Back up the database
It's a single file — back it up like one. A simple cron entry:
```bash
0 3 * * * cp /var/data/trackdown/prod.db /var/data/trackdown/backups/prod-$(date +\%F).db
```
Prune old backups periodically; this is a low-traffic CMS DB so a daily
copy is more than enough, no need for anything fancier.

### 6. Verify
```bash
curl -I https://trackdown.in/admin/login   # should 200
```
Then log in at `/admin/login` with `ADMIN_EMAIL`/`ADMIN_PASSWORD`, confirm
the dashboard loads, and publish a test blog post to confirm the full
write path (DB + revalidation) works before trusting it for real content.

---

## Setting up lead email delivery (SMTP)

`/api/lead` (used by the Contact and Dealer forms) sends a notification
email via `src/lib/mailer.ts` whenever `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`
and `LEAD_NOTIFY_EMAIL` are all set. Without them it just logs to the
console — fine for local dev, not for production.

### 1. Create a mailbox in hPanel
1. hPanel → **Emails** → **Email Accounts** → create one, e.g.
   `leads@trackdown.in` (this needs the domain already added to Hostinger —
   it doesn't require the VPS setup above to be finished first).
2. Note the mailbox password and Hostinger's SMTP details, shown right there
   in hPanel — typically:
   - Host: `smtp.hostinger.com`
   - Port: `465` (SSL) or `587` (STARTTLS)

### 2. Set the environment variables where the app runs
Copy `web/.env.example` to `web/.env.production.local` **on the server**
(don't commit the filled-in file — it's gitignored) and fill in:
```bash
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=leads@trackdown.in
SMTP_PASS=<the mailbox password>
LEAD_FROM_EMAIL=leads@trackdown.in
LEAD_NOTIFY_EMAIL=hello@trackdown.in,vijay@trackdown.in
```
`LEAD_NOTIFY_EMAIL` is who *receives* the notification — it can be a
different address (or several, comma-separated) from the sending mailbox.

Next.js loads `.env.production.local` automatically at build **and** run
time, so:
```bash
npm run build
pm2 restart trackdown   # or: pm2 start npm --name trackdown -- start, first time
```

### 3. Verify
Submit the Contact form on the live site and confirm the email arrives.
If it doesn't, check `pm2 logs trackdown` — the route logs a clear
`[lead-intake] SMTP not configured…` warning if the env vars are missing,
or the actual SMTP error if credentials/host are wrong.

---

## Option A — Hostinger VPS (recommended)

### 1. Provision the VPS
1. In hPanel, order a **VPS** plan — KVM 1 or KVM 2 is plenty for this site's
   traffic at launch.
2. Choose an OS image with a recent Ubuntu (22.04/24.04 LTS) during setup.
3. Note the VPS's public IP address.

### 2. Point your domain at it
1. In hPanel → **Domains** → your domain → **DNS / Nameservers**.
2. Add/update an **A record**: `@` → your VPS IP (and a `www` A or CNAME
   record pointing at the same place).
3. DNS propagation can take up to a few hours — you can start the server
   setup below while you wait.

### 3. SSH in and install Node.js
```bash
ssh root@<your-vps-ip>

# Node 20 LTS (or 22, which is what this project was built/tested with)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs git nginx

node -v   # sanity check
```

### 4. Get the code onto the server
The repo is private, so either push a deploy key or just pull over HTTPS with
a personal access token:
```bash
cd /var/www
git clone https://github.com/coldtrue113/vc_base_CRM.git trackdown
cd trackdown/web
```

### 5. Install, configure, build
```bash
npm ci
# Edit src/lib/site.ts with real contact details before building, if you
# haven't already committed that change. Also create .env.production.local
# here with DATABASE_URL/AUTH_SECRET/ADMIN_EMAIL/ADMIN_PASSWORD and the SMTP
# variables — see "Setting up the admin portal" and "Setting up lead email
# delivery" above.
npx prisma migrate deploy
npx prisma db seed
npm run build
```

### 6. Run it with PM2 (keeps it alive, restarts on crash/reboot)
```bash
sudo npm install -g pm2

# Next's own start script listens on PORT env (default 3000)
PORT=3000 pm2 start npm --name trackdown -- start

pm2 save
pm2 startup   # follow the printed instructions to enable boot-start
```

### 7. Put Nginx in front of it (reverse proxy + SSL termination)
Create `/etc/nginx/sites-available/trackdown`:
```nginx
server {
    listen 80;
    server_name trackdown.in www.trackdown.in;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```
```bash
sudo ln -s /etc/nginx/sites-available/trackdown /etc/nginx/sites-enabled/
sudo nginx -t   # test config
sudo systemctl reload nginx
```

### 8. Free SSL with Let's Encrypt
```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d trackdown.in -d www.trackdown.in
```
Certbot edits the Nginx config to redirect HTTP→HTTPS and sets up
auto-renewal. Confirm with:
```bash
sudo certbot renew --dry-run
```

### 9. Verify
- Visit `https://trackdown.in` — should load over HTTPS with a valid cert.
- Check `https://trackdown.in/sitemap.xml` and `/robots.txt` resolve.
- Submit the Contact form and confirm the lead actually arrives wherever
  you wired step 0 up to send it.

### Redeploying after future changes
```bash
cd /var/www/trackdown
git pull origin claude/trackdown-website-prd-8syy23   # or main, once merged
cd web
npm ci
npx prisma migrate deploy   # no-op if there are no new migrations; safe to run every time
npm run build
pm2 restart trackdown
```
Don't re-run `npx prisma db seed` on every redeploy — it's only needed once
(and again if you deliberately want to reset the admin password via
`ADMIN_PASSWORD`). Worth turning the above into a one-line `deploy.sh`
script once this is routine.

---

## Option B — Hostinger shared/cloud hosting (hPanel Node.js app)

Available on Business Web Hosting and Cloud plans. Steps (menu names shift
between Hostinger UI versions, so treat this as a map, not exact clicks):

1. hPanel → your website → **Advanced** → **Node.js** (sometimes listed as
   "Setup Node.js App").
2. Create a new application:
   - **Node.js version:** 20.x
   - **Application root:** the `web` folder of this repo
   - **Application URL:** your domain
   - **Startup file:** Hostinger's Node.js hosting runs on Phusion Passenger,
     which expects an app that listens on the `PORT` env var it provides —
     Next.js's own `next start` does this, but Passenger typically wants a
     plain `.js` entry file rather than an npm script. If the UI doesn't let
     you point the startup file at `npm start` directly, add a tiny
     `server.js` at the `web/` root:
     ```js
     const { createServer } = require("http");
     const next = require("next");
     const app = next({ dev: false });
     const handle = app.getRequestHandler();
     app.prepare().then(() => {
       createServer((req, res) => handle(req, res)).listen(
         process.env.PORT || 3000
       );
     });
     ```
     and point the startup file at `server.js`.
3. Upload the code — either connect the app to this Git repo/branch from
   hPanel, or upload via the File Manager/FTP (slower, not recommended for a
   Next.js project — you'd need to exclude `node_modules` and build locally
   first, or install via the app's built-in terminal).
4. Open the Node.js app's terminal (or SSH if the plan includes it) and run:
   ```bash
   npm ci
   npm run build
   ```
5. Restart the application from hPanel.
6. Point the domain at the application (usually automatic if you created the
   app under that domain).
7. Issue SSL — Hostinger shared/cloud plans include free SSL (Let's Encrypt or
   their own) under **SSL** in hPanel; enable it for the domain.

If this path gets fiddly (memory limits, Passenger quirks with streaming
responses, build timeouts), fall back to Option A — a VPS is the same price
tier on Hostinger for KVM 1 and gives you a normal, well-documented Node.js
deployment instead of working around a shared-hosting app server.

---

## After launch

- Submit `https://<domain>/sitemap.xml` in Google Search Console.
- Set up/claim the Google Business Profile referenced in the SEO plan
  (`docs/website-prd.md` §7.3).
- Point GA4 / Search Console / Meta Pixel at the live domain (see PRD §11).
- Keep an eye on `pm2 logs trackdown` (Option A) after launch for the first
  few days to make sure the lead-intake endpoint isn't erroring out.
- Confirm the database backup cron (step 5 of the admin portal setup) is
  actually running after a day or two — check `/var/data/trackdown/backups/`.
- Log into `/admin` and replace the seeded starter content (blog posts,
  product specs, reviews) with Trackdown's real content.
