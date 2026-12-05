/**
 * Validates the content in src/content.
 *
 *   bun scripts/validate-content.ts                 # everything + checks that no entry is missing
 *   bun scripts/validate-content.ts <file|dir> ...  # only the given files
 */
import { existsSync, statSync } from 'node:fs';
import { basename, dirname, relative, resolve } from 'node:path';
import { Glob } from 'bun';
import { CATEGORIES, categoryOf, GLOSSARY_GROUPS, MOOD_IDS, PERSON_IDS, SCHOOL_IDS, TECHNIQUE_IDS } from '../src/content/taxonomy';

const ROOT = resolve(import.meta.dir, '..');
const CONTENT = resolve(ROOT, 'src/content');
const ALL_IDS = new Set<string>([...TECHNIQUE_IDS, ...SCHOOL_IDS, ...PERSON_IDS]);
const WIKI_URL = /^https:\/\/(en|vi)\.wikipedia\.org\/wiki\/[^\s]+$/;
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;

type Rec = Record<string, unknown>;
const problems: string[] = [];
let current = '';
/** English (src/content/en/...) usually runs shorter than Vietnamese: minimum lengths are relaxed by 25%. */
let scale = 1;
const fail = (msg: string) => problems.push(`${current}: ${msg}`);

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;
const isStr = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;
const isArr = (v: unknown): v is unknown[] => Array.isArray(v);
const isRec = (v: unknown): v is Rec => typeof v === 'object' && v !== null && !Array.isArray(v);

function keys(o: Rec, required: string[], optional: string[] = [], where = '') {
  for (const k of required) if (!(k in o)) fail(`${where}missing field "${k}"`);
  const known = new Set([...required, ...optional]);
  for (const k of Object.keys(o)) if (!known.has(k)) fail(`${where}unknown field "${k}"`);
}

function text(o: Rec, k: string, min = 1, max = Number.POSITIVE_INFINITY, where = '') {
  const v = o[k];
  if (!isStr(v)) {
    fail(`${where}"${k}" must be a non-empty string`);
    return;
  }
  const lo = min > 10 ? Math.floor(min * scale) : min;
  if (v.length < lo) fail(`${where}"${k}" is too short (${v.length} < ${lo} characters)`);
  if (v.length > max) fail(`${where}"${k}" is too long (${v.length} > ${max} characters)`);
  links(v, `${where}${k}`);
}

function links(v: string, where: string) {
  for (const m of v.matchAll(/\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g)) {
    if (!ALL_IDS.has(m[1])) fail(`${where}: link [[${m[1]}]] does not exist`);
    if (m[2] !== undefined && !m[2].trim()) fail(`${where}: empty label in [[${m[1]}|]]`);
  }
  if (/\[\[|\]\]/.test(v.replace(/\[\[[^\]|]+(?:\|[^\]]*)?\]\]/g, ''))) {
    fail(`${where}: broken [[...]] syntax`);
  }
}

function strList(o: Rec, k: string, min: number, max: number, minLen = 20) {
  const v = o[k];
  if (!isArr(v)) {
    fail(`"${k}" must be an array`);
    return;
  }
  if (v.length < min || v.length > max) fail(`"${k}" needs ${min}–${max} items (has ${v.length})`);
  v.forEach((s, i) => {
    if (!isStr(s)) {
      fail(`"${k}[${i}]" must be a string`);
      return;
    }
    if (s.length < minLen) fail(`"${k}[${i}]" is too short`);
    links(s, `${k}[${i}]`);
  });
}

function idList(o: Rec, k: string, pool: ReadonlySet<string>, min = 0, max = 99, self?: string) {
  const v = o[k];
  if (!isArr(v)) {
    fail(`"${k}" must be an array of ids`);
    return;
  }
  if (v.length < min || v.length > max) fail(`"${k}" needs ${min}–${max} ids (has ${v.length})`);
  const seen = new Set<string>();
  for (const id of v) {
    if (typeof id !== 'string' || !pool.has(id)) fail(`"${k}": invalid id "${String(id)}"`);
    else if (id === self) fail(`"${k}": points to itself`);
    else if (seen.has(id)) fail(`"${k}": repeats id "${id}"`);
    else seen.add(id);
  }
}

