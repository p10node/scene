import { type Ref, useImperativeHandle, useMemo, useRef } from 'react';
import { type Actors, BODY, type LightState, type RigState, type ShotDef, vfov } from '../engine/rig';
import { LIGHT } from '../engine/shots';
import { num, tx } from '../i18n';

export interface DiagramHandle {
  update: (rig: RigState, actors: Actors, light: LightState, aspect: number) => void;
}

const W = 260;
const H = 190;
const PAD = 26;
const D2R = Math.PI / 180;
const SAMPLES = 60;
const ACTOR_FILL = { A: '#D67E2C', B: '#505BA6', C: '#576C43' } as const;
const DEFAULT_ACTORS: Actors = { A: { x: 0, z: 0, ry: 0 } };

interface Fit {
  top: (x: number, z: number) => [number, number];
  side: (d: number, y: number) => [number, number];
  topScale: number;
  sideScale: number;
  topPaths: string[];
  sidePaths: string[];
}

function fit(def: ShotDef): Fit {
  const rigs: RigState[] = [];
  const pts: [number, number][] = [[0, 0]];
  let maxD = 2.5;
  let maxY = 2.1;
  for (let i = 0; i <= SAMPLES; i++) {
    const t = i / SAMPLES;
    const r = def.rig(Math.min(t, 0.9999));
    rigs.push(r);
    pts.push([r.pos[0], r.pos[2]]);
    const a = def.actors?.(t) ?? DEFAULT_ACTORS;
    for (const s of Object.values(a)) if (s && s.show !== false) pts.push([s.x, s.z]);
    const ref = a.A ?? { x: 0, z: 0 };
    maxD = Math.max(maxD, Math.hypot(r.pos[0] - ref.x, r.pos[2] - ref.z));
    maxY = Math.max(maxY, r.pos[1]);
  }
  let [minX, maxX, minZ, maxZ] = [Infinity, -Infinity, Infinity, -Infinity];
  for (const [x, z] of pts) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minZ = Math.min(minZ, z);
    maxZ = Math.max(maxZ, z);
  }
  const spanX = Math.max(3.2, maxX - minX);
  const spanZ = Math.max(3.2, maxZ - minZ);
  const topScale = Math.min((W - PAD * 2) / spanX, (H - PAD * 2) / spanZ);
  const cx = (minX + maxX) / 2;
  const cz = (minZ + maxZ) / 2;
  const top = (x: number, z: number): [number, number] => [W / 2 + (x - cx) * topScale, H / 2 + (z - cz) * topScale];

  const sideScale = Math.min((W - PAD * 2 - 10) / maxD, (H - PAD * 1.6) / maxY);
  const side = (d: number, y: number): [number, number] => [PAD + 8 + d * sideScale, H - 20 - y * sideScale];

  const cuts = def.cuts ?? [];
  const build = (project: (r: RigState, i: number) => [number, number]) => {
    const out: string[] = [];
    let cur = '';
    rigs.forEach((r, i) => {
      const t = i / SAMPLES;
      const broke = cuts.some((c) => t >= c && (i - 1) / SAMPLES < c);
      const [x, y] = project(r, i);
      if (broke && cur) {
        out.push(cur);
        cur = '';
      }
      cur += `${cur ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
    });
    if (cur) out.push(cur);
    return out;
  };
  const refAt = (i: number) => (def.actors?.(i / SAMPLES) ?? DEFAULT_ACTORS).A ?? { x: 0, z: 0 };
  return {
    top,
    side,
    topScale,
    sideScale,
    topPaths: build((r) => top(r.pos[0], r.pos[2])),
    sidePaths: build((r, i) => {
      const a = refAt(i);
      return side(Math.hypot(r.pos[0] - a.x, r.pos[2] - a.z), r.pos[1]);
    }),
  };
}

/** Camera seen from above: three tripod legs spread 120° around the body, viewfinder at the back, lens at the front (+x). */
function TopCameraGlyph({ ref }: { ref: Ref<SVGGElement> }) {
  return (
    <g ref={ref} className="plot-cam">
      <path className="plot-fov" d="" />
      <path className="plot-tripod" d="M-1 0 L-1 -15 M-1 0 L-14 7.5 M-1 0 L12 7.5" />
      <circle className="plot-foot" cx={-1} cy={-15} r={1.6} />
      <circle className="plot-foot" cx={-14} cy={7.5} r={1.6} />
      <circle className="plot-foot" cx={12} cy={7.5} r={1.6} />
      <rect x={-7} y={-4.5} width={11} height={9} rx={1.5} />
      <rect x={-10} y={-1.8} width={3.4} height={3.6} rx={0.8} />
      <path d="M4 -3 L10 -5 L10 5 L4 3 Z" />
    </g>
  );
}

/** Camera seen from the side: body, two film magazines on top, lens at the front (+x). The tripod is drawn separately and always stands upright. */
function SideCameraGlyph({ ref }: { ref: Ref<SVGGElement> }) {
  return (
    <g ref={ref} className="plot-cam">
      <path className="plot-fov" d="" />
      <circle className="plot-reel" cx={-4.2} cy={-8.4} r={3.6} />
      <circle className="plot-reel" cx={2.4} cy={-8.4} r={3.2} />
      <rect x={-8} y={-4} width={12} height={8} rx={1.2} />
      <path d="M4 -2.6 L10 -4.6 L10 4.6 L4 2.6 Z" />
    </g>
  );
}

interface Props {
  def: ShotDef;
  ref: Ref<DiagramHandle>;
}

export function RigDiagram({ def, ref }: Props) {
  const f = useMemo(() => fit(def), [def]);
  const topCam = useRef<SVGGElement>(null);
  const sideCam = useRef<SVGGElement>(null);
  const sideStand = useRef<SVGPathElement>(null);
  const actorEls = useRef<Partial<Record<'A' | 'B' | 'C', SVGGElement | null>>>({});
  const lampEls = useRef<Partial<Record<'key' | 'fill' | 'back', SVGGElement | null>>>({});
  const axisEl = useRef<SVGLineElement>(null);
  const readout = useRef<SVGTextElement>(null);
  const sideReadout = useRef<SVGTextElement>(null);

  useImperativeHandle(
    ref,
    () => ({
      update(rig, actors, light, aspect) {
        const a = actors.A ?? { x: 0, z: 0, ry: 0 };
        // Plan
        const [cx, cy] = f.top(rig.pos[0], rig.pos[2]);
        const heading = Math.atan2(rig.look[2] - rig.pos[2], rig.look[0] - rig.pos[0]) / D2R;
        const cam = topCam.current;
        if (cam) {
          cam.setAttribute('transform', `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${heading.toFixed(1)})`);
          const half = Math.atan(Math.tan((vfov(rig.lens) * D2R) / 2) * aspect);
          const reach = 64;
          const x = Math.cos(half) * reach;
          const y = Math.sin(half) * reach;
          cam.firstElementChild?.setAttribute('d', `M10 0 L${x.toFixed(1)} ${(-y).toFixed(1)} M10 0 L${x.toFixed(1)} ${y.toFixed(1)}`);
        }
        for (const id of ['A', 'B', 'C'] as const) {
          const el = actorEls.current[id];
          const s = actors[id];
          if (!el) continue;
          if (!s || s.show === false) {
            el.setAttribute('visibility', 'hidden');
            continue;
          }
          const [x, y] = f.top(s.x, s.z);
          el.setAttribute('visibility', 'visible');
          el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(90 - s.ry / D2R).toFixed(1)})`);
        }
        if (axisEl.current && actors.B) {
          const [x1, y1] = f.top(a.x, a.z);
          const [x2, y2] = f.top(actors.B.x, actors.B.z);
          const dx = x2 - x1;
          const dy = y2 - y1;
          axisEl.current.setAttribute('x1', String(x1 - dx * 4));
          axisEl.current.setAttribute('y1', String(y1 - dy * 4));
          axisEl.current.setAttribute('x2', String(x2 + dx * 4));
          axisEl.current.setAttribute('y2', String(y2 + dy * 4));
        }
        if (def.lightPlot) {
          const [sx, sy] = f.top(a.x, a.z);
          for (const id of ['key', 'fill', 'back'] as const) {
            const el = lampEls.current[id];
            if (!el) continue;
            const l = light[id];
            const r = 62 * Math.cos(Math.min(80, Math.abs(l.el)) * D2R) + 12;
            const ang = l.az * D2R;
            const x = sx + Math.sin(ang) * r;
            const y = sy + Math.cos(ang) * r;
            el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(Math.atan2(sy - y, sx - x) / D2R).toFixed(1)})`);
            el.setAttribute('opacity', l.i > 0.01 ? String(Math.min(1, 0.35 + l.i * 0.6)) : '0.12');
          }
        }
        const dist = Math.hypot(rig.pos[0] - a.x, rig.pos[2] - a.z);
        if (readout.current) readout.current.textContent = `${rig.lens.toFixed(0)}mm · ${tx('cách', 'at')} ${num(dist)} m`;

        // Side view
        const [px, py] = f.side(dist, rig.pos[1]);
        const pitch = Math.atan2(rig.look[1] - rig.pos[1], Math.hypot(rig.look[0] - rig.pos[0], rig.look[2] - rig.pos[2])) / D2R;
        const sc = sideCam.current;
        if (sc) {
          // flipped horizontally (the camera faces the character on the left) while keeping the magazines on top
          sc.setAttribute('transform', `translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(-1 1) rotate(${(-pitch).toFixed(1)})`);
          const half = (vfov(rig.lens) * D2R) / 2;
          const x = Math.cos(half) * 64;
          const y = Math.sin(half) * 64;
          sc.firstElementChild?.setAttribute('d', `M10 0 L${x.toFixed(1)} ${(-y).toFixed(1)} M10 0 L${x.toFixed(1)} ${y.toFixed(1)}`);
        }
        // tripod: a centre column and two spread legs touching the floor, showing the camera height
        const [, gy] = f.side(0, 0);
        if (sideStand.current) {
          const top = py + 5;
          const spread = Math.min(9, Math.max(4, (gy - top) * 0.35));
          sideStand.current.setAttribute(
            'd',
            gy - top > 2
              ? `M${px.toFixed(1)} ${top.toFixed(1)} L${px.toFixed(1)} ${gy.toFixed(1)} M${px.toFixed(1)} ${top.toFixed(1)} L${(px - spread).toFixed(1)} ${gy.toFixed(1)} M${px.toFixed(1)} ${top.toFixed(1)} L${(px + spread).toFixed(1)} ${gy.toFixed(1)}`
              : '',
          );
        }
        if (sideReadout.current) {
          const dir = pitch > 1.5 ? tx('ngước', 'up') : pitch < -1.5 ? tx('chúc', 'down') : tx('ngang', 'level');
          sideReadout.current.textContent = `${tx('cao', 'height')} ${num(rig.pos[1])} m · ${dir}${Math.abs(pitch) <= 1.5 ? '' : ` ${Math.abs(pitch).toFixed(0)}°`}`;
        }
      },
    }),
    [f, def],
  );

  const light = typeof def.light === 'function' ? def.light(0) : (def.light ?? LIGHT);
  const [s0x, s0y] = f.side(0, 0);
  const figH = BODY.top * f.sideScale;
  const headR = Math.max(1.6, 0.115 * f.sideScale);
  const meter = f.topScale;
  const [gx] = f.side(0, 0);

  return (
    <div className="plots">
      <figure className="plot">
        <figcaption>{def.lightPlot ? tx('Sơ đồ đèn', 'Lighting plot') : tx('Mặt bằng', 'Plan')}</figcaption>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tx('Sơ đồ nhìn từ trên xuống: vị trí máy quay so với nhân vật', 'Top-down diagram: camera position relative to the character')}>
          {def.axis && <line ref={axisEl} className="plot-axis" />}
          {f.topPaths.map((d) => (
            <path key={d} className="plot-path" d={d} />
          ))}
          {(['A', 'B', 'C'] as const).map((id) => (
            <g
              key={id}
              ref={(el) => {
                actorEls.current[id] = el;
              }}
              visibility="hidden"
            >
              {/* seen from above: shoulders (an ellipse across the facing direction) and the top of the head */}
              <ellipse rx={4.6} ry={9.5} fill={ACTOR_FILL[id]} opacity={0.5} />
              <circle r={5.2} fill={ACTOR_FILL[id]} />
              <path d="M5.2 0 L10.5 0" className="plot-nose" />
            </g>
          ))}
          {def.lightPlot &&
            (['key', 'fill', 'back'] as const).map((id) => (
              <g
                key={id}
                ref={(el) => {
                  lampEls.current[id] = el;
                }}
                className="plot-lamp"
              >
                <path d="M-7 -5 L3 -7 L3 7 L-7 5 Z" fill={light[id].color ?? '#E7C71F'} />
                <path d="M6 -6 L14 -9 M7 0 L16 0 M6 6 L14 9" />
                <text x={-12} y={3.5} transform="rotate(0)">
                  {id === 'key' ? 'K' : id === 'fill' ? 'F' : 'B'}
                </text>
              </g>
            ))}
          <TopCameraGlyph ref={topCam} />
          <g className="plot-scale" transform={`translate(${PAD - 12} ${H - 10})`}>
            <path d={`M0 0 L${Math.max(8, meter).toFixed(1)} 0 M0 -3 L0 3 M${Math.max(8, meter).toFixed(1)} -3 L${Math.max(8, meter).toFixed(1)} 3`} />
            <text x={Math.max(8, meter) + 5} y={3}>
              {meter >= 8 ? '1 m' : `${(8 / meter).toFixed(0)} m`}
            </text>
          </g>
          <text ref={readout} className="plot-read" x={W - 8} y={H - 7} textAnchor="end" />
        </svg>
      </figure>
      <figure className="plot">
        <figcaption>{tx('Mặt cắt', 'Side view')}</figcaption>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tx('Sơ đồ nhìn ngang: độ cao và góc chúc của máy quay', 'Side diagram: camera height and tilt')}>
          <path className="plot-ground" d={`M6 ${s0y} L${W - 6} ${s0y}`} />
          {f.sidePaths.map((d) => (
            <path key={d} className="plot-path" d={d} />
          ))}
          <g className="plot-figure">
            <path d={`M${gx} ${s0y} L${s0x} ${(s0y - figH + headR * 2).toFixed(1)}`} strokeWidth={Math.max(2.2, 0.26 * f.sideScale)} />
            <circle cx={s0x} cy={s0y - figH + headR} r={headR} />
          </g>
          <path ref={sideStand} className="plot-tripod" />
          <SideCameraGlyph ref={sideCam} />
          <text ref={sideReadout} className="plot-read" x={W - 8} y={H - 7} textAnchor="end" />
        </svg>
      </figure>
    </div>
  );
}
