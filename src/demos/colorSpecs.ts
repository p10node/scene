/** The simulation of the Colour group: one set, two grades, compared with a wipe bar as in a grading suite. */

export interface Pal {
  sky: string;
  sky2: string;
  wall: string;
  wallShade: string;
  floor: string;
  table: string;
  skin: string;
  hair: string;
  shirtA: string;
  shirtB: string;
  lamp: string;
  accent: string;
  frame: string;
}

export interface Grade {
  /** Saturation, 1 = unchanged. */
  sat?: number;
  /** Contrast around middle grey, 1 = unchanged. */
  contrast?: number;
  /** Lifts or lowers the shadows (−0.2…0.2). */
  lift?: number;
  /** Temperature: + warm, − cool (−1…1). */
  temp?: number;
  /** Green/magenta tint: + green, − magenta. */
  tint?: number;
}

export interface ColorSide {
  label: string;
  pal?: Partial<Pal>;
  grade?: Grade;
  /** Turns everything grey except the patches that are kept. */
  keep?: (keyof Pal)[];
}

export interface ColorSpec {
  before: ColorSide;
  after: ColorSide;
  wheel: { hues: number[]; kind: string; spread?: number };
  strips: { name: string; colors: string[]; note: string }[];
  watch: string;
}

export const BASE_PAL: Pal = {
  sky: '#9fb7cf',
  sky2: '#d9dfe3',
  wall: '#a8a197',
  wallShade: '#7d776f',
  floor: '#6b625a',
  table: '#5a4636',
  skin: '#c29682',
  hair: '#3a2a22',
  shirtA: '#b07a4a',
  shirtB: '#5f6b8a',
  lamp: '#f2d9a6',
  accent: '#b8443c',
  frame: '#544e48',
};

const FLAT: Grade = { sat: 0.55, contrast: 0.68, lift: 0.07 };

