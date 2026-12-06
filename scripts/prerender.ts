/**
 * Writes static HTML for every address after `vite build`, so that search engines and social networks
 * can read the whole page without running JS: the title, description, canonical, hreflang, Open Graph
 * tags and structured data in <head>, and in <body> the page itself, rendered by the app
 * (src/entry-server.tsx). In the browser the React app takes that HTML over (src/main.tsx).
 *
 *   dist/index.html, dist/<path>.html  – one file per page, in both English and Vietnamese
 *   dist/404.html, dist/vi/404.html    – the 404 page (noindex) of each language
 *   dist/sitemap.xml                   – every page, with en/vi hreflang and the day its content last changed
 *   dist/assets/prerender-<hash>.css   – the inline styles of those pages, as rules (see "Inline styles" below)
 *
 * The file is `<path>.html`, not `<path>/index.html`: Cloudflare Pages serves
 * `techniques/dolly-zoom.html` at /techniques/dolly-zoom and redirects /techniques/dolly-zoom/ to it,
 * which matches the canonical URL without a trailing slash. With an `index.html` in a folder it is
 * the other way round: the canonical URL would be redirected to the one with a slash. Because there
 * is a 404.html at the root, an unknown address gets a real 404 instead of falling back to index.html.
 *
 * Run: bun scripts/prerender.ts (after `vite build` and `vite build --ssr`; `bun run build` includes these steps)
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { CATEGORIES, MOODS, PERSON_IDS, SCHOOL_IDS, TECHNIQUE_IDS } from '../src/content/taxonomy';
import type { ContentIndex } from '../src/content/types';
import { DEFAULT_LOCALE, LOCALES, type Locale, path, type Section } from '../src/i18n';
import { categoryMeta, fullTitle, homeMeta, moodMeta, notFoundMeta, type PageMeta, personMeta, ROBOTS_INDEX, SITE_NAME, SITE_URL, schoolMeta, sectionMeta, techniqueMeta } from '../src/seo/meta';

const ROOT = join(import.meta.dir, '..');
const DIST = join(ROOT, 'dist');
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const content: Record<Locale, ContentIndex> = {
  vi: JSON.parse(readFileSync(join(ROOT, 'src/content/generated/index.vi.json'), 'utf8')),
  en: JSON.parse(readFileSync(join(ROOT, 'src/content/generated/index.en.json'), 'utf8')),
};
const OG_IMAGE = `${SITE_URL}/og.png`;
const OG_LOCALE: Record<Locale, string> = { vi: 'vi_VN', en: 'en_US' };

/* ---------- The app, rendered to HTML ---------- */

// The app built for running outside the browser: `vite build --ssr src/entry-server.tsx --outDir <SSR>`.
const SSR = join(ROOT, 'node_modules/.cache/scene-ssr/entry-server.js');
if (!existsSync(SSR)) throw new Error('prerender: the server build of the app is missing, run `bun run build`');
// React picks its production build by this variable when it is first imported, which is the import below.
process.env.NODE_ENV = 'production';
// src/entry-server.tsx: the HTML of the app at an address
const { renderPage } = (await import(SSR)) as { renderPage: (pathname: string) => Promise<string> };

/* ---------- Inline styles ---------- */

/**
 * The app sets styles on elements (style={{ ... }}): in the browser React does that through the
 * CSSOM, but in static HTML it is a style="" attribute, which the Content-Security-Policy of the
 * site (style-src 'self', scripts/pages-files.ts) does not allow. So in the HTML written here:
 *
 *   style="aspect-ratio:1.85"  →  data-style="aspect-ratio:1.85"
 *
 * and one stylesheet, shared by every page, holds a rule for each distinct value:
 *
 *   [data-style="aspect-ratio:1.85"]{aspect-ratio:1.85 !important}
 *
 * !important gives the rule the weight of an inline style over the site's own rules. The page looks
 * right without JS; before hydrating, main.tsx turns data-style back into real inline styles.
 */
