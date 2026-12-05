import { Link } from 'react-router';
import { href, techniqueById } from '../content';
import { tx } from '../i18n';

/** Short labels on the diagram: the abbreviations the craft uses. */
const SHORT: Record<string, string> = {
  'full-shot': 'FS',
  'medium-wide-shot': 'MWS',
  'cowboy-shot': 'Cowboy',
  'medium-shot': 'MS',
  'medium-close-up': 'MCU',
  'close-up': 'CU',
  'choker-shot': 'Choker',
  'extreme-close-up': 'ECU',
  'eye-level': 'Eye level',
  'shoulder-level': 'Shoulder',
  'hip-level': 'Hip',
  'knee-level': 'Knee',
  'ground-level': 'Ground',
  'low-angle': 'Low angle',
  'worms-eye-view': "Worm's eye",
  'high-angle': 'High angle',
  'overhead-shot': 'Overhead',
  'dutch-angle': 'Dutch',
  'aerial-shot': 'Aerial',
};
const name = (id: string) => SHORT[id] ?? techniqueById.get(id)?.abbr ?? id.replace(/-/g, ' ');
const title = (id: string) => techniqueById.get(id)?.name ?? id.replace(/-/g, ' ');

/** A figure 1.77 m tall seen from the side or the front, feet at (x, y), scale k px/m. */
function Figure({ x, y, k, side = false }: { x: number; y: number; k: number; side?: boolean }) {
  const yAt = (m: number) => y - m * k;
  const w = (m: number) => m * k;
  return (
    <g className="lad-fig">
      <ellipse cx={x} cy={yAt(1.64)} rx={w(side ? 0.1 : 0.095)} ry={w(0.125)} />
      <rect x={x - w(0.05)} y={yAt(1.53)} width={w(0.1)} height={w(0.08)} />
      <path
        d={`M${x - w(side ? 0.13 : 0.22)} ${yAt(1.45)} Q${x} ${yAt(1.5)} ${x + w(side ? 0.13 : 0.22)} ${yAt(1.45)} L${x + w(side ? 0.12 : 0.19)} ${yAt(0.92)} L${x - w(side ? 0.12 : 0.19)} ${yAt(0.92)} Z`}
      />
      <path
        d={`M${x - w(0.15)} ${yAt(0.94)} L${x - w(0.12)} ${yAt(0.02)} L${x - w(0.02)} ${yAt(0.02)} L${x} ${yAt(0.7)} L${x + w(0.02)} ${yAt(0.02)} L${x + w(0.12)} ${yAt(0.02)} L${x + w(0.15)} ${yAt(0.94)} Z`}
      />
      {!side && (
        <>
          <path d={`M${x - w(0.22)} ${yAt(1.43)} L${x - w(0.27)} ${yAt(0.85)} L${x - w(0.2)} ${yAt(0.85)} L${x - w(0.17)} ${yAt(1.3)} Z`} />
          <path d={`M${x + w(0.22)} ${yAt(1.43)} L${x + w(0.27)} ${yAt(0.85)} L${x + w(0.2)} ${yAt(0.85)} L${x + w(0.17)} ${yAt(1.3)} Z`} />
        </>
      )}
    </g>
  );
}

/** tag: puts the label on the right (y coordinate) for frames that are too small. */
const SIZES: { id: string; cut: number; top: number; tag?: number }[] = [
  { id: 'full-shot', cut: -0.05, top: 1.9 },
  { id: 'medium-wide-shot', cut: 0.45, top: 1.88 },
  { id: 'cowboy-shot', cut: 0.66, top: 1.87 },
  { id: 'medium-shot', cut: 1.02, top: 1.86 },
  { id: 'medium-close-up', cut: 1.27, top: 1.85 },
  { id: 'close-up', cut: 1.43, top: 1.83 },
  { id: 'choker-shot', cut: 1.535, top: 1.75, tag: 52 },
  { id: 'extreme-close-up', cut: 1.6, top: 1.71, tag: 38 },
];

/** The shot-size ladder: 16:9 frames nested around the same face. */
export function ShotSizeLadder() {
  const k = 100;
  const ground = 205;
  const cx = 190;
  return (
    <figure className="lad">
      <svg
        viewBox="0 0 380 212"
        role="img"
        aria-label={tx('Thang cỡ cảnh: mỗi khung là một cỡ cảnh, cắt ở một điểm trên cơ thể', 'Shot size ladder: each frame is one shot size, cut at one point on the body')}
      >
        <Figure x={cx} y={ground} k={k} />
        {SIZES.map((s, i) => {
          const h = (s.top - s.cut) * k;
          const w = h * (16 / 9);
          const y = ground - s.top * k;
          const x = cx - w / 2;
          return (
            <Link key={s.id} to={href.technique(s.id)} className="lad-frame" data-i={i}>
              <title>{title(s.id)}</title>
              <rect x={Math.max(1, x)} y={y} width={Math.min(378, w)} height={h} />
              {s.tag ? (
                <>
                  <path className="lad-lead" d={`M${x + w} ${y + h / 2}L${cx + 44} ${s.tag - 3}H${cx + 47}`} />
                  <text x={cx + 49} y={s.tag}>
                    {name(s.id)}
                  </text>
                </>
              ) : (
                <text x={Math.max(1, x) + 3} y={y + h - 3}>
                  {name(s.id)}
                </text>
              )}
            </Link>
          );
        })}
      </svg>
      <figcaption>
        {tx(
          'Mỗi khung là một cỡ cảnh, gọi tên theo chỗ mép dưới cắt qua cơ thể. Rộng hơn toàn thân là ',
          'Each frame is a shot size, named after where its bottom edge cuts the body. Wider than a full shot come the ',
        )}
        <Link to={href.technique('wide-shot')} className="link">
          {tx('toàn cảnh', 'wide shot')}
        </Link>
        {tx(' và ', ' and the ')}
        <Link to={href.technique('extreme-wide-shot')} className="link">
          {tx('đại toàn cảnh', 'extreme wide shot')}
        </Link>
        {tx(', nơi bối cảnh lấn át con người. Bấm vào khung để mở bài.', ', where the setting overwhelms the people. Click a frame to open its article.')}
      </figcaption>
    </figure>
  );
}

