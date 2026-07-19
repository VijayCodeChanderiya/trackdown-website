// Entry point for Hostinger's shared/cloud Node.js hosting (Phusion Passenger).
// Passenger expects a plain .js startup file listening on process.env.PORT
// rather than an npm script — this wraps `next start` for that purpose.
// Not used for local dev (`npm run dev`) or a VPS deploy (`npm start`/PM2).
const { createServer } = require("http");
const next = require("next");

const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(process.env.PORT || 3000);
});
