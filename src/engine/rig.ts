/**
 * Pure maths for the virtual camera (no dependency on three.js):
 * shared by the 3D stage, the plan diagram and the recognition of shot size and camera angle.
 *
 * Axes: metres. Character A stands at the origin, facing +Z. Y is height.
 * Focal lengths are full-frame with a 16:9 gate (36 × 20.25 mm).
 */

export type V3 = readonly [number, number, number];

export interface RigState {
  pos: V3;
  look: V3;
  /** Focal length, mm. */
  lens: number;
  /** Roll around the lens axis, degrees. */
  roll?: number;
  /** Aperture (f-number). Empty = deep focus across the frame. */
  aperture?: number;
  /** Focus distance, m. Default: to the `look` point. */
  focus?: number;
  /** Horizontal motion blur 0–1 (whip pan). */
  blur?: number;
  /** Barrel distortion 0–1 (fisheye). */
  distort?: number;
}

export interface ActorState {
  x: number;
  z: number;
  /** Facing direction, radians. 0 = looking towards +Z. */
  ry: number;
  /** Step phase, radians. */
  walk?: number;
  /** Lift off the ground, m. */
  lift?: number;
  /** Lean backwards, radians. */
  lean?: number;
  show?: boolean;
}
export type ActorId = 'A' | 'B' | 'C';
export type Actors = Partial<Record<ActorId, ActorState>>;

export interface Lamp {
  az: number;
  el: number;
  /** Relative intensity, 1 = the standard key. */
  i: number;
  color?: string;
}
export type SkyId = 'stage' | 'day' | 'white' | 'dusk' | 'night' | 'black';
export interface LightState {
  key: Lamp & { soft?: number };
  fill: Lamp;
  back: Lamp;
  ambient: number;
  sky: SkyId;
  /** Desk lamp in the scene (practical). */
  lamp?: number;
  /** Shows the sun disc in the direction of the key. */
  sun?: boolean;
  exposure?: number;
}

export interface SetFlags {
  colonnade?: boolean;
  corridor?: boolean;
  arch?: boolean;
  posts?: boolean;
  table?: boolean;
  trunk?: boolean;
  mirror?: boolean;
  bokehLights?: boolean;
  debris?: boolean;
  /** B wears the same costume as A (motion-control duplication). */
  twin?: boolean;
}

export type OverlayId = 'thirds' | 'center' | 'vanishing' | 'phi' | 'diagonal' | 'headroom' | 'chart' | 'tiltshift' | 'flare' | 'anamorphic' | 'diopter' | 'softfocus' | 'dayfornight';

export interface Label {
  from: number;
  to: number;
  text: string;
  warn?: boolean;
}

export interface ShotDef {
  /** Seconds for t to run 0 → 1. */
  dur: number;
  /** hold: loops around; pingpong: there and back; restart: runs, pauses, cuts back to the start. */
  loop: 'hold' | 'pingpong' | 'restart';
  rig: (t: number) => RigState;
  actors?: (t: number) => Actors;
  light?: LightState | ((t: number) => LightState);
  sets?: SetFlags;
  overlay?: OverlayId;
  aspect?: number;
  /** The t values where there is a cut (the camera position jumps). */
  cuts?: number[];
  labels?: Label[];
  /** Draws the 180° line on the plan diagram. */
  axis?: boolean;
  /** A lighting plot instead of the camera diagram. */
  lightPlot?: boolean;
  /** What the viewer should watch for. */
  watch: string;
}

/* ---------- Body constants of the character (1.75 m tall) ---------- */

export const BODY = {
  top: 1.77,
  eyes: 1.655,
  chin: 1.52,
  shoulder: 1.44,
  chest: 1.3,
  waist: 1.06,
  hip: 0.92,
  thigh: 0.68,
  knee: 0.48,
} as const;

/* ---------- Optics ---------- */

export const SENSOR_H = 20.25;
const D2R = Math.PI / 180;