const inlineStyles = new Set<string>();
const unescapeHtml = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
/** The HTML of the app with every style attribute renamed. React escapes quotes in text and in values, so ` style="` only ever starts an attribute. */
function withoutStyleAttributes(html: string): string {
  return html.replace(/ style="([^"]*)"/g, (_, value: string) => {
    inlineStyles.add(unescapeHtml(value));
    return ` data-style="${value}"`;
  });
}
function inlineStyleSheet(): string {
  return [...inlineStyles]
    .sort()
    .map((style) => {
      // main.tsx and the rule below split the value at ";" and ":", and the value goes into a quoted
      // selector as it is: a string, an escape or a ";" inside brackets would need more than that
      if (/["'\\<>{}]|\([^)]*;/.test(style)) throw new Error(`prerender: this inline style cannot be turned into a rule: ${style}`);
      const declarations = style
        .split(';')
        .filter((d) => d.trim())
        .map((d) => `${d} !important`);
      return `[data-style="${style}"]{${declarations.join(';')}}`;
    })
    .join('\n');
}

/* ---------- When the content of a page changed ---------- */

interface Dates {
  /** First and last commit of the content, ISO 8601 in UTC. */
  first: string;
  last: string;
}

const NOW = new Date().toISOString();

/**
 * First and last commit of every file under src/content, from one `git log`. This is the date in the
 * sitemap (lastmod) and in the structured data of an article: Google trusts lastmod only when it
 * follows real changes, so it must not be the day of the build.
 *
 * Needs the whole history: in a shallow clone every file looks changed in the oldest commit fetched
 * (CI checks out with fetch-depth: 0). Without git, every date is the time of the build.
 */
function contentDates(): Map<string, Dates> {
  const out = new Map<string, Dates>();
  const git = (...args: string[]) => {
    try {
      const r = Bun.spawnSync(['git', ...args], { cwd: ROOT, stderr: 'ignore' });
      return r.exitCode === 0 ? r.stdout.toString() : undefined;
    } catch {
      return undefined;
    }
  };
  // newest commit first: "\0<unix time>" then the files it touched
  const log = git('log', '--format=%x00%ct', '--name-only', '--', 'src/content');
  if (log === undefined) {
    console.warn('scene: no git history here, the dates in the sitemap and the structured data are the time of this build');
    return out;
  }
  if (git('rev-parse', '--is-shallow-repository')?.trim() === 'true') {
    console.warn('scene: shallow git clone, the dates in the sitemap and the structured data are not exact (fetch the whole history: fetch-depth: 0)');
  }
  for (const commit of log.split('\0').slice(1)) {
    const [time, ...files] = commit.split('\n').filter(Boolean);
    const date = new Date(Number(time) * 1000).toISOString();
    for (const file of files) {
      const d = out.get(file);
      if (d) d.first = date;
      else out.set(file, { first: date, last: date });
    }
  }
  return out;
}

const fileDates = contentDates();
/** Lists (home, sections, groups, intents) show a line of every article: they change when any content does. ISO dates in UTC sort as text. */
const firsts = [...fileDates.values()].map((d) => d.first).sort();
const lasts = [...fileDates.values()].map((d) => d.last).sort();
const siteDates: Dates = fileDates.size ? { first: firsts[0], last: lasts[lasts.length - 1] } : { first: NOW, last: NOW };
/** An article: the file of the language, or the Vietnamese one it falls back to; a file not committed yet counts as changed now. */
const articleDates = (l: Locale, file: string): Dates => (l === 'en' ? fileDates.get(`src/content/en/${file}`) : undefined) ?? fileDates.get(`src/content/${file}`) ?? { first: NOW, last: NOW };

/* ---------- Pages ---------- */

type Json = Record<string, unknown>;
interface Page {
  section?: Section;
  rest?: string;
  meta: (l: Locale) => PageMeta;
  /** When the content of the page changed. Missing = with any content (a list). */
  dates?: (l: Locale) => Dates;
  /** Structured data (schema.org) other than the BreadcrumbList. */
  ld?: (l: Locale, url: string, meta: PageMeta) => Json;
  /** The breadcrumb links between the home page and this page: [label, path]. */
  crumbs?: (l: Locale) => [string, string][];
  type?: 'website' | 'article' | 'profile';
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const abs = (p: string) => SITE_URL + (p === '/' ? '/' : p);
const T = (l: Locale, vi: string, en: string) => (l === 'en' ? en : vi);
const byId = <X extends { id: string }>(list: X[]) => new Map(list.map((x) => [x.id, x]));
const techniques = { vi: byId(content.vi.techniques), en: byId(content.en.techniques) };
const schools = { vi: byId(content.vi.schools), en: byId(content.en.schools) };
const people = { vi: byId(content.vi.people), en: byId(content.en.people) };
/** The entry in a language, falling back to Vietnamese; missing in both is a build error. */
function pick<X>(maps: Record<Locale, Map<string, X>>, l: Locale, id: string): X {
  const x = maps[l].get(id) ?? maps.vi.get(id);
  if (!x) throw new Error(`prerender: ${id} is missing from the index`);
  return x;
}

const sectionName = (l: Locale, s: Section) =>
  ({
    techniques: T(l, 'Kỹ thuật', 'Techniques'),
    category: T(l, 'Nhóm', 'Groups'),
    lab: T(l, 'Phòng lab', 'Lab'),
    moods: T(l, 'Ý định', 'Intents'),
    timeline: T(l, 'Lịch sử', 'History'),
    schools: T(l, 'Trường phái', 'Movements'),
    people: T(l, 'Tác giả', 'People'),
    films: T(l, 'Phim', 'Films'),
    glossary: T(l, 'Thuật ngữ', 'Glossary'),
    references: T(l, 'Tham khảo', 'References'),
  })[s];

const website = (l: Locale) => ({ '@type': 'WebSite', name: SITE_NAME, url: abs(path(undefined, '', l)) });
/** Who writes and publishes the articles. Google asks for a crawlable logo of at least 112 × 112 px. */
const ORGANIZATION = { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png`, width: 512, height: 512 } };

function article(l: Locale, url: string, meta: PageMeta, headline: string, dates: Dates, extra: Json = {}): Json {
  return {
    '@type': 'Article',
    headline,
    description: meta.description,
    inLanguage: l,
    url,
    mainEntityOfPage: url,
    image: OG_IMAGE,
    datePublished: dates.first,
    dateModified: dates.last,
    author: ORGANIZATION,
    isPartOf: website(l),
    publisher: ORGANIZATION,
    ...extra,
  };
}

const LISTS: Exclude<Section, 'category'>[] = ['techniques', 'lab', 'moods', 'timeline', 'schools', 'people', 'films', 'glossary', 'references'];

const pages: Page[] = [
  {
    meta: (l) => homeMeta(l),
    ld: (l, url, meta) => ({
      ...website(l),
      url,
      inLanguage: l,
      description: meta.description,
      publisher: ORGANIZATION,
      potentialAction: {
        '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${abs(path('techniques', '', l))}?q={search_term_string}` },
        'query-input': 'required name=search_term_string',
      },
    }),
  },
  ...LISTS.map(
    (s): Page => ({
      section: s,
      meta: (l) => sectionMeta(l, s),
      ld: (l, url, meta) => ({ '@type': 'CollectionPage', name: meta.title, description: meta.description, inLanguage: l, url, isPartOf: website(l) }),
      crumbs: () => [],
    }),
  ),
  ...TECHNIQUE_IDS.map((id): Page => {
    const cat = CATEGORIES.find((c) => c.ids.includes(id));
    const dates = (l: Locale) => articleDates(l, `techniques/${cat?.id}/${id}.ts`);
    return {
      section: 'techniques',
      rest: id,
      type: 'article',
      meta: (l) => techniqueMeta(l, pick(techniques, l, id)),
      dates,
      ld: (l, url, meta) => {
        const t = pick(techniques, l, id);
        return article(l, url, meta, t.name, dates(l), {
          alternativeHeadline: t.nameVi,
          about: { '@type': 'DefinedTerm', name: t.name, alternateName: [t.nameVi, ...t.aliases], inDefinedTermSet: cat ? T(l, cat.nameVi, cat.name) : undefined },
        });
      },
      crumbs: (l) => [[sectionName(l, 'techniques'), path('techniques', '', l)], ...(cat ? [[T(l, cat.nameVi, cat.name), path('category', cat.id, l)] as [string, string]] : [])],
    };
  }),
  ...CATEGORIES.map(
    (c): Page => ({
      section: 'category',
      rest: c.id,
      meta: (l) => categoryMeta(l, c),
      ld: (l, url, meta) => ({ '@type': 'CollectionPage', name: T(l, c.nameVi, c.name), description: meta.description, inLanguage: l, url, isPartOf: website(l) }),
      crumbs: (l) => [[sectionName(l, 'techniques'), path('techniques', '', l)]],
    }),
  ),
  ...MOODS.map(
    (m): Page => ({
      section: 'moods',
      rest: m.id,
      meta: (l) => moodMeta(l, m),
      ld: (l, url, meta) => ({ '@type': 'CollectionPage', name: meta.title, description: meta.description, inLanguage: l, url, isPartOf: website(l) }),
      crumbs: (l) => [[sectionName(l, 'moods'), path('moods', '', l)]],
    }),
  ),
  ...SCHOOL_IDS.map((id): Page => {
    const dates = (l: Locale) => articleDates(l, `schools/${id}.ts`);
    return {
      section: 'schools',
      rest: id,
      type: 'article',
      meta: (l) => schoolMeta(l, pick(schools, l, id)),
      dates,
      ld: (l, url, meta) => {
        const s = pick(schools, l, id);
        return article(l, url, meta, T(l, s.nameVi, s.name), dates(l), { alternativeHeadline: T(l, s.name, s.nameVi) });
      },
      crumbs: (l) => [[sectionName(l, 'schools'), path('schools', '', l)]],
    };
  }),
  ...PERSON_IDS.map((id): Page => {
    const dates = (l: Locale) => articleDates(l, `people/${id}.ts`);
    return {
      section: 'people',
      rest: id,
      type: 'profile',
      meta: (l) => personMeta(l, pick(people, l, id)),
      dates,
      ld: (l, url, meta) => {
        const p = pick(people, l, id);
        return {
          '@type': 'ProfilePage',
          url,
          inLanguage: l,
          dateCreated: dates(l).first,
          dateModified: dates(l).last,
          isPartOf: website(l),
          mainEntity: { '@type': 'Person', name: p.name, birthDate: String(p.born), ...(p.died ? { deathDate: String(p.died) } : {}), description: meta.description },
        };
      },
      crumbs: (l) => [[sectionName(l, 'people'), path('people', '', l)]],
    };
  }),
];

