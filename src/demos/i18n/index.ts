import { getLocale } from '../../i18n';
import { EN_DEMO } from './en';

/** The text of a simulation in the current language: specs are written in Vietnamese, English is looked up in EN_DEMO. */
export const dx = (s: string) => (getLocale() === 'en' ? (EN_DEMO[s] ?? s) : s);
