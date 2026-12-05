import { useEffect, useId, useRef, useState } from 'react';
import { tx } from '../i18n';
import { BASE_PAL, type ColorSide, type ColorSpec, type Grade, type Pal } from './colorSpecs';
import { dx } from './i18n';

const gray = (hex: string) => {
  const n = Number.parseInt(hex.slice(1), 16);
  const y = Math.round(0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255));
  const h = y.toString(16).padStart(2, '0');
  return `#${h}${h}${h}`;
};

function palette(side: ColorSide): Pal {
  const p = { ...BASE_PAL, ...side.pal };
  if (!side.keep) return p;
  const out = { ...p };
  for (const k of Object.keys(p) as (keyof Pal)[]) if (!side.keep.includes(k)) out[k] = gray(p[k]);
  return out;
}

function GradeFilter({ id, g }: { id: string; g: Grade }) {
  const c = g.contrast ?? 1;
  const t = g.temp ?? 0;
  const tint = g.tint ?? 0;
  const base = 0.5 * (1 - c) + (g.lift ?? 0);
  return (
    <filter id={id} colorInterpolationFilters="sRGB">
      <feColorMatrix type="saturate" values={String(g.sat ?? 1)} />
      <feComponentTransfer>
        <feFuncR type="linear" slope={c * (1 + 0.1 * t)} intercept={base + 0.07 * t} />
        <feFuncG type="linear" slope={c * (1 + 0.05 * tint)} intercept={base + 0.015 * t + 0.03 * tint} />
        <feFuncB type="linear" slope={c * (1 - 0.1 * t)} intercept={base - 0.07 * t} />
      </feComponentTransfer>
    </filter>
  );
}

/** A ready-made set: a room with a window, a desk lamp, two people and one accent-coloured object. */
function Room({ p, uid }: { p: Pal; uid: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky} />
          <stop offset="1" stopColor={p.sky2} />
        </linearGradient>
        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.35" stopColor={p.wall} />
          <stop offset="1" stopColor={p.wallShade} />
        </linearGradient>
        <radialGradient id={`${uid}-glow`}>
          <stop offset="0" stopColor={p.lamp} stopOpacity="0.75" />
          <stop offset="1" stopColor={p.lamp} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={160} height={90} fill={`url(#${uid}-wall)`} />
      <rect x={14} y={12} width={42} height={40} fill={`url(#${uid}-sky)`} />
      <path d="M35 12V52M14 32H56" stroke={p.frame} strokeWidth={1.6} />
      <rect x={14} y={12} width={42} height={40} fill="none" stroke={p.frame} strokeWidth={2.4} />
      <rect y={66} width={160} height={24} fill={p.floor} />
      <path d="M14 66 L56 66 L74 90 L2 90 Z" fill={p.sky2} opacity={0.18} />
      <circle cx={118} cy={46} r={30} fill={`url(#${uid}-glow)`} />
      {/* person A stands by the window */}
      <path d="M62 90 C62 68 66 60 76 60 C86 60 90 68 90 90 Z" fill={p.shirtA} />
      <rect x={72.5} y={52} width={7} height={9} fill={p.skin} />
      <ellipse cx={76} cy={44} rx={8.5} ry={10} fill={p.skin} />
      <path d="M67.5 42 C68 31 84 31 84.5 42 C80 36 72 36 67.5 42 Z" fill={p.hair} />
      {/* person B sits behind the desk */}
      <path d="M118 66 C118 52 121 47 130 47 C139 47 142 52 142 66 Z" fill={p.shirtB} />
      <rect x={127} y={40} width={6} height={8} fill={p.skin} />
      <ellipse cx={130} cy={34} rx={7} ry={8.5} fill={p.skin} />
      <path d="M123 33 C123 23 137 23 137 33 C134 28 126 28 123 33 Z" fill={p.hair} />
      {/* desk, lamp, vase */}
      <rect x={96} y={62} width={56} height={4} fill={p.table} />
      <rect x={99} y={66} width={3} height={20} fill={p.table} />
      <rect x={146} y={66} width={3} height={20} fill={p.table} />
      <rect x={117} y={50} width={2} height={12} fill={p.frame} />
      <path d="M111 50 L125 50 L121.5 41 L114.5 41 Z" fill={p.lamp} />
      <path d="M104 62 C101 58 101 53 104.5 51 L104.5 49 L107.5 49 L107.5 51 C111 53 111 58 108 62 Z" fill={p.accent} />
      <path d="M106 49 C106 44 104 42 102 40 M106 49 C107 44 109 43 111 41" stroke={p.frame} strokeWidth={0.8} fill="none" />
      <circle cx={102} cy={40} r={2} fill={p.accent} />
      <circle cx={111} cy={41} r={1.7} fill={p.accent} />
    </g>
  );
}

