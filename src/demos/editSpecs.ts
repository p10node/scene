/** Illustration scripts for the editing and sound groups: storyboard-style frames + a timeline. */
import type { SoundId } from './audio';
import type { SoundClip } from './sound';

export interface Shot {
  bg: 'int' | 'ext' | 'night' | 'black' | 'white';
  who?: 'A' | 'B' | 'AB';
  size?: 'wide' | 'med' | 'close';
  /** Horizontal position, -1 … 1. */
  x?: number;
  /** Facing direction: -1 left, 1 right. */
  look?: number;
  icon?: 'match' | 'sun' | 'soup' | 'coffin' | 'toy' | 'clock' | 'door' | 'radio' | 'fin' | 'train';
  iconX?: number;
}
export interface Layer {
  shot: Shot;
  opacity?: number;
  wipe?: number;
  iris?: number;
  half?: 'L' | 'R';
}
export interface Clip {
  from: number;
  to: number;
  tag: string;
}
/** A clip on an audio track, and the recording it plays (src/demos/audio, see scripts/sounds.ts). */
export interface AudioClip extends SoundClip {
  track: number;
  label: string;
  kind: 'dialogue' | 'music' | 'fx' | 'room';
}
export interface View {
  layers: Layer[];
  black?: number;
  white?: number;
}
export interface EditSpec {
  dur: number;
  video: Clip[];
  video2?: Clip[];
  audio: AudioClip[];
  render: (t: number) => View;
  labels?: { from: number; to: number; text: string }[];
  watch: string;
}

type ShotFn = Shot | ((p: number) => Shot);
interface Seg {
  d: number;
  tag: string;
  shot: ShotFn;
  /** The kind of transition INTO this clip. */
  tr?: 'fade' | 'dissolve' | 'wipe' | 'iris' | 'dip';
  trDur?: number;
  label?: string;
}

const at = (s: ShotFn, p: number): Shot => (typeof s === 'function' ? s(p) : s);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function build(segs: Seg[], rest: Pick<EditSpec, 'watch'> & Partial<EditSpec>): EditSpec {
  const starts: number[] = [];
  let acc = 0;
  for (const s of segs) {
    starts.push(acc);
    acc += s.d;
  }
  const video = segs.map((s, i) => ({ from: starts[i], to: starts[i] + s.d, tag: s.tag }));
  const labels = segs.flatMap((s, i) => (s.label ? [{ from: starts[i], to: starts[i] + s.d, text: s.label }] : []));
  const render = (t: number): View => {
    let i = segs.length - 1;
    while (i > 0 && t < starts[i]) i--;
    const s = segs[i];
    const local = t - starts[i];
    const cur = at(s.shot, Math.min(1, local / s.d));
    const span = s.trDur ?? 1;
    if (!s.tr || i === 0 || local >= span) return { layers: [{ shot: cur }] };
    const k = local / span;
    const prev = at(segs[i - 1].shot, 1);
    if (s.tr === 'dissolve') return { layers: [{ shot: prev }, { shot: cur, opacity: k }] };
    if (s.tr === 'wipe') return { layers: [{ shot: prev }, { shot: cur, wipe: k }] };
    if (s.tr === 'iris') return k < 0.5 ? { layers: [{ shot: prev, iris: 1 - k * 2 }] } : { layers: [{ shot: cur, iris: (k - 0.5) * 2 }] };
    return k < 0.5 ? { layers: [{ shot: prev }], black: k * 2 } : { layers: [{ shot: cur }], black: (1 - k) * 2 };
  };
  return { dur: acc, video, audio: [], render, labels: labels.length ? labels : undefined, ...rest };
}

const int = (who: Shot['who'], size: Shot['size'], extra: Partial<Shot> = {}): Shot => ({ bg: 'int', who, size, ...extra });
const ext = (who: Shot['who'], size: Shot['size'], extra: Partial<Shot> = {}): Shot => ({ bg: 'ext', who, size, ...extra });
const night = (who: Shot['who'], size: Shot['size'], extra: Partial<Shot> = {}): Shot => ({ bg: 'night', who, size, ...extra });
const FACE: Shot = int('A', 'close');
/** Dialogue. voice-a (a man) and voice-b (a woman) hold separate phrases: voice-a at 0, 2.5 and 4.5 s, voice-b at 0, 5.5 and 7.5 s. */
const talk = (track: number, from: number, to: number, label: string, sound: SoundId, offset = 0): AudioClip => ({
  track,
  from,
  to,
  label,
  kind: 'dialogue',
  sound,
  offset,
});

