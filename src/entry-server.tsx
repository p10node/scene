/**
 * The app rendered to HTML outside the browser. Built by `vite build --ssr` and used only by
 * scripts/prerender.ts, which writes the result into the static page of every address.
 */
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import { App, preloadRoute } from './App';
import { loadLocale } from './content';
import { localeFromPath, setLocale } from './i18n';

/**
 * The HTML the app shows at this address once everything it needs has loaded: the same tree as in
 * main.tsx, so that the browser can hydrate it.
 *
 * The language is a module variable (see i18n), so pages have to be rendered one after another.
 */
export async function renderPage(pathname: string): Promise<string> {
  const locale = localeFromPath(pathname);
  setLocale(locale);
  await loadLocale(locale);
  await preloadRoute(pathname);

  const errors: unknown[] = [];
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={pathname}>
        <App />
      </StaticRouter>
    </StrictMode>,
    {
      // Never move a part of the page out of place to be put back by an inline script (React does
      // that to large Suspense boundaries when streaming): the page has to be whole without JS.
      progressiveChunkSize: Number.MAX_SAFE_INTEGER,
      // Without this an error leaves a hole for the browser to fill and the build goes on.
      onError: (e) => {
        errors.push(e);
      },
    },
  );
  if (errors.length) throw new Error(`${pathname}: ${errors.map((e) => (e instanceof Error ? e.message : String(e))).join('; ')}`, { cause: errors[0] });
  return new Response(prelude).text();
}
