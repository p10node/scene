import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { PageHead, usePageMeta } from '../components/ui';
import { href, people, schools, techniques } from '../content';
import { loadReferences, usePromise } from '../content/load';
import type { Reference, ReferenceIndex } from '../content/types';
import { getLocale, tx } from '../i18n';
import { schoolTitle } from '../i18n/labels';
import { sectionMeta } from '../seo/meta';

const kindLabel = (k: Reference['kind']) => ({ book: tx('Sách', 'Books'), article: tx('Bài viết', 'Articles'), video: 'Video', film: tx('Phim tài liệu', 'Documentaries'), wiki: 'Wikipedia' })[k];
const ORDER: Reference['kind'][] = ['book', 'film', 'video', 'article', 'wiki'];

interface Agg {
  ref: Reference;
  cited: { label: string; to: string }[];
}

function collect(refs: ReferenceIndex): Agg[] {
  const m = new Map<string, Agg>();
  const add = (refs: Reference[], label: string, to: string) => {
    for (const r of refs) {
      const key = `${r.kind}|${r.title.toLowerCase().trim()}|${(r.author ?? '').toLowerCase()}`;
      const a = m.get(key) ?? { ref: r, cited: [] };
      if (!a.cited.some((c) => c.to === to)) a.cited.push({ label, to });
      if (!a.ref.url && r.url) a.ref = { ...a.ref, url: r.url };
      m.set(key, a);
    }
  };
  for (const t of techniques()) add(refs.techniques[t.id] ?? [], t.name, href.technique(t.id));
  for (const s of schools()) add(refs.schools[s.id] ?? [], schoolTitle(s), href.school(s.id));
  for (const p of people()) add(refs.people[p.id] ?? [], p.name, href.person(p.id));
  return [...m.values()].sort((a, b) => b.cited.length - a.cited.length || a.ref.title.localeCompare(b.ref.title, 'en'));
}

export function References() {
  usePageMeta(sectionMeta(getLocale(), 'references'));
  const refs = usePromise(loadReferences, 'refs');
  const all = useMemo(() => (refs && !(refs instanceof Error) ? collect(refs) : []), [refs]);
  const [kind, setKind] = useState<Reference['kind']>('book');
  const list = all.filter((a) => a.ref.kind === kind);

  return (
    <>
      <PageHead
        crumbs={<span>{tx('Tham khảo', 'References')}</span>}
        title={tx('Thư viện tham khảo', 'Reference library')}
        vi
        lead={tx(
          'Mọi sách, phim tài liệu, video và trang tra cứu được dẫn trên Scene, gộp lại và xếp theo số bài trích dẫn. Muốn học sâu, hãy bắt đầu từ những cuốn đứng đầu danh sách sách.',
          'Every book, documentary, video and reference page cited on Scene, merged and ranked by how many articles cite it. To go deeper, start with the books at the top of the list.',
        )}
      />
      <div className="wrap section" style={{ paddingTop: '1rem' }}>
        <div className="toolbar">
          <fieldset className="chips" aria-label={tx('Loại tài liệu', 'Source type')}>
            {ORDER.map((k) => (
              <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => setKind(k)}>
                {kindLabel(k)}
                <span className="num" style={{ opacity: 0.6 }}>
                  {all.filter((a) => a.ref.kind === k).length}
                </span>
              </button>
            ))}
          </fieldset>
        </div>
        <ol className="lib">
          {list.map(({ ref: r, cited }) => (
            <li key={r.title + (r.author ?? '')}>
              <div>
                {r.url ? (
                  <a href={r.url} target="_blank" rel="noreferrer" className="link lib-title">
                    {r.title}
                  </a>
                ) : (
                  <span className="lib-title it">{r.title}</span>
                )}
                <span className="muted">
                  {r.author && ` · ${r.author}`}
                  {r.year && ` (${r.year})`}
                </span>
              </div>
              <p className="lib-cited">
                <span className="cap">{tx(`Dẫn trong ${cited.length} bài`, `Cited in ${cited.length} ${cited.length === 1 ? 'article' : 'articles'}`)}</span>{' '}
                {cited.slice(0, 8).map((c, i) => (
                  <span key={c.to}>
                    {i > 0 && ', '}
                    <Link to={c.to} className="link">
                      {c.label}
                    </Link>
                  </span>
                ))}
                {cited.length > 8 && <span className="muted">{tx(` và ${cited.length - 8} bài khác`, ` and ${cited.length - 8} more`)}</span>}
              </p>
            </li>
          ))}
        </ol>
        {!refs && (
          <p className="empty" aria-busy="true">
            {tx('Đang tải thư viện…', 'Loading the library…')}
          </p>
        )}
        {refs instanceof Error && (
          <p className="empty" role="alert">
            {tx(`Không tải được thư viện (${refs.message}).`, `Could not load the library (${refs.message}).`)}
          </p>
        )}
        {refs && !(refs instanceof Error) && !list.length && <p className="empty">{tx('Chưa có tài liệu loại này.', 'No sources of this type yet.')}</p>}
      </div>
    </>
  );
}
