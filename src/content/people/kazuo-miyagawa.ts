import type { Person } from '../types';

export default {
  id: 'kazuo-miyagawa',
  name: 'Kazuo Miyagawa',
  roles: ['cinematographer'],
  born: 1908,
  died: 1999,
  country: 'Nhật Bản',
  tagline:
    'Chĩa máy thẳng vào mặt trời qua tán lá, cho cần cẩu lướt chậm qua sương mù: ánh sáng và chuyển động của thời hoàng kim điện ảnh Nhật.',
  summary:
    'Kazuo Miyagawa (1908–1999) sinh ở Kyoto, vào nghề tại xưởng phim Kyoto của hãng Nikkatsu và trở thành nhà quay phim từ cuối thập niên 1930. Phần lớn sự nghiệp ông gắn với hãng Daiei, nơi ông quay cho những đạo diễn lớn nhất của [[japanese-golden-age|thời hoàng kim điện ảnh Nhật Bản]]: Rashomon (1950) cho [[akira-kurosawa|Akira Kurosawa]], Ugetsu (1953) và Sansho the Bailiff (1954) cho Kenji Mizoguchi, Floating Weeds (1959) cho Yasujirō Ozu, cùng nhiều phim của Kon Ichikawa.\n\nVới Rashomon, Miyagawa làm điều mà nghề quay phim thời ấy thường tránh: chĩa máy thẳng vào mặt trời xuyên qua tán lá, biến ánh nắng lốm đốm trong rừng thành chất liệu của dục vọng và sự thật mờ nhoè. Ê-kíp dùng gương để hắt nắng vào diễn viên giữa rừng, và nhuộm nước mưa bằng mực đen để những hạt mưa ở cổng Rashomon hiện rõ trước ống kính. Những cú máy di chuyển liên tục theo người tiều phu đi vào rừng được nhắc đến như một trong những đoạn chuyển động máy đẹp nhất của phim Nhật.\n\nVới Mizoguchi, ông là người hiện thực hoá lối "một cảnh, một cú máy": những [[long-take|cú máy dài]] trên [[crane-shot|cần cẩu]] chầm chậm nâng lên, hạ xuống, giữ nhân vật ở khoảng cách tiết chế như trong tranh cuộn. Con thuyền trôi trong sương trên mặt hồ ở Ugetsu và cú cẩu kết phim từ ngôi mộ vươn lên cánh đồng là những khung hình kinh điển. Năm 1960, khi quay Her Brother cho Kon Ichikawa, ông phát triển quy trình giữ bạc khi tráng phim màu để làm nhạt màu và đậm phần tối, thường được ghi nhận là tiền thân trực tiếp của kỹ thuật [[bleach-bypass|bleach bypass]].',
  signature: [
    'Chĩa máy vào mặt trời: trong Rashomon, máy ngước nhìn mặt trời qua tán cây, ánh nắng lấp loá trên gương mặt nhân vật thay cho lời nói về dục vọng và sự thật mờ nhoè.',
    'Chuyển động xuyên rừng: người tiều phu đi vào rừng trong Rashomon được máy bám theo qua những cú máy di chuyển liên tục, ánh nắng và bóng lá chạy qua người.',
    'Cần cẩu kiểu tranh cuộn: trong Ugetsu và Sansho the Bailiff, máy nâng lên, lướt ngang và hạ xuống chậm rãi, kết phim bằng những cú máy rời khỏi nhân vật để mở ra cảnh vật.',
    'Sương và khói làm chất liệu: con thuyền trôi trên mặt hồ phủ sương trong Ugetsu, ánh sáng khuếch tán khiến ranh giới giữa người và ma mờ đi.',
    'Giữ bạc khi tráng phim: Her Brother (1960) của Kon Ichikawa thường được ghi nhận là phim đầu tiên dùng quy trình bỏ qua công đoạn tẩy bạc do Miyagawa đề xuất, cho màu nhạt như phim cũ và phần tối đặc.',
  ],
  techniques: [
    {
      id: 'crane-shot',
      note: 'Cần cẩu chậm, mềm là công cụ chính trong các phim của Mizoguchi, nhất là những cú máy kết phim rời khỏi nhân vật.',
    },
    {
      id: 'long-take',
      note: 'Hiện thực hoá lối một cảnh một cú máy của Mizoguchi, với chuyển động máy phức tạp mà không phô diễn.',
    },
    {
      id: 'tracking-shot',
      note: 'Những cú máy bám theo người tiều phu xuyên rừng trong Rashomon biến chuyển động thành nhịp điệu của cả trường đoạn.',
    },
    {
      id: 'natural-light',
      note: 'Dùng nắng thật xuyên tán lá, hắt thêm bằng gương, và dám để mặt trời lọt vào khung trong Rashomon.',
    },
    {
      id: 'bleach-bypass',
      note: 'Phát triển quy trình giữ bạc cho Her Brother (1960), cho màu nhạt và tương phản cao, về sau được Hollywood dùng rộng rãi.',
    },
  ],
  keyFilms: [
    {
      film: 'Rashomon',
      year: 1950,
      director: 'Akira Kurosawa',
      note: 'Ánh nắng xuyên tán lá, máy nhìn thẳng vào mặt trời, mưa nhuộm mực; Sư tử vàng Venice 1951 mở cửa phương Tây cho phim Nhật.',
    },
    {
      film: 'Ugetsu',
      year: 1953,
      director: 'Kenji Mizoguchi',
      note: 'Cú cẩu dài và con thuyền trong sương; giải Sư tử bạc tại Venice.',
    },
    {
      film: 'Sansho the Bailiff',
      year: 1954,
      director: 'Kenji Mizoguchi',
      note: 'Cú máy dài, chuyển động cần cẩu và đoạn kết trên bờ biển là đỉnh cao của lối dàn cảnh tiết chế.',
    },
    {
      film: 'Floating Weeds',
      year: 1959,
      director: 'Yasujirō Ozu',
      note: 'Phim duy nhất Ozu làm cho hãng Daiei; màu đỏ rực, cảnh cãi nhau dưới mưa giữa hai bên con phố.',
    },
    {
      film: 'Her Brother',
      year: 1960,
      director: 'Kon Ichikawa',
      note: 'Phim đầu tiên dùng quy trình giữ bạc do Miyagawa phát triển, màu nhạt và trầm như ký ức.',
    },
    {
      film: 'Yojimbo',
      year: 1961,
      director: 'Akira Kurosawa',
      note: 'Ống tele nén không gian con phố gió bụi trong khung đen trắng màn ảnh rộng.',
    },
  ],
  schools: ['japanese-golden-age'],
  references: [
    {
      title: 'Something Like an Autobiography',
      author: 'Akira Kurosawa',
      year: 1982,
      kind: 'book',
      note: 'Kurosawa kể lại quá trình quay Rashomon cùng Miyagawa.',
    },
    { title: 'Kazuo Miyagawa', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Kazuo_Miyagawa' },
    { title: 'Rashomon', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Rashomon' },
  ],
} satisfies Person;
