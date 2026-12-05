import type { Technique } from '../../types';

export default {
  id: 'fast-motion',
  category: 'time',
  name: 'Fast Motion',
  nameVi: 'Quay nhanh',
  aliases: ['Undercranking', 'Accelerated motion', 'Accéléré', 'Tua nhanh', 'Chuyển động nhanh'],
  tagline: 'Máy ghi ít khung hình hơn mức phát, để người và xe trên màn ảnh lao đi vội vã như trong một phim hài câm.',
  definition:
    'Fast motion (quay nhanh) làm chuyển động trên màn ảnh diễn ra nhanh hơn ngoài đời. Cách kinh điển là undercranking: máy quay ghi ít khung hình mỗi giây hơn tốc độ phát. Quay 12 fps rồi phát 24 fps, mọi hành động chạy nhanh gấp đôi; quay 6 fps thì nhanh gấp bốn. Người đi bộ thành vội vã, xe cộ lao vút, mây trôi như nước chảy.\n\nFast motion là phép đối xứng của [[slow-motion]]. Nó khác [[time-lapse]] ở mức độ và cách ghi: time-lapse chụp từng khung cách nhau hàng giây tới hàng giờ để nén cả ngày thành vài giây, còn fast motion vẫn quay liên tục, chỉ chậm hơn tốc độ chuẩn một chút hoặc vài lần. Ở mức nhẹ, ví dụ quay 20–22 fps, hiệu ứng gần như không lộ nhưng khiến pha hành động trông nhanh và mạnh hơn.',
  purpose: [
    'Gây cười: chuyển động giật cục, vội vã tự nó đã hài, gợi phim câm và hoạt hình, hợp với rượt đuổi và tình huống trớ trêu.',
    'Diễn tả trạng thái hưng phấn, mất kiểm soát: khi nhân vật bị chất kích thích, deadline hay cơn điên cuốn đi, thế giới chạy nhanh hơn khả năng họ nắm bắt.',
    'Nén thời gian của một hoạt động lặp lại: dọn nhà, chuẩn bị, chờ đợi được gói vào một nhịp ngắn mà vẫn giữ tính liên tục của cú máy.',
    'Tăng tốc độ và sức mạnh của hành động: đòn đánh, cú lái xe quay chậm hơn chuẩn vài khung trông nhanh và nguy hiểm hơn mà vẫn an toàn cho người đóng thế.',
    'Tạo khoảng cách và mỉa mai: con người chạy cuống cuồng như máy khiến khán giả nhìn họ từ bên ngoài, như nhìn một trò hề.',
  ],
  whenToUse: [
    'Cảnh rượt đuổi hài, slapstick, hoặc khi muốn nhại phim câm.',
    'Cảnh nhân vật lên cơn hưng phấn vì thuốc, rượu hoặc lao vào công việc không ngừng nghỉ.',
    'Cảnh nén thời gian của một hoạt động dài mà không muốn dùng nhiều cú cắt.',
    'Pha hành động, lái xe, võ thuật cần trông nhanh hơn mức diễn viên thực hiện an toàn được.',
    'Không nên dùng cho cảnh cảm xúc nghiêm trọng trừ khi muốn mỉa mai: tốc độ nhanh gần như luôn gợi tiếng cười.',
  ],
  howTo: [
    'Tính hệ số trước khi quay: fps phát chia fps quay. Trên timeline 24 fps, quay 18 fps nhanh 1,33 lần, 12 fps nhanh 2 lần, 8 fps nhanh 3 lần, 6 fps nhanh 4 lần. Để tăng tốc kín đáo cho hành động, chọn 20–22 fps.',
    'Đặt dự án ở 24 hoặc 25 fps rồi bật chế độ tốc độ thay đổi của máy (S&Q, VFR, off-speed tuỳ hãng) ở fps thấp. Máy phim nhựa có mô-tơ điều tốc làm được việc này trực tiếp.',
    'Chọn góc màn trập: giữ 180° thì fps thấp đồng nghĩa phơi lâu hơn (12 fps là 1/24 giây), chuyển động nhoè mạnh. Muốn từng khung sắc và chuyển động giật kiểu phim câm, thu góc về 45–90°.',
    'Bù sáng: mỗi lần giảm nửa fps được thêm 1 stop ánh sáng. Ngoài trời, gắn thêm ND hoặc khép khẩu để hình không cháy.',
    'Chỉ đạo diễn xuất theo mục đích: với hài, diễn viên diễn nhịp bình thường hoặc hơi chậm để khi tăng tốc vẫn đọc được biểu cảm; với hành động, diễn ở tốc độ an toàn và để máy quay trả lại độ nhanh.',
    'Lên phương án âm thanh: tiếng thu ở fps thấp không dùng được. Thu wild track tại hiện trường, rồi dựng lại bằng tiếng động và nhạc; hài slapstick thường hợp với nhạc nhanh, nhịp rõ.',
    'Phương án ít tiền: tăng tốc footage 24 fps ở hậu kỳ bằng cách bỏ khung. Nhanh và rẻ, nhưng mỗi khung giữ độ nhoè của 24 fps nên chuyển động trông khác với undercranking thật.',
  ],
  pitfalls: [
    'Tăng tốc cảnh nghiêm túc khiến khán giả bật cười ngoài ý muốn. Chiếu thử cho người xem trước khi chốt.',
    'Tăng tốc hành động quá tay: chuyển động lộ giật, khán giả nhận ra mánh và mất cảm giác nguy hiểm. Với pha hành động, chỉ quay chậm hơn chuẩn vài khung.',
    'Quên bù phơi sáng ở fps thấp, hình cháy trắng ngoài trời. Chuẩn bị đủ bộ kính ND.',
    'Xe cộ, khói, nước, đám đông ở hậu cảnh để lộ hiệu ứng khi chỉ muốn tăng tốc kín đáo. Kiểm soát hậu cảnh hoặc chọn góc máy loại bỏ chúng.',
  ],
  specs: [
    { label: 'Tốc độ quay', value: '6–18 fps cho hài; 20–22 fps để tăng tốc hành động kín đáo' },
    { label: 'Hệ số nhanh', value: 'fps phát ÷ fps quay (24 ÷ 12 = nhanh 2 lần)' },
    { label: 'Màn trập', value: '180° cho nhoè tự nhiên; 45–90° cho chuyển động sắc và giật' },
    { label: 'Bù sáng', value: 'Mỗi lần giảm nửa fps thêm 1 stop, cần ND' },
  ],
  variants: [
    {
      name: 'Undercranking hài',
      text: 'Tốc độ thấp rõ rệt, khoảng 8–16 fps, chuyển động giật cục kiểu phim câm và hoạt hình. Dùng cho slapstick, rượt đuổi, nhại phong cách cũ.',
    },
    {
      name: 'Undercranking kín đáo',
      text: 'Quay chậm hơn chuẩn vài khung cho pha đánh nhau, rượt xe, đóng thế. Khán giả không nhận ra kỹ thuật, chỉ thấy hành động nhanh và mạnh hơn.',
    },
    {
      name: 'Hiệu ứng phim câm',
      text: 'Phim câm thường quay khoảng 16–20 fps; khi chiếu ở 24 fps, mọi chuyển động trông nhanh và giật. Đây là lý do nhiều người nghĩ phim câm vốn "chạy nhanh".',
    },
    {
      name: 'Tăng tốc hậu kỳ',
      text: 'Bỏ khung trên phần mềm dựng từ footage tốc độ thường. Tiện cho cảnh nén thời gian, nhưng độ nhoè không khớp với chuyển động nhanh.',
    },
    {
      name: 'Time-lapse',
      text: 'Dạng cực đoan, chụp từng khung cách nhau hàng giây tới hàng giờ thay vì quay liên tục. Xem [[time-lapse]].',
    },
  ],
  examples: [
    {
      film: 'Zazie dans le métro',
      year: 1960,
      director: 'Louis Malle',
      scene:
        'Cô bé Zazie lên Paris ở với người chú và liên tục trốn đi khám phá thành phố. Những màn rượt đuổi qua phố xá, chợ trời được quay ở tốc độ thấp, nhân vật lao đi giật cục như nhân vật hoạt hình.',
      why: 'Malle mượn ngôn ngữ phim câm và hoạt hình để chuyển thể cuốn tiểu thuyết đầy trò chơi chữ của Raymond Queneau. Tốc độ phi thực của chuyển động tương đương với sự hỗn loạn của ngôn từ trong sách.',
    },
    {
      film: `A Hard Day's Night`,
      year: 1964,
      director: 'Richard Lester',
      craft: 'Quay phim: Gilbert Taylor',
      scene: `The Beatles thoát khỏi phòng tập, chạy ra một bãi đất trống và đùa nghịch theo bài "Can't Buy Me Love". Những cú máy từ trên cao xen với các đoạn tăng tốc biến bốn chàng trai thành những đứa trẻ vừa được thả ra.`,
      why: 'Tốc độ nhanh, dựng theo nhịp nhạc tạo cảm giác tự do bột phát, thoát khỏi lịch trình ngột ngạt của ngôi sao. Phân đoạn thường được xem là tiền thân của video ca nhạc.',
    },
    {
      film: 'A Clockwork Orange',
      year: 1971,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Alex đưa hai cô gái gặp ở cửa hàng đĩa nhạc về phòng mình. Cuộc truy hoan được quay ở tốc độ rất thấp, diễn ra nhanh như phim hài câm, trên nền bản William Tell Overture phiên bản điện tử.',
      why: 'Tăng tốc biến tình dục thành một trò máy móc vô cảm, vừa buồn cười vừa đáng sợ. Nhịp hài khiến khán giả thấy sự trống rỗng trong khoái lạc của Alex.',
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Matthew Libatique',
      scene:
        'Sara Goldfarb bắt đầu uống thuốc giảm cân. Bà dọn dẹp căn hộ với tốc độ chóng mặt, máy quay đứng yên trong khi thời gian bị nén lại quanh bà.',
      why: 'Fast motion biến tác dụng của thuốc thành trải nghiệm thị giác: thế giới của Sara tăng tốc trong khi tâm trí bà bắt đầu trượt khỏi thực tại. Sự hăng hái trông buồn cười lúc đầu dần trở nên đáng sợ.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Quay phim: John Seale',
      scene:
        'Những cuộc rượt đuổi trên sa mạc giữa cỗ xe War Rig của Furiosa và đoàn xe của Immortan Joe. Theo John Seale, khoảng một nửa số cú máy không chạy ở 24 fps: Miller chỉnh tốc độ từng cú ở khâu dựng, nhiều cú được tăng tốc nhẹ khiến xe và người lao đi nhanh hơn thực tế.',
      why: 'Mức tăng tốc kín đáo giữ cảm giác thật của đóng thế thực tế nhưng đẩy nhịp lên gần như hoạt hình, đúng với tinh thần truyện tranh của thế giới Mad Max.',
    },
  ],
  history: `Thời máy quay tay, tốc độ khung hình phụ thuộc vào tay người quay. Quay chậm tay hơn bình thường, gọi là undercranking, làm chuyển động nhanh lên khi chiếu. Phim câm không có tốc độ chuẩn, phổ biến khoảng 16–20 fps, và người chiếu phim thường chạy máy nhanh hơn, nên nhiều phim trông vội vã hơn ý đồ ban đầu. Các phim hài của hãng Keystone do Mack Sennett sản xuất dùng undercranking có chủ đích cho những màn rượt đuổi của đội cảnh sát vụng về Keystone Cops.\n\nPhim nói cuối thập niên 1920 khoá tốc độ ở 24 fps để âm thanh đồng bộ, biến fast motion thành một hiệu ứng có chủ ý thay vì sai số. Những năm 1960, các đạo diễn châu Âu dùng nó để phá vỡ hiện thực: Louis Malle trong Zazie dans le métro (1960), Richard Lester trong A Hard Day's Night (1964). [[stanley-kubrick|Stanley Kubrick]] dùng nó để mỉa mai trong A Clockwork Orange (1971), còn truyền hình Anh biến những màn rượt đuổi tăng tốc thành motif hài kinh điển trong The Benny Hill Show.\n\nPhim hành động khai thác dạng kín đáo: quay chậm hơn chuẩn vài khung để pha đánh nhau và rượt xe trông nhanh hơn. Thời số, tăng tốc ở hậu kỳ trở nên dễ dàng, và fast motion xuất hiện khắp video ca nhạc, quảng cáo, cảnh nén thời gian như trong Requiem for a Dream (2000). Mad Max: Fury Road (2015) cho thấy tăng tốc có kiểm soát vẫn là công cụ mạnh của phim hành động dựa trên đóng thế thật, bên cạnh hình thức cực đoan của nó là [[time-lapse]].`,
  milestones: [
    { year: '1910s', text: 'Phim hài Keystone của Mack Sennett dùng undercranking có chủ đích cho các màn rượt đuổi.' },
    { year: 'Cuối thập niên 1920', text: 'Phim nói chuẩn hoá 24 fps, biến fast motion từ sai số thành hiệu ứng có chủ ý.' },
    { year: '1960', text: 'Zazie dans le métro của Louis Malle dùng tăng tốc như ngôn ngữ hoạt hình trong phim người đóng.' },
    { year: '1964', text: `A Hard Day's Night kết hợp tăng tốc và dựng theo nhạc trong phân đoạn "Can't Buy Me Love".` },
    { year: '1971', text: 'A Clockwork Orange dùng fast motion để mỉa mai bạo lực và tình dục.' },
    { year: '2000', text: 'Requiem for a Dream dùng tăng tốc để diễn tả tác động của thuốc lên nhân vật.' },
    { year: '2015', text: 'Mad Max: Fury Road dùng tăng tốc kín đáo cho các cảnh rượt đuổi đóng thế thật.' },
  ],
  artistry:
    'Fast motion mang trong mình ký ức của phim câm, nên nó gần như luôn kéo theo tiếng cười. Đó vừa là sức mạnh vừa là cái bẫy. Các đạo diễn giỏi dùng chính liên tưởng ấy để mỉa mai: Kubrick biến cảnh truy hoan thành trò hề máy móc, Aronofsky biến sự hăng hái của một bà mẹ cô đơn thành dấu hiệu nghiện ngập. Khán giả bật cười rồi nhận ra mình đang nhìn một bi kịch.\n\nỞ dạng kín đáo, fast motion là một trong những mánh lâu đời và hiệu quả nhất của phim hành động, vì gần như không ai nhận ra. Ở dạng lộ liễu, nó dễ thành sáo: chuỗi tăng tốc kèm nhạc vui đã thành ký hiệu rẻ tiền cho "thời gian trôi qua" trong phim hài và video mạng. Những lần dùng đáng nhớ đều có một điểm chung: tốc độ phi tự nhiên phản ánh một trạng thái phi tự nhiên của nhân vật hoặc của thế giới.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 3, cost: 1 },
  moods: ['comedy', 'energy', 'chaos'],
  related: [
    { id: 'slow-motion', note: 'Phép đối xứng: quay nhiều khung hơn tốc độ phát để kéo giãn thời gian.' },
    { id: 'time-lapse', note: 'Dạng cực đoan, chụp từng khung cách nhau để nén hàng giờ thành vài giây.' },
    { id: 'frame-rate', note: 'Nền tảng kỹ thuật: fast motion là chênh lệch giữa fps quay và fps phát.' },
    { id: 'speed-ramping', note: 'Đổi tốc độ ngay trong một cú máy, có thể vọt từ nhanh sang chậm.' },
    { id: 'step-printing', note: 'Một cách tăng tốc ở khâu in: bỏ bớt khung thay vì quay chậm tay.' },
    { id: 'jump-cut', note: 'Cách nén thời gian khác: cắt bỏ thay vì tăng tốc, cũng tạo cảm giác giật cục.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Có phần về tốc độ quay thời phim câm.' },
    { title: 'Fast motion', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Fast_motion' },
  ],
} satisfies Technique;
