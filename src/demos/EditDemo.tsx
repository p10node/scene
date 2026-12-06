import { type PointerEvent, useEffect, useId, useRef, useState } from 'react';
import { num, tx } from '../i18n';
import type { AudioClip, EditSpec, Layer, Shot } from './editSpecs';
import { dx } from './i18n';
import { preload, SoundTrack, setSound, useSoundLive, useSoundOn, wakeSound } from './sound';
import { useAutoplay } from './useAutoplay';

const SHIRT = { A: '#D67E2C', B: '#505BA6' } as const;
const SKIN = '#C29682';
const TAG_FILL: Record<string, string> = { A: '#D67E2C', B: '#505BA6', C: '#9DBC40', D: '#BB5695', E: '#67BDAA', F: '#E0A32E' };
const AUDIO_FILL: Record<AudioClip['kind'], string> = { dialogue: '#C8C8C8', music: '#BB5695', fx: '#0885A1', room: '#7A7A79' };

function Person({ who, size, x = 0, look = 0 }: { who: 'A' | 'B'; size: NonNullable<Shot['size']>; x?: number; look?: number }) {
  const cx = 80 + x * 62;
  const shirt = SHIRT[who];
  if (size === 'wide') {
    return (
      <g>
        <ellipse cx={cx} cy={76} rx={7} ry={1.6} fill="#000" opacity={0.25} />
        <path d={`M${cx - 2.2} 62 L${cx - 2.6} 75 M${cx + 2.2} 62 L${cx + 2.6} 75`} stroke="#3d3d3f" strokeWidth={3} strokeLinecap="round" />
        <rect x={cx - 5} y={47} width={10} height={17} rx={4} fill={shirt} />
        <circle cx={cx} cy={42} r={4.2} fill={SKIN} />
      </g>
    );
  }
  if (size === 'med') {
    return (
      <g>
        <path d={`M${cx - 19} 92 C${cx - 19} 62 ${cx - 12} 55 ${cx} 55 C${cx + 12} 55 ${cx + 19} 62 ${cx + 19} 92 Z`} fill={shirt} />
        <rect x={cx - 3.5} y={47} width={7} height={9} fill={SKIN} />
        <ellipse cx={cx} cy={38} rx={10.5} ry={12.5} fill={SKIN} />
        <circle cx={cx - 4 + look * 2} cy={37} r={1.2} fill="#1d1d1d" />
        <circle cx={cx + 4 + look * 2} cy={37} r={1.2} fill="#1d1d1d" />
      </g>
    );
  }
  return (
    <g>
      <path d={`M${cx - 50} 96 C${cx - 48} 80 ${cx - 28} 76 ${cx} 76 C${cx + 28} 76 ${cx + 48} 80 ${cx + 50} 96 Z`} fill={shirt} />
      <rect x={cx - 9} y={62} width={18} height={18} fill={SKIN} />
      <ellipse cx={cx} cy={40} rx={25} ry={30} fill={SKIN} />
      <path d={`M${cx - 25} 34 C${cx - 24} 6 ${cx + 24} 6 ${cx + 25} 34 C${cx + 12} 20 ${cx - 12} 20 ${cx - 25} 34 Z`} fill="#3a2a22" />
      <circle cx={cx - 9.5 + look * 4} cy={40} r={2.6} fill="#1d1d1d" />
      <circle cx={cx + 9.5 + look * 4} cy={40} r={2.6} fill="#1d1d1d" />
      <path d={`M${cx - 6} 56 H${cx + 6}`} stroke="#7d4f43" strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
}

function Icon({ id, x = 0 }: { id: NonNullable<Shot['icon']>; x?: number }) {
  const cx = 80 + x * 62;
  switch (id) {
    case 'match':
      return (
        <g>
          <path d={`M${cx} 58 L${cx - 3} 84`} stroke="#b08a5a" strokeWidth={2.4} />
          <circle cx={cx} cy={46} r={13} fill="#ffb347" />
          <circle cx={cx} cy={48} r={7} fill="#fff1c9" />
        </g>
      );
    case 'sun':
      return <circle cx={cx} cy={46} r={13} fill="#ffd9a0" />;
    case 'soup':
      return (
        <g>
          <path d={`M${cx - 20} 44 H${cx + 20} C${cx + 20} 62 ${cx - 20} 62 ${cx - 20} 44 Z`} fill="#f3f3f2" />
          <ellipse cx={cx} cy={44} rx={20} ry={4} fill="#d98c3a" />
          <path d={`M${cx - 7} 36 q3 -5 0 -10 M${cx + 5} 36 q3 -5 0 -10`} stroke="#f3f3f2" strokeWidth={1.4} fill="none" opacity={0.7} />
        </g>
      );
    case 'coffin':
      return (
        <g>
          <path d={`M${cx - 9} 20 H${cx + 9} L${cx + 15} 36 L${cx + 8} 74 H${cx - 8} L${cx - 15} 36 Z`} fill="#4a3a2e" stroke="#2a211a" strokeWidth={1.5} />
          <path d={`M${cx} 30 V52 M${cx - 6} 38 H${cx + 6}`} stroke="#c8b08a" strokeWidth={2} />
        </g>
      );
    case 'toy':
      return (
        <g fill="#b98455">
          <circle cx={cx - 10} cy={30} r={5} />
          <circle cx={cx + 10} cy={30} r={5} />
          <circle cx={cx} cy={38} r={12} />
          <ellipse cx={cx} cy={60} rx={14} ry={15} />
          <circle cx={cx - 4} cy={36} r={1.3} fill="#1d1d1d" />
          <circle cx={cx + 4} cy={36} r={1.3} fill="#1d1d1d" />
        </g>
      );
    case 'clock':
      return (
        <g>
          <circle cx={cx} cy={42} r={19} fill="#f3f3f2" stroke="#1d1d1d" strokeWidth={2.5} />
          <path d={`M${cx} 42 V29 M${cx} 42 L${cx + 9} 47`} stroke="#1d1d1d" strokeWidth={2.2} strokeLinecap="round" />
        </g>
      );
    case 'door':
      return (
        <g>
          <rect x={cx - 15} y={16} width={30} height={60} fill="#5a4636" stroke="#2a211a" strokeWidth={1.5} />
          <circle cx={cx + 9} cy={48} r={2} fill="#e0a32e" />
        </g>
      );
    case 'radio':
      return (
        <g>
          <path d={`M${cx - 10} 50 L${cx + 6} 36`} stroke="#1d1d1d" strokeWidth={1.4} />
          <rect x={cx - 15} y={50} width={30} height={19} rx={2} fill="#2f2f30" />
          <circle cx={cx - 6} cy={59.5} r={5} fill="#8a8a88" />
          <rect x={cx + 3} y={55} width={9} height={3} fill="#e0a32e" />
        </g>
      );
    case 'fin':
      return (
        <g>
          <path d={`M${cx - 14} 58 Q${cx - 2} 30 ${cx + 6} 26 Q${cx + 4} 46 ${cx + 14} 58 Z`} fill="#3d4650" />
          <path d="M0 58 H160" stroke="#dbe7f0" strokeWidth={1.2} opacity={0.7} />
        </g>
      );
    default:
      return (
        <g>
          <path d={`M${cx - 40} 62 H${cx + 34} L${cx + 40} 54 H${cx - 34} Z`} fill="#3d4650" />
          <rect x={cx - 26} y={40} width={44} height={14} fill="#55606b" />
          <rect x={cx + 6} y={30} width={7} height={10} fill="#3d4650" />
        </g>
      );
  }
}

function ShotArt({ shot }: { shot: Shot }) {
  const who = shot.who;
  return (
    <g>
      {shot.bg === 'int' && (
        <>
          <rect width={160} height={90} fill="#8a837b" />
          <rect y={64} width={160} height={26} fill="#655f58" />
          <rect x={112} y={14} width={30} height={22} fill="#b9c7d3" stroke="#544e48" strokeWidth={2} />
        </>
      )}
      {shot.bg === 'ext' && (
        <>
          <rect width={160} height={90} fill="#b5cbe0" />
          <path d="M0 62 Q40 48 80 58 T160 54 V90 H0 Z" fill="#8f9a84" />
          <rect y={70} width={160} height={20} fill="#a39a82" />
        </>
      )}
      {shot.bg === 'night' && (
        <>
          <rect width={160} height={90} fill="#141a2e" />
          <rect y={70} width={160} height={20} fill="#1e2436" />
          <circle cx={132} cy={18} r={6} fill="#dfe6f5" />
        </>
      )}
      {shot.bg === 'black' && <rect width={160} height={90} fill="#0b0b0b" />}
      {shot.bg === 'white' && <rect width={160} height={90} fill="#f1f1ef" />}
      {shot.icon && <Icon id={shot.icon} x={shot.iconX ?? (who ? 0.55 : 0)} />}
      {who === 'AB' ? (
        <>
          <Person who="A" size={shot.size ?? 'wide'} x={-0.38} look={1} />
          <Person who="B" size={shot.size ?? 'wide'} x={0.38} look={-1} />
        </>
      ) : (
        who && <Person who={who} size={shot.size ?? 'wide'} x={shot.x} look={shot.look} />
      )}
    </g>
  );
}

function Monitor({ layers, black = 0, white = 0 }: { layers: Layer[]; black?: number; white?: number }) {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        {layers.map((l, i) => {
          const id = `${uid}-${i}`;
          if (l.wipe !== undefined)
            return (
              <clipPath key={id} id={id}>
                <rect width={160 * l.wipe} height={90} />
              </clipPath>
            );
          if (l.iris !== undefined)
            return (
              <clipPath key={id} id={id}>
                <circle cx={80} cy={45} r={l.iris * 96} />
              </clipPath>
            );
          if (l.half)
            return (
              <clipPath key={id} id={id}>
                <rect x={l.half === 'L' ? 0 : 80.5} width={79.5} height={90} />
              </clipPath>
            );
          return null;
        })}
      </defs>
      <rect width={160} height={90} fill="#0b0b0b" />
      {layers.map((l, i) => {
        const clipped = l.wipe !== undefined || l.iris !== undefined || l.half;
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: image layers stacked in a fixed order
          <g key={i} opacity={l.opacity ?? 1} clipPath={clipped ? `url(#${uid}-${i})` : undefined} transform={l.half ? `translate(${l.half === 'L' ? -40 : 40} 0)` : undefined}>
            <ShotArt shot={l.shot} />
          </g>
        );
      })}
      {black > 0 && <rect width={160} height={90} fill="#000" opacity={black} />}
      {white > 0 && <rect width={160} height={90} fill="#fff" opacity={white} />}
    </svg>
  );
}

