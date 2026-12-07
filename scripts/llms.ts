/**
 * Writes the files of https://llmstxt.org, for language models that read the site. In English, the
 * language at the root; the same pages in Vietnamese are under /vi.
 *
 *   dist/llms.txt       – what the site is and a link to every article, with one line about it
 *   dist/llms-full.txt  – the whole handbook in one Markdown file: every technique, movement and
 *                         filmmaker in full, the timeline and the glossary
 *
 * An article without an English file uses the Vietnamese one, as the site does. Cross-links in the
 * text ([[id]], [[id|label]]) become Markdown links to the page of the entry.
 *
 * Run: bun scripts/llms.ts (after vite build; `bun run build` includes this step)
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CATEGORIES, type Category, GLOSSARY_GROUPS_EN, MOODS, PERSON_IDS, SCHOOL_IDS, TECHNIQUE_IDS } from '../src/content/taxonomy';
import type { ContentIndex, GlossaryGroup, KeyFilm, Person, Reference, RelatedLink, School, Technique } from '../src/content/types';
import { path, type Section } from '../src/i18n';
import { homeMeta, sectionMeta, sectionName } from '../src/seo/meta';
import { REPOSITORY_URL, SITE_NAME, SITE_URL } from '../src/site';

const ROOT = join(import.meta.dir, '..');
const CONTENT = join(ROOT, 'src/content');
const DIST = join(ROOT, 'dist');
if (!existsSync(join(DIST, 'index.html'))) throw new Error('llms: dist/index.html is missing, run `bun run build`');

const index: ContentIndex = JSON.parse(readFileSync(join(CONTENT, 'generated/index.en.json'), 'utf8'));
const url = (section?: Section, rest = '') => SITE_URL + path(section, rest, 'en');

/* ---------- Text ---------- */

/** id of a technique, movement or person → its name and page. */
const entries = new Map<string, { name: string; url: string }>([
  ...index.techniques.map((t) => [t.id, { name: t.name, url: url('techniques', t.id) }] as const),
  ...index.schools.map((s) => [s.id, { name: s.name, url: url('schools', s.id) }] as const),
  ...index.people.map((p) => [p.id, { name: p.name, url: url('people', p.id) }] as const),
]);
const LINK = /\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g;
const escapeBrackets = (s: string) => s.replace(/[[\]]/g, '\\$&');
const link = (title: string, href: string) => `[${escapeBrackets(title)}](${href})`;

/** Text of an article in Markdown: cross-links become links. */
const md = (s: string) =>
  s.replace(LINK, (_, id: string, label?: string) => {
    const e = entries.get(id);
    return e ? link(label || e.name, e.url) : label || id;
  });
/** One line, without links: the label (or the name) of each cross-link stays. */
const line = (s: string) =>
  s
    .replace(LINK, (_, id: string, label?: string) => label || entries.get(id)?.name || id)
    .replace(/\s+/g, ' ')
    .trim();
const item = (title: string, href: string, note: string) => `- ${link(title, href)}: ${line(note)}`;

/* ---------- What the site is ---------- */

const counts = `${TECHNIQUE_IDS.length} techniques in ${CATEGORIES.length} groups, ${SCHOOL_IDS.length} film movements, ${PERSON_IDS.length} filmmakers, ${index.timeline.length} milestones of film history and ${index.glossary.length} terms`;
/** The paragraphs after the summary, in both files. */
const about = [
  `A handbook of film language in English and Vietnamese: ${counts}. A technique article explains what it is, why and when to use it, how to do it step by step with typical numbers, common mistakes, variants, film examples (the scene and why it works), its history and its sources. Every illustration on the site is a 3D simulation or a diagram drawn by the site, never a frame taken from a film; ratings are editorial judgements.`,
  '',
  `English is at the root, Vietnamese under /vi with Vietnamese addresses (${url('techniques', 'dolly-zoom')} ↔ ${SITE_URL}${path('techniques', 'dolly-zoom', 'vi')}). Text: CC BY 4.0, credit "Scene" with a link to ${SITE_URL}. Code: MIT. Source: ${REPOSITORY_URL}`,
  '',
];
const summary = `> ${line(homeMeta('en').description)}`;

const LISTS: Exclude<Section, 'category'>[] = ['techniques', 'lab', 'moods', 'timeline', 'schools', 'people', 'films', 'glossary', 'references'];
const techniqueTitle = (t: { name: string; abbr?: string }) => (t.abbr ? `${t.name} (${t.abbr})` : t.name);
const pickMeta = <X extends { id: string }>(list: X[], id: string): X => {
  const x = list.find((e) => e.id === id);
  if (!x) throw new Error(`llms: ${id} is missing from the index`);
  return x;
};
const years = (born: number, died?: number) => (died ? `${born}–${died}` : `born ${born}`);

/* ---------- llms.txt ---------- */

