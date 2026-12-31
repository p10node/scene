/**
 * What the browser tests share: the built site served the way Cloudflare Pages serves it, and a browser.
 *
 * The server sends the headers of dist/_headers, so the tests run under the Content-Security-Policy of the
 * real site. It takes a free port from the system. The browser is the Chrome installed on the machine;
 * CHROME_PATH names another Chromium.
 */
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { type Browser, type BrowserContextOptions, chromium, type Page } from 'playwright-core';

const DIST = join(import.meta.dir, '../../dist');
if (!existsSync(join(DIST, '_headers'))) throw new Error('browser tests: dist/ is missing, run `bun run build`');

/** The headers dist/_headers sets for every address: the indented lines under "/*". */
const headers: Record<string, string> = {};
for (const line of (readFileSync(join(DIST, '_headers'), 'utf8').split('\n/*\n')[1] ?? '').split('\n')) {
  if (!line.startsWith('  ')) break;
  const at = line.indexOf(':');
  headers[line.slice(0, at).trim()] = line.slice(at + 1).trim();
}
if (!headers['Content-Security-Policy']) throw new Error('browser tests: no Content-Security-Policy in dist/_headers');

const isFile = (f: string) => existsSync(f) && statSync(f).isFile();

/** /techniques/dolly-zoom → techniques/dolly-zoom.html; an unknown address → the nearest 404.html. */
function respond(req: Request): Response {
  const { pathname } = new URL(req.url);
  const file = [join(DIST, pathname), join(DIST, pathname === '/' ? 'index.html' : `${pathname}.html`)].find(isFile);
  if (file) return new Response(Bun.file(file), { headers });
  let folder = dirname(join(DIST, pathname));
  while (folder.length > DIST.length && !isFile(join(folder, '404.html'))) folder = dirname(folder);
  return new Response(Bun.file(join(folder, '404.html')), { status: 404, headers });
}

export class Site {
  private constructor(
    private readonly server: Bun.Server<undefined>,
    private readonly browser: Browser,
  ) {}

  static async start(): Promise<Site> {
    const server = Bun.serve({ hostname: '127.0.0.1', port: 0, fetch: respond });
    const executablePath = process.env.CHROME_PATH;
    const browser = await chromium.launch({
      ...(executablePath ? { executablePath } : { channel: 'chrome' }),
      // WebGL on a machine without a GPU (CI)
      args: ['--enable-unsafe-swiftshader'],
    });
    return new Site(server, browser);
  }

  async stop() {
    // Chrome can take many seconds to close by itself; playwright kills what is left when the tests exit
    await Promise.race([this.browser.close(), Bun.sleep(2000)]);
    await this.server.stop(true);
  }

  url = (path: string) => new URL(path, this.server.url).href;

  /** Runs a test in a tab of its own and closes it: a 3D page left open goes on drawing and slows the other tests down. */
  async tab(run: (page: Page) => Promise<void>, options: BrowserContextOptions = {}) {
    const context = await this.browser.newContext({ viewport: { width: 1280, height: 850 }, ...options });
    try {
      await run(await context.newPage());
    } finally {
      await context.close();
    }
  }

  /** Opens an address in the tab and waits for the app to take the page over. */
  async open(page: Page, path: string) {
    await page.goto(this.url(path));
    await started(page);
  }
}

/** The app has rendered or hydrated the page (React marks the container it renders into). */
export const started = (page: Page) =>
  page.waitForFunction(() => {
    const root = document.getElementById('root');
    return !!root && Object.keys(root).some((k) => k.startsWith('__reactContainer')) && !root.querySelector('[data-style], .route-wait');
  });
