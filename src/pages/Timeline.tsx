import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { PageHead, Patch, rich, usePageMeta } from '../components/ui';
import { categoryById, href, personById, schoolById, techniqueById, timeline } from '../content';
import type { TimelineKind } from '../content/types';
import { getLocale, tx } from '../i18n';
import { schoolTitle } from '../i18n/labels';
import { sectionMeta } from '../seo/meta';

const KIND_IDS: TimelineKind[] = ['invention', 'film', 'movement', 'technique', 'industry'];
const kindLabel = (k: TimelineKind) =>
  ({
    invention: tx('Phát minh', 'Invention'),
    film: tx('Phim cột mốc', 'Landmark film'),
    movement: tx('Phong trào', 'Movement'),
    technique: tx('Kỹ thuật', 'Technique'),
    industry: tx('Công nghiệp', 'Industry'),
  })[k];

const decade = (y: number) => Math.floor(y / 10) * 10;

export function Timeline() {
  usePageMeta(sectionMeta(getLocale(), 'timeline'));
  const [kind, setKind] = useState<TimelineKind | ''>('');
  const events = useMemo(() => timeline().filter((e) => !kind || e.kind === kind), [kind]);
  const groups = useMemo(() => {
    const m = new Map<number, typeof events>();
    for (const e of events) {
      const d = decade(e.year);
      m.set(d, [...(m.get(d) ?? []), e]);
    }
    return [...m.entries()];
  }, [events]);

  return (
    <>
      <PageHead
        crumbs={<span>{tx('Lịch sử', 'History')}</span>}
        title={tx('Dòng thời gian', 'Timeline')}
        vi
        lead={tx(
          `${timeline().length} mốc, từ những tấm ảnh ngựa phi của Muybridge tới máy quay số và trường quay ảo. Mỗi mốc nói một điều đã thay đổi trong cách điện ảnh nhìn và kể.`,
          `${timeline().length} milestones, from Muybridge's galloping horse to digital cameras and virtual production. Each one marks something that changed how cinema sees and tells.`,
        )}
      />
      <div className="wrap">
        <div className="toolbar">
          <fieldset className="chips" aria-label={tx('Lọc theo loại mốc', 'Filter by kind')}>
            <button type="button" className="chip" aria-pressed={!kind} onClick={() => setKind('')}>
              {tx('Tất cả', 'All')}
            </button>
            {KIND_IDS.map((k) => (
              <button key={k} type="button" className="chip" aria-pressed={kind === k} onClick={() => setKind(kind === k ? '' : k)}>
                <i className="tl-dot" data-kind={k} aria-hidden="true" />
                {kindLabel(k)}
              </button>
            ))}
          </fieldset>
          <nav className="chips tl-jump" aria-label={tx('Nhảy tới thập niên', 'Jump to decade')} style={{ marginLeft: 'auto' }}>
            {groups.map(([d]) => (
              <a key={d} href={`#thap-nien-${d}`} className="num">
                {d}s
              </a>
            ))}
          </nav>
        </div>

        <div className="tl">
          {groups.map(([d, list]) => (
            <section key={d} id={`thap-nien-${d}`} className="tl-decade">
              <h2 className="tl-year">{d}</h2>
              <ol>
                {list.map((e) => (
                  <li key={e.id} id={e.id} className="tl-ev" data-kind={e.kind}>
                    <div className="tl-meta">
                      <span className="num">{e.yearLabel ?? e.year}</span>
                      <span className="cap">{kindLabel(e.kind)}</span>
                    </div>
                    <div>
                      <h3 className="d4">{e.title}</h3>
                      <p>{rich(e.text)}</p>
                      {(e.techniques.length > 0 || e.people?.length || e.schools?.length) && (
                        <div className="chips" style={{ marginTop: '0.6rem' }}>
                          {e.techniques.map((id) => {
                            const t = techniqueById.get(id);
                            return (
                              <Link key={id} to={href.technique(id)} className="chip">
                                <Patch color={t ? categoryById.get(t.category)?.patch : undefined} />
                                {t?.name ?? id.replace(/-/g, ' ')}
                              </Link>
                            );
                          })}
                          {e.people?.map((id) => (
                            <Link key={id} to={href.person(id)} className="chip">
                              {personById.get(id)?.name ?? id.replace(/-/g, ' ')}
                            </Link>
                          ))}
                          {e.schools?.map((id) => (
                            <Link key={id} to={href.school(id)} className="chip">
                              {((s) => (s ? schoolTitle(s) : id.replace(/-/g, ' ')))(schoolById.get(id))}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
          {!events.length && <p className="empty">{tx('Chưa có mốc nào thuộc loại này.', 'No milestones of this kind yet.')}</p>}
        </div>
      </div>
    </>
  );
}