const llms = [
  `# ${SITE_NAME}`,
  '',
  summary,
  '',
  ...about,
  `The whole text of the handbook in one Markdown file: ${SITE_URL}/llms-full.txt`,
  '',
  '## Sections',
  '',
  item('Home', url(), homeMeta('en').description),
  ...LISTS.map((s) => item(sectionName('en', s), url(s), sectionMeta('en', s, Number.POSITIVE_INFINITY).description)),
  ...CATEGORIES.flatMap((c) => [
    '',
    `## ${c.name}`,
    '',
    `${c.en.question} ${line(c.en.description)} ${link(`All ${c.ids.length} techniques of the group`, url('category', c.id))}.`,
    '',
    ...c.ids.map((id) => {
      const t = pickMeta(index.techniques, id);
      return item(techniqueTitle(t), url('techniques', id), t.tagline);
    }),
  ]),
  '',
  '## Techniques by intent',
  '',
  ...MOODS.map((m) => item(m.en.label, url('moods', m.id), m.en.intent)),
  '',
  '## Film movements',
  '',
  ...SCHOOL_IDS.map((id) => {
    const s = pickMeta(index.schools, id);
    return item(s.name, url('schools', id), `${s.period}, ${s.region}. ${s.tagline}`);
  }),
  '',
  '## Filmmakers',
  '',
  ...PERSON_IDS.map((id) => {
    const p = pickMeta(index.people, id);
    return item(p.name, url('people', id), `${p.roles.join(', ')}, ${p.country}, ${years(p.born, p.died)}. ${p.tagline}`);
  }),
  '',
  '## Optional',
  '',
  item('Scene in Vietnamese', SITE_URL + path(undefined, '', 'vi'), homeMeta('vi').description),
  `- ${link('Source code and articles', REPOSITORY_URL)}: every article as a TypeScript file, the simulations and the site`,
  `- ${link('Sitemap', `${SITE_URL}/sitemap.xml`)}: every page in both languages`,
  '',
].join('\n');
writeFileSync(join(DIST, 'llms.txt'), llms);

/* ---------- llms-full.txt ---------- */

/** The English file of an article, or the Vietnamese one it falls back to. */
async function article<T>(file: string): Promise<T> {
  const en = join(CONTENT, 'en', file);
  if (existsSync(en)) {
    try {
      return (await import(en)).default as T;
    } catch (e) {
      // as in scripts/build-index.ts: a half-written translation falls back to Vietnamese
      console.warn(`scene: llms-full.txt uses the Vietnamese ${file}: ${(e as Error).message}`);
    }
  }
  return (await import(join(CONTENT, file))).default as T;
}

/** A part of an article: a heading and its lines, or nothing when it is empty. */
const part = (title: string, lines: string[]) => (lines.length ? ['', `#### ${title}`, '', ...lines] : []);
const bullets = (xs: string[]) => xs.map((x) => `- ${md(x)}`);
/** "Main point: explanation" → the main point in bold, as on the site. */
const points = (xs: string[]) =>
  xs.map((x) => {
    const i = x.indexOf(': ');
    return i > 0 && i <= 64 && !x.slice(0, i).includes('[[') ? `- **${x.slice(0, i)}:** ${md(x.slice(i + 2))}` : `- ${md(x)}`;
  });
const related = (links: RelatedLink[]) =>
  links.map((r) => {
    const e = entries.get(r.id);
    return `- ${e ? link(e.name, e.url) : r.id}: ${md(r.note)}`;
  });
const keyFilms = (films: KeyFilm[]) => films.map((f) => `- **${f.film}** (${[f.year, f.director].filter(Boolean).join(', ')}): ${md(f.note)}`);
const KIND: Record<Reference['kind'], string> = { book: 'book', article: 'article', video: 'video', film: 'film', wiki: 'Wikipedia' };
const sources = (refs: Reference[]) =>
  refs.map((r) => `- ${r.author ? `${r.author}, ` : ''}*${r.title}*${r.year ? ` (${r.year})` : ''}, ${KIND[r.kind]}${r.note ? `: ${md(r.note)}` : ''}${r.url ? ` <${r.url}>` : ''}`);
const facts = (xs: (string | false | undefined)[]) => xs.filter((x): x is string => !!x).map((x) => `- ${x}`);
const moodLabel = (id: string) => MOODS.find((m) => m.id === id)?.en.label ?? id;
const names = (ids: string[]) => ids.map((id) => (entries.has(id) ? md(`[[${id}]]`) : id)).join(', ');

