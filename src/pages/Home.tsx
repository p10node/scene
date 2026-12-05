import { useState } from 'react';
import { Link } from 'react-router';
import { AngleLadder, ShotSizeLadder } from '../components/Ladders';
import { SectionHead, usePageMeta } from '../components/ui';
import { stats as contentStats, href, schools, techniqueById, timeline } from '../content';
import { CATEGORIES, MOODS, SCHOOL_IDS, TECHNIQUE_IDS } from '../content/taxonomy';
import { Viewfinder } from '../demos/Viewfinder';
import { shotFor } from '../engine/shots';
import { getLocale, tx } from '../i18n';
import { catName, catQuestion, moodIntent, moodLabel, schoolTitle } from '../i18n/labels';
import { homeMeta } from '../seo/meta';

const REEL = ['dolly-zoom', 'crane-shot', 'low-angle', 'arc-shot', 'rack-focus', 'dutch-angle', 'one-point-perspective', 'silhouette', 'whip-pan', 'overhead-shot'].filter((id) => shotFor(id));
const NEUTRALS = ['#f3f3f2', '#c8c8c8', '#a0a0a0', '#7a7a79', '#555555', '#343434'];

function Reel() {
  const [i, setI] = useState(0);
  const id = REEL[i % REEL.length];
  const shot = shotFor(id);
  const t = techniqueById.get(id);
  if (!shot) return null;
  return (
    <div className="hero-reel">
      <Viewfinder shot={shot} slate={t?.abbr ?? t?.name ?? id.replace(/-/g, ' ')} bare onCycle={() => setI((n) => n + 1)} />
      <div className="hero-now">
        <span className="cap">
          {tx('Đang chiếu', 'Now playing')} · {String((i % REEL.length) + 1).padStart(2, '0')}/{String(REEL.length).padStart(2, '0')}
        </span>
        <Link to={href.technique(id)} className="arrow">
          <b>{t?.name ?? id.replace(/-/g, ' ')}</b>{' '}
          {t && (
            <span className="it" lang="vi">
              {t.nameVi}
            </span>
          )}{' '}
        </Link>
        <button type="button" className="cap hero-skip" onClick={() => setI((n) => n + 1)}>
          {tx('Cú máy tiếp ›', 'Next shot ›')}
        </button>
      </div>
    </div>
  );
}

