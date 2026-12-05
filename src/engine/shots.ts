/**
 * One sample shot per technique on the previs stage.
 * Key = the technique id in the taxonomy.
 */
import {
  type ActorState,
  type Actors,
  BODY,
  distFor,
  ease,
  frame,
  frameHeightAt,
  fromHeight,
  type LightState,
  lensFor,
  lerp,
  mixRig,
  type RigState,
  type ShotDef,
  seg,
  shake,
  spline,
  type V3,
} from './rig';

const PI = Math.PI;

export const LIGHT: LightState = {
  key: { az: 40, el: 42, i: 1, soft: 3 },
  fill: { az: -50, el: 15, i: 0.28 },
  back: { az: 160, el: 40, i: 0.5 },
  ambient: 0.55,
  sky: 'stage',
};

const off = { az: 0, el: 30, i: 0 };
const studio = (l: Partial<LightState>): LightState => ({ key: off, fill: off, back: off, ambient: 0.05, sky: 'black', ...l });

const A0: ActorState = { x: 0, z: 0, ry: 0 };
const B0: ActorState = { x: 0, z: 2.2, ry: PI };
const DUO = (): Actors => ({ A: A0, B: B0 });
const TRIO = (): Actors => ({ A: A0, B: B0, C: { x: -1.3, z: 1.1, ry: PI / 2 } });
const DEPTH = (): Actors => ({
  A: { x: 0.42, z: 0, ry: -0.25 },
  B: { x: -0.75, z: -3.2, ry: 0.15 },
  C: { x: 0.15, z: -9, ry: 0 },
});

const STEP = 4.2;
const walkX = (t: number, x0: number, x1: number, z = 0): ActorState => {
  const x = lerp(x0, x1, t);
  return { x, z, ry: x1 > x0 ? PI / 2 : -PI / 2, walk: Math.abs(x - x0) * STEP };
};
const walkZ = (t: number, z0: number, z1: number, x = 0): ActorState => {
  const z = lerp(z0, z1, t);
  return { x, z, ry: z1 > z0 ? 0 : PI, walk: Math.abs(z - z0) * STEP };
};

const still = (r: RigState) => () => r;
const hold = (r: RigState, watch: string, extra: Partial<ShotDef> = {}): ShotDef => ({ dur: 8, loop: 'hold', rig: still(r), watch, ...extra });

/** Cuts between several framings: each one gets an equal share. */
function cutsOf(shots: RigState[]): { rig: (t: number) => RigState; cuts: number[] } {
  const n = shots.length;
  return {
    rig: (t) => shots[Math.min(n - 1, Math.floor(t * n))],
    cuts: shots.slice(1).map((_, i) => (i + 1) / n),
  };
}
const phases = (texts: (string | [string, 'warn'])[]) =>
  texts.map((x, i) => ({
    from: i / texts.length,
    to: (i + 1) / texts.length,
    text: typeof x === 'string' ? x : x[0],
    warn: typeof x !== 'string',
  }));

const face: V3 = [0, 1.63, 0];
const MS = frame({ at: [0, 1.45, 0], h: 0.86, lens: 50, az: 12 });
const CU = frame({ at: face, h: 0.4, lens: 85, az: 12 });
const OTS_A: RigState = { pos: [0.34, 1.62, 3.45], look: [-0.08, 1.55, 0], lens: 65 };
const OTS_B: RigState = { pos: [0.34, 1.62, -1.25], look: [-0.08, 1.55, 2.2], lens: 65 };
const INSERT = frame({ at: [0.76, 0.8, 0.32], h: 0.2, lens: 85, az: 30, el: 35 });

const lensTrio = (order: number[], watch: string): ShotDef => {
  const shots = order.map((lens) => frame({ at: [0, 1.5, 0], h: 0.82, lens, az: 14 }));
  return {
    dur: 9,
    loop: 'hold',
    ...cutsOf(shots),
    labels: phases(order.map((l) => `${l}mm · máy cách ${distFor(0.82, l).toFixed(1).replace('.', ',')} m · cùng cỡ cảnh`)),
    watch,
  };
};

const LIT = frame({ at: [0, 1.58, 0], h: 0.66, lens: 65, az: 14 });
const lit = (light: LightState | ((t: number) => LightState), watch: string, extra: Partial<ShotDef> = {}): ShotDef => ({
  dur: 8,
  loop: 'hold',
  rig: still(LIT),
  light,
  lightPlot: true,
  sets: { colonnade: false },
  watch,
  ...extra,
});

