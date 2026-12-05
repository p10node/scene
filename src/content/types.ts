/**
 * The content schema of Scene.
 *
 * Text convention: every long string field is plain text, with paragraphs separated by "\n\n".
 * Cross-links are written wiki-style: [[id]] or [[id|display label]], where id is the id of a
 * technique, a movement or a person.
 */

export type CategoryId = 'shot-size' | 'angle' | 'framing' | 'movement' | 'lens' | 'composition' | 'lighting' | 'editing' | 'color' | 'time' | 'sound';

export type MoodId =
  | 'power'
  | 'vulnerability'
  | 'intimacy'
  | 'isolation'
  | 'tension'
  | 'unease'
  | 'awe'
  | 'dread'
  | 'energy'
  | 'calm'
  | 'realism'
  | 'dreamlike'
  | 'nostalgia'
  | 'romance'
  | 'comedy'
  | 'mystery'
  | 'revelation'
  | 'objectivity'
  | 'subjectivity'
  | 'chaos'
  | 'elegance'
  | 'melancholy';

export type Score = 1 | 2 | 3 | 4 | 5;

/** Editorial ratings, on a scale of 1–5. */
export interface Ratings {
  /** How hard it is to do well (skill, crew coordination). */
  difficulty: Score;
  /** How strongly it moves the audience when used in the right place. */
  impact: Score;
  /** How common it is in films in general. */
  ubiquity: Score;
  /** Relative cost in equipment and crew. */
  cost: Score;
}

export interface FilmExample {
  /** The familiar international release title (usually English). */
  film: string;
  year: number;
  director: string;
  /** Who is directly responsible for the technique: "Cinematography: …" / "Editing: …" / "Sound: …" ("Quay phim: …" and so on in Vietnamese). */
  craft?: string;
  /** Which scene, and what happens in the frame. */
  scene: string;
  /** Why the technique works in this scene. */
  why: string;
}

export interface Milestone {
  /** "1958", "1920s", "khoảng 1903" ("c. 1903")… */
  year: string;
  text: string;
}

export interface Reference {
  title: string;
  author?: string;
  year?: number;
  kind: 'book' | 'article' | 'video' | 'film' | 'wiki';
  /** Wikipedia URLs only (en/vi) — other sources are cited by name, without a URL. */
  url?: string;
  note?: string;
}

export interface Spec {
  /** Short label: "Ống kính" (lens), "Khoảng cách" (distance), "Độ cao máy" (camera height), "Thiết bị" (equipment)… */
  label: string;
  value: string;
}

export interface Variant {
  name: string;
  text: string;
}

export interface RelatedLink {
  id: string;
  /** The relationship: how they differ, how they combine. */
  note: string;
}

export interface Technique {
  /** kebab-case, same as the file name. */
  id: string;
  category: CategoryId;
  /** The standard English name in the craft. */
  name: string;
  /** The usual Vietnamese name. */
  nameVi: string;
  /** Abbreviation used on shot lists: "ECU", "OTS"… */
  abbr?: string;
  /** Other names (English/Vietnamese/French…). */
  aliases: string[];
  /** One sentence that captures the essence. */
  tagline: string;
  /** What it is, what it looks like in the frame. */
  definition: string;
  /** Why use it: narrative and psychological effects. Form: "Main point: explanation". */
  purpose: string[];
  /** When to use it: concrete situations. */
  whenToUse: string[];
  /** How to do it: steps in order, with concrete numbers. */
  howTo: string[];
  /** Common mistakes and how to avoid them. */
  pitfalls: string[];
  /** Typical specs. */
  specs: Spec[];
  /** Variants / sub-types. */
  variants?: Variant[];
  examples: FilmExample[];
  /** How it came about and how it changed. */
  history: string;
  milestones: Milestone[];
  /** Artistic value and critical view: where it is strong, where it is limited, when it becomes a cliché. */
  artistry: string;
  ratings: Ratings;
  moods: MoodId[];
  related: RelatedLink[];
  references: Reference[];
}

export type TimelineKind = 'invention' | 'film' | 'movement' | 'technique' | 'industry';

export interface TimelineEvent {
  id: string;
  /** Year used for sorting. */
  year: number;
  /** Display label when it is not a single year: "1919–1933". */
  yearLabel?: string;
  title: string;
  text: string;
  kind: TimelineKind;
  /** ids of related techniques. */
  techniques: string[];
  /** ids of related people. */
  people?: string[];
  /** ids of related movements. */
  schools?: string[];
}

export interface KeyFilm {
  film: string;
  year: number;
  director?: string;
  note: string;
}

export interface School {
  id: string;
  name: string;
  nameVi: string;
  /** "1919–1933" */
  period: string;
  region: string;
  tagline: string;
  /** What it is, why it matters. */
  summary: string;
  /** The historical, social and technological context that led to the movement. */
  context: string;
  /** Visual and storytelling hallmarks. */
  traits: string[];
  techniques: RelatedLink[];
  keyFilms: KeyFilm[];
  /** ids of people who have a page on the site. */
  people: string[];
  /** Other figures (without a page of their own): "Name — role". */
  otherFigures: string[];
  /** Legacy: its influence on later cinema. */
  legacy: string;
  references: Reference[];
}

export type PersonRole = 'director' | 'cinematographer' | 'editor' | 'inventor';

export interface Person {
  id: string;
  name: string;
  roles: PersonRole[];
  born: number;
  died?: number;
  country: string;
  tagline: string;
  summary: string;
  /** Signature devices: "Name of the device: description". */
  signature: string[];
  techniques: RelatedLink[];
  keyFilms: KeyFilm[];
  /** ids of the movements they belong to. */
  schools: string[];
  references: Reference[];
}

export type GlossaryGroup = 'camera' | 'lens' | 'light' | 'grip' | 'edit' | 'sound' | 'set' | 'format' | 'story';

export interface GlossaryTerm {
  term: string;
  /** The Vietnamese term, if there is one. */
  vi?: string;
  def: string;
  group: GlossaryGroup;
  /** ids of techniques/movements/people to see also. */
  see?: string[];
}

/* ---------- Light index (written by scripts/build-index.ts) ---------- */

/** The part of a technique article needed on every page: cards, search, cross-links. */
export interface TechniqueMeta extends Pick<Technique, 'id' | 'category' | 'name' | 'nameVi' | 'abbr' | 'aliases' | 'tagline' | 'moods' | 'ratings'> {
  /** ids of the related techniques (the notes are in the full article). */
  related: string[];
  /** Example films, in the same order as `examples` of the full article. */
  films: Pick<FilmExample, 'film' | 'year' | 'director'>[];
}

export interface SchoolMeta extends Pick<School, 'id' | 'name' | 'nameVi' | 'period' | 'region' | 'tagline' | 'people' | 'techniques'> {
  /** Titles of the key films. */
  films: string[];
}

export interface PersonMeta extends Pick<Person, 'id' | 'name' | 'roles' | 'born' | 'died' | 'country' | 'tagline' | 'schools' | 'techniques'> {
  films: string[];
}

export interface ContentIndex {
  /** Entries without a translation yet (as "technique:<id>"), shown in Vietnamese. */
  fallback: string[];
  techniques: TechniqueMeta[];
  schools: SchoolMeta[];
  people: PersonMeta[];
  timeline: TimelineEvent[];
  glossary: GlossaryTerm[];
}

/** technique id → the scene description of each film example, in the order of `films`. */
export type FilmScenes = Record<string, string[]>;

export interface ReferenceIndex {
  techniques: Record<string, Reference[]>;
  schools: Record<string, Reference[]>;
  people: Record<string, Reference[]>;
}
