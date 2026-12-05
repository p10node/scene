import type { Technique } from '../../types';

export default {
  id: 'step-printing',
  category: 'time',
  name: 'Step Printing',
  nameVi: 'In lặp khung',
  aliases: ['Stretch printing', 'Skip printing', 'Step-frame', 'Smear motion', 'In bước'],
  tagline: 'Mỗi khung hình được in lặp vài lần: người và đèn neon nhoè thành vệt, chuyển động giật từng nấc mà vẫn gần thời gian thực.',
  definition:
    'Step printing (in lặp khung) là cách thay đổi tốc độ chuyển động ở khâu in phim: máy in quang học (optical printer) chép lại từng khung của phim gốc, nhưng có thể in mỗi khung hai, ba lần (stretch printing, làm chậm) hoặc bỏ qua một số khung (skip printing, làm nhanh). Khác với quay chậm thật, không có khung hình mới nào được tạo ra: chuyển động chỉ được giãn hoặc nén bằng cách lặp hay bỏ những khung đã có.\n\nTrong ngôn ngữ phim đương đại, step printing thường chỉ một vẻ ngoài đặc trưng gắn với [[wong-kar-wai|Vương Gia Vệ]] và [[christopher-doyle|Christopher Doyle]]: quay ở fps thấp với màn trập chậm rồi in lặp mỗi khung để thời lượng trở về gần thời gian thực. Nhân vật di chuyển với tốc độ gần bình thường, nhưng hình ảnh nhoè thành vệt và chuyển động giật từng nấc, khác hẳn sự mượt mà của [[slow-motion]].',
  purpose: [
    'Diễn tả thời gian chủ quan, rối loạn: thế giới trôi qua vừa nhanh vừa chậm, như ký ức, cơn say hay trạng thái kiệt sức.',
    'Tách nhân vật khỏi đám đông: khi nhân vật và môi trường chuyển động khác nhịp, vệt nhoè đẩy đám đông thành dòng chảy vô danh quanh họ.',
    'Biến bạo lực thành ấn tượng thay vì thông tin: đòn đánh nhoè thành vệt màu và ánh sáng, khán giả cảm nhận năng lượng hơn là theo dõi từng động tác.',
    'Tạo chất thô, ngẫu hứng: hình giật từng nấc gợi phim nghiệp dư và nhịp sống đường phố, mang cảm giác bột phát.',
  ],
  whenToUse: [
    'Cảnh rượt đuổi hoặc ẩu đả muốn tạo ấn tượng hỗn loạn thay vì cho thấy rõ từng đòn.',
    'Cảnh nhân vật lạc giữa thành phố đông người, cảm thấy mình lệch nhịp với thế giới.',
    'Đoạn hồi ức, cơn say, trạng thái mộng du.',
    'Phim kinh phí thấp cần một chữ ký hình ảnh mạnh mà không cần thiết bị đắt tiền.',
    'Không nên dùng khi khán giả cần hiểu chính xác hành động, như một pha hành động có logic không gian phức tạp.',
  ],
  howTo: [
    'Chọn vẻ ngoài: lặp khung để làm chậm footage đã có (stretch), bỏ khung để làm nhanh (skip), hay kiểu nhoè giật của Vương Gia Vệ (fps thấp, màn trập chậm, in lặp về thời gian thực).',
    'Với kiểu nhoè giật, quay ở 6–12 fps và mở góc màn trập tối đa máy cho phép, từ 180° trở lên: 8 fps ở 180° tương ứng 1/16 giây, đủ để chuyển động để lại vệt.',
    'Bù sáng ngược với quay chậm: fps thấp và màn trập chậm cho thêm nhiều stop ánh sáng, nên phải gắn ND hoặc khép khẩu. Điều này lại có lợi khi quay đêm trên phố chỉ với ánh đèn có sẵn.',
    'Để diễn viên và đám đông chuyển động bình thường; máy cầm tay cùng các nguồn sáng như đèn neon, đèn xe làm vệt nhoè dày thêm. Muốn nhân vật chính rõ hơn giữa đám đông nhoè, cho họ đứng yên hoặc di chuyển thật chậm.',
    'Tính hệ số lặp: 24 chia fps quay. Quay 8 fps thì mỗi khung in 3 lần, quay 12 fps thì in 2 lần, để thời lượng trở lại thời gian thực trong khi chuyển động chỉ cập nhật 8 hoặc 12 lần mỗi giây.',
    'Ở hậu kỳ số, đặt clip vào timeline 24 fps với chế độ lặp khung (frame duplication) và tắt mọi nội suy như frame blending hay optical flow, vì chúng xoá mất vẻ giật đặc trưng.',
    'Lên phương án âm thanh: thời lượng giữ gần thời gian thực nên nhạc và tiếng động dễ khớp nhịp, nhưng máy ở fps thấp không thu tiếng đồng bộ, cần thu riêng hoặc làm lại ở hậu kỳ.',
    'Phương án ít tiền: quay 24 fps với màn trập 360° (1/24 giây) nếu máy cho phép, rồi dùng hiệu ứng giữ khung như Posterize Time trong After Effects để hạ xuống khoảng 8 khung mỗi giây.',
  ],
  pitfalls: [
    'Để phần mềm tự nội suy khung: hình nhoè mềm, mất vẻ giật từng nấc. Luôn kiểm tra chế độ retime của clip trên timeline.',
    'Màn trập quá nhanh: hình giật mà không nhoè, trông như lỗi truyền tín hiệu thay vì một lựa chọn có chủ ý.',
    'Dùng cho cảnh cần đọc rõ hành động: khán giả mất phương hướng không gian, không hiểu ai làm gì với ai.',
    'Bắt chước Vương Gia Vệ mà không có lý do cảm xúc: vệt nhoè trên nền neon Hồng Kông đã thành một trích dẫn quá quen.',
  ],
  specs: [
    { label: 'Tốc độ quay', value: '6–12 fps cho kiểu nhoè giật' },
    { label: 'Hệ số lặp', value: '24 ÷ fps quay (8 fps: mỗi khung in 3 lần)' },
    { label: 'Màn trập', value: 'Từ 180° trở lên (8 fps, 180° = 1/16 giây)' },
    { label: 'Thiết bị', value: 'Máy in quang học thời phim nhựa; lặp khung trong phần mềm dựng' },
    { label: 'Hậu kỳ', value: 'Tắt frame blending và optical flow' },
  ],
  variants: [
    {
      name: 'Stretch printing',
      text: 'Lặp mỗi khung để làm chậm footage quay tốc độ thường; chuyển động chậm nhưng giật, khác hẳn quay chậm thật.',
    },
    {
      name: 'Skip printing',
      text: 'Bỏ khung theo chu kỳ để làm nhanh hoặc rút ngắn một cú máy ở khâu in, thay cho việc quay chậm tay.',
    },
    {
      name: 'Chuyển đổi phim câm',
      text: 'Phim câm quay khoảng 16–18 fps được in lặp một số khung để chiếu ở 24 fps mà chuyển động không bị chạy nhanh.',
    },
    {
      name: 'Nhoè giật kiểu Vương Gia Vệ',
      text: 'Quay fps thấp, màn trập chậm, in lặp về thời gian thực; chuyển động thành vệt nhoè cập nhật từng nấc.',
    },
    {
      name: 'Giữ khung kỹ thuật số',
      text: 'Hiệu ứng giữ khung trong phần mềm dựng mô phỏng step printing trên footage tốc độ thường, rẻ nhưng ít vệt nhoè hơn.',
    },
  ],
  examples: [
    {
      film: 'As Tears Go By',
      year: 1988,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Andrew Lau',
      scene:
        'Phim đầu tay của Vương Gia Vệ về Wah, một tay anh chị ở Mong Kok, và cậu em kết nghĩa bốc đồng Fly. Trong những trận ẩu đả trên phố, chuyển động bị nhoè và giật từng nấc thay vì được dàn dựng rõ ràng.',
      why: 'Đây thường được nhắc là lần đầu Vương Gia Vệ dùng lối in lặp khung, biến cảnh đánh nhau của phim xã hội đen thành những bùng nổ cảm xúc hơn là màn trình diễn võ thuật.',
    },
    {
      film: 'Chungking Express',
      year: 1994,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle, Andrew Lau',
      scene:
        'Mở đầu phim, viên cảnh sát 223 rượt đuổi nghi phạm qua các hành lang chật cứng của toà Chungking Mansions, trong khi người phụ nữ đội tóc giả vàng cũng đang vội vã giữa đám đông. Người, đèn neon và hành lang nhoè thành vệt màu giật từng nấc.',
      why: 'Chuyển động nhoè gợi một Hồng Kông chạy quá nhanh để kịp nắm bắt, nơi người ta lướt qua nhau trong gang tấc. Kỹ thuật vừa có năng lượng hành động vừa mang nỗi cô đơn đô thị.',
    },
    {
      film: 'Ashes of Time',
      year: 1994,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle',
      scene:
        'Các trận đấu kiếm giữa sa mạc: thay vì những pha võ thuật mạch lạc, khán giả thấy những vệt người, vệt kiếm, cát bụi và ánh sáng chuyển động giật cục.',
      why: 'Vương Gia Vệ đảo ngược quy ước phim võ hiệp: hành động không còn là màn trình diễn kỹ năng mà thành ấn tượng mờ nhoè, như ký ức của những kẻ giang hồ mệt mỏi.',
    },
    {
      film: 'Fallen Angels',
      year: 1995,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle',
      scene:
        'Gã sát thủ thực hiện các phi vụ trong quán ăn và hành lang đêm Hồng Kông; ống kính góc rộng sát mặt nhân vật, súng nổ và người chạy nhoè thành vệt sáng giật.',
      why: 'Bạo lực bị biến thành nhịp điệu thị giác thay vì một chuỗi hành động có trình tự. Cùng ống kính góc rộng, vệt nhoè tạo ra một thành phố vừa gần sát vừa xa lạ.',
    },
    {
      film: 'My Blueberry Nights',
      year: 2007,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Darius Khondji, Kwan Pun Leung',
      scene:
        'Phim nói tiếng Anh đầu tiên của Vương Gia Vệ. Trong quán cà phê nhỏ ở New York, Elizabeth đêm nào cũng ghé ăn bánh việt quất và trò chuyện với chủ quán Jeremy; những khoảnh khắc giữa hai người được kéo giãn bằng hình chậm và in lặp khung. Riêng cảnh nụ hôn bên quầy được quay khoảng 150 lần trong ba ngày, ở nhiều tốc độ và góc máy khác nhau.',
      why: 'Nhà phê bình của Offscreen coi lối in lặp khung là dấu ấn dễ nhận ra nhất của Vương Gia Vệ và thấy nó dồn sự hấp dẫn giữa hai nhân vật vào hình ảnh. Nhưng không ít nhà phê bình khác, như ở Reverse Shot, cho rằng ông đang lặp lại thói quen của chính mình: đưa sang New York, vẻ nhoè giật từng gắn với mê cung Hồng Kông thành một trích dẫn nhiều hơn là một cách nhìn mới.',
    },
  ],
  history:
    'Step printing ra đời cùng máy in quang học, thiết bị chép phim từ khung sang khung bằng một máy chiếu đặt đối diện một máy quay. Từ thập niên 1930, máy in quang học được dùng cho chuyển cảnh, kỹ xảo và thay đổi tốc độ. Một công dụng sớm và phổ biến là chuyển phim câm sang tốc độ phim nói: phim quay khoảng 16–18 fps được in lặp một khung trong mỗi nhóm vài khung để chiếu ở 24 fps mà không bị chạy nhanh.\n\nTrong phim truyện, stretch printing được dùng để làm chậm những cú máy không quay sẵn ở fps cao, hoặc để kéo dài một hành động ngắn. Vì chuyển động trông giật hơn quay chậm thật, trong nhiều thập niên nó bị coi là giải pháp chữa cháy của phòng kỹ xảo hơn là một lựa chọn thẩm mỹ.\n\nỞ Hồng Kông cuối thập niên 1980 và đầu thập niên 1990, [[wong-kar-wai|Vương Gia Vệ]] cùng các nhà quay phim Andrew Lau và [[christopher-doyle|Christopher Doyle]] biến nhược điểm ấy thành phong cách: quay ở fps thấp với màn trập chậm rồi in lặp khung, tạo ra vẻ nhoè giật đặc trưng trong Chungking Express (1994), Ashes of Time (1994) và Fallen Angels (1995). Vẻ ngoài này nhanh chóng lan sang video ca nhạc, quảng cáo và gắn với hình ảnh [[hong-kong-new-wave|Làn sóng mới Hồng Kông]]. Thời số, máy in quang học biến mất, nhưng hiệu ứng được làm lại dễ dàng bằng chức năng lặp khung trong phần mềm dựng.',
  milestones: [
    { year: '1930s', text: 'Máy in quang học trở thành công cụ của xưởng kỹ xảo cho chuyển cảnh và thay đổi tốc độ.' },
    { year: '1940s', text: 'Máy in quang học Acme-Dunn của Linwood Dunn được sản xuất hàng loạt, trở thành thiết bị tiêu chuẩn của Hollywood.' },
    { year: '1988', text: 'As Tears Go By, phim đầu tay của Vương Gia Vệ, thường được nhắc là lần đầu ông dùng lối in lặp khung.' },
    { year: '1994', text: 'Chungking Express biến vẻ nhoè giật thành hình ảnh biểu tượng của Hồng Kông thập niên 1990.' },
    { year: '1995', text: 'Fallen Angels đẩy lối in lặp khung cùng ống kính góc rộng vào các cảnh đêm và bạo lực.' },
    { year: '2000s', text: 'Phần mềm dựng thay thế máy in quang học; hiệu ứng được làm bằng chức năng lặp khung.' },
  ],
  artistry:
    'Step printing là ví dụ hiếm hoi về một khiếm khuyết kỹ thuật trở thành phong cách. Chuyển động giật và nhoè vốn là thứ các nhà kỹ xảo cố tránh, nhưng trong tay Vương Gia Vệ và Christopher Doyle, nó trở thành hình ảnh của thời gian chủ quan: Hồng Kông thập niên 1990 hiện lên như một thành phố trôi quá nhanh, nơi những cuộc gặp gỡ chỉ kịp để lại vệt sáng. Kỹ thuật rẻ, ít người và hợp với lối quay du kích trên phố, nên nó còn là bài học về việc biến giới hạn kinh phí thành ngôn ngữ.\n\nGiới hạn của kỹ thuật là nó gắn quá chặt với một tác giả. Vệt nhoè giật trên nền đèn neon gần như chắc chắn khiến khán giả nghĩ tới Chungking Express, nên rất khó dùng mà không thành trích dẫn. Nó cũng hy sinh tính rõ ràng của hành động; với phim cần không gian mạch lạc, cái giá đó quá đắt.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 1 },
  moods: ['chaos', 'dreamlike', 'subjectivity', 'melancholy'],
  related: [
    { id: 'slow-motion', note: 'Làm chậm bằng khung hình thật quay ở fps cao nên mượt; step printing chỉ lặp khung có sẵn nên giật.' },
    { id: 'fast-motion', note: 'Skip printing là một cách tăng tốc ở khâu in, thay cho quay chậm tay.' },
    { id: 'frame-rate', note: 'Kiểu nhoè giật dựa trên chênh lệch giữa fps quay thấp và fps phát 24.' },
    { id: 'shutter-angle', note: 'Màn trập chậm quyết định độ dài vệt nhoè trong mỗi khung.' },
    { id: 'handheld', note: 'Hay đi cùng nhau: máy rung làm vệt nhoè dày thêm và tăng cảm giác bột phát.' },
    { id: 'speed-ramping', note: 'Đổi tốc độ liên tục và mượt, trái ngược với nhịp giật từng nấc của step printing.' },
  ],
  references: [
    {
      title: 'Planet Hong Kong: Popular Cinema and the Art of Entertainment',
      author: 'David Bordwell',
      year: 2000,
      kind: 'book',
      note: 'Phân tích phong cách điện ảnh Hồng Kông, có phần về Vương Gia Vệ.',
    },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Optical printer', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Optical_printer' },
  ],
} satisfies Technique;
