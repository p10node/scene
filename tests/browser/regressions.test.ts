/** Bugs readers met on the site, one test each. Needs the built site: bun run build && bun run test:browser */
import { afterAll, beforeAll, describe, expect, test } from 'bun:test';
import type { BrowserContextOptions, Page } from 'playwright-core';
import { Site, started } from './site';

let site: Site;
const inTab = (name: string, run: (page: Page) => Promise<void>, options?: BrowserContextOptions) => test.concurrent(name, () => site.tab(run, options));
beforeAll(async () => {
  site = await Site.start();
});
afterAll(() => site?.stop());

const scrollY = (page: Page) => page.evaluate(() => window.scrollY);
const inView = (page: Page, id: string) =>
  page.waitForFunction((x) => {
    const top = document.getElementById(x)?.getBoundingClientRect().top;
    return top !== undefined && top >= -5 && top < window.innerHeight;
  }, id);

describe('3D viewfinder', () => {
  inTab(
    'goes on after a finger lands on the scrubber and scrolls the page',
    async (page) => {
      await site.open(page, '/techniques/dolly-zoom');
      await page.waitForSelector('.vf-screen[data-status=ready]');
      const scrub = page.locator('.vf-scrub');
      await scrub.scrollIntoViewIfNeeded();
      const cancelled = scrub.evaluate((el) => new Promise<void>((done) => el.addEventListener('pointercancel', () => done(), { once: true })));

      // through the input pipeline of the browser, which decides by itself that this is a scroll
      const box = await scrub.boundingBox();
      if (!box) throw new Error('the scrubber is not on screen');
      const x = box.x + box.width * 0.4;
      const y = box.y + box.height / 2;
      const input = await page.context().newCDPSession(page);
      await input.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
      for (let i = 1; i <= 12; i++) await input.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y - i * 9 }] });
      await input.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await cancelled;

      await scrub.scrollIntoViewIfNeeded();
      const before = await scrub.inputValue();
      await page.waitForFunction((v) => document.querySelector<HTMLInputElement>('.vf-scrub')?.value !== v, before, { timeout: 15_000 });
    },
    { viewport: { width: 390, height: 800 }, hasTouch: true, isMobile: true },
  );

  inTab('gives its WebGL context back when the reader leaves the page', async (page) => {
    await page.addInitScript(() => {
      const contexts: WebGL2RenderingContext[] = [];
      Object.assign(window, { contexts });
      const getContext = HTMLCanvasElement.prototype.getContext as (...args: unknown[]) => RenderingContext | null;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...args: unknown[]) {
        const c = getContext.apply(this, args);
        if (c instanceof WebGL2RenderingContext && !contexts.includes(c)) contexts.push(c);
        return c;
      } as typeof HTMLCanvasElement.prototype.getContext;
    });
    const lost = () => page.evaluate(() => (window as unknown as { contexts: WebGL2RenderingContext[] }).contexts.map((c) => c.isContextLost()));
    await site.open(page, '/techniques/dolly-zoom');
    await page.waitForSelector('.vf-screen[data-status=ready]');
    expect(await lost()).toEqual([false]);
    await page.click('.nav a[href="/glossary"]');
    await page.waitForSelector('.gl');
    await page.waitForFunction(() => (window as unknown as { contexts: WebGL2RenderingContext[] }).contexts.every((c) => c.isContextLost()), null, { timeout: 15_000 });
  });
});

describe('query string', () => {
  inTab('a link shared with a tracking parameter keeps the page it was sent', async (page) => {
    // the heading of the static HTML, noted as the parser adds it
    await page.addInitScript(() => {
      new MutationObserver((_, me) => {
        const h1 = document.querySelector('h1');
        if (!h1) return;
        Object.assign(window, { sent: h1 });
        me.disconnect();
      }).observe(document, { childList: true, subtree: true });
    });
    await site.open(page, '/techniques/dolly-zoom?fbclid=abc&utm_source=x');
    expect(await page.evaluate(() => (window as unknown as { sent: Element }).sent === document.querySelector('h1'))).toBe(true);
  });

  inTab('a filter in the address of the technique list is applied', async (page) => {
    await site.open(page, '/techniques?q=zoom&fbclid=abc');
    await page.waitForSelector('.tc');
    const cards = await page.locator('.tc').count();
    expect(cards).toBeGreaterThan(0);
    expect(cards).toBeLessThan(20);
    expect(await page.inputValue('.toolbar input')).toBe('zoom');
  });
});

describe('switching language when the other language cannot be loaded', () => {
  inTab('a tab opened before a deploy gets the page from the server', async (page) => {
    await page.route('**/assets/index.vi-*.js', (route) => route.fulfill({ status: 404, body: '' }));
    await site.open(page, '/people/orson-welles');
    await page.click('.lang-btn');
    await page.waitForFunction(() => document.documentElement.lang === 'vi' && (document.querySelector('main')?.textContent?.length ?? 0) > 2000);
    expect(new URL(page.url()).pathname).toBe('/vi/tac-gia/orson-welles');
  });

  inTab('without a connection the page says so', async (page) => {
    await site.open(page, '/people/orson-welles');
    await page.context().setOffline(true);
    await page.click('.lang-btn');
    await page.waitForSelector('[role=alert] button');
  });
});

describe('films', () => {
  inTab('showing more films does not scroll back to the film in the address', async (page) => {
    await site.open(page, '/films');
    const id = await page.locator('.film').nth(20).getAttribute('id');
    if (!id) throw new Error('the film has no id');
    await page.goto('about:blank');
    await site.open(page, `/films#${id}`);
    await inView(page, id);
    const more = page.locator('.more .btn');
    await more.scrollIntoViewIfNeeded();
    const before = await scrollY(page);
    const films = await page.locator('.film').count();
    await more.click();
    await page.waitForFunction((n) => document.querySelectorAll('.film').length > n, films);
    await page.waitForTimeout(300);
    expect(await scrollY(page)).toBeGreaterThan(before - 100);
  });

  inTab('a link to a film past the first batch still reaches it', async (page) => {
    await site.open(page, '/films');
    // the newest film is the last one of the list
    for (const more = page.locator('.more .btn'); await more.count(); ) await more.click();
    const id = await page.locator('.film').last().getAttribute('id');
    if (!id) throw new Error('the film has no id');
    await page.goto('about:blank');
    await site.open(page, `/films#${id}`);
    await inView(page, id);
  });

  test.concurrent('the number of films is in the language of the page', async () => {
    const [en, vi] = await Promise.all(['/films', '/vi/phim'].map(async (p) => (await fetch(site.url(p))).text()));
    const count = (html: string) => html.replaceAll('<!-- -->', '').match(/>(\d+ (?:phim|films))<\/span>/)?.[1];
    expect(count(en)).toMatch(/^\d+ films$/);
    expect(count(vi)).toMatch(/^\d+ phim$/);
  });
});

inTab('an unknown address is a 404 in the language of its folder', async (page) => {
  const response = await page.goto(site.url('/vi/nope'));
  await started(page);
  expect(response?.status()).toBe(404);
  expect(await page.textContent('h1')).toBe('Hết phim');
});
