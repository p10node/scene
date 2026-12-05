import '@fontsource-variable/big-shoulders-display/wght';
import '@fontsource-variable/literata/opsz';
import '@fontsource-variable/literata/opsz-italic';
import '@fontsource-variable/jetbrains-mono/wght';
import './styles/global.css';
import './styles/demos.css';
import './styles/pages.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import { loadLocale } from './content';
import { localeFromPath, setLocale } from './i18n';

// Load the index in the language of the URL before the first render (en at the root, vi under /vi).
const locale = localeFromPath(window.location.pathname);
setLocale(locale);
await loadLocale(locale);

const root = document.getElementById('root');
if (root) {
  createRoot(root).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  );
}