/**
 * The two fonts of the first screen (headings and text), preloaded so that they are fetched alongside
 * the stylesheet instead of after it: less time in the fallback font. Latin for every page, plus the
 * small Vietnamese subset under /vi. Fonts are always fetched in CORS mode, hence crossorigin.
 */
const stylesheet = template.match(/<link rel="stylesheet"[^>]*href="([^"]+\.css)"/)?.[1];
if (!stylesheet) throw new Error('prerender: index.html has no stylesheet link');
const css = readFileSync(join(DIST, stylesheet), 'utf8');
function fontPreloads(l: Locale): string[] {
  const subsets = l === 'vi' ? ['latin', 'vietnamese'] : ['latin'];
  return ['big-shoulders-display', 'literata'].flatMap((family) =>
    subsets.map((subset) => {
      const file = css.match(new RegExp(`url\\((/assets/${family}-${subset}-[a-z]+-normal-[\\w-]+\\.woff2)\\)`))?.[1];
      if (!file) throw new Error(`prerender: the ${subset} subset of ${family} is not in ${stylesheet}`);
      return `<link rel="preload" href="${file}" as="font" type="font/woff2" crossorigin />`;
    }),
  );
}

function headFor(l: Locale, page: Page | undefined, meta: PageMeta, styles: string, pagePath?: string): string {
  const url = pagePath ? abs(pagePath) : undefined;
  const dates = page?.dates?.(l) ?? siteDates;
  // after the site's stylesheet, which the template already links
  const tags: string[] = [`<link rel="stylesheet" href="${styles}" />`, ...fontPreloads(l)];
  if (url && page) {
    tags.push(`<link rel="canonical" href="${esc(url)}" />`);
    for (const alt of LOCALES) tags.push(`<link rel="alternate" hreflang="${alt}" href="${esc(abs(path(page.section, page.rest, alt)))}" />`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${esc(abs(path(page.section, page.rest, DEFAULT_LOCALE)))}" />`);
  }
  tags.push(`<meta name="robots" content="${meta.noindex ? 'noindex' : ROBOTS_INDEX}" />`);
  tags.push(
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="${page?.type ?? 'website'}" />`,
    `<meta property="og:title" content="${esc(fullTitle(meta))}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:locale" content="${OG_LOCALE[l]}" />`,
    `<meta property="og:locale:alternate" content="${OG_LOCALE[l === 'vi' ? 'en' : 'vi']}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
  );
  if (url) tags.push(`<meta property="og:url" content="${esc(url)}" />`);
  if (page?.type === 'article') tags.push(`<meta property="article:published_time" content="${dates.first}" />`, `<meta property="article:modified_time" content="${dates.last}" />`);
  if (url && page) {
    const graph: Json[] = [];
    if (page.ld) graph.push(page.ld(l, url, meta));
    if (page.crumbs) {
      const chain: [string, string][] = [[T(l, 'Trang chủ', 'Home'), path(undefined, '', l)], ...page.crumbs(l), [meta.title, pagePath ?? '/']];
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: chain.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })),
      });
    }
    if (graph.length) {
      // data, not code: the CSP does not block it; "<" is escaped so it cannot close the script tag
      const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
      tags.push(`<script type="application/ld+json">${json}</script>`);
    }
  }
  return tags.map((t) => `    ${t}`).join('\n');
}