export const SHOTS: Record<string, ShotDef> = {
  /* ───────── Shot sizes ───────── */
  'extreme-wide-shot': hold(frame({ at: [0, 4.5, -2], h: 30, lens: 24, az: 22, el: 5 }), 'Nhân vật chỉ còn là một chấm nhỏ: không gian mới là chủ thể của khung hình.'),
  'wide-shot': hold(frame({ at: [0, 1.7, 0], h: 5.2, lens: 28, az: 14, el: 2 }), 'Thấy trọn người và nơi họ đứng; nhân vật chiếm khoảng một phần ba chiều cao khung.'),
  'full-shot': hold(frame({ at: [0, 0.93, 0], h: 2.2, lens: 35, az: 12 }), 'Đầu và chân vừa sát mép khung: toàn bộ ngôn ngữ cơ thể nằm trong hình.'),
  'medium-wide-shot': hold(frame({ at: [0, 1.15, 0], h: 1.48, lens: 40, az: 12 }), 'Khung cắt quanh đầu gối: còn thấy dáng đứng nhưng đã bắt đầu đọc được nét mặt.'),
  'cowboy-shot': hold(fromHeight({ at: [0, 1.26, 0], h: 1.2, lens: 40, az: 10, camY: 1.0 }), 'Khung cắt giữa đùi, máy hơi thấp: vừa đủ chỗ cho bao súng bên hông.'),
  'medium-shot': hold(MS, 'Từ thắt lưng trở lên: gương mặt và cử chỉ tay được chia đều sự chú ý.'),
  'medium-close-up': hold(frame({ at: [0, 1.56, 0], h: 0.58, lens: 65, az: 12 }), 'Từ ngực trở lên: khoảng cách của một cuộc trò chuyện.'),
  'close-up': hold(CU, 'Gương mặt lấp đầy khung; hậu cảnh gần như không còn vai trò.'),
  'choker-shot': hold(frame({ at: [0, 1.645, 0.02], h: 0.22, lens: 100, az: 10 }), 'Khung siết từ trên lông mày xuống dưới cằm: không còn lối thoát cho ánh mắt.'),
  'extreme-close-up': hold(frame({ at: [0.005, 1.658, 0.1], h: 0.085, lens: 100, az: 6 }), 'Chỉ còn đôi mắt: một chi tiết được phóng thành toàn bộ thế giới.'),
  'establishing-shot': {
    dur: 9,
    loop: 'pingpong',
    rig: (t) => mixRig(frame({ at: [0, 5, -4], h: 36, lens: 24, az: 32, el: 11 }), frame({ at: [0, 4, -4], h: 26, lens: 24, az: 18, el: 7 }), ease(t)),
    watch: 'Cảnh mở cho biết ta đang ở đâu, lúc nào, trước khi câu chuyện bắt đầu.',
  },
  'master-shot': hold(frame({ at: [0, 1.25, 1.1], h: 3.3, lens: 32, az: 80, el: 3 }), 'Một khung rộng chứa trọn mọi nhân vật và toàn bộ hành động của cảnh.', { actors: DUO }),
  'insert-shot': hold(INSERT, 'Một chi tiết được tách riêng khỏi cảnh: chiếc đồng hồ trên bàn.', { sets: { table: true } }),

  /* ───────── Camera angles ───────── */
  'eye-level': hold(fromHeight({ at: [0, 1.45, 0], h: 0.95, lens: 50, az: 14, camY: 1.62 }), 'Máy ngang tầm mắt nhân vật: khán giả đứng ngang hàng, không phán xét.'),
  'low-angle': hold(fromHeight({ at: [0, 1.3, 0], h: 1.7, lens: 28, az: 14, camY: 0.45 }), 'Máy đặt thấp, ngước lên: nhân vật cao lớn, áp đảo, trần và bầu trời lấp sau lưng.'),
  'high-angle': hold(fromHeight({ at: [0, 1.0, 0], h: 2.5, lens: 35, az: 14, camY: 3.6 }), 'Máy đặt cao, chúc xuống: nhân vật bị ép về phía mặt đất, nhỏ lại.'),
  'overhead-shot': hold({ pos: [0, 8.5, 0.02], look: [0, 0, 0], lens: 35 }, 'Máy chúc thẳng 90°: con người thành một hình trên mặt phẳng, như nhìn bản đồ.', {
    actors: DUO,
  }),
  'worms-eye-view': hold({ pos: [0.2, 0.07, 0.8], look: [0, 1.9, 0], lens: 16 }, 'Máy sát mặt đất, ngước gần thẳng đứng: nhân vật sừng sững như tượng đài.'),
  'dutch-angle': {
    dur: 2.6,
    loop: 'pingpong',
    rig: (t) => ({ ...fromHeight({ at: [0, 1.4, 0], h: 1.1, lens: 32, az: 14, camY: 1.3 }), roll: 22 * ease(t) }),
    watch: 'Đường chân trời nghiêng đi: thế giới mất thăng bằng dù không có gì chuyển động.',
  },
  'shoulder-level': hold(fromHeight({ at: [0, 1.42, 0], h: 1.0, lens: 50, az: 14, camY: 1.44 }), 'Máy ngang vai, thấp hơn mắt một chút: nhân vật hơi nhỉnh hơn người xem mà vẫn tự nhiên.'),
  'hip-level': hold(fromHeight({ at: [0, 1.0, 0], h: 1.35, lens: 40, az: 14, camY: 0.95 }), 'Máy ngang hông: bàn tay và những gì đeo bên hông trở thành trung tâm.'),
  'knee-level': hold(fromHeight({ at: [0, 0.8, 0], h: 1.75, lens: 32, az: 14, camY: 0.5 }), 'Máy ngang gối: dáng đi và đôi chân kể chuyện, thân trên vươn cao.'),
  'ground-level': {
    dur: 5,
    loop: 'restart',
    rig: still({ pos: [0, 0.07, 2.4], look: [0, 0.32, 0], lens: 28 }),
    actors: (t) => ({ A: walkX(t, -3.2, 3.2) }),
    watch: 'Máy nằm sát đất: chỉ thấy bước chân, danh tính nhân vật được giữ lại.',
  },
  'aerial-shot': {
    dur: 9,
    loop: 'pingpong',
    rig: (t) => mixRig({ pos: [-20, 24, 28], look: [0, 0, -4], lens: 28 }, { pos: [14, 21, 20], look: [0, 0, -4], lens: 28 }, ease(t)),
    watch: 'Máy bay trên cao: địa hình và quy mô lộ ra, con người thành chi tiết.',
  },

  /* ───────── Framing & point of view ───────── */
  'single-shot': hold(frame({ at: [0, 1.56, 0], h: 0.62, lens: 65, az: 16 }), 'Một người, một khung: không ai khác chen vào hình.', {
    actors: DUO,
  }),
  'two-shot': hold(frame({ at: [0, 1.4, 1.1], h: 1.3, lens: 50, az: 82 }), 'Hai người chung một khung: quan hệ giữa họ nằm ở khoảng cách.', {
    actors: DUO,
  }),
  'group-shot': hold(frame({ at: [-0.3, 1.3, 1.1], h: 2.4, lens: 35, az: 78, el: 4 }), 'Ba người trở lên: vị trí từng người trong khung cho biết ai thuộc phe nào.', { actors: TRIO }),
  'over-the-shoulder': hold(OTS_A, 'Vai và gáy người nghe viền một bên khung: ta đứng cùng phía với họ.', { actors: DUO }),
  'over-the-hip': hold({ pos: [0.36, 0.92, 3.3], look: [-0.1, 1.35, 0], lens: 40 }, 'Hông và bàn tay người đứng gần chắn tiền cảnh: thế đứng của họ đè lên người đối diện.', { actors: DUO }),
  'point-of-view': {
    dur: 20,
    loop: 'hold',
    rig: (t) => shake({ pos: [0, 1.62, 2.2], look: [0, 1.6, 0], lens: 28 }, t * 20, 0.7),
    actors: () => ({ A: A0, B: { ...B0, show: false } }),
    watch: 'Máy đứng đúng chỗ đôi mắt nhân vật B: ta nhìn A như B đang nhìn.',
  },
  'reaction-shot': {
    dur: 6,
    loop: 'hold',
    ...cutsOf([OTS_B, CU]),
    actors: DUO,
    labels: phases(['B đang nói', 'Cắt sang A: phản ứng mới là thông tin']),
    watch: 'Cú cắt bỏ người nói để nhìn người nghe.',
  },
  cutaway: {
    dur: 9,
    loop: 'hold',
    ...cutsOf([MS, INSERT, MS]),
    sets: { table: true },
    labels: phases(['Hành động chính', 'Cutaway: một thứ khác trong cùng không gian', 'Trở lại hành động chính']),
    watch: 'Hình rời khỏi nhân vật trong chốc lát rồi quay lại.',
  },
  'profile-shot': hold(frame({ at: [0, 1.62, 0], h: 0.5, lens: 85, az: 90 }), 'Máy vuông góc với hướng nhìn: ta thấy nhân vật nhưng nhân vật không thấy ta.'),
  'trunk-shot': hold({ pos: [0, 0.32, 1.05], look: [0, 1.45, 0.1], lens: 18 }, 'Máy nằm trong cốp xe nhìn lên: ta ở vị trí của thứ bị nhốt trong đó.', {
    sets: { trunk: true, colonnade: false },
    actors: () => ({ A: { x: -0.36, z: 0.1, ry: 0, lean: -0.14 }, B: { x: 0.42, z: 0.05, ry: 0, lean: -0.1 } }),
  }),
  'mirror-shot': hold({ pos: [0.62, 1.62, 1.3], look: [-0.06, 1.6, -1.7], lens: 40 }, 'Lưng thật ở tiền cảnh, gương mặt nằm trong gương: một người thành hai.', {
    sets: { mirror: true },
    actors: () => ({ A: { x: 0, z: 0, ry: PI } }),
  }),
  'direct-address': {
    dur: 5,
    loop: 'pingpong',
    rig: (t) => mixRig(frame({ at: [0, 1.56, 0], h: 0.78, lens: 50 }), frame({ at: [0, 1.6, 0], h: 0.5, lens: 50 }), ease(t)),
    watch: 'Nhân vật nhìn thẳng vào ống kính, tức là nhìn thẳng vào bạn.',
  },

  /* ───────── Camera movement ───────── */
  'static-shot': {
    dur: 6.5,
    loop: 'restart',
    rig: still(frame({ at: [0, 1.3, 0], h: 2.7, lens: 35 })),
    actors: (t) => ({ A: walkX(t, -4.8, 4.8) }),
    watch: 'Máy khoá cứng trên chân: mọi chuyển động thuộc về nhân vật.',
  },
  pan: {
    dur: 6.5,
    loop: 'restart',
    rig: (t) => ({ pos: [0, 1.5, 6.2], look: [lerp(-4, 4, t), 1.3, 0], lens: 40 }),
    actors: (t) => ({ A: walkX(t, -4, 4) }),
    watch: 'Chân máy đứng yên, đầu máy xoay ngang theo nhân vật.',
  },
  'whip-pan': {
    dur: 3.4,
    loop: 'pingpong',
    rig: (t) => {
      const k = seg(t, 0.44, 0.56);
      return { pos: [0, 1.5, 5.6], look: [lerp(-2.8, 2.8, ease(k)), 1.45, 0], lens: 50, blur: Math.sin(k * PI) };
    },
    actors: () => ({ A: { x: -2.8, z: 0, ry: 0.3 }, B: { x: 2.8, z: 0, ry: -0.3 } }),
    watch: 'Máy quất ngang nhanh đến mức hình nhoè thành vệt.',
  },
  tilt: {
    dur: 4,
    loop: 'pingpong',
    rig: (t) => ({ pos: [0, 1.2, 3.4], look: [0, lerp(0.12, 1.78, ease(t)), 0], lens: 40 }),
    watch: 'Chân máy đứng yên, đầu máy ngước từ bàn chân lên gương mặt.',
  },
  'dolly-in': {
    dur: 5,
    loop: 'pingpong',
    rig: (t) => mixRig(fromHeight({ at: [0, 1.5, 0], h: 1.9, lens: 35, camY: 1.5 }), fromHeight({ at: [0, 1.62, 0], h: 0.46, lens: 35, camY: 1.62 }), ease(t)),
    watch: 'Cả máy tiến lại gần: nhân vật lớn dần và hậu cảnh trượt ra khỏi khung.',
  },
  'dolly-out': {
    dur: 6,
    loop: 'pingpong',
    rig: (t) => mixRig(frame({ at: [0, 1.62, 0], h: 0.46, lens: 35 }), frame({ at: [0, 1.7, 0], h: 6.5, lens: 35 }), ease(t)),
    watch: 'Máy lùi ra xa: thế giới quanh nhân vật lộ dần, nhân vật nhỏ lại giữa nó.',
  },
  'tracking-shot': {
    dur: 7,
    loop: 'restart',
    rig: (t) => {
      const x = lerp(-5, 5, t);
      return { pos: [x, 1.45, 5.2], look: [x, 1.2, 0], lens: 35 };
    },
    actors: (t) => ({ A: walkX(t, -5, 5) }),
    sets: { posts: true },
    watch: 'Máy trượt ngang song song với nhân vật: cột tiền cảnh lướt nhanh, nền trôi chậm.',
  },
  pedestal: {
    dur: 4.5,
    loop: 'pingpong',
    rig: (t) => {
      const y = lerp(0.5, 2.9, ease(t));
      return { pos: [0, y, 3.9], look: [0, y, 0], lens: 35 };
    },
    watch: 'Cả máy nâng lên theo phương thẳng đứng, ống kính không ngước không chúc.',
  },
  'crane-shot': {
    dur: 6,
    loop: 'pingpong',
    rig: (t) => mixRig({ pos: [1, 0.9, 2.6], look: [0, 1.4, 0], lens: 28 }, { pos: [5, 8.5, 11], look: [0, 0.8, 0], lens: 28 }, ease(t)),
    watch: 'Máy vừa nâng vừa lùi: từ một con người mở ra thành toàn cảnh.',
  },
  zoom: {
    dur: 4.2,
    loop: 'pingpong',
    rig: (t) => ({ pos: [0, 1.6, 7], look: [0, 1.6, 0], lens: Math.exp(lerp(Math.log(24), Math.log(135), ease(t))) }),
    watch: 'Máy không rời chỗ, chỉ tiêu cự đổi: khung được phóng to, phối cảnh giữ nguyên.',
  },
  'crash-zoom': {
    dur: 3,
    loop: 'pingpong',
    rig: (t) => ({
      pos: [0, 1.6, 7],
      look: [0, 1.62, 0],
      lens: Math.exp(lerp(Math.log(28), Math.log(160), ease(seg(t, 0.46, 0.56)))),
    }),
    watch: 'Zoom giật trong tích tắc: như một dấu chấm than bằng hình.',
  },
  'dolly-zoom': {
    dur: 4,
    loop: 'pingpong',
    rig: (t) => {
      const z = lerp(7.5, 1.7, ease(t));
      return { pos: [0, 1.5, z], look: [0, 1.5, 0], lens: lensFor(1.05, z) };
    },
    sets: { corridor: true },
    watch: 'Nhân vật giữ nguyên kích thước trong khi hành lang sau lưng giãn ra rồi dồn lại.',
  },
  'arc-shot': {
    dur: 11,
    loop: 'hold',
    rig: (t) => frame({ at: [0, 1.4, 0], h: 1.55, lens: 35, az: 360 * t }),
    watch: 'Máy đi vòng quanh nhân vật: hậu cảnh quay tròn, nhân vật thành tâm điểm.',
  },
  'camera-roll': {
    dur: 8,
    loop: 'hold',
    rig: (t) => ({ pos: [0, 1.5, 4.2], look: [0, 1.5, 0], lens: 24, roll: 360 * t }),
    sets: { corridor: true },
    watch: 'Máy xoay quanh chính trục ống kính: trên, dưới, trái, phải đổi chỗ cho nhau.',
  },
  handheld: {
    dur: 20,
    loop: 'hold',
    rig: (t) => shake(frame({ at: [0, 1.42, 0], h: 1.0, lens: 35, az: 10 }), t * 20, 1.7),
    watch: 'Khung hình thở và run theo người cầm máy: ta cảm thấy có ai đó đứng đây.',
  },
  steadicam: {
    dur: 8,
    loop: 'restart',
    rig: (t) => {
      const z = lerp(8, -14, t);
      return { pos: [0.15, 1.5 + Math.sin(t * 16) * 0.012, z + 2.5], look: [0, 1.35, z - 1], lens: 28 };
    },
    actors: (t) => ({ A: walkZ(t, 8, -14) }),
    sets: { corridor: true },
    watch: 'Máy lướt theo sau lưng nhân vật, êm như trôi dù người quay đang đi bộ.',
  },
  'drone-shot': {
    dur: 7,
    loop: 'pingpong',
    rig: (t) => mixRig({ pos: [0, 1.8, 5], look: [0, 1.3, 0], lens: 24 }, { pos: [0, 30, 14], look: [0, 0, -14], lens: 24 }, ease(t)),
    watch: 'Từ tầm mắt bay vọt lên trời trong một cú máy liền.',
  },
  'long-take': {
    dur: 13,
    loop: 'pingpong',
    rig: (t) =>
      spline(
        [
          frame({ at: face, h: 0.52, lens: 32, az: 10 }),
          { pos: [2.6, 1.5, 1.2], look: [0, 1.4, 1.1], lens: 32 },
          { pos: [0.5, 1.65, 3.9], look: [0, 1.5, 0], lens: 32 },
          { pos: [-2.5, 3.6, 4.2], look: [0, 1.1, 1], lens: 28 },
          { pos: [-5, 2, -1.5], look: [0, 1.3, 1.1], lens: 28 },
        ],
        ease(t),
      ),
    actors: DUO,
    watch: 'Không một cú cắt: máy tự đổi cỡ cảnh và góc nhìn bằng cách di chuyển.',
  },
  snorricam: {
    dur: 9,
    loop: 'hold',
    rig: (t) => {
      const a = t * PI * 2;
      const x = 2.2 * Math.sin(a);
      const z = 2.2 * Math.cos(a);
      return { pos: [x + Math.cos(a) * 0.62, 1.62, z - Math.sin(a) * 0.62], look: [x, 1.62, z], lens: 20 };
    },
    actors: (t) => {
      const a = t * PI * 2;
      return { A: { x: 2.2 * Math.sin(a), z: 2.2 * Math.cos(a), ry: a + PI / 2, walk: a * 2.2 * STEP } };
    },
    watch: 'Máy gắn vào người diễn viên: gương mặt đứng im giữa khung, cả thế giới chao đảo.',
  },
  'bullet-time': {
    dur: 4.2,
    loop: 'pingpong',
    rig: (t) => frame({ at: [0, 1.25, 0], h: 2.1, lens: 24, az: lerp(-115, 115, ease(t)), el: 8 }),
    actors: () => ({ A: { x: 0, z: 0, ry: 0, lift: 0.34, lean: 0.5 } }),
    sets: { debris: true },
    watch: 'Thời gian đứng lại, chỉ còn điểm nhìn lượn quanh khoảnh khắc đóng băng.',
  },
  'follow-shot': {
    dur: 7,
    loop: 'restart',
    rig: (t) => {
      const x = lerp(-6, 6, t);
      return shake({ pos: [x - 1.5, 1.6, 0.14], look: [x + 2, 1.45, 0], lens: 32 }, t * 7, 0.5);
    },
    actors: (t) => ({ A: walkX(t, -6, 6) }),
    watch: 'Máy bám sát sau gáy: ta đi cùng nhân vật và chỉ biết những gì họ biết.',
  },
  'reveal-shot': {
    dur: 4.5,
    loop: 'pingpong',
    rig: (t) => mixRig(frame({ at: face, h: 0.5, lens: 50 }), frame({ at: [1.2, 1.3, -0.2], h: 2.4, lens: 50 }), ease(t)),
    actors: () => ({ A: A0, B: { x: 2.4, z: -0.4, ry: -PI / 2 } }),
    watch: 'Khung mở rộng để lộ người thứ hai: thông tin mới làm đổi nghĩa cả cảnh.',
  },
  'double-dolly-shot': {
    dur: 7,
    loop: 'restart',
    rig: (t) => {
      const z = lerp(-13, 3, t);
      return { pos: [0, 1.55, z + 1.9], look: [0, 1.55, z], lens: 35 };
    },
    actors: (t) => ({ A: { x: 0, z: lerp(-13, 3, t), ry: 0 } }),
    sets: { corridor: true },
    watch: 'Diễn viên và máy cùng đứng trên dolly: nhân vật trôi đi mà không bước.',
  },
  'motion-control': {
    dur: 12,
    loop: 'hold',
    rig: (t) => mixRig({ pos: [-2.5, 1.5, 5.5], look: [0, 1.3, 0], lens: 35 }, { pos: [2.5, 1.5, 5.5], look: [0, 1.3, 0], lens: 35 }, ease((t * 3) % 1)),
    actors: (t) => {
      const pass = Math.min(2, Math.floor(t * 3));
      return { A: { x: -1, z: 0, ry: 0.2, show: pass !== 1 }, B: { x: 1, z: 0.3, ry: -0.2, show: pass !== 0 } };
    },
    sets: { twin: true },
    cuts: [1 / 3, 2 / 3],
    labels: phases(['Lượt 1: diễn viên đứng bên trái', 'Lượt 2: đúng đường máy đó, diễn viên sang phải', 'Ghép hai lượt: một người thành hai']),
    watch: 'Máy lặp lại chính xác cùng một đường đi để ghép nhiều lượt quay thành một.',
  },

  /* ───────── Lens & focus ───────── */
  'wide-angle-lens': lensTrio([18, 50, 135], 'Cùng một cỡ cảnh, ba tiêu cự: ống rộng buộc máy áp sát, nền mở rộng và lùi xa.'),
  'normal-lens': lensTrio([50, 18, 135], 'Cùng một cỡ cảnh, ba tiêu cự: 50mm cho phối cảnh gần với mắt người nhất.'),
  'telephoto-lens': lensTrio([135, 50, 18], 'Cùng một cỡ cảnh, ba tiêu cự: ống tele đẩy máy ra xa, nền bị kéo sát sau lưng.'),
  'fisheye-lens': hold({ ...frame({ at: [0, 1.45, 0], h: 1.7, lens: 9, az: 10 }), distort: 0.6 }, 'Góc nhìn cực rộng bẻ cong mọi đường thẳng gần mép khung.', { sets: { corridor: true } }),
  'macro-shot': hold({ ...frame({ at: [0.74, 0.8, 0.335], h: 0.075, lens: 100, az: 25, el: 42 }), aperture: 4 }, 'Vật nhỏ lấp đầy khung, vùng nét mỏng như tờ giấy.', { sets: { table: true } }),
  'anamorphic-lens': hold({ ...frame({ at: [0.1, 1.56, 0], h: 0.66, lens: 75, az: 22 }), aperture: 2 }, 'Khung 2.39:1, nền nhoè và vệt flare xanh kéo ngang qua nguồn sáng.', {
    aspect: 2.39,
    overlay: 'anamorphic',
    sets: { bokehLights: true },
    light: { key: { az: 60, el: 30, i: 0.5, color: '#ffd9b0' }, fill: { az: -60, el: 10, i: 0.12, color: '#8fb6ff' }, back: { az: 190, el: 35, i: 0.5 }, ambient: 0.12, sky: 'night', lamp: 1 },
  }),
  'prime-vs-zoom': {
    dur: 9,
    loop: 'hold',
    rig: (t) => {
      const k = ease(seg(t % 0.5, 0.06, 0.44));
      if (t < 0.5) return { pos: [0, 1.5, 6], look: [0, 1.5, 0], lens: Math.exp(lerp(Math.log(28), Math.log(85), k)) };
      return { pos: [0, 1.5, lerp(6, distFor(frameHeightAt(6, 85), 28), k)], look: [0, 1.5, 0], lens: 28 };
    },
    cuts: [0.5],
    sets: { corridor: true },
    labels: phases(['Ống zoom: máy đứng yên, khung chỉ được phóng to', 'Ống prime 28mm: muốn cận hơn phải đẩy máy, phối cảnh đổi theo']),
    watch: 'Hai cách đi tới cùng một cỡ cảnh cho hai hậu cảnh khác hẳn nhau.',
  },
  'tilt-shift': hold({ pos: [6, 9, 10], look: [0, 0.5, 0], lens: 35 }, 'Chỉ một dải ngang còn nét: cảnh thật trông như mô hình thu nhỏ.', {
    overlay: 'tiltshift',
    actors: TRIO,
  }),
  'lens-flare': {
    dur: 6,
    loop: 'pingpong',
    rig: (t) => fromHeight({ at: [0, 1.4, 0], h: 1.4, lens: 28, az: lerp(-16, 12, ease(t)), camY: 1.05 }),
    overlay: 'flare',
    light: { key: { az: 172, el: 13, i: 1.2, color: '#ffe2b0' }, fill: { az: 0, el: 20, i: 0.16 }, back: off, ambient: 0.6, sky: 'day', sun: true },
    watch: 'Nguồn sáng chiếu thẳng vào ống kính, để lại quầng và chuỗi đốm sáng trong khung.',
  },
  'deep-focus': hold({ pos: [-0.15, 1.55, 1.3], look: [-0.2, 1.35, -5], lens: 22 }, 'Ba lớp chiều sâu đều nét cùng lúc: mắt bạn tự chọn nhìn vào đâu.', {
    actors: DEPTH,
    sets: { corridor: true },
  }),
  'shallow-focus': hold({ ...frame({ at: [0.42, 1.62, 0], h: 0.5, lens: 85, az: -14 }), aperture: 1.4 }, 'Chỉ gương mặt còn nét; những người phía sau tan thành mảng nhoè.', {
    actors: DEPTH,
    sets: { corridor: true },
  }),
  'rack-focus': {
    dur: 2.4,
    loop: 'pingpong',
    rig: (t) => ({ pos: [0.95, 1.6, 1.9], look: [-0.15, 1.5, -1.6], lens: 75, aperture: 1.8, focus: lerp(1.98, 5.4, ease(t)) }),
    actors: DEPTH,
    sets: { corridor: true },
    watch: 'Điểm nét chuyển từ người gần sang người xa: sự chú ý bị dắt đi mà không cần cắt.',
  },
  'split-diopter': hold({ pos: [0.3, 1.62, 0.78], look: [-0.25, 1.5, -3], lens: 40 }, 'Nửa khung nét ở gần, nửa khung nét ở xa, giữa hai nửa là một đường nhoè.', {
    actors: DEPTH,
    sets: { corridor: true },
    overlay: 'diopter',
  }),
  'soft-focus': hold(frame({ at: face, h: 0.46, lens: 85, az: 14 }), 'Hình vẫn nét nhưng vùng sáng loang ra thành quầng mềm quanh gương mặt.', {
    overlay: 'softfocus',
    light: { key: { az: 30, el: 35, i: 0.9, soft: 8 }, fill: { az: -40, el: 10, i: 0.4 }, back: { az: 175, el: 40, i: 1.4 }, ambient: 0.5, sky: 'stage' },
  }),
  bokeh: hold({ ...frame({ at: face, h: 0.44, lens: 85, az: 12 }), aperture: 1.4 }, 'Những đốm đèn xa ngoài vùng nét nở thành đĩa sáng tròn.', {
    sets: { bokehLights: true, colonnade: false },
    light: { key: { az: 50, el: 30, i: 0.7, color: '#ffd9b0' }, fill: { az: -60, el: 10, i: 0.18, color: '#9db8ff' }, back: { az: 180, el: 40, i: 0.6 }, ambient: 0.1, sky: 'night' },
  }),

  /* ───────── Composition ───────── */
  'rule-of-thirds': hold(frame({ at: [-0.49, 1.39, 0], h: 1.6, lens: 40 }), 'Đôi mắt nằm trên giao điểm phần ba phía trên, khoảng trống dồn về một bên.', {
    overlay: 'thirds',
  }),
  'center-framing': hold(frame({ at: [0, 1.3, 0], h: 2.7, lens: 28 }), 'Nhân vật ở chính giữa, hai nửa khung soi gương nhau.', {
    overlay: 'center',
    sets: { corridor: true },
  }),
  'one-point-perspective': hold({ pos: [0, 1.45, 9], look: [0, 1.45, -30], lens: 18 }, 'Mọi đường thẳng chạy về một điểm tụ duy nhất ở tâm khung.', {
    overlay: 'vanishing',
    sets: { corridor: true },
    actors: () => ({ A: { x: 0, z: -3, ry: 0 } }),
  }),
  'leading-lines': hold({ pos: [1.5, 1.1, 8.5], look: [-0.2, 1.4, 0], lens: 24 }, 'Hai hàng cột là những mũi tên dẫn mắt thẳng tới nhân vật.', { sets: { corridor: true } }),
  'frame-within-frame': hold({ pos: [0, 1.5, 5.6], look: [0, 1.25, 0], lens: 35 }, 'Ô cửa tạo thành khung thứ hai bên trong khung hình, khoanh nhân vật lại.', {
    sets: { arch: true },
  }),
  'negative-space': hold(fromHeight({ at: [2.7, 2.7, 0], h: 6.2, lens: 35, camY: 0.9 }), 'Phần lớn khung hình để trống: khoảng trống nói thay nhân vật.', {
    sets: { colonnade: false },
  }),
  'headroom-lead-room': hold(frame({ at: [0.4, 1.6, 0], h: 0.64, lens: 65 }), 'Khoảng trống trên đỉnh đầu vừa đủ, và khung chừa chỗ về phía nhân vật đang nhìn.', {
    overlay: 'headroom',
    actors: () => ({ A: { x: 0, z: 0, ry: PI / 2 } }),
  }),
  'depth-staging': hold({ pos: [-0.3, 1.5, 1.7], look: [-0.2, 1.3, -5], lens: 28 }, 'Tiền cảnh, trung cảnh, hậu cảnh đều có người: khung hình có chiều sâu để mắt đi vào.', {
    actors: DEPTH,
    sets: { corridor: true },
  }),
  'golden-ratio': hold(frame({ at: [-0.35, 1.466, 0], h: 1.6, lens: 40 }), 'Đôi mắt rơi vào tâm xoắn ốc, nơi các đường chia theo tỉ lệ 1 : 1,618 gặp nhau.', { overlay: 'phi' }),
  'planimetric-composition': hold(frame({ at: [0, 1.25, 0], h: 2.6, lens: 50 }), 'Máy vuông góc với hàng cột; nhân vật dàn hàng ngang như trên một bức phù điêu.', {
    actors: () => ({ A: A0, B: { x: -1.3, z: 0, ry: 0 }, C: { x: 1.3, z: 0, ry: 0 } }),
  }),
  'diagonal-composition': hold({ pos: [4.6, 3.4, 5.6], look: [0, 0.9, 0.6], lens: 35 }, 'Các đường chính chạy chéo qua khung: hình tĩnh mà vẫn có đà.', {
    overlay: 'diagonal',
    actors: DUO,
  }),
  '180-degree-rule': {
    dur: 12,
    loop: 'hold',
    ...cutsOf([OTS_A, OTS_B, OTS_A, { pos: [-0.34, 1.62, -1.25], look: [0.08, 1.55, 2.2], lens: 65 }]),
    actors: DUO,
    axis: true,
    labels: phases(['A nhìn sang trái khung', 'B nhìn sang phải khung: hai người đối mặt nhau', 'A vẫn nhìn sang trái', ['Máy vượt trục: B cũng nhìn sang trái, như đang quay lưng lại A', 'warn']]),
    watch: 'Giữ máy ở một phía của đường nối hai nhân vật thì hướng nhìn luôn khớp.',
  },
  '30-degree-rule': {
    dur: 12,
    loop: 'hold',
    ...cutsOf([
      frame({ at: [0, 1.45, 0], h: 0.9, lens: 50, az: 10 }),
      frame({ at: [0, 1.45, 0], h: 0.9, lens: 50, az: 19 }),
      frame({ at: [0, 1.45, 0], h: 0.9, lens: 50, az: 10 }),
      frame({ at: [0, 1.56, 0], h: 0.6, lens: 65, az: 48 }),
    ]),
    labels: phases(['Khung gốc', ['Lệch 9°: hình giật như lỗi dựng', 'warn'], 'Khung gốc', 'Lệch 38° và đổi cỡ cảnh: cú cắt có chủ đích']),
    watch: 'Hai khung liền nhau phải khác nhau đủ nhiều, nếu không khán giả thấy hình bị nhảy.',
  },
  'aspect-ratio': hold(frame({ at: [0, 1.5, 0], h: 3.4, lens: 35, az: 16 }), 'Cùng một cảnh, mỗi tỉ lệ khung cắt ra một thế giới rộng hẹp khác nhau.', {
    overlay: 'chart',
    aspect: 1.37,
  }),

  /* ───────── Lighting ───────── */
  'three-point-lighting': lit(
    (t) => {
      const n = Math.floor(t * 3);
      return studio({
        key: { az: 44, el: 40, i: 1.1, soft: 3 },
        fill: { az: -45, el: 12, i: n >= 1 ? 0.36 : 0 },
        back: { az: 168, el: 48, i: n >= 2 ? 0.95 : 0 },
        ambient: 0.04,
      });
    },
    'Ba ngọn đèn lần lượt bật: key nặn khối, fill mở bóng, back tách nhân vật khỏi nền.',
    { dur: 9, labels: phases(['Chỉ có key light', 'Thêm fill light: bóng đổ dịu lại', 'Thêm back light: viền sáng tách người khỏi nền']) },
  ),
  'high-key-lighting': lit(
    { key: { az: 28, el: 35, i: 0.85, soft: 9 }, fill: { az: -35, el: 15, i: 0.7 }, back: { az: 170, el: 45, i: 0.45 }, ambient: 0.85, sky: 'white' },
    'Gần như không còn bóng tối: mọi thứ sáng đều, nhẹ nhõm.',
  ),
  'low-key-lighting': lit(
    studio({ key: { az: 72, el: 34, i: 1.25, soft: 1.5 }, back: { az: 205, el: 40, i: 0.22 }, ambient: 0.025 }),
    'Một nguồn sáng, không fill: phần lớn khung hình chìm trong bóng tối.',
  ),
  chiaroscuro: lit(studio({ key: { az: 98, el: 26, i: 1.6, soft: 0.8 }, ambient: 0.012 }), 'Sáng và tối cắt nhau thành mảng: ánh sáng trở thành chất liệu tạo hình.'),
  'rembrandt-lighting': lit(
    studio({ key: { az: 59, el: 45, i: 1.25, soft: 2 }, fill: { az: -50, el: 5, i: 0.07 }, ambient: 0.04 }),
    'Key cao 45° và lệch 45°: nửa mặt tối, chỉ còn một mảng sáng nhỏ trên gò má.',
  ),
  'butterfly-lighting': lit(
    studio({ key: { az: 14, el: 58, i: 1.25, soft: 3 }, fill: { az: 14, el: -25, i: 0.12 }, ambient: 0.05 }),
    'Key ngay trên trục máy, chiếu từ cao xuống: bóng nhỏ hình cánh bướm dưới mũi.',
  ),
  'split-lighting': lit(studio({ key: { az: 104, el: 8, i: 1.25, soft: 1.5 }, ambient: 0.025 }), 'Key vuông góc với trục máy: gương mặt chia đôi, nửa sáng nửa tối.'),
  'top-lighting': lit(studio({ key: { az: 14, el: 86, i: 1.4, soft: 2 }, ambient: 0.035 }), 'Đèn treo thẳng trên đỉnh đầu: hốc mắt chìm vào bóng, không ai đọc được ánh nhìn.'),
  'under-lighting': lit(studio({ key: { az: 14, el: -55, i: 1.1, soft: 1.5 }, ambient: 0.025 }), 'Sáng hắt từ dưới lên, ngược với mặt trời: gương mặt quen trở nên dị dạng.'),
  silhouette: lit({ key: off, fill: off, back: off, ambient: 0, sky: 'white' }, 'Nền sáng rực, người không được chiếu: chỉ còn hình bóng và đường viền.', {
    rig: still(frame({ at: [0, 1.0, 0], h: 2.4, lens: 40, az: 30 })),
  }),
  backlight: lit(studio({ key: { az: 30, el: 30, i: 0.12 }, back: { az: 172, el: 36, i: 1.7 }, ambient: 0.05 }), 'Đèn đặt sau lưng vẽ một viền sáng quanh tóc và vai, tách người khỏi nền tối.'),
  'practical-lighting': lit(
    { key: off, fill: { az: 40, el: 20, i: 0.05, color: '#8fa8ff' }, back: off, ambient: 0.05, sky: 'night', lamp: 1 },
    'Nguồn sáng nằm ngay trong khung: chiếc đèn bàn vừa là đạo cụ vừa là đèn.',
    {
      rig: still(frame({ at: [-0.42, 1.38, -0.2], h: 1.5, lens: 40, az: 20 })),
    },
  ),
  'natural-light': lit(
    { key: { az: 125, el: 38, i: 1.25, color: '#fff1d6', soft: 1.2 }, fill: off, back: off, ambient: 0.75, sky: 'day', sun: true },
    'Chỉ có mặt trời và bầu trời: bóng đổ cứng, vùng tối do trời xanh lấp.',
    { rig: still(frame({ at: [0, 1.25, 0], h: 2.0, lens: 40, az: 16, el: 4 })), sets: {} },
  ),
  'magic-hour': lit(
    { key: { az: 152, el: 6, i: 0.95, color: '#ffab5e', soft: 4 }, fill: off, back: off, ambient: 0.5, sky: 'dusk', sun: true },
    'Mặt trời sát đường chân trời: ánh sáng vàng, mềm, bóng đổ dài.',
    { rig: still(fromHeight({ at: [0, 1.3, 0], h: 2.3, lens: 35, az: -24, camY: 1.15 })), sets: {} },
  ),
  'motivated-lighting': lit(
    (t) => ({
      key: { az: -126, el: 12, i: t < 0.5 ? 0 : 0.85, color: '#ffbf7a', soft: 5 },
      fill: { az: 30, el: 20, i: 0.04, color: '#8fa8ff' },
      back: off,
      ambient: 0.05,
      sky: 'night',
      lamp: 0.55,
    }),
    'Đèn điện ảnh giấu ngoài khung, đặt cùng hướng và cùng màu với chiếc đèn bàn.',
    {
      rig: still(frame({ at: [-0.3, 1.42, -0.1], h: 1.25, lens: 40, az: -52 })),
      labels: phases(['Chỉ có đèn bàn: đúng nhưng thiếu sáng', 'Thêm đèn ngoài khung cùng hướng: khán giả vẫn tin đó là ánh đèn bàn']),
    },
  ),
  'hard-vs-soft-light': lit(
    (t) => ({
      key: { az: 58, el: 38, i: 1.15, soft: lerp(0.5, 16, ease(t)) },
      fill: { az: -50, el: 15, i: lerp(0.02, 0.3, ease(t)) },
      back: off,
      ambient: lerp(0.2, 0.5, ease(t)),
      sky: 'stage',
    }),
    'Cùng một hướng đèn: nguồn nhỏ cho bóng sắc mép, nguồn lớn cho bóng tan mềm.',
    { dur: 3.2, loop: 'pingpong', rig: still(frame({ at: [0, 1.05, 0], h: 2.5, lens: 40, az: 10, el: 10 })) },
  ),
  'day-for-night': lit(
    { key: { az: 150, el: 44, i: 1.2, color: '#fff1d6', soft: 1.2 }, fill: off, back: off, ambient: 0.7, sky: 'day' },
    'Quay giữa ban ngày, rồi hạ sáng và ngả xanh để thành đêm trăng.',
    {
      rig: still(frame({ at: [0, 1.25, 0], h: 2.2, lens: 40, az: 16, el: 4 })),
      sets: {},
      overlay: 'dayfornight',
      labels: phases(['Hình gốc quay lúc ban ngày', 'Sau chỉnh màu: thiếu sáng, ngả xanh, thành đêm']),
    },
  ),
  'colored-lighting': lit(
    {
      key: { az: 78, el: 20, i: 1.1, color: '#ff3ea5', soft: 3 },
      fill: { az: -72, el: 10, i: 0.9, color: '#19c8ff' },
      back: { az: 180, el: 40, i: 0.3, color: '#7a5cff' },
      ambient: 0.03,
      sky: 'night',
    },
    'Hai nguồn sáng hai màu đối nhau: màu của đèn thay cho lời thoại về tâm trạng.',
  ),
};

export const shotFor = (id: string): ShotDef | undefined => SHOTS[id];

/** The default static shot of the lab. */
export const LAB_BASE: RigState = fromHeight({ at: [0, BODY.chest, 0], h: 1.0, lens: 50, az: 14, camY: 1.55 });
