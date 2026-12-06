import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Dots, Patch, Point, Prose, patchStyle, plain, rich, usePageMeta, youtube } from '../components/ui';
import { useFitSticky } from '../components/useFitSticky';
import { backlinks, categoryById, eventsFor, filmKey, href, moodById, neighbors, peopleUsing, schoolsUsing, techniqueById, techniquesIn, untranslated } from '../content';
import { loadTechnique, prefetchTechnique, usePromise } from '../content/load';
import type { Reference, Technique, TechniqueMeta } from '../content/types';
import { Preview } from '../demos/Preview';
import { getLocale, tx } from '../i18n';
import { catName, moodLabel, refKind, schoolTitle } from '../i18n/labels';
import { techniqueMeta } from '../seo/meta';
import { NotFound } from './NotFound';

/** The ids are the same in both languages, so an #anchor still works after switching language. */
const SECTION_IDS = ['la-gi', 'vi-sao', 'khi-nao', 'cach-lam', 'loi', 'vi-du', 'lich-su', 'danh-gia', 'lien-quan', 'tham-khao'] as const;
const sectionLabel = (id: (typeof SECTION_IDS)[number]) =>
  ({
    'la-gi': tx('Là gì', 'What it is'),
    'vi-sao': tx('Vì sao dùng', 'Why use it'),
    'khi-nao': tx('Khi nào dùng', 'When to use it'),
    'cach-lam': tx('Cách thực hiện', 'How to do it'),
    loi: tx('Lỗi thường gặp', 'Common mistakes'),
    'vi-du': tx('Ví dụ', 'Examples'),
    'lich-su': tx('Lịch sử', 'History'),
    'danh-gia': tx('Giá trị nghệ thuật', 'Artistry'),
    'lien-quan': tx('Liên quan', 'Related'),
    'tham-khao': tx('Tham khảo', 'References'),
  })[id];

export function RefList({ refs }: { refs: Reference[] }) {
  return (
    <ul className="refs">
      {refs.map((r) => (
        <li key={r.title + (r.author ?? '')}>
          <span className="cap">{refKind(r.kind)}</span>
          <span>
            {r.url ? (
              <a href={r.url} target="_blank" rel="noreferrer" className="link">
                {r.title}
              </a>
            ) : (
              <em>{r.title}</em>
            )}
            {r.author && `, ${r.author}`}
            {r.year && ` (${r.year})`}
            {r.note && <span className="muted"> — {r.note}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Table of contents stuck to the top of the column, highlighting the section being read. */
function Toc({ ready }: { ready: boolean }) {
  const [active, setActive] = useState<string>(SECTION_IDS[0]);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ready) return;
    let raf = 0;
    const spy = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.32;
        let current: string = SECTION_IDS[0];
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= line) current = id;
        }
        setActive(current);
      });
    };
    spy();
    window.addEventListener('scroll', spy, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', spy);
    };
  }, [ready]);

  useEffect(() => {
    const n = nav.current;
    const a = n?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (n && a && n.scrollWidth > n.clientWidth) n.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' });
  }, [active]);

  return (
    <div className="tp-tocbar">
      <nav className="tp-toc" aria-label={tx('Mục lục bài', 'Article contents')} ref={nav}>
        {SECTION_IDS.map((sid) => (
          <a key={sid} href={`#${sid}`} data-id={sid} aria-current={active === sid ? 'location' : undefined}>
            {sectionLabel(sid)}
          </a>
        ))}
      </nav>
    </div>
  );
}

function BodySkeleton({ error }: { error?: Error }) {
  if (error)
    return (
      <div className="empty" role="alert">
        {tx(`Không tải được bài viết (${error.message}). Kiểm tra kết nối rồi tải lại trang.`, `Could not load the article (${error.message}). Check your connection and reload.`)}
      </div>
    );
  return (
    <div className="skel" role="status" aria-busy="true" aria-label={tx('Đang tải bài viết', 'Loading article')}>
      <i style={{ height: '7.5rem' }} />
      <i style={{ width: '40%', height: '1.8rem', marginTop: '2.5rem' }} />
      <i />
      <i />
      <i style={{ width: '82%' }} />
      <i style={{ width: '40%', height: '1.8rem', marginTop: '2.5rem' }} />
      <i />
      <i style={{ width: '64%' }} />
    </div>
  );
}