function relatedList(o: Rec, k: string, pool: ReadonlySet<string>, min: number, max: number, self?: string) {
  const v = o[k];
  if (!isArr(v)) {
    fail(`"${k}" must be an array`);
    return;
  }
  if (v.length < min || v.length > max) fail(`"${k}" needs ${min}–${max} items (has ${v.length})`);
  const seen = new Set<string>();
  v.forEach((r, i) => {
    if (!isRec(r)) {
      fail(`"${k}[${i}]" must be an object`);
      return;
    }
    keys(r, ['id', 'note'], [], `${k}[${i}].`);
    if (typeof r.id !== 'string' || !pool.has(r.id)) fail(`"${k}[${i}].id" is invalid: "${String(r.id)}"`);
    else if (r.id === self) fail(`"${k}[${i}]" points to itself`);
    else if (seen.has(r.id)) fail(`"${k}" repeats id "${r.id}"`);
    else seen.add(r.id);
    text(r, 'note', 15, 400, `${k}[${i}].`);
  });
}

function references(o: Rec, min: number, max: number) {
  const v = o.references;
  if (!isArr(v)) {
    fail('"references" must be an array');
    return;
  }
  if (v.length < min || v.length > max) fail(`"references" needs ${min}–${max} items (has ${v.length})`);
  v.forEach((r, i) => {
    if (!isRec(r)) {
      fail(`"references[${i}]" must be an object`);
      return;
    }
    const w = `references[${i}].`;
    keys(r, ['title', 'kind'], ['author', 'year', 'url', 'note'], w);
    text(r, 'title', 2, 200, w);
    if (!['book', 'article', 'video', 'film', 'wiki'].includes(r.kind as string)) fail(`${w}invalid kind`);
    if (r.url !== undefined && (typeof r.url !== 'string' || !WIKI_URL.test(r.url))) {
      fail(`${w}url must be an en/vi Wikipedia page (it is "${String(r.url)}")`);
    }
    if (r.kind === 'wiki' && !r.url) fail(`${w}kind "wiki" needs a url`);
    if (r.year !== undefined && (!Number.isInteger(r.year) || (r.year as number) < 1700 || (r.year as number) > 2026)) {
      fail(`${w}invalid year`);
    }
  });
}

function keyFilms(o: Rec, min: number, max: number) {
  const v = o.keyFilms;
  if (!isArr(v)) {
    fail('"keyFilms" must be an array');
    return;
  }
  if (v.length < min || v.length > max) fail(`"keyFilms" needs ${min}–${max} items (has ${v.length})`);
  v.forEach((f, i) => {
    if (!isRec(f)) {
      fail(`"keyFilms[${i}]" must be an object`);
      return;
    }
    const w = `keyFilms[${i}].`;
    keys(f, ['film', 'year', 'note'], ['director'], w);
    text(f, 'film', 1, 120, w);
    text(f, 'note', 20, 500, w);
    year(f.year, `${w}year`);
  });
}

function year(v: unknown, where: string, min = 1888) {
  if (!Number.isInteger(v) || (v as number) < min || (v as number) > 2026) fail(`${where} is invalid (${String(v)})`);
}

const TECH_POOL: ReadonlySet<string> = new Set(TECHNIQUE_IDS);
const SCHOOL_POOL: ReadonlySet<string> = new Set(SCHOOL_IDS);
const PERSON_POOL: ReadonlySet<string> = new Set(PERSON_IDS);