type Cam = { id: string; x: number; y: number; tx: number; ty: number; roll?: number; drone?: boolean; lx?: number };
const CAMS: Cam[] = [
  { id: 'eye-level', x: 3.5, y: 1.655, tx: 6.4, ty: 1.655 },
  { id: 'shoulder-level', x: 2.5, y: 1.44, tx: 6.4, ty: 1.44 },
  { id: 'hip-level', x: 3.5, y: 0.95, tx: 6.4, ty: 0.95 },
  { id: 'knee-level', x: 2.5, y: 0.5, tx: 6.4, ty: 0.5 },
  { id: 'ground-level', x: 3.5, y: 0.1, tx: 6.4, ty: 0.1 },
  { id: 'low-angle', x: 4.9, y: 0.72, tx: 6.4, ty: 1.6, lx: -0.25 },
  { id: 'worms-eye-view', x: 5.85, y: 0.09, tx: 6.4, ty: 1.7, lx: -0.2 },
  { id: 'high-angle', x: 4.5, y: 3.0, tx: 6.4, ty: 1.4 },
  { id: 'overhead-shot', x: 6.4, y: 4.3, tx: 6.4, ty: 1.8 },
  { id: 'dutch-angle', x: 1.2, y: 1.655, tx: 6.4, ty: 1.655, roll: 22 },
  { id: 'aerial-shot', x: 1.6, y: 4.3, tx: 6.4, ty: 0.9, drone: true },
];

/** Side-view diagram: each camera position is a camera angle. */
export function AngleLadder() {
  const k = 56;
  const ground = 268;
  const xAt = (m: number) => 16 + m * k;
  const yAt = (m: number) => ground - m * k;
  return (
    <figure className="lad">
      <svg viewBox="0 0 420 282" role="img" aria-label={tx('Sơ đồ nhìn ngang các góc máy quanh một nhân vật', 'Side view of the camera angles around a character')}>
        <path className="lad-ground" d={`M0 ${ground}H420`} />
        <Figure x={xAt(6.4)} y={ground} k={k} side />
        {CAMS.map((c) => {
          const ang = (Math.atan2(-(c.ty - c.y), c.tx - c.x) * 180) / Math.PI;
          const lx = xAt(c.x + (c.lx ?? 0)) - 12;
          const left = (c.x < 6 && !c.lx) || c.id === 'overhead-shot';
          return (
            <Link key={c.id} to={href.technique(c.id)} className="lad-cam">
              <title>{title(c.id)}</title>
              <path className="lad-sight" d={`M${xAt(c.x)} ${yAt(c.y)}L${xAt(c.tx)} ${yAt(c.ty)}`} />
              <g transform={`translate(${xAt(c.x)} ${yAt(c.y)}) rotate(${ang + (c.roll ?? 0)})`}>
                {c.drone ? (
                  <g>
                    <rect x={-7} y={-3} width={14} height={6} rx={1.5} />
                    <path d="M-12 -6H-3M3 -6H12" strokeWidth={1.6} />
                  </g>
                ) : (
                  <g>
                    <rect x={-9} y={-5} width={12} height={10} rx={1} />
                    <path d="M3 -3L9 -5.5V5.5L3 3Z" />
                  </g>
                )}
              </g>
              <text x={left ? lx : xAt(c.x) + 12} y={yAt(c.y) + 4} textAnchor={left ? 'end' : 'start'}>
                {name(c.id)}
              </text>
            </Link>
          );
        })}
      </svg>
      <figcaption>
        {tx('Góc máy được gọi theo hai thông số: ', 'A camera angle is named by two things: ')}
        <b>{tx('độ cao của máy', 'camera height')}</b>
        {tx(' so với nhân vật (mặt đất, gối, hông, vai, mắt, trên cao) và ', ' relative to the character (ground, knee, hip, shoulder, eye, above) and ')}
        <b>{tx('hướng ống kính', 'lens direction')}</b>
        {tx(' (ngước lên, nhìn ngang, chúc xuống, nghiêng trục). Bấm vào máy để mở bài.', ' (up, level, down, tilted off the horizon). Click a camera to open its article.')}
      </figcaption>
    </figure>
  );
}
