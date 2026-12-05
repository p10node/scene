import type { Person } from '../types';

export default {
  id: 'yasujiro-ozu',
  name: 'Yasujirō Ozu',
  roles: ['director'],
  born: 1903,
  died: 1963,
  country: 'Nhật Bản',
  tagline:
    'Máy đặt thấp ngang chiếu tatami, một ống kính 50mm, gần như không chuyển động: sự tiết chế biến đời thường thành nghi lễ.',
  summary:
    'Yasujirō Ozu làm việc gần như cả đời tại hãng Shochiku, khởi đầu bằng phim hài câm chịu ảnh hưởng Hollywood rồi gọt bỏ dần từng công cụ cho tới khi chỉ còn một hệ thống hình thức rất hẹp và rất riêng. Trong các phim cuối đời, từ Late Spring (1949) đến An Autumn Afternoon (1962), ông kể đi kể lại một chuyện: gia đình Nhật tan dần khi con cái lập gia đình và cha mẹ già đi. Ông là trụ cột của [[japanese-golden-age|thời hoàng kim điện ảnh Nhật]], nhưng đi theo hướng ngược hẳn với lối kể giàu động tác của [[akira-kurosawa|Kurosawa]].\n\nHệ thống ấy gồm vài quy tắc tự đặt. Máy luôn đặt thấp, cỡ tầm mắt người ngồi trên chiếu hoặc thấp hơn, trên chân máy chế riêng. Ông gần như chỉ dùng ống 50mm. Máy hầu như không lia, không đẩy; chuyển cảnh chỉ bằng cú cắt thẳng, bỏ hẳn mờ chồng và mờ dần. Khi quay thoại, ông không theo [[180-degree-rule|quy tắc 180 độ]] mà đặt máy quanh nhân vật trong một không gian 360 độ, để diễn viên nhìn gần như thẳng vào ống kính. Giữa các cảnh, ông chèn những khung hình tĩnh không người: ống khói, dây phơi, hành lang trống.\n\nSự lặp lại này không nhằm trang trí. Vì khung hình ổn định đến thế, một thay đổi rất nhỏ, một chiếc ghế trống hay một nụ cười gượng, trở thành biến cố. Các nhà nghiên cứu như David Bordwell và Paul Schrader coi Ozu là bằng chứng rằng có thể xây một ngôn ngữ điện ảnh trọn vẹn nằm ngoài quy ước dựng liên tục của Hollywood.',
  signature: [
    'Tatami shot: máy đặt cách sàn chưa tới một mét, ngang tầm mắt người ngồi quỳ trên chiếu, gần như không chúc không ngước. Trong Tokyo Story, cả gia đình được nhìn từ độ cao này dù họ đang ngồi, đứng hay đi.',
    'Pillow shot: giữa hai cảnh chèn vài khung hình tĩnh không người như ống khói, biển hiệu, dây phơi quần áo, ấm nước. Thuật ngữ do nhà phê bình Noël Burch đặt; chúng vừa chuyển cảnh vừa để cảm xúc lắng xuống.',
    'Phá trục 180 độ: khi quay thoại, máy nhảy qua trục và diễn viên nhìn gần như thẳng vào ống kính, nên hai người đối thoại trong Late Spring hay Tokyo Story trông như cùng quay về một hướng, khán giả ngồi giữa họ.',
    'Một ống kính, máy đứng yên: gần như toàn bộ phim cuối đời quay bằng ống 50mm trên chân máy cố định; Tokyo Story hầu như chỉ có một cú travelling.',
    'Tỉnh lược biến cố chính: đám cưới trong Late Spring không được quay, khán giả chỉ thấy căn nhà trước và sau đó. Sự kiện lớn bị bỏ qua, phần còn lại là dư âm.',
    'Điểm nhấn màu đỏ: từ khi chuyển sang phim màu với Equinox Flower (1958), ông thường đặt một vật màu đỏ như chiếc ấm nước vào các bố cục nội thất trầm.',
  ],
  techniques: [
    {
      id: 'static-shot',
      note: 'Khung hình tĩnh là mặc định; trong các phim màu cuối đời, máy gần như không còn chuyển động nào.',
    },
    {
      id: 'normal-lens',
      note: 'Ống 50mm cho mọi cỡ cảnh, giữ phối cảnh ổn định và không làm méo không gian nội thất Nhật.',
    },
    {
      id: 'knee-level',
      note: 'Độ cao máy rất thấp, thường dưới một mét, tạo nên tatami shot; khác góc thấp thông thường ở chỗ máy gần như không ngước lên.',
    },
    {
      id: '180-degree-rule',
      note: 'Ông cố ý không tuân theo: máy có thể đặt ở bất kỳ điểm nào trên vòng tròn quanh nhân vật, thường xoay theo bội số của 45 độ.',
    },
    {
      id: 'shot-reverse-shot',
      note: 'Quay thoại bằng các cảnh đơn chính diện, mỗi người nói gần như thẳng vào ống kính thay vì nhìn chếch qua vai người kia.',
    },
    {
      id: 'cutaway',
      note: 'Pillow shot là dạng cutaway không phục vụ cốt truyện: không gian trống, đồ vật, phong cảnh chen giữa các cảnh có người.',
    },
    {
      id: 'elliptical-editing',
      note: 'Bỏ qua các sự kiện kịch tính nhất như đám cưới hay cái chết, chỉ cho thấy trước và sau, nối bằng cú cắt thẳng.',
    },
    {
      id: 'frame-within-frame',
      note: 'Cửa lùa, vách shoji và hành lang nhà Nhật chia khung hình thành nhiều ô chữ nhật lồng nhau.',
    },
  ],
  keyFilms: [
    {
      film: 'I Was Born, But...',
      year: 1932,
      note: 'Phim câm về hai cậu bé phát hiện cha mình khúm núm trước sếp; cho thấy gốc hài kịch và những cú travelling ông sẽ từ bỏ về sau.',
    },
    {
      film: 'Late Spring',
      year: 1949,
      note: 'Mở đầu giai đoạn cuối và lần đầu Setsuko Hara đóng vai Noriko; khung hình chiếc bình trong quán trọ ở Kyoto là hình ảnh được tranh luận nhiều nhất trong phim Ozu.',
    },
    {
      film: 'Tokyo Story',
      year: 1953,
      note: 'Đôi vợ chồng già lên Tokyo thăm các con. Đứng đầu bình chọn của giới đạo diễn trên tạp chí Sight and Sound năm 2012.',
    },
    {
      film: 'Floating Weeds',
      year: 1959,
      note: 'Phim màu làm tại hãng Daiei với nhà quay phim [[kazuo-miyagawa|Kazuo Miyagawa]], làm lại từ một phim câm của chính ông.',
    },
    {
      film: 'Good Morning',
      year: 1959,
      note: 'Hài kịch màu về hai đứa trẻ tịnh khẩu để đòi mua ti vi; bố cục chính diện và điểm nhấn màu đỏ ở dạng tươi vui nhất.',
    },
    {
      film: 'An Autumn Afternoon',
      year: 1962,
      note: 'Phim cuối cùng, do Yuharu Atsuta quay: toàn bộ hệ thống hình thức ở dạng cô đọng nhất.',
    },
  ],
  schools: ['japanese-golden-age'],
  references: [
    { title: 'Ozu and the Poetics of Cinema', author: 'David Bordwell', year: 1988, kind: 'book' },
    { title: 'Ozu', author: 'Donald Richie', year: 1974, kind: 'book' },
    {
      title: 'Transcendental Style in Film: Ozu, Bresson, Dreyer',
      author: 'Paul Schrader',
      year: 1972,
      kind: 'book',
    },
    { title: 'Yasujirō Ozu', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Yasujir%C5%8D_Ozu' },
  ],
} satisfies Person;
