import type { Technique } from '../../types';

export default {
  id: 'dolly-out',
  category: 'movement',
  name: 'Dolly Out',
  nameVi: 'Kéo máy ra',
  aliases: ['Pull back', 'Pull out', 'Track out', 'Dolly back', 'Travelling arrière', 'Lùi máy'],
  tagline: 'Máy lùi dần khỏi nhân vật, khung hình nới rộng cho tới khi thế giới quanh họ lộ ra và họ chỉ còn là một chấm nhỏ.',
  definition:
    'Dolly out là chuyển động đưa cả máy quay lùi xa khỏi chủ thể, thường trên dolly chạy ray hoặc trên cần cẩu. Trong khung, chủ thể nhỏ dần, bối cảnh nới rộng ra bốn phía, và vì máy thật sự đổi vị trí nên các lớp tiền cảnh lần lượt xuất hiện từ mép khung. Kiểu này thường kết thúc ở một toàn cảnh, nơi nhân vật đặt trong tương quan với không gian, đám đông hay thiên nhiên.\n\nDolly out khác [[zoom]] ra ở chỗ zoom chỉ thu nhỏ hình mà không thêm tiền cảnh, phối cảnh không đổi; dolly out cho cảm giác rời xa thật sự. Cú lùi máy để lộ thông tin bất ngờ là một dạng [[reveal-shot]]. Nó là chuyển động ngược của [[dolly-in]], và khi được nâng lên bằng cần cẩu, ranh giới với [[crane-shot]] trở nên mờ.',
  purpose: [
    'Phát lộ quy mô: bắt đầu ở một người, kết thúc ở hàng trăm người hoặc cả thành phố, khán giả hiểu số phận cá nhân nằm trong một bi kịch lớn hơn.',
    'Tách nhân vật khỏi thế giới: máy rời đi trong khi họ đứng yên, gợi cô đơn, bị bỏ rơi hoặc đã đến hồi kết.',
    'Thay đổi nghĩa của khung đầu: những gì tưởng là toàn bộ câu chuyện hoá ra chỉ là một góc của bức tranh lớn.',
    'Khép cảnh, khép phim: lùi ra là cách điện ảnh nói lời chia tay, trả nhân vật về với thế giới của họ.',
  ],
  whenToUse: [
    'Cảnh kết phim hoặc kết một chương, khi câu chuyện cá nhân cần được đặt vào bối cảnh lớn.',
    'Nhân vật nhận ra mình cô độc, bị bỏ lại, hoặc vừa mất tất cả.',
    'Phát lộ hậu quả của chiến tranh, thảm hoạ, tội ác mà cận cảnh không chứa nổi.',
    'Mở cảnh bằng một chi tiết rồi lùi ra cho biết chi tiết đó nằm ở đâu.',
    'Không nên lùi máy khi khán giả cần ở gần nhân vật để đọc cảm xúc; cú lùi sớm cắt đứt sự đồng cảm.',
  ],
  howTo: [
    'Chốt khung cuối trước: đó là bức tranh mà cú máy hướng tới. Mọi thứ trong khung cuối, kể cả đám đông và bối cảnh xa, phải được dàn dựng và chiếu sáng sẵn.',
    'Chọn thiết bị theo biên độ: dolly và ray 3–10 m cho cú lùi trong phòng; cần cẩu hoặc Technocrane cho cú lùi kết hợp bay lên; drone cho cú lùi hàng trăm mét ngoài trời.',
    'Ống kính 24–35mm giúp bối cảnh mở rộng nhanh; ống dài hơn làm cú lùi chậm và kín đáo.',
    'Tính đường lùi: máy đi lùi nên dolly grip không thấy đường; dọn sạch ray, có người dẫn đường và đánh dấu điểm dừng.',
    'Focus puller kéo nét theo khoảng cách tăng dần; ở khung rộng cuối có thể khép khẩu để có độ sâu trường ảnh lớn.',
    'Canh nhịp: cú lùi chậm 10–30 giây cho cảnh kết, nhanh hơn khi muốn phát lộ đột ngột. Giữ khung cuối vài giây trước khi cắt hoặc fade.',
    'Ít tiền: gimbal với người quay đi lùi có người dẫn, hoặc drone cho cú lùi ngoài trời; trong phòng nhỏ, slider 1 m cũng đủ cho một cú lùi rời khỏi gương mặt.',
  ],
  pitfalls: [
    'Lộ ê-kíp, đèn, ray khi khung mở rộng: kiểm tra khung cuối kỹ trước khi dựng thiết bị.',
    'Dùng zoom out thay cho dolly out: không có tiền cảnh hiện ra, hình phẳng và cảm giác rời xa yếu đi.',
    'Khung cuối không có gì đáng xem: cú lùi chỉ có giá trị khi khung rộng cuối mang thông tin hoặc cảm xúc mới.',
    'Kéo dài quá lâu: khán giả nắm được ý trong vài giây; cú lùi lê thê làm mất lực của cảnh kết.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Dolly + ray, cần cẩu, Technocrane hoặc drone' },
    { label: 'Quãng đường', value: '3–10 m trong nhà; hàng chục tới hàng trăm mét ngoài trời' },
    { label: 'Ống kính', value: '24–35mm cho bối cảnh mở nhanh' },
    { label: 'Thời lượng', value: '10–30 giây cho cảnh kết' },
    { label: 'Ê-kíp máy', value: 'Operator, dolly hoặc crane grip, focus puller, người dẫn đường' },
  ],
  variants: [
    {
      name: 'Pull back reveal',
      text: 'Lùi máy để lộ ra thông tin bất ngờ ngoài khung đầu: đám đông, xác chết, một người đang theo dõi. Thông tin thay đổi nghĩa của toàn cảnh.',
    },
    {
      name: 'Pull back kết phim',
      text: 'Cú lùi chậm, thường kết hợp nâng cao, đưa nhân vật về với thế giới và để khán giả rời phim từ từ.',
    },
    {
      name: 'Lùi máy dẫn trước',
      text: 'Máy lùi trước mặt nhân vật đang bước tới, giữ cỡ cảnh không đổi. Khán giả thấy gương mặt và nơi họ đã đi qua nhưng không thấy nơi họ sắp đến.',
    },
  ],
  examples: [
    {
      film: 'Gone with the Wind',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Quay phim: Ernest Haller',
      scene:
        'Scarlett đi tìm bác sĩ giữa sân ga Atlanta. Máy lùi ra và nâng lên dần, lộ ra hàng trăm thương binh nằm la liệt, cuối cùng dừng ở lá cờ Liên minh miền Nam rách nát.',
      why: 'Cú lùi máy đổi tỉ lệ câu chuyện: nỗi lo của một cô gái trở thành một điểm nhỏ giữa thảm hoạ chiến tranh. Lá cờ ở khung cuối biến hình ảnh thành lời kết cho một chế độ đang sụp đổ.',
    },
    {
      film: 'Paths of Glory',
      year: 1957,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Georg Krause',
      scene:
        'Trước giờ tấn công Đồi Kiến, đại tá Dax đi dọc chiến hào giữa hai hàng lính nép sát vách đất trong tiếng pháo nổ. Máy lùi trên dolly ngay trước mặt anh, giữ Kirk Douglas ở cỡ cảnh gần như không đổi, xen với những cú máy tiến về phía trước theo tầm mắt anh.',
      why: 'Đây là kiểu lùi máy dẫn trước: khán giả thấy gương mặt Dax và những người lính anh sắp đưa ra trận, nhưng không thấy điều gì chờ ở cuối chiến hào. Chuyển động đều, không ngừng của máy biến lối đi hẹp thành một hành lang dẫn tới cái chết.',
    },
    {
      film: 'Contact',
      year: 1997,
      director: 'Robert Zemeckis',
      craft: 'Quay phim: Don Burgess',
      scene:
        'Phim mở bằng một cú lùi liên tục từ Trái Đất ra hệ Mặt Trời, dải Ngân Hà và vũ trụ trong khi tiếng sóng phát thanh nhạt dần, rồi kết thúc khi khung hình hoá thành con mắt của cô bé Ellie.',
      why: 'Cú lùi ghép bằng kỹ xảo kỹ thuật số đo kích thước vũ trụ bằng sự im lặng, rồi trả nó về một con mắt người đang nhìn lên. Câu hỏi của cả phim được đặt ra trước câu thoại đầu tiên.',
    },
    {
      film: 'The Pianist',
      year: 2002,
      director: 'Roman Polanski',
      craft: 'Quay phim: Paweł Edelman',
      scene:
        'Szpilman rời chỗ trốn và bước ra con phố. Máy lùi xa và nâng cao, lộ ra cả một khu Warsaw chỉ còn là đống đổ nát, anh là người duy nhất chuyển động giữa khung hình.',
      why: 'Một mình giữa thành phố chết, nhân vật nhỏ lại tới mức gần như biến mất. Cú lùi máy nói lên điều anh chưa thể nói: anh sống sót nhưng thế giới của anh đã không còn.',
    },
  ],
  history:
    'Cú lùi máy xuất hiện ngay khi dolly và xe máy quay phổ biến ở thập niên 1910 và 1920, nhưng nó thật sự trở thành công cụ kể chuyện khi các hãng phim có cần cẩu lớn ở thập niên 1930. Cú lùi ở sân ga Atlanta trong Gone with the Wind (1939) là một trong những ví dụ được nhắc nhiều nhất của thời [[classical-hollywood|Hollywood cổ điển]], kết hợp lùi máy và nâng cần để biến cảnh cá nhân thành bức tranh lịch sử.\n\nTừ thập niên 1960, ống zoom trở nên phổ biến và nhiều đạo diễn thay cú lùi máy bằng zoom out vì rẻ và nhanh. [[stanley-kubrick|Stanley Kubrick]] khai thác chính sự khác biệt đó trong Barry Lyndon (1975), dùng những cú zoom out chậm để mở từ một chi tiết ra một bố cục như tranh sơn dầu, phẳng và tĩnh hơn một cú dolly.\n\nNhiều đạo diễn dùng cú lùi chậm làm cảnh kết, để khán giả rời bộ phim cùng lúc với máy quay. Kỹ xảo kỹ thuật số và drone từ cuối thập niên 1990 mở rộng biên độ tới vô hạn: máy có thể lùi từ một con mắt ra tới rìa vũ trụ, hoặc rời một nhân vật ra tới tầm nhìn của cả thành phố trong một chuyển động liền.',
  milestones: [
    { year: '1939', text: 'Gone with the Wind lùi máy và nâng cần ở sân ga Atlanta, phát lộ hàng trăm thương binh.' },
    { year: '1957', text: 'Paths of Glory lùi máy trên dolly trước mặt đại tá Dax dọc chiến hào, mẫu mực của kiểu lùi máy dẫn trước.' },
    { year: '1975', text: 'Barry Lyndon dùng zoom out chậm thay cho dolly, cho thấy hai chuyển động tạo hai cảm giác khác nhau.' },
    { year: '1997', text: 'Contact mở đầu bằng cú lùi kỹ thuật số từ Trái Đất ra toàn vũ trụ.' },
    { year: '2002', text: 'The Pianist lùi máy để lộ Warsaw đổ nát quanh người sống sót.' },
  ],
  artistry:
    'Dolly out là chuyển động của sự hiểu ra và sự chia tay. Nếu dolly in đưa khán giả vào trong đầu nhân vật, dolly out đưa họ ra ngoài, đặt nhân vật trong lịch sử, thiên nhiên hay số đông. Cú lùi được nhớ lâu thường có khung cuối mang một thông tin mà khung đầu không thể chứa: thương binh, thành phố đổ nát, một vũ trụ im lặng.\n\nGiới hạn của nó nằm ở chính việc rời đi. Lùi máy quá sớm làm khán giả mất kết nối với nhân vật, và cú lùi kết phim kèm nhạc dâng đã thành công thức quen thuộc của phim thương mại. Những người dùng hay nhất giữ cú lùi cho khoảnh khắc mà khoảng cách chính là ý nghĩa, khi điều khán giả cần thấy không phải gương mặt nhân vật mà là thế giới đã làm gì với họ.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 3 },
  moods: ['isolation', 'melancholy', 'revelation', 'awe', 'objectivity'],
  related: [
    { id: 'dolly-in', note: 'Chuyển động ngược chiều: đẩy máy vào để tăng thân mật và căng thẳng.' },
    { id: 'zoom', note: 'Zoom out thu nhỏ hình mà không thêm tiền cảnh, phẳng và tĩnh hơn dolly out.' },
    { id: 'crane-shot', note: 'Cú lùi lớn thường kết hợp nâng cần cẩu, khi đó dolly out và crane hoà làm một.' },
    { id: 'reveal-shot', note: 'Pull back reveal là một trong những cách phát lộ thông dụng nhất.' },
    { id: 'extreme-wide-shot', note: 'Điểm đến quen thuộc của cú lùi máy: nhân vật chỉ còn là một chấm nhỏ.' },
    { id: 'drone-shot', note: 'Drone cho phép lùi máy hàng trăm mét ngoài trời với chi phí thấp.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Camera dolly', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_dolly' },
  ],
} satisfies Technique;
