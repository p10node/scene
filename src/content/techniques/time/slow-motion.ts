import type { Technique } from '../../types';

export default {
  id: 'slow-motion',
  category: 'time',
  name: 'Slow Motion',
  nameVi: 'Quay chậm',
  aliases: ['Slo-mo', 'Overcranking', 'High-speed cinematography', 'Ralenti', 'Chuyển động chậm'],
  tagline: 'Máy ghi nhiều khung hình hơn mức cần phát, để một giây ngoài đời nở ra thành nhiều giây trên màn ảnh.',
  definition:
    'Slow motion (quay chậm) làm chuyển động trên màn ảnh diễn ra chậm hơn ngoài đời. Cách kinh điển là overcranking: máy quay ghi nhiều khung hình mỗi giây hơn tốc độ phát. Quay 96 fps rồi phát 24 fps thì một giây thật kéo thành bốn giây trên màn ảnh. Vì mỗi khung vẫn là một ảnh chụp thật, chuyển động giãn ra mà vẫn mượt: giọt nước, sợi tóc, mảnh kính vỡ đều đọc được từng chi tiết.\n\nĐiểm này phân biệt slow motion quay trong máy với việc kéo chậm một cảnh 24 fps ở hậu kỳ, khi phần mềm phải lặp khung hoặc nội suy khung mới nên dễ giật hoặc méo hình. Slow motion cũng khác [[freeze-frame]], vốn dừng hẳn thời gian, và khác [[speed-ramping]], vốn đổi tốc độ ngay giữa một cú máy.',
  purpose: [
    'Kéo dài khoảnh khắc quyết định: cú ngã, phát đạn, cái chạm tay chỉ dài nửa giây ngoài đời được giữ lại đủ lâu để khán giả kịp cảm thấy sức nặng của nó.',
    'Biến bạo lực thành thứ phải nhìn: khi cơ thể đổ xuống chậm, người xem không còn được lướt qua cái chết như trong một pha hành động thông thường.',
    'Mở thời gian tâm lý của nhân vật: lúc sốc, lúc say mê hay lúc cận kề cái chết, con người cảm thấy thời gian chậm lại, và slow motion đặt khán giả vào đúng cảm giác đó.',
    'Cho thấy điều mắt thường bỏ lỡ: cơ bắp rung dưới cú đấm, mặt nước vỡ ra, bụi bật khỏi mặt đất. Ở vài trăm fps, vật lý tự nó đã là cảnh tượng.',
    'Phủ lên hành động thường ngày một lớp trữ tình: bước đi, làn khói thuốc, tà áo trở thành nghi thức khi được làm chậm và đặt trên nhạc.',
  ],
  whenToUse: [
    'Đỉnh điểm của một cảnh hành động, hoặc khoảnh khắc nhân vật trúng đòn, ngã xuống, chết.',
    'Lần đầu một nhân vật nhìn thấy người mình sẽ yêu, hoặc lần cuối nhìn thấy người mình sắp mất.',
    'Thể thao, vũ đạo, cháy nổ, nước, kính vỡ: những chuyển động quá nhanh để mắt kịp đọc ở tốc độ thật.',
    'Màn xuất hiện của một nhóm nhân vật bước đi theo nhạc, khi cần dáng vẻ và khí thế hơn là thông tin.',
    'Không nên dùng cho cảnh thoại hoặc để kéo dài một cảnh thiếu nội dung: chậm lại chỉ làm lộ rõ sự trống rỗng.',
  ],
  howTo: [
    'Tính hệ số chậm trước khi quay: fps quay chia cho fps phát. Trên timeline 24 fps, quay 48 fps chậm 2 lần, 60 fps chậm 2,5 lần, 120 fps chậm 5 lần, 1.000 fps chậm khoảng 42 lần. Khung hình thật không thể thêm ở hậu kỳ, nên phải quyết định mức chậm ngay trên trường quay.',
    'Đặt dự án ở 24 hoặc 25 fps, rồi bật chế độ tốc độ cao của máy (HFR, S&Q, VFR tuỳ hãng). Kiểm tra giới hạn: nhiều máy phải crop cảm biến hoặc hạ độ phân giải khi vượt 120 fps, làm đổi góc nhìn của ống kính.',
    'Giữ góc màn trập 180° theo fps quay: 120 fps tương ứng 1/240 giây. Với nước, mảnh vỡ, tia lửa, thu về 90° để từng khung sắc hơn.',
    'Bù sáng: mỗi lần gấp đôi fps mất 1 stop, từ 24 lên 120 fps mất khoảng 2⅓ stop. Mở khẩu, tăng ISO, thêm đèn, hoặc gỡ bớt ND khi quay ngoài trời.',
    'Chống nhấp nháy: đèn huỳnh quang, HMI dùng ballast từ, LED rẻ tiền và bóng dây tóc công suất nhỏ đều có thể nhấp nháy ở fps cao. Dùng ballast flicker-free, LED thiết kế cho high-speed hoặc ánh sáng mặt trời, rồi quay thử và xem lại trước khi diễn chính thức.',
    'Chỉ đạo hành động nhanh và dứt khoát. Diễn viên không tự diễn chậm; chuyển động càng mạnh và rõ hướng thì khi giãn ra càng đẹp. Với cháy nổ, nước, kính, chuẩn bị nhiều lượt vì mỗi lượt chỉ dùng được một lần.',
    'Lên phương án âm thanh riêng: máy quay tốc độ cao thường không thu tiếng đồng bộ. Thu wild track tại hiện trường, sau đó thiết kế lại ở hậu kỳ bằng cách kéo trầm, tách lớp tiếng động, hoặc để nhạc dẫn cả đoạn.',
    'Phương án ít tiền: điện thoại và máy mirrorless quay được 120–240 fps ở 1080p. Nếu chỉ có footage 24 fps, dùng nội suy optical flow (Twixtor, Optical Flow trong DaVinci Resolve) cho mức chậm 2–4 lần và chấp nhận hình méo ở những vùng nền phức tạp.',
  ],
  pitfalls: [
    'Làm chậm chỉ để cho đẹp: không gắn với điểm nhìn hay kịch tính nào, cảnh phim trượt thành phim ca nhạc. Trước mỗi cú slow motion, trả lời được câu "ai đang cảm thấy thời gian chậm lại, và vì sao".',
    'Kéo chậm footage 24 fps quá mức ở hậu kỳ: hình giật vì lặp khung hoặc méo vì nội suy. Biết trước cảnh nào cần chậm và quay đúng fps từ đầu.',
    'Quên bù sáng: lên 120 fps mà giữ nguyên khẩu và ISO thì hình tối hơn 2 stop, kéo lên ở hậu kỳ sẽ nhiễu.',
    'Nhấp nháy đèn chỉ lộ ra ở phòng dựng: mắt thường không thấy, nhưng ở 240 fps bóng đèn thở theo tần số điện lưới. Luôn xem lại clip thử ngay tại chỗ.',
    'Giữ cú máy chậm quá lâu làm cảnh mất đà. Peckinpah và Kurosawa đều dùng những mảnh quay chậm rất ngắn, cắt xen với tốc độ thật.',
  ],
  specs: [
    { label: 'Tốc độ quay', value: '48–120 fps cho người; 240–1.000 fps trở lên cho nước, cháy nổ, va chạm' },
    { label: 'Hệ số chậm', value: 'fps quay ÷ fps phát (96 ÷ 24 = chậm 4 lần)' },
    { label: 'Màn trập', value: '180° theo fps quay (120 fps = 1/240 giây); 90° khi cần khung sắc' },
    { label: 'Bù sáng', value: 'Mỗi lần gấp đôi fps mất 1 stop' },
    { label: 'Thiết bị', value: 'Máy có chế độ HFR, máy Phantom cho tốc độ cực cao, đèn flicker-free' },
  ],
  variants: [
    {
      name: 'Overcranking',
      text: 'Quay trong máy ở fps cao hơn fps phát. Tên gọi có từ thời máy quay tay: người quay tay quay nhanh hơn bình thường để phim chạy qua cửa phim nhiều hơn mỗi giây.',
    },
    {
      name: 'High-speed (siêu chậm)',
      text: 'Từ vài trăm đến hàng nghìn fps bằng máy chuyên dụng như Phantom. Dùng cho hiện tượng vật lý: chất lỏng, cháy nổ, đạn đạo, va chạm. Cần lượng ánh sáng rất lớn và đèn không nhấp nháy.',
    },
    {
      name: 'Slow motion hậu kỳ',
      text: 'Kéo chậm footage tốc độ thường bằng lặp khung, frame blending hoặc nội suy optical flow. Tiện và rẻ, nhưng chỉ đáng tin ở mức chậm nhẹ và trên nền đơn giản.',
    },
    {
      name: 'Slow motion chủ quan',
      text: 'Chỉ những cú máy theo điểm nhìn của một nhân vật được quay hơi chậm, ví dụ 30–48 fps, trong khi phần còn lại của cảnh chạy tốc độ thật. Khán giả cảm thấy sự chú tâm của nhân vật mà hầu như không nhận ra kỹ thuật.',
    },
    {
      name: 'Bullet time',
      text: 'Thời gian gần như đứng yên trong khi điểm nhìn xoay quanh chủ thể, tạo bằng dàn máy ảnh tĩnh chụp lần lượt. Xem [[bullet-time]].',
    },
  ],
  examples: [
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Asakazu Nakai',
      scene:
        'Kambei cạo đầu giả làm nhà sư, bước vào lán để cứu đứa bé bị một tên trộm bắt làm con tin. Máy ở lại bên ngoài. Tên trộm lao ra cửa, khựng lại, rồi đổ xuống đất trong slow motion trước mắt dân làng.',
      why: 'Nhát kiếm không được cho thấy; khán giả chỉ nhìn hậu quả của nó, kéo dài hơn thời gian thật. Kurosawa dùng quay chậm rất ngắn, đúng một nhịp, và chính sự tiết chế đó khiến cái chết có trọng lượng.',
    },
    {
      film: 'The Wild Bunch',
      year: 1969,
      director: 'Sam Peckinpah',
      craft: 'Quay phim: Lucien Ballard; dựng phim: Lou Lombardo',
      scene:
        'Trận đấu súng cuối ở Agua Verde: bốn tay súng già đối đầu cả một đơn vị quân của tướng Mapache. Peckinpah quay bằng nhiều máy chạy ở các tốc độ khác nhau, từ 24 đến 120 fps, rồi cắt xen những thân người đổ chậm vào giữa các cú máy tốc độ thật.',
      why: 'Slow motion không đứng riêng mà bị băm nhỏ và trộn với nhịp dựng dồn dập, nên cái chết vừa hỗn loạn vừa bị kéo dài tới mức khó chịu. Cách dựng này trở thành khuôn mẫu cho phim hành động suốt nhiều thập niên.',
    },
    {
      film: 'Raging Bull',
      year: 1980,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Michael Chapman; dựng phim: Thelma Schoonmaker',
      scene:
        'Jake LaMotta lần đầu thấy Vickie bên hồ bơi công cộng, rồi về sau nhìn cô chào hỏi những người đàn ông khác ở hộp đêm. Các cú máy theo điểm nhìn của Jake được quay hơi chậm, trong khi phần còn lại của cảnh chạy ở tốc độ thật.',
      why: 'Mức chậm rất nhẹ nên khán giả hầu như không nhận ra kỹ thuật, chỉ thấy ánh nhìn của Jake dính chặt vào Vickie. Slow motion ở đây đo sự ám ảnh và ghen tuông chứ không đo hành động.',
    },
    {
      film: 'The Killer',
      year: 1989,
      director: 'John Woo',
      craft: 'Quay phim: Wong Wing-hang, Peter Pau',
      scene:
        'Trận đấu súng cuối trong nhà thờ: sát thủ Ah Jong và thanh tra Li cùng chống lại băng đảng giữa nến, tượng Đức Mẹ và đàn bồ câu trắng. Những cú xoay người, nhào lộn, hai tay hai súng được quay chậm xen với tốc độ thật.',
      why: 'John Woo dàn dựng đấu súng như vũ đạo. Quay chậm cho thấy đường nét của từng động tác và biến bạo lực thành một vở opera về danh dự, phong cách mà phim hành động Hollywood thập niên 1990 học theo.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        'Bà Chan xách cặp lồng xuống cầu thang hẹp đi mua mì, lướt qua ông Chow đang đi lên. Cả hai chuyển động chậm trên nền một bản valse, và mô-típ này lặp lại nhiều lần trong phim với những bộ sườn xám khác nhau.',
      why: 'Không có gì xảy ra ngoài hai người đi ngang qua nhau, nhưng slow motion và nhạc biến thói quen thường ngày thành nghi thức. Khán giả cảm nhận mối tình trước khi hai nhân vật dám thừa nhận nó.',
    },
    {
      film: 'The Hurt Locker',
      year: 2008,
      director: 'Kathryn Bigelow',
      craft: 'Quay phim: Barry Ackroyd',
      scene:
        'Cảnh mở đầu ở Baghdad: quả bom tự chế phát nổ khi người lính gỡ bom đang chạy khỏi nó. Máy quay tốc độ cao ghi lại sỏi đá bật khỏi mặt đường, lớp gỉ rung khỏi nóc một chiếc xe bỏ hoang, sóng chấn động lan qua không khí.',
      why: 'Thay vì quả cầu lửa quen thuộc, khán giả thấy vụ nổ như một hiện tượng vật lý đang lan tới con người. Vài giây cực chậm đủ để hiểu vì sao bộ đồ bảo hộ không cứu được ai.',
    },
  ],
  history:
    'August Musger, linh mục kiêm nhà vật lý người Áo, đăng ký bằng sáng chế năm 1904 cho một thiết bị dùng trống gương để ghi hình ở tốc độ cao rồi chiếu lại chậm. Thời máy quay tay, người quay chỉ cần quay tay quay nhanh hơn bình thường, từ đó có chữ overcranking. Trong mấy thập niên đầu, slow motion chủ yếu phục vụ khoa học, thể thao và phim thời sự. Jean Vigo dùng nó cho đám rước gối lông trong Zéro de conduite (1933), Leni Riefenstahl dùng cho các cảnh nhảy cầu trong Olympia (1938).\n\nBước ngoặt với phim truyện đến từ [[akira-kurosawa|Akira Kurosawa]]: Seven Samurai (1954) chèn những nhịp quay chậm rất ngắn vào cảnh chết. Thế hệ đạo diễn Mỹ cuối thập niên 1960 tiếp nhận ý tưởng này. Arthur Penn kết thúc Bonnie and Clyde (1967) bằng cảnh phục kích quay nhiều máy ở các tốc độ khác nhau, và Sam Peckinpah đẩy nó tới cực điểm trong The Wild Bunch (1969). Từ đó slow motion gắn chặt với bạo lực trên màn ảnh; cuối thập niên 1980, John Woo ở Hồng Kông biến đấu súng quay chậm thành phong cách riêng.\n\nNăm 1999, The Matrix ghép slow motion với dàn máy ảnh tĩnh để tạo [[bullet-time]]. Sang thập niên 2000, máy quay kỹ thuật số tốc độ cao như dòng Phantom của Vision Research cho phép quay hàng nghìn fps mà không tốn phim nhựa, và ngày nay điện thoại cũng quay được 240 fps.',
  milestones: [
    { year: '1904', text: 'August Musger, linh mục và nhà vật lý người Áo, đăng ký bằng sáng chế cho thiết bị quay chậm dùng trống gương.' },
    { year: '1938', text: 'Leni Riefenstahl dùng quay chậm cho các cảnh nhảy cầu trong Olympia, định hình cách quay thể thao về sau.' },
    { year: '1954', text: 'Seven Samurai của Kurosawa đưa những nhịp quay chậm ngắn vào cảnh chết trong phim hành động.' },
    { year: '1967', text: 'Bonnie and Clyde kết thúc bằng cảnh phục kích quay bằng nhiều máy ở các tốc độ khác nhau.' },
    { year: '1969', text: 'The Wild Bunch cắt xen quay chậm với tốc độ thật trong các trận đấu súng, tạo khuôn mẫu cho phim hành động.' },
    { year: '1999', text: 'The Matrix ghép quay chậm với dàn máy ảnh tĩnh thành bullet time.' },
    { year: '2000s', text: 'Máy quay kỹ thuật số tốc độ cao như dòng Phantom đưa mức hàng nghìn fps vào phim truyện và quảng cáo.' },
  ],
  artistry:
    'Slow motion can thiệp thẳng vào chất liệu gốc của điện ảnh là thời gian. Dùng đúng, nó không làm chậm câu chuyện mà làm dày một khoảnh khắc: Kurosawa và Peckinpah buộc người xem ở lại với cái chết lâu hơn mức dễ chịu, còn [[wong-kar-wai|Wong Kar-wai]] biến một lần lướt qua nhau trên cầu thang thành cả một mối tình không thành. Nhà nghiên cứu Stephen Prince cho rằng sức mạnh của Peckinpah nằm ở dựng phim, ở những mảnh quay chậm rất ngắn chen giữa tốc độ thật, chứ không nằm ở bản thân việc làm chậm.\n\nCuộc tranh luận về slow motion gần như trùng với cuộc tranh luận về bạo lực trên màn ảnh: nó khiến ta cảm thấy cái giá của bạo lực, hay khiến bạo lực trở nên đẹp? Câu trả lời tuỳ từng phim. Điều chắc chắn hơn là kỹ thuật này rất dễ thành sáo. Phim ca nhạc, quảng cáo và phim siêu anh hùng dùng nó như cách rẻ nhất để báo rằng khoảnh khắc này quan trọng, và khi khoảnh khắc nào cũng chậm thì không còn khoảnh khắc nào quan trọng nữa.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 2 },
  moods: ['awe', 'elegance', 'dreamlike', 'subjectivity', 'romance'],
  related: [
    { id: 'fast-motion', note: 'Phép đối xứng: quay ít khung hơn tốc độ phát để chuyển động nhanh lên.' },
    { id: 'speed-ramping', note: 'Đổi tốc độ ngay trong một cú máy, thường lao vào slow motion ở điểm va chạm rồi bật ra.' },
    { id: 'frame-rate', note: 'Nền tảng kỹ thuật: slow motion là chênh lệch giữa fps quay và fps phát.' },
    { id: 'shutter-angle', note: 'Quyết định mỗi khung quay chậm sắc hay nhoè, và lượng sáng mất đi ở fps cao.' },
    { id: 'bullet-time', note: 'Biến thể đẩy tới giới hạn: thời gian gần như dừng trong khi điểm nhìn vẫn di chuyển.' },
    { id: 'freeze-frame', note: 'Dừng hẳn thời gian trên một khung duy nhất, thay vì kéo giãn nó.' },
    { id: 'step-printing', note: 'Cách làm chậm khác hẳn về chất: ít khung, in lặp, chuyển động nhoè và giật thay vì mượt.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    {
      title: 'Savage Cinema: Sam Peckinpah and the Rise of Ultraviolent Movies',
      author: 'Stephen Prince',
      year: 1998,
      kind: 'book',
      note: 'Phân tích cách Peckinpah dựng quay chậm xen tốc độ thật.',
    },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Slow motion', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Slow_motion' },
  ],
} satisfies Technique;