/** Vertical angle of view, degrees. */
export const vfov = (lens: number) => (2 * Math.atan(SENSOR_H / (2 * lens))) / D2R;
/** Distance at which the frame is `h` metres tall at the subject. */
export const distFor = (h: number, lens: number) => (h * lens) / SENSOR_H;
/** Focal length for a frame `h` metres tall at distance `dist`. */
export const lensFor = (h: number, dist: number) => (SENSOR_H * dist) / h;
/** Frame height at distance `dist`. */
export const frameHeightAt = (dist: number, lens: number) => (dist * SENSOR_H) / lens;

/* ---------- Vector ---------- */

export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mixV = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const ease = (t: number) => {
  const x = clamp(t);
  return x * x * (3 - 2 * x);
};
/** Normalises t over the segment [a, b] → [0, 1]. */
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));

/** A point on the sphere around `at`. az 0° = towards +Z (in front of A), positive towards +X. Positive el = higher. */
export function orbit(at: V3, dist: number, az = 0, el = 0): V3 {
  const a = az * D2R;
  const e = el * D2R;
  return [at[0] + dist * Math.sin(a) * Math.cos(e), Math.max(0.05, at[1] + dist * Math.sin(e)), at[2] + dist * Math.cos(a) * Math.cos(e)];
}

interface FrameOpts {
  /** Centre of the frame. */
  at: V3;
  /** Frame height at the subject, m. */
  h: number;
  lens: number;
  az?: number;
  el?: number;
  roll?: number;
}

/** Places the camera by frame size: the camera sits on a sphere around the centre of the frame. */
export function frame({ at, h, lens, az = 0, el = 0, roll = 0 }: FrameOpts): RigState {
  return { pos: orbit(at, distFor(h, lens), az, el), look: at, lens, roll };
}

/** Places the camera by frame size at a fixed camera height (the camera tilts up or down to the centre of the frame). */
export function fromHeight({ at, h, lens, az = 0, roll = 0, camY }: Omit<FrameOpts, 'el'> & { camY: number }): RigState {
  const d = distFor(h, lens);
  const dy = camY - at[1];
  const flat = Math.sqrt(Math.max(0.04, d * d - dy * dy));
  const a = az * D2R;
  return { pos: [at[0] + flat * Math.sin(a), camY, at[2] + flat * Math.cos(a)], look: at, lens, roll };
}

export function mixRig(a: RigState, b: RigState, t: number): RigState {
  return {
    pos: mixV(a.pos, b.pos, t),
    look: mixV(a.look, b.look, t),
    // interpolate the focal length in log space so the zoom feels even
    lens: Math.exp(lerp(Math.log(a.lens), Math.log(b.lens), t)),
    roll: lerp(a.roll ?? 0, b.roll ?? 0, t),
    aperture: a.aperture ?? b.aperture,
    focus: a.focus !== undefined && b.focus !== undefined ? lerp(a.focus, b.focus, t) : (a.focus ?? b.focus),
  };
}

/** Smooth noise in [-1, 1] for a handheld camera. */
export function wobble(t: number, seed = 0): number {
  return (Math.sin(t * 1.7 + seed * 12.9) + Math.sin(t * 2.9 + seed * 4.1) * 0.6 + Math.sin(t * 5.3 + seed * 7.7) * 0.3) / 1.9;
}

export function shake(r: RigState, time: number, amount = 1): RigState {
  const p = 0.025 * amount;
  const l = 0.05 * amount;
  return {
    ...r,
    pos: [r.pos[0] + wobble(time * 2.1, 1) * p, r.pos[1] + wobble(time * 2.6, 2) * p, r.pos[2] + wobble(time * 1.8, 3) * p],
    look: [r.look[0] + wobble(time * 1.9, 4) * l, r.look[1] + wobble(time * 2.3, 5) * l, r.look[2]],
    roll: (r.roll ?? 0) + wobble(time * 1.4, 6) * 0.9 * amount,
  };
}

