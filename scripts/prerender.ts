/**
 * Writes static HTML for every address after `vite build`, so that search engines and social networks
 * can read the title, description, canonical, hreflang, Open Graph tags and structured data without
 * running JS. The React app still loads as before and builds the page on top of this HTML.
 *
 *   dist/index.html, dist/<path>.html  – one file per page, in both English and Vietnamese
 *   dist/404.html, dist/vi/404.html    – the 404 page (noindex) of each language
 *   dist/sitemap.xml                   – every page, with en/vi hreflang
 *
 * The file is `<path>.html`, not `<path>/index.html`: Cloudflare Pages serves
 * `techniques/dolly-zoom.html` at /techniques/dolly-zoom and redirects /techniques/dolly-zoom/ to it,
 * which matches the canonical URL without a trailing slash. With an `index.html` in a folder it is
 * the other way round: the canonical URL would be redirected to the one with a slash. Because there
 * is a 404.html at the root, an unknown address gets a real 404 instead of falling back to index.html.
 *
 * Run: bun scripts/prerender.ts (after vite build; `bun run build` includes this step)
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { CATEGORIES, MOODS, PERSON_IDS, SCHOOL_IDS, TECHNIQUE_IDS } from '../src/content/taxonomy';
import type { ContentIndex } from '../src/content/types';
import { DEFAULT_LOCALE, LOCALES, type Locale, path, type Section } from '../src/i18n';
import { categoryMeta, fullTitle, homeMeta, moodMeta, notFoundMeta, type PageMeta, personMeta, SITE_NAME, SITE_URL, schoolMeta, sectionMeta, techniqueMeta } from '../src/seo/meta';

const ROOT = join(import.meta.dir, '..');
const DIST = join(ROOT, 'dist');
const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const content: Record<Locale, ContentIndex> = {
  vi: JSON.parse(readFileSync(join(ROOT, 'src/content/generated/index.vi.json'), 'utf8')),
  en: JSON.parse(readFileSync(join(ROOT, 'src/content/generated/index.en.json'), 'utf8')),
};
const OG_IMAGE = `${SITE_URL}/og.png`;
const OG_LOCALE: Record<Locale, string> = { vi: 'vi_VN', en: 'en_US' };

type Json = Record<string, unknown>;
interface Page {
  section?: Section;
  rest?: string;
  meta: (l: Locale) => PageMeta;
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

function article(l: Locale, url: string, meta: PageMeta, headline: string, extra: Json = {}): Json {
  return {
    '@type': 'Article',
    headline,
    description: meta.description,
    inLanguage: l,
    url,
    mainEntityOfPage: url,
    image: OG_IMAGE,
    isPartOf: website(l),
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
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
    return {
      section: 'techniques',
      rest: id,
      type: 'article',
      meta: (l) => techniqueMeta(l, pick(techniques, l, id)),
      ld: (l, url, meta) => {
        const t = pick(techniques, l, id);
        return article(l, url, meta, t.name, {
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
  ...SCHOOL_IDS.map(
    (id): Page => ({
      section: 'schools',
      rest: id,
      type: 'article',
      meta: (l) => schoolMeta(l, pick(schools, l, id)),
      ld: (l, url, meta) => {
        const s = pick(schools, l, id);
        return article(l, url, meta, T(l, s.nameVi, s.name), { alternativeHeadline: T(l, s.name, s.nameVi) });
      },
      crumbs: (l) => [[sectionName(l, 'schools'), path('schools', '', l)]],
    }),
  ),
  ...PERSON_IDS.map(
    (id): Page => ({
      section: 'people',
      rest: id,
      type: 'profile',
      meta: (l) => personMeta(l, pick(people, l, id)),
      ld: (l, url, meta) => {
        const p = pick(people, l, id);
        return {
          '@type': 'ProfilePage',
          url,
          inLanguage: l,
          isPartOf: website(l),
          mainEntity: { '@type': 'Person', name: p.name, birthDate: String(p.born), ...(p.died ? { deathDate: String(p.died) } : {}), description: meta.description },
        };
      },
      crumbs: (l) => [[sectionName(l, 'people'), path('people', '', l)]],
    }),
  ),
];

function headFor(l: Locale, page: Page | undefined, meta: PageMeta, pagePath?: string): string {
  const url = pagePath ? abs(pagePath) : undefined;
  const tags: string[] = [];
  if (url && page) {
    tags.push(`<link rel="canonical" href="${esc(url)}" />`);
    for (const alt of LOCALES) tags.push(`<link rel="alternate" hreflang="${alt}" href="${esc(abs(path(page.section, page.rest, alt)))}" />`);
    tags.push(`<link rel="alternate" hreflang="x-default" href="${esc(abs(path(page.section, page.rest, DEFAULT_LOCALE)))}" />`);
  }
  tags.push(`<meta name="robots" content="${meta.noindex ? 'noindex' : 'index, follow'}" />`);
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

function render(l: Locale, page: Page | undefined, meta: PageMeta, pagePath?: string): string {
  let html = template
    .replace(/<html lang="[^"]*">/, `<html lang="${l}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(fullTitle(meta))}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(meta.description)}" />`);
  if (!html.includes(`<html lang="${l}">`) || !html.includes('<meta name="description"')) throw new Error('index.html has no <html lang> or meta description to replace');
  html = html.replace('</head>', `${headFor(l, page, meta, pagePath)}\n  </head>`);
  return html;
}

function write(file: string, html: string) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

const urls: { loc: string; alts: Record<Locale, string> }[] = [];
let count = 0;
for (const page of pages) {
  const alts = Object.fromEntries(LOCALES.map((l) => [l, path(page.section, page.rest, l)])) as Record<Locale, string>;
  for (const l of LOCALES) {
    const p = alts[l];
    const file = join(DIST, p === '/' ? 'index.html' : `${p.slice(1)}.html`);
    write(file, render(l, page, page.meta(l), p));
    urls.push({ loc: p, alts });
    count++;
  }
}
// Pages takes the nearest 404.html, starting in the folder of the requested address and walking up:
// an unknown address under /vi gets the Vietnamese error page, everything else the one at the root.
for (const l of LOCALES) {
  const dir = l === DEFAULT_LOCALE ? DIST : join(DIST, l);
  write(join(dir, '404.html'), render(l, undefined, notFoundMeta(l)));
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...urls.map(({ loc, alts }) =>
    [
      '  <url>',
      `    <loc>${esc(abs(loc))}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      ...LOCALES.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${esc(abs(alts[l]))}" />`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(abs(alts[DEFAULT_LOCALE]))}" />`,
      '  </url>',
    ].join('\n'),
  ),
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(DIST, 'sitemap.xml'), sitemap);
console.log(`scene: prerendered ${count} pages (en + vi), 404.html, sitemap.xml (${urls.length} URLs)`);