function technique(o: unknown, file: string) {
  if (!isRec(o)) {
    fail('the default export must be a Technique object');
    return;
  }
  keys(
    o,
    [
      'id',
      'category',
      'name',
      'nameVi',
      'aliases',
      'tagline',
      'definition',
      'purpose',
      'whenToUse',
      'howTo',
      'pitfalls',
      'specs',
      'examples',
      'history',
      'milestones',
      'artistry',
      'ratings',
      'moods',
      'related',
      'references',
    ],
    ['abbr', 'variants'],
  );
  const id = o.id as string;
  if (id !== basename(file, '.ts')) fail(`id "${id}" differs from the file name`);
  if (!TECH_POOL.has(id)) fail(`id "${id}" is not in the taxonomy`);
  const cat = categoryOf(id);
  if (cat && o.category !== cat.id) fail(`category must be "${cat.id}"`);
  if (cat && basename(dirname(file)) !== cat.id) fail(`the file must be in techniques/${cat.id}/`);
  text(o, 'name', 2, 60);
  text(o, 'nameVi', 2, 80);
  if (o.abbr !== undefined) text(o, 'abbr', 1, 12);
  if (!isArr(o.aliases) || o.aliases.some((a) => !isStr(a))) fail('"aliases" must be an array of strings');
  text(o, 'tagline', 30, 170);
  text(o, 'definition', 280, 1400);
  strList(o, 'purpose', 3, 6, 40);
  strList(o, 'whenToUse', 3, 6, 30);
  strList(o, 'howTo', 4, 8, 40);
  strList(o, 'pitfalls', 3, 5, 40);
  text(o, 'history', 550, 2600);
  text(o, 'artistry', 380, 1800);

  if (!isArr(o.specs) || o.specs.length < 2 || o.specs.length > 6) fail('"specs" needs 2–6 items');
  else
    o.specs.forEach((s, i) => {
      if (!isRec(s)) {
        fail(`specs[${i}] must be an object`);
        return;
      }
      keys(s, ['label', 'value'], [], `specs[${i}].`);
      text(s, 'label', 2, 28, `specs[${i}].`);
      text(s, 'value', 2, 120, `specs[${i}].`);
    });

  if (o.variants !== undefined) {
    if (!isArr(o.variants) || o.variants.length < 2 || o.variants.length > 7) fail('"variants" needs 2–7 items');
    else
      o.variants.forEach((s, i) => {
        if (!isRec(s)) {
          fail(`variants[${i}] must be an object`);
          return;
        }
        keys(s, ['name', 'text'], [], `variants[${i}].`);
        text(s, 'name', 2, 60, `variants[${i}].`);
        text(s, 'text', 40, 500, `variants[${i}].`);
      });
  }

  if (!isArr(o.examples) || o.examples.length < 4 || o.examples.length > 7) fail('"examples" needs 4–7 films');
  else
    o.examples.forEach((e, i) => {
      if (!isRec(e)) {
        fail(`examples[${i}] must be an object`);
        return;
      }
      const w = `examples[${i}].`;
      keys(e, ['film', 'year', 'director', 'scene', 'why'], ['craft'], w);
      text(e, 'film', 1, 120, w);
      text(e, 'director', 2, 120, w);
      text(e, 'scene', 60, 700, w);
      text(e, 'why', 50, 700, w);
      if (e.craft !== undefined) text(e, 'craft', 5, 120, w);
      year(e.year, `${w}year`);
    });

  if (!isArr(o.milestones) || o.milestones.length < 3 || o.milestones.length > 7) fail('"milestones" needs 3–7 entries');
  else
    o.milestones.forEach((m, i) => {
      if (!isRec(m)) {
        fail(`milestones[${i}] must be an object`);
        return;
      }
      keys(m, ['year', 'text'], [], `milestones[${i}].`);
      text(m, 'year', 3, 24, `milestones[${i}].`);
      text(m, 'text', 30, 420, `milestones[${i}].`);
    });

  const r = o.ratings;
  if (!isRec(r)) fail('"ratings" must be an object');
  else {
    keys(r, ['difficulty', 'impact', 'ubiquity', 'cost'], [], 'ratings.');
    for (const k of ['difficulty', 'impact', 'ubiquity', 'cost']) {
      const v = r[k];
      if (!Number.isInteger(v) || (v as number) < 1 || (v as number) > 5) fail(`ratings.${k} must be an integer 1–5`);
    }
  }
  idList(o, 'moods', new Set(MOOD_IDS), 2, 5);
  relatedList(o, 'related', TECH_POOL, 3, 7, id);
  references(o, 2, 5);
}

function school(o: unknown, file: string) {
  if (!isRec(o)) {
    fail('the default export must be a School object');
    return;
  }
  keys(o, ['id', 'name', 'nameVi', 'period', 'region', 'tagline', 'summary', 'context', 'traits', 'techniques', 'keyFilms', 'people', 'otherFigures', 'legacy', 'references']);
  if (o.id !== basename(file, '.ts')) fail('id differs from the file name');
  if (!SCHOOL_POOL.has(o.id as string)) fail('id is not in SCHOOL_IDS');
  text(o, 'name', 2, 60);
  text(o, 'nameVi', 2, 80);
  text(o, 'period', 4, 40);
  text(o, 'region', 2, 60);
  text(o, 'tagline', 30, 170);
  text(o, 'summary', 400, 1800);
  text(o, 'context', 400, 1800);
  strList(o, 'traits', 4, 8, 40);
  relatedList(o, 'techniques', TECH_POOL, 4, 10);
  keyFilms(o, 4, 8);
  idList(o, 'people', PERSON_POOL, 0, 12);
  if (!isArr(o.otherFigures) || o.otherFigures.some((a) => !isStr(a))) fail('"otherFigures" must be an array of strings');
  text(o, 'legacy', 300, 1600);
  references(o, 2, 5);
}

