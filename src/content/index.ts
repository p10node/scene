import { getLocale, type Locale, path } from '../i18n';
import { catName, moodIntent, moodLabel, schoolTitle } from '../i18n/labels';
import { CATEGORIES, type Category, MOODS, PERSON_IDS, SCHOOL_IDS } from './taxonomy';
import type { ContentIndex, GlossaryTerm, MoodId, PersonMeta, SchoolMeta, TechniqueMeta, TimelineEvent } from './types';

/* ---------- Index per language (written by scripts/build-index.ts; full articles load through ./load) ---------- */

export interface FilmUse {
  technique: TechniqueMeta;
  /** Position of the example in the article, to fetch the scene description from loadFilmScenes(). */
  index: number;
}
export interface Film {
  key: string;
  title: string;
  year: number;
  director: string;
  uses: FilmUse[];
}

interface Doc {
  kind: SearchHit['kind'];
  title: string;
  sub: string;
  href: string;
  patch?: string;
  strong: string;
  weak: string;
}

interface Bundle {
  locale: Locale;
  techniques: TechniqueMeta[];
  schools: SchoolMeta[];
  people: PersonMeta[];
  timeline: TimelineEvent[];
  glossary: GlossaryTerm[];
  films: Film[];
  fallback: Set<string>;
  techniqueById: Map<string, TechniqueMeta>;
  schoolById: Map<string, SchoolMeta>;
  personById: Map<string, PersonMeta>;
  filmByKey: Map<string, Film>;
  docs?: Doc[];
}

const loaders: Record<Locale, () => Promise<{ default: unknown }>> = {
  vi: () => import('./generated/index.vi.json'),
  en: () => import('./generated/index.en.json'),
};

const bundles: Partial<Record<Locale, Bundle>> = {};
const present = <T>(v: T | undefined): v is T => v !== undefined;
const byId = <T extends { id: string }>(list: T[]) => new Map(list.map((x) => [x.id, x]));

