import type { Person } from '../types';

export default {
  id: 'hoyte-van-hoytema',
  name: 'Hoyte van Hoytema',
  roles: ['cinematographer'],
  born: 1971,
  country: 'Hà Lan, Thụy Điển',
  tagline:
    'Phim nhựa khổ lớn đem vào những nơi khó nhất: máy IMAX trên vai, trên máy bay, và ánh sáng thật trước ống kính thay cho phông xanh.',
  summary:
    'Hoyte van Hoytema (sinh năm 1971 tại Thụy Sĩ trong một gia đình Hà Lan) học tại trường điện ảnh Łódź ở Ba Lan rồi làm việc ở Thụy Điển, nơi Let the Right One In (2008) của Tomas Alfredson đưa ông ra quốc tế. Sau Tinker Tailor Soldier Spy (2011) và Her (2013) của Spike Jonze, ông trở thành nhà quay phim của [[christopher-nolan|Christopher Nolan]] từ Interstellar (2014), qua Dunkirk (2017), Tenet (2020) tới Oppenheimer (2023), phim mang về cho ông giải Oscar.\n\nVan Hoytema là người bảo vệ phim nhựa khổ lớn giữa thời kỹ thuật số. Ông đưa máy IMAX 65mm, vốn cồng kềnh và ồn, ra khỏi vai trò máy quay cảnh hoành tráng: đặt lên vai người quay, gắn trên máy bay Spitfire, đặt trong khoang tàu vũ trụ chật hẹp. Phim của ông chuyển [[aspect-ratio|tỉ lệ khung]] giữa khổ IMAX cao và khổ rộng thông thường theo nhịp câu chuyện.\n\nÔng ưa ánh sáng và hiệu ứng có thật trước ống kính: Interstellar chiếu hình ảnh vũ trụ lên màn lớn ngoài cửa sổ tàu để diễn viên và ánh sáng phản ứng với nó; Nope (2022) của Jordan Peele quay [[day-for-night|cảnh đêm giữa ban ngày]] bằng một máy quay hồng ngoại ghép với máy phim 65mm; Oppenheimer dùng loại phim IMAX [[black-and-white|đen trắng]] lần đầu được sản xuất.',
  signature: [
    'IMAX trên vai: Interstellar (2014) và Dunkirk (2017) đưa máy IMAX 65mm lên vai người quay và vào những không gian chật như buồng lái, khoang tàu, biến định dạng hoành tráng thành máy quay gần gũi.',
    'Máy gắn trên máy bay: các trận không chiến trong Dunkirk quay bằng máy IMAX gắn trên máy bay Spitfire thật, đường chân trời nghiêng và mặt biển lướt qua thay cho kỹ xảo.',
    'Màn chiếu thay phông xanh: trong Interstellar, cảnh vũ trụ được chiếu lên màn lớn ngoài cửa sổ tàu, nên ánh sáng trên mặt diễn viên và phản chiếu trên kính đều có thật.',
    'Đêm giả từ ban ngày: Nope (2022) ghép một máy ALEXA 65 chuyển sang hồng ngoại với máy phim 65mm qua gương chia tia, quay cảnh đêm sa mạc dưới nắng rồi xử lý thành đêm có chiều sâu.',
    'Màu và đen trắng IMAX: Oppenheimer (2023) dùng màu cho góc nhìn chủ quan của Oppenheimer và đen trắng cho các đoạn khách quan hơn xoay quanh Lewis Strauss, với phim IMAX đen trắng làm riêng.',
    'Tông ấm không có xanh lam: Her (2013) gần như loại bỏ màu xanh lam, dựng một Los Angeles tương lai bằng đỏ, cam, hồng nhạt và ánh sáng mềm.',
  ],
  techniques: [
    {
      id: 'aspect-ratio',
      note: 'Các phim với Nolan chuyển giữa khổ IMAX cao và khổ rộng 2.20:1 hoặc 2.39:1 ngay trong phim, dành khổ cao cho những đoạn cần choáng ngợp.',
    },
    {
      id: 'handheld',
      note: 'Đưa máy IMAX lên vai, điều hiếm thấy trước đó, để giữ cảm giác gần gũi và bất ổn ngay cả với định dạng lớn nhất.',
    },
    {
      id: 'aerial-shot',
      note: 'Máy gắn trực tiếp trên máy bay Spitfire trong Dunkirk cho góc nhìn không chiến từ buồng lái và cánh máy bay.',
    },
    {
      id: 'day-for-night',
      note: 'Nope làm mới kỹ thuật cũ bằng máy hồng ngoại ghép với máy phim, cho đêm sa mạc rõ chi tiết mà không có ánh sáng nhân tạo giả.',
    },
    {
      id: 'black-and-white',
      note: 'Oppenheimer dùng đen trắng IMAX để tách hai tuyến góc nhìn, cùng lúc mở ra một chất liệu chưa từng có cho định dạng này.',
    },
    {
      id: 'practical-lighting',
      note: 'Hình chiếu ngoài cửa sổ tàu trong Interstellar vừa là hậu cảnh vừa là nguồn sáng thật trong khung, chiếu lên mặt diễn viên.',
    },
    {
      id: 'telephoto-lens',
      note: 'Tinker Tailor Soldier Spy thường nhìn nhân vật qua kính, cửa và ống kính dài, như thể họ luôn bị theo dõi.',
    },
  ],
  keyFilms: [
    {
      film: 'Let the Right One In',
      year: 2008,
      director: 'Tomas Alfredson',
      note: 'Khu ngoại ô Stockholm mùa đông, khung hình tĩnh và lạnh; cảnh bể bơi cuối phim để bạo lực diễn ra phần lớn ngoài khung hoặc ở hậu cảnh.',
    },
    {
      film: 'Tinker Tailor Soldier Spy',
      year: 2011,
      director: 'Tomas Alfredson',
      note: 'Thế giới tình báo thập niên 1970 trong màu nâu, xám và xanh úa, nhìn qua kính và ống kính dài.',
    },
    {
      film: 'Her',
      year: 2013,
      director: 'Spike Jonze',
      note: 'Los Angeles tương lai, một phần quay ở Thượng Hải, với bảng màu ấm gần như không có xanh lam.',
    },
    {
      film: 'Interstellar',
      year: 2014,
      director: 'Christopher Nolan',
      note: 'Phim đầu tiên với Nolan; 35mm anamorphic kết hợp IMAX 65mm, máy IMAX trên vai và màn chiếu ngoài cửa sổ tàu.',
    },
    {
      film: 'Dunkirk',
      year: 2017,
      director: 'Christopher Nolan',
      note: 'Đề cử Oscar. Phần lớn quay bằng IMAX 65mm, phần còn lại bằng phim 65mm, máy gắn trên máy bay và tàu thật.',
    },
    {
      film: 'Nope',
      year: 2022,
      director: 'Jordan Peele',
      note: 'Phim kinh dị quay IMAX và 65mm, với hệ thống hồng ngoại để quay đêm giữa ban ngày.',
    },
    {
      film: 'Oppenheimer',
      year: 2023,
      director: 'Christopher Nolan',
      note: 'Giải Oscar quay phim. IMAX màu và đen trắng, cận cảnh gương mặt được đối xử như phong cảnh trên màn ảnh lớn nhất.',
    },
  ],
  schools: [],
  references: [
    { title: 'Hoyte van Hoytema', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Hoyte_van_Hoytema' },
    { title: 'IMAX', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/IMAX' },
    {
      title: 'American Cinematographer',
      kind: 'article',
      note: 'Tạp chí của Hiệp hội Quay phim Mỹ (ASC), đăng nhiều bài phỏng vấn ông về quá trình quay các phim với Nolan.',
    },
  ],
} satisfies Person;