function person(o: unknown, file: string) {
  if (!isRec(o)) {
    fail('the default export must be a Person object');
    return;
  }
  keys(o, ['id', 'name', 'roles', 'born', 'country', 'tagline', 'summary', 'signature', 'techniques', 'keyFilms', 'schools', 'references'], ['died']);
  if (o.id !== basename(file, '.ts')) fail('id differs from the file name');
  if (!PERSON_POOL.has(o.id as string)) fail('id is not in PERSON_IDS');
  text(o, 'name', 2, 60);
  if (!isArr(o.roles) || !o.roles.length || o.roles.some((r) => !['director', 'cinematographer', 'editor', 'inventor'].includes(r as string))) {
    fail('"roles" is invalid');
  }
  year(o.born, 'born', 1850);
  if (o.died !== undefined) year(o.died, 'died', 1900);
  text(o, 'country', 2, 60);
  text(o, 'tagline', 30, 170);
  text(o, 'summary', 400, 1800);
  strList(o, 'signature', 3, 6, 50);
  relatedList(o, 'techniques', TECH_POOL, 3, 8);
  keyFilms(o, 3, 7);
  idList(o, 'schools', SCHOOL_POOL, 0, 4);
  references(o, 2, 4);
}

const timelineByLocale = { vi: new Map<string, string>(), en: new Map<string, string>() };
let timelineIds = timelineByLocale.vi;
function timeline(o: unknown) {
  if (!isArr(o)) {
    fail('the default export must be a TimelineEvent[] array');
    return;
  }
  o.forEach((e, i) => {
    if (!isRec(e)) {
      fail(`[${i}] must be an object`);
      return;
    }
    const w = `[${i}${isStr(e.id) ? ` ${e.id}` : ''}].`;
    keys(e, ['id', 'year', 'title', 'text', 'kind', 'techniques'], ['yearLabel', 'people', 'schools'], w);
    if (!isStr(e.id) || !KEBAB.test(e.id)) fail(`${w}id must be kebab-case`);
    else if (timelineIds.has(e.id)) fail(`${w}id is already used in ${timelineIds.get(e.id)}`);
    else timelineIds.set(e.id, current);
    year(e.year, `${w}year`, 1820);
    text(e, 'title', 8, 110, w);
    text(e, 'text', 140, 900, w);
    if (!['invention', 'film', 'movement', 'technique', 'industry'].includes(e.kind as string)) fail(`${w}invalid kind`);
    idList(e, 'techniques', TECH_POOL, 0, 8);
    if (e.people !== undefined) idList(e, 'people', PERSON_POOL, 0, 6);
    if (e.schools !== undefined) idList(e, 'schools', SCHOOL_POOL, 0, 4);
  });
}

const glossaryByLocale = { vi: new Map<string, string>(), en: new Map<string, string>() };
let glossaryTerms = glossaryByLocale.vi;
function glossary(o: unknown) {
  if (!isArr(o)) {
    fail('the default export must be a GlossaryTerm[] array');
    return;
  }
  o.forEach((e, i) => {
    if (!isRec(e)) {
      fail(`[${i}] must be an object`);
      return;
    }
    const w = `[${i}${isStr(e.term) ? ` ${e.term}` : ''}].`;
    keys(e, ['term', 'def', 'group'], ['vi', 'see'], w);
    text(e, 'term', 1, 60, w);
    text(e, 'def', 40, 520, w);
    if (e.vi !== undefined) text(e, 'vi', 1, 80, w);
    if (!(String(e.group) in GLOSSARY_GROUPS)) fail(`${w}invalid group`);
    if (e.see !== undefined) idList(e, 'see', ALL_IDS, 1, 4);
    const key = String(e.term).toLowerCase();
    if (glossaryTerms.has(key)) fail(`${w}same term as in ${glossaryTerms.get(key)}`);
    else glossaryTerms.set(key, current);
  });
}