export const COLOR_SPECS: Record<string, ColorSpec> = {
  'color-grading': {
    before: { label: 'Log từ máy', grade: FLAT },
    after: { label: 'Sau grade', grade: { sat: 1.08, contrast: 1.16, temp: 0.18, lift: -0.02 } },
    wheel: { hues: [28, 205], kind: 'Lift · Gamma · Gain' },
    strips: [
      { name: 'Log', colors: ['#5a5753', '#77736d', '#8f8a83', '#a39d95', '#b5afa7'], note: 'Hình log phẳng, xám, giữ nhiều dải sáng nhất để còn chỗ chỉnh.' },
      { name: 'Chuẩn hoá Rec.709', colors: ['#24211f', '#5a524b', '#8a7e72', '#bfae9c', '#e6d8c6'], note: 'Bước kỹ thuật: trả tương phản và màu về đúng chuẩn hiển thị.' },
      { name: 'Grade sáng tạo', colors: ['#1d2a2e', '#3f5052', '#9a7a5c', '#d9a77a', '#f1dcc0'], note: 'Bước kể chuyện: bóng tối hơi lạnh, da và vùng sáng ấm.' },
    ],
    watch:
      'kéo thanh gạt để so. Bên trái là hình gần như máy ghi lại, phẳng và xám; bên phải là cùng khung hình sau khi chỉnh tương phản, độ bão hoà và đẩy ấm vùng sáng. Không có pixel nào được vẽ thêm, chỉ có quan hệ giữa các màu thay đổi.',
  },
  'color-temperature': {
    before: { label: 'Cân 5600K', grade: { temp: 0.55 } },
    after: { label: 'Cân 3200K', grade: { temp: -0.55 } },
    wheel: { hues: [32, 212], kind: 'Ấm ↔ lạnh', spread: 18 },
    strips: [
      {
        name: 'Thang Kelvin',
        colors: ['#ff8a1f', '#ffa957', '#ffbb7a', '#fff1e0', '#f4f4ff', '#c9d8ff'],
        note: 'nến 1900K, bóng gia dụng 2700K, tungsten 3200K, ban ngày 5600K, trời âm u 6500K, bóng râm trời xanh 10000K.',
      },
      { name: 'Ánh sáng trộn', colors: ['#ffbb7a', '#ffbb7a', '#f6f1ea', '#c9d8ff', '#c9d8ff'], note: 'Đèn trong nhà và trời ngoài cửa sổ lệch nhau khoảng 2400K: chỉ một bên có thể trắng.' },
    ],
    watch:
      'chiếc đèn bàn và khung cửa sổ. Cân trắng theo ánh ngày (5600K) thì đèn sợi đốt ngả cam ấm; cân theo đèn tungsten (3200K) thì ánh trời ngoài cửa sổ ngả xanh lạnh. Người quay chọn bên nào trung tính, bên kia trở thành cảm xúc.',
  },
  'monochromatic-color': {
    before: { label: 'Màu tự nhiên' },
    after: {
      label: 'Đơn sắc lam',
      pal: {
        sky: '#7f9fc4',
        sky2: '#b9cbe0',
        wall: '#4d6585',
        wallShade: '#334862',
        floor: '#2a3a52',
        table: '#1f2c40',
        shirtA: '#6f8fbf',
        shirtB: '#2d4466',
        lamp: '#d4e2f4',
        accent: '#9bb8e0',
        frame: '#22324a',
        skin: '#a9b4c6',
        hair: '#18202c',
      },
      grade: { contrast: 1.05 },
    },
    wheel: { hues: [214], kind: 'Một sắc độ', spread: 10 },
    strips: [
      {
        name: 'Một sắc, nhiều độ sáng',
        colors: ['#121a26', '#22324a', '#3e5778', '#6f8fbf', '#b9cbe0', '#e4ecf6'],
        note: 'Đơn sắc không phải đen trắng: chỉ một sắc độ, đổi độ sáng và độ đậm để tách lớp.',
      },
    ],
    watch:
      'không gian bên phải gom về một sắc lam. Khi mọi thứ cùng màu, mắt đọc hình bằng độ sáng và hình khối, còn cảm xúc thì bị “nhuộm” đồng loạt: lam cho cô đơn, lạnh lẽo; lục cho thế giới ảo (The Matrix).',
  },
  'complementary-color': {
    before: { label: 'Màu tự nhiên' },
    after: {
      label: 'Bổ túc cam · lam',
      pal: { wall: '#2f5f73', wallShade: '#1f4152', floor: '#1d3440', sky: '#284a63', sky2: '#4f7a92', shirtA: '#e07a2c', shirtB: '#3b6fa5', lamp: '#ffb066', accent: '#ff8a3d', table: '#5a3a24' },
    },
    wheel: { hues: [26, 206], kind: 'Bổ túc (180°)' },
    strips: [
      { name: 'Cam · lam', colors: ['#e07a2c', '#ffb066', '#2f5f73', '#1f4152'], note: 'Hai màu đối diện trên vòng màu: cạnh nhau thì cả hai cùng rực hơn.' },
      { name: 'Đỏ · lục', colors: ['#b8443c', '#e07a6e', '#3f7f5a', '#24533a'], note: 'Cặp kinh điển cho xung đột và căng thẳng.' },
      { name: 'Vàng · tím', colors: ['#e7c71f', '#f3df7a', '#5e3c6c', '#3a2446'], note: '' },
    ],
    watch: 'người mặc áo cam nổi bật ngay trên nền lam. Màu bổ túc tạo tương phản mạnh nhất mà vẫn hài hoà, nên hay dùng để tách nhân vật khỏi bối cảnh hoặc đặt hai phe đối nghịch cạnh nhau.',
  },
  'analogous-color': {
    before: { label: 'Màu tự nhiên' },
    after: {
      label: 'Tương đồng vàng · cam · đỏ',
      pal: {
        wall: '#c98f45',
        wallShade: '#9a6430',
        floor: '#6e3f22',
        sky: '#e8b25e',
        sky2: '#f6d79a',
        shirtA: '#c4502c',
        shirtB: '#a8742a',
        lamp: '#ffd889',
        accent: '#d9652e',
        table: '#5a2e1a',
        frame: '#6e3f22',
      },
      grade: { contrast: 1.05 },
    },
    wheel: { hues: [14, 34, 50], kind: 'Tương đồng (kề nhau)' },
    strips: [
      { name: 'Ấm', colors: ['#c4502c', '#d9652e', '#e8913a', '#e8b25e', '#f6d79a'], note: 'Ba đến năm màu kề nhau trên vòng màu: êm, liền mạch, ít va chạm.' },
      { name: 'Lạnh', colors: ['#2e6a5e', '#2f7f86', '#3a7fa8', '#4a6db0', '#5e5aa6'], note: '' },
    ],
    watch: 'bên phải không có màu nào “đánh nhau”. Bảng tương đồng tạo cảm giác thống nhất, ấm cúng hoặc hoài niệm; muốn nhấn điểm nào, người làm phim thường để lọt một màu đối lập nhỏ.',
  },
  'triadic-color': {
    before: { label: 'Màu tự nhiên' },
    after: {
      label: 'Bộ ba đỏ · lục · lam',
      pal: { wall: '#3c6e9e', wallShade: '#2a5079', shirtA: '#c7372f', shirtB: '#3f8f4a', lamp: '#ffe08a', accent: '#c7372f', floor: '#2b3d55', table: '#7a5a2a', sky: '#86b6d8', sky2: '#cfe2ee' },
      grade: { sat: 1.05 },
    },
    wheel: { hues: [4, 124, 244], kind: 'Bộ ba (120°)' },
    strips: [
      { name: 'Đỏ · lục · lam', colors: ['#c7372f', '#3f8f4a', '#3c6e9e'], note: 'Ba màu cách đều nhau 120°: rộn ràng, nhiều năng lượng.' },
      { name: 'Cam · tím · lục lam', colors: ['#e0782c', '#7a4a9e', '#2f9a8a'], note: 'Thường để một màu làm chủ, hai màu còn lại làm điểm nhấn.' },
    ],
    watch:
      'ba mảng màu cân bằng nhau trong khung. Bảng bộ ba khó điều khiển hơn bổ túc: nếu cả ba cùng đậm, khung hình trông như truyện tranh hoặc phim thiếu nhi; nếu hạ bão hoà, nó thành một thế giới sắc nét và có chủ ý.',
  },
  'teal-and-orange': {
    before: { label: 'Màu tự nhiên' },
    after: {
      label: 'Teal & orange',
      pal: {
        wall: '#2e6066',
        wallShade: '#1c4045',
        floor: '#183238',
        sky: '#3c7a80',
        sky2: '#77aaa8',
        shirtB: '#24505a',
        shirtA: '#6b4a3a',
        skin: '#d99a6e',
        lamp: '#ffb36b',
        table: '#3b2a22',
        frame: '#163035',
      },
      grade: { contrast: 1.12, sat: 1.05 },
    },
    wheel: { hues: [26, 186], kind: 'Da cam · nền lục lam' },
    strips: [
      { name: 'Da người', colors: ['#8a5a3c', '#b8784e', '#d99a6e', '#f0c29a'], note: 'Màu da nằm tự nhiên trong vùng cam, nên grade đẩy nền về phía ngược lại.' },
      { name: 'Bóng và nền', colors: ['#0f2226', '#183238', '#2e6066', '#3c7a80', '#77aaa8'], note: 'Bóng tối và nền ngả lục lam để da “bật” ra.' },
    ],
    watch:
      'gương mặt bên phải nổi hẳn khỏi nền. Đây là bảng bổ túc được công nghiệp hoá sau khi DI phổ biến (khoảng 2000): hiệu quả cho phim hành động, nhưng dùng tràn lan thì mọi phim trông giống nhau.',
  },
  'black-and-white': {
    before: { label: 'Màu' },
    after: { label: 'Đen trắng', grade: { sat: 0, contrast: 1.18 } },
    wheel: { hues: [0, 120], kind: 'Màu → độ sáng', spread: 6 },
    strips: [
      {
        name: 'Đỏ và lục cùng độ sáng',
        colors: ['#b8443c', '#5f8f4a', '#777777', '#777777'],
        note: 'Hai màu khác hẳn nhau có thể thành cùng một sắc xám. Quay đen trắng phải nghĩ bằng độ sáng, không bằng màu.',
      },
      { name: 'Kính lọc vàng · cam · đỏ', colors: ['#e7c71f', '#e07a2c', '#b8443c'], note: 'Kính lọc màu khi quay đen trắng làm trời xanh tối lại và mây nổi lên.' },
    ],
    watch: 'chiếc bình đỏ và tường xám gần như hoà vào nhau ở bên phải. Bỏ màu đi, khung hình chỉ còn ánh sáng, bóng đổ và hình khối, nên ánh sáng phải làm hết việc tách lớp mà màu vốn làm.',
  },
  technicolor: {
    before: { label: 'Màu tự nhiên' },
    after: {
      label: 'Technicolor ba dải',
      pal: {
        shirtA: '#d42a2a',
        shirtB: '#1f4fb0',
        accent: '#e8c21a',
        wall: '#3f7a5a',
        wallShade: '#2a5a40',
        sky: '#3f8ee0',
        sky2: '#9ccaf0',
        lamp: '#ffe066',
        skin: '#e0a082',
        floor: '#5a3a2a',
        table: '#7a2a1e',
      },
      grade: { sat: 1.35, contrast: 1.12 },
    },
    wheel: { hues: [0, 120, 240], kind: 'Ba bản tách R · G · B' },
    strips: [
      { name: 'Ba âm bản tách màu', colors: ['#c8483c', '#4a9a5a', '#4a6ac8'], note: 'Máy quay ba dải ghi đồng thời ba âm bản đen trắng qua kính lọc đỏ, lục, lam; màu được in lại bằng thuốc nhuộm.' },
      { name: 'Màu bão hoà đặc trưng', colors: ['#d42a2a', '#e8c21a', '#1f4fb0', '#3f7a5a'], note: 'Đỏ thẫm, vàng đậm, lam sâu: rực hơn đời thực một cách có chủ ý.' },
    ],
    watch: 'màu áo bên phải đậm đặc như sơn. Technicolor ba dải không cố tái hiện màu thật mà tạo một thế giới màu lý tưởng, gắn với nhạc kịch và phim phiêu lưu thập niên 1930–1950.',
  },
  'bleach-bypass': {
    before: { label: 'Tráng rửa thường' },
    after: { label: 'Bleach bypass', grade: { sat: 0.42, contrast: 1.5, lift: -0.04, temp: -0.12 } },
    wheel: { hues: [200], kind: 'Bỏ bước tẩy bạc', spread: 30 },
    strips: [
      { name: 'Lớp bạc giữ lại', colors: ['#121212', '#3a3a3a', '#7a7a7a', '#cfcfcf'], note: 'Bỏ qua bước tẩy, bạc ở lại trên phim như một lớp đen trắng chồng lên lớp màu.' },
      { name: 'Kết quả', colors: ['#1a1d1e', '#3e4648', '#7e8584', '#c6c2b8'], note: 'Màu bạc đi, tương phản gắt, vùng tối đặc, vùng sáng cháy cứng.' },
    ],
    watch: 'màu bên phải bạc hẳn nhưng tương phản lại gắt hơn. Đó là chất hình kim loại, khô khốc của phim chiến tranh và phim về thế giới tàn khốc, nơi màu sắc tươi tắn sẽ là lời nói dối.',
  },
  'selective-color': {
    before: { label: 'Màu đầy đủ' },
    after: { label: 'Chỉ giữ màu đỏ', keep: ['accent'], grade: { contrast: 1.12 } },
    wheel: { hues: [4], kind: 'Một màu được giữ', spread: 12 },
    strips: [
      {
        name: 'Một điểm màu trên nền xám',
        colors: ['#2a2a2a', '#5a5a5a', '#8a8a8a', '#b8443c', '#b5b5b5'],
        note: 'Màu duy nhất còn lại trở thành ký hiệu: mắt khán giả bị kéo về nó trong mọi khung.',
      },
    ],
    watch: 'chiếc bình đỏ là thứ duy nhất còn màu. Thủ pháp này mạnh vì hiếm: nó biến một vật thành biểu tượng (chiếc áo khoác đỏ trong Schindler’s List). Dùng nhiều lần, nó thành mánh.',
  },
  'color-symbolism': {
    before: { label: 'Trung tính' },
    after: {
      label: 'Màu mang nghĩa',
      pal: { accent: '#d02a2a', shirtA: '#b02424', wall: '#4a5a52', wallShade: '#34403a', lamp: '#ffd6a0', shirtB: '#5a6a62' },
      grade: { contrast: 1.08, sat: 0.92 },
    },
    wheel: { hues: [0, 50, 130, 220, 285], kind: 'Bảng nghĩa (theo ngữ cảnh)' },
    strips: [
      { name: 'Đỏ', colors: ['#d02a2a'], note: 'Đam mê, bạo lực, nguy hiểm, cảnh báo.' },
      { name: 'Vàng', colors: ['#e7c71f'], note: 'Ấm áp, hoài niệm, hoặc bệnh hoạn, bất an.' },
      { name: 'Lục', colors: ['#3f8f4a'], note: 'Thiên nhiên, hoặc độc hại, siêu nhiên, ghen tuông.' },
      { name: 'Lam', colors: ['#3c6e9e'], note: 'Lạnh lẽo, cô đơn, bình tĩnh, nỗi buồn.' },
      { name: 'Tím', colors: ['#6e3c8c'], note: 'Quyền lực, bí ẩn, tang tóc, điều phi thực.' },
    ],
    watch:
      'nghĩa của màu không cố định: nó được xây dựng trong chính bộ phim. Một màu lặp lại gắn với một nhân vật hoặc một ý (đỏ cho thế giới người chết trong The Sixth Sense) dần trở thành ngôn ngữ riêng mà khán giả học được mà không cần ai giải thích.',
  },
};
