/**
 * Two languages, English and Vietnamese. English is at the root (/techniques/...), Vietnamese under /vi (/vi/ky-thuat/...).
 *
 * The current language is derived from the URL and set by App before the page tree renders; every page
 * is rebuilt when the path changes (ErrorBoundary has key = pathname), so reading it from a module variable is safe.
 */
export type Locale = 'vi' | 'en';
export const LOCALES: Locale[] = ['en', 'vi'];
/** The language at the root, without a prefix in the URL; also the hreflang x-default. */
export const DEFAULT_LOCALE: Locale = 'en';

let current: Locale = DEFAULT_LOCALE;
export const getLocale = () => current;
export function setLocale(l: Locale) {
  current = l;
  // this module also runs in build scripts (Bun, no DOM)
  const doc = (globalThis as { document?: { documentElement: { lang: string } } }).document;
  if (doc) doc.documentElement.lang = l;
}

export const localeFromPath = (path: string): Locale => (path === '/vi' || path.startsWith('/vi/') ? 'vi' : 'en');

/** Picks the string for the current language. */
export const tx = (vi: string, en: string) => (current === 'en' ? en : vi);

/** Decimal number in each language's style (Vietnamese: decimal comma). */
export const num = (n: number, digits = 1) => {
  const s = n.toFixed(digits);
  return current === 'en' ? s : s.replace('.', ',');
};

/* ---------- Paths ---------- */

export type Section = 'techniques' | 'category' | 'lab' | 'moods' | 'timeline' | 'schools' | 'people' | 'films' | 'glossary' | 'references';

export const SEGMENTS: Record<Locale, Record<Section, string>> = {
  vi: {
    techniques: 'ky-thuat',
    category: 'nhom',
    lab: 'phong-lab',
    moods: 'cam-xuc',
    timeline: 'lich-su',
    schools: 'truong-phai',
    people: 'tac-gia',
    films: 'phim',
    glossary: 'thuat-ngu',
    references: 'tham-khao',
  },
  en: {
    techniques: 'techniques',
    category: 'group',
    lab: 'lab',
    moods: 'intents',
    timeline: 'history',
    schools: 'schools',
    people: 'people',
    films: 'films',
    glossary: 'glossary',
    references: 'references',
  },
};

const base = (l: Locale) => (l === DEFAULT_LOCALE ? '' : `/${l}`);

/** The path of a section in the current language (or the given one). */
export function path(section?: Section, rest = '', l: Locale = current): string {
  if (!section) return base(l) || '/';
  return `${base(l)}/${SEGMENTS[l][section]}${rest ? `/${rest}` : ''}`;
}

/** The filters of the technique list in the query string (/techniques?q=zoom): the only names any page reads. The same in both languages. */
export const LIST_QUERY = { group: 'nhom', text: 'q', sort: 'xep' } as const;

/**
 * Whether the query string changes what the page shows. Anything else in it (?fbclid=…, ?utm_source=…: added
 * by whoever shared the link) leaves the page as scripts/prerender.ts wrote it.
 */
export function hasListQuery(search: string): boolean {
  const params = new URLSearchParams(search);
  return Object.values(LIST_QUERY).some((name) => params.has(name));
}

/** The same page in the other language: /techniques/dolly-zoom ↔ /vi/ky-thuat/dolly-zoom. */
export function switchPath(pathname: string, to: Locale): string {
  const from = localeFromPath(pathname);
  const parts = pathname.slice(base(from).length).split('/').filter(Boolean);
  if (!parts.length) return path(undefined, '', to);
  const section = (Object.keys(SEGMENTS[from]) as Section[]).find((k) => SEGMENTS[from][k] === parts[0]);
  if (!section) return path(undefined, '', to);
  return path(section, parts.slice(1).join('/'), to);
}
