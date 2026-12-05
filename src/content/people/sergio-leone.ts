import type { Person } from '../types';

export default {
  id: 'sergio-leone',
  name: 'Sergio Leone',
  roles: ['director'],
  born: 1929,
  died: 1989,
  country: 'Italia',
  tagline:
    'Kéo giãn khoảnh khắc trước tiếng súng: toàn cảnh sa mạc mênh mông cắt thẳng vào đặc tả đôi mắt, nhạc Morricone dâng lên thay lời thoại.',
  summary:
    'Sergio Leone, con trai một đạo diễn phim câm người Ý, học nghề qua nhiều năm làm trợ lý đạo diễn cho các phim Ý và phim Hollywood quay tại Rome, rồi biến phim cao bồi Mỹ thành thứ ngôn ngữ riêng của spaghetti western. A Fistful of Dollars (1964), làm lại không xin phép Yojimbo của [[akira-kurosawa|Akira Kurosawa]] và từng dẫn tới kiện tụng, đưa Clint Eastwood thành ngôi sao và mở đầu bộ ba "Dollars" quay ở Tây Ban Nha và Ý.\n\nTư duy hình ảnh của Leone dựa trên tương phản cực độ về cỡ cảnh: [[extreme-wide-shot|toàn cảnh cực rộng]] trên khổ màn ảnh rộng Techniscope cắt thẳng sang [[extreme-close-up|đặc tả]] đôi mắt nheo lại, giọt mồ hôi trên trán, bàn tay lơ lửng trên bao súng. Ông kéo dài sự chờ đợi tới mức thành nghi thức: một cuộc đấu súng có thể chiếm vài phút màn ảnh trong khi hành động thật chỉ diễn ra trong một tích tắc.\n\nÂm nhạc của Ennio Morricone không chỉ đệm cho hình mà dẫn dắt nó. Với Once Upon a Time in the West (1968), nhạc được soạn trước và mở trên trường quay để diễn viên di chuyển theo nhịp, mỗi nhân vật có một [[leitmotif|chủ đề âm nhạc]] riêng. Phim cuối của ông, Once Upon a Time in America (1984), mở rộng lối kể ấy thành một sử thi về ký ức trải qua nhiều thập kỷ. Từ [[quentin-tarantino|Quentin Tarantino]] tới phim hành động châu Á, những cuộc đối đầu kéo dài và cận cảnh đôi mắt của Leone đã thành ngữ pháp chung.',
  signature: [
    'Toàn cảnh cắt sang đặc tả: trong The Good, the Bad and the Ugly, phim liên tục nhảy từ cảnh rộng sa mạc hay nghĩa trang sang đặc tả đôi mắt, bỏ qua các cỡ cảnh trung gian để tạo cú sốc thị giác.',
    'Cuộc đấu ba người: trận đối đầu ở nghĩa trang Sad Hill cuối The Good, the Bad and the Ugly dựng nhịp ngày càng nhanh giữa ba gương mặt, ba bàn tay và ba khẩu súng, trong khi bản The Trio của Morricone dâng tới cao trào.',
    'Chờ đợi như nghi thức: mở đầu Once Upon a Time in the West, ba tay súng đợi tàu ở nhà ga khoảng mười phút gần như không lời, chỉ có tiếng cối xay gió kẽo kẹt, giọt nước nhỏ lên mũ và con ruồi vo ve quanh mặt.',
    'Phát lộ bằng chuyển động máy: trong Once Upon a Time in the West, sau vụ thảm sát gia đình McBain, máy vòng ra sau lưng một tay súng rồi tiến tới gương mặt Henry Fonda, ngôi sao vốn quen đóng người tốt, để khán giả nhận ra ai là kẻ giết người.',
    'Cần cẩu mở ra cả thế giới: khi Jill tới ga Flagstone trong Once Upon a Time in the West, máy cẩu vượt lên qua mái nhà ga để lộ cả thị trấn đang xây dở trong lúc chủ đề của Morricone dâng lên.',
    'Âm thanh nối thời gian: Once Upon a Time in America để một hồi chuông điện thoại reo kéo dài qua nhiều cảnh và nhiều mốc thời gian khác nhau trước khi có người nhấc máy.',
  ],
  techniques: [
    {
      id: 'extreme-close-up',
      note: 'Đặc tả đôi mắt, ngón tay trên cò súng chiếm trọn chiều ngang màn ảnh rộng trong các trận đấu súng.',
    },
    {
      id: 'extreme-wide-shot',
      note: 'Toàn cảnh sa mạc Almería hay Monument Valley khiến con người tí hon trước không gian, làm đối trọng cho các đặc tả.',
    },
    {
      id: 'aspect-ratio',
      note: 'Quay các phim miền Tây bằng Techniscope, định dạng màn ảnh rộng 2,35:1 rẻ hơn CinemaScope, đủ rộng để đặt một gương mặt và cả đường chân trời trong cùng khung.',
    },
    {
      id: 'leitmotif',
      note: 'Mỗi nhân vật trong Once Upon a Time in the West có chủ đề riêng của Morricone; tiếng harmonica gắn với nhân vật Harmonica chỉ được giải mã trong hồi tưởng cuối phim.',
    },
    {
      id: 'crane-shot',
      note: 'Cú cẩu vượt qua nhà ga Flagstone trong Once Upon a Time in the West là ví dụ kinh điển của cần cẩu dùng để mở ra một thế giới.',
    },
    {
      id: 'arc-shot',
      note: 'Cú máy vòng quanh tay súng để lộ gương mặt Henry Fonda trong Once Upon a Time in the West biến chuyển động máy thành cú phát lộ.',
    },
    {
      id: 'diegetic-sound',
      note: 'Đoạn mở đầu Once Upon a Time in the West gần như không có nhạc nền, chỉ có âm thanh trong cảnh được khuếch đại: cối xay gió, giọt nước, tiếng ruồi.',
    },
    {
      id: 'sound-bridge',
      note: 'Hồi chuông điện thoại xuyên qua nhiều cảnh và mốc thời gian trong Once Upon a Time in America nối ký ức với hiện tại.',
    },
  ],
  keyFilms: [
    {
      film: 'A Fistful of Dollars',
      year: 1964,
      note: 'Quay phim Massimo Dallamano. Làm lại Yojimbo trong bối cảnh miền Tây, đưa Clint Eastwood thành Người không tên và mở ra làn sóng spaghetti western.',
    },
    {
      film: 'For a Few Dollars More',
      year: 1965,
      note: 'Quay phim Massimo Dallamano. Chiếc đồng hồ bỏ túi phát nhạc trở thành mô-típ âm thanh quyết định cuộc đấu cuối.',
    },
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      note: 'Quay phim Tonino Delli Colli. Sử thi gần ba giờ giữa nội chiến Mỹ, kết bằng cuộc đấu ba người ở nghĩa trang Sad Hill.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      note: 'Quay phim Tonino Delli Colli. Nhạc Morricone soạn trước khi quay, đoạn mở đầu ở nhà ga và Henry Fonda trong vai phản diện.',
    },
    {
      film: 'Once Upon a Time in America',
      year: 1984,
      note: 'Quay phim Tonino Delli Colli. Sử thi gangster ở New York qua nhiều thập kỷ với cấu trúc hồi tưởng chồng lớp; bản chiếu ở Mỹ ban đầu bị cắt ngắn và sắp lại theo trình tự thời gian.',
    },
  ],
  schools: [],
  references: [
    { title: 'Sergio Leone: Something to Do with Death', author: 'Christopher Frayling', year: 2000, kind: 'book' },
    {
      title: 'Spaghetti Westerns: Cowboys and Europeans from Karl May to Sergio Leone',
      author: 'Christopher Frayling',
      year: 1981,
      kind: 'book',
    },
    { title: 'Sergio Leone', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Sergio_Leone' },
  ],
} satisfies Person;
