import type { Person } from '../types';

export default {
  id: 'akira-kurosawa',
  name: 'Akira Kurosawa',
  roles: ['director', 'editor'],
  born: 1910,
  died: 1998,
  country: 'Nhật Bản',
  tagline:
    'Mỗi khung hình đều có thứ gì đó chuyển động: mưa, gió, bụi, đám đông, và một cú cắt đặt đúng lúc động tác đạt đỉnh.',
  summary:
    'Akira Kurosawa là đạo diễn Nhật có ảnh hưởng rộng nhất ra thế giới. Rashomon (1950) đoạt Sư tử vàng Venice năm 1951 và mở cửa cho điện ảnh Nhật ở phương Tây; Seven Samurai (1954), The Hidden Fortress (1958) và Yojimbo (1961) sau đó được làm lại hoặc vay mượn thành western Mỹ, western Ý của [[sergio-leone|Sergio Leone]] và Star Wars. Ông học hội hoạ trước khi vào nghề, tự dựng phim của mình, và nghĩ về mỗi cảnh trước hết như một bài toán chuyển động.\n\nTrong phim Kurosawa, chuyển động có nhiều tầng. Thời tiết không bao giờ trung tính: mưa xối, gió lật cờ, sương, bụi và cái nóng đều tham gia vào kịch. Đám đông được dàn như một khối có hình dạng. Mỗi nhân vật có một cử chỉ riêng dễ nhận. Máy quay chuyển động có mở đầu, thân và kết rõ ràng rồi dừng hẳn. Từ Seven Samurai, ông quay các cảnh lớn bằng nhiều máy cùng lúc với [[telephoto-lens|ống tele]] đặt xa, vừa để diễn viên quên máy, vừa để có vật liệu cắt đúng trên động tác.\n\nTrên bàn dựng, ông nối cảnh theo chuyển động, dùng [[wipe]] để sang cảnh và [[axial-cut|cắt theo trục]] để dồn vào một gương mặt. Khi chuyển sang màn ảnh rộng, ông trở thành bậc thầy xếp nhiều người trong một khung, rõ nhất ở High and Low (1963). Cùng Ozu và Mizoguchi, ông làm nên [[japanese-golden-age|thời hoàng kim của điện ảnh Nhật]]; các phim màu cuối đời như Ran (1985) đẩy tư duy hội hoạ ấy lên quy mô sử thi.',
  signature: [
    'Nhiều máy, ống tele: trận đánh cuối trong mưa của Seven Samurai được quay đồng thời bằng nhiều máy đặt xa. Tiêu cự dài nén người, ngựa và bùn vào cùng một mặt phẳng, và cho phép cắt liền mạch giữa các góc của cùng một động tác.',
    'Thời tiết làm kịch: mưa ở cổng thành trong Rashomon, với nước mưa được pha mực để hiện rõ trên phim, sương mù và gió trong Throne of Blood, bụi cuốn qua phố vắng trong Yojimbo.',
    'Wipe chuyển cảnh: một đường gạt ngang đẩy cảnh cũ ra khỏi khung thay cho mờ chồng, giữ nhịp kể luôn đi tới. Thủ pháp có ở hầu hết phim của ông và được George Lucas mượn cho Star Wars.',
    'Cắt theo trục: hai, ba cú cắt liên tiếp nhảy thẳng theo trục ống kính tới gần chủ thể mà không đẩy máy, tạo cú nhấn giật vào một gương mặt hay một vật, thường gặp trong các phim thập niên 1940 và 1950.',
    'Slow motion cho cái chết: trong Seven Samurai, tên cướp bị Kambei hạ gục và đối thủ của kiếm sĩ Kyuzo đều ngã xuống ở tốc độ chậm, xen với phản ứng của người xem ở tốc độ thường.',
    'Dàn nhóm trên khung rộng: nửa đầu High and Low diễn ra trong một phòng khách, nhiều nhân vật được xếp lại vị trí liên tục trên khung Tohoscope, mỗi lần đổi đội hình là một lần đổi thế lực.',
  ],
  techniques: [
    {
      id: 'telephoto-lens',
      note: 'Ống tiêu cự dài đặt xa diễn viên, làm phẳng không gian và khiến chuyển động ngang khung trông nhanh, dày đặc hơn.',
    },
    {
      id: 'wipe',
      note: 'Kiểu chuyển cảnh ưa thích thay cho dissolve; hướng gạt thường thuận theo hướng chuyển động trong khung.',
    },
    {
      id: 'axial-cut',
      note: 'Nhảy cỡ cảnh dọc trục ống kính bằng cú cắt thay vì dolly, tạo nhấn mạnh đột ngột.',
    },
    {
      id: 'cutting-on-action',
      note: 'Tự dựng phim, ông cắt ngay trong động tác như đứng lên, quay người, vung kiếm để cú cắt biến mất vào chuyển động.',
    },
    {
      id: 'slow-motion',
      note: 'Dùng tiết chế, chủ yếu cho khoảnh khắc chết hoặc ngã trong Seven Samurai; thường được coi là nguồn ảnh hưởng tới Arthur Penn và Sam Peckinpah.',
    },
    {
      id: 'tracking-shot',
      note: 'Chuỗi travelling theo người tiều phu đi vào rừng trong Rashomon có cả những khung chĩa thẳng lên mặt trời qua tán lá.',
    },
    {
      id: 'depth-staging',
      note: 'Xếp nhân vật thành nhiều lớp theo chiều sâu, thường với ống tele và khẩu khép sâu để tất cả cùng nét.',
    },
    {
      id: 'group-shot',
      note: 'Khung nhiều người được bố cục theo hình tam giác hoặc đường chéo, từng người có vị trí và hướng nhìn riêng.',
    },
  ],
  keyFilms: [
    {
      film: 'Rashomon',
      year: 1950,
      note: 'Một vụ án kể qua bốn lời khai mâu thuẫn. [[kazuo-miyagawa|Kazuo Miyagawa]] quay ánh nắng lọt qua tán rừng và chĩa máy thẳng vào mặt trời; Sư tử vàng Venice 1951.',
    },
    {
      film: 'Ikiru',
      year: 1952,
      note: 'Cấu trúc chia đôi: nhân vật chính chết giữa phim, nửa sau kể qua hồi tưởng của đồng nghiệp tại đám tang.',
    },
    {
      film: 'Seven Samurai',
      year: 1954,
      note: 'Quay phim Asakazu Nakai. Khuôn mẫu của phim tập hợp đội nhóm; trận đánh trong mưa quay nhiều máy với ống tele.',
    },
    {
      film: 'Throne of Blood',
      year: 1957,
      note: 'Macbeth trong sương mù và phong cách kịch Noh; cảnh Washizu bị bắn được quay bằng tên thật.',
    },
    {
      film: 'Yojimbo',
      year: 1961,
      note: 'Kazuo Miyagawa quay trên khung rộng; nguồn gốc của A Fistful of Dollars và hình mẫu người hùng không tên.',
    },
    {
      film: 'High and Low',
      year: 1963,
      note: 'Bài học về blocking trên màn ảnh rộng; một cột khói màu hồng xuất hiện giữa bộ phim đen trắng.',
    },
    {
      film: 'Ran',
      year: 1985,
      note: 'King Lear thời Chiến quốc: ba đạo quân phân biệt bằng màu cờ vàng, đỏ, xanh; cảnh lâu đài thất thủ chỉ có nhạc, không tiếng động.',
    },
  ],
  schools: ['japanese-golden-age'],
  references: [
    { title: 'The Films of Akira Kurosawa', author: 'Donald Richie', year: 1965, kind: 'book' },
    { title: 'Something Like an Autobiography', author: 'Akira Kurosawa', year: 1982, kind: 'book' },
    {
      title: 'Akira Kurosawa: Composing Movement',
      author: 'Every Frame a Painting',
      year: 2015,
      kind: 'video',
      note: 'Phân tích các tầng chuyển động trong khung hình Kurosawa.',
    },
    { title: 'Akira Kurosawa', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Akira_Kurosawa' },
  ],
} satisfies Person;