function Wheel({ hues, kind, spread = 0 }: ColorSpec['wheel']) {
  const R = 50;
  const r0 = 34;
  const pt = (h: number, r: number) => [60 + Math.cos(((h - 90) * Math.PI) / 180) * r, 60 + Math.sin(((h - 90) * Math.PI) / 180) * r] as const;
  const seg = (h0: number, h1: number, ra: number, rb: number) => {
    const [x0, y0] = pt(h0, rb);
    const [x1, y1] = pt(h1, rb);
    const [x2, y2] = pt(h1, ra);
    const [x3, y3] = pt(h0, ra);
    return `M${x0} ${y0} A${rb} ${rb} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${ra} ${ra} 0 0 0 ${x3} ${y3} Z`;
  };
  return (
    <figure>
      <svg className="cd-wheel" viewBox="0 0 120 120" role="img" aria-label={`${tx('Vòng màu', 'Colour wheel')}: ${dx(kind)}`}>
        {Array.from({ length: 48 }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: 48 colour segments fixed by position
          <path key={i} d={seg(i * 7.5, i * 7.5 + 7.8, r0, R)} fill={`hsl(${i * 7.5} 62% 52%)`} />
        ))}
        {spread > 0 && hues.map((h) => <path key={`s${h}`} d={seg(h - spread, h + spread, r0 - 3, R + 3)} fill="none" stroke="var(--ink)" strokeWidth={1.2} />)}
        {hues.length > 1 && (
          <polygon points={hues.map((h) => pt(h, r0 - 4).join(',')).join(' ')} fill="none" stroke="var(--ink)" strokeWidth={1} strokeDasharray={hues.length === 2 ? undefined : '2 1.5'} />
        )}
        {hues.map((h) => {
          const [x, y] = pt(h, (r0 + R) / 2);
          return <circle key={h} cx={x} cy={y} r={4.2} fill={`hsl(${h} 62% 52%)`} stroke="var(--paper)" strokeWidth={1.6} />;
        })}
      </svg>
      <figcaption className="cap" style={{ textAlign: 'center', marginTop: '0.3rem' }}>
        {dx(kind)}
      </figcaption>
    </figure>
  );
}

export function ColorDemo({ spec }: { spec: ColorSpec }) {
  const uid = useId().replace(/:/g, '');
  const [split, setSplit] = useState(0.5);
  const touched = useRef(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: sweep again when the technique changes
  useEffect(() => {
    touched.current = false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      if (touched.current) return;
      raf = requestAnimationFrame(tick);
      setSplit(0.5 + 0.38 * Math.sin((now - t0) / 1400));
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [spec]);

  const pb = palette(spec.before);
  const pa = palette(spec.after);
  const x = split * 160;

  return (
    <figure className="vf cd">
      <div className="cd-mon">
        <svg viewBox="0 0 160 90" role="img" aria-label={tx(`So sánh ${spec.before.label} và ${spec.after.label}`, `Compare ${dx(spec.before.label)} and ${dx(spec.after.label)}`)}>
          <defs>
            <GradeFilter id={`${uid}-gb`} g={spec.before.grade ?? {}} />
            <GradeFilter id={`${uid}-ga`} g={spec.after.grade ?? {}} />
            <clipPath id={`${uid}-clip`}>
              <rect x={x} width={160 - x} height={90} />
            </clipPath>
          </defs>
          <g filter={`url(#${uid}-gb)`}>
            <Room p={pb} uid={`${uid}b`} />
          </g>
          <g clipPath={`url(#${uid}-clip)`}>
            <g filter={`url(#${uid}-ga)`}>
              <Room p={pa} uid={`${uid}a`} />
            </g>
          </g>
          <path d={`M${x} 0V90`} stroke="#f3f3f2" strokeWidth={0.7} />
          <rect x={x - 2.2} y={41} width={4.4} height={8} fill="#f3f3f2" />
        </svg>
        <span className="cd-tag">{dx(spec.before.label)}</span>
        <span className="cd-tag cd-tag-r">{dx(spec.after.label)}</span>
      </div>
      <div className="vf-bar">
        <span className="cap" style={{ color: 'var(--card-ink-2)' }}>
          {tx('Trước', 'Before')}
        </span>
        <input
          className="vf-scrub"
          type="range"
          min={0}
          max={1}
          step={0.005}
          value={split}
          onChange={(e) => {
            touched.current = true;
            setSplit(Number(e.target.value));
          }}
          onPointerDown={() => {
            touched.current = true;
          }}
          aria-label={tx('Gạt để so trước và sau', 'Slide to compare before and after')}
        />
        <span className="cap" style={{ color: 'var(--card-ink-2)' }}>
          {tx('Sau', 'After')}
        </span>
      </div>
      <div className="cd-row">
        <Wheel {...spec.wheel} />
        <div className="cd-strips">
          {spec.strips.map((s) => (
            <div key={s.name} className="cd-strip">
              <div>
                {s.colors.map((c, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: fixed colour strip
                  <i key={i} style={{ background: c }} />
                ))}
              </div>
              <small>
                <b>{dx(s.name)}</b>
                {s.note && ` · ${dx(s.note)}`}
              </small>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="vf-watch">
        <b>{tx('Để ý', 'Watch')}</b> {dx(spec.watch)}
      </figcaption>
    </figure>
  );
}
