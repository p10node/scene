/** The simulation of the Time group: the same scene, recorded and projected in several ways. */

export type TimeScene = 'runner' | 'splash' | 'sky' | 'glass' | 'wheel' | 'crowd';

export interface TimePanel {
  label: string;
  /** Projection rate on screen (frames/second). */
  fps?: number;
  /** How many times each shot frame is printed (step printing). */
  hold?: number;
  /** Shutter angle, degrees. */
  shutter?: number;
  /** Seconds of scene time per second of screen time; a function = speed that changes over time. */
  speed: number | ((t: number) => number);
  /** Scene time at the start. */
  offset?: number;
}

export interface TimeSpec {
  dur: number;
  scene: TimeScene;
  panels: TimePanel[];
  /** Draws the speed graph of the first panel. */
  graph?: boolean;
  labels?: { from: number; to: number; text: string }[];
  watch: string;
}

/** Piecewise-linear speed curve: [time, speed]. */
const ramp =
  (pts: [number, number][]) =>
  (t: number): number => {
    if (t <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) {
      const [t1, v1] = pts[i];
      const [t0, v0] = pts[i - 1];
      if (t <= t1) return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
    }
    return pts[pts.length - 1][1];
  };

export const TIME_SPECS: Record<string, TimeSpec> = {
  'slow-motion': {
    dur: 6,
    scene: 'splash',
    panels: [
      { label: 'Quay 24 · chiếu 24 (×1)', speed: 1 },
      { label: 'Quay 120 · chiếu 24 (×0,2)', speed: 0.2 },
    ],
    labels: [
      { from: 0, to: 2.6, text: 'Bên trái là tốc độ thật: giọt nước rơi rồi biến mất trước khi mắt kịp đọc.' },
      { from: 2.6, to: 6, text: 'Bên phải: quay 120 khung/giây, chiếu 24. Một giây thật kéo thành năm giây.' },
    ],
    watch: 'vương miện nước chỉ hiện ra ở bảng phải. Slow motion không làm cảnh “đẹp hơn”, nó cho mắt thời gian để đọc những gì vốn quá nhanh, và vì thế biến một khoảnh khắc thành sự kiện.',
  },
  'fast-motion': {
    dur: 8,
    scene: 'crowd',
    panels: [
      { label: 'Quay 24 · chiếu 24 (×1)', speed: 1 },
      { label: 'Quay 8 · chiếu 24 (×3)', speed: 3 },
    ],
    labels: [{ from: 0, to: 8, text: 'Quay chậm hơn tốc độ chiếu (undercrank): mọi chuyển động nhanh lên đúng bằng tỉ lệ.' }],
    watch: 'bước chân ở bảng phải trở nên giật và hối hả dù người đi vẫn giữ nhịp như cũ. Đây là lý do fast motion dễ gây cười (phim câm, Benny Hill) hoặc tạo cảm giác đời sống bị cuốn đi.',
  },
  'time-lapse': {
    dur: 10,
    scene: 'sky',
    panels: [
      { label: 'Thời gian thực', speed: 1 / 3600, offset: 13 },
      { label: '1 khung / 2 phút · chiếu 24', speed: 0.8, offset: 13 },
    ],
    labels: [
      { from: 0, to: 4, text: 'Mười giây thật: bầu trời bên trái gần như không nhúc nhích.' },
      { from: 4, to: 10, text: 'Cùng mười giây màn hình bên phải là tám tiếng: mây chạy, nắng tắt, đèn thành phố bật.' },
    ],
    watch: 'thứ time-lapse cho ta thấy là những chuyển động có thật nhưng quá chậm với mắt người: bóng nắng, mây, dòng xe, đèn. Đồng hồ góc dưới tính theo giờ cảnh.',
  },
  'speed-ramping': {
    dur: 5.54,
    scene: 'splash',
    graph: true,
    panels: [
      {
        label: 'Tốc độ đổi trong một cú máy',
        speed: ramp([
          [0, 1],
          [1.5, 1],
          [1.7, 0.12],
          [3.7, 0.12],
          [3.9, 1],
          [5.54, 1],
        ]),
      },
    ],
    labels: [
      { from: 0, to: 1.5, text: 'Tốc độ thường: ×1.' },
      { from: 1.5, to: 3.9, text: 'Ngay trước va chạm, tốc độ hãm xuống ×0,12 rồi giữ.' },
      { from: 3.9, to: 5.54, text: 'Khoảnh khắc qua, tốc độ bật lại ×1.' },
    ],
    watch:
      'đường cong dưới khung hình. Speed ramp là slow motion được “định giờ”: người dựng chọn đúng khung hình để hãm và nhả, thường để nhấn một cú đấm, một bước nhảy hoặc một giọt nước chạm mặt.',
  },
  'step-printing': {
    dur: 6,
    scene: 'runner',
    panels: [
      { label: '24 khung · màn trập 180°', speed: 1 },
      { label: 'Quay 8 · màn trập 360° · in lặp ×3', speed: 1, hold: 3, shutter: 360 },
    ],
    labels: [{ from: 0, to: 6, text: 'Cùng tốc độ di chuyển, nhưng bên phải mỗi khung quay được in ba lần và nhoè dài.' }],
    watch:
      'dải khung phía dưới: ở bảng phải, cứ ba khung chiếu mới có một khung mới (ô sáng). Kết quả là chuyển động vừa giật vừa nhoè, như ký ức chạy qua. Đó là chất hình của những cảnh rượt đuổi trong phim Vương Gia Vệ.',
  },
  'reverse-motion': {
    dur: 4,
    scene: 'glass',
    panels: [
      { label: 'Chiều quay', speed: 1 },
      { label: 'Chiếu ngược', speed: -1, offset: 4 },
    ],
    labels: [{ from: 0, to: 4, text: 'Cùng một đoạn phim: trái chiếu xuôi, phải chiếu ngược từ khung cuối về khung đầu.' }],
    watch:
      'trọng lực ở bảng phải bị đảo: mảnh vỡ bay lên ghép lại thành chiếc bình. Mắt nhận ra ngay vì vật lý ngược chiều, nên reverse motion hợp với cảnh hài, giấc mơ, hồi tưởng hoặc kể chuyện ngược dòng.',
  },
  'frame-rate': {
    dur: 8,
    scene: 'wheel',
    panels: [
      { label: '12 khung/giây', fps: 12, speed: 1 },
      { label: '24 khung/giây', fps: 24, speed: 1 },
      { label: '60 khung/giây', fps: 60, speed: 1 },
    ],
    labels: [{ from: 0, to: 8, text: 'Bánh xe quay nhanh dần. Mỗi bảng lấy mẫu chuyển động ở một tốc độ khung khác nhau.' }],
    watch:
      'khoảng giây thứ 3,5 bánh xe ở bảng 12 khung như đứng yên, rồi quay ngược; bảng 24 khung bị như vậy ở cuối đoạn. Đó là hiệu ứng bánh xe ngựa (wagon-wheel). Tốc độ khung càng cao thì chuyển động càng mượt nhưng càng mất chất “điện ảnh” quen thuộc của 24 khung.',
  },
  'shutter-angle': {
    dur: 6,
    scene: 'runner',
    panels: [
      { label: 'Màn trập 45°', shutter: 45, speed: 1 },
      { label: 'Màn trập 180°', shutter: 180, speed: 1 },
      { label: 'Màn trập 360°', shutter: 360, speed: 1 },
    ],
    labels: [{ from: 0, to: 6, text: 'Cả ba đều 24 khung/giây; chỉ khác thời gian phơi sáng mỗi khung.' }],
    watch: 'tay chân người chạy. 45° cho từng khung sắc lạnh, chuyển động giật cục kiểu chiến trường (Saving Private Ryan); 180° là chuẩn mắt người quen; 360° nhoè dài, mềm, như say hoặc mơ.',
  },
};