export const EDIT_SPECS: Record<string, EditSpec> = {
  'standard-cut': build(
    [
      { d: 3, tag: 'A', shot: int('A', 'wide') },
      { d: 3, tag: 'B', shot: FACE },
    ],
    {
      // offset 1: the man is mid-sentence when the picture cuts at 3 s
      audio: [talk(0, 0, 6, 'Lời thoại chạy liền', 'talk', 1)],
      watch: 'Hình đổi tức thì từ khung này sang khung khác; âm thanh chạy liền nên mắt không thấy vấp.',
    },
  ),
  'jump-cut': build(
    [-0.55, -0.2, 0.15, 0.5].map((x, i) => ({ d: 1.3, tag: 'A', shot: int('A', 'med', { x }), label: i ? 'Cùng góc máy, mất một quãng thời gian' : 'Khung gốc' })),
    { watch: 'Nhân vật nhảy chỗ trong cùng một khung: thời gian bị cắt bỏ một cách lộ liễu.' },
  ),
  'match-cut': build(
    [
      { d: 3, tag: 'A', shot: { bg: 'black', icon: 'match' }, label: 'Ngọn lửa que diêm' },
      { d: 3, tag: 'B', shot: { bg: 'ext', icon: 'sun' }, label: 'Mặt trời trên sa mạc' },
    ],
    { watch: 'Hai hình tròn nằm đúng một chỗ trong khung: cú cắt nối hai thế giới bằng hình dạng.' },
  ),
  'cross-cutting': build(
    [2, 2, 1.4, 1.4, 0.9, 0.9, 0.6, 0.6].map((d, i) =>
      i % 2 === 0
        ? { d, tag: 'A', shot: (p: number) => ext('A', 'wide', { x: lerp(-0.8 + i * 0.15, -0.5 + i * 0.15, p) }), label: 'Tuyến 1: người đang chạy tới' }
        : { d, tag: 'B', shot: int('B', 'med', { x: -0.35, icon: 'clock' }), label: 'Tuyến 2: người đang chờ' },
    ),
    { watch: 'Hai hành động ở hai nơi được dựng xen kẽ; cú cắt càng lúc càng ngắn để đẩy hồi hộp.' },
  ),
  montage: build(
    [ext('A', 'wide', { x: -0.4 }), int('A', 'med'), { bg: 'int', icon: 'clock' } as Shot, ext('A', 'close'), { bg: 'ext', icon: 'sun' } as Shot, night('A', 'wide', { x: 0.3 })].map((shot, i) => ({
      d: 0.9,
      tag: 'ABCDEF'[i],
      shot,
    })),
    {
      audio: [{ track: 0, from: 0, to: 5.4, label: 'Một bản nhạc xuyên suốt', kind: 'music', sound: 'happy', fade: [0.01, 0.5] }],
      watch: 'Chuỗi hình ngắn nén nhiều ngày thành vài giây, được buộc lại bằng một bản nhạc.',
    },
  ),
  'kuleshov-effect': build(
    [
      { d: 1.6, tag: 'A', shot: FACE },
      { d: 1.6, tag: 'B', shot: { bg: 'int', icon: 'soup' }, label: 'Bát súp → khán giả đọc: đói' },
      { d: 1.6, tag: 'A', shot: FACE },
      { d: 1.6, tag: 'C', shot: { bg: 'night', icon: 'coffin' }, label: 'Quan tài → khán giả đọc: đau buồn' },
      { d: 1.6, tag: 'A', shot: FACE },
      { d: 1.6, tag: 'D', shot: { bg: 'int', icon: 'toy' }, label: 'Đồ chơi trẻ con → khán giả đọc: trìu mến' },
    ],
    { watch: 'Gương mặt không hề thay đổi; nghĩa của nó đổi theo hình đứng cạnh.' },
  ),
  'j-cut-l-cut': build(
    [
      { d: 3, tag: 'A', shot: int('A', 'close', { look: 1 }) },
      { d: 3, tag: 'B', shot: int('B', 'close', { look: -1 }) },
      { d: 3, tag: 'A', shot: int('A', 'close', { look: 1 }) },
    ],
    {
      audio: [talk(0, 0, 2.2, 'A nói', 'voice-a'), talk(1, 2.2, 7, 'B nói', 'voice-b'), talk(0, 7, 9, 'A nói', 'voice-a', 2.5)],
      labels: [
        { from: 2.2, to: 3, text: 'J-cut: tiếng của B đến trước hình B' },
        { from: 6, to: 7, text: 'L-cut: hình đã về A, tiếng B còn kéo dài' },
      ],
      watch: 'Điểm cắt tiếng lệch khỏi điểm cắt hình: nhìn hai rãnh trên dòng thời gian so le nhau.',
    },
  ),
  'smash-cut': build(
    [
      { d: 3.4, tag: 'A', shot: night('A', 'close') },
      { d: 2.6, tag: 'B', shot: { bg: 'white', who: 'A', size: 'wide', icon: 'train', iconX: 0.2 } },
    ],
    {
      audio: [
        { track: 0, from: 0, to: 3.4, label: 'Gần như im lặng', kind: 'room', sound: 'night', fade: [0.3, 0.01] },
        { track: 0, from: 3.4, to: 6, label: 'Tiếng động lớn', kind: 'fx', sound: 'train', fade: [0.005, 0.3] },
      ],
      watch: 'Từ tối và tĩnh sang sáng và ồn, không một nhịp chuyển: cú cắt như cái tát.',
    },
  ),
  'cutting-on-action': build(
    [
      { d: 2.2, tag: 'A', shot: (p) => int('A', 'med', { x: lerp(-0.75, 0, p) }) },
      { d: 2.2, tag: 'B', shot: (p) => int('A', 'wide', { x: lerp(0, 0.75, p) }) },
    ],
    { watch: 'Cú cắt rơi vào giữa một cử động: mắt bám theo chuyển động nên không thấy chỗ nối.' },
  ),
  'shot-reverse-shot': build(
    [0, 1, 2, 3].map((i) => ({
      d: 1.6,
      tag: i % 2 ? 'B' : 'A',
      shot: i % 2 ? int('B', 'close', { x: 0.12, look: -1 }) : int('A', 'close', { x: -0.12, look: 1 }),
    })),
    {
      audio: [talk(0, 0, 1.6, 'A', 'voice-a', 2.5), talk(1, 1.6, 3.2, 'B', 'voice-b', 5.5), talk(0, 3.2, 4.8, 'A', 'voice-a', 4.5), talk(1, 4.8, 6.4, 'B', 'voice-b', 7.5)],
      watch: 'Hai khung đối xứng luân phiên: A nhìn sang phải, B nhìn sang trái, như đang nhìn nhau.',
    },
  ),
  'eyeline-match': build(
    [
      { d: 2.2, tag: 'A', shot: int('A', 'close', { look: 1 }), label: 'Nhân vật nhìn ra ngoài khung' },
      { d: 2, tag: 'B', shot: { bg: 'int', icon: 'clock' }, label: 'Cắt sang thứ họ đang nhìn' },
      { d: 1.8, tag: 'A', shot: int('A', 'close', { look: 1 }) },
    ],
    { watch: 'Hướng mắt ở khung trước chỉ đường cho khung sau.' },
  ),
  fade: build(
    [
      { d: 2.6, tag: 'A', shot: int('A', 'wide') },
      { d: 4, tag: 'B', shot: night('B', 'wide', { x: 0.3 }), tr: 'fade', trDur: 2 },
    ],
    {
      labels: [{ from: 2.6, to: 4.6, text: 'Hình tối dần về đen rồi sáng dần lên' }],
      watch: 'Màn hình về đen như hạ màn sân khấu: một chương khép lại, chương khác mở ra.',
    },
  ),
  dissolve: build(
    [
      { d: 2.4, tag: 'A', shot: FACE },
      { d: 4, tag: 'B', shot: { bg: 'ext', icon: 'sun' }, tr: 'dissolve', trDur: 2 },
    ],
    {
      labels: [{ from: 2.4, to: 4.4, text: 'Hai hình chồng lên nhau trong chốc lát' }],
      watch: 'Hình cũ tan dần trong khi hình mới hiện dần: hai khoảnh khắc được nối bằng liên tưởng.',
    },
  ),
  wipe: build(
    [
      { d: 2.4, tag: 'A', shot: int('A', 'wide') },
      { d: 3.4, tag: 'B', shot: ext('B', 'wide'), tr: 'wipe', trDur: 1 },
    ],
    { watch: 'Hình mới đẩy hình cũ ra khỏi khung theo một đường thẳng, như lật trang sách.' },
  ),
  'iris-shot': build(
    [
      { d: 2.4, tag: 'A', shot: ext('A', 'wide') },
      { d: 4.2, tag: 'B', shot: int('B', 'med'), tr: 'iris', trDur: 2.2 },
    ],
    { watch: 'Một vòng tròn đen khép lại quanh nhân vật rồi mở ra ở cảnh sau.' },
  ),
  'invisible-cut': build(
    [
      { d: 3, tag: 'A', shot: (p) => int('A', 'med', { x: lerp(-0.7, 0.2, p) }) },
      { d: 3, tag: 'A', shot: (p) => ext('A', 'med', { x: lerp(0.2, 0.8, p) }), tr: 'dip', trDur: 0.5 },
    ],
    {
      labels: [{ from: 2.7, to: 3.6, text: 'Cú cắt giấu trong khoảnh khắc khung hình tối đen' }],
      watch: 'Hai đoạn quay khác nhau được nối ở một khung tối, khán giả tưởng là một cú máy liền.',
    },
  ),
  'freeze-frame': build([{ d: 6, tag: 'A', shot: (p) => ext('A', 'wide', { x: lerp(-0.7, 0.3, Math.min(p, 0.5) * 2) }) }], {
    labels: [{ from: 3, to: 6, text: 'Một khung hình được giữ lại: thời gian ngừng trôi' }],
    watch: 'Chuyển động dừng đột ngột ở một khung: khoảnh khắc thành bức ảnh.',
  }),
  'split-screen': {
    dur: 6,
    video: [{ from: 0, to: 6, tag: 'A' }],
    video2: [{ from: 0, to: 6, tag: 'B' }],
    audio: [talk(0, 0, 6, 'Cuộc gọi điện thoại', 'phone')],
    render: () => ({
      layers: [
        { shot: int('A', 'close', { look: 1 }), half: 'L' },
        { shot: night('B', 'close', { look: -1 }), half: 'R' },
      ],
    }),
    watch: 'Hai không gian cùng hiện trên một khung, cùng một lúc.',
  },
  'continuity-editing': build(
    [
      { d: 2, tag: 'A', shot: int('AB', 'wide'), label: 'Toàn cảnh xác lập không gian' },
      { d: 1.5, tag: 'B', shot: int('AB', 'med'), label: 'Vào gần hơn, giữ nguyên trục' },
      { d: 1.4, tag: 'C', shot: int('A', 'close', { x: -0.12, look: 1 }), label: 'Cận A' },
      { d: 1.4, tag: 'D', shot: int('B', 'close', { x: 0.12, look: -1 }), label: 'Cận B, hướng nhìn đối lại' },
      { d: 1.6, tag: 'A', shot: int('AB', 'wide'), label: 'Trở về toàn cảnh' },
    ],
    { audio: [talk(0, 0, 7.9, 'Thoại liền mạch qua mọi cú cắt', 'talk')], watch: 'Rộng trước, cận sau, hướng nhìn khớp nhau: khán giả luôn biết ai đang ở đâu.' },
  ),
  'axial-cut': build(
    [
      { d: 1.3, tag: 'A', shot: ext('A', 'wide') },
      { d: 1, tag: 'B', shot: ext('A', 'med') },
      { d: 2, tag: 'C', shot: ext('A', 'close') },
    ],
    { watch: 'Ba cú cắt nhảy thẳng vào theo đúng một trục: cảm giác bị giật về phía nhân vật.' },
  ),
  superimposition: {
    dur: 6,
    video: [{ from: 0, to: 6, tag: 'A' }],
    video2: [{ from: 0, to: 6, tag: 'B' }],
    audio: [],
    render: (t) => ({ layers: [{ shot: FACE }, { shot: { bg: 'ext', icon: 'sun' }, opacity: 0.25 + 0.3 * Math.sin((t / 6) * Math.PI) }] }),
    watch: 'Hai hình in chồng lên nhau và ở lại cùng lúc: ý nghĩ hiện ngay trên gương mặt.',
  },
  'elliptical-editing': build(
    [
      { d: 2, tag: 'A', shot: int('A', 'med', { x: -0.4, icon: 'door' }), label: 'Sáng: chuẩn bị ra khỏi nhà' },
      { d: 2, tag: 'B', shot: ext('A', 'wide', { x: 0.2 }), label: 'Trưa: đã ở ngoài đồng' },
      { d: 2, tag: 'C', shot: night('A', 'wide', { x: 0.5 }), label: 'Đêm: vẫn đang đi' },
    ],
    { watch: 'Những quãng đường bị bỏ hẳn; khán giả tự nối phần còn thiếu.' },
  ),

  /* ───────── Sound ───────── */
  'diegetic-sound': build([{ d: 6, tag: 'A', shot: int('A', 'med', { x: -0.4, icon: 'radio' }) }], {
    audio: [{ track: 0, from: 0, to: 6, label: 'Nhạc phát ra từ chiếc radio', kind: 'fx', sound: 'radio', fade: [0.2, 0.4] }],
    labels: [{ from: 0, to: 6, text: 'Nguồn âm nằm trong thế giới phim: nhân vật cũng nghe thấy' }],
    watch: 'Âm thanh có nguồn trong cảnh, dù nguồn đó có lọt vào khung hay không.',
  }),
  'non-diegetic-sound': build([{ d: 6, tag: 'A', shot: (p) => ext('A', 'wide', { x: lerp(-0.6, 0.6, p) }) }], {
    audio: [
      { track: 0, from: 0, to: 6, label: 'Tiếng gió, bước chân', kind: 'room', sound: 'walk', gain: 0.8, fade: [0.3, 0.4] },
      { track: 1, from: 0, to: 6, label: 'Nhạc nền', kind: 'music', sound: 'score', fade: [0.4, 0.6] },
    ],
    labels: [{ from: 0, to: 6, text: 'Rãnh nhạc này chỉ khán giả nghe được' }],
    watch: 'Nhạc nền đến từ bên ngoài câu chuyện: nhân vật không hề biết nó tồn tại.',
  }),
  'offscreen-sound': build(
    [
      { d: 3.6, tag: 'A', shot: int('A', 'close', { look: 1 }) },
      { d: 2.4, tag: 'B', shot: { bg: 'int', icon: 'door' } },
    ],
    {
      audio: [{ track: 0, from: 1, to: 4.4, label: 'Tiếng gõ cửa', kind: 'fx', sound: 'knock' }],
      labels: [
        { from: 1, to: 3.6, text: 'Âm đến trước: nguồn âm còn ở ngoài khung' },
        { from: 3.6, to: 6, text: 'Hình xác nhận điều tai đã nghe' },
      ],
      watch: 'Thứ ta chỉ nghe mà chưa thấy khiến không gian rộng hơn khung hình.',
    },
  ),
  'sound-bridge': build(
    [
      { d: 3, tag: 'A', shot: int('A', 'med') },
      { d: 3, tag: 'B', shot: { bg: 'ext', icon: 'train' } },
    ],
    {
      audio: [
        { track: 0, from: 0, to: 3, label: 'Tiếng phòng', kind: 'room', sound: 'room', fade: [0.3, 0.02] },
        { track: 1, from: 1.7, to: 6, label: 'Tiếng tàu hoả', kind: 'fx', sound: 'train', fade: [0.005, 0.5] },
      ],
      labels: [{ from: 1.7, to: 3, text: 'Âm của cảnh sau tràn sang cảnh trước' }],
      watch: 'Âm thanh bắc cầu qua cú cắt, kéo khán giả sang cảnh mới trước khi hình kịp đổi.',
    },
  ),
  'voice-over': build(
    [
      { d: 2, tag: 'A', shot: ext('A', 'wide', { x: -0.3 }) },
      { d: 2, tag: 'B', shot: { bg: 'int', icon: 'clock' } },
      { d: 2, tag: 'C', shot: night('A', 'med') },
    ],
    {
      audio: [{ track: 0, from: 0, to: 6, label: 'Tiếng hiện trường', kind: 'room', sound: 'country', fade: [0.3, 0.4] }, talk(1, 0.4, 5.6, 'Giọng kể', 'narrator')],
      labels: [{ from: 0.4, to: 5.6, text: 'Giọng nói không thuộc về cảnh nào trong hình' }],
      watch: 'Một giọng kể phủ lên nhiều cảnh, nói điều hình ảnh không tự nói được.',
    },
  ),
  leitmotif: build(
    [
      { d: 2, tag: 'A', shot: ext('A', 'wide', { x: -0.3 }) },
      { d: 1.6, tag: 'B', shot: { bg: 'ext', icon: 'fin' }, label: 'Nó xuất hiện: nét nhạc quen quay lại' },
      { d: 2, tag: 'A', shot: ext('A', 'med') },
      { d: 1.6, tag: 'B', shot: { bg: 'ext', icon: 'fin' }, label: 'Lần sau chỉ cần nghe nhạc là đủ sợ' },
    ],
    {
      audio: [
        { track: 0, from: 2, to: 3.6, label: 'Mô-típ', kind: 'music', sound: 'motif', fade: [0.01, 0.25] },
        { track: 0, from: 5.6, to: 7.2, label: 'Mô-típ', kind: 'music', sound: 'motif', fade: [0.01, 0.25] },
      ],
      watch: 'Một nét nhạc gắn với một nhân vật hay mối nguy, lặp lại mỗi khi nó có mặt.',
    },
  ),
  'contrapuntal-sound': build([{ d: 6, tag: 'A', shot: night('A', 'close') }], {
    audio: [{ track: 0, from: 0, to: 6, label: 'Một bản nhạc vui tươi', kind: 'music', sound: 'happy', fade: [0.01, 0.4] }],
    labels: [{ from: 0, to: 6, text: 'Hình u ám, nhạc tươi vui: hai lớp nghĩa cãi nhau' }],
    watch: 'Âm thanh nói ngược lại hình ảnh, và chính độ vênh đó tạo ra nghĩa thứ ba.',
  }),
  silence: build([{ d: 6.5, tag: 'A', shot: int('AB', 'med') }], {
    audio: [
      { track: 0, from: 0, to: 2.5, label: 'Thoại', kind: 'dialogue', sound: 'talk' },
      { track: 1, from: 0, to: 2.5, label: 'Tiếng phòng', kind: 'room', sound: 'room', fade: [0.2, 0.02] },
      { track: 1, from: 4.7, to: 6.5, label: 'Âm thanh trở lại', kind: 'fx', sound: 'thunder', fade: [0.005, 0.3] },
    ],
    labels: [{ from: 2.5, to: 4.7, text: 'Mọi âm thanh rút đi' }],
    watch: 'Khoảng trống trên cả hai rãnh tiếng: im lặng là một lựa chọn, không phải sự thiếu vắng.',
  }),
  foley: build([{ d: 6, tag: 'A', shot: (p) => ext('A', 'wide', { x: lerp(-0.8, 0.8, p) }) }], {
    // steps holds six footsteps, one every 0.5 s
    audio: Array.from({ length: 12 }, (_, i) => ({
      track: 0,
      from: i * 0.5 + 0.05,
      to: i * 0.5 + 0.38,
      label: '',
      kind: 'fx' as const,
      sound: 'steps' as const,
      offset: (i % 6) * 0.5,
      fade: [0.003, 0.06] as [number, number],
    })),
    labels: [{ from: 0, to: 6, text: 'Mỗi vạch là một tiếng bước chân thu lại trong phòng thu' }],
    watch: 'Tiếng động được diễn lại và đặt khớp từng khung với cử động trên hình.',
  }),
};