const TL_W = 400;
const TL_X0 = 26;
const ROW = 17;

export function EditDemo({ spec }: { spec: EditSpec }) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useAutoplay();
  const clock = useRef(0);
  const run = useRef(playing);
  run.current = playing;
  const soundOn = useSoundOn();
  const live = useSoundLive();
  const track = useRef<SoundTrack | null>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: rewind when the technique changes
  useEffect(() => {
    clock.current = 0;
    setT(0);
  }, [spec]);

  useEffect(() => {
    if (soundOn) preload(spec.audio);
  }, [soundOn, spec]);

  // The recordings follow the playhead while sound is on; picture then follows the audio clock (tick).
  useEffect(() => {
    if (!live || !playing || !spec.audio.length) return;
    const tr = new SoundTrack(spec.audio);
    track.current = tr;
    tr.start(clock.current);
    const visibility = () => (document.hidden ? tr.stop() : tr.start(clock.current));
    document.addEventListener('visibilitychange', visibility);
    return () => {
      document.removeEventListener('visibilitychange', visibility);
      tr.stop();
      track.current = null;
    };
  }, [live, playing, spec]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = spec.dur + 0.6;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!run.current || document.hidden) return;
      let next = track.current?.position() ?? clock.current + dt;
      if (next >= loop) {
        next %= loop;
        track.current?.start(next);
      }
      clock.current = next;
      setT(Math.min(spec.dur - 0.001, next));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [spec]);

  const view = spec.render(t);
  const label = spec.labels?.find((l) => t >= l.from && t < l.to);
  const x = (s: number) => TL_X0 + (s / spec.dur) * (TL_W - TL_X0 - 4);
  const tracks: { name: string; y: number }[] = [{ name: 'V1', y: 4 }];
  if (spec.video2) tracks.push({ name: 'V2', y: 4 + ROW });
  const aY = tracks.length * ROW + 8;
  const audioTracks = [...new Set(spec.audio.map((a) => a.track))].sort();
  audioTracks.forEach((_, i) => {
    tracks.push({ name: `A${i + 1}`, y: aY + i * ROW });
  });
  const h = aY + Math.max(1, audioTracks.length) * ROW + 4;

  const seek = (e: PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * TL_W;
    clock.current = Math.max(0, Math.min(spec.dur - 0.001, ((px - TL_X0) / (TL_W - TL_X0 - 4)) * spec.dur));
    setT(clock.current);
    track.current?.start(clock.current);
  };

  return (
    <figure className="vf">
      <div className="ed-monitor">
        <Monitor {...view} />
        {label && <span className="ed-label">{dx(label.text)}</span>}
      </div>
      <div className="ed-tl">
        <svg viewBox={`0 0 ${TL_W} ${h}`} onPointerDown={seek} role="img" aria-label={tx('Dòng thời gian dựng: các đoạn hình và tiếng', 'Edit timeline: picture and sound clips')}>
          {tracks.map((tr) => (
            <g key={tr.name}>
              <text x={0} y={tr.y + 10}>
                {tr.name}
              </text>
              <rect x={TL_X0} y={tr.y} width={TL_W - TL_X0 - 4} height={ROW - 3} fill="#343434" />
            </g>
          ))}
          {[spec.video, spec.video2 ?? []].map((clips, row) =>
            clips.map((c) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: rows V1/V2 are fixed, a clip is identified by its start time
              <g key={`${row}-${c.from}`}>
                <rect x={x(c.from) + 0.6} y={4 + row * ROW} width={Math.max(1, x(c.to) - x(c.from) - 1.2)} height={ROW - 3} fill={TAG_FILL[c.tag] ?? '#7A7A79'} />
                {x(c.to) - x(c.from) > 14 && (
                  <text className="ed-cliptext" data-dark={c.tag === 'B'} x={x(c.from) + 4} y={4 + row * ROW + 10.5}>
                    {c.tag}
                  </text>
                )}
              </g>
            )),
          )}
          {spec.audio.map((a) => {
            const y = aY + audioTracks.indexOf(a.track) * ROW;
            const w = x(a.to) - x(a.from);
            return (
              <g key={`${a.track}-${a.from}`}>
                <rect x={x(a.from) + 0.6} y={y} width={Math.max(1, w - 1.2)} height={ROW - 3} fill={AUDIO_FILL[a.kind]} />
                {w > dx(a.label).length * 4.6 + 8 && (
                  <text className="ed-cliptext" data-dark={a.kind === 'fx' || a.kind === 'room'} x={x(a.from) + 4} y={y + 10.5}>
                    {dx(a.label)}
                  </text>
                )}
              </g>
            );
          })}
          <path className="ed-head" d={`M${x(t)} 0 V${h}`} />
        </svg>
      </div>
      <div className="vf-bar" style={{ paddingTop: 0 }}>
        <button
          type="button"
          className="vf-play"
          onClick={() => {
            wakeSound();
            setPlaying((p) => !p);
          }}
          aria-label={playing ? tx('Tạm dừng', 'Pause') : tx('Chạy', 'Play')}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d={playing ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M4 2.5v11l9-5.5z'} />
          </svg>
        </button>
        {spec.audio.length > 0 && (
          <button
            type="button"
            className="vf-play"
            aria-pressed={soundOn}
            onClick={() => {
              setSound(!soundOn);
              // turning sound on is asking to hear it: a paused simulation starts
              if (!soundOn) setPlaying(true);
            }}
            aria-label={tx('Âm thanh', 'Sound')}
            title={soundOn ? tx('Tắt tiếng', 'Mute') : tx('Bật tiếng', 'Unmute')}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1.5 5.5h3l4-3v11l-4-3h-3z" />
              <path d={soundOn ? 'M11 5.2a4 4 0 0 1 0 5.6M12.9 3.3a6.6 6.6 0 0 1 0 9.4' : 'M10.8 6l3.8 4M14.6 6l-3.8 4'} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
            </svg>
          </button>
        )}
        <span className="num" style={{ color: 'var(--card-ink-2)' }}>
          {num(t)} / {num(spec.dur)} {tx('giây · bấm vào dòng thời gian để tua', 's · click the timeline to scrub')}
        </span>
      </div>
      <figcaption className="vf-watch">
        <b>{tx('Để ý', 'Watch')}</b> {dx(spec.watch)}
      </figcaption>
    </figure>
  );
}
