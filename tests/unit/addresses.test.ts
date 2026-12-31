import { describe, expect, test } from 'bun:test';
import { hasListQuery, LOCALES, localeFromPath, path, SEGMENTS, type Section, switchPath } from '../../src/i18n';

const SECTIONS = Object.keys(SEGMENTS.en) as Section[];

describe('addresses', () => {
  test('the language is read from the first folder, not from any address that starts with "vi"', () => {
    expect(localeFromPath('/vi')).toBe('vi');
    expect(localeFromPath('/vi/ky-thuat')).toBe('vi');
    expect(localeFromPath('/')).toBe('en');
    expect(localeFromPath('/village')).toBe('en');
  });

  test('every page switches to the other language and back', () => {
    for (const from of LOCALES) {
      const to = from === 'en' ? 'vi' : 'en';
      for (const at of [path(undefined, '', from), ...SECTIONS.flatMap((s) => [path(s, '', from), path(s, 'some-id', from)])]) {
        expect(localeFromPath(switchPath(at, to))).toBe(to);
        expect(switchPath(switchPath(at, to), from)).toBe(at);
      }
    }
  });

  test('an unknown address switches to the home page of the other language', () => {
    expect(switchPath('/nope/at-all', 'vi')).toBe('/vi');
    expect(switchPath('/vi/nope', 'en')).toBe('/');
  });
});

describe('query string', () => {
  test('the filters of the technique list change the page', () => {
    for (const search of ['?q=zoom', '?nhom=lens', '?xep=impact', '?utm_source=x&q=zoom']) expect(hasListQuery(search)).toBe(true);
  });

  test('what a shared link carries does not', () => {
    for (const search of ['', '?', '?fbclid=abc', '?utm_source=x&utm_medium=q', '?gclid=q']) expect(hasListQuery(search)).toBe(false);
  });
});