export function fold(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

export function slug(s: string): string {
  return fold(s)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const filmKey = (title: string, year: number) => `${slug(title.replace(/^(the|a|an)\s+/i, ''))}-${year}`;

function makeBundle(locale: Locale, data: ContentIndex): Bundle {
  const techniqueById = byId(data.techniques);
  const schoolById = byId(data.schools);
  const personById = byId(data.people);
  const techniques = CATEGORIES.flatMap((c) => c.ids.map((id) => techniqueById.get(id))).filter(present);
  const films = new Map<string, Film>();
  for (const t of techniques) {
    t.films.forEach((e, index) => {
      const key = filmKey(e.film, e.year);
      let f = films.get(key);
      if (!f) {
        f = { key, title: e.film, year: e.year, director: e.director, uses: [] };
        films.set(key, f);
      }
      if (!f.uses.some((u) => u.technique.id === t.id)) f.uses.push({ technique: t, index });
    });
  }
  // 'en' is named so that the order is the same in the prerender and in every browser, whatever its language
  const filmList = [...films.values()].sort((a, b) => a.year - b.year || a.title.localeCompare(b.title, 'en'));
  return {
    locale,
    techniques,
    schools: SCHOOL_IDS.map((id) => schoolById.get(id)).filter(present),
    people: PERSON_IDS.map((id) => personById.get(id)).filter(present),
    timeline: [...data.timeline].sort((a, b) => a.year - b.year),
    glossary: [...data.glossary].sort((a, b) => a.term.localeCompare(b.term, 'en', { sensitivity: 'base' })),
    films: filmList,
    fallback: new Set(data.fallback),
    techniqueById,
    schoolById,
    personById,
    filmByKey: new Map(filmList.map((f) => [f.key, f])),
  };
}

/** Loads the index of one language (once). The app awaits this before rendering pages. */
export async function loadLocale(l: Locale): Promise<void> {
  if (bundles[l]) return;
  const mod = await loaders[l]();
  bundles[l] ??= makeBundle(l, mod.default as ContentIndex);
}
export const hasLocale = (l: Locale) => !!bundles[l];

function B(): Bundle {
  const b = bundles[getLocale()] ?? bundles.vi ?? bundles.en;
  if (!b) throw new Error('The content index is not loaded (call loadLocale before rendering pages)');
  return b;
}

/* ---------- Accessors (always in the current language) ---------- */

type Lookup<T> = Pick<Map<string, T>, 'get' | 'has'>;
export const techniqueById: Lookup<TechniqueMeta> = { get: (id) => B().techniqueById.get(id), has: (id) => B().techniqueById.has(id) };
export const schoolById: Lookup<SchoolMeta> = { get: (id) => B().schoolById.get(id), has: (id) => B().schoolById.has(id) };
export const personById: Lookup<PersonMeta> = { get: (id) => B().personById.get(id), has: (id) => B().personById.has(id) };
export const filmByKey: Lookup<Film> = { get: (k) => B().filmByKey.get(k), has: (k) => B().filmByKey.has(k) };

/** Techniques in the lesson order of the taxonomy. */
export const techniques = () => B().techniques;
export const schools = () => B().schools;
export const people = () => B().people;
export const timeline = () => B().timeline;
export const glossary = () => B().glossary;
export const films = () => B().films;

/** This entry is shown in Vietnamese because it has no translation yet. */
export const untranslated = (kind: 'technique' | 'school' | 'person', id: string) => B().fallback.has(`${kind}:${id}`);

export const categoryById = new Map<string, Category>(CATEGORIES.map((c) => [c.id, c]));
export const moodById = new Map(MOODS.map((m) => [m.id, m]));

export function techniquesIn(categoryId: string): TechniqueMeta[] {
  return techniques().filter((t) => t.category === categoryId);
}

export function techniquesForMood(mood: MoodId): TechniqueMeta[] {
  return techniques()
    .filter((t) => t.moods.includes(mood))
    .sort((a, b) => b.ratings.impact - a.ratings.impact);
}

/** The previous/next technique in lesson order (continuing into the neighbouring group). */
export function neighbors(t: TechniqueMeta): { prev?: TechniqueMeta; next?: TechniqueMeta } {
  const list = techniques();
  const i = list.findIndex((x) => x.id === t.id);
  return { prev: list[i - 1], next: list[i + 1] };
}

/* ---------- Links ---------- */

export type EntityKind = 'technique' | 'school' | 'person';
export interface Entity {
  kind: EntityKind;
  id: string;
  label: string;
  href: string;
}

/** Paths in the current language: /techniques/… or /vi/ky-thuat/… */
export const href = {
  home: () => path(),
  techniques: () => path('techniques'),
  technique: (id: string) => path('techniques', id),
  category: (id: string) => path('category', id),
  lab: () => path('lab'),
  moods: () => path('moods'),
  mood: (id: string) => path('moods', id),
  timeline: (event?: string) => `${path('timeline')}${event ? `#${event}` : ''}`,
  schools: () => path('schools'),
  school: (id: string) => path('schools', id),
  people: () => path('people'),
  person: (id: string) => path('people', id),
  films: () => path('films'),
  film: (key: string) => `${path('films')}#${key}`,
  glossary: (term?: string) => `${path('glossary')}${term ? `#${slug(term)}` : ''}`,
  references: () => path('references'),
};

export function resolve(id: string): Entity | undefined {
  const t = techniqueById.get(id);
  if (t) return { kind: 'technique', id, label: t.name, href: href.technique(id) };
  const s = schoolById.get(id);
  if (s) return { kind: 'school', id, label: schoolTitle(s), href: href.school(id) };
  const p = personById.get(id);
  if (p) return { kind: 'person', id, label: p.name, href: href.person(id) };
  return undefined;
}

/* ---------- Reverse lookups ---------- */

export const schoolsUsing = (techId: string) => schools().filter((s) => s.techniques.some((r) => r.id === techId));
export const peopleUsing = (techId: string) => people().filter((p) => p.techniques.some((r) => r.id === techId));
export const eventsFor = (techId: string) => timeline().filter((e) => e.techniques.includes(techId));
export const eventsForPerson = (id: string) => timeline().filter((e) => e.people?.includes(id));
export const eventsForSchool = (id: string) => timeline().filter((e) => e.schools?.includes(id));
export const schoolsOfPerson = (id: string) => schools().filter((s) => s.people.includes(id));
/** Other techniques that point to this one without being pointed back to. */
export function backlinks(t: TechniqueMeta): TechniqueMeta[] {
  const own = new Set(t.related);
  return techniques().filter((x) => x.id !== t.id && !own.has(x.id) && x.related.includes(t.id));
}

/* ---------- Search ---------- */

export interface SearchHit {
  kind: 'technique' | 'school' | 'person' | 'film' | 'term' | 'category' | 'mood';
  title: string;
  sub: string;
  href: string;
  patch?: string;
  score: number;
}

/** The search index of the current language, built on first use. Finds both Vietnamese and English names. */
function docs(): Doc[] {
  const b = B();
  if (b.docs) return b.docs;
  const en = b.locale === 'en';
  const L = (vi: string, e: string) => (en ? e : vi);
  b.docs = [
    ...CATEGORIES.map((c) => ({
      kind: 'category' as const,
      title: catName(c),
      sub: `${L('Nhóm', 'Group')} · ${en ? c.nameVi : c.name}`,
      href: href.category(c.id),
      patch: c.patch,
      strong: fold(`${c.nameVi} ${c.name}`),
      weak: '',
    })),
    ...b.techniques.map((t) => ({
      kind: 'technique' as const,
      title: t.name,
      sub: `${t.nameVi} · ${catName(categoryById.get(t.category))}`,
      href: href.technique(t.id),
      patch: categoryById.get(t.category)?.patch,
      strong: fold(`${t.name} ${t.nameVi} ${t.abbr ?? ''} ${t.aliases.join(' ')}`),
      weak: fold(`${t.tagline} ${t.films.map((e) => `${e.film} ${e.director}`).join(' ')}`),
    })),
    ...b.people.map((p) => ({
      kind: 'person' as const,
      title: p.name,
      sub: `${L('Tác giả', 'Filmmaker')} · ${p.country}`,
      href: href.person(p.id),
      strong: fold(p.name),
      weak: fold(`${p.tagline} ${p.films.join(' ')}`),
    })),
    ...b.schools.map((s) => ({
      kind: 'school' as const,
      title: schoolTitle(s),
      sub: `${L('Trường phái', 'Movement')} · ${s.period}`,
      href: href.school(s.id),
      strong: fold(`${s.name} ${s.nameVi}`),
      weak: fold(s.tagline),
    })),
    ...MOODS.map((m) => ({
      kind: 'mood' as const,
      title: moodLabel(m),
      sub: L('Tra theo ý định', 'Browse by intent'),
      href: href.mood(m.id),
      strong: fold(`${m.label} ${m.en.label}`),
      weak: fold(moodIntent(m)),
    })),
    ...b.films.map((f) => ({
      kind: 'film' as const,
      title: `${f.title} (${f.year})`,
      sub: `${L('Phim', 'Film')} · ${f.director}`,
      href: href.film(f.key),
      strong: fold(f.title),
      weak: fold(f.director),
    })),
    ...b.glossary.map((g) => ({
      kind: 'term' as const,
      title: g.term,
      sub: `${L('Thuật ngữ', 'Term')}${g.vi ? ` · ${g.vi}` : ''}`,
      href: href.glossary(g.term),
      strong: fold(`${g.term} ${g.vi ?? ''}`),
      weak: '',
    })),
  ];
  return b.docs;
}

const KIND_BOOST: Record<SearchHit['kind'], number> = {
  technique: 30,
  category: 26,
  person: 20,
  school: 20,
  mood: 12,
  film: 8,
  term: 4,
};

export function search(query: string, limit = 24): SearchHit[] {
  const q = fold(query.trim());
  if (!q) return [];
  const words = q.split(/\s+/);
  const hits: SearchHit[] = [];
  for (const d of docs()) {
    let score = 0;
    let ok = true;
    for (const w of words) {
      const i = d.strong.indexOf(w);
      if (i >= 0) score += i === 0 || d.strong[i - 1] === ' ' ? 60 : 35;
      else if (d.weak.includes(w)) score += 10;
      else {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    if (d.strong.startsWith(q)) score += 80;
    const { strong: _s, weak: _w, ...hit } = d;
    hits.push({ ...hit, score: score + KIND_BOOST[d.kind] });
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

export const stats = () => {
  const b = B();
  return {
    techniques: b.techniques.length,
    categories: CATEGORIES.length,
    films: b.films.length,
    people: b.people.length,
    schools: b.schools.length,
    events: b.timeline.length,
    terms: b.glossary.length,
  };
};