function technique(t: Technique, c: Category): string[] {
  const r = t.ratings;
  return [
    '',
    `### ${techniqueTitle(t)}`,
    '',
    ...facts([
      `Page: ${url('techniques', t.id)}`,
      `Vietnamese name: ${t.nameVi}`,
      t.aliases.length > 0 && `Also called: ${t.aliases.join(', ')}`,
      `Group: ${c.name}`,
      `Ratings (editorial, 1–5): difficulty ${r.difficulty}, emotional impact ${r.impact}, how common ${r.ubiquity}, cost ${r.cost}`,
      t.moods.length > 0 && `Serves the intent: ${t.moods.map(moodLabel).join(', ')}`,
    ]),
    '',
    `*${md(t.tagline)}*`,
    ...part('What it is', [md(t.definition)]),
    ...part('Why use it', points(t.purpose)),
    ...part('When to use it', bullets(t.whenToUse)),
    ...part(
      'How to do it',
      t.howTo.map((s, i) => `${i + 1}. ${md(s)}`),
    ),
    ...part('Common mistakes', bullets(t.pitfalls)),
    ...part(
      'Typical specs',
      t.specs.map((s) => `- **${s.label}:** ${md(s.value)}`),
    ),
    ...part(
      'Variants',
      (t.variants ?? []).map((v) => `- **${v.name}:** ${md(v.text)}`),
    ),
    ...part(
      'Classic examples',
      t.examples.map((e) => `- **${e.film}** (${[e.year, e.director, e.craft].filter(Boolean).join(', ')}): ${md(e.scene)} *Why it works:* ${md(e.why)}`),
    ),
    ...part('How it came about', [md(t.history), ...(t.milestones.length ? ['', ...t.milestones.map((m) => `- **${m.year}:** ${md(m.text)}`)] : [])]),
    ...part('Artistry', [md(t.artistry)]),
    ...part('Related techniques', related(t.related)),
    ...part('References', sources(t.references)),
  ];
}

function school(s: School): string[] {
  return [
    '',
    `### ${s.name}`,
    '',
    ...facts([`Page: ${url('schools', s.id)}`, `Vietnamese name: ${s.nameVi}`, `Period: ${s.period}`, `Region: ${s.region}`]),
    '',
    `*${md(s.tagline)}*`,
    ...part('The core', [md(s.summary)]),
    ...part('Where it came from', [md(s.context)]),
    ...part('How to recognise it', points(s.traits)),
    ...part('Signature techniques', related(s.techniques)),
    ...part('Key films', keyFilms(s.keyFilms)),
    ...part('Figures', [...(s.people.length ? [`- ${names(s.people)}`] : []), ...s.otherFigures.map((f) => `- ${md(f)}`)]),
    ...part('Legacy', [md(s.legacy)]),
    ...part('References', sources(s.references)),
  ];
}

function person(p: Person): string[] {
  return [
    '',
    `### ${p.name}`,
    '',
    ...facts([`Page: ${url('people', p.id)}`, `Role: ${p.roles.join(', ')}`, `Lived: ${years(p.born, p.died)}`, `Country: ${p.country}`, p.schools.length > 0 && `Movements: ${names(p.schools)}`]),
    '',
    `*${md(p.tagline)}*`,
    ...part('Place in history', [md(p.summary)]),
    ...part('Signature moves', points(p.signature)),
    ...part('Techniques tied to the name', related(p.techniques)),
    ...part('Key films', keyFilms(p.keyFilms)),
    ...part('References', sources(p.references)),
  ];
}

const full: string[] = [`# ${SITE_NAME}: the whole handbook`, '', summary, '', ...about, `A list of the pages, one line each: ${SITE_URL}/llms.txt`];

for (const c of CATEGORIES) {
  full.push('', `## ${c.name}`, '', `${c.en.question} ${md(c.en.description)}`, '', `Page: ${url('category', c.id)}`);
  for (const id of c.ids) full.push(...technique(await article<Technique>(`techniques/${c.id}/${id}.ts`), c));
}

full.push('', '## Film movements', '', `Page: ${url('schools')}`);
for (const id of SCHOOL_IDS) full.push(...school(await article<School>(`schools/${id}.ts`)));

full.push('', '## Filmmakers', '', `Page: ${url('people')}`);
for (const id of PERSON_IDS) full.push(...person(await article<Person>(`people/${id}.ts`)));

full.push(
  '',
  '## History of film technique',
  '',
  `Page: ${url('timeline')}`,
  '',
  ...[...index.timeline]
    .sort((a, b) => a.year - b.year)
    .map((e) => {
      const see = [...e.techniques, ...(e.schools ?? []), ...(e.people ?? [])];
      return `- **${e.yearLabel ?? e.year}, ${e.title}:** ${md(e.text)}${see.length ? ` See: ${names(see)}.` : ''}`;
    }),
);

full.push('', '## Glossary', '', `Page: ${url('glossary')}`);
for (const [group, label] of Object.entries(GLOSSARY_GROUPS_EN) as [GlossaryGroup, string][]) {
  const terms = index.glossary.filter((g) => g.group === group);
  if (!terms.length) continue;
  full.push('', `### ${label}`, '', ...terms.map((g) => `- **${g.term}**${g.vi ? ` (Vietnamese: ${g.vi})` : ''}: ${md(g.def)}${g.see?.length ? ` See: ${names(g.see)}.` : ''}`));
}
full.push('');

const fullText = full.join('\n');
writeFileSync(join(DIST, 'llms-full.txt'), fullText);

const kb = (s: string) => `${Math.round(Buffer.byteLength(s) / 1024)} KB`;
console.log(`scene: llms.txt (${kb(llms)}), llms-full.txt (${kb(fullText)})`);
