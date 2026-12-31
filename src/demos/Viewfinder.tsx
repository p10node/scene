import { type ReactNode, useCallback, useEffect, useId, useRef, useState } from 'react';
import { type Actors, type OverlayId, period, type RigState, type ShotDef, tAt } from '../engine/rig';
import { LIGHT } from '../engine/shots';
import type { Stage } from '../engine/stage';
import { num, tx } from '../i18n';
import { dx } from './i18n';
import { type DiagramHandle, RigDiagram } from './RigDiagram';
import { useAutoplay } from './useAutoplay';

const ASPECTS = [
  { v: 1.37, label: '1.37' },
  { v: 1.85, label: '1.85' },
  { v: 2.39, label: '2.39' },
];
const SOLO: Actors = { A: { x: 0, z: 0, ry: 0 } };
const PHI = 1.618034;

function spiral(): string {
  let [x, y, w, h] = [0, 0, 1, 1];
  let d = 'M0 0';
  for (let i = 0; i < 9; i++) {
    const k = i % 4;
    if (k === 0) {
      const s = w / PHI;
      d += `A${s} ${h} 0 0 0 ${x + s} ${1 - y}`;
      x += s;
      w -= s;
    } else if (k === 1) {
      const s = h / PHI;
      d += `A${w} ${s} 0 0 0 ${x + w} ${1 - (y + s)}`;
      y += s;
      h -= s;
    } else if (k === 2) {
      const s = w / PHI;
      d += `A${s} ${h} 0 0 0 ${x + w - s} ${1 - (y + h)}`;
      w -= s;
    } else {
      const s = h / PHI;
      d += `A${w} ${s} 0 0 0 ${x} ${1 - (y + h - s)}`;
      h -= s;
    }
  }
  return d;
}
const SPIRAL = spiral();

function Overlay({ id, aspect }: { id: OverlayId; aspect: number }) {
  const svg = (children: ReactNode) => (
    <svg className={`ov ov-${id}`} viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
      {children}
    </svg>
  );
  switch (id) {
    case 'thirds':
      return svg(
        <>
          <path d="M.3333 0V1M.6667 0V1M0 .3333H1M0 .6667H1" />
          <path className="ov-hot" d="M.6567 .3333H.6767M.6667 .3153V.3513" />
        </>,
      );
    case 'center':
      return svg(<path d="M.5 0V1M0 .5H1" strokeDasharray=".012 .012" />);
    case 'vanishing':
      return svg(<path d="M.5 .5L0 0M.5 .5L1 0M.5 .5L0 1M.5 .5L1 1M.5 .5L0 .5M.5 .5L1 .5M.5 .5L.5 0M.5 .5L.5 1" />);
    case 'phi':
      return svg(
        <>
          <path d="M.382 0V1M.618 0V1M0 .382H1M0 .618H1" opacity=".5" />
          <path className="ov-hot" d={SPIRAL} />
        </>,
      );
    case 'diagonal':
      return svg(<path d="M0 0L1 1M0 1L1 0" />);
    case 'headroom':
      return (
        <div className="ov ov-headroom" aria-hidden="true">
          <span className="ov-tag ov-tag-head">Headroom</span>
          <span className="ov-tag ov-tag-lead">Lead room →</span>
        </div>
      );
    case 'chart':
      return (
        <div className="ov ov-chart" aria-hidden="true">
          {[1.37, 1.85, 2.39].map((r) => (
            <span key={r} style={{ width: `${Math.min(1, r / aspect) * 100}%`, height: `${Math.min(1, aspect / r) * 100}%` }}>
              <b>{r.toFixed(2)}</b>
            </span>
          ))}
        </div>
      );
    case 'flare':
      return (
        <div className="ov ov-flare" aria-hidden="true">
          <i className="fl-core" />
          <i className="fl-g fl-g1" />
          <i className="fl-g fl-g2" />
          <i className="fl-g fl-g3" />
          <i className="fl-g fl-g4" />
        </div>
      );
    default:
      return <div className={`ov ov-${id}`} aria-hidden="true" />;
  }
}

interface Props {
  shot: ShotDef;
  /** Label in the top-left corner of the viewfinder. */
  slate?: string;
  /** Hides the controls and the diagrams (used on the home page). */
  bare?: boolean;
  /** Content laid over the viewfinder. */
  children?: ReactNode;
  /** Called each time the shot completes a loop. */
  onCycle?: () => void;
  aspect?: number;
}

