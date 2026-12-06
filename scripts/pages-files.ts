/**
 * Writes the two files Cloudflare Pages reads at the root of the deployed folder:
 *
 *   dist/_headers    – security headers, Content-Security-Policy and caching for every static response
 *   dist/_redirects  – 301s from the addresses of the old layout (Vietnamese at the root, English under /en)
 *
 *   bun scripts/pages-files.ts   (after vite build and prerender; `bun run build` includes this step)
 *
 * Every page has one inline <script>: it reads the light/dark theme before the first paint. The CSP
 * allows it by sha256 instead of 'unsafe-inline'. The hash is taken from the pages just built, not
 * copied by hand, so editing that script cannot leave a stale hash that silently breaks dark mode.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Glob } from 'bun';
import { SEGMENTS } from '../src/i18n';

const DIST = join(import.meta.dir, '../dist');
if (!existsSync(join(DIST, 'index.html'))) throw new Error('pages-files: dist/index.html is missing, run `bun run build`');

/* ---------- _headers ---------- */

// Executable inline scripts only: a script with src is covered by 'self', and a JSON-LD data block
// is not code, so the CSP does not apply to it. The browser hashes the element's text exactly as
// served, so nothing is trimmed here.
const hashes = new Set<string>();
for (const file of new Glob('**/*.html').scanSync({ cwd: DIST })) {
  const html = readFileSync(join(DIST, file), 'utf8');
  for (const [, attrs = '', body = ''] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attrs) || /type="application\/(ld\+)?json"/.test(attrs)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
  }
}

/**
 * Everything the page is allowed to load:
 *
 *   script-src   the site's own bundle (including the lazy chunk of each article) and the inline script above.
 *   style-src    the site's stylesheets. React sets style="" through the CSSOM, which the CSP does not
 *                block, so 'unsafe-inline' is not needed. The static HTML of a page has no style=""
 *                either: scripts/prerender.ts moves those into a stylesheet under /assets/.
 *   img-src      the site's own files only (the favicons, og.png).
 *   font-src     self-hosted fonts (fontsource); data: for the small subsets Vite inlines into the CSS.
 *   connect-src  the site itself only. There is no outside API; YouTube/Wikipedia links are plain <a>.
 */
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "img-src 'self'",
  "font-src 'self' data:",
  "style-src 'self'",
  ['script-src', "'self'", ...hashes].join(' '),
  "connect-src 'self'",
].join('; ');

// Not used by the site: switched off for the page and for anything it embeds.
const permissions =
  'accelerometer=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(self), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), usb=()';

// Pages joins the values of a header set by two matching rules with a comma, so Cache-Control is
// set for /assets/* only. HTML keeps the Pages default (max-age=0, must-revalidate): a page names
// the hashed assets, so it has to be revalidated on every visit.
const headers = `# Written by scripts/pages-files.ts at build time. Do not edit by hand: change the script and rebuild.

/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: ${permissions}
  Content-Security-Policy: ${csp}

# Vite puts a content hash in every file name under /assets/ (JS, CSS, fonts, the chunk of each article):
# new content means a new URL, so they can be kept for a year.
/assets/*
  Cache-Control: public, max-age=31536000, immutable

# The *.pages.dev addresses are copies of the main domain: keep them out of search indexes.
https://:project.pages.dev/*
  X-Robots-Tag: noindex

https://:version.:project.pages.dev/*
  X-Robots-Tag: noindex
`;

// A Pages limit: every line of _headers is at most 2000 characters long.
const long = headers.split('\n').find((line) => line.length > 2000);
if (long) throw new Error(`pages-files: a line is ${long.length} characters long, Cloudflare Pages accepts at most 2000: ${long.slice(0, 80)}…`);

writeFileSync(join(DIST, '_headers'), headers);

/* ---------- _redirects ---------- */

// Before 1.0.0 Vietnamese was at the root (/ky-thuat/…) and English under /en (/en/techniques/…).
// Old links and search results are sent to the new address of the same page.
const legacyVi = Object.values(SEGMENTS.vi);
const clash = legacyVi.find((s) => Object.values(SEGMENTS.en).includes(s) || s === 'en' || s === 'vi');
if (clash) throw new Error(`pages-files: "${clash}" is both an old Vietnamese path and a path in use at the root, so it cannot be redirected`);

const redirects = [
  '# Written by scripts/pages-files.ts at build time. Addresses of the old layout → current addresses.',
  '/en / 301',
  '/en/* /:splat 301',
  ...legacyVi.flatMap((s) => [`/${s} /vi/${s} 301`, `/${s}/* /vi/${s}/:splat 301`]),
  '',
].join('\n');
writeFileSync(join(DIST, '_redirects'), redirects);

console.log(`scene: _headers (inline script hashes in the CSP: ${hashes.size}), _redirects (${redirects.split('\n').length - 2} rules)`);
