const http = require('http');
const fs = require('fs');
const path = require('path');
const root = process.argv[2];
const port = Number(process.argv[3] || 4173);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};
const routeMap = new Map([
  ['/', 'index.html'],
  ['/tiger100xbet-bono', 'tiger100xbet-bono.html'],
  ['/tiger100xbet-app', 'tiger100xbet-app.html'],
  ['/tiger100xbet-apk', 'tiger100xbet-apk.html'],
  ['/tiger100xbet-login', 'tiger100xbet-login.html'],
  ['/tiger100xbet-opiniones', 'tiger100xbet-opiniones.html'],
  ['/tiger100xbet-estafa', 'tiger100xbet-estafa.html'],
  ['/tiger100xbet-retiros', 'tiger100xbet-retiros.html']
]);
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let pathname = decodeURIComponent(url.pathname);
  let file = routeMap.get(pathname) || pathname.replace(/^\//, '');
  if (!file) file = 'index.html';
  const full = path.join(root, file);
  if (!full.startsWith(root)) {
    res.statusCode = 403;
    return res.end('Forbidden');
  }
  fs.readFile(full, (err, data) => {
    if (err) {
      res.statusCode = 404;
      return res.end('Not found');
    }
    res.setHeader('Content-Type', mime[path.extname(full).toLowerCase()] || 'application/octet-stream');
    res.end(data);
  });
});
server.listen(port, '127.0.0.1');
