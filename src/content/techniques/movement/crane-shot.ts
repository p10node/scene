import type { Technique } from '../../types';

export default {
  id: 'crane-shot',
  category: 'movement',
  name: 'Crane Shot',
  nameVi: 'Cú máy cần cẩu',
  aliases: ['Boom shot', 'Jib shot', 'Cú máy cẩu', 'Plan à la grue', 'Technocrane shot'],
  tagline: 'Máy rời mặt đất, bay lên khỏi đầu nhân vật để thấy cả quảng trường, hoặc sà từ trên cao xuống một chiếc chìa khoá trong lòng bàn tay.',
  definition:
    'Crane shot là cú máy thực hiện bằng cần cẩu, một cánh tay dài có đối trọng mang máy quay, cho phép máy nâng lên, hạ xuống, quét ngang theo cung tròn và tịnh tiến cùng lúc. Trong khung, chuyển động thường bắt đầu ở cỡ cảnh gần, ngang tầm mắt và kết thúc ở toàn cảnh nhìn từ trên cao, hoặc ngược lại. Vì máy đổi cả độ cao lẫn vị trí, phối cảnh thay đổi liên tục và khán giả có cảm giác bay lơ lửng trên không gian.\n\nCrane khác [[pedestal]] ở biên độ và quỹ đạo: pedestal nâng hạ thẳng vài chục cm, crane đi hàng mét tới hàng chục mét theo những đường cong. Khác [[drone-shot]], crane bám được rất sát diễn viên và lặp lại chính xác qua nhiều take. Cú cần cẩu thường đi kèm [[tilt]] để giữ chủ thể trong khung khi máy bay lên, và hay được dùng trong [[long-take]] để nối nhiều không gian.',
  purpose: [
    'Mở cảnh hoành tráng: máy nâng từ nhân vật lên để lộ cả thị trấn, chiến trường, đám đông, xác lập quy mô của câu chuyện.',
    'Dẫn mắt từ toàn thể tới chi tiết: máy sà từ trên cao xuống một vật nhỏ, cho khán giả biết chi tiết đó là then chốt của cả cảnh.',
    'Khép cảnh, khép phim: nâng lên khỏi nhân vật là cách chia tay, đặt họ trở lại giữa thế giới rộng lớn.',
    'Nhìn từ vị trí siêu việt: máy ở trên cao cho cái nhìn như của số phận, của Thượng đế, khách quan và đôi khi lạnh lùng.',
    'Tạo một chuỗi liên tục phức tạp: cần cẩu nối nhiều nhân vật, nhiều không gian trong một cú máy, như một vũ đạo.',
  ],
  whenToUse: [
    'Cảnh mở đầu cần giới thiệu bối cảnh lớn và nhân vật chính trong cùng một chuyển động.',
    'Cảnh cao trào hoặc kết phim, khi câu chuyện cá nhân cần được đặt vào bức tranh lớn.',
    'Cảnh tiệc, quảng trường, đám đông mà máy cần đi qua nhiều nhóm người.',
    'Cảnh nhạc kịch, vũ đạo, nơi chuyển động máy là một phần của vũ đạo.',
    'Không nên dùng cần cẩu chỉ vì có sẵn trong ngân sách: cú bay lên không có lý do kể chuyện chỉ là phô trương.',
  ],
  howTo: [
    'Xác định khung đầu, khung cuối và quỹ đạo giữa hai khung; vẽ sơ đồ từ trên xuống và mặt cắt đứng.',
    'Chọn loại cẩu: jib 2–4 m cho dự án nhỏ, cần cẩu có người ngồi (ride-on) cho cú máy phức tạp, Technocrane cần ống lồng 6–15 m có đầu máy điều khiển từ xa cho chuyển động vừa nâng vừa thò thụt.',
    'Lên kế hoạch an toàn: cần cẩu nặng, cần mặt bằng vững, khoảng trống quanh cánh tay, tránh dây điện. Kỹ thuật viên cẩu (crane technician) chịu trách nhiệm cân đối trọng.',
    'Phân vai: crane operator điều khiển cánh tay, camera operator điều khiển đầu máy (pan, tilt) qua tay quay hoặc remote head, focus puller kéo nét từ xa.',
    'Ống 18–35mm cho cú bay mở rộng bối cảnh; tránh ống dài vì mọi rung lắc của cánh tay sẽ bị phóng đại.',
    'Dàn dựng diễn viên và đám đông khớp nhịp với chuyển động; tập nhiều lần với stand-in trước khi quay.',
    'Ít tiền: jib gắn trên chân máy và đối trọng bằng tạ, hoặc drone cho cú bay ngoài trời (nhưng drone không bám sát diễn viên được như cẩu).',
  ],
  pitfalls: [
    'Rung lắc cuối hành trình khi cánh tay dừng đột ngột: giảm tốc mềm, chọn đầu máy có ổn định.',
    'Lộ đèn, thiết bị, ê-kíp ở khung cao: kiểm tra khung cuối ở độ cao tối đa.',
    'Cú bay lên vô cớ ở cuối mỗi cảnh: lặp lại làm chuyển động mất ý nghĩa và trông như video quảng cáo.',
    'Mất nét khi khoảng cách thay đổi lớn: focus puller cần đánh dấu nhiều điểm và tập kỹ.',
    'Thiếu thời gian: dựng và cân cần cẩu mất hàng giờ; lên lịch cú cẩu vào lúc cả đoàn sẵn sàng.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Jib, cần cẩu ride-on, Technocrane hoặc cần cẩu ống lồng' },
    { label: 'Chiều dài cánh tay', value: '2–4 m cho jib; 6–15 m cho Technocrane' },
    { label: 'Ống kính', value: '18–35mm' },
    { label: 'Ê-kíp máy', value: 'Crane operator, kỹ thuật viên cẩu, camera operator, focus puller' },
    { label: 'Thời gian dựng', value: 'Từ một tới vài giờ tuỳ loại cẩu' },
  ],
  variants: [
    {
      name: 'Crane up',
      text: 'Máy nâng lên từ nhân vật để lộ bối cảnh rộng. Cú kết phim và cú phát lộ quy mô kinh điển.',
    },
    {
      name: 'Crane down',
      text: 'Máy sà từ trên cao xuống nhân vật hoặc một chi tiết, dẫn mắt khán giả từ toàn thể tới điểm then chốt.',
    },
    {
      name: 'Crane trong cú máy dài',
      text: 'Cần cẩu kết hợp dolly đi qua nhiều không gian và nhân vật, như cảnh mở đầu của Touch of Evil.',
    },
    {
      name: 'Technocrane',
      text: 'Cần cẩu ống lồng có thể thò thụt khi đang quay, đầu máy điều khiển từ xa, cho chuyển động bay luồn qua vật cản.',
    },
  ],
  examples: [
    {
      film: 'Notorious',
      year: 1946,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Ted Tetzlaff',
      scene:
        'Bữa tiệc trong dinh thự của Sebastian nhìn từ đỉnh cầu thang. Máy sà xuống qua đám khách khứa, tiến vào cận cảnh chiếc chìa khoá hầm rượu mà Alicia đang nắm chặt trong tay.',
      why: 'Cú cẩu dẫn mắt khán giả từ toàn thể buổi tiệc tới chi tiết duy nhất quan trọng. Khán giả biết điều mà những vị khách không biết, và cả cảnh tiệc biến thành cuộc chạy đua với thời gian.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      director: 'Orson Welles',
      craft: 'Quay phim: Russell Metty',
      scene:
        'Cảnh mở đầu: một quả bom hẹn giờ được đặt vào cốp xe. Máy bay lên, bám chiếc xe qua thị trấn biên giới, gặp đôi vợ chồng Vargas đi bộ, và kết thúc khi chiếc xe nổ tung.',
      why: 'Cú cẩu dài liên tục giữ quả bom trong ý thức khán giả suốt hơn ba phút. Máy biết điều nhân vật không biết, và mỗi giây không cắt là một giây đếm ngược.',
    },
    {
      film: 'I Am Cuba',
      year: 1964,
      director: 'Mikhail Kalatozov',
      craft: 'Quay phim: Sergey Urusevsky',
      scene:
        'Đám tang một sinh viên cách mạng. Máy bắt đầu giữa đường phố, nâng lên dọc mặt tiền toà nhà vài tầng, đi vào một xưởng thuốc lá nơi công nhân treo lá cờ Cuba, rồi bay ra ngoài cửa sổ lơ lửng trên đoàn người đưa tang.',
      why: 'Cú máy bay lên như linh hồn người chết, nối đám tang với lao động và lá cờ trong một nhịp duy nhất. Kỹ thuật táo bạo biến nỗi đau cá nhân thành tuyên ngôn tập thể.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      director: 'Sergio Leone',
      craft: 'Quay phim: Tonino Delli Colli',
      scene:
        'Jill vừa xuống tàu ở ga Flagstone, không ai đón. Cô đi vào nhà ga và máy nâng lên qua mái nhà, lộ ra cả thị trấn miền Tây đang xây dựng nhộn nhịp, nhạc Morricone dâng lên.',
      why: 'Cú cẩu biến khoảnh khắc thất vọng của nhân vật thành lời giới thiệu cả một thế giới mới. Âm nhạc và chuyển động cùng dâng lên, báo hiệu câu chuyện của Jill gắn với sự ra đời của miền Tây.',
    },
    {
      film: 'La La Land',
      year: 2016,
      director: 'Damien Chazelle',
      craft: 'Quay phim: Linus Sandgren',
      scene:
        'Cảnh mở đầu trên đường cao tốc tắc nghẽn ở Los Angeles. Máy trên cần cẩu luồn giữa các xe, bay lên, hạ xuống theo những người lái xe nhảy múa trên nóc ô tô trong màn ca nhạc "Another Day of Sun".',
      why: 'Cần cẩu biến cảnh tắc đường thành sân khấu nhạc kịch, chuyển động máy hoà làm một với vũ đạo. Ngay từ cảnh đầu, phim tuyên bố nó thuộc về truyền thống nhạc kịch Hollywood cổ điển.',
    },
  ],
  history:
    'Một trong những thiết bị nâng máy sớm nhất là tháp thang máy đặt trên ray mà D. W. Griffith cho dựng để quay bối cảnh Babylon khổng lồ trong Intolerance (1916), cho phép máy hạ dần từ trên cao về phía đoàn diễn viên đông đảo. Cuối thập niên 1920, Universal chế tạo một cần cẩu lớn cho phim Broadway (1929) của Paul Fejos, mở đường cho cần cẩu trở thành thiết bị chuẩn của các hãng phim.\n\nThời [[classical-hollywood|Hollywood cổ điển]], cần cẩu là biểu tượng của sản xuất lớn. [[alfred-hitchcock|Hitchcock]] dùng nó để dẫn mắt từ toàn cảnh tới chi tiết, như cú bay qua phòng khiêu vũ tới đôi mắt người nhạc công trong Young and Innocent (1937) và cú sà xuống chiếc chìa khoá trong Notorious (1946). [[orson-welles|Orson Welles]] đẩy cú cẩu lên thành cú máy dài phức tạp ở cảnh mở đầu Touch of Evil (1958).\n\nTừ thập niên 1970, cần cẩu có đầu máy điều khiển từ xa như Louma của Pháp cho phép máy luồn vào những chỗ người không ngồi được. Technocrane với cánh tay ống lồng mở thêm khả năng thò thụt khi đang quay. Từ thập niên 2010, drone thay thế cần cẩu cho nhiều cú bay ngoài trời, nhưng cần cẩu vẫn không thể thiếu khi cần bám sát diễn viên và lặp lại chính xác.',
  milestones: [
    { year: '1916', text: 'Intolerance dùng tháp thang máy trên ray để quay bối cảnh Babylon từ trên cao.' },
    { year: '1929', text: 'Universal chế tạo cần cẩu lớn cho phim Broadway của Paul Fejos.' },
    { year: '1937', text: 'Young and Innocent: Hitchcock bay máy qua phòng khiêu vũ tới đôi mắt người nhạc công.' },
    { year: '1958', text: 'Touch of Evil mở đầu bằng cú cẩu liên tục hơn ba phút.' },
    { year: '1970s', text: 'Cần cẩu có đầu máy điều khiển từ xa như Louma ra đời.' },
    { year: '2010s', text: 'Drone thay thế cần cẩu cho nhiều cú bay ngoài trời.' },
  ],
  artistry:
    'Cú cần cẩu là chuyển động của sự hoành tráng: nó cho máy quay thoát khỏi tầm mắt con người và nhìn thế giới từ vị trí của chim, của số phận. Những cú cẩu được nhớ lâu đều có hai đầu mang nghĩa khác nhau: một chi tiết và cả bối cảnh, một cá nhân và cả cộng đồng. Hitchcock dùng nó để dẫn mắt, Welles để kéo dài hồi hộp, Kalatozov để biến chính trị thành thơ.\n\nVì đắt và dễ gây ấn tượng, cần cẩu dễ bị lạm dụng như dấu hiệu của ngân sách. Cú bay lên ở cuối cảnh để khép lại đã thành sáo trong phim thương mại và quảng cáo. Từ khi có drone, cảm giác bay không còn hiếm, và giá trị của cần cẩu nằm ở độ chính xác: bám sát diễn viên, luồn qua không gian hẹp, lặp lại hoàn hảo, những điều drone khó làm.',
  ratings: { difficulty: 4, impact: 4, ubiquity: 3, cost: 4 },
  moods: ['awe', 'elegance', 'revelation', 'objectivity'],
  related: [
    { id: 'pedestal', note: 'Pedestal là chuyển động dọc ngắn và thẳng; crane là phiên bản lớn với biên độ hàng mét và quỹ đạo cong.' },
    { id: 'drone-shot', note: 'Drone thay thế cần cẩu cho cú bay ngoài trời, nhưng không bám sát diễn viên và lặp lại chính xác như cẩu.' },
    { id: 'overhead-shot', note: 'Cần cẩu là cách phổ biến để đặt máy ở góc nhìn thẳng từ trên xuống.' },
    { id: 'long-take', note: 'Cú cẩu thường là xương sống của những cú máy dài phức tạp.' },
    { id: 'establishing-shot', note: 'Cú cẩu nâng lên là cách mở cảnh hoành tráng, giới thiệu cả bối cảnh lẫn nhân vật.' },
    { id: 'dolly-out', note: 'Cú lùi máy lớn thường kết hợp nâng cẩu, hai chuyển động hoà làm một.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book' },
    { title: 'Crane shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Crane_shot' },
  ],
} satisfies Technique;