const EMPTY_ROOT = '<div id="root"></div>';
if (!template.includes(EMPTY_ROOT)) throw new Error(`prerender: index.html has no ${EMPTY_ROOT} to render the page into`);

/**
 * One page: the template with its own <head> and, in #root, the HTML of the app at that address.
 * data-page names the address the HTML was rendered for; main.tsx hydrates it only at that address
 * (the 404 page is served at any unknown address, so it has none and is rendered again in the browser).
 */
function render(l: Locale, page: Page | undefined, meta: PageMeta, body: string, styles: string, pagePath?: string): string {
  // function replacements: "$" in the page's own text must not be read as a replacement pattern
  let html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${l}">`)
    .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(fullTitle(meta))}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, () => `<meta name="description" content="${esc(meta.description)}" />`)
    .replace(EMPTY_ROOT, () => `<div id="root"${pagePath ? ` data-page="${esc(pagePath)}"` : ''}>${body}</div>`);
  if (!html.includes(`<html lang="${l}">`) || !html.includes('<meta name="description"')) throw new Error('index.html has no <html lang> or meta description to replace');
  html = html.replace('</head>', () => `${headFor(l, page, meta, styles, pagePath)}\n  </head>`);
  return html;
}

function write(file: string, html: string) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

// First the HTML of the app at every address, one page after another (the app keeps the current
// language in a module variable): the stylesheet of the inline styles needs all of them.
interface Rendered {
  l: Locale;
  page?: Page;
  meta: PageMeta;
  body: string;
  /** Missing for the 404 page. */
  path?: string;
  file: string;
}
const rendered: Rendered[] = [];
const urls: { loc: string; alts: Record<Locale, string>; lastmod: string }[] = [];
for (const page of pages) {
  const alts = Object.fromEntries(LOCALES.map((l) => [l, path(page.section, page.rest, l)])) as Record<Locale, string>;
  for (const l of LOCALES) {
    const p = alts[l];
    rendered.push({ l, page, meta: page.meta(l), body: withoutStyleAttributes(await renderPage(p)), path: p, file: join(DIST, p === '/' ? 'index.html' : `${p.slice(1)}.html`) });
    urls.push({ loc: p, alts, lastmod: (page.dates?.(l) ?? siteDates).last.slice(0, 10) });
  }
}
// Pages takes the nearest 404.html, starting in the folder of the requested address and walking up:
// an unknown address under /vi gets the Vietnamese error page, everything else the one at the root.
for (const l of LOCALES) {
  const base = l === DEFAULT_LOCALE ? '' : `/${l}`;
  // any address without a page renders the 404 page of its language
  rendered.push({ l, meta: notFoundMeta(l), body: withoutStyleAttributes(await renderPage(`${base}/404`)), file: join(DIST, `${base.slice(1)}`, '404.html') });
}

// Like the files Vite writes to /assets/: the name carries a hash of the content, so it can be cached for a year.
const sheet = inlineStyleSheet();
const sheetPath = `/assets/prerender-${createHash('sha256').update(sheet).digest('base64url').slice(0, 8)}.css`;
write(join(DIST, sheetPath), sheet);
for (const r of rendered) write(r.file, render(r.l, r.page, r.meta, r.body, sheetPath, r.path));

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...urls.map(({ loc, alts, lastmod }) =>
    [
      '  <url>',
      `    <loc>${esc(abs(loc))}</loc>`,
      `    <lastmod>${lastmod}</lastmod>`,
      ...LOCALES.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${esc(abs(alts[l]))}" />`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(abs(alts[DEFAULT_LOCALE]))}" />`,
      '  </url>',
    ].join('\n'),
  ),
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(DIST, 'sitemap.xml'), sitemap);
console.log(`scene: prerendered ${urls.length} pages (en + vi) with their content, 404.html, sitemap.xml, ${sheetPath.slice(1)} (${inlineStyles.size} inline styles)`);
