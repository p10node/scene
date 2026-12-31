import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { PageHead, Patch, patchStyle, TechniqueCard, usePageMeta } from '../components/ui';
import { fold, href, techniqueById } from '../content';
import { CATEGORIES, categoryOf, TECHNIQUE_IDS } from '../content/taxonomy';
import type { TechniqueMeta } from '../content/types';
import { getLocale, LIST_QUERY, tx } from '../i18n';
import { catName } from '../i18n/labels';
import { sectionMeta } from '../seo/meta';

type Sort = 'order' | 'difficulty' | 'impact' | 'ubiquity' | 'cost';
const sorts = (): { id: Sort; label: string }[] => [
  { id: 'order', label: tx('Theo nhóm', 'By group') },
  { id: 'impact', label: tx('Tác động mạnh', 'Strongest impact') },
  { id: 'ubiquity', label: tx('Phổ biến nhất', 'Most common') },
  { id: 'difficulty', label: tx('Khó nhất', 'Hardest') },
  { id: 'cost', label: tx('Tốn kém nhất', 'Most expensive') },
];

const haystack = (t: TechniqueMeta) => fold([t.name, t.nameVi, t.abbr ?? '', ...t.aliases, t.tagline].join(' '));

function PendingCard({ id }: { id: string }) {
  const cat = categoryOf(id);
  return (
    <Link to={href.technique(id)} className="tc tc-pending framed" style={patchStyle(cat?.patch)}>
      <span className="tc-name">{id.replace(/-/g, ' ')}</span>
      <span className="tc-tag">{tx('Bài viết đang biên soạn. Bản mô phỏng đã xem được.', 'Article in progress. The simulation already works.')}</span>
      <span className="tc-meta">
        <span className="cap">{catName(cat)}</span>
      </span>
    </Link>
  );
}

export function Explore() {
  usePageMeta(sectionMeta(getLocale(), 'techniques'));
  const [params, setParams] = useSearchParams();
  const cat = params.get(LIST_QUERY.group) ?? '';
  const q = params.get(LIST_QUERY.text) ?? '';
  const sort = (params.get(LIST_QUERY.sort) as Sort) || 'order';

  const set = (k: keyof typeof LIST_QUERY, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(LIST_QUERY[k], v);
    else next.delete(LIST_QUERY[k]);
    setParams(next, { replace: true });
  };

  const items = useMemo(() => {
    const fq = fold(q.trim());
    const ids = TECHNIQUE_IDS.filter((id) => !cat || categoryOf(id)?.id === cat);
    const list = ids.map((id) => ({ id, t: techniqueById.get(id) })).filter(({ id, t }) => !fq || (t ? haystack(t).includes(fq) : fold(id.replace(/-/g, ' ')).includes(fq)));
    if (sort !== 'order') {
      list.sort((a, b) => (b.t?.ratings[sort] ?? -1) - (a.t?.ratings[sort] ?? -1));
    }
    return list;
  }, [cat, q, sort]);

  const ready = items.filter((i) => i.t).length;

  return (
    <>
      <PageHead
        crumbs={<span>{tx('Kho kỹ thuật', 'Technique library')}</span>}
        title={tx('Các kỹ thuật', 'All techniques')}
        vi
        lead={tx(
          `${TECHNIQUE_IDS.length} kỹ thuật trong ${CATEGORIES.length} nhóm, từ cỡ cảnh, góc máy tới dựng phim và âm thanh. Mỗi bài có bản mô phỏng chạy thật, lý do dùng, cách làm, ví dụ phim và lịch sử hình thành.`,
          `${TECHNIQUE_IDS.length} techniques in ${CATEGORIES.length} groups, from shot sizes and camera angles to editing and sound. Every article has a working simulation, the reasons to use it, how to do it, film examples and how it came about.`,
        )}
      />
      <div className="wrap">
        <div className="toolbar">
          <input
            className="field"
            type="search"
            placeholder={tx('Lọc theo tên, viết tắt…', 'Filter by name or abbreviation…')}
            value={q}
            onChange={(e) => set('text', e.target.value)}
            aria-label={tx('Lọc kỹ thuật', 'Filter techniques')}
            style={{ minWidth: '15rem' }}
          />
          <label className="cap" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            {tx('Sắp xếp', 'Sort')}
            <select className="field" value={sort} onChange={(e) => set('sort', e.target.value === 'order' ? '' : e.target.value)}>
              {sorts().map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <span className="cap" style={{ marginLeft: 'auto' }}>
            {tx(`${items.length} kỹ thuật · ${ready} bài đã viết`, `${items.length} techniques · ${ready} articles`)}
          </span>
        </div>
        <fieldset className="chips" aria-label={tx('Lọc theo nhóm', 'Filter by group')} style={{ paddingBottom: '1.25rem' }}>
          <button type="button" className="chip" aria-pressed={!cat} onClick={() => set('group', '')}>
            {tx('Tất cả', 'All')}
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={cat === c.id} onClick={() => set('group', cat === c.id ? '' : c.id)}>
              <Patch color={c.patch} />
              {catName(c)}
              <span className="num" style={{ opacity: 0.6 }}>
                {c.ids.length}
              </span>
            </button>
          ))}
        </fieldset>
        {items.length ? (
          <div className="grid-cards" style={{ paddingBottom: '4rem' }}>
            {items.map(({ id, t }) => (t ? <TechniqueCard key={id} t={t} /> : <PendingCard key={id} id={id} />))}
          </div>
        ) : (
          <p className="empty">
            {tx(`Không có kỹ thuật nào khớp “${q}”. Thử `, `No technique matches “${q}”. Try the `)}
            <Link to={href.glossary()} className="link">
              {tx('bảng thuật ngữ', 'glossary')}
            </Link>
            {tx(' hoặc bấm ⌘K để tìm cả phim và tác giả.', ', or press ⌘K to search films and people too.')}
          </p>
        )}
      </div>
    </>
  );
}
