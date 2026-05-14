import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

const pages = [
  ['index.html', '<title>tiger100xBet</title>', '/'],
  ['tiger100xbet-bono.html', '<title>tiger100xBet Bono</title>', '/tiger100xbet-bono'],
  ['tiger100xbet-app.html', '<title>tiger100xBet App</title>', '/tiger100xbet-app'],
  ['tiger100xbet-apk.html', '<title>tiger100xBet APK</title>', '/tiger100xbet-apk'],
  ['tiger100xbet-login.html', '<title>tiger100xBet Login</title>', '/tiger100xbet-login'],
  ['tiger100xbet-opiniones.html', '<title>tiger100xBet Opiniones</title>', '/tiger100xbet-opiniones'],
  ['tiger100xbet-estafa.html', '<title>tiger100xBet Estafa</title>', '/tiger100xbet-estafa'],
  ['tiger100xbet-retiros.html', '<title>tiger100xBet Retiros</title>', '/tiger100xbet-retiros']
];

const requiredLinks = [
  '/tiger100xbet-bono',
  '/tiger100xbet-app',
  '/tiger100xbet-opiniones'
];

const requiredRoutes = [
  '/',
  '/tiger100xbet-bono',
  '/tiger100xbet-app',
  '/tiger100xbet-apk',
  '/tiger100xbet-login',
  '/tiger100xbet-opiniones',
  '/tiger100xbet-estafa',
  '/tiger100xbet-retiros'
];

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const configFile = join(root, 'assets', 'js', 'config.js');
assert(existsSync(configFile), 'Missing assets/js/config.js');

const configText = readFileSync(configFile, 'utf8');
assert(configText.includes("https://www.google.com/"), 'Config does not contain the shared outbound URL');

for (const [file, title, canonical] of pages) {
  const fullPath = join(root, file);
  assert(existsSync(fullPath), `Missing page: ${file}`);

  const html = readFileSync(fullPath, 'utf8');
  assert(html.includes(title), `Missing title ${title} in ${file}`);
  assert(html.includes('<meta name="description" content="'), `Missing meta description in ${file}`);
  assert(html.includes('<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">'), `Missing robots meta in ${file}`);
  assert(html.includes(`<link rel="canonical" href="${canonical}">`), `Missing canonical ${canonical} in ${file}`);
  assert(html.includes(`<link rel="alternate" hreflang="es-MX" href="${canonical}">`), `Missing es-MX hreflang ${canonical} in ${file}`);
  assert(html.includes('<script type="application/ld+json">'), `Missing JSON-LD schema in ${file}`);
  assert(html.includes('data-cta'), `Missing CTA hook in ${file}`);

  if (file !== 'index.html') {
    for (const link of requiredLinks) {
      assert(html.includes(link), `Missing internal link ${link} in ${file}`);
    }
  }
}

const sitemapPath = join(root, 'sitemap.xml');
assert(existsSync(sitemapPath), 'Missing sitemap.xml');

const sitemap = readFileSync(sitemapPath, 'utf8');
for (const route of requiredRoutes) {
  assert(sitemap.includes(`<loc>${route}</loc>`), `Missing sitemap route ${route}`);
}

const htaccessPath = join(root, '.htaccess');
assert(existsSync(htaccessPath), 'Missing .htaccess for extensionless routes');

const htaccess = readFileSync(htaccessPath, 'utf8');
assert(htaccess.includes('RewriteRule ^tiger100xbet-bono$ tiger100xbet-bono.html [L]'), 'Missing rewrite rule for tiger100xbet-bono');
assert(htaccess.includes('RewriteRule ^tiger100xbet-app$ tiger100xbet-app.html [L]'), 'Missing rewrite rule for tiger100xbet-app');
assert(htaccess.includes('RewriteRule ^tiger100xbet-apk$ tiger100xbet-apk.html [L]'), 'Missing rewrite rule for tiger100xbet-apk');
assert(htaccess.includes('RewriteRule ^tiger100xbet-login$ tiger100xbet-login.html [L]'), 'Missing rewrite rule for tiger100xbet-login');
assert(htaccess.includes('RewriteRule ^tiger100xbet-opiniones$ tiger100xbet-opiniones.html [L]'), 'Missing rewrite rule for tiger100xbet-opiniones');
assert(htaccess.includes('RewriteRule ^tiger100xbet-estafa$ tiger100xbet-estafa.html [L]'), 'Missing rewrite rule for tiger100xbet-estafa');
assert(htaccess.includes('RewriteRule ^tiger100xbet-retiros$ tiger100xbet-retiros.html [L]'), 'Missing rewrite rule for tiger100xbet-retiros');

console.log('verify-site: PASS');
