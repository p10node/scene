import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { PageHead, Patch, usePageMeta } from '../components/ui';
import { useFitSticky } from '../components/useFitSticky';
import { href, techniqueById } from '../content';
import { categoryOf } from '../content/taxonomy';
import { Viewfinder } from '../demos/Viewfinder';
import { type Actors, BODY, distFor, frameHeightAt, read, type ShotDef, vfov } from '../engine/rig';
import { getLocale, num, tx } from '../i18n';
import { sectionMeta } from '../seo/meta';

interface Params {
  lens: number;
  dist: number;
  camY: number;
  az: number;
  roll: number;
  lookY: number;
  two: boolean;
  lock: boolean;
}

const START: Params = { lens: 50, dist: 2.3, camY: 1.55, az: 14, roll: 0, lookY: BODY.chest, two: false, lock: false };

const presets = (): { label: string; p: Partial<Params> }[] => [
  { label: tx('Cận cảnh 85mm', 'Close-up 85mm'), p: { lens: 85, dist: distFor(0.4, 85), camY: 1.62, lookY: 1.6, roll: 0, az: 12 } },
  { label: tx('Trung cảnh 50mm', 'Medium 50mm'), p: { lens: 50, dist: distFor(0.85, 50), camY: 1.5, lookY: 1.35, roll: 0, az: 14 } },
  { label: tx('Toàn thân 35mm', 'Full shot 35mm'), p: { lens: 35, dist: distFor(2.2, 35), camY: 1.5, lookY: 0.95, roll: 0, az: 10 } },
  { label: tx('Toàn cảnh 24mm', 'Wide 24mm'), p: { lens: 24, dist: distFor(6, 24), camY: 1.7, lookY: 1.2, roll: 0, az: 20 } },
  { label: tx('Góc thấp', 'Low angle'), p: { lens: 28, dist: 2.2, camY: 0.45, lookY: 1.5, roll: 0, az: 18 } },
  { label: tx('Góc cao', 'High angle'), p: { lens: 35, dist: 3.4, camY: 3.6, lookY: 1.2, roll: 0, az: 10 } },
  { label: tx('Thẳng từ trên', 'Straight overhead'), p: { lens: 24, dist: 4.6, camY: 5.6, lookY: 0.9, roll: 0, az: 0 } },
  { label: tx('Mắt sâu bọ', "Worm's eye"), p: { lens: 16, dist: 1.3, camY: 0.08, lookY: 1.65, roll: 0, az: 8 } },
  { label: tx('Nghiêng Dutch', 'Dutch tilt'), p: { lens: 32, dist: 2.2, camY: 1.4, lookY: 1.4, roll: 18, az: 16 } },
  { label: tx('Tele nén nền', 'Long lens, compressed'), p: { lens: 200, dist: distFor(0.9, 200), camY: 1.55, lookY: 1.4, roll: 0, az: 14 } },
];

const vi = (n: number, d = 1) => num(n, d);

/** Logarithmic slider for focal length and distance. */
function LogRange({ label, value, min, max, unit, onChange, digits = 0 }: { label: string; value: number; min: number; max: number; unit: string; onChange: (v: number) => void; digits?: number }) {
  const lo = Math.log(min);
  const hi = Math.log(max);
  return (
    <label className="lab-ctl">
      <span>
        {label}{' '}
        <b className="num">
          {vi(value, digits)} {unit}
        </b>
      </span>
      <input type="range" min={0} max={1000} value={Math.round(((Math.log(value) - lo) / (hi - lo)) * 1000)} onChange={(e) => onChange(Math.exp(lo + (Number(e.target.value) / 1000) * (hi - lo)))} />
    </label>
  );
}

