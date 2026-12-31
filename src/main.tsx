import '@fontsource-variable/big-shoulders-display/wght';
import '@fontsource-variable/literata/opsz';
import '@fontsource-variable/literata/opsz-italic';
import '@fontsource-variable/jetbrains-mono/wght';
import './styles/global.css';
import './styles/demos.css';
import './styles/pages.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App, preloadRoute } from './App';
import { loadLocale } from './content';
import { hasListQuery, localeFromPath, setLocale } from './i18n';

// Load the index in the language of the URL before the first render (en at the root, vi under /vi).
const { pathname, search } = window.location;
const locale = localeFromPath(pathname);
setLocale(locale);
await loadLocale(locale);

const root = document.getElementById('root');
if (root) {
  const app = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );
  // scripts/prerender.ts wrote the HTML of the page into #root and its address into data-page.
  // When that is the page being opened, React takes over the HTML as it is (after loading what the
  // page needs, so that the first render produces the same HTML). Otherwise (the dev server, the 404
  // page shown at an unknown address, a list opened with a filter in the query string) the page is
  // rendered from scratch and replaces whatever is in #root.
  if (root.dataset.page === pathname && !hasListQuery(search)) {
    await preloadRoute(pathname);
    // In the static HTML the inline style of an element is in data-style, applied by a stylesheet: the
    // Content-Security-Policy does not allow style attributes in HTML (scripts/prerender.ts). Turn each
    // into the real inline style React expects and updates from here on. Setting properties through
    // the CSSOM is allowed, and the declarations are the same, so nothing moves on screen.
    for (const el of root.querySelectorAll<HTMLElement | SVGElement>('[data-style]')) {
      for (const declaration of (el.getAttribute('data-style') ?? '').split(';')) {
        const at = declaration.indexOf(':');
        if (at > 0) el.style.setProperty(declaration.slice(0, at).trim(), declaration.slice(at + 1).trim());
      }
      el.removeAttribute('data-style');
    }
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}
