import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { num, tx } from '../i18n';
import { dx } from './i18n';
import type { TimePanel, TimeScene, TimeSpec } from './timeSpecs';

type C = CanvasRenderingContext2D;
interface Scene {
  bg(c: C, w: number, s: number): void;
  fg(c: C, w: number, s: number): void;
  clock?(s: number): string;
}

const H = 90;
const STRIP = 11;
const GRAPH = 26;
const GAP = 3;
const ORANGE = '#D67E2C';
const BLUE = '#505BA6';
const SKIN = '#C29682';

const mod = (a: number, n: number) => ((a % n) + n) % n;
const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function rect(c: C, x: number, y: number, w: number, h: number, fill: string | CanvasGradient) {
  c.fillStyle = fill;
  c.fillRect(x, y, w, h);
}

function vgrad(c: C, y0: number, y1: number, stops: string[]) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  stops.forEach((s, i) => {
    g.addColorStop(i / (stops.length - 1), s);
  });
  return g;
}

/** Stick figure: foot x, ground y, height h, step phase, arm and leg swing. */
function stick(c: C, x: number, y: number, h: number, phase: number, swing: number, shirt: string, dir = 1) {
  const hip = y - h * 0.48;
  const neck = y - h * 0.84;
  const lean = swing > 0.7 ? dir * h * 0.08 : 0;
  c.lineCap = 'round';
  c.strokeStyle = '#3d3d3f';
  c.lineWidth = h * 0.085;
  for (const k of [0, Math.PI]) {
    const a = Math.sin(phase + k) * swing;
    const kx = x + Math.sin(a) * h * 0.25;
    const ky = hip + Math.cos(a) * h * 0.25;
    const b = a - Math.max(0, Math.sin(phase + k + 1.2)) * swing * 1.1 * dir;
    c.beginPath();
    c.moveTo(x, hip);
    c.lineTo(kx, ky);
    c.lineTo(kx + Math.sin(b) * h * 0.25, ky + Math.cos(b) * h * 0.25);
    c.stroke();
  }
  c.strokeStyle = shirt;
  c.lineWidth = h * 0.15;
  c.beginPath();
  c.moveTo(x, hip);
  c.lineTo(x + lean, neck);
  c.stroke();
  c.strokeStyle = SKIN;
  c.lineWidth = h * 0.07;
  for (const k of [Math.PI, 0]) {
    const a = Math.sin(phase + k) * swing * 0.9;
    const ex = x + lean + Math.sin(a) * h * 0.2;
    const ey = neck + h * 0.03 + Math.cos(a) * h * 0.2;
    c.beginPath();
    c.moveTo(x + lean, neck + h * 0.03);
    c.lineTo(ex, ey);
    c.lineTo(ex + Math.sin(a + 0.9 * dir) * h * 0.18, ey + Math.cos(a + 0.9 * dir) * h * 0.18);
    c.stroke();
  }
  c.fillStyle = SKIN;
  c.beginPath();
  c.arc(x + lean * 1.3, neck - h * 0.09, h * 0.085, 0, Math.PI * 2);
  c.fill();
}

const SKY_KEYS: [number, [number, number, number], [number, number, number]][] = [
  [0, [10, 14, 30], [22, 28, 52]],
  [5.5, [20, 24, 48], [60, 52, 80]],
  [7, [120, 150, 190], [240, 176, 120]],
  [10, [96, 146, 204], [176, 204, 228]],
  [16, [96, 146, 204], [186, 208, 226]],
  [18.5, [64, 80, 140], [236, 128, 80]],
  [20, [22, 26, 58], [70, 50, 80]],
  [24, [10, 14, 30], [22, 28, 52]],
];

function skyAt(h: number) {
  const x = mod(h, 24);
  for (let i = 1; i < SKY_KEYS.length; i++) {
    const [h1, a1, b1] = SKY_KEYS[i];
    const [h0, a0, b0] = SKY_KEYS[i - 1];
    if (x <= h1) {
      const k = (x - h0) / (h1 - h0);
      const mix = (p: number[], q: number[]) => `rgb(${p.map((v, j) => Math.round(v + (q[j] - v) * k)).join(' ')})`;
      return [mix(a0, a1), mix(b0, b1)] as const;
    }
  }
  return ['#0a0e1e', '#161c34'] as const;
}

