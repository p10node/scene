import type { Person } from '../types';

export default {
  id: 'gordon-willis',
  name: 'Gordon Willis',
  roles: ['cinematographer'],
  born: 1931,
  died: 2014,
  country: 'Mỹ',
  tagline:
    'Đèn đặt trên đầu, đôi mắt chìm vào bóng tối, máy đứng yên: nhà quay phim dám để khán giả không nhìn thấy hết.',
  summary:
    `Gordon Willis (1931–2014), sinh ở Queens, New York, rèn nghề qua quay phim trong quân đội và phim quảng cáo trước khi quay phim truyện đầu tay End of the Road (1970). Chỉ trong vài năm, ông quay ba phim của Alan J. Pakula thường được gọi là bộ ba hoang tưởng, gồm Klute (1971), The Parallax View (1974) và All the President's Men (1976), cùng hai phần đầu The Godfather (1972, 1974) cho Francis Ford Coppola. Biệt danh Prince of Darkness (Hoàng tử bóng tối), thường được cho là do nhà quay phim Conrad Hall đặt, gắn với ông từ đó.\n\nPhong cách của Willis đi ngược quy ước chiếu sáng studio. Trong The Godfather, ông đặt nguồn sáng mềm phía trên đầu Marlon Brando, để hốc mắt Vito Corleone chìm trong [[top-lighting|ánh sáng đỉnh]], khán giả không đọc được ánh nhìn của ông trùm. Phim được phơi sáng thiếu có chủ ý, nội cảnh chìm trong tông hổ phách ấm, tương phản với nắng gắt của tiệc cưới ngoài vườn. Ông tránh [[three-point-lighting|ánh sáng ba điểm]] và tránh quay phủ cảnh từ nhiều góc; cảnh thường được giải quyết từ ít vị trí máy, máy [[static-shot|đứng yên]] để diễn viên bước vào, bước ra khỏi vùng sáng.\n\nWillis không chỉ có bóng tối. Với Woody Allen, ông quay tám phim từ Annie Hall (1977) tới The Purple Rose of Cairo (1985), trong đó Manhattan (1979) dùng [[black-and-white|đen trắng]] màn ảnh rộng Panavision để vẽ New York như một bức thư tình. All the President's Men đối lập toà soạn Washington Post sáng trắng đèn huỳnh quang với hầm đỗ xe tối nơi Woodward gặp Deep Throat, và dùng [[split-diopter|thấu kính split diopter]] để giữ cả tiền cảnh lẫn hậu cảnh cùng nét. Ông chỉ được đề cử Oscar hai lần, cho Zelig và The Godfather Part III, trước khi nhận Oscar danh dự năm 2009, dù được coi là một trong những nhà quay phim định hình thời [[new-hollywood|New Hollywood]].`,
  signature: [
    'Ánh sáng đỉnh che mắt: trong The Godfather, đèn mềm treo trên đầu khiến mắt Vito Corleone chìm trong bóng, quyền lực trở thành thứ không đọc được.',
    'Phơi sáng thiếu và tông hổ phách: nội cảnh trong The Godfather và các đoạn hồi tưởng thời trẻ của Vito trong The Godfather Part II nhuốm màu vàng nâu như ảnh cũ.',
    'Tương phản giữa các không gian: văn phòng tối của Don Corleone xen với tiệc cưới chói nắng ngoài vườn ở đầu The Godfather; toà soạn đèn huỳnh quang trắng xen với hầm đỗ xe tối trong All the President\'s Men.',
    'Split diopter trong toà soạn: All the President\'s Men giữ nét cả nhân vật ở tiền cảnh lẫn hoạt động phía sau, cho thấy cuộc điều tra diễn ra giữa một bộ máy đang vận hành.',
    'Máy tĩnh, ít góc: cảnh thường được giải quyết bằng một hai vị trí máy cố định, diễn viên bước vào bước ra khỏi vùng sáng, buộc đạo diễn và dựng phim chấp nhận lựa chọn đã đưa ra trên trường quay.',
    'Đen trắng màn ảnh rộng: Manhattan mở đầu bằng chuỗi cảnh New York đen trắng tỉ lệ 2.35:1 theo nhạc Gershwin, kết bằng pháo hoa trên đường chân trời.',
  ],
  techniques: [
    {
      id: 'top-lighting',
      note: 'Nguồn sáng mềm trên đầu nhân vật là chữ ký trong The Godfather, đẩy hốc mắt vào bóng tối.',
    },
    {
      id: 'low-key-lighting',
      note: 'Phơi sáng thiếu có chủ ý, để phần lớn khung chìm trong tối và chỉ giữ lại những vùng cần thiết.',
    },
    {
      id: 'color-temperature',
      note: 'Tông hổ phách ấm cho nội cảnh và quá khứ trong The Godfather Part II, tương phản với ánh sáng lạnh hơn của hiện tại.',
    },
    {
      id: 'split-diopter',
      note: 'Dùng trong All the President\'s Men để hai lớp không gian cách xa nhau cùng nét trong một khung.',
    },
    {
      id: 'static-shot',
      note: 'Máy đứng yên, ít góc phủ cảnh, để bố cục và ánh sáng làm việc thay cho chuyển động máy.',
    },
    {
      id: 'black-and-white',
      note: 'Manhattan và Zelig quay đen trắng; Zelig còn mô phỏng phim tư liệu thập niên 1920 và 1930.',
    },
  ],
  keyFilms: [
    {
      film: 'Klute',
      year: 1971,
      director: 'Alan J. Pakula',
      note: 'Bóng tối và khoảng trống trong khung tạo cảm giác bị theo dõi; mở đầu bộ ba hoang tưởng của Pakula.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      note: 'Ánh sáng đỉnh, phơi sáng thiếu và tông hổ phách; Paramount từng phàn nàn rằng phim quá tối.',
    },
    {
      film: 'The Godfather Part II',
      year: 1974,
      director: 'Francis Ford Coppola',
      note: 'Hai dòng thời gian, quá khứ vàng nâu như ảnh cũ và hiện tại lạnh lẽo hơn của Michael.',
    },
    {
      film: 'All the President\'s Men',
      year: 1976,
      director: 'Alan J. Pakula',
      note: 'Toà soạn sáng trắng đèn huỳnh quang đối lập hầm đỗ xe tối; split diopter giữ nhiều lớp không gian cùng nét.',
    },
    {
      film: 'Annie Hall',
      year: 1977,
      director: 'Woody Allen',
      note: 'Những cú máy dài và tĩnh để Allen và Diane Keaton nói chuyện trong khung, hiếm khi cắt sang cận cảnh.',
    },
    {
      film: 'Manhattan',
      year: 1979,
      director: 'Woody Allen',
      note: 'Đen trắng màn ảnh rộng Panavision, New York như một bức thư tình theo nhạc Gershwin.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    {
      title: 'Visions of Light',
      year: 1992,
      kind: 'film',
      note: 'Phim tài liệu về lịch sử nghệ thuật quay phim Mỹ.',
    },
    { title: 'Gordon Willis', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Gordon_Willis' },
    { title: 'The Godfather', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/The_Godfather' },
  ],
} satisfies Person;
