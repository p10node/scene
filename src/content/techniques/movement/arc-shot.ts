import type { Technique } from '../../types';

export default {
  id: 'arc-shot',
  category: 'movement',
  name: 'Arc Shot',
  nameVi: 'Cú máy vòng cung',
  aliases: ['Orbit shot', '360-degree shot', 'Circular tracking shot', 'Cú máy xoay vòng 360°', 'Hero shot'],
  tagline: 'Máy quay chạy vòng quanh nhân vật như vệ tinh, còn cả thế giới sau lưng họ trượt ngang qua khung.',
  definition:
    'Arc shot là cú máy trong đó máy quay di chuyển theo một cung tròn quanh chủ thể, ống kính luôn chĩa vào tâm. Chủ thể gần như giữ nguyên vị trí và kích thước trong khung, còn hậu cảnh trượt ngang sau lưng họ theo chiều ngược lại. Cung có thể chỉ 30–90° để đổi góc nhìn giữa một cảnh thoại, hoặc khép kín 360° thành một vòng orbit trọn vẹn, có khi lặp nhiều vòng.\n\nĐừng nhầm với [[pan]]: khi lia, máy đứng một chỗ và xoay quanh trục của chính nó để quét không gian; khi arc, máy rời chỗ và xoay quanh nhân vật. Nó cũng khác [[tracking-shot]] thông thường, vốn chạy theo đường thẳng song song với hành động. Vì khoảng cách tới chủ thể không đổi, arc shot cho cảm giác nhân vật là cái trục mà mọi thứ quay quanh.',
  purpose: [
    'Đặt nhân vật làm tâm thế giới: mọi thứ xoay quanh họ nên khoảnh khắc đó được đánh dấu là quan trọng, dù là nụ hôn, lời thề hay phút đứng dậy sau trận đánh.',
    'Diễn tả men say và choáng váng: hậu cảnh quay tít trong khi hai gương mặt đứng yên tái hiện cảm giác "trời đất quay cuồng" của tình yêu, rượu hoặc cơn hoảng loạn.',
    'Phô trọn không gian và các mối quan hệ: một vòng quanh bàn ăn cho thấy lần lượt từng gương mặt, ai ngồi cạnh ai, ai nhìn ai, mà không cần cắt.',
    'Siết vòng vây: quỹ đạo tròn gợi cảm giác bị bao quanh, bị săn, hợp với nhân vật đang bị dồn vào giữa.',
    'Tạo tư thế anh hùng: arc ở góc thấp kết hợp slow motion biến một động tác đơn giản thành khoảnh khắc biểu tượng.',
  ],
  whenToUse: [
    'Cao trào cảm xúc giữa hai người: nụ hôn, điệu nhảy, cuộc đoàn tụ, khi bạn muốn thời gian như ngưng lại quanh họ.',
    'Cảnh nhóm ngồi quanh bàn hoặc đứng thành vòng, cần giới thiệu nhiều nhân vật trong một nhịp liền.',
    'Khoảnh khắc nhân vật ra quyết định hoặc tập hợp lực lượng trước trận đánh.',
    'Cảnh nhân vật bị bao vây, bị thẩm vấn, hoặc quay cuồng tìm lối thoát.',
    'Không nên dùng cho cảnh thoại bình thường chỉ để "cho đẹp": chuyển động tròn rất dễ nhận ra và nhanh thành sáo.',
  ],
  howTo: [
    'Chọn cung: 30–90° để lặng lẽ đổi phía nhìn, 180° để đảo quan hệ giữa hai nhân vật, 360° cho khoảnh khắc đỉnh điểm. Quyết định trước chiều quay và điểm dừng.',
    'Ghép ray cong thành vòng tròn bán kính 2–4 m quanh vị trí diễn viên, đặt dolly lên ray. Bán kính càng đều thì nét và kích thước chủ thể càng ổn định.',
    'Chọn ống 25–40mm nếu muốn hậu cảnh trượt rõ và thấy nhiều không gian; 50–85mm nếu muốn nền nhòe thành vệt sau gương mặt. Khẩu T2.8–T4 là vừa.',
    'Xử lý vấn đề lớn nhất của 360°: máy nhìn thấy mọi hướng. Treo đèn lên trần hoặc dùng đèn có sẵn trong cảnh, giấu chân đèn, cho ê-kíp và người cầm boom đi vòng theo sau lưng máy.',
    'Đặt tốc độ: 20–40 giây một vòng cho cảnh lãng mạn, 8–15 giây cho cảnh quay cuồng. Muốn nhanh gấp đôi, cho diễn viên đứng trên bàn xoay quay ngược chiều máy.',
    'Dàn diễn viên sao cho mặt họ không bị che quá lâu: với hai người đối diện, mỗi nửa vòng sẽ có một người quay lưng, hãy tận dụng lúc đó làm điểm nhấn.',
    'Không có ray tròn: dùng Steadicam hoặc gimbal, vẽ vòng phấn trên sàn và bước ngang theo vòng, giữ một điểm trên người diễn viên ở tâm khung.',
    'Ngoại cảnh rộng: chế độ orbit của drone tự bay vòng quanh một điểm đã khoá, bán kính 10–50 m.',
  ],
  pitfalls: [
    'Lộ đèn, lộ ê-kíp, lộ bóng máy vì quên rằng cú 360° không có "phía sau máy". Diễn tập trọn vòng với monitor trước khi quay.',
    'Quay quá nhanh hoặc quá nhiều vòng khiến khán giả chóng mặt và thoát khỏi cảm xúc của cảnh.',
    'Cắt xen vào giữa cung làm rối trục 180°: sau cú arc, vị trí trái phải của nhân vật có thể đã đảo, phải dựng lại trục cho các cỡ cảnh tiếp theo.',
    'Bán kính không đều (nhất là khi cầm gimbal) khiến chủ thể trôi trong khung và nét bị thở.',
    'Dùng làm mặc định cho mọi cảnh nhóm, mọi nụ hôn: cú máy mất nghĩa khi không gắn với một bước chuyển của câu chuyện.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Dolly trên ray tròn, Steadicam, gimbal hoặc drone' },
    { label: 'Bán kính', value: '2–4 m trong nội cảnh; 10–50 m với drone' },
    { label: 'Ống kính', value: '25–40mm (thấy không gian) hoặc 50–85mm (nền nhòe)' },
    { label: 'Tốc độ', value: '8–40 giây mỗi vòng tuỳ cảm xúc' },
    { label: 'Cung', value: '30–90° (đổi góc), 180° (đảo thế), 360° (cao trào)' },
  ],
  variants: [
    {
      name: 'Cung ngắn',
      text: 'Máy trượt 30–90° quanh nhân vật giữa cảnh thoại để chuyển từ nghiêng sang chính diện hoặc từ người này sang người kia. Kín đáo, gần như không ai để ý.',
    },
    {
      name: 'Orbit 360°',
      text: 'Một hay nhiều vòng trọn quanh chủ thể. Gắn với tên Michael Ballhaus và Brian De Palma, thường dành cho nụ hôn, điệu nhảy, bàn tròn.',
    },
    {
      name: 'Hero shot',
      text: 'Arc góc thấp, quay slow motion, nhân vật đứng dậy hoặc ngẩng lên giữa khung. Dấu ấn của Michael Bay từ Bad Boys (1995).',
    },
    {
      name: 'Bàn xoay',
      text: 'Diễn viên đứng trên bàn xoay, hậu cảnh là màn chiếu hoặc máy chạy ngược chiều. Cách Hitchcock làm nụ hôn trong Vertigo và De Palma làm điệu nhảy trong Carrie.',
    },
    {
      name: 'Orbit bằng drone',
      text: 'Drone bay vòng quanh một điểm khoá trước, thường dùng cho nhân vật đứng trên đỉnh núi, mái nhà, mũi tàu.',
    },
  ],
  examples: [
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene:
        'Judy bước ra trong hình hài Madeleine, Scottie ôm hôn cô. Máy như xoay trọn vòng quanh hai người, căn phòng khách sạn sau lưng họ tan thành chuồng ngựa ở tu viện rồi trở lại.',
      why: 'Hai diễn viên đứng trên bàn xoay trước màn chiếu hậu cảnh. Vòng quay nhập hiện tại vào ký ức: Scottie hôn một người sống mà ôm một người chết.',
    },
    {
      film: 'Martha',
      year: 1974,
      director: 'Rainer Werner Fassbinder',
      craft: 'Quay phim: Michael Ballhaus',
      scene:
        'Martha và Helmut lần đầu lướt qua nhau. Máy chạy trọn 360° quanh hai người đúng lúc cả hai cũng xoay người ngoái nhìn nhau.',
      why: 'Một cuộc chạm mặt vài giây thành định mệnh. Cú máy khiến Ballhaus nổi danh, về sau ông mang nó sang Hollywood và nó được gọi là "vòng xoay Ballhaus".',
    },
    {
      film: 'Carrie',
      year: 1976,
      director: 'Brian De Palma',
      craft: 'Quay phim: Mario Tosi',
      scene:
        'Carrie nhảy với Tommy ở dạ hội. Máy quay vòng quanh họ, mỗi lúc một nhanh, ánh đèn hội trường nhòe thành vệt phía sau.',
      why: 'Diễn viên đứng trên bệ xoay quay ngược chiều máy nên tốc độ tăng gấp đôi. Niềm hạnh phúc đầu đời của Carrie say đến chóng mặt, và khán giả biết nó sắp vỡ.',
    },
    {
      film: 'Reservoir Dogs',
      year: 1992,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Andrzej Sekuła',
      scene:
        'Tám người đàn ông ngồi quanh bàn ăn sáng tán chuyện bài hát và tiền boa. Máy chậm rãi đi vòng sau lưng họ, những tấm lưng vest đen liên tục che ngang khung.',
      why: 'Vòng quay giới thiệu cả băng mà không ưu ái ai, đặt khán giả vào vị trí kẻ nghe lén đi quanh bàn. Chưa ai biết trong số này có một cảnh sát chìm.',
    },
    {
      film: 'Bad Boys',
      year: 1995,
      director: 'Michael Bay',
      craft: 'Quay phim: Howard Atherton',
      scene:
        'Mike và Marcus từ từ đứng thẳng dậy, máy ở tầm thấp lượn vòng quanh hai người trong slow motion, bầu trời xoay sau lưng họ.',
      why: 'Góc thấp cộng quỹ đạo tròn cộng quay chậm biến hai thanh tra thành tượng đài. Bay lặp lại công thức này ở gần như mọi phim sau đó.',
    },
    {
      film: 'The Avengers',
      year: 2012,
      director: 'Joss Whedon',
      craft: 'Quay phim: Seamus McGarvey',
      scene:
        'Giữa trận New York, sáu siêu anh hùng đứng quay lưng vào nhau thành vòng tròn trên đường phố đổ nát. Máy bay một vòng quanh cả đội.',
      why: 'Lần đầu sáu nhân vật ở chung một khung hình sau cả một loạt phim riêng. Vòng orbit cho mỗi người một nhịp chính diện và khẳng định họ đã thành một khối.',
    },
  ],
  history:
    'Chừng nào máy quay còn nặng hàng chục ký và chạy trên ray thẳng, một vòng tròn trọn vẹn quanh diễn viên vẫn là bài toán khó. Năm 1958, Hitchcock giải nó bằng cách đảo ngược vấn đề trong Vertigo: máy đứng yên, hai diễn viên hôn nhau trên bàn xoay, hậu cảnh là một cú lia 360° quay sẵn chiếu lên màn phía sau. Sang thập niên 1960, máy nhẹ hơn cho phép người quay tự chạy vòng: Claude Lelouch cầm máy lượn quanh đôi tình nhân ôm nhau trên sân ga ở cuối A Man and a Woman (1966).\n\nNgười biến vòng tròn thành chữ ký là quay phim Michael Ballhaus. Trong Martha (1974) của Fassbinder, ông ghép ray thành vòng kín và chạy trọn 360° quanh hai nhân vật; sang Mỹ, ông lặp lại nó quanh cây đàn piano trong The Fabulous Baker Boys (1989). Cùng thời, [[brian-de-palma|Brian De Palma]], học trò tinh thần của Hitchcock, đưa orbit vào Obsession, Carrie (cùng 1976) và Body Double (1984) như một cách trích dẫn Vertigo. [[steadicam]] ra đời giữa thập niên 1970 giúp việc đi vòng không còn cần ray.\n\nTừ thập niên 1990, vòng quay tách thành hai nhánh. Tarantino dùng nó chậm, lạnh quanh bàn ăn của Reservoir Dogs (1992); Michael Bay dùng nó thấp, nhanh, kèm slow motion trong Bad Boys (1995) và biến thành công thức "hero shot" của phim hành động. [[bullet-time]] trong The Matrix (1999) là bước cực đoan: orbit quanh một khoảnh khắc đóng băng. Ngày nay camera ảo trong phim CGI và chế độ orbit tự động của drone khiến một vòng 360° chỉ còn là một nút bấm.',
  milestones: [
    { year: '1958', text: 'Vertigo: nụ hôn 360° thực hiện bằng bàn xoay và màn chiếu hậu cảnh.' },
    { year: '1966', text: 'A Man and a Woman: Claude Lelouch cầm máy chạy vòng quanh đôi tình nhân trên sân ga.' },
    { year: '1974', text: 'Martha: Michael Ballhaus chạy dolly trọn vòng trên ray tròn, mở đầu "vòng xoay Ballhaus".' },
    { year: '1976', text: 'Carrie: De Palma cho máy và bệ xoay quay ngược chiều nhau trong cảnh dạ hội.' },
    { year: '1992', text: 'Reservoir Dogs mở đầu bằng vòng quay chậm quanh bàn ăn, thành mẫu cho cảnh nhóm quanh bàn.' },
    { year: '1995', text: 'Bad Boys: Michael Bay định hình hero shot góc thấp, quay chậm.' },
    { year: '2010s', text: 'Drone và gimbal có chế độ orbit tự động; camera ảo trong phim siêu anh hùng bay vòng không giới hạn.' },
  ],
  artistry:
    'Vòng tròn là hình khép kín, nên arc shot mang sẵn một ý nghĩa mà đường thẳng không có: trọn vẹn, định mệnh, hoặc không lối thoát. Những lần dùng hay nhất đều khai thác đúng một trong ba nghĩa đó. Hitchcock và De Palma dùng vòng quay như cơn mê: nhân vật tưởng mình ở đỉnh hạnh phúc trong khi khung hình đã báo trước sự sụp đổ. Ballhaus dùng nó để nói rằng hai con người vừa bị khoá vào nhau.\n\nMặt trái là cú máy này tự phô mình rất mạnh. Hero shot của Michael Bay bị giễu nhại nhiều đến mức chính nó thành trò đùa, và vòng orbit quanh nhóm anh hùng là hình ảnh quen đến nhàm của phim bom tấn. Giới phê bình thường phân biệt arc có lý do (không gian, quan hệ hoặc tâm trạng thật sự xoay chuyển) với arc trang trí, chỉ thêm chuyển động cho một cảnh thiếu nội dung. Phép thử đơn giản: nếu máy đứng yên mà cảnh không mất gì, vòng quay là thừa.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 3 },
  moods: ['romance', 'power', 'energy', 'tension'],
  related: [
    { id: 'pan', note: 'Dễ nhầm: lia là máy xoay quanh trục của nó, arc là máy rời chỗ và xoay quanh chủ thể.' },
    { id: 'tracking-shot', note: 'Arc là một cú tracking chạy trên đường cong thay vì đường thẳng.' },
    { id: 'steadicam', note: 'Cho phép đi vòng quanh diễn viên mà không cần ghép ray tròn.' },
    { id: 'bullet-time', note: 'Phiên bản cực đoan: orbit quanh một khoảnh khắc gần như đứng yên bằng mảng máy ảnh.' },
    { id: 'drone-shot', note: 'Chế độ orbit của drone là arc shot ở quy mô phong cảnh.' },
    { id: '180-degree-rule', note: 'Cú arc là cách hợp lệ để vượt trục ngay trong khung hình, nhưng sau đó phải dựng theo trục mới.' },
    { id: 'slow-motion', note: 'Cặp đôi quen thuộc của hero shot: quay chậm kéo dài khoảnh khắc mà vòng quay đang tôn lên.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'Phần về chuyển động máy theo đường cong và dàn cảnh quanh bàn.' },
    { title: 'Michael Bay: What Is Bayhem?', author: 'Every Frame a Painting', year: 2014, kind: 'video', note: 'Phân tích cấu tạo hero shot của Michael Bay.' },
    { title: 'Arc shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Arc_shot' },
  ],
} satisfies Technique;
