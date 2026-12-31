import { type ComponentType, Fragment, lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router';
import { Broken, ErrorBoundary } from './components/ErrorBoundary';
import { Patch } from './components/ui';
import { hasLocale, href, loadLocale, type SearchHit, search } from './content';
import { loadFilmScenes, loadPerson, loadReferences, loadSchool, loadTechnique } from './content/load';
import { CATEGORIES } from './content/taxonomy';
import { DEFAULT_LOCALE, LOCALES, type Locale, localeFromPath, path, SEGMENTS, type Section, setLocale, switchPath, tx } from './i18n';
import { catName } from './i18n/labels';
import { NotFound } from './pages/NotFound';
import { CONTACT_EMAIL, REPOSITORY_URL, SITE_URL } from './site';

interface PageRoute {
  /** Missing = the home page. */
  section?: Section;
  /** The address ends with the id of one entry: /techniques/dolly-zoom. */
  detail?: boolean;
  Page: ComponentType;
  /** The chunk of the page. */
  load: () => Promise<unknown>;
  /** What the page shows besides the index: the full article, the scene descriptions, the sources. */
  data?: (id: string) => Promise<unknown>;
}

/** Each page is its own chunk, loaded when its route is entered. */
function page<K extends string>(load: () => Promise<Record<K, ComponentType>>, name: K, at: Pick<PageRoute, 'section' | 'detail' | 'data'> = {}): PageRoute {
  return { ...at, load, Page: lazy((): Promise<{ default: ComponentType }> => load().then((m) => ({ default: m[name] }))) };
}

const ROUTES: PageRoute[] = [
  page(() => import('./pages/Home'), 'Home'),
  page(() => import('./pages/Explore'), 'Explore', { section: 'techniques' }),
  page(() => import('./pages/Technique'), 'TechniquePage', { section: 'techniques', detail: true, data: loadTechnique }),
  page(() => import('./pages/Category'), 'Category', { section: 'category', detail: true }),
  page(() => import('./pages/Lab'), 'Lab', { section: 'lab' }),
  page(() => import('./pages/Moods'), 'Moods', { section: 'moods' }),
  page(() => import('./pages/Moods'), 'Moods', { section: 'moods', detail: true }),
  page(() => import('./pages/Timeline'), 'Timeline', { section: 'timeline' }),
  page(() => import('./pages/Schools'), 'Schools', { section: 'schools' }),
  page(() => import('./pages/Schools'), 'SchoolPage', { section: 'schools', detail: true, data: loadSchool }),
  page(() => import('./pages/People'), 'People', { section: 'people' }),
  page(() => import('./pages/People'), 'PersonPage', { section: 'people', detail: true, data: loadPerson }),
  page(() => import('./pages/Films'), 'Films', { section: 'films', data: loadFilmScenes }),
  page(() => import('./pages/Glossary'), 'Glossary', { section: 'glossary' }),
  page(() => import('./pages/References'), 'References', { section: 'references', data: loadReferences }),
];

/**
 * Loads what the page at this address needs before it can render whole: its chunk and its article.
 *
 * scripts/prerender.ts awaits this before writing the HTML of a page, and main.tsx awaits it before
 * hydrating that HTML, so both render the same thing. The index of the language has to be loaded
 * first (loadLocale). A failure is left to the page, which shows it when it renders.
 */
export async function preloadRoute(pathname: string): Promise<void> {
  const l = localeFromPath(pathname);
  const [segment, id, ...rest] = pathname
    .slice(l === DEFAULT_LOCALE ? 0 : l.length + 1)
    .split('/')
    .filter(Boolean);
  const route = rest.length ? undefined : ROUTES.find((r) => (r.section && SEGMENTS[l][r.section]) === segment && !!r.detail === (id !== undefined));
  if (!route) return;
  await Promise.allSettled([route.load(), route.data?.(id ?? '')]);
}

const nav = (): { section: Section; label: string }[] => [
  { section: 'techniques', label: tx('Kỹ thuật', 'Techniques') },
  { section: 'lab', label: tx('Phòng lab', 'Lab') },
  { section: 'moods', label: tx('Ý định', 'Intents') },
  { section: 'timeline', label: tx('Lịch sử', 'History') },
  { section: 'schools', label: tx('Trường phái', 'Movements') },
  { section: 'people', label: tx('Tác giả', 'People') },
  { section: 'films', label: tx('Phim', 'Films') },
  { section: 'glossary', label: tx('Thuật ngữ', 'Glossary') },
];

function Logo() {
  return (
    <Link to={href.home()} className="logo" aria-label={tx('Scene — trang chủ', 'Scene — home')}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 8V2h6M16 2h6v6M22 16v6h-6M8 22H2v-6" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="12" cy="12" r="3.6" fill="var(--rec)" />
      </svg>
      Scene
    </Link>
  );
}

function Palette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const navigate = useNavigate();
  const listRef = useRef<HTMLDivElement>(null);
  const hits: SearchHit[] = useMemo(() => search(q), [q]);

  const go = (h?: SearchHit) => {
    if (!h) return;
    navigate(h.href);
    onClose();
  };

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  });

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: the backdrop closes the dialog on an outside click
    <div
      className="pal"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
        else if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSel((s) => Math.min(hits.length - 1, s + 1));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSel((s) => Math.max(0, s - 1));
        } else if (e.key === 'Enter') go(hits[sel]);
      }}
    >
      <div className="pal-box" role="dialog" aria-modal="true" aria-label={tx('Tìm trong Scene', 'Search Scene')}>
        <input
          className="pal-input"
          // biome-ignore lint/a11y/noAutofocus: the search dialog opens to be typed in right away
          autoFocus
          placeholder={tx('Tìm kỹ thuật, phim, đạo diễn, thuật ngữ…', 'Search techniques, films, directors, terms…')}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setSel(0);
          }}
          role="combobox"
          aria-expanded="true"
          aria-controls="pal-list"
          aria-label={tx('Từ khoá', 'Keywords')}
        />
        <div className="pal-list" id="pal-list" role="listbox" ref={listRef}>
          {!q && (
            <p className="pal-empty">
              {tx('Gõ tên tiếng Anh, tiếng Việt hoặc viết tắt: ', 'Type an English or Vietnamese name, or an abbreviation: ')}
              <em>dolly zoom</em>, <em>{tx('góc nghiêng', 'dutch angle')}</em>, <em>OTS</em>, <em>Kubrick</em>, <em>Vertigo</em>.
            </p>
          )}
          {q && !hits.length && (
            <p className="pal-empty">
              {tx(`Không có mục nào khớp “${q}”. Thử từ ngắn hơn, hoặc mở `, `Nothing matches “${q}”. Try a shorter word, or open the `)}
              <Link to={href.glossary()} onClick={onClose} className="link">
                {tx('bảng thuật ngữ', 'glossary')}
              </Link>
              .
            </p>
          )}
          {hits.map((h, i) => (
            <a
              key={h.href + h.title}
              href={h.href}
              className="pal-item"
              role="option"
              aria-selected={i === sel}
              onMouseEnter={() => setSel(i)}
              onClick={(e) => {
                e.preventDefault();
                go(h);
              }}
            >
              <Patch color={h.patch ?? 'var(--n65)'} />
              <b>{h.title}</b>
              <small>{h.sub}</small>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function LangSwitch() {
  const { pathname, hash } = useLocation();
  const other: Locale = localeFromPath(pathname) === 'en' ? 'vi' : 'en';
  return (
    <Link
      to={switchPath(pathname, other) + hash}
      className="icon-btn lang-btn"
      hrefLang={other}
      lang={other}
      aria-label={other === 'en' ? 'Read in English' : 'Đọc bằng tiếng Việt'}
      title={other === 'en' ? 'English' : 'Tiếng Việt'}
    >
      {other === 'en' ? 'EN' : 'VI'}
    </Link>
  );
}

function Header({ onSearch }: { onSearch: () => void }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // biome-ignore lint/correctness/useExhaustiveDependencies: close the menu on every page change
  useEffect(() => setOpen(false), [pathname]);

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('scene-theme', next);
    } catch {
      /* private mode: ignore */
    }
  };

  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Logo />
        <nav className="nav" data-open={open} aria-label={tx('Điều hướng chính', 'Main navigation')}>
          {nav().map((n) => (
            <NavLink key={n.section} to={path(n.section)}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <button type="button" className="hdr-search" onClick={onSearch} aria-label={tx('Tìm kiếm (⌘K)', 'Search (⌘K)')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6.8 1.5a5.3 5.3 0 1 0 3.2 9.5l3.3 3.3 1.2-1.2-3.3-3.3a5.3 5.3 0 0 0-4.4-8.3Zm0 1.7a3.6 3.6 0 1 1 0 7.2 3.6 3.6 0 0 1 0-7.2Z" />
          </svg>
          <span>{tx('Tìm kỹ thuật, phim, tác giả', 'Search techniques, films, people')}</span>
          <kbd>⌘K</kbd>
        </button>
        <LangSwitch />
        <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={tx('Đổi giao diện sáng/tối', 'Toggle light/dark theme')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 1.6v10.8A5.4 5.4 0 0 1 8 2.6Z" />
          </svg>
        </button>
        <button type="button" className="icon-btn hdr-menu" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={tx('Mở menu', 'Open menu')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M1 3h14v1.6H1zM1 7.2h14v1.6H1zM1 11.4h14V13H1z" />
          </svg>
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="band ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <Logo />
            <p style={{ marginTop: '0.8rem', maxWidth: '34ch', color: 'var(--card-ink-2)' }}>
              {tx(
                'Sổ tay ngôn ngữ điện ảnh: xem từng kỹ thuật qua mô phỏng, đọc vì sao người làm phim dùng nó và thử áp dụng.',
                'A handbook of film language: see each technique in a simulation, read why filmmakers use it and try it yourself.',
              )}
            </p>
          </div>
          <div>
            <h2 className="cap">{tx('Nhóm kỹ thuật', 'Technique groups')}</h2>
            <ul>
              {CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link to={href.category(c.id)}>{catName(c)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="cap ftr-spacer" aria-hidden="true">
              &nbsp;
            </div>
            <ul>
              {CATEGORIES.slice(6).map((c) => (
                <li key={c.id}>
                  <Link to={href.category(c.id)}>{catName(c)}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="cap">{tx('Tra cứu', 'Browse')}</h2>
            <ul>
              {nav()
                .slice(1)
                .map((n) => (
                  <li key={n.section}>
                    <Link to={path(n.section)}>{n.label}</Link>
                  </li>
                ))}
              <li>
                <Link to={href.references()}>{tx('Tài liệu tham khảo', 'References')}</Link>
              </li>
              <li>
                {/* a file written at build time (scripts/prerender.ts), not a route of the app */}
                <a href="/llms.txt" type="text/markdown">
                  llms.txt
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="ftr-note">
          <div>
            <h2 className="cap">{tx('Về nội dung', 'About the content')}</h2>
            <p>
              {tx(
                'Mọi hình minh hoạ trên Scene là mô phỏng 3D và sơ đồ do trang tự vẽ, không phải khung hình trích từ phim. Ví dụ phim được mô tả bằng lời; đường dẫn “tìm cảnh này” mở trang tìm kiếm YouTube. Điểm đánh giá là nhận định biên tập, không phải số đo.',
                'Every illustration on Scene is a 3D simulation or a diagram drawn by the site, never a frame taken from a film. Film examples are described in words; “find this scene” links open a YouTube search. Ratings are editorial judgements, not measurements.',
              )}
            </p>
          </div>
          <div>
            <h2 className="cap">{tx('Mã nguồn mở', 'Open source')}</h2>
            <p>
              {tx('Mã nguồn, các bản mô phỏng và toàn bộ bài viết để mở tại ', 'The code, the simulations and every article are in the open at ')}
              <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
                {REPOSITORY_URL.replace('https://', '')}
              </a>
              {tx(
                '. Muốn sửa một chỗ sai hay bổ sung ví dụ, bạn sửa file nội dung ở đó rồi mở pull request. Mã nguồn: giấy phép MIT. Bài viết: CC BY 4.0. Phiên bản ',
                '. To fix a mistake or add an example, edit a content file there and open a pull request. Code: MIT licence. Text: CC BY 4.0. Version ',
              )}
              {__APP_VERSION__}.
            </p>
          </div>
          <div>
            <h2 className="cap">{tx('Liên hệ', 'Contact')}</h2>
            <p>
              {tx('Thấy một năm, một tên phim hay một chi tiết chưa đúng? Xin viết cho chúng tôi: ', 'Found a wrong year, film title or detail? Write to ')}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const landed = useRef(false);
  // biome-ignore lint/correctness/useExhaustiveDependencies: run again when the path changes
  useEffect(() => {
    if (!hash) {
      // The page the visitor landed on is already in the static HTML: the browser may have restored the
      // scroll position of a reload or of a step back in history. Go to the top only when moving on.
      if (landed.current) window.scrollTo(0, 0);
      landed.current = true;
      return;
    }
    landed.current = true;
    // lazy page: wait for the target element to appear (about 2 seconds at most)
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    let raf = 0;
    const seek = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
      else if (++tries < 120) raf = requestAnimationFrame(seek);
    };
    seek();
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);
  return null;
}

/** <link rel="alternate" hreflang> for the current page in both languages. */
function Alternates() {
  const { pathname } = useLocation();
  useEffect(() => {
    // also replaces the tags already in the static HTML (scripts/prerender.ts), so navigating does not duplicate them
    for (const el of document.head.querySelectorAll('link[rel="alternate"][hreflang]')) el.remove();
    for (const [lang, l] of [...LOCALES.map((x) => [x, x] as const), ['x-default', DEFAULT_LOCALE] as const]) {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = lang;
      link.href = SITE_URL + switchPath(pathname, l);
      document.head.append(link);
    }
  }, [pathname]);
  return null;
}

function routesFor(l: Locale) {
  const base = l === DEFAULT_LOCALE ? '' : `/${l}`;
  return (
    <Fragment key={l}>
      {ROUTES.map(({ section, detail, Page }) => {
        const at = section ? `${base}/${SEGMENTS[l][section]}${detail ? '/:id' : ''}` : base || '/';
        return <Route key={at} path={at} element={<Page />} />;
      })}
    </Fragment>
  );
}

export function App() {
  const [searching, setSearching] = useState(false);
  const [, setLoaded] = useState(0);
  const [failed, setFailed] = useState<Error>();
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  // Set the language before rendering the subtree: every content accessor and tx() reads this value.
  setLocale(locale);
  const ready = hasLocale(locale);

  useEffect(() => {
    if (ready) return;
    let live = true;
    setFailed(undefined);
    loadLocale(locale).then(
      () => live && setLoaded((n) => n + 1),
      (e: unknown) => {
        if (!live) return;
        // A tab opened before a deploy asks for a file that is gone. The address is already that of the page in
        // the other language, which is a whole HTML file: let the server send it. It cannot loop: after the
        // reload this language is loaded before the app starts (main.tsx), and without it the HTML stays as it is.
        if (navigator.onLine) window.location.reload();
        else setFailed(e instanceof Error ? e : new Error(String(e)));
      },
    );
    return () => {
      live = false;
    };
  }, [locale, ready]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        setSearching(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const wait = <div className="route-wait" role="status" aria-label={tx('Đang tải trang', 'Loading page')} />;
  if (!ready) return failed ? <Broken error={failed} /> : wait;

  return (
    <>
      <ScrollManager />
      <Alternates />
      <Header onSearch={() => setSearching(true)} />
      <main>
        <ErrorBoundary key={pathname}>
          <Suspense fallback={wait}>
            <Routes>
              {LOCALES.map(routesFor)}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
      {searching && <Palette onClose={() => setSearching(false)} />}
    </>
  );
}
