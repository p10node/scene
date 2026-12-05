/**
 * Serves dist/ the way Cloudflare Pages will: _headers, _redirects, addresses without .html, real 404s.
 *
 *   bun run build && bun run pages
 *
 * The port comes from .env (PAGES_PORT). Wrangler is fetched on first use; no Cloudflare account is needed.
 */
import { $ } from 'bun';

const port = Number(process.env.PAGES_PORT);
if (!Number.isInteger(port) || port <= 0) throw new Error('PAGES_PORT is not set: copy .env.example to .env');
await $`bunx wrangler@4 pages dev dist --ip 127.0.0.1 --port ${port} --compatibility-date 2026-01-01`;
