/** Every kind of page, in both languages: the app takes the static HTML over without a word in the console. */
import { afterAll, beforeAll, expect, test } from 'bun:test';
import { LOCALES, path, type Section } from '../../src/i18n';
import { Site } from './site';

let site: Site;
beforeAll(async () => {
  site = await Site.start();
});
afterAll(() => site?.stop());

const PAGES: [Section | undefined, string][] = [
  [undefined, ''],
  ['techniques', ''],
  // one technique per kind of simulation: 3D, editing with sound, time, colour, lighting plot
  ['techniques', 'mirror-shot'],
  ['techniques', 'j-cut-l-cut'],
  ['techniques', 'slow-motion'],
  ['techniques', 'teal-and-orange'],
  ['techniques', 'rembrandt-lighting'],
  ['category', 'lens'],
  ['lab', ''],
  ['moods', ''],
  ['moods', 'tension'],
  ['timeline', ''],
  ['schools', ''],
  ['schools', 'film-noir'],
  ['people', ''],
  ['people', 'orson-welles'],
  ['films', ''],
  ['glossary', ''],
  ['references', ''],
];

/** Said by the graphics driver of a machine without a GPU, not by the site. */
const DRIVER = /GL Driver Message|GPU stall|software WebGL/i;

test.concurrent.each(LOCALES.flatMap((l) => PAGES.map(([section, id]) => path(section, id, l))))('%s', async (address) => {
  await site.tab(async (page) => {
    const said: string[] = [];
    page.on('pageerror', (e) => said.push(e.message));
    page.on('console', (m) => {
      if (['error', 'warning'].includes(m.type()) && !DRIVER.test(m.text())) said.push(m.text());
    });
    await site.open(page, address);
    // the 3D scene loads after the page
    if (await page.locator('.vf-screen').count()) await page.waitForSelector('.vf-screen[data-status=ready]');
    expect(said).toEqual([]);
    expect(await page.locator('h1').count()).toBe(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
  });
});