/** A Catmull-Rom curve through camera keyframes (for long takes). */
export function spline(keys: RigState[], t: number): RigState {
  const n = keys.length - 1;
  const x = clamp(t) * n;
  const i = Math.min(n - 1, Math.floor(x));
  const f = x - i;
  const k = (j: number) => keys[clamp(j, 0, n)];
  const cr = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f * f * f);
  const v = (sel: (r: RigState) => V3): V3 => {
    const [a, b, c, d] = [sel(k(i - 1)), sel(k(i)), sel(k(i + 1)), sel(k(i + 2))];
    return [cr(a[0], b[0], c[0], d[0]), cr(a[1], b[1], c[1], d[1]), cr(a[2], b[2], c[2], d[2])];
  };
  return {
    pos: v((r) => r.pos),
    look: v((r) => r.look),
    lens: lerp(k(i).lens, k(i + 1).lens, ease(f)),
    roll: lerp(k(i).roll ?? 0, k(i + 1).roll ?? 0, ease(f)),
  };
}

/* ---------- Timeline of a shot ---------- */

const HOLD = 0.8;
export function period(def: ShotDef): number {
  if (def.loop === 'hold') return def.dur;
  if (def.loop === 'restart') return def.dur + HOLD;
  return def.dur * 2 + HOLD * 2;
}
/** Converts running time (seconds) to the shot's t ∈ [0, 1]. */
export function tAt(def: ShotDef, clock: number): number {
  const p = period(def);
  const c = ((clock % p) + p) % p;
  if (def.loop === 'hold') return c / def.dur;
  if (def.loop === 'restart') return Math.min(1, c / def.dur);
  if (c < def.dur) return c / def.dur;
  if (c < def.dur + HOLD) return 1;
  if (c < def.dur * 2 + HOLD) return 1 - (c - def.dur - HOLD) / def.dur;
  return 0;
}

/* ---------- Recognition ---------- */

export interface Reading {
  /** Distance camera → subject, m. */
  dist: number;
  /** Frame height at the subject, m. */
  frameH: number;
  /** Tilt up (+) / down (−), degrees. */
  pitch: number;
  camY: number;
  roll: number;
  /** id of the shot-size technique. */
  size: string;
  /** id of the camera-angle technique. */
  angle: string;
  /** id of the lens technique. */
  lensClass: string;
  dutch: boolean;
}

export function read(r: RigState, subject: V3 = [0, BODY.chest, 0]): Reading {
  const d = sub(r.pos, subject);
  const dist = len(d);
  const frameH = frameHeightAt(dist, r.lens);
  const aim = sub(r.look, r.pos);
  const pitch = Math.atan2(aim[1], Math.hypot(aim[0], aim[2])) / D2R;
  const camY = r.pos[1];
  const roll = r.roll ?? 0;

  let size = 'extreme-close-up';
  if (frameH > 11) size = 'extreme-wide-shot';
  else if (frameH > 3.6) size = 'wide-shot';
  else if (frameH > 1.75) size = 'full-shot';
  else if (frameH > 1.3) size = 'medium-wide-shot';
  else if (frameH > 1.02) size = 'cowboy-shot';
  else if (frameH > 0.7) size = 'medium-shot';
  else if (frameH > 0.47) size = 'medium-close-up';
  else if (frameH > 0.28) size = 'close-up';
  else if (frameH > 0.14) size = 'choker-shot';

  let angle = 'eye-level';
  if (camY > 12) angle = 'aerial-shot';
  else if (pitch < -68) angle = 'overhead-shot';
  else if (pitch < -14) angle = 'high-angle';
  else if (pitch > 55 && camY < 0.5) angle = 'worms-eye-view';
  else if (pitch > 14) angle = 'low-angle';
  else if (camY < 0.25) angle = 'ground-level';
  else if (camY < 0.72) angle = 'knee-level';
  else if (camY < 1.18) angle = 'hip-level';
  else if (camY < 1.52) angle = 'shoulder-level';

  let lensClass = 'normal-lens';
  if (r.lens < 14) lensClass = 'fisheye-lens';
  else if (r.lens < 35) lensClass = 'wide-angle-lens';
  else if (r.lens > 70) lensClass = 'telephoto-lens';

  return { dist, frameH, pitch, camY, roll, size, angle, lensClass, dutch: Math.abs(roll) > 7 };
}
