/**
 * Builds the light index of the site from the content in src/content:
 *   generated/index.<vi|en>.json  – loaded per language: names, taglines, ratings, links, film titles, history, glossary
 *   generated/films.<vi|en>.json  – loaded by the Films page: the scene description of every example
 *   generated/refs.<vi|en>.json   – loaded by the References page: the sources of every article
 * English comes from src/content/en/...; an entry without a translation uses the Vietnamese one.
 * Full articles (techniques, movements, people) are loaded file by file when their page opens.
 *
 * Run: bun scripts/build-index.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ContentIndex, FilmScenes, GlossaryTerm, Person, ReferenceIndex, School, Technique, TimelineEvent } from '../src/content/types';

const ROOT = join(import.meta.dir, '../src/content');
const OUT = join(ROOT, 'generated');

async function load<T>(pattern: string): Promise<T[]> {
  const files = [...new Bun.Glob(pattern).scanSync({ cwd: ROOT })].sort();
  const mods = await Promise.all(
    files.map(async (f) => {
      try {
        return (await import(join(ROOT, f))).default as T;
      } catch (e) {
        // a half-written translation must not break the whole site: skip it, the entry uses Vietnamese
        if (!f.startsWith('en/')) throw e;
        console.warn(`scene: skipping ${f}: ${(e as Error).message}`);
        return undefined;
      }
    }),
  );
  return mods.filter((m): m is Awaited<T> => m !== undefined) as T[];
}

type Locale = 'vi' | 'en';
type Raw = { techniques: Technique[]; schools: School[]; people: Person[]; timeline: TimelineEvent[]; glossary: GlossaryTerm[] };

async function raw(prefix: string): Promise<Raw> {
  const [techniques, schools, people, timeline, glossary] = await Promise.all([
    load<Technique>(`${prefix}techniques/*/*.ts`),
    load<School>(`${prefix}schools/*.ts`),
    load<Person>(`${prefix}people/*.ts`),
    load<TimelineEvent[]>(`${prefix}timeline/*.ts`),
    load<GlossaryTerm[]>(`${prefix}glossary/*.ts`),
  ]);
  return { techniques, schools, people, timeline: timeline.flat(), glossary: glossary.flat() };
}

/** English: an entry without a translation uses the Vietnamese one and is recorded in `fallback`. */
function merge<T>(vi: T[], en: T[], key: (x: T) => string, fallback: string[], kind: string): T[] {
  const tr = new Map(en.map((x) => [key(x), x]));
  return vi.map((x) => {
    const t = tr.get(key(x));
    if (!t) fallback.push(`${kind}:${key(x)}`);
    return t ?? x;
  });
}

function build(c: Raw, fallback: string[] = []) {
  const index: ContentIndex = {
    fallback,
    techniques: c.techniques.map((t) => ({
      id: t.id,
      category: t.category,
      name: t.name,
      nameVi: t.nameVi,
      ...(t.abbr ? { abbr: t.abbr } : {}),
      aliases: t.aliases,
      tagline: t.tagline,
      moods: t.moods,
      ratings: t.ratings,
      related: t.related.map((r) => r.id),
      films: t.examples.map((e) => ({ film: e.film, year: e.year, director: e.director })),
    })),
    schools: c.schools.map((s) => ({
      id: s.id,
      name: s.name,
      nameVi: s.nameVi,
      period: s.period,
      region: s.region,
      tagline: s.tagline,
      people: s.people,
      techniques: s.techniques,
      films: s.keyFilms.map((f) => f.film),
    })),
    people: c.people.map((p) => ({
      id: p.id,
      name: p.name,
      roles: p.roles,
      born: p.born,
      ...(p.died ? { died: p.died } : {}),
      country: p.country,
      tagline: p.tagline,
      schools: p.schools,
      techniques: p.techniques,
      films: p.keyFilms.map((f) => f.film),
    })),
    timeline: c.timeline,
    glossary: c.glossary,
  };
  const films: FilmScenes = Object.fromEntries(c.techniques.map((t) => [t.id, t.examples.map((e) => e.scene)]));
  const refs: ReferenceIndex = {
    techniques: Object.fromEntries(c.techniques.map((t) => [t.id, t.references])),
    schools: Object.fromEntries(c.schools.map((s) => [s.id, s.references])),
    people: Object.fromEntries(c.people.map((p) => [p.id, p.references])),
  };
  return { index, films, refs };
}

const vi = await raw('');
const enRaw = await raw('en/');
const fallback: string[] = [];
const en: Raw = {
  techniques: merge(vi.techniques, enRaw.techniques, (t) => t.id, fallback, 'technique'),
  schools: merge(vi.schools, enRaw.schools, (s) => s.id, fallback, 'school'),
  people: merge(vi.people, enRaw.people, (p) => p.id, fallback, 'person'),
  timeline: merge(vi.timeline, enRaw.timeline, (e) => e.id, fallback, 'event'),
  glossary: merge(vi.glossary, enRaw.glossary, (g) => g.term.toLowerCase(), fallback, 'term'),
};
const out: Record<Locale, ReturnType<typeof build>> = { vi: build(vi), en: build(en, fallback) };

mkdirSync(OUT, { recursive: true });
const write = (name: string, data: unknown) => {
  const json = JSON.stringify(data);
  writeFileSync(join(OUT, name), json);
  return `${name} ${(json.length / 1024).toFixed(0)} KB`;
};
const sizes = (['vi', 'en'] as const).flatMap((l) => [write(`index.${l}.json`, out[l].index), write(`films.${l}.json`, out[l].films), write(`refs.${l}.json`, out[l].refs)]);
console.log(`scene: content index → ${sizes.join(', ')}${fallback.length ? ` · ${fallback.length} English entries still fall back to Vietnamese` : ''}`);
