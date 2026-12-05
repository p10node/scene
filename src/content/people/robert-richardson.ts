import type { Person } from '../types';

export default {
  id: 'robert-richardson',
  name: 'Robert Richardson',
  roles: ['cinematographer'],
  born: 1955,
  country: 'Mỹ',
  tagline:
    'Ánh sáng đổ thẳng từ trên xuống thành vầng trắng quanh tóc và vai: dư sáng có chủ đích, gắt và đầy kịch tính.',
  summary:
    'Robert Richardson (sinh năm 1955 tại Massachusetts) bước vào phim truyện qua Oliver Stone, quay liên tiếp các phim của ông từ Salvador và Platoon (1986) tới U Turn (1997), trong đó JFK (1991) mang về giải Oscar đầu tiên. Từ Casino (1995), ông thành cộng sự chính của [[martin-scorsese|Martin Scorsese]] và đoạt thêm hai Oscar với The Aviator (2004) và Hugo (2011); từ Kill Bill (2003), ông quay hầu hết phim của [[quentin-tarantino|Quentin Tarantino]].\n\nDấu ấn dễ nhận nhất của Richardson là [[top-lighting|ánh sáng từ trên]] cứng và dư sáng, tạo một vầng trắng quanh tóc và vai diễn viên cùng những mảng sáng loá trên mặt bàn. Ông không ngại để ánh sáng lộ ra như một yếu tố phong cách thay vì giả vờ tự nhiên, và kết hợp nó với tương phản mạnh, khói và nguồn sáng ngược.\n\nRichardson cũng nổi tiếng vì trộn và đổi chất liệu hình ảnh: JFK và Natural Born Killers (1994) đan xen phim 35mm màu, đen trắng, 16mm, Super 8 và video; The Aviator mô phỏng bằng kỹ thuật số các giai đoạn của [[technicolor]]; The Hateful Eight (2015) hồi sinh định dạng Ultra Panavision 70 với [[aspect-ratio|tỉ lệ khung]] 2.76:1.',
  signature: [
    'Vầng sáng trên đầu: đèn cứng đặt cao gần thẳng trên diễn viên và để dư sáng rõ rệt, tạo viền trắng chói quanh tóc và vai trong Casino (1995) và Kill Bill: Volume 1 (2003).',
    'Trộn chất liệu: JFK (1991) đan xen 35mm màu, đen trắng, 16mm và những khung hình dựng lại theo phim Zapruder, khiến ranh giới giữa tư liệu và tái hiện trở nên mờ đi.',
    'Mô phỏng lịch sử màu: The Aviator (2004) dùng digital intermediate để phần đầu phim mang màu Technicolor hai màu, trời xanh ngả lục và không có xanh lam thật, rồi chuyển sang dáng vẻ Technicolor ba màu cho các năm sau.',
    'Màn ảnh cực rộng: The Hateful Eight (2015) quay bằng ống kính Ultra Panavision 70 trên phim 65mm, dùng khổ 2.76:1 cho cả nội cảnh chật hẹp của quán trọ giữa bão tuyết.',
    'Đổi phong cách giữa cảnh: trận đấu ở House of Blue Leaves trong Kill Bill: Volume 1 chuyển sang đen trắng rồi thành bóng đen trên nền xanh lam, mỗi đoạn một kiểu ánh sáng.',
  ],
  techniques: [
    {
      id: 'top-lighting',
      note: 'Đèn cứng đặt cao gần thẳng đứng là chữ ký của ông, thường mạnh hơn key light, để lại vầng sáng trên tóc và bóng sâu ở hốc mắt.',
    },
    {
      id: 'backlight',
      note: 'Ánh sáng ngược và từ trên thường áp đảo ánh sáng chính diện, đẩy nhân vật nổi hẳn khỏi nền tối và khói.',
    },
    {
      id: 'technicolor',
      note: 'The Aviator tái hiện bằng hậu kỳ số màu Technicolor hai màu rồi ba màu, để hình ảnh già đi và trẻ lại theo đúng thời kỳ câu chuyện.',
    },
    {
      id: 'black-and-white',
      note: 'Chuyển giữa màu và đen trắng trong cùng phim, như JFK, Natural Born Killers và Kill Bill, để đổi giọng kể hoặc đánh dấu ký ức.',
    },
    {
      id: 'aspect-ratio',
      note: 'The Hateful Eight dùng khổ 2.76:1, một trong những khổ rộng nhất từng được dùng, cho câu chuyện phần lớn diễn ra trong một căn phòng.',
    },
    {
      id: 'anamorphic-lens',
      note: 'Ultra Panavision 70 dùng ống anamorphic hệ số nén 1.25x trên phim 65mm, cho khung hình cực rộng mà vẫn giữ độ chi tiết cao.',
    },
    {
      id: 'handheld',
      note: 'Platoon và các phim chiến tranh, chính trị với Oliver Stone dùng máy bám sát người trong cuộc để tạo cảm giác phóng sự.',
    },
  ],
  keyFilms: [
    {
      film: 'Platoon',
      year: 1986,
      director: 'Oliver Stone',
      note: 'Quay ở Philippines, máy bám sát người lính trong rừng rậm; một trong hai phim năm 1986 mở đầu hợp tác với Stone.',
    },
    {
      film: 'JFK',
      year: 1991,
      director: 'Oliver Stone',
      note: 'Giải Oscar đầu tiên. Trộn nhiều định dạng phim, màu và đen trắng để dựng một cuộc điều tra vừa như tư liệu vừa như giả thuyết.',
    },
    {
      film: 'Natural Born Killers',
      year: 1994,
      director: 'Oliver Stone',
      note: 'Hỗn hợp 35mm, 16mm, Super 8, video, đen trắng, chiếu hậu cảnh và hoạt hình, như một kênh truyền hình nhồi đầy bạo lực.',
    },
    {
      film: 'Casino',
      year: 1995,
      director: 'Martin Scorsese',
      note: 'Phim đầu tiên với Scorsese; ánh đèn sòng bạc Las Vegas và vầng sáng trên đầu nhân vật thành chữ ký thị giác.',
    },
    {
      film: 'Kill Bill: Volume 1',
      year: 2003,
      director: 'Quentin Tarantino',
      note: 'Phim đầu tiên với Tarantino; mỗi chương một phong cách hình ảnh, từ phim võ thuật Hồng Kông tới đoạn đen trắng ở House of Blue Leaves.',
    },
    {
      film: 'The Aviator',
      year: 2004,
      director: 'Martin Scorsese',
      note: 'Giải Oscar thứ hai. Màu phim tái hiện các giai đoạn của Technicolor bằng digital intermediate.',
    },
    {
      film: 'The Hateful Eight',
      year: 2015,
      director: 'Quentin Tarantino',
      note: 'Ultra Panavision 70 trở lại sau nhiều thập kỷ, khổ 2.76:1 dùng cho tuyết trắng bên ngoài và quán trọ chật hẹp bên trong.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'Robert Richardson',
      kind: 'wiki',
      url: 'https://en.wikipedia.org/wiki/Robert_Richardson_(cinematographer)',
    },
    { title: 'Ultra Panavision 70', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Ultra_Panavision_70' },
    {
      title: 'American Cinematographer',
      kind: 'article',
      note: 'Tạp chí của Hiệp hội Quay phim Mỹ (ASC), đăng nhiều bài phỏng vấn ông về các phim với Stone, Scorsese và Tarantino.',
    },
  ],
} satisfies Person;