function Range({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  digits = 0,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
  digits?: number;
}) {
  return (
    <label className="lab-ctl">
      <span>
        {label}{' '}
        <b className="num">
          {vi(value, digits)} {unit}
        </b>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

function Result({ id, kind }: { id: string; kind: string }) {
  const t = techniqueById.get(id);
  const c = categoryOf(id);
  return (
    <Link to={href.technique(id)} className="lab-res framed">
      <span className="cap">
        <Patch color={c?.patch} /> {kind}
      </span>
      <b>{t?.name ?? id.replace(/-/g, ' ')}</b>
      {t && (
        <span className="it" lang="vi">
          {t.nameVi}
        </span>
      )}
      {t && <small>{t.tagline}</small>}
    </Link>
  );
}

export function Lab() {
  usePageMeta(sectionMeta(getLocale(), 'lab'));
  const [p, setP] = useState<Params>(START);
  const view = useRef<HTMLDivElement>(null);
  useFitSticky(view);
  const set = (q: Partial<Params>) => setP((o) => ({ ...o, ...q }));

  const rig = useMemo(() => {
    const dy = p.camY - p.lookY;
    const flat = Math.sqrt(Math.max(0.04, p.dist * p.dist - dy * dy));
    const a = (p.az * Math.PI) / 180;
    return { pos: [flat * Math.sin(a), p.camY, flat * Math.cos(a)] as const, look: [0, p.lookY, 0] as const, lens: p.lens, roll: p.roll };
  }, [p]);
  const r = read(rig, [0, p.lookY, 0]);

  const shot: ShotDef = useMemo(() => {
    const actors: Actors = p.two ? { A: { x: 0, z: 0, ry: 0 }, B: { x: 0, z: 2.2, ry: Math.PI } } : { A: { x: 0, z: 0, ry: 0 } };
    return {
      dur: 8,
      loop: 'hold',
      rig: () => rig,
      actors: () => actors,
      watch: tx(
        `Máy cách điểm nhìn ${vi(r.dist)} m, ống ${vi(p.lens, 0)} mm: khung cao ${vi(r.frameH, 2)} m tại nhân vật, góc nhìn dọc ${vi(vfov(p.lens), 0)}°. Đổi tiêu cự hoặc khoảng cách để xem cỡ cảnh thay đổi; bật “Khoá cỡ cảnh” để thấy cùng một cỡ cảnh với ống rộng và ống tele khác nhau thế nào.`,
        `Camera ${vi(r.dist)} m from the target, ${vi(p.lens, 0)} mm lens: the frame is ${vi(r.frameH, 2)} m tall at the character, ${vi(vfov(p.lens), 0)}° vertical field of view. Change the focal length or distance to watch the shot size change; turn on “Lock shot size” to see how the same framing looks on a wide lens and on a long one.`,
      ),
    };
  }, [rig, p.two, p.lens, r.dist, r.frameH]);

  const setLens = (lens: number) => {
    if (!p.lock) return set({ lens });
    const h = frameHeightAt(p.dist, p.lens);
    set({ lens, dist: Math.max(0.3, Math.min(80, distFor(h, lens))) });
  };

  return (
    <>
      <PageHead
        crumbs={<span>{tx('Phòng lab', 'Lab')}</span>}
        title={tx('Tự đặt máy', 'Place the camera')}
        vi
        lead={tx(
          'Kéo các thanh để đặt máy quanh nhân vật. Scene đọc vị trí máy theo thời gian thực và gọi tên cỡ cảnh, góc máy, loại ống kính bạn vừa tạo ra, kèm đường dẫn tới bài viết.',
          'Drag the sliders to place the camera around the character. Scene reads the camera position live and names the shot size, angle and lens type you just made, with a link to each article.',
        )}
      />
      <div className="wrap lab">
        <div className="lab-view" ref={view}>
          <Viewfinder shot={shot} slate="LAB" />
        </div>
        <div className="lab-panel">
          <section>
            <h2 className="cap">{tx('Bạn đang quay', "You're shooting")}</h2>
            <div className="lab-results">
              <Result id={r.size} kind={tx('Cỡ cảnh', 'Shot size')} />
              <Result id={r.dutch ? 'dutch-angle' : r.angle} kind={tx('Góc máy', 'Camera angle')} />
              <Result id={r.lensClass} kind={tx('Ống kính', 'Lens')} />
            </div>
            {r.dutch && r.angle !== 'eye-level' && (
              <p className="muted" style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                {tx('Kết hợp với ', 'Combined with ')}
                <Link to={href.technique(r.angle)} className="link">
                  {techniqueById.get(r.angle)?.name ?? r.angle}
                </Link>
                .
              </p>
            )}
          </section>

          <section>
            <h2 className="cap">{tx('Ống kính', 'Lens')}</h2>
            <LogRange label={tx('Tiêu cự', 'Focal length')} value={p.lens} min={8} max={300} unit="mm" onChange={setLens} />
            <label className="lab-check">
              <input type="checkbox" checked={p.lock} onChange={(e) => set({ lock: e.target.checked })} />
              <span>
                {tx('Khoá cỡ cảnh khi đổi tiêu cự (máy tự tiến lùi, như ', 'Lock shot size when changing focal length (the camera moves in or out, as in a ')}
                <Link to={href.technique('dolly-zoom')} className="link">
                  dolly zoom
                </Link>
                )
              </span>
            </label>
          </section>

          <section>
            <h2 className="cap">{tx('Vị trí máy', 'Camera position')}</h2>
            <LogRange label={tx('Khoảng cách tới điểm nhìn', 'Distance to target')} value={p.dist} min={0.3} max={80} unit="m" digits={1} onChange={(dist) => set({ dist })} />
            <LogRange label={tx('Độ cao máy', 'Camera height')} value={p.camY} min={0.05} max={40} unit="m" digits={2} onChange={(camY) => set({ camY })} />
            <Range label={tx('Hướng quanh nhân vật', 'Bearing around the character')} value={p.az} min={-180} max={180} step={1} unit="°" onChange={(az) => set({ az })} />
          </section>

          <section>
            <h2 className="cap">{tx('Hướng ống kính', 'Lens direction')}</h2>
            <Range label={tx('Nhìn vào độ cao', 'Aim at height')} value={p.lookY} min={0} max={2} step={0.01} unit="m" digits={2} onChange={(lookY) => set({ lookY })} />
            <Range label={tx('Nghiêng trục (roll)', 'Roll')} value={p.roll} min={-45} max={45} step={1} unit="°" onChange={(roll) => set({ roll })} />
            <label className="lab-check">
              <input type="checkbox" checked={p.two} onChange={(e) => set({ two: e.target.checked })} />
              <span>{tx('Thêm bạn diễn đứng đối diện', 'Add a scene partner facing them')}</span>
            </label>
          </section>

          <section>
            <h2 className="cap">{tx('Đặt nhanh', 'Presets')}</h2>
            <div className="chips">
              {presets().map((x) => (
                <button key={x.label} type="button" className="chip" onClick={() => set({ ...x.p, lock: false })}>
                  {x.label}
                </button>
              ))}
              <button type="button" className="chip" onClick={() => setP(START)}>
                {tx('Đặt lại', 'Reset')}
              </button>
            </div>
          </section>

          <dl className="lab-read">
            <div>
              <dt className="cap">{tx('Khung tại nhân vật', 'Frame at subject')}</dt>
              <dd className="num">{vi(r.frameH, 2)} m</dd>
            </div>
            <div>
              <dt className="cap">{tx('Góc ngước/chúc', 'Tilt up/down')}</dt>
              <dd className="num">
                {r.pitch >= 0 ? '+' : '−'}
                {vi(Math.abs(r.pitch), 0)}°
              </dd>
            </div>
            <div>
              <dt className="cap">{tx('Góc nhìn dọc', 'Vertical FOV')}</dt>
              <dd className="num">{vi(vfov(p.lens), 0)}°</dd>
            </div>
            <div>
              <dt className="cap">{tx('Khoảng cách thật', 'Actual distance')}</dt>
              <dd className="num">{vi(r.dist, 2)} m</dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  );
}