const darkness = (h: number) => {
  const x = mod(h, 24);
  if (x < 6) return 1;
  if (x < 7.5) return 1 - (x - 6) / 1.5;
  if (x < 18) return 0;
  if (x < 20) return (x - 18) / 2;
  return 1;
};

const SHARDS = Array.from({ length: 16 }, (_, i) => ({
  dx: (rand(i) - 0.35) * 2,
  dy: -0.4 - rand(i + 40) * 1.4,
  rot: (rand(i + 80) - 0.5) * 14,
  ox: (rand(i + 120) - 0.5) * 9,
  oy: rand(i + 160) * 16,
  size: 2 + rand(i + 200) * 2.6,
}));

const SCENES: Record<TimeScene, Scene> = {
  runner: {
    bg(c, w) {
      rect(c, 0, 0, w, H, vgrad(c, 0, 66, ['#9fbcd8', '#dfe7ee']));
      rect(c, 0, 66, w, H - 66, '#8f9a84');
      rect(c, 0, 66, w, 1.2, '#6f7a66');
      for (let x = 6; x < w; x += 22) {
        rect(c, x, 50, 1.6, 16, '#6c6a62');
        rect(c, x - 3, 50, 7.6, 1.4, '#6c6a62');
      }
    },
    fg(c, w, s) {
      const x = mod(s * 46, w + 30) - 15;
      stick(c, x, 78, 30, s * 14, 1.05, ORANGE);
    },
  },
  splash: {
    bg(c, w) {
      rect(c, 0, 0, w, H, vgrad(c, 0, 60, ['#0c1720', '#1d3342']));
      rect(c, 0, 60, w, H - 60, vgrad(c, 60, H, ['#2f6680', '#163648']));
      rect(c, 0, 60, w, 0.8, '#7fb4cc');
    },
    fg(c, w, s) {
      const cx = w / 2;
      const u = mod(s, 1.2);
      c.fillStyle = '#d9eef7';
      if (u < 0.45) {
        const y = 4 + 56 * (u / 0.45) ** 2;
        c.beginPath();
        c.ellipse(cx, y, 1.8, 2.6, 0, 0, Math.PI * 2);
        c.fill();
        return;
      }
      const k = (u - 0.45) / 0.75;
      c.strokeStyle = `rgb(217 238 247 / ${0.8 * (1 - k)})`;
      c.lineWidth = 0.8;
      for (const r of [1, 0.65]) {
        c.beginPath();
        c.ellipse(cx, 61, k * 44 * r + 2, (k * 44 * r + 2) * 0.16, 0, 0, Math.PI * 2);
        c.stroke();
      }
      const crown = Math.min(1, k * 2.4);
      for (let i = 0; i < 12; i++) {
        const a = (i / 11) * Math.PI;
        const vx = Math.cos(a) * 34;
        const vy = 26 + Math.sin(a) * 10 + rand(i) * 8;
        const tt = k * 0.9;
        const x = cx + vx * tt;
        const y = 60 - (vy * tt - 52 * tt * tt);
        if (y > 61) continue;
        c.beginPath();
        c.arc(x, y, 1.1 * (1 - k * 0.5), 0, Math.PI * 2);
        c.fill();
      }
      if (crown < 1) {
        c.fillStyle = `rgb(217 238 247 / ${0.85 * (1 - crown)})`;
        c.beginPath();
        c.moveTo(cx - 9 - crown * 6, 61);
        for (let i = 0; i <= 8; i++) {
          const x = cx - 9 - crown * 6 + (i / 8) * (18 + crown * 12);
          c.lineTo(x, 61 - crown * 9 - (i % 2 ? 3 : 0) * crown);
        }
        c.lineTo(cx + 9 + crown * 6, 61);
        c.fill();
      }
      const jet = Math.sin(Math.min(1, Math.max(0, (k - 0.3) / 0.5)) * Math.PI);
      if (jet > 0) {
        c.fillStyle = '#d9eef7';
        c.beginPath();
        c.ellipse(cx, 61 - jet * 9, 1.6, jet * 9, 0, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.arc(cx, 60 - jet * 21, 1.5 * jet, 0, Math.PI * 2);
        c.fill();
      }
    },
  },
  sky: {
    bg(c, w, s) {
      const [top, low] = skyAt(s);
      rect(c, 0, 0, w, H, vgrad(c, 0, 70, [top, low]));
      const d = darkness(s);
      if (d > 0.2) {
        c.fillStyle = `rgb(255 255 255 / ${(d - 0.2) * 0.9})`;
        for (let i = 0; i < 26; i++) c.fillRect(rand(i) * w, rand(i + 9) * 44, 0.6, 0.6);
      }
    },
    fg(c, w, s) {
      const h = mod(s, 24);
      const d = darkness(s);
      if (h > 5.5 && h < 19.5) {
        const p = (h - 6) / 12;
        const x = p * w;
        const y = 70 - Math.sin(Math.PI * p) * 54;
        c.fillStyle = d > 0.1 ? '#f6a65c' : '#fff3c8';
        c.beginPath();
        c.arc(x, y, 4.5, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = `rgb(${d > 0.5 ? '120 120 140' : '250 250 252'} / 0.85)`;
      for (let i = 0; i < 5; i++) {
        const x = mod(rand(i) * w + s * (28 + i * 6), w + 50) - 25;
        const y = 10 + i * 8;
        c.beginPath();
        c.ellipse(x, y, 11 + rand(i + 3) * 6, 3.2, 0, 0, Math.PI * 2);
        c.ellipse(x + 6, y - 2, 7, 3, 0, 0, Math.PI * 2);
        c.fill();
      }
      for (let i = 0; i * 11 < w; i++) {
        const bh = 14 + rand(i + 50) * 22;
        const bx = i * 11;
        rect(c, bx, H - bh, 10, bh, '#1e2128');
        for (let wy = H - bh + 3; wy < H - 3; wy += 4) {
          for (let wx = bx + 2; wx < bx + 9; wx += 3) {
            if (rand(wx * 7 + wy) < d * 0.85) rect(c, wx, wy, 1.4, 1.8, '#f2c46b');
          }
        }
      }
      c.fillStyle = d > 0.4 ? '#ffe7a8' : '#c7c9cf';
      for (let i = 0; i < 6; i++) c.fillRect(mod(rand(i) * w + s * 900 * (i % 2 ? 1 : -1), w), H - 2, 2.4, 1);
    },
    clock(s) {
      const h = mod(s, 24);
      const hh = Math.floor(h);
      const mm = Math.floor((h - hh) * 60);
      const ss = Math.floor(((h - hh) * 60 - mm) * 60);
      return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
    },
  },
  glass: {
    bg(c, w) {
      rect(c, 0, 0, w, H, '#8a837b');
      rect(c, 0, 72, w, H - 72, '#5c564f');
      rect(c, w / 2 - 12, 52, 24, 20, '#4a3a2e');
      rect(c, w / 2 - 14, 50, 28, 3, '#3a2c22');
    },
    fg(c, w, s) {
      const cx = w / 2;
      const hit = 1.2;
      const ballX = cx - 70 + Math.min(s, hit) * (62 / hit);
      if (s < hit) {
        c.fillStyle = '#3f8f8f';
        c.beginPath();
        c.moveTo(cx - 5, 50);
        c.quadraticCurveTo(cx - 10, 40, cx - 3, 32);
        c.lineTo(cx - 3, 28);
        c.lineTo(cx + 3, 28);
        c.lineTo(cx + 3, 32);
        c.quadraticCurveTo(cx + 10, 40, cx + 5, 50);
        c.fill();
      } else {
        const t = Math.min(s - hit, 1.6);
        c.fillStyle = '#3f8f8f';
        for (const sh of SHARDS) {
          const vx = sh.dx * 22;
          const vy = sh.dy * 30;
          let x = cx + sh.ox + vx * t;
          let y = 34 + sh.oy + vy * t + 60 * t * t;
          if (y > 76) {
            y = 76 + rand(sh.ox) * 6;
            x = Math.min(x, w + 4);
          }
          c.save();
          c.translate(x, y);
          c.rotate(sh.rot * Math.min(t, (76 - 34 - sh.oy) / 60));
          c.beginPath();
          c.moveTo(-sh.size, 0);
          c.lineTo(0, -sh.size * 0.8);
          c.lineTo(sh.size * 0.7, sh.size * 0.4);
          c.fill();
          c.restore();
        }
      }
      const bx = s < hit ? ballX : cx - 8 - (s - hit) * 26;
      const by = s < hit ? 38 : 38 + (s - hit) * 14 + 40 * (s - hit) ** 2;
      c.fillStyle = '#c0392b';
      c.beginPath();
      c.arc(bx, Math.min(by, 72 - 3), 3, 0, Math.PI * 2);
      c.fill();
    },
  },
  wheel: {
    bg(c, w) {
      rect(c, 0, 0, w, H, vgrad(c, 0, 62, ['#b5cbe0', '#e4e9ee']));
      rect(c, 0, 62, w, H - 62, '#5f5f60');
    },
    fg(c, w, s) {
      const a = 3.6;
      const theta = 0.5 * a * s * s;
      const r = 24;
      const cx = w / 2;
      const cy = 74 - r + 10;
      c.fillStyle = '#e8e8e6';
      const road = theta * r;
      for (let i = -1; i < w / 20 + 2; i++) c.fillRect(mod(i * 20 - road, w + 20) - 10, 82, 10, 1.6);
      rect(c, cx - 40, cy - 30, 80, 14, '#7b2f33');
      c.strokeStyle = '#1d1d1d';
      c.lineWidth = 6;
      c.beginPath();
      c.arc(cx, cy, r, 0, Math.PI * 2);
      c.stroke();
      c.strokeStyle = '#d8d8d6';
      c.lineWidth = 1.8;
      c.beginPath();
      c.arc(cx, cy, r - 4, 0, Math.PI * 2);
      c.stroke();
      for (let i = 0; i < 6; i++) {
        const ang = theta + (i * Math.PI) / 3;
        c.beginPath();
        c.moveTo(cx, cy);
        c.lineTo(cx + Math.cos(ang) * (r - 4), cy + Math.sin(ang) * (r - 4));
        c.stroke();
      }
      c.fillStyle = '#e0a32e';
      c.beginPath();
      c.arc(cx + Math.cos(theta) * (r - 6), cy + Math.sin(theta) * (r - 6), 2.2, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#d8d8d6';
      c.beginPath();
      c.arc(cx, cy, 3, 0, Math.PI * 2);
      c.fill();
    },
  },
  crowd: {
    bg(c, w) {
      rect(c, 0, 0, w, H, '#b9b3a8');
      for (let x = 0; x < w; x += 26) {
        rect(c, x + 3, 8, 20, 44, '#a39c90');
        rect(c, x + 7, 14, 12, 14, '#7c8a96');
      }
      rect(c, 0, 52, w, 38, '#8b877f');
      rect(c, 0, 52, w, 1, '#6c6962');
    },
    fg(c, w, s) {
      const people = 7;
      for (let i = 0; i < people; i++) {
        const dir = i % 2 ? 1 : -1;
        const v = 9 + rand(i) * 7;
        const x = mod(rand(i + 20) * (w + 20) + dir * v * s, w + 20) - 10;
        const y = 62 + (i % 3) * 8;
        stick(c, x, y, 17 + (i % 3) * 2, s * (v * 0.62) + i, 0.55, i % 3 === 0 ? ORANGE : i % 3 === 1 ? BLUE : '#576c43', dir);
      }
      const car = mod(s * 70, w + 300) - 60;
      if (car < w + 30) {
        rect(c, car, 80, 40, 7, '#2f5f7a');
        rect(c, car + 8, 75, 22, 6, '#2f5f7a');
        c.fillStyle = '#1d1d1d';
        c.beginPath();
        c.arc(car + 9, 87, 3, 0, Math.PI * 2);
        c.arc(car + 31, 87, 3, 0, Math.PI * 2);
        c.fill();
      }
    },
  },
};

/** Scene time of a panel at screen time t. */
const tables = new WeakMap<TimePanel, Float32Array>();
const STEP = 1 / 200;
function sceneTime(p: TimePanel, t: number, dur: number) {
  const off = p.offset ?? 0;
  if (typeof p.speed === 'number') return off + p.speed * t;
  let tab = tables.get(p);
  if (!tab) {
    const n = Math.ceil(dur / STEP) + 2;
    tab = new Float32Array(n);
    for (let i = 1; i < n; i++) tab[i] = tab[i - 1] + p.speed((i - 0.5) * STEP) * STEP;
    tables.set(p, tab);
  }
  const f = Math.max(0, t / STEP);
  const i = Math.min(tab.length - 2, Math.floor(f));
  return off + tab[i] + (tab[i + 1] - tab[i]) * (f - i);
}
const speedAt = (p: TimePanel, t: number) => (typeof p.speed === 'number' ? p.speed : p.speed(t));

const fmtSpeed = (v: number) => `×${Math.abs(v) < 1 ? num(Math.abs(v), 2) : Math.abs(v) >= 100 ? Math.round(Math.abs(v)) : num(Math.abs(v), 1)}`;
const fmtSec = (s: number) => `${num(s, 2)} s`;

function draw(c: C, spec: TimeSpec, t: number, cw: number) {
  const n = spec.panels.length;
  const pw = n === 1 ? 160 : 120;
  const tw = pw * n + GAP * (n - 1);
  const th = H + STRIP + (spec.graph ? GRAPH : 0);
  const k = cw / tw;
  const scene = SCENES[spec.scene];
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, c.canvas.width, c.canvas.height);
  c.scale(k, k);
  rect(c, 0, 0, tw, th, '#1b1b1a');

  spec.panels.forEach((p, i) => {
    const fps = p.fps ?? 24;
    const hold = p.hold ?? 1;
    const rate = fps / hold;
    const tq = Math.floor(t * rate + 1e-6) / rate;
    const s0 = sceneTime(p, tq, spec.dur);
    const exposure = ((p.shutter ?? 180) / 360 / rate) * speedAt(p, tq);
    const N = Math.max(1, Math.min(14, Math.round(Math.abs(exposure) * 400 + 1)));
    c.save();
    c.translate(i * (pw + GAP), 0);
    c.beginPath();
    c.rect(0, 0, pw, H);
    c.clip();
    scene.bg(c, pw, s0);
    const a = N === 1 ? 1 : 1 - 0.04 ** (1 / N);
    for (let j = 0; j < N; j++) {
      c.globalAlpha = a;
      scene.fg(c, pw, s0 + (N === 1 ? 0 : (exposure * j) / (N - 1)));
    }
    c.globalAlpha = 1;
    c.font = `600 ${n === 1 ? 4.6 : 5.2}px "JetBrains Mono Variable", monospace`;
    c.textBaseline = 'top';
    const tag = dx(p.label);
    const tagW = c.measureText(tag).width + 5;
    rect(c, 3, 3, tagW, 8, 'rgb(0 0 0 / 0.55)');
    c.fillStyle = '#f3f3f2';
    c.fillText(tag, 5.5, 4.6);
    c.textBaseline = 'alphabetic';
    const clock = scene.clock ? scene.clock(s0) : fmtSec(mod(s0, 1000));
    const sp = fmtSpeed(speedAt(p, tq));
    c.fillStyle = 'rgb(0 0 0 / 0.5)';
    c.fillRect(3, H - 10, pw - 6, 7.5);
    c.fillStyle = '#f3f3f2';
    c.fillText(clock, 5.5, H - 4.4);
    c.fillStyle = speedAt(p, tq) < 0 ? '#e7c71f' : '#f3f3f2';
    const spTxt = speedAt(p, tq) < 0 ? `◀ ${sp}` : sp;
    c.fillText(spTxt, pw - 5.5 - c.measureText(spTxt).width, H - 4.4);
    c.restore();

    // strip of projected frames: light cell = a newly shot frame, dark cell = a repeated print
    c.save();
    c.translate(i * (pw + GAP), H);
    rect(c, 0, 0, pw, STRIP, '#0f0f0e');
    const cells = Math.min(60, fps);
    const cellW = pw / cells;
    const cur = Math.floor(t * fps + 1e-6);
    for (let j = 0; j < cells; j++) {
      const f = cur - (cells - 1) + j;
      if (f < 0) continue;
      const fresh = f % hold === 0;
      c.fillStyle = j === cells - 1 ? '#e23b43' : fresh ? '#d8d8d6' : '#5a5a58';
      c.fillRect(j * cellW + 0.3, 2.5, Math.max(0.4, cellW - 0.6), STRIP - 5);
    }
    c.restore();
  });

  if (spec.graph) {
    const p = spec.panels[0];
    const y0 = H + STRIP + 3;
    const gh = GRAPH - 7;
    const max = 1.1;
    c.save();
    c.translate(0, y0);
    rect(c, 0, 0, tw, gh, '#242423');
    c.strokeStyle = '#4c4c4a';
    c.lineWidth = 0.3;
    c.beginPath();
    c.moveTo(0, gh - (1 / max) * gh);
    c.lineTo(tw, gh - (1 / max) * gh);
    c.stroke();
    c.strokeStyle = '#BB5695';
    c.lineWidth = 1;
    c.beginPath();
    for (let x = 0; x <= tw; x += 1) {
      const v = speedAt(p, (x / tw) * spec.dur);
      const y = gh - (Math.min(max, v) / max) * gh;
      if (x === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.stroke();
    c.strokeStyle = '#e23b43';
    c.lineWidth = 0.7;
    c.beginPath();
    c.moveTo((t / spec.dur) * tw, 0);
    c.lineTo((t / spec.dur) * tw, gh);
    c.stroke();
    c.fillStyle = '#a8a8a6';
    c.font = '500 4.4px "JetBrains Mono Variable", monospace';
    c.fillText('×1', 2, gh - (1 / max) * gh - 1.2);
    const note = tx('tốc độ theo thời gian màn hình', 'speed over screen time');
    c.fillText(note, tw - c.measureText(note).width - 2, gh - 2);
    c.restore();
  }
  return th / tw;
}

export function TimeDemo({ spec }: { spec: TimeSpec }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const clock = useRef(0);
  const run = useRef(playing);
  run.current = playing;
  const tRef = useRef(0);

  const n = spec.panels.length;
  const ratio = (H + STRIP + (spec.graph ? GRAPH : 0)) / ((n === 1 ? 160 : 120) * n + GAP * (n - 1));

  // biome-ignore lint/correctness/useExhaustiveDependencies: rewind when the technique changes
  useEffect(() => {
    clock.current = 0;
    setT(0);
  }, [spec]);

  useEffect(() => {
    const el = canvas.current;
    const c = el?.getContext('2d');
    if (!el || !c) return;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const size = () => {
      const w = el.clientWidth;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(w * dpr);
      el.height = Math.round(w * ratio * dpr);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (run.current && visible && !document.hidden) {
        clock.current = (clock.current + dt) % (spec.dur + 0.5);
        tRef.current = Math.min(spec.dur - 0.001, clock.current);
      }
      draw(c, spec, tRef.current, el.width);
      setT((old) => (Math.abs(old - tRef.current) > 0.05 ? tRef.current : old));
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [spec, ratio]);

  const seek = (e: ChangeEvent<HTMLInputElement>) => {
    const v = Number(e.target.value);
    clock.current = v;
    tRef.current = v;
    setT(v);
  };

  const label = spec.labels?.find((l) => t >= l.from && t < l.to);

  return (
    <figure className="vf td">
      <div style={{ position: 'relative' }}>
        <canvas ref={canvas} style={{ aspectRatio: `${1 / ratio}` }} role="img" aria-label={`${tx('Mô phỏng', 'Simulation')}: ${spec.panels.map((p) => dx(p.label)).join(', ')}`} />
      </div>
      {label && <p className="td-label">{dx(label.text)}</p>}
      <div className="vf-bar">
        <button type="button" className="vf-play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? tx('Tạm dừng', 'Pause') : tx('Chạy', 'Play')}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d={playing ? 'M4 3h3v10H4zM9 3h3v10H9z' : 'M4 2.5v11l9-5.5z'} />
          </svg>
        </button>
        <input className="vf-scrub" type="range" min={0} max={spec.dur - 0.001} step={0.01} value={t} onChange={seek} aria-label={tx('Tua', 'Scrub')} />
        <span className="num" style={{ color: 'var(--card-ink-2)', minWidth: '7ch', textAlign: 'right' }}>
          {num(t)} s
        </span>
      </div>
      <figcaption className="vf-watch">
        <b>{tx('Để ý', 'Watch')}</b> {dx(spec.watch)}
      </figcaption>
    </figure>
  );
}
