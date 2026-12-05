import { Link, useParams } from 'react-router';
import { AngleLadder, ShotSizeLadder } from '../components/Ladders';
import { Patch, patchStyle, TechniqueCard, usePageMeta } from '../components/ui';
import { categoryById, href, moodById, techniqueById } from '../content';
import { CATEGORIES } from '../content/taxonomy';
import type { MoodId } from '../content/types';
import { getLocale, tx } from '../i18n';
import { catDescription, catName, catQuestion, moodLabel } from '../i18n/labels';
import { categoryMeta } from '../seo/meta';
import { NotFound } from './NotFound';

export function Category() {
  const { id = '' } = useParams();
  const cat = categoryById.get(id);
  usePageMeta(cat ? categoryMeta(getLocale(), cat) : undefined);
  if (!cat) return <NotFound />;

  const idx = CATEGORIES.indexOf(cat);
  const prev = CATEGORIES[idx - 1];
  const next = CATEGORIES[idx + 1];
  const done = cat.ids.map((i) => techniqueById.get(i)).filter((t) => t !== undefined);

  const moodCount = new Map<MoodId, number>();
  for (const t of done) for (const m of t.moods) moodCount.set(m, (moodCount.get(m) ?? 0) + 1);
  const moods = [...moodCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);

  return (
    <article style={patchStyle(cat.patch)}>
      <header className="cat-head" style={{ background: cat.patch, color: cat.ink }}>
        <div className="wrap">
          <nav className="crumbs cap" style={{ color: 'inherit', opacity: 0.8 }}>
            <Link to={href.techniques()}>{tx('Kỹ thuật', 'Techniques')}</Link>
            <span aria-hidden="true">/</span>
            <span>
              {tx('Nhóm', 'Group')} {String(idx + 1).padStart(2, '0')}
            </span>
          </nav>
          <h1 className="d1 vi">{catName(cat)}</h1>
          <p className="cat-q">{catQuestion(cat)}</p>
          <p className="cat-count">
            <b>{cat.ids.length}</b> {tx('kỹ thuật', 'techniques')} · <span className="it">{tx(cat.name, cat.nameVi)}</span>
          </p>
        </div>
      </header>

      <div className="wrap section" style={{ paddingTop: '2.5rem' }}>
        <div className="cat-intro">
          <p className="lead" style={{ maxWidth: '60ch' }}>
            {catDescription(cat)}
          </p>
          {moods.length > 0 && (
            <div>
              <h2 className="cap" style={{ marginBottom: '0.6rem' }}>
                {tx('Nhóm này phục vụ những ý định', 'Intents this group serves')}
              </h2>
              <div className="chips">
                {moods.map(([m, n]) => (
                  <Link key={m} to={href.mood(m)} className="chip">
                    {moodLabel(moodById.get(m))}
                    <span className="num" style={{ opacity: 0.6 }}>
                      {n}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {cat.id === 'shot-size' && <ShotSizeLadder />}
        {cat.id === 'angle' && <AngleLadder />}

        <div className="grid-cards" style={{ marginTop: '2.5rem' }}>
          {cat.ids.map((tid) => {
            const t = techniqueById.get(tid);
            return t ? (
              <TechniqueCard key={tid} t={t} />
            ) : (
              <Link key={tid} to={href.technique(tid)} className="tc tc-pending framed">
                <span className="tc-name">{tid.replace(/-/g, ' ')}</span>
                <span className="tc-tag">{tx('Bài viết đang biên soạn. Bản mô phỏng đã xem được.', 'Article in progress. The simulation already works.')}</span>
              </Link>
            );
          })}
        </div>

        <nav className="pager" aria-label={tx('Nhóm kề bên', 'Adjacent groups')}>
          {prev ? (
            <Link to={href.category(prev.id)}>
              <span className="cap">{tx('← Nhóm trước', '← Previous group')}</span>
              <b>
                <Patch color={prev.patch} /> {catName(prev)}
              </b>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={href.category(next.id)} style={{ textAlign: 'right' }}>
              <span className="cap">{tx('Nhóm tiếp →', 'Next group →')}</span>
              <b>
                {catName(next)} <Patch color={next.patch} />
              </b>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </article>
  );
}
