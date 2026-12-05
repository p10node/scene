import type { Technique } from '../../types';

export default {
  id: 'speed-ramping',
  category: 'time',
  name: 'Speed Ramping',
  nameVi: 'Đổi tốc độ trong cú máy',
  aliases: ['Speed ramp', 'Time remapping', 'Ramping', 'Variable speed', 'Ramp tốc độ'],
  tagline: 'Hành động đang lao đi bỗng chậm lại ở khoảnh khắc va chạm rồi bật về tốc độ thật, không một cú cắt nào.',
  definition:
    'Speed ramping (đổi tốc độ trong cú máy) là việc thay đổi tốc độ chuyển động ngay trong một cú máy liền mạch: hành động đang chạy ở tốc độ thật bỗng chậm lại ở khoảnh khắc va chạm, rồi tăng tốc trở lại, hoặc ngược lại. Không có cú cắt nào, nên khán giả cảm thấy thời gian bị co giãn như một sợi thun.\n\nCó hai cách làm. Trong máy quay, máy thay đổi fps trong lúc quay và tự bù sáng bằng màn trập hoặc khẩu độ. Ở hậu kỳ, người dựng quay toàn bộ cú máy ở fps cao rồi dùng đường cong time remapping để quyết định đoạn nào phát chậm, đoạn nào phát nhanh. Speed ramping khác [[slow-motion]] thuần ở chỗ tốc độ thay đổi liên tục, và khác [[freeze-frame]] vì thời gian không dừng hẳn mà chỉ gần như dừng.',
  purpose: [
    'Nhấn khoảnh khắc đỉnh mà không mất đà: cú đấm, cú va chạm, đỉnh của cú nhảy được kéo giãn, trong khi phần trước và sau vẫn giữ năng lượng của tốc độ thật.',
    'Tạo cảm giác quyền năng: nhân vật như kiểm soát được cả thời gian, nhất là trong phim siêu anh hùng và võ thuật.',
    'Diễn tả nhận thức siêu phàm hoặc tính toán: thế giới chậm lại khi nhân vật phân tích từng chi tiết, rồi bật về tốc độ thật khi họ hành động.',
    'Dẫn nhịp theo âm nhạc: tốc độ co giãn khớp với phách nhạc, biến pha hành động thành vũ đạo.',
  ],
  whenToUse: [
    'Đỉnh điểm của một pha hành động, khi cú va chạm cần được nhìn rõ.',
    'Màn xuất hiện của nhân vật, khi cần dáng vẻ uy lực mà vẫn giữ năng lượng.',
    'Cảnh nhân vật có năng lực đặc biệt hoặc cảm nhận thời gian khác người thường.',
    'Video ca nhạc, quảng cáo thể thao, trailer, nơi nhịp hình bám sát nhịp nhạc.',
    'Không nên dùng cho mọi pha hành động trong phim: lặp lại liên tục khiến khán giả mệt và đoán trước được nhịp.',
  ],
  howTo: [
    'Lên kế hoạch đường cong tốc độ từ kịch bản phân cảnh: đoạn nào tốc độ thật, điểm bắt đầu chậm, độ chậm tối đa, điểm trở lại. Đánh dấu khoảnh khắc đỉnh, như cú đấm chạm mặt hay đỉnh của cú nhảy.',
    'Quay toàn bộ cú máy ở fps đủ cho đoạn chậm nhất: 120 fps nếu muốn chậm 5 lần, 240 fps nếu muốn chậm 10 lần trên timeline 24 fps. Bù sáng tương ứng, mỗi lần gấp đôi fps mất 1 stop.',
    'Chọn màn trập theo fps quay, ví dụ khoảng 1/250 giây ở 120 fps. Đoạn phát lại ở tốc độ thật từ footage fps cao sẽ rất ít nhoè, trông sắc và hơi giật; có thể thêm motion blur ở hậu kỳ cho phần đó.',
    'Chỉ đạo diễn viên và đóng thế ở tốc độ thật, dứt khoát; chuyển động máy cũng cần mạnh và rõ hướng để khi kéo chậm vẫn có sức sống.',
    'Nếu ramp trong máy: dùng máy có chức năng ramp với bù sáng tự động, kiểm tra xem máy bù bằng màn trập (đổi độ nhoè) hay bằng khẩu độ (đổi độ sâu trường ảnh), rồi quay thử.',
    'Ở hậu kỳ, dùng công cụ time remapping (Retime Curve trong DaVinci Resolve, Time Remapping trong Premiere Pro và After Effects); làm mượt các điểm chuyển bằng đường cong ease trong khoảng 4–12 khung để tốc độ đổi êm thay vì gãy.',
    'Thiết kế âm thanh theo đường cong tốc độ: tiếng hút gió khi chậm lại, âm trầm kéo dài ở đỉnh, tiếng va chạm bật ra khi trở về tốc độ thật. Thường chính âm nhạc quyết định chỗ đặt ramp.',
    'Phương án ít tiền: điện thoại và máy mirrorless quay 120–240 fps ở 1080p; ramp hoàn toàn trên phần mềm dựng miễn phí.',
  ],
  pitfalls: [
    'Đổi tốc độ gãy khúc, không có đoạn chuyển: hình trông như lỗi dựng. Dùng keyframe có ease.',
    'Quay fps quá thấp rồi ép chậm ở hậu kỳ: hình giật hoặc méo do nội suy đúng ở khoảnh khắc quan trọng nhất.',
    'Ramp không trùng với khoảnh khắc đỉnh của hành động: đoạn chậm rơi vào lúc không có gì xảy ra, năng lượng tụt.',
    'Lạm dụng tới mức thành chữ ký kiểu cách: kiểu ramp chậm, nhanh, chậm đã thành sáo ngữ của phim hành động và video mạng.',
  ],
  specs: [
    { label: 'Tốc độ quay', value: '120–240 fps cho đoạn chậm nhất (chậm 5–10 lần ở 24 fps)' },
    { label: 'Đoạn chuyển', value: 'Khoảng 4–12 khung, đường cong ease' },
    { label: 'Công cụ hậu kỳ', value: 'Time remapping, Retime Curve, nội suy optical flow' },
    { label: 'Ramp trong máy', value: 'Máy có chức năng ramp, bù sáng bằng màn trập hoặc khẩu độ' },
  ],
  variants: [
    { name: 'Ramp xuống', text: 'Từ tốc độ thật chậm dần vào khoảnh khắc đỉnh, thường để kết thúc cú máy hoặc làm điểm cắt sang cảnh khác.' },
    {
      name: 'Chậm, nhanh, chậm',
      text: 'Một hành động liên tục được kéo giãn ở nhiều điểm va chạm, xen giữa là những đoạn tăng tốc. Kiểu đặc trưng của các trận chiến trong 300.',
    },
    {
      name: 'Ramp tới gần đứng yên',
      text: 'Thời gian chậm tới mức gần như dừng trong khi máy vẫn di chuyển, gần với [[bullet-time]].',
    },
    {
      name: 'Ramp trong máy',
      text: 'Máy thay đổi fps khi đang quay và tự bù sáng. Kết quả hữu cơ nhưng phải quyết định ngay tại hiện trường, khó sửa về sau.',
    },
    {
      name: 'Ramp hậu kỳ',
      text: 'Quay fps cao cố định rồi quyết định đường cong khi dựng. Linh hoạt hơn và là cách phổ biến nhất hiện nay.',
    },
  ],
  examples: [
    {
      film: 'The Matrix',
      year: 1999,
      director: 'Lana Wachowski, Lilly Wachowski',
      craft: 'Quay phim: Bill Pope',
      scene:
        'Trên sân thượng, Neo ngả người ra sau né những viên đạn của đặc vụ. Thời gian chậm dần tới mức thấy được đường đạn xoáy trong không khí, máy vòng quanh anh, rồi hành động bật trở lại tốc độ thật.',
      why: 'Đường cong tốc độ biến khả năng của Neo thành thứ khán giả cảm nhận được: anh bắt đầu nhìn thế giới theo cách của Ma Trận, nơi thời gian có thể bị bẻ cong.',
    },
    {
      film: '300',
      year: 2006,
      director: 'Zack Snyder',
      craft: 'Quay phim: Larry Fong',
      scene:
        'Leonidas dẫn quân Sparta xông vào hàng ngũ Ba Tư. Trong một cú máy liền, ông hạ từng đối thủ, tốc độ chậm lại ở mỗi nhát giáo, nhát kiếm rồi tăng tốc tới đòn kế tiếp.',
      why: 'Ramp biến trận chiến thành chuỗi khung tranh sống động, đúng với nguồn gốc truyện tranh của Frank Miller, và tạo ra một khuôn mẫu được phim hành động bắt chước rộng rãi.',
    },
    {
      film: 'Sherlock Holmes',
      year: 2009,
      director: 'Guy Ritchie',
      craft: 'Quay phim: Philippe Rousselot',
      scene:
        'Trong trận đấu quyền tay không, Holmes hình dung trước từng đòn bằng lời dẫn, hình ảnh chạy cực chậm cho thấy điểm yếu trên cơ thể đối thủ; sau đó toàn bộ chuỗi đòn được lặp lại ở tốc độ thật trong vài giây.',
      why: 'Sự tương phản tốc độ diễn tả trí óc phân tích của Holmes: chậm là suy nghĩ, nhanh là hành động. Kỹ thuật trở thành dấu ấn thị giác cho tính cách nhân vật.',
    },
    {
      film: 'RRR',
      year: 2022,
      director: 'S. S. Rajamouli',
      craft: 'Quay phim: K. K. Senthil Kumar',
      scene:
        'Đoạn giữa phim, Bheem cùng bầy thú hoang ập vào bữa tiệc của người Anh. Theo quay phim K. K. Senthil Kumar, đoạn này được xây quanh những hình ảnh slow motion mạnh, như Bheem nhảy từ thùng xe tải giữa vòng vây thú dữ, đan xen với những quãng hành động ở tốc độ gần thật.',
      why: 'Tốc độ liên tục thay đổi như một kiểu nhấn nhá sử thi: khoảnh khắc anh hùng được giữ lại đủ lâu để khán giả reo hò, rồi nhịp hành động lập tức tiếp tục. Phim cho thấy lối dùng tốc độ này đã thành ngôn ngữ chung của bom tấn hành động cả ngoài Hollywood.',
    },
  ],
  history:
    'Thời phim nhựa, đổi fps trong khi quay là việc khó: máy phải có mô-tơ điều tốc, và người quay phải đồng thời chỉnh khẩu độ để bù sáng, nếu không hình sẽ sáng tối thất thường. Vì vậy trong nhiều thập niên, thay đổi tốc độ chủ yếu được làm bằng cách cắt giữa các cú máy quay ở tốc độ khác nhau, như Sam Peckinpah trong The Wild Bunch (1969).\n\nTừ thập niên 1990, máy quay phim nhựa điều khiển điện tử cho phép lập trình thay đổi fps ngay trong cú máy, kèm bù sáng tự động bằng màn trập hoặc khẩu độ, và quảng cáo, video ca nhạc nhanh chóng khai thác. Năm 1999, The Matrix kết hợp đổi tốc độ với [[bullet-time]], đưa ý niệm "bẻ cong thời gian" vào ngôn ngữ phim đại chúng.\n\nThời số, cách làm chuyển hẳn sang hậu kỳ: quay fps cao cố định rồi vẽ đường cong tốc độ trên phần mềm dựng. 300 (2006) của Zack Snyder biến kiểu ramp chậm, nhanh, chậm thành chữ ký và được bắt chước khắp phim hành động và quảng cáo thể thao. Ngày nay, máy quay tốc độ cao rẻ hơn nhiều và điện thoại cũng quay được 240 fps, khiến speed ramping thành một trong những hiệu ứng phổ biến nhất của video mạng xã hội, đồng thời vẫn là công cụ nhấn nhá chủ lực của các bom tấn hành động từ Hollywood tới Ấn Độ.',
  milestones: [
    { year: '1969', text: 'The Wild Bunch tạo cảm giác đổi tốc độ bằng cách cắt xen các máy quay chạy ở nhiều fps khác nhau.' },
    { year: '1990s', text: 'Máy quay phim nhựa điều khiển điện tử cho phép lập trình đổi fps trong cú máy với bù sáng tự động.' },
    { year: '1999', text: 'The Matrix kết hợp đổi tốc độ với bullet time trong cảnh Neo né đạn.' },
    { year: '2006', text: '300 biến kiểu ramp chậm, nhanh, chậm thành phong cách đặc trưng của phim hành động.' },
    { year: '2009', text: 'Sherlock Holmes dùng tương phản tốc độ để diễn tả lối tư duy phân tích của nhân vật.' },
    { year: '2010s', text: 'Điện thoại và máy mirrorless quay 120–240 fps, speed ramping lan rộng trên mạng xã hội.' },
  ],
  artistry:
    'Speed ramping là kỹ thuật của thời đại số, khi thời gian trên màn ảnh trở thành một đường cong có thể vẽ lại tuỳ ý. Ở dạng tốt nhất, nó là một hình thức nhấn nhá giống nhịp chậm lại của vũ công trước cú xoay: khán giả vừa thấy vẻ đẹp của chuyển động vừa giữ được cảm giác tốc độ. The Matrix và Sherlock Holmes thuyết phục vì đường cong tốc độ mang thông tin về cách nhân vật cảm nhận thế giới.\n\nVấn đề của speed ramping là nó quá dễ làm và quá dễ nhận ra. Sau 300, kiểu ramp chậm, nhanh, chậm lan khắp trailer, quảng cáo và video mạng tới mức khán giả đoán trước được nhịp, và phim nào dùng nó cho mọi pha đánh nhau đều dễ bị chê là kiểu cách. Những người dùng hay nhất tiết chế: một hai cú ramp đúng khoảnh khắc đỉnh có sức nặng hơn hàng chục cú rải đều.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['energy', 'power', 'tension', 'awe'],
  related: [
    { id: 'slow-motion', note: 'Thành phần chính của hầu hết các cú ramp; slow motion thuần giữ một tốc độ cố định.' },
    { id: 'fast-motion', note: 'Đầu kia của đường cong, khi ramp tăng tốc giữa hai khoảnh khắc chậm.' },
    { id: 'bullet-time', note: 'Hay đi cùng ramp: thời gian chậm tới gần dừng trong khi điểm nhìn xoay quanh chủ thể.' },
    { id: 'frame-rate', note: 'Ramp hậu kỳ phụ thuộc fps quay; ramp trong máy là thay đổi fps theo thời gian thực.' },
    { id: 'shutter-angle', note: 'Ramp trong máy thường bù sáng bằng màn trập, làm độ nhoè thay đổi theo tốc độ.' },
    { id: 'freeze-frame', note: 'Điểm cuối của một cú ramp xuống: thời gian dừng hẳn.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'American Cinematographer Manual', kind: 'book', note: 'Có phần về quay tốc độ thay đổi và bù sáng.' },
    { title: 'Slow motion', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Slow_motion', note: 'Bài nền về cơ chế quay chậm, thành phần chính của speed ramping.' },
  ],
} satisfies Technique;