function Body({ meta, t }: { meta: TechniqueMeta; t: Technique }) {
  const schools = schoolsUsing(t.id);
  const people = peopleUsing(t.id);
  const events = eventsFor(t.id);
  const back = backlinks(meta);

  return (
    <>
      <dl className="slate">
        {t.specs.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
      <dl className="ratings">
        {(
          [
            [tx('Độ khó', 'Difficulty'), t.ratings.difficulty],
            [tx('Tác động cảm xúc', 'Emotional impact'), t.ratings.impact],
            [tx('Độ phổ biến', 'How common'), t.ratings.ubiquity],
            [tx('Chi phí', 'Cost'), t.ratings.cost],
          ] as const
        ).map(([label, v]) => (
          <div key={label}>
            <dt className="cap">{label}</dt>
            <dd>
              <Dots value={v} label={label} />
            </dd>
          </div>
        ))}
      </dl>

      <section id="la-gi">
        <h2 className="d3">{sectionLabel('la-gi')}</h2>
        <Prose text={t.definition} />
        {t.variants && (
          <dl className="variants">
            {t.variants.map((v) => (
              <div key={v.name}>
                <dt>{v.name}</dt>
                <dd>{rich(v.text)}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <section id="vi-sao">
        <h2 className="d3">{sectionLabel('vi-sao')}</h2>
        <ul className="points">
          {t.purpose.map((p) => (
            <li key={p}>
              <Point text={p} />
            </li>
          ))}
        </ul>
        <div className="chips tp-moods">
          <span className="cap">{tx('Phục vụ ý định', 'Serves the intent')}</span>
          {t.moods.map((m) => (
            <Link key={m} to={href.mood(m)} className="chip">
              {moodLabel(moodById.get(m))}
            </Link>
          ))}
        </div>
      </section>

      <section id="khi-nao">
        <h2 className="d3">{sectionLabel('khi-nao')}</h2>
        <ul className="points">
          {t.whenToUse.map((p) => (
            <li key={p}>
              <Point text={p} />
            </li>
          ))}
        </ul>
      </section>

      <section id="cach-lam">
        <h2 className="d3">{sectionLabel('cach-lam')}</h2>
        <ol className="steps">
          {t.howTo.map((p) => (
            <li key={p}>
              <Point text={p} />
            </li>
          ))}
        </ol>
      </section>

      <section id="loi">
        <h2 className="d3">{sectionLabel('loi')}</h2>
        <ul className="points points-warn">
          {t.pitfalls.map((p) => (
            <li key={p}>
              <Point text={p} />
            </li>
          ))}
        </ul>
      </section>

      <section id="vi-du">
        <h2 className="d3">{tx('Ví dụ kinh điển', 'Classic examples')}</h2>
        <ol className="films">
          {t.examples.map((e) => (
            <li key={e.film + e.year}>
              <div className="films-year num">{e.year}</div>
              <div>
                <h3>
                  <Link to={href.film(filmKey(e.film, e.year))}>{e.film}</Link>
                </h3>
                <p className="films-by">
                  {e.director}
                  {e.craft && ` · ${e.craft}`}
                </p>
                <p>{rich(e.scene)}</p>
                <p className="films-why">{rich(e.why)}</p>
                <a className="cap films-yt" href={youtube(`${e.film} ${e.year} ${t.name} scene`)} target="_blank" rel="noreferrer">
                  {tx('Tìm cảnh này trên YouTube ↗', 'Find this scene on YouTube ↗')}
                </a>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="lich-su">
        <h2 className="d3">{tx('Quá trình hình thành', 'How it came about')}</h2>
        <Prose text={t.history} />
        <ol className="marks">
          {t.milestones.map((m) => (
            <li key={m.year + m.text}>
              <span className="num">{m.year}</span>
              <span>{rich(m.text)}</span>
            </li>
          ))}
        </ol>
        {events.length > 0 && (
          <div className="xref">
            <span className="cap">{tx('Trên dòng lịch sử', 'On the timeline')}</span>
            {events.map((e) => (
              <Link key={e.id} to={href.timeline(e.id)} className="link">
                {e.yearLabel ?? e.year} · {e.title}
              </Link>
            ))}
          </div>
        )}
      </section>

      <section id="danh-gia">
        <h2 className="d3">{sectionLabel('danh-gia')}</h2>
        <Prose text={t.artistry} />
        {(people.length > 0 || schools.length > 0) && (
          <div className="xref-grid">
            {people.length > 0 && (
              <div>
                <h3 className="cap">{tx('Tác giả gắn với kỹ thuật này', 'Filmmakers tied to this technique')}</h3>
                <ul>
                  {people.map((p) => (
                    <li key={p.id}>
                      <Link to={href.person(p.id)} className="link">
                        {p.name}
                      </Link>
                      <span className="muted"> — {rich(p.techniques.find((r) => r.id === t.id)?.note ?? '')}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {schools.length > 0 && (
              <div>
                <h3 className="cap">{tx('Trường phái', 'Movements')}</h3>
                <ul>
                  {schools.map((s) => (
                    <li key={s.id}>
                      <Link to={href.school(s.id)} className="link">
                        {schoolTitle(s)}
                      </Link>
                      <span className="muted"> — {rich(s.techniques.find((r) => r.id === t.id)?.note ?? '')}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </section>

      <section id="lien-quan">
        <h2 className="d3">{tx('Kỹ thuật liên quan', 'Related techniques')}</h2>
        <div className="rows">
          {t.related.map((r) => {
            const o = techniqueById.get(r.id);
            const oc = o && categoryById.get(o.category);
            return (
              <Link key={r.id} to={href.technique(r.id)} className="row" onPointerEnter={() => prefetchTechnique(r.id)}>
                <b>
                  <Patch color={oc?.patch} /> {o?.name ?? r.id.replace(/-/g, ' ')}
                </b>
                <span>{plain(r.note)}</span>
                <small className="cap">{catName(oc)}</small>
              </Link>
            );
          })}
        </div>
        {back.length > 0 && (
          <div className="chips tp-moods">
            <span className="cap">{tx('Cũng nhắc tới bài này', 'Also links here')}</span>
            {back.map((b) => (
              <Link key={b.id} to={href.technique(b.id)} className="chip">
                <Patch color={categoryById.get(b.category)?.patch} />
                {b.name}
              </Link>
            ))}
          </div>
        )}
      </section>

      <section id="tham-khao">
        <h2 className="d3">{sectionLabel('tham-khao')}</h2>
        <RefList refs={t.references} />
      </section>
    </>
  );
}

export function TechniquePage() {
  const { id = '' } = useParams();
  const meta = techniqueById.get(id);
  usePageMeta(meta ? techniqueMeta(getLocale(), meta) : undefined);
  const full = usePromise(() => loadTechnique(id), id);
  const aside = useRef<HTMLElement>(null);
  useFitSticky(aside);

  if (!meta) return <NotFound />;
  const cat = categoryById.get(meta.category);
  const { prev, next } = neighbors(meta);
  const siblings = techniquesIn(meta.category);
  const t = full instanceof Error ? undefined : full;

  return (
    <article className="tp" style={patchStyle(cat?.patch)}>
      <header className="tp-head">
        <div className="wrap">
          <nav className="crumbs cap">
            <Patch color={cat?.patch} />
            <Link to={href.techniques()}>{tx('Kỹ thuật', 'Techniques')}</Link>
            <span aria-hidden="true">/</span>
            {cat && <Link to={href.category(cat.id)}>{catName(cat)}</Link>}
            <span aria-hidden="true">/</span>
            <span className="num">
              {String(siblings.indexOf(meta) + 1).padStart(2, '0')} {tx('trên', 'of')} {siblings.length}
            </span>
          </nav>
          <h1 className="d1">
            {meta.name}
            {meta.abbr && <span className="tp-abbr">{meta.abbr}</span>}
          </h1>
          <p className="tp-vi">
            <span className="it" lang="vi">
              {meta.nameVi}
            </span>
            {meta.aliases.length > 0 && (
              <span className="muted">
                {' · '}
                {tx('còn gọi là', 'also')} {meta.aliases.join(', ')}
              </span>
            )}
          </p>
          <p className="lead">{meta.tagline}</p>
          {untranslated('technique', meta.id) && <p className="tp-untranslated">This article has not been translated yet. The Vietnamese original is shown below.</p>}
        </div>
      </header>

      <div className="wrap tp-grid">
        <aside className="tp-demo" ref={aside}>
          <Preview id={meta.id} slate={meta.abbr ?? meta.name} />
        </aside>

        <div className="tp-body">
          <Toc ready={!!t} />
          {t ? <Body meta={meta} t={t} /> : <BodySkeleton error={full instanceof Error ? full : undefined} />}

          <nav className="tp-siblings" aria-label={tx(`Các kỹ thuật trong nhóm ${catName(cat)}`, `Techniques in ${catName(cat)}`)}>
            <h2 className="cap">{tx(`Cùng nhóm ${catName(cat)}`, `More in ${catName(cat)}`)}</h2>
            <div className="chips">
              {siblings.map((s) => (
                <Link key={s.id} to={href.technique(s.id)} className="chip" aria-current={s.id === meta.id ? 'true' : undefined} onPointerEnter={() => prefetchTechnique(s.id)}>
                  {s.name}
                </Link>
              ))}
            </div>
          </nav>

          <nav className="pager" aria-label={tx('Kỹ thuật kề bên', 'Adjacent techniques')}>
            {prev ? (
              <Link to={href.technique(prev.id)} onPointerEnter={() => prefetchTechnique(prev.id)}>
                <span className="cap">{tx('← Trước', '← Previous')}</span>
                <b>{prev.name}</b>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={href.technique(next.id)} style={{ textAlign: 'right' }} onPointerEnter={() => prefetchTechnique(next.id)}>
                <span className="cap">{tx('Tiếp →', 'Next →')}</span>
                <b>{next.name}</b>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
