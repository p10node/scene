import { Link, useParams } from 'react-router';
import { PageHead, Patch, TechniqueCard, usePageMeta } from '../components/ui';
import { categoryById, href, moodById, techniquesForMood } from '../content';
import { CATEGORIES, MOODS } from '../content/taxonomy';
import type { MoodId } from '../content/types';
import { getLocale, tx } from '../i18n';
import { catName, moodIntent, moodLabel } from '../i18n/labels';
import { moodMeta, sectionMeta } from '../seo/meta';
import { NotFound } from './NotFound';

function MoodIndex() {
  return (
    <>
      <PageHead
        crumbs={<span>{tx('Tra theo ý định', 'Browse by intent')}</span>}
        title={tx('Bạn muốn khán giả cảm thấy gì?', 'What should the audience feel?')}
        vi
        lead={tx(
          'Đi ngược từ ý định tới kỹ thuật. Chọn một cảm giác, Scene gợi ý cỡ cảnh, góc máy, chuyển động, ánh sáng, màu và cách dựng thường được dùng để tạo ra nó.',
          'Work backwards from intent to technique. Pick a feeling and Scene suggests the shot sizes, angles, movement, light, colour and editing most often used to create it.',
        )}
      />
      <div className="wrap section" style={{ paddingTop: '2rem' }}>
        <div className="mood-grid">
          {MOODS.map((m) => {
            const n = techniquesForMood(m.id).length;
            return (
              <Link key={m.id} to={href.mood(m.id)} className="mood framed">
                <b>{moodLabel(m)}</b>
                <span>{moodIntent(m)}</span>
                <small className="cap">
                  {n} {tx('kỹ thuật', n === 1 ? 'technique' : 'techniques')}
                </small>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

export function Moods() {
  const { id } = useParams();
  const mood = id ? moodById.get(id as MoodId) : undefined;
  usePageMeta(!id ? sectionMeta(getLocale(), 'moods') : mood ? moodMeta(getLocale(), mood) : undefined);
  if (!id) return <MoodIndex />;
  if (!mood) return <NotFound />;

  const all = techniquesForMood(mood.id);
  const byCat = CATEGORIES.map((c) => ({ c, list: all.filter((t) => t.category === c.id) })).filter((g) => g.list.length);
  const recipe = byCat.map((g) => g.list[0]);

  return (
    <>
      <PageHead
        crumbs={
          <>
            <Link to={href.moods()}>{tx('Ý định', 'Intents')}</Link>
            <span aria-hidden="true">/</span>
            <span>{moodLabel(mood)}</span>
          </>
        }
        title={moodLabel(mood)}
        vi
        lead={`“${moodIntent(mood)}”`}
      >
        <div className="chips" style={{ marginTop: '1.5rem' }}>
          {MOODS.filter((m) => m.id !== mood.id).map((m) => (
            <Link key={m.id} to={href.mood(m.id)} className="chip">
              {moodLabel(m)}
            </Link>
          ))}
        </div>
      </PageHead>
      <div className="wrap section" style={{ paddingTop: '2.5rem' }}>
        {recipe.length > 0 ? (
          <>
            <section className="recipe">
              <h2 className="d3">{tx('Một công thức khởi đầu', 'A starting recipe')}</h2>
              <p className="muted" style={{ maxWidth: '60ch', marginTop: '0.4rem' }}>
                {tx(
                  'Mỗi nhóm lấy kỹ thuật có tác động mạnh nhất cho ý định này. Đây là điểm xuất phát để thử, không phải luật: kết hợp hai, ba lựa chọn thường đủ, dùng tất cả cùng lúc dễ thành lố.',
                  'The strongest technique for this intent from each group. A place to start experimenting, not a rule: two or three choices together are usually enough, and using them all at once tips into parody.',
                )}
              </p>
              <ol className="recipe-list">
                {recipe.map((t) => {
                  const c = categoryById.get(t.category);
                  return (
                    <li key={t.id}>
                      <span className="cap">
                        <Patch color={c?.patch} /> {catName(c)}
                      </span>
                      <Link to={href.technique(t.id)}>
                        <b>{t.name}</b>
                        <span className="it" lang="vi">
                          {' '}
                          {t.nameVi}
                        </span>
                      </Link>
                      <span className="muted">{t.tagline}</span>
                    </li>
                  );
                })}
              </ol>
            </section>
            {byCat.map(({ c, list }) => (
              <section key={c.id} style={{ marginTop: '3rem' }}>
                <h2 className="d3" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                  <Patch color={c.patch} />
                  {catName(c)}
                </h2>
                <div className="grid-cards">
                  {list.map((t) => (
                    <TechniqueCard key={t.id} t={t} />
                  ))}
                </div>
              </section>
            ))}
          </>
        ) : (
          <p className="empty">{tx('Chưa có bài kỹ thuật nào gắn với ý định này.', 'No technique is tagged with this intent yet.')}</p>
        )}
      </div>
    </>
  );
}
