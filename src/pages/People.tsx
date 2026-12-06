import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { DocSkeleton } from '../components/Skeleton';
import { PageHead, Patch, Point, Prose, plain, rich, usePageMeta } from '../components/ui';
import { useFitSticky } from '../components/useFitSticky';
import { films as allFilms, categoryById, eventsForPerson, type Film, fold, href, people, personById, schoolById, schoolsOfPerson, techniqueById } from '../content';
import { loadPerson, usePromise } from '../content/load';
import { PERSON_IDS } from '../content/taxonomy';
import type { Person, PersonRole, TimelineEvent } from '../content/types';
import { getLocale, tx } from '../i18n';
import { catName, schoolTitle } from '../i18n/labels';
import { personMeta, sectionMeta } from '../seo/meta';
import { NotFound } from './NotFound';
import { RefList } from './Technique';

const ROLE_IDS: PersonRole[] = ['director', 'cinematographer', 'editor', 'inventor'];
const roleLabel = (r: PersonRole) =>
  ({
    director: tx('Đạo diễn', 'Director'),
    cinematographer: tx('Quay phim', 'Cinematographer'),
    editor: tx('Dựng phim', 'Editor'),
    inventor: tx('Nhà phát minh', 'Inventor'),
  })[r];

const years = (born: number, died?: number) => `${born}–${died ?? ''}`;

export function People() {
  usePageMeta(sectionMeta(getLocale(), 'people'));
  const [role, setRole] = useState<PersonRole | ''>('');
  const pending = PERSON_IDS.filter((id) => !personById.has(id));
  const list = people().filter((p) => !role || p.roles.includes(role));

  return (
    <>
      <PageHead
        crumbs={<span>{tx('Tác giả', 'People')}</span>}
        title={tx('Những người định hình cách nhìn', 'The people who shaped how films see')}
        vi
        lead={tx(
          'Đạo diễn, nhà quay phim, người dựng phim và người chế tạo thiết bị đã phát minh hoặc nâng tầm các kỹ thuật trên Scene. Mỗi trang nói họ nhìn thế giới qua ống kính ra sao, và kỹ thuật nào mang dấu tay họ.',
          'Directors, cinematographers, editors and equipment makers who invented or elevated the techniques on Scene. Each page shows how they saw the world through the lens, and which techniques bear their fingerprints.',
        )}
      />
      <div className="wrap section" style={{ paddingTop: '1rem' }}>
        <div className="toolbar">
          <fieldset className="chips" aria-label={tx('Lọc theo vai trò', 'Filter by role')}>
            <button type="button" className="chip" aria-pressed={!role} onClick={() => setRole('')}>
              {tx('Tất cả', 'All')}
            </button>
            {ROLE_IDS.map((r) => (
              <button key={r} type="button" className="chip" aria-pressed={role === r} onClick={() => setRole(role === r ? '' : r)}>
                {roleLabel(r)}
              </button>
            ))}
          </fieldset>
        </div>
        <ul className="people">
          {list.map((p) => (
            <li key={p.id}>
              <Link to={href.person(p.id)} className="person framed">
                <span className="cap">{p.roles.map(roleLabel).join(' · ')}</span>
                <b>{p.name}</b>
                <span className="num">
                  {years(p.born, p.died)} · {p.country}
                </span>
                <span className="person-tag">{p.tagline}</span>
              </Link>
            </li>
          ))}
        </ul>
        {!role && pending.length > 0 && (
          <p className="muted" style={{ marginTop: '2rem', fontSize: '0.95rem' }}>
            {tx('Đang biên soạn: ', 'In progress: ')}
            {pending.map((id) => id.replace(/-/g, ' ')).join(', ')}.
          </p>
        )}
      </div>
    </>
  );
}

export function PersonPage() {
  const { id = '' } = useParams();
  const m = personById.get(id);
  usePageMeta(m ? personMeta(getLocale(), m) : undefined);
  const full = usePromise(() => loadPerson(id), id);
  if (!m) return <NotFound />;
  const p = full instanceof Error ? undefined : full;
  const schools = [...new Set([...m.schools, ...schoolsOfPerson(m.id).map((s) => s.id)])];
  const events = eventsForPerson(m.id);
  const surname = fold(m.name.split(' ').slice(-1)[0]);
  const films = allFilms().filter((f) => fold(f.director).includes(surname));

  return (
    <article>
      <PageHead
        crumbs={
          <>
            <Link to={href.people()}>{tx('Tác giả', 'People')}</Link>
            <span aria-hidden="true">/</span>
            <span>{m.roles.map(roleLabel).join(' · ')}</span>
          </>
        }
        title={m.name}
        lead={m.tagline}
      >
        <p className="num muted" style={{ marginTop: '0.6rem', fontSize: '0.85rem' }}>
          {years(m.born, m.died)} · {m.country}
        </p>
      </PageHead>

      {p ? <PersonBody p={p} films={films} schools={schools} events={events} /> : <DocSkeleton error={full instanceof Error ? full : undefined} />}
    </article>
  );
}

function PersonBody({ p, films, schools, events }: { p: Person; films: Film[]; schools: string[]; events: TimelineEvent[] }) {
  const side = useRef<HTMLElement>(null);
  useFitSticky(side);
  return (
    <div className="wrap doc">
      <div className="doc-main">
        <section>
          <h2 className="d3">{tx('Vị trí trong lịch sử', 'Place in history')}</h2>
          <Prose text={p.summary} />
        </section>
        <section>
          <h2 className="d3">{tx('Dấu tay', 'Signature moves')}</h2>
          <ul className="points">
            {p.signature.map((s) => (
              <li key={s}>
                <Point text={s} />
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="d3">{tx('Kỹ thuật gắn với tên tuổi', 'Techniques tied to the name')}</h2>
          <div className="rows">
            {p.techniques.map((r) => {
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
        {films.length > 0 && (
          <section>
            <h2 className="d3">{tx(`Phim của ${p.name} được phân tích trên Scene`, `Films by ${p.name} analysed on Scene`)}</h2>
            <ul className="figures">
              {films.map((f) => (
                <li key={f.key}>
                  <Link to={href.film(f.key)} className="link">
                    {f.title}
                  </Link>{' '}
                  <span className="num muted">{f.year}</span>
                  <span className="muted"> · {f.uses.map((u) => u.technique.name).join(', ')}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h2 className="d3">{tx('Tham khảo', 'References')}</h2>
          <RefList refs={p.references} />
        </section>
      </div>
      <aside className="doc-side" ref={side}>
        <div>
          <h2 className="cap">{tx('Phim then chốt', 'Key films')}</h2>
          <ol className="keyfilms">
            {p.keyFilms.map((f) => (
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
        {schools.length > 0 && (
          <div>
            <h2 className="cap">{tx('Trường phái', 'Movements')}</h2>
            <ul className="figures">
              {schools.map((sid) => (
                <li key={sid}>
                  <Link to={href.school(sid)} className="link">
                    {((s) => (s ? schoolTitle(s) : sid.replace(/-/g, ' ')))(schoolById.get(sid))}
                  </Link>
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
