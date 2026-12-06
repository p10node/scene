import { type CSSProperties, type ReactNode, useEffect } from 'react';
import { Link } from 'react-router';
import { categoryById, href, resolve } from '../content';
import { prefetchTechnique } from '../content/load';
import type { TechniqueMeta } from '../content/types';
import { tx } from '../i18n';
import { catName } from '../i18n/labels';
import { fullTitle, type PageMeta, ROBOTS_INDEX, SITE_URL } from '../seo/meta';

const LINK = /\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g;

/** Turns [[id]] / [[id|label]] into internal links. */
export function rich(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const target = resolve(m[1]);
    const label = m[2] || target?.label || m[1];
    out.push(
      target ? (
        <Link key={`${i}-${m[1]}`} to={target.href}>
          {label}
        </Link>
      ) : (
        label
      ),
    );
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/**
 * The same text with [[id]] / [[id|label]] as plain words, for text that is itself inside a link:
 * a link inside a link is not valid HTML, and a browser reading the static page closes the outer one early.
 */
export function plain(text: string): string {
  return text.replace(LINK, (_, id: string, label?: string) => label || resolve(id)?.label || id);
}

export function Prose({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={`prose ${className}`}>
      {text.split(/\n\n+/).map((p) => (
        <p key={p.slice(0, 40)}>{rich(p)}</p>
      ))}
    </div>
  );
}

/** An item of the form "Main point: explanation" → the main point in bold. */
export function Point({ text }: { text: string }) {
  const i = text.indexOf(': ');
  if (i > 0 && i <= 64 && !text.slice(0, i).includes('[[')) {
    return (
      <>
        <strong>{text.slice(0, i)}:</strong> {rich(text.slice(i + 2))}
      </>
    );
  }
  return <>{rich(text)}</>;
}

export const patchStyle = (color?: string) => ({ '--p': color }) as CSSProperties;

export function Patch({ color }: { color?: string }) {
  return <i className="patch" style={patchStyle(color)} aria-hidden="true" />;
}

export function Dots({ value, label }: { value: number; label: string }) {
  return (
    <span className="dots" role="img" aria-label={`${label}: ${value} ${tx('trên', 'of')} 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} data-on={n <= value} />
      ))}
    </span>
  );
}

export function TechniqueCard({ t }: { t: TechniqueMeta }) {
  const cat = categoryById.get(t.category);
  return (
    <Link to={href.technique(t.id)} className="tc framed" style={patchStyle(cat?.patch)} onPointerEnter={() => prefetchTechnique(t.id)} onFocus={() => prefetchTechnique(t.id)}>
      <span className="tc-name">{t.name}</span>
      <span className="tc-vi" lang="vi">
        {t.nameVi}
      </span>
      <span className="tc-tag">{t.tagline}</span>
      <span className="tc-meta">
        <span className="cap">{t.abbr ?? catName(cat)}</span>
        <span className="cap">
          {tx('Độ khó', 'Difficulty')} <Dots value={t.ratings.difficulty} label={tx('Độ khó', 'Difficulty')} />
        </span>
      </span>
    </Link>
  );
}

export function SectionHead({ title, children, action }: { title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="section-head">
      <div>
        <h2 className="d2 vi">{title}</h2>
        {children && <p style={{ marginTop: '0.6rem' }}>{children}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHead({ crumbs, title, vi, lead, children }: { crumbs?: ReactNode; title: string; vi?: boolean; lead?: ReactNode; children?: ReactNode }) {
  return (
    <header className="page-head">
      <div className="wrap">
        {crumbs && <nav className="crumbs cap">{crumbs}</nav>}
        <h1 className={`d1${vi ? ' vi' : ''}`}>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}

export const youtube = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

/** Sets the <head> of the current page: title, description, canonical, Open Graph, robots. undefined = leave as is (so a child page such as the 404 sets its own). */
export function usePageMeta(meta?: PageMeta) {
  const title = meta ? fullTitle(meta) : undefined;
  const description = meta?.description;
  const noindex = !!meta?.noindex;
  useEffect(() => {
    if (title === undefined || description === undefined) return;
    document.title = title;
    const url = SITE_URL + window.location.pathname;
    const set = (selector: string, make: () => HTMLElement, attr: string, value: string) => {
      let el = document.head.querySelector<HTMLElement>(selector);
      if (!el) {
        el = make();
        document.head.append(el);
      }
      el.setAttribute(attr, value);
    };
    const meta =
      (key: string, prop = false) =>
      () => {
        const m = document.createElement('meta');
        m.setAttribute(prop ? 'property' : 'name', key);
        return m;
      };
    set('meta[name="description"]', meta('description'), 'content', description);
    // the 404 page (noindex) has no canonical
    if (noindex) document.head.querySelector('link[rel="canonical"]')?.remove();
    else set('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url);
    set('meta[property="og:title"]', meta('og:title', true), 'content', title);
    set('meta[property="og:description"]', meta('og:description', true), 'content', description);
    set('meta[property="og:url"]', meta('og:url', true), 'content', url);
    set('meta[name="robots"]', meta('robots'), 'content', noindex ? 'noindex' : ROBOTS_INDEX);
  }, [title, description, noindex]);
}