/** English must really be translated: the main prose fields may not repeat the Vietnamese text verbatim. */
async function untranslated(en: unknown, viFile: string) {
  if (!existsSync(viFile)) return;
  const vi = ((await import(viFile)) as { default: unknown }).default;
  const pick = (o: unknown): string[] => {
    if (Array.isArray(o)) return o.flatMap((x) => (isRec(x) ? [String(x.text ?? x.def ?? '')] : []));
    if (!isRec(o)) return [];
    return ['tagline', 'definition', 'summary', 'history'].map((k) => String(o[k] ?? ''));
  };
  const a = pick(en);
  const b = pick(vi);
  if (a.some((t, i) => t.length > 20 && t === b[i])) fail('untranslated text left (identical to the Vietnamese)');
  // Vietnamese proper names (Trần Anh Hùng, Cánh đồng hoang) are allowed; a whole Vietnamese passage is not
  const viRatio = (t: string) => (t.match(/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/gi)?.length ?? 0) / Math.max(1, t.length);
  if (a.some((t) => t.length > 40 && viRatio(t) > 0.03)) fail('Vietnamese text left in the prose');
}

async function collect(args: string[]): Promise<string[]> {
  const out = new Set<string>();
  const targets = args.length ? args.map((a) => resolve(process.cwd(), a)) : [CONTENT];
  for (const t of targets) {
    if (!existsSync(t)) {
      problems.push(`${t}: does not exist`);
      continue;
    }
    if (statSync(t).isDirectory()) {
      for await (const f of new Glob('**/*.ts').scan({ cwd: t, absolute: true })) out.add(f);
    } else out.add(t);
  }
  return [...out].sort();
}

const args = process.argv.slice(2);
const files = await collect(args);
type Locale = 'vi' | 'en';
const newSeen = () => ({ technique: new Set<string>(), school: new Set<string>(), person: new Set<string>() });
const seenByLocale = { vi: newSeen(), en: newSeen() };
let counted = 0;

for (const file of files) {
  let rel = relative(CONTENT, file);
  const locale: Locale = rel.startsWith('en/') ? 'en' : 'vi';
  if (locale === 'en') rel = rel.slice(3);
  const kind = rel.split('/')[0];
  if (!['techniques', 'schools', 'people', 'timeline', 'glossary'].includes(kind) || rel.split('/').length < 2) continue;
  current = relative(ROOT, file);
  scale = locale === 'en' ? 0.75 : 1;
  timelineIds = timelineByLocale[locale];
  glossaryTerms = glossaryByLocale[locale];
  const seen = seenByLocale[locale];
  counted++;
  let mod: { default?: unknown };
  try {
    mod = await import(file);
  } catch (e) {
    fail(`cannot be imported: ${(e as Error).message}`);
    continue;
  }
  if (mod.default === undefined) {
    fail('no default export');
    continue;
  }
  if (locale === 'en') await untranslated(mod.default, resolve(CONTENT, rel));
  if (kind === 'techniques') {
    technique(mod.default, file);
    seen.technique.add(basename(file, '.ts'));
  } else if (kind === 'schools') {
    school(mod.default, file);
    seen.school.add(basename(file, '.ts'));
  } else if (kind === 'people') {
    person(mod.default, file);
    seen.person.add(basename(file, '.ts'));
  } else if (kind === 'timeline') timeline(mod.default);
  else glossary(mod.default);
}

if (!args.length) {
  for (const locale of ['vi', 'en'] as const) {
    current = locale === 'vi' ? 'taxonomy' : 'taxonomy (en)';
    const seen = seenByLocale[locale];
    for (const c of CATEGORIES) for (const id of c.ids) if (!seen.technique.has(id)) fail(`missing technique ${c.id}/${id}`);
    for (const id of SCHOOL_IDS) if (!seen.school.has(id)) fail(`missing movement ${id}`);
    for (const id of PERSON_IDS) if (!seen.person.has(id)) fail(`missing person ${id}`);
  }
  if (ALL_IDS.size !== TECHNIQUE_IDS.length + SCHOOL_IDS.length + PERSON_IDS.length) fail('an id is used by more than one kind (technique, movement, person)');
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n✗ ${plural(problems.length, 'problem')} in ${plural(counted, 'file')}`);
  process.exit(1);
}
for (const locale of ['vi', 'en'] as const) {
  const seen = seenByLocale[locale];
  const n = seen.technique.size + seen.school.size + seen.person.size + timelineByLocale[locale].size + glossaryByLocale[locale].size;
  if (!n) continue;
  console.log(
    `✓ ${locale}: ${seen.technique.size} techniques, ${seen.school.size} movements, ${seen.person.size} people, ${timelineByLocale[locale].size} milestones, ${glossaryByLocale[locale].size} glossary terms`,
  );
}
console.log(`✓ ${plural(counted, 'file')} valid`);