export function Viewfinder({ shot, slate, bare, children, onCycle, aspect: forcedAspect }: Props) {
  const filterId = useId().replace(/:/g, '');
  const screenRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<Stage | null>(null);
  const diagramRef = useRef<DiagramHandle>(null);
  const blurRef = useRef<SVGFEGaussianBlurElement>(null);
  const scrubRef = useRef<HTMLInputElement>(null);
  const hud = useRef<{ lens?: HTMLElement | null; pos?: HTMLElement | null; label?: HTMLElement | null }>({});
  const clock = useRef(0);
  const live = useRef({ playing: true, visible: true, shot, aspect: 1.85, onCycle, scrubbing: false });

  const [playing, setPlaying] = useAutoplay();
  const shotAspect = shot.aspect;
  const [aspect, setAspect] = useState(forcedAspect ?? shotAspect ?? 1.85);
  const [grid, setGrid] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');

  live.current.playing = playing;
  live.current.shot = shot;
  live.current.aspect = aspect;
  live.current.onCycle = onCycle;

  const draw = useCallback(() => {
    const { shot: def, aspect: ar } = live.current;
    const t = tAt(def, clock.current);
    const rig: RigState = def.rig(Math.min(t, 0.99999));
    const actors = def.actors?.(t) ?? SOLO;
    const light = typeof def.light === 'function' ? def.light(t) : (def.light ?? LIGHT);
    const screen = screenRef.current;
    const stage = stageRef.current;
    if (stage && screen) {
      const anchors = stage.render(rig, actors, light, clock.current);
      screen.style.setProperty('--sun-x', `${(anchors.sun.x * 100).toFixed(2)}%`);
      screen.style.setProperty('--sun-y', `${(anchors.sun.y * 100).toFixed(2)}%`);
      screen.style.setProperty('--lamp-x', `${(anchors.lamp.x * 100).toFixed(2)}%`);
      screen.style.setProperty('--lamp-y', `${(anchors.lamp.y * 100).toFixed(2)}%`);
      screen.dataset.sun = anchors.sun.on ? 'on' : 'off';
    }
    const blur = rig.blur ?? 0;
    if (canvasRef.current) canvasRef.current.style.filter = blur > 0.03 ? `url(#${filterId})` : '';
    blurRef.current?.setAttribute('stdDeviation', `${(blur * 34).toFixed(1)} 0`);

    const h = hud.current;
    if (h.lens) h.lens.textContent = `${rig.lens.toFixed(0)}mm${rig.aperture ? ` · f/${rig.aperture}` : ''}`;
    if (h.pos) {
      const pitch = (Math.atan2(rig.look[1] - rig.pos[1], Math.hypot(rig.look[0] - rig.pos[0], rig.look[2] - rig.pos[2])) * 180) / Math.PI;
      const roll = rig.roll ?? 0;
      h.pos.textContent = `${tx('CAO', 'HEIGHT')} ${num(rig.pos[1], 2)} m · ${pitch >= 0 ? tx('NGƯỚC', 'UP') : tx('CHÚC', 'DOWN')} ${Math.abs(pitch).toFixed(0)}°${Math.abs(roll) > 0.5 ? ` · ${tx('NGHIÊNG', 'ROLL')} ${Math.abs(((roll + 180) % 360) - 180).toFixed(0)}°` : ''}`;
    }
    const idx = def.labels?.findIndex((l) => t >= l.from && t < l.to) ?? -1;
    const label = idx >= 0 ? def.labels?.[idx] : undefined;
    if (h.label) {
      h.label.textContent = label ? dx(label.text) : '';
      h.label.dataset.warn = label?.warn ? 'true' : 'false';
    }
    if (screen) screen.dataset.phase = String(Math.max(0, idx));
    diagramRef.current?.update(rig, actors, light, ar);
    const p = period(def);
    if (scrubRef.current && !live.current.scrubbing) scrubRef.current.value = String(Math.round(((((clock.current % p) + p) % p) / p) * 1000));
  }, [filterId]);

  // Set up the 3D stage (three.js is loaded on demand)
  useEffect(() => {
    let dead = false;
    let stage: Stage | null = null;
    import('../engine/stage')
      .then(({ Stage }) => {
        if (dead || !canvasRef.current) return;
        stage = new Stage(canvasRef.current);
        stageRef.current = stage;
        const el = screenRef.current;
        if (el) stage.setSize(el.clientWidth, el.clientHeight, window.devicePixelRatio);
        stage.setSets(live.current.shot.sets);
        setStatus('ready');
        draw();
      })
      .catch(() => !dead && setStatus('failed'));
    return () => {
      dead = true;
      stage?.dispose();
      stageRef.current = null;
    };
  }, [draw]);

  // Change the shot
  useEffect(() => {
    clock.current = 0;
    stageRef.current?.setSets(shot.sets);
    draw();
  }, [shot, draw]);

  // Reset the aspect ratio only when the shot asks for a different one (keeps the viewer's choice)
  useEffect(() => {
    setAspect(forcedAspect ?? shotAspect ?? 1.85);
  }, [shotAspect, forcedAspect]);

  // Size + run only while on screen
  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      stageRef.current?.setSize(el.clientWidth, el.clientHeight, window.devicePixelRatio);
      draw();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      live.current.visible = e.isIntersecting;
    });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [draw]);

  // Frame loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const s = live.current;
      if (!s.visible || document.hidden) return;
      if (s.playing && !s.scrubbing) {
        const p = period(s.shot);
        const before = Math.floor(clock.current / p);
        clock.current += dt;
        if (Math.floor(clock.current / p) > before) s.onCycle?.();
        draw();
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [draw]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: redraw when the aspect ratio changes or the grid is toggled
  useEffect(() => {
    draw();
  }, [aspect, grid, draw]);

  const overlay = shot.overlay;

  return (
    <figure className={`vf${bare ? ' vf-bare' : ''}`}>
      <div ref={screenRef} className="vf-screen" style={{ aspectRatio: String(aspect) }} data-status={status}>
        <canvas ref={canvasRef} aria-label={`${tx('Mô phỏng 3D', '3D simulation')}: ${dx(shot.watch)}`} role="img" />
        {overlay && <Overlay id={overlay} aspect={aspect} />}
        {grid && overlay !== 'thirds' && <Overlay id="thirds" aspect={aspect} />}
        <div className="vf-hud" aria-hidden="true">
          <span className="vf-corner vf-tl" />
          <span className="vf-corner vf-tr" />
          <span className="vf-corner vf-bl" />
          <span className="vf-corner vf-br" />
          <span className="vf-slate">
            <i data-on={playing} />
            {slate}
          </span>
          <span
            className="vf-lens"
            ref={(el) => {
              hud.current.lens = el;
            }}
          />
          <span
            className="vf-label"
            ref={(el) => {
              hud.current.label = el;
            }}
          />
          <span
            className="vf-pos"
            ref={(el) => {
              hud.current.pos = el;
            }}
          />
        </div>
        {status === 'failed' && (
          <p className="vf-fail">
            {tx(
              'Trình duyệt này không bật WebGL nên khung ngắm 3D không chạy được. Sơ đồ bên dưới vẫn cho thấy vị trí máy.',
              'WebGL is off in this browser, so the 3D viewfinder cannot run. The diagrams below still show where the camera is.',
            )}
          </p>
        )}
        {children}
        <svg width="0" height="0" aria-hidden="true" className="vf-defs">
          <filter id={filterId} x="-10%" width="120%">
            <feGaussianBlur ref={blurRef} stdDeviation="0 0" />
          </filter>
        </svg>
      </div>
      {!bare && (
        <>
          <div className="vf-bar">
            <button type="button" className="vf-play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? tx('Tạm dừng', 'Pause') : tx('Chạy', 'Play')}>
              {playing ? (
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 3h3v10H4zM9 3h3v10H9z" />
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 2.5v11l9-5.5z" />
                </svg>
              )}
            </button>
            <input
              ref={scrubRef}
              className="vf-scrub"
              type="range"
              min={0}
              max={1000}
              defaultValue={0}
              aria-label={tx('Tua cú máy', 'Scrub through the shot')}
              onPointerDown={() => {
                live.current.scrubbing = true;
              }}
              onPointerUp={() => {
                live.current.scrubbing = false;
              }}
              // a finger that lands here and then scrolls the page: the browser takes the gesture over and no pointerup comes
              onPointerCancel={() => {
                live.current.scrubbing = false;
              }}
              onInput={(e) => {
                clock.current = (Number(e.currentTarget.value) / 1000) * period(shot) * 0.9999;
                draw();
              }}
            />
            <fieldset className="vf-seg">
              <legend className="sr-only">{tx('Tỉ lệ khung', 'Aspect ratio')}</legend>
              {ASPECTS.map((a) => (
                <button key={a.v} type="button" aria-pressed={Math.abs(aspect - a.v) < 0.01} onClick={() => setAspect(a.v)}>
                  {a.label}
                </button>
              ))}
            </fieldset>
            <button type="button" className="vf-toggle" aria-pressed={grid} onClick={() => setGrid((g) => !g)}>
              {tx('Lưới ⅓', 'Thirds')}
            </button>
          </div>
          <figcaption className="vf-watch">
            <b>{tx('Để ý', 'Watch')}</b> {dx(shot.watch)}
          </figcaption>
          <RigDiagram def={shot} ref={diagramRef} />
        </>
      )}
    </figure>
  );
}
