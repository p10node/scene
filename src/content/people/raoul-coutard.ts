import type { Person } from '../types';

export default {
  id: 'raoul-coutard',
  name: 'Raoul Coutard',
  roles: ['cinematographer'],
  born: 1924,
  died: 2016,
  country: 'Pháp',
  tagline:
    'Máy cầm tay, phim chụp ảnh nối thành cuộn, đèn hắt trần thay đèn trường quay: đôi mắt phóng viên chiến trường đứng sau Làn sóng mới Pháp.',
  summary:
    'Raoul Coutard (1924–2016) không học quay phim ở trường. Ông sống nhiều năm ở Đông Dương trong và sau chiến tranh, làm phóng viên ảnh cho quân đội Pháp rồi cho báo chí, và mang về Paris thói quen làm việc nhanh, gọn, với ánh sáng có sẵn. Qua nhà sản xuất Georges de Beauregard, ông được giao quay Breathless (1960) của [[jean-luc-godard|Jean-Luc Godard]], và sự kết hợp ấy trở thành hình ảnh tiêu biểu của [[french-new-wave|Làn sóng mới Pháp]].\n\nBreathless gần như phá mọi quy tắc của nghề quay phim Pháp thời đó. Để quay đường phố và nội cảnh không cần đèn, Coutard nối những cuộn phim chụp ảnh tĩnh độ nhạy cao của Ilford thành cuộn phim điện ảnh và tráng đẩy để tăng độ nhạy. Máy [[handheld|cầm tay]]; ông ngồi trên xe lăn do Godard đẩy để có các cú tracking, hoặc nấp trong một chiếc xe chở thư để quay Jean Seberg và Jean-Paul Belmondo đi dọc đại lộ Champs-Élysées giữa người qua đường thật. Hạt phim thô, ánh sáng tự nhiên cùng các [[jump-cut|cú cắt nhảy]] trên bàn dựng khiến phim trông như phóng sự hơn là sản phẩm trường quay.\n\nVới Godard, ông quay hơn mười phim trong thập niên 1960, đi từ đen trắng hạt thô tới những mảng màu cơ bản rực rỡ của Contempt (1963) và Pierrot le Fou (1965), rồi cú [[tracking-shot|tracking ngang]] dài dọc đoàn xe kẹt trong Weekend (1967). Ông cũng quay Shoot the Piano Player (1960) và Jules and Jim (1962) cho François Truffaut, Lola (1961) cho Jacques Demy, Z (1969) cho Costa-Gavras. Coutard phổ biến lối hướng đèn lên trần để có ánh sáng đều, mềm như ánh sáng trong phòng thật, giúp quay nhanh và để diễn viên đi lại tự do. Năm 1970, ông tự đạo diễn Hoa-Binh, phim lấy bối cảnh chiến tranh Việt Nam.',
  signature: [
    'Phim chụp ảnh cho điện ảnh: trong Breathless, nối các cuộn phim chụp ảnh độ nhạy cao và tráng đẩy để quay không cần đèn, chấp nhận hạt thô như dấu vết của đường phố thật.',
    'Xe lăn và xe thư thay dolly: Godard đẩy Coutard ngồi xe lăn để quay tracking, còn cảnh trên Champs-Élysées được quay từ một chiếc xe chở thư che kín, giữa dòng người đi đường.',
    'Đèn hắt trần: hướng đèn lên trần trắng để cả phòng sáng đều và mềm, cho phép máy xoay nhiều hướng và diễn viên di chuyển tự do mà không vướng chân đèn.',
    'Màu cơ bản: Contempt và Pierrot le Fou dùng đỏ, vàng, xanh lam thuần như những mảng sơn, đối lập với đen trắng hạt thô của các phim đầu.',
    'Máy quay nhìn lại khán giả: đoạn mở đầu Contempt cho thấy chính Coutard ngồi sau máy trên đường ray dolly, máy quay dần về phía ống kính cho tới khi chĩa thẳng vào người xem.',
    'Tracking ngang không dứt: Weekend có một cú tracking ngang dài nhiều phút dọc hàng xe kẹt trên đường quê, kết thúc ở hiện trường tai nạn.',
  ],
  techniques: [
    {
      id: 'handheld',
      note: 'Máy cầm tay theo nhân vật trên phố và trong căn hộ chật, mang thói quen phóng sự chiến trường vào phim truyện.',
    },
    {
      id: 'natural-light',
      note: 'Dựa vào ánh sáng có sẵn và phim nhạy thay cho hệ thống đèn trường quay; khi cần thêm thì hắt đèn lên trần.',
    },
    {
      id: 'tracking-shot',
      note: 'Từ xe lăn trong Breathless tới cú tracking ngang dọc đoàn xe kẹt trong Weekend, chuyển động máy luôn gắn với không gian thật.',
    },
    {
      id: 'jump-cut',
      note: 'Những cú cắt nhảy của Godard và dựng phim Cécile Decugis trong Breathless dựa trên chất liệu cầm tay, ánh sáng tự nhiên do Coutard quay.',
    },
    {
      id: 'triadic-color',
      note: 'Bảng màu đỏ, vàng, xanh lam thuần trong Contempt và Pierrot le Fou là ví dụ điển hình của phối màu bộ ba cơ bản.',
    },
  ],
  keyFilms: [
    {
      film: 'Breathless',
      year: 1960,
      director: 'Jean-Luc Godard',
      note: 'Máy cầm tay, phim chụp ảnh nối cuộn, quay đường phố không đèn; tuyên ngôn hình ảnh của Làn sóng mới.',
    },
    {
      film: 'Shoot the Piano Player',
      year: 1960,
      director: 'François Truffaut',
      note: 'Đen trắng màn ảnh rộng, chuyển giọng liên tục giữa noir, hài và bi kịch.',
    },
    {
      film: 'Jules and Jim',
      year: 1962,
      director: 'François Truffaut',
      note: 'Máy cầm tay, cuộc chạy đua trên cầu, tư liệu thời sự chen vào; nhẹ nhõm và tự do như mối quan hệ trong phim.',
    },
    {
      film: 'Contempt',
      year: 1963,
      director: 'Jean-Luc Godard',
      note: 'Màn ảnh rộng màu, căn hộ trắng với các mảng đỏ, vàng, xanh lam và biệt thự Malaparte trên đảo Capri.',
    },
    {
      film: 'Pierrot le Fou',
      year: 1965,
      director: 'Jean-Luc Godard',
      note: 'Màu cơ bản rực rỡ, ánh đèn màu chạy qua kính chắn gió, nhân vật nói thẳng vào máy.',
    },
    {
      film: 'Weekend',
      year: 1967,
      director: 'Jean-Luc Godard',
      note: 'Cú tracking ngang dài dọc đoàn xe kẹt trên đường quê, một trong những cú máy nổi tiếng nhất thập niên 1960.',
    },
    {
      film: 'Z',
      year: 1969,
      director: 'Costa-Gavras',
      note: 'Phim chính trị quay như phóng sự, máy cầm tay và nhịp dựng gấp; giải Oscar phim nói tiếng nước ngoài.',
    },
  ],
  schools: ['french-new-wave'],
  references: [
    {
      title: 'Everything Is Cinema: The Working Life of Jean-Luc Godard',
      author: 'Richard Brody',
      year: 2008,
      kind: 'book',
    },
    { title: 'Raoul Coutard', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Raoul_Coutard' },
    { title: 'Breathless (1960 film)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Breathless_(1960_film)' },
  ],
} satisfies Person;
