import type { Person } from '../types';

export default {
  id: 'steven-spielberg',
  name: 'Steven Spielberg',
  roles: ['director'],
  born: 1946,
  country: 'Mỹ',
  tagline:
    'Giấu kỹ thuật sau cảm xúc: cú máy dài kín đáo thay cho chuỗi cắt, ánh sáng ngược xuyên khói, gương mặt ngước lên trước điều kỳ diệu.',
  summary:
    'Steven Spielberg là một trong những đạo diễn có doanh thu cao nhất lịch sử, và Jaws (1975) của ông thường được xem là phim bom tấn mùa hè đầu tiên. Xuất thân từ truyền hình với Duel (1971), phim về một tài xế bị chiếc xe tải truy đuổi, ông thuộc thế hệ [[new-hollywood|Tân Hollywood]] nhưng hướng về điện ảnh cổ điển: kể chuyện rõ ràng, cảm xúc mạnh, kỹ thuật phục vụ khán giả đại chúng.\n\nKỹ thuật của Spielberg nổi tiếng vì không lộ ra. Ông hay dàn dựng cả một cảnh đối thoại trong một [[long-take|cú máy dài]] mà khán giả không nhận ra, để diễn viên di chuyển giữa các cỡ cảnh thay vì cắt. Khi con cá mập cơ khí trong Jaws liên tục hỏng, ông buộc phải giấu nó và để khán giả cảm nhận mối đe doạ qua [[point-of-view|góc nhìn]] dưới nước và hai nốt nhạc của John Williams, một lựa chọn bất đắc dĩ thành bài học kinh điển về sức mạnh của điều không thấy.\n\n' +
    `Từ Schindler's List (1993), ông hợp tác lâu dài với nhà quay phim Janusz Kamiński: đen trắng gần như tư liệu, máy cầm tay, rồi những hình ảnh khử màu, rung giật bằng màn trập hẹp trong Saving Private Ryan (1998). Gần năm mươi năm, John Williams viết nhạc cho hầu hết phim của ông, và những [[leitmotif|chủ đề âm nhạc]] của hai người trở thành phần không tách rời của trải nghiệm xem.`,
  signature: [
    'Cú máy dài giấu mình: nhiều cảnh đối thoại từ Jaws tới các phim về sau được dàn dựng trong một cú máy, diễn viên tiến lùi để tự tạo cận cảnh, trung cảnh, toàn cảnh mà không cần cắt.',
    'Dolly zoom trên bãi biển: trong Jaws, khi cảnh sát trưởng Brody chứng kiến cá mập tấn công, máy dịch chuyển và ống kính zoom ngược chiều nhau nên gương mặt ông giữ nguyên cỡ trong khi bãi biển phía sau biến dạng.',
    'Góc nhìn kẻ săn mồi: Jaws quay nhiều cảnh từ dưới nước nhìn lên đôi chân người bơi, kèm hai nốt nhạc của John Williams, để con cá mập hiện diện mà không cần xuất hiện.',
    'Ánh sáng ngược và khói: Close Encounters of the Third Kind và E.T. đặt nguồn sáng mạnh phía sau nhân vật, chiếu qua khói hoặc khe cửa, biến ánh sáng thành dấu hiệu của điều kỳ diệu đang tới.',
    'Thế giới ở tầm mắt trẻ con: E.T. đặt máy ở độ cao của bọn trẻ, người lớn ngoài người mẹ phần lớn chỉ hiện ra từ thắt lưng trở xuống cho tới gần cuối phim.',
    `Một vệt màu trong đen trắng: chiếc áo khoác đỏ của bé gái trong cuộc thanh trừng khu ghetto Kraków ở Schindler's List là màu duy nhất của trường đoạn, khiến Schindler và khán giả cùng nhìn thấy một con người giữa đám đông nạn nhân.`,
  ],
  techniques: [
    {
      id: 'long-take',
      note: 'Cú máy dài kín đáo thay cho chuỗi cắt: diễn viên di chuyển trong khung để tạo các cỡ cảnh khác nhau, nhịp kể liền mạch tới mức khán giả không nhận ra.',
    },
    {
      id: 'dolly-zoom',
      note: 'Cú dolly zoom vào cảnh sát trưởng Brody trên bãi biển trong Jaws là một trong những ví dụ nổi tiếng nhất sau Vertigo.',
    },
    {
      id: 'point-of-view',
      note: 'Góc nhìn dưới nước của con cá mập trong Jaws thay thế cho chính con vật, đặt khán giả vào vị trí kẻ săn mồi.',
    },
    {
      id: 'leitmotif',
      note: 'Hai nốt nhạc của cá mập trong Jaws và năm nốt giao tiếp với người ngoài hành tinh trong Close Encounters, đều của John Williams, tham gia trực tiếp vào cốt truyện.',
    },
    {
      id: 'backlight',
      note: 'Nguồn sáng mạnh sau lưng nhân vật, thường xuyên qua khói hay sương, tạo viền sáng và cảm giác thần bí trong Close Encounters và E.T.',
    },
    {
      id: 'selective-color',
      note: `Chiếc áo đỏ trong Schindler's List, được tô màu ở hậu kỳ, là ví dụ kinh điển của màu chọn lọc trong phim đen trắng.`,
    },
    {
      id: 'reaction-shot',
      note: 'Cận cảnh nhân vật ngước nhìn, mắt mở to, trước khi khán giả thấy điều họ thấy; video tiểu luận của Kevin B. Lee gọi đây là "The Spielberg Face".',
    },
    {
      id: 'shutter-angle',
      note: 'Saving Private Ryan quay nhiều cảnh đổ bộ Omaha với màn trập hẹp để từng khung hình sắc lạnh, bụi nước và mảnh vỡ chuyển động giật cục như phim thời sự chiến trường.',
    },
  ],
  keyFilms: [
    {
      film: 'Jaws',
      year: 1975,
      note: 'Quay phim Bill Butler, dựng phim Verna Fields, nhạc John Williams. Cá mập hiếm khi xuất hiện, góc nhìn dưới nước và cú dolly zoom trên bãi biển.',
    },
    {
      film: 'Close Encounters of the Third Kind',
      year: 1977,
      note: 'Quay phim Vilmos Zsigmond. Ánh sáng tràn qua khe cửa, con tàu mẹ như chùm đèn khổng lồ và năm nốt nhạc làm ngôn ngữ giao tiếp.',
    },
    {
      film: 'Raiders of the Lost Ark',
      year: 1981,
      note: 'Quay phim Douglas Slocombe. Phim phiêu lưu nhịp nhanh lấy cảm hứng từ phim nhiều tập thập niên 1930; Indiana Jones ra mắt trong bóng tối, chỉ thấy dáng và chiếc mũ.',
    },
    {
      film: 'E.T. the Extra-Terrestrial',
      year: 1982,
      note: 'Quay phim Allen Daviau. Máy đặt ở tầm mắt trẻ con, khói và ánh sáng ngược, chiếc xe đạp bay ngang vầng trăng.',
    },
    {
      film: `Schindler's List`,
      year: 1993,
      note: 'Quay phim Janusz Kamiński. Đen trắng, nhiều cảnh quay máy cầm tay và chiếc áo đỏ duy nhất; đem về cho Spielberg giải Oscar đạo diễn đầu tiên.',
    },
    {
      film: 'Saving Private Ryan',
      year: 1998,
      note: 'Quay phim Janusz Kamiński. Khoảng hai mươi lăm phút đổ bộ Omaha với máy cầm tay, màn trập hẹp và màu khử bão hoà; giải Oscar đạo diễn thứ hai.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    { title: 'Steven Spielberg: A Biography', author: 'Joseph McBride', year: 1997, kind: 'book' },
    { title: 'The Cinema of Steven Spielberg: Empire of Light', author: 'Nigel Morris', year: 2007, kind: 'book' },
    {
      title: 'Every Frame a Painting',
      author: 'Tony Zhou & Taylor Ramos',
      kind: 'video',
      note: 'Kênh video tiểu luận, có tập phân tích các cú máy dài kín đáo (oner) trong phim Spielberg.',
    },
    { title: 'Steven Spielberg', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Steven_Spielberg' },
  ],
} satisfies Person;
