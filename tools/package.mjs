// Build a deploy-ready copy of the site in dist/ and zip it for upload (Hostinger, cPanel, any Apache/LiteSpeed host).
// Usage:  node tools/package.mjs [https://your-domain.com] [--index]
//   domain   optional; enables canonical URLs, absolute share-image URLs and sitemap.xml
//   --index  allow search engines (default: noindex, since the demo company is fictional)
import { execFileSync } from 'node:child_process';
import { writeFileSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const domain = (args.find((a) => /^https?:\/\//.test(a)) || '').replace(/\/+$/, '');
const index = args.includes('--index');
const OUT = 'dist';
const ZIP = join(ROOT, 'ironside-excavation-hostinger.zip');

execFileSync('node', ['build.mjs'], { cwd: ROOT, stdio: 'inherit', env: { ...process.env, OUT_DIR: OUT, SITE_URL: domain, NOINDEX: index ? '' : '1', TARGET: 'web' } });

writeFileSync(join(ROOT, OUT, '.htaccess'), `# Ironside Excavation: static site config for Apache / LiteSpeed (Hostinger)
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On
  # Force HTTPS: uncomment once SSL is active (or use hPanel > Security > SSL > Force HTTPS)
  # RewriteCond %{HTTPS} off
  # RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # Pages are files, not folders: /about/ and /services/ redirect to /about and /services
  # (relative asset paths would otherwise resolve under the folder)
  RewriteCond %{REQUEST_FILENAME} ^(.+?)/*$
  RewriteCond %1.html -f
  RewriteRule ^(.+?)/+$ /$1 [R=301,L]

  # Extension-less URLs: /about serves about.html; /services serves services.html
  # even though a services/ folder exists (so no directory redirect)
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME}.html -f
  RewriteRule ^(.+)$ $1.html [L]
</IfModule>

<IfModule mod_mime.c>
  AddType image/webp .webp
  AddType font/woff2 .woff2
  AddType image/svg+xml .svg
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css text/javascript application/javascript application/json image/svg+xml text/xml application/xml text/plain
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresDefault "access plus 1 month"
  ExpiresByType text/html "access plus 0 seconds"
  ExpiresByType text/css "access plus 1 year"
  ExpiresByType text/javascript "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 year"
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 month"
  ExpiresByType font/woff2 "access plus 1 year"
</IfModule>

<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
${index ? '' : '  # Demo site: keep it out of search results (remove when the content is real)\n  Header set X-Robots-Tag "noindex, nofollow"\n'}</IfModule>
`);

if (existsSync(ZIP)) rmSync(ZIP);
execFileSync('zip', ['-r', '-9', '-X', '-q', ZIP, '.'], { cwd: join(ROOT, OUT) });
console.log(`Packaged ${OUT}/ → ${ZIP}${domain ? ` for ${domain}` : ' (no domain set)'}${index ? '' : ', noindex'}`);
