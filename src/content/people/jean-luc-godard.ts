import type { Person } from '../types';

export default {
  id: 'jean-luc-godard',
  name: 'Jean-Luc Godard',
  roles: ['director'],
  born: 1930,
  died: 2022,
  country: 'Pháp, Thụy Sĩ',
  tagline:
    'Phá luật dựng phim cổ điển ngay trên bàn dựng: cắt nhảy giữa câu thoại, nhân vật nhìn thẳng vào máy, nhạc tắt ngang giữa chừng.',
  summary:
    'Jean-Luc Godard viết phê bình cho tạp chí Cahiers du cinéma trước khi cầm máy, và Breathless (1960) của ông trở thành tuyên ngôn hình ảnh của [[french-new-wave|Làn sóng mới Pháp]]. Cùng nhà quay phim [[raoul-coutard|Raoul Coutard]], ông quay ngoài phố Paris bằng máy cầm tay và ánh sáng có sẵn, đẩy Coutard ngồi trên xe lăn để làm cú máy trượt, rồi ở bàn dựng cắt bỏ từng khúc bên trong một cú máy thay vì bỏ trọn cảnh. Những [[jump-cut|cú cắt nhảy]] ấy, thường được kể là ra đời một phần vì bản dựng đầu quá dài, biến sự đứt gãy thành một phong cách.\n\nTư duy của Godard là tư duy của người phê bình cầm máy: mỗi bộ phim vừa kể chuyện vừa bình luận về cách điện ảnh kể chuyện. Nhân vật [[direct-address|nói thẳng vào ống kính]], tiêu đề chữ chen giữa các cảnh, nhạc bật lên rồi tắt phụt, các mảng màu cơ bản đỏ, xanh lam, vàng phủ lên tường, áo và xe. Ông không giấu bộ máy làm phim mà phơi nó ra để khán giả luôn ý thức mình đang xem một thứ được dựng nên, một lối làm thường được so với hiệu ứng xa lạ hoá trong sân khấu của Brecht.\n\nTừ cuối thập niên 1960, Godard rời hệ thống thương mại để làm phim chính trị theo nhóm, rồi quay sang video và những tiểu luận bằng hình như Histoire(s) du cinéma (1988–1998). Tới Goodbye to Language (2014) ông vẫn thử nghiệm, lần này với 3D. Phần lớn những gì điện ảnh độc lập về sau coi là tự do, từ cắt nhảy trong video ca nhạc tới nhân vật phá bức tường thứ tư, đều có tiền lệ trong phim ông.',
  signature: [
    'Cắt nhảy giữa cảnh: trong Breathless, khi Michel vừa lái xe vừa nói với Patricia ngồi bên, hình gáy cô bị cắt nhảy liên tục qua những thời điểm khác nhau trong khi giọng anh vẫn tiếp diễn, phá vỡ ảo giác thời gian liền mạch của dựng phim cổ điển.',
    'Nhìn thẳng vào ống kính: ngay đầu Breathless, Michel quay sang nói với khán giả khi đang lái xe; trong Pierrot le Fou, Ferdinand quay ra nói chuyện với người xem và Marianne hỏi anh đang nói với ai.',
    'Âm thanh đứt đoạn: nhạc của Michel Legrand trong Vivre sa vie liên tục bật lên rồi tắt ngang giữa câu nhạc; trong Band of Outsiders, ba nhân vật trong quán cà phê rủ nhau im lặng một phút và toàn bộ âm thanh của phim biến mất theo, dù khoảng lặng thật chỉ kéo dài khoảng 36 giây.',
    'Lưng quay về máy: cảnh mở đầu Vivre sa vie đặt máy sau lưng Nana và Paul tại quầy bar suốt cuộc trò chuyện, gương mặt họ chỉ thoáng hiện qua tấm gương phía trước.',
    'Cú máy trượt như lời châm biếm: trong Week End, máy trượt ngang chậm rãi dọc một đoàn xe tắc đường kéo dài nhiều phút, qua tiếng còi, những cuộc cãi vã và xe lật, cho tới vụ tai nạn đẫm máu ở đầu hàng.',
    'Màu như mảng hội hoạ: Contempt và Pierrot le Fou dùng đỏ, xanh lam, vàng đậm trên áo, tường, cửa và xe, tách màu khỏi chức năng tả thực để nó trở thành một tín hiệu hình thức.',
  ],
  techniques: [
    {
      id: 'jump-cut',
      note: 'Biến cắt nhảy từ lỗi nối cảnh thành phong cách trong Breathless: cắt bỏ khúc giữa của một cú máy liên tục để thời gian giật cục mà không đổi góc máy.',
    },
    {
      id: 'direct-address',
      note: 'Nhân vật nói với khán giả, đọc khẩu hiệu hoặc trả lời phỏng vấn trước ống kính trong Pierrot le Fou, Masculin Féminin và 2 or 3 Things I Know About Her.',
    },
    {
      id: 'handheld',
      note: 'Coutard vác máy Éclair Cameflex nhẹ nhưng ồn đi giữa phố Paris trong Breathless, nên phần lớn thoại phải lồng tiếng sau; độ rung đổi lấy tính tức thời của phóng sự.',
    },
    {
      id: 'tracking-shot',
      note: 'Từ chiếc xe lăn chở Coutard trong Breathless tới những cú trượt ngang dài dọc đoàn xe tắc đường trong Week End và dọc các quầy thu ngân siêu thị trong Tout Va Bien (1972).',
    },
    {
      id: 'long-take',
      note: 'Trường đoạn cãi vã trong căn hộ ở Contempt kéo dài khoảng nửa giờ; máy theo đôi vợ chồng qua các phòng, có lúc lia qua lại giữa hai người ngồi hai bên một chiếc đèn.',
    },
    {
      id: 'natural-light',
      note: 'Ưu tiên ánh sáng có sẵn và phim nhạy, kể cả trong trường đoạn phòng khách sạn dài gần nửa giờ của Breathless; Coutard về sau nổi tiếng với lối hắt đèn lên trần để mô phỏng ánh sáng tự nhiên.',
    },
    {
      id: 'silence',
      note: 'Màn "một phút im lặng" trong Band of Outsiders, thực ra chỉ khoảng 36 giây, cắt sạch mọi âm thanh, kể cả tiếng môi trường, biến khoảng lặng thành một cú dựng âm thanh có chủ ý.',
    },
  ],
  keyFilms: [
    {
      film: 'Breathless',
      year: 1960,
      note: 'Quay phim Raoul Coutard. Máy cầm tay, ánh sáng có sẵn, thoại lồng tiếng sau và những cú cắt nhảy khiến phim thành biểu tượng của Làn sóng mới.',
    },
    {
      film: 'Vivre sa vie',
      year: 1962,
      note: 'Quay phim Raoul Coutard. Mười hai màn ngắn về một cô gái sa vào mại dâm, dàn cảnh tiết chế và cảnh Nana khóc khi xem The Passion of Joan of Arc của Dreyer.',
    },
    {
      film: 'Contempt',
      year: 1963,
      note: 'Quay phim Raoul Coutard. Màn ảnh rộng, màu đậm, Fritz Lang đóng vai chính mình; trường đoạn căn hộ dài gần nửa giờ mổ xẻ một cuộc hôn nhân rạn vỡ.',
    },
    {
      film: 'Pierrot le Fou',
      year: 1965,
      note: 'Quay phim Raoul Coutard. Màu cơ bản, nhân vật nói với khán giả và một cấu trúc vỡ vụn giữa phim tội phạm, nhạc kịch và tiểu luận.',
    },
    {
      film: 'Week End',
      year: 1967,
      note: 'Quay phim Raoul Coutard. Cú máy trượt dọc đoàn xe tắc đường và hình ảnh tận thế của xã hội tiêu dùng, kết bằng dòng chữ tuyên bố điện ảnh đã hết.',
    },
    {
      film: 'Histoire(s) du cinéma',
      year: 1998,
      note: 'Loạt tiểu luận video tám phần thực hiện từ 1988 tới 1998, chồng hình, chữ và âm thanh từ hàng trăm phim để viết lại lịch sử điện ảnh bằng chính hình ảnh.',
    },
    {
      film: 'Goodbye to Language',
      year: 2014,
      note: 'Phim 3D có những cú máy tách đôi: hai ống kính rời nhau để mỗi mắt nhìn một hình khác rồi nhập lại; đoạt giải Ban giám khảo Cannes.',
    },
  ],
  schools: ['french-new-wave'],
  references: [
    { title: 'Everything Is Cinema: The Working Life of Jean-Luc Godard', author: 'Richard Brody', year: 2008, kind: 'book' },
    {
      title: 'Godard on Godard',
      author: 'Jean-Luc Godard (Tom Milne biên tập)',
      year: 1972,
      kind: 'book',
      note: 'Tuyển tập bài phê bình và phỏng vấn của Godard từ thời Cahiers du cinéma.',
    },
    { title: 'Jean-Luc Godard', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Jean-Luc_Godard' },
  ],
} satisfies Person;
