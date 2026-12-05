import { type Category, GLOSSARY_GROUPS, GLOSSARY_GROUPS_EN, type Mood } from '../content/taxonomy';
import type { GlossaryGroup, Reference } from '../content/types';
import { getLocale } from './index';

const en = () => getLocale() === 'en';

/** The name of a technique group in the current language. */
export const catName = (c?: Category) => (c ? (en() ? c.name : c.nameVi) : '');
export const catQuestion = (c: Category) => (en() ? c.en.question : c.question);
export const catDescription = (c: Category) => (en() ? c.en.description : c.description);

export const moodLabel = (m?: Mood) => (m ? (en() ? m.en.label : m.label) : '');
export const moodIntent = (m: Mood) => (en() ? m.en.intent : m.intent);

export const groupLabel = (g: GlossaryGroup) => (en() ? GLOSSARY_GROUPS_EN : GLOSSARY_GROUPS)[g];

/** Movements: main and secondary name by language (Vietnamese: Vietnamese name first; English: English name first). */
export const schoolTitle = (s: { name: string; nameVi: string }) => (en() ? s.name : s.nameVi);
export const schoolAlt = (s: { name: string; nameVi: string }) => (en() ? s.nameVi : s.name);

export const refKind = (k: Reference['kind']) =>
  (en() ? { book: 'Book', article: 'Article', video: 'Video', film: 'Film', wiki: 'Wikipedia' } : { book: 'Sách', article: 'Bài viết', video: 'Video', film: 'Phim', wiki: 'Wikipedia' })[k];
