import { useRef } from 'react';
import { Link, useParams } from 'react-router';
import { DocSkeleton } from '../components/Skeleton';
import { PageHead, Patch, Prose, plain, rich, usePageMeta } from '../components/ui';
import { useFitSticky } from '../components/useFitSticky';
import { categoryById, eventsForSchool, href, personById, schoolById, schools, techniqueById } from '../content';
import { loadSchool, usePromise } from '../content/load';
import { SCHOOL_IDS } from '../content/taxonomy';
import type { School, TimelineEvent } from '../content/types';
import { getLocale, tx } from '../i18n';
import { catName, schoolAlt, schoolTitle } from '../i18n/labels';
import { schoolMeta, sectionMeta } from '../seo/meta';
import { NotFound } from './NotFound';
import { RefList } from './Technique';

export function Schools() {
  usePageMeta(sectionMeta(getLocale(), 'schools'));
  return (
    <>
      <PageHead
        crumbs={<span>{tx('Trường phái', 'Movements')}</span>}
        title={tx('Trường phái & phong trào', 'Schools & movements')}
        vi
        lead={tx(
          'Kỹ thuật không sinh ra trong chân không. Mỗi phong trào là một câu trả lời cho hoàn cảnh của nó: chiến tranh, kiểm duyệt, nghèo đói, thiết bị mới. Hiểu bối cảnh là hiểu vì sao một cách quay ra đời.',
          'Techniques are not born in a vacuum. Every movement answers its circumstances: war, censorship, poverty, new equipment. Understand the context and you understand why a way of shooting came to be.',
        )}
      />
      <div className="wrap section" style={{ paddingTop: '2rem' }}>
        <ol className="school-list">
          {SCHOOL_IDS.map((id, i) => {
            const s = schoolById.get(id);
            return (
              <li key={id}>
                <Link to={href.school(id)} className="school framed" data-pending={!s}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="school-period num">{s?.period}</span>
                  <b>{s ? schoolTitle(s) : id.replace(/-/g, ' ')}</b>
                  <span className="it muted">{s && schoolAlt(s)}</span>
                  <span className="school-tag">{s?.tagline ?? tx('Bài viết đang biên soạn.', 'Article in progress.')}</span>
                  {s && <small className="cap">{s.region}</small>}
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}

export function SchoolPage() {
  const { id = '' } = useParams();
  const m = schoolById.get(id);
  usePageMeta(m ? schoolMeta(getLocale(), m) : undefined);
  const full = usePromise(() => loadSchool(id), id);
  if (!m) return <NotFound />;
  const s = full instanceof Error ? undefined : full;
  const events = eventsForSchool(m.id);
  const i = schools().indexOf(m);
  const prev = schools()[i - 1];
  const next = schools()[i + 1];

  return (
    <article>
      <PageHead
        crumbs={
          <>
            <Link to={href.schools()}>{tx('Trường phái', 'Movements')}</Link>
            <span aria-hidden="true">/</span>
            <span>{m.period}</span>
            <span aria-hidden="true">·</span>
            <span>{m.region}</span>
          </>
        }
        title={schoolTitle(m)}
        vi
        lead={m.tagline}
      >
        <p className="it muted" style={{ marginTop: '0.4rem' }}>
          {schoolAlt(m)}
        </p>
      </PageHead>

      {s ? <SchoolBody s={s} events={events} /> : <DocSkeleton error={full instanceof Error ? full : undefined} />}

      <div className="wrap">
        <nav className="pager" aria-label={tx('Trường phái kề bên', 'Adjacent movements')}>
          {prev ? (
            <Link to={href.school(prev.id)}>
              <span className="cap">{tx('← Trước', '← Previous')}</span>
              <b>{schoolTitle(prev)}</b>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={href.school(next.id)} style={{ textAlign: 'right' }}>
              <span className="cap">{tx('Tiếp →', 'Next →')}</span>
              <b>{schoolTitle(next)}</b>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  );
}

function SchoolBody({ s, events }: { s: School; events: TimelineEvent[] }) {
  const side = useRef<HTMLElement>(null);
  useFitSticky(side);
  return (
    <div className="wrap doc">
      <div className="doc-main">
        <section>
          <h2 className="d3">{tx('Cốt lõi', 'The core')}</h2>
          <Prose text={s.summary} />
        </section>
        <section>
          <h2 className="d3">{tx('Bối cảnh ra đời', 'Where it came from')}</h2>
          <Prose text={s.context} />
        </section>
        <section>
          <h2 className="d3">{tx('Nhận ra bằng mắt', 'How to recognise it')}</h2>
          <ul className="points">
            {s.traits.map((t) => (
              <li key={t}>{rich(t)}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="d3">{tx('Kỹ thuật gắn bó', 'Signature techniques')}</h2>
          <div className="rows">
            {s.techniques.map((r) => {
              const t = techniqueById.get(r.id);
              const c = t ? categoryById.get(t.category) : undefined;
              return (
                <Link key={r.id} to={href.technique(r.id)} className="row">
                  <b>
                    <Patch color={c?.patch} /> {t?.name ?? r.id.replace(/-/g, ' ')}
                  </b>
                  <span>{plain(r.note)}</span>
                  <small className="cap">{catName(c)}</small>
                </Link>
              );
            })}
          </div>
        </section>
        <section>
          <h2 className="d3">{tx('Di sản', 'Legacy')}</h2>
          <Prose text={s.legacy} />
        </section>
        <section>
          <h2 className="d3">{tx('Tham khảo', 'References')}</h2>
          <RefList refs={s.references} />
        </section>
      </div>

      <aside className="doc-side" ref={side}>
        <div>
          <h2 className="cap">{tx('Phim tiêu biểu', 'Key films')}</h2>
          <ol className="keyfilms">
            {s.keyFilms.map((f) => (
              <li key={f.film + f.year}>
                <span className="num">{f.year}</span>
                <div>
                  <b>{f.film}</b>
                  {f.director && <span className="muted"> · {f.director}</span>}
                  <p>{rich(f.note)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        {(s.people.length > 0 || s.otherFigures.length > 0) && (
          <div>
            <h2 className="cap">{tx('Gương mặt', 'Figures')}</h2>
            <ul className="figures">
              {s.people.map((pid) => (
                <li key={pid}>
                  <Link to={href.person(pid)} className="link">
                    {personById.get(pid)?.name ?? pid.replace(/-/g, ' ')}
                  </Link>
                </li>
              ))}
              {s.otherFigures.map((f) => (
                <li key={f} className="muted">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        )}
        {events.length > 0 && (
          <div>
            <h2 className="cap">{tx('Trên dòng lịch sử', 'On the timeline')}</h2>
            <ul className="figures">
              {events.map((e) => (
                <li key={e.id}>
                  <Link to={href.timeline(e.id)} className="link">
                    <span className="num">{e.yearLabel ?? e.year}</span> {e.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
