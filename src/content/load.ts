import { useEffect, useState } from 'react';
import { getLocale, tx } from '../i18n';
import { personById, schoolById, techniqueById } from './index';
import type { FilmScenes, Person, ReferenceIndex, School, Technique } from './types';

/** Each article is its own chunk, loaded only when needed. English lives in ./en/...; without a translation the Vietnamese file is used. */
const techFiles = import.meta.glob<Technique>(['./techniques/*/*.ts', './en/techniques/*/*.ts'], { import: 'default' });
const schoolFiles = import.meta.glob<School>(['./schools/*.ts', './en/schools/*.ts'], { import: 'default' });
const personFiles = import.meta.glob<Person>(['./people/*.ts', './en/people/*.ts'], { import: 'default' });

/** The file of an article in the current language, falling back to Vietnamese. */
function pick<T>(files: Record<string, () => Promise<T>>, rel: string) {
  const l = getLocale();
  const en = l === 'en' ? files[`./en/${rel}`] : undefined;
  return { key: `${en ? 'en' : 'vi'}:${rel}`, file: en ?? files[`./${rel}`] };
}

const cache = new Map<string, Promise<unknown>>();
/** The value of every promise that has resolved, so that a render can read it without waiting (see usePromise). */
const settled = new WeakMap<Promise<unknown>, unknown>();
function once<T>(key: string, load: () => Promise<T>): Promise<T> {
  let p = cache.get(key) as Promise<T> | undefined;
  if (!p) {
    const made = load();
    p = made;
    cache.set(key, made);
    made.then(
      (value) => settled.set(made, value),
      // network error: allow a retry next time
      () => cache.delete(key),
    );
  }
  return p;
}

const missing = (what: string) => Promise.reject(new Error(tx(`Không có ${what}`, `There is no ${what}`)));

export function loadTechnique(id: string): Promise<Technique> {
  const m = techniqueById.get(id);
  if (!m) return missing(tx(`kỹ thuật ${id}`, `technique ${id}`));
  const { key, file } = pick(techFiles, `techniques/${m.category}/${id}.ts`);
  return file ? once(key, file) : missing(tx(`kỹ thuật ${id}`, `technique ${id}`));
}

export function loadSchool(id: string): Promise<School> {
  if (!schoolById.has(id)) return missing(tx(`trường phái ${id}`, `movement ${id}`));
  const { key, file } = pick(schoolFiles, `schools/${id}.ts`);
  return file ? once(key, file) : missing(tx(`trường phái ${id}`, `movement ${id}`));
}

export function loadPerson(id: string): Promise<Person> {
  if (!personById.has(id)) return missing(tx(`tác giả ${id}`, `person ${id}`));
  const { key, file } = pick(personFiles, `people/${id}.ts`);
  return file ? once(key, file) : missing(tx(`tác giả ${id}`, `person ${id}`));
}

const filmFiles = { vi: () => import('./generated/films.vi.json'), en: () => import('./generated/films.en.json') };
const refFiles = { vi: () => import('./generated/refs.vi.json'), en: () => import('./generated/refs.en.json') };
export const loadFilmScenes = () => {
  const l = getLocale();
  return once(`films:${l}`, () => filmFiles[l]().then((m) => m.default as unknown as FilmScenes));
};
export const loadReferences = () => {
  const l = getLocale();
  return once(`refs:${l}`, () => refFiles[l]().then((m) => m.default as unknown as ReferenceIndex));
};

/** Preloads when the user hovers or focuses a link. */
export const prefetchTechnique = (id: string) => {
  loadTechnique(id).catch(() => undefined);
};

/**
 * The value of a cached promise; undefined while pending, an Error on failure.
 *
 * A promise that has already resolved gives its value in the first render. scripts/prerender.ts and
 * main.tsx load the article of the page before rendering (preloadRoute in App.tsx), so the static
 * HTML holds the whole article and the first render in the browser produces the same HTML.
 */
export function usePromise<T>(get: () => Promise<T>, key: string): T | Error | undefined {
  const [state, setState] = useState<{ key: string; value: T | Error } | undefined>(() => {
    const p = get();
    // a failure is reported by the effect below; without a handler here it would count as unhandled
    p.catch(() => undefined);
    return settled.has(p) ? { key, value: settled.get(p) as T } : undefined;
  });
  // biome-ignore lint/correctness/useExhaustiveDependencies: key stands for get
  useEffect(() => {
    let live = true;
    // the same value as in the first render keeps the same state: no second render
    const set = (value: T | Error) => live && setState((s) => (s?.key === key && s.value === value ? s : { key, value }));
    get().then(set, (e: unknown) => set(e instanceof Error ? e : new Error(String(e))));
    return () => {
      live = false;
    };
  }, [key]);
  return state?.key === key ? state.value : undefined;
}
