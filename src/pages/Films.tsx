import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { PageHead, Patch, rich, usePageMeta, youtube } from '../components/ui';
import { categoryById, films, fold, href } from '../content';
import { loadFilmScenes, usePromise } from '../content/load';
import { getLocale, tx } from '../i18n';
import { sectionMeta } from '../seo/meta';

type Order = 'year' | 'title' | 'uses';
/** Films shown per batch: the whole page has close to 400 films. */
const PAGE = 60;

export function Films() {
  usePageMeta(sectionMeta(getLocale(), 'films'));
  const scenes = usePromise(loadFilmScenes, 'films');
  const [q, setQ] = useState('');
  const [order, setOrder] = useState<Order>('year');
  const [dec, setDec] = useState(0);
  const [limit, setLimit] = useState(PAGE);
  const { hash, key: visit } = useLocation();
  const landed = useRef('');

  const decades = useMemo(() => [...new Set(films().map((f) => Math.floor(f.year / 10) * 10))].sort((a, b) => a - b), []);
  const list = useMemo(() => {
    const fq = fold(q.trim());
    const out = films().filter((f) => (!dec || Math.floor(f.year / 10) * 10 === dec) && (!fq || fold(`${f.title} ${f.director}`).includes(fq)));
    if (order === 'title') out.sort((a, b) => a.title.localeCompare(b.title, 'en'));
    else if (order === 'uses') out.sort((a, b) => b.uses.length - a.uses.length || a.year - b.year);
    else out.sort((a, b) => a.year - b.year || a.title.localeCompare(b.title, 'en'));
    return out;
  }, [q, order, dec]);

  // a changed filter goes back to the first batch
  // biome-ignore lint/correctness/useExhaustiveDependencies: run only when the filter changes
  useEffect(() => setLimit(PAGE), [q, order, dec]);

  // a link /films#<film> to a film beyond the first batch: extend the list, then scroll to it. Once per
  // visit: the #<film> stays in the address, and showing more films or filtering must not scroll back to it
  useEffect(() => {
    const key = decodeURIComponent(hash.slice(1));
    if (!key || landed.current === visit) return;
    const at = list.findIndex((f) => f.key === key);
    if (at >= limit) {
      setLimit(Math.ceil((at + 1) / PAGE) * PAGE);
      return;
    }
    landed.current = visit;
    if (at >= 0) requestAnimationFrame(() => document.getElementById(key)?.scrollIntoView());
  }, [hash, visit, list, limit]);

  return (
    <>
      <PageHead
        crumbs={<span>{tx('Phim', 'Films')}</span>}
        title={tx('Phim được mổ xẻ', 'Films, taken apart')}
        vi
        lead={tx(
          `${films().length} bộ phim được dùng làm ví dụ trên Scene. Mỗi mục liệt kê cảnh nào, dùng kỹ thuật gì, và vì sao nó hiệu quả.`,
          `${films().length} films used as examples on Scene. Each entry lists the scene, the technique it uses and why it works.`,
        )}
      />
      <div className="wrap">
        <div className="toolbar">
          <input
            className="field"
            type="search"
            placeholder={tx('Tên phim hoặc đạo diễn…', 'Film title or director…')}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label={tx('Lọc phim', 'Filter films')}
            style={{ minWidth: '15rem' }}
          />
          <label className="cap" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            {tx('Thập niên', 'Decade')}
            <select className="field" value={dec} onChange={(e) => setDec(Number(e.target.value))}>
              <option value={0}>{tx('Tất cả', 'All')}</option>
              {decades.map((d) => (
                <option key={d} value={d}>
                  {d}s
                </option>
              ))}
            </select>
          </label>
          <fieldset className="chips">
            <legend className="sr-only">{tx('Sắp xếp', 'Sort')}</legend>
            {(
              [
                ['year', tx('Theo năm', 'By year')],
                ['title', 'A–Z'],
                ['uses', tx('Nhiều kỹ thuật nhất', 'Most techniques')],
              ] as const
            ).map(([k, label]) => (
              <button key={k} type="button" className="chip" aria-pressed={order === k} onClick={() => setOrder(k)}>
                {label}
              </button>
            ))}
          </fieldset>
          <span className="cap" style={{ marginLeft: 'auto' }}>
            {tx(`${list.length} phim`, `${list.length} ${list.length === 1 ? 'film' : 'films'}`)}
          </span>
        </div>

        <ol className="film-list">
          {list.slice(0, limit).map((f) => (
            <li key={f.key} id={f.key} className="film">
              <div className="film-head">
                <span className="num">{f.year}</span>
                <h2 className="d4">{f.title}</h2>
                <span className="muted">{f.director}</span>
                <a className="cap films-yt" href={youtube(`${f.title} ${f.year}`)} target="_blank" rel="noreferrer">
                  YouTube ↗
                </a>
              </div>
              <ul className="film-uses">
                {f.uses.map((u) => (
                  <li key={u.technique.id}>
                    <Link to={href.technique(u.technique.id)} className="chip">
                      <Patch color={categoryById.get(u.technique.category)?.patch} />
                      {u.technique.name}
                    </Link>
                    <p>{scenes && !(scenes instanceof Error) ? rich(scenes[u.technique.id]?.[u.index] ?? '') : <span className="skel-line" aria-hidden="true" />}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        {list.length > limit && (
          <div className="more">
            <button type="button" className="btn btn-line" onClick={() => setLimit((n) => n + PAGE)}>
              {tx(`Xem thêm ${Math.min(PAGE, list.length - limit)} phim`, `Show ${Math.min(PAGE, list.length - limit)} more films`)}
            </button>
            <span className="cap">{tx(`Đang hiện ${limit} trên ${list.length}`, `Showing ${limit} of ${list.length}`)}</span>
          </div>
        )}
        {!list.length && <p className="empty">{tx('Không có phim nào khớp bộ lọc.', 'No films match these filters.')}</p>}
      </div>
    </>
  );
}