export function Home() {
  usePageMeta(homeMeta(getLocale()));
  const st = contentStats();
  const milestones = timeline()
    .filter((e) => e.kind === 'film' || e.kind === 'invention')
    .filter((_, i, arr) => i % Math.max(1, Math.ceil(arr.length / 8)) === 0)
    .slice(0, 8);
  const stats = [
    [TECHNIQUE_IDS.length, tx('kỹ thuật', 'techniques'), href.techniques()],
    [st.films, tx('phim phân tích', 'films analysed'), href.films()],
    [st.people, tx('tác giả', 'filmmakers'), href.people()],
    [SCHOOL_IDS.length, tx('trường phái', 'movements'), href.schools()],
    [st.events, tx('mốc lịch sử', 'milestones'), href.timeline()],
    [st.terms, tx('thuật ngữ', 'terms'), href.glossary()],
  ] as const;
  const shotSizes = CATEGORIES.find((c) => c.id === 'shot-size')?.ids.length;
  const angles = CATEGORIES.find((c) => c.id === 'angle')?.ids.length;

  return (
    <>
      <section className="band hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="cap">{tx('Sổ tay ngôn ngữ điện ảnh', 'A handbook of film language')}</p>
            <h1 className="d1 vi">{tx('Máy quay nghĩ thế nào', 'How the camera thinks')}</h1>
            <p className="lead">
              {tx(
                'Cỡ cảnh, góc máy, chuyển động, ống kính, ánh sáng, cú cắt hay âm thanh đều là những lựa chọn có lý do. Trang này gom lại 158 kỹ thuật quay phim, mỗi kỹ thuật có một mô phỏng nhỏ, đôi dòng về lý do người làm phim dùng nó và gợi ý để bạn thử trong cảnh của mình.',
                'Shot sizes, angles, moves, lenses, light, cuts and sound are all choices made for a reason. This site collects 158 filmmaking techniques, each with a small simulation, a few notes on why filmmakers use it and ideas for trying it in your own scenes.',
              )}
            </p>
            <div className="chips" style={{ gap: '0.6rem', marginTop: '1.75rem' }}>
              <Link to={href.techniques()} className="btn arrow">
                {tx(`Khám phá ${TECHNIQUE_IDS.length} kỹ thuật`, `Explore ${TECHNIQUE_IDS.length} techniques`)}
              </Link>
              <Link to={href.lab()} className="btn btn-line">
                {tx('Tự đặt máy', 'Place the camera')}
              </Link>
            </div>
          </div>
          <Reel />
        </div>
      </section>

      <section className="wrap section">
        <SectionHead
          title={tx('Bảng thử', 'Test chart')}
          action={<span className="cap">{tx(`${CATEGORIES.length} nhóm · mỗi nhóm một ô màu`, `${CATEGORIES.length} groups · one colour patch each`)}</span>}
        >
          {tx(
            'Như bảng màu đặt trước ống kính để cân máy, mỗi ô là một nhóm kỹ thuật trả lời một câu hỏi của người làm phim.',
            'Like the chart held up to calibrate a camera, each patch is a group of techniques answering one question a filmmaker asks.',
          )}
        </SectionHead>
        <div className="checker">
          {CATEGORIES.map((c, i) => (
            <Link key={c.id} to={href.category(c.id)} className="checker-patch" style={{ background: c.patch, color: c.ink }}>
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <b>{catName(c)}</b>
              <span className="checker-q">{catQuestion(c)}</span>
              <span className="num checker-n">
                {c.ids.length} {tx('kỹ thuật', 'techniques')}
              </span>
            </Link>
          ))}
          <Link to={href.lab()} className="checker-patch checker-lab">
            <span className="num">12</span>
            <b>{tx('Phòng lab', 'Lab')}</b>
            <span className="checker-q">{tx('Tự đặt máy và để Scene gọi tên cú máy bạn vừa tạo.', 'Place the camera yourself and let Scene name the shot you made.')}</span>
            <span className="num checker-n">{tx('tương tác', 'interactive')}</span>
          </Link>
        </div>
        <div className="checker checker-gray">
          {stats.map(([n, label, to], i) => (
            <Link key={label} to={to} className="checker-patch" style={{ background: NEUTRALS[i], color: i < 3 ? '#1b1b1a' : '#f3f3f2' }}>
              <b className="checker-big">{n}</b>
              <span className="num">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="band section">
        <div className="wrap">
          <SectionHead
            title={tx('Có bao nhiêu góc máy?', 'How many camera angles are there?')}
            action={
              <Link to={href.category('angle')} className="btn btn-line arrow">
                {tx('Nhóm góc máy', 'Camera angles')}
              </Link>
            }
          >
            {tx(
              `Không có con số tuyệt đối, nhưng nghề quay gọi tên khá thống nhất: ${shotSizes} cỡ cảnh theo chỗ khung cắt qua cơ thể, và ${angles} góc máy theo độ cao và hướng ống kính. Mọi cú máy là một tổ hợp của cả hai, cộng với ống kính và chuyển động.`,
              `There is no absolute number, but the craft names them fairly consistently: ${shotSizes} shot sizes by where the frame cuts the body, and ${angles} camera angles by height and lens direction. Every shot combines the two, plus a lens and a movement.`,
            )}
          </SectionHead>
          <div className="ladders">
            <ShotSizeLadder />
            <AngleLadder />
          </div>
        </div>
      </section>

      <section className="wrap section">
        <SectionHead
          title={tx('Bắt đầu từ ý định', 'Start from an intent')}
          action={
            <Link to={href.moods()} className="btn btn-line arrow">
              {tx('Mọi ý định', 'All intents')}
            </Link>
          }
        >
          {tx(
            'Biết mình muốn khán giả cảm thấy gì nhưng chưa biết đặt máy ra sao? Đi ngược từ cảm xúc về kỹ thuật.',
            'Know what the audience should feel but not where to put the camera? Work backwards from the feeling to the technique.',
          )}
        </SectionHead>
        <div className="mood-grid">
          {MOODS.slice(0, 10).map((m) => (
            <Link key={m.id} to={href.mood(m.id)} className="mood framed">
              <b>{moodLabel(m)}</b>
              <span>{moodIntent(m)}</span>
            </Link>
          ))}
        </div>
      </section>

      {milestones.length > 0 && (
        <section className="wrap section" style={{ paddingTop: 0 }}>
          <SectionHead
            title={tx('Mỗi kỹ thuật có một lịch sử', 'Every technique has a history')}
            action={
              <Link to={href.timeline()} className="btn btn-line arrow">
                {tx('Dòng thời gian', 'Timeline')}
              </Link>
            }
          >
            {tx(
              'Cận cảnh, dựng song song, Steadicam hay color grading đều ra đời vì một phát minh, một bộ phim hoặc một hoàn cảnh cụ thể.',
              'The close-up, cross-cutting, the Steadicam and colour grading were each born of a particular invention, film or circumstance.',
            )}
          </SectionHead>
          <ol className="strip">
            {milestones.map((e) => (
              <li key={e.id}>
                <Link to={href.timeline(e.id)}>
                  <span className="num">{e.yearLabel ?? e.year}</span>
                  <b>{e.title}</b>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {schools().length > 0 && (
        <section className="wrap section" style={{ paddingTop: 0 }}>
          <SectionHead
            title={tx('Trường phái', 'Movements')}
            action={
              <Link to={href.schools()} className="btn btn-line arrow">
                {tx('Tất cả trường phái', 'All movements')}
              </Link>
            }
          >
            {tx(
              'Kỹ thuật đi theo con người và thời đại: từ Biểu hiện Đức, dựng Xô viết tới Làn sóng mới và điện ảnh chậm.',
              'Techniques travel with people and eras: from German Expressionism and Soviet montage to the New Wave and slow cinema.',
            )}
          </SectionHead>
          <div className="rows">
            {schools()
              .slice(0, 6)
              .map((s) => (
                <Link key={s.id} to={href.school(s.id)} className="row">
                  <b>{schoolTitle(s)}</b>
                  <span>{s.tagline}</span>
                  <small className="num">{s.period}</small>
                </Link>
              ))}
          </div>
        </section>
      )}
    </>
  );
}
