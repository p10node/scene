import type { Person } from '../types';

export default {
  id: 'alfred-hitchcock',
  name: 'Alfred Hitchcock',
  roles: ['director'],
  born: 1899,
  died: 1980,
  country: 'Anh, Mỹ',
  tagline:
    'Bậc thầy suspense: cho khán giả biết nhiều hơn nhân vật rồi bắt họ ngồi chờ, mọi cảm xúc được tính trước trên storyboard.',
  summary:
    'Alfred Hitchcock vào nghề từ thời phim câm ở Anh, từng làm việc tại xưởng phim Đức giữa thập niên 1920, rồi sang Hollywood năm 1939 và trở thành đạo diễn hiếm hoi mà khán giả đại chúng nhớ tên. Ông gọi lý tưởng của mình là điện ảnh thuần tuý: câu chuyện phải kể được bằng kích thước khung hình, vị trí máy và trật tự các cảnh quay; lời thoại chỉ là một lớp âm thanh trong số đó. Thói quen vẽ storyboard chi tiết trước khi quay bắt nguồn từ niềm tin ấy.\n\nCốt lõi phương pháp của ông là điều khiển lượng thông tin. Trò chuyện với François Truffaut, ông phân biệt bất ngờ với suspense: quả bom nổ không báo trước cho khán giả vài giây giật mình, còn quả bom họ biết mà nhân vật không biết cho họ nhiều phút hồi hộp. Công cụ chính là [[point-of-view|điểm nhìn]]: chuỗi ba cảnh gồm người nhìn, thứ được nhìn, phản ứng của người nhìn, một ứng dụng trực tiếp của [[kuleshov-effect|hiệu ứng Kuleshov]], buộc khán giả đồng loã với kẻ rình trộm trong Rear Window (1954) hay kẻ ám ảnh trong Vertigo (1958).\n\nTrong khuôn khổ [[classical-hollywood|Hollywood cổ điển]], Hitchcock thử nghiệm kỹ thuật không ngừng: phim gần như một cú máy trong Rope, [[dolly-zoom]] trong Vertigo, cảnh nhà tắm cắt vụn trong Psycho, âm thanh điện tử thay nhạc nền trong The Birds. Cộng sự quan trọng gồm quay phim Robert Burks, dựng phim George Tomasini và nhạc sĩ Bernard Herrmann. Thế hệ [[new-hollywood|New Hollywood]] học nghề phần lớn bằng cách xem lại phim ông.',
  signature: [
    'Suspense bằng chênh lệch thông tin: khán giả biết trước mối nguy mà nhân vật không biết. Trong Rope, xác chết nằm trong chiếc rương dùng làm bàn tiệc suốt phim; trong Sabotage, cậu bé mang gói bom lên xe buýt mà không hay.',
    'Chuỗi điểm nhìn ba nhịp: người nhìn, vật được nhìn, phản ứng. Rear Window gần như chỉ dựng từ căn phòng của Jeff nhìn sang dãy nhà đối diện, khán giả suy luận cùng anh từ những mảnh hình không lời.',
    'Cần cẩu từ toàn cảnh xuống chi tiết: trong Notorious, máy hạ từ ban công cao của buổi tiệc xuống tận chiếc chìa khoá trong bàn tay Ingrid Bergman; Young and Innocent kết thúc cú máy ở đôi mắt giật của tay trống.',
    'Dựng phân mảnh: cảnh nhà tắm trong Psycho thường được dẫn với con số khoảng 78 vị trí máy và 52 cú cắt cho chừng 45 giây; lưỡi dao hầu như không chạm vào da trong khung hình.',
    'Dolly zoom: máy đẩy tới trong khi ống kính zoom lùi để lòng cầu thang kéo dài dưới chân Scottie trong Vertigo, biến chứng sợ độ cao thành biến dạng phối cảnh.',
    'Cú máy dài giấu điểm cắt: Rope gồm các đúp dài gần hết một cuộn phim, nhiều điểm nối được giấu bằng cách cho máy áp vào lưng áo nhân vật.',
  ],
  techniques: [
    {
      id: 'point-of-view',
      note: 'Xương sống của ngôn ngữ Hitchcock: xen kẽ cảnh khách quan với cảnh nhìn qua mắt nhân vật để khán giả chia sẻ ham muốn và nỗi sợ của họ.',
    },
    {
      id: 'kuleshov-effect',
      note: 'Ông nhiều lần giảng giải hiệu ứng này và dùng nó làm nguyên lý: gương mặt James Stewart đổi nghĩa tuỳ theo thứ anh nhìn thấy bên kia sân trong Rear Window.',
    },
    {
      id: 'dolly-zoom',
      note: 'Hiệu ứng ra đời trong Vertigo, do Irmin Roberts thực hiện trên mô hình cầu thang, để diễn tả chứng chóng mặt.',
    },
    {
      id: 'crane-shot',
      note: 'Dùng cần cẩu để thu hẹp từ không gian rộng xuống một vật mang bí mật của cảnh, như chiếc chìa khoá trong Notorious.',
    },
    {
      id: 'cross-cutting',
      note: 'Strangers on a Train cắt song song trận quần vợt của Guy với bàn tay Bruno cố với chiếc bật lửa dưới cống, hai dòng thời gian đua nhau.',
    },
    {
      id: 'overhead-shot',
      note: 'Góc nhìn thẳng từ trên xuống xuất hiện đột ngột vào lúc nhân vật gặp hoạ, như khi thám tử Arbogast bị tấn công ở đầu cầu thang trong Psycho.',
    },
    {
      id: 'invisible-cut',
      note: 'Rope giấu chỗ nối giữa các cuộn phim bằng những khoảnh khắc khung hình tối đen khi máy lướt qua lưng diễn viên.',
    },
    {
      id: 'insert-shot',
      note: 'Cận đặc tả đồ vật mang cốt truyện, như ly sữa phát sáng trong Suspicion hay chiếc chìa khoá trong Notorious, được chiếu sáng và đóng khung như một nhân vật.',
    },
  ],
  keyFilms: [
    {
      film: 'Notorious',
      year: 1946,
      note: 'Phim gián điệp kể bằng đồ vật: chiếc chìa khoá, chai rượu, tách cà phê có độc; cú cần cẩu xuống bàn tay là mẫu mực về dẫn mắt.',
    },
    {
      film: 'Rope',
      year: 1948,
      note: 'Phim màu đầu tiên của ông, dàn dựng như một cú máy liên tục trong một căn hộ, bối cảnh có tường di động để máy đi qua.',
    },
    {
      film: 'Rear Window',
      year: 1954,
      note: 'Quay phim Robert Burks. Toàn bộ phim nhìn từ một căn phòng; bài giảng trọn vẹn nhất về dựng theo điểm nhìn.',
    },
    {
      film: 'Vertigo',
      year: 1958,
      note: 'Dolly zoom, màu xanh lục ám ảnh và những cú máy bám theo sau xe; ám ảnh của nhân vật được dịch thành hình học.',
    },
    {
      film: 'North by Northwest',
      year: 1959,
      note: 'Cảnh máy bay rải thuốc đuổi Roger Thornhill giữa cánh đồng trống đảo ngược quy ước: nỗi sợ đến giữa ban ngày, trong không gian rộng mở, không nhạc nền.',
    },
    {
      film: 'Psycho',
      year: 1960,
      note: 'Quay đen trắng với ê-kíp truyền hình của ông; cảnh nhà tắm cùng tiếng vĩ cầm của Bernard Herrmann thay đổi giới hạn của bạo lực trên màn ảnh.',
    },
    {
      film: 'The Birds',
      year: 1963,
      note: 'Không có nhạc nền, chỉ có tiếng chim tạo bằng thiết bị điện tử, cùng hàng trăm cảnh ghép kỹ xảo.',
    },
  ],
  schools: ['classical-hollywood'],
  references: [
    {
      title: 'Hitchcock/Truffaut',
      author: 'François Truffaut',
      year: 1966,
      kind: 'book',
      note: 'Loạt phỏng vấn dài trong đó Hitchcock tự phân tích từng phim, gồm cả phân biệt suspense và bất ngờ.',
    },
    { title: `Hitchcock's Films Revisited`, author: 'Robin Wood', year: 1989, kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'Kent Jones', year: 2015, kind: 'film', note: 'Phim tài liệu dựa trên cuốn sách cùng tên.' },
    { title: 'Alfred Hitchcock', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Alfred_Hitchcock' },
  ],
} satisfies Person;
