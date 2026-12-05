import type { Technique } from '../../types';

export default {
  id: 'dolly-in',
  category: 'movement',
  name: 'Dolly In',
  nameVi: 'Đẩy máy vào',
  aliases: ['Push in', 'Track in', 'Dolly forward', 'Travelling avant', 'Đẩy máy'],
  tagline: 'Máy lăn chậm về phía nhân vật, khung hình siết dần quanh gương mặt đúng lúc trong đầu họ có điều gì vừa thay đổi.',
  definition:
    'Dolly in là chuyển động đưa cả máy quay tiến về phía chủ thể, thường trên xe dolly chạy ray. Trong khung, chủ thể lớn dần, hậu cảnh hẹp lại, và vì máy thật sự đổi vị trí nên phối cảnh thay đổi: tiền cảnh lướt qua mép khung nhanh hơn hậu cảnh, khán giả có cảm giác đang bước vào không gian chứ không chỉ nhìn nó phóng to.\n\nĐó là chỗ khác biệt với [[zoom]] vào: zoom chỉ đổi tiêu cự, máy đứng yên, mọi lớp cảnh phóng to cùng một tỉ lệ nên hình ảnh phẳng như ảnh được cắt khung. Dolly in giữ nguyên tiêu cự, nên gương mặt không bị nén, và chuyển động mang tính thân thể hơn. Khi kết hợp đẩy máy với zoom ngược chiều, ta có [[dolly-zoom]]; khi đi ngược lại, lùi máy ra khỏi chủ thể, là [[dolly-out]].',
  purpose: [
    'Đánh dấu khoảnh khắc nội tâm: đẩy chậm vào gương mặt báo cho khán giả rằng nhân vật đang nhận ra, quyết định hoặc thay đổi, ngay cả khi họ không nói gì.',
    'Tăng dần căng thẳng: khoảng cách co lại từng chút làm khán giả nín thở theo, hiệu quả hơn một cú cắt thẳng vào cận cảnh.',
    'Hướng sự chú ý: giữa một khung rộng nhiều thông tin, cú đẩy máy chọn giùm khán giả thứ quan trọng nhất.',
    'Kéo khán giả vào thế giới truyện: ở cảnh mở đầu, máy tiến vào ngôi nhà, cửa sổ, căn phòng như một lời mời bước vào.',
    'Tạo cảm giác bị dồn ép: khi chủ thể là một vật đáng sợ hoặc một cánh cửa đóng, máy tiến tới thay cho bước chân bất đắc dĩ của nhân vật.',
  ],
  whenToUse: [
    'Nhân vật nghe tin xấu, nhận ra sự thật, hoặc ra một quyết định không thể quay lại.',
    'Cảnh độc thoại hay đối thoại dài cần tăng nhịp cảm xúc mà không cắt.',
    'Mở cảnh hoặc mở phim, đưa khán giả từ bên ngoài vào trong một không gian.',
    'Kết cảnh bằng một chi tiết then chốt: bức ảnh, lá thư, món đồ mà ý nghĩa của nó chỉ lộ ra khi máy đến đủ gần.',
    'Không nên đẩy máy vào mọi cảnh thoại cho "có chuyển động": khi push in thành thói quen, nó mất khả năng báo hiệu điều quan trọng.',
  ],
  howTo: [
    'Xác định điểm bắt đầu và điểm dừng theo cỡ cảnh, ví dụ từ trung cảnh (MS) vào cận trung (MCU) hoặc cận cảnh (CU). Đo quãng đường thật trên sàn, thường 1–3 m.',
    'Đặt ray thẳng hướng vào chủ thể, cân ray bằng nêm gỗ và bọt thuỷ. Trên sàn phẳng có thể chạy dolly bánh mềm không ray.',
    'Chọn ống 32–50mm để chuyển động rõ mà gương mặt không méo; ống rộng 24mm làm cú đẩy mạnh và kịch tính hơn, ống tele làm chuyển động gần như không thấy.',
    'Tốc độ theo cảm xúc: cú đẩy chậm 5–20 giây cho nhận thức ngấm dần, cú đẩy nhanh 1–2 giây cho cú sốc. Canh để máy dừng đúng lúc nhân vật nói hoặc nghĩ xong câu then chốt.',
    'Dolly grip đánh dấu điểm dừng trên ray bằng băng keo, focus puller đánh dấu khoảng cách đầu và cuối, kéo nét liên tục vì khoảng cách giảm dần.',
    'Giữ khung cân đối trong suốt cú máy: operator chỉnh nhẹ pan, tilt để mắt nhân vật nằm đúng vị trí ở khung cuối.',
    'Ít tiền: slider 1 m cho cú đẩy ngắn, gimbal với người quay bước chậm, hoặc quay rộng độ phân giải cao rồi phóng khung ở hậu kỳ (lưu ý cách này giống zoom, không có thị sai).',
  ],
  pitfalls: [
    'Dùng zoom thay cho dolly rồi gọi là push in: không có thị sai, cảnh trông phẳng và mang dấu hiệu truyền hình. Nếu không có dolly, ít nhất hãy dùng gimbal.',
    'Đẩy máy không có động cơ: khán giả chờ điều quan trọng xảy ra mà không có gì xảy ra.',
    'Dừng giật hoặc trôi quá điểm dừng: tập với dolly grip và để họ giảm tốc trong 20–30 cm cuối.',
    'Mất nét ở khung cuối vì khẩu mở lớn, độ sâu trường ảnh mỏng ở cỡ cận; tập nhiều lần với focus puller hoặc khép khẩu thêm một stop.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Dolly + ray thẳng, hoặc slider, gimbal' },
    { label: 'Quãng đường', value: 'Thường 1–3 m' },
    { label: 'Ống kính', value: '32–50mm; 24mm cho cú đẩy kịch tính' },
    { label: 'Thời lượng', value: '1–2 giây cho cú sốc; 5–20 giây cho nhận thức ngấm dần' },
    { label: 'Ê-kíp máy', value: 'Operator, dolly grip, focus puller' },
  ],
  variants: [
    {
      name: 'Slow push in',
      text: 'Cú đẩy rất chậm, gần như không nhận ra, kéo dài suốt một cảnh thoại hoặc khoảnh khắc im lặng. Khán giả cảm thấy căng lên mà không biết vì sao.',
    },
    {
      name: 'Fast push in',
      text: 'Cú đẩy nhanh một hai giây vào gương mặt hoặc đồ vật, thường kèm âm thanh nhấn. Gần với crash zoom nhưng giữ phối cảnh tự nhiên.',
    },
    {
      name: 'Push in qua ngưỡng',
      text: 'Máy tiến qua cửa sổ, khung cửa, hàng rào để vào một không gian mới. Thường dùng để mở cảnh, đôi khi kết hợp mô hình hoặc ghép kỹ thuật số.',
    },
  ],
  examples: [
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: John L. Russell',
      scene:
        'Norman ngồi một mình trong phòng giam, quấn chăn, trong khi giọng "Mẹ" vang lên trong đầu anh. Máy tiến chậm vào gương mặt anh cho tới khi anh ngẩng lên nhìn thẳng ống kính và mỉm cười.',
      why: 'Cú đẩy máy đưa khán giả vào tận nơi nhân cách người mẹ đã chiếm chỗ. Khoảng cách càng thu hẹp, nụ cười cuối cùng càng như dành riêng cho người xem.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Trong cuộc họp gia đình, Michael, người con út vẫn đứng ngoài chuyện làm ăn, trình bày kế hoạch tự tay giết Sollozzo và viên cảnh sát McCluskey. Máy từ từ tiến vào anh trong khi Sonny và những người khác ban đầu bật cười.',
      why: 'Cú đẩy chậm đánh dấu khoảnh khắc Michael bước qua lằn ranh. Máy đi trước cả nhân vật trong phim, cho khán giả thấy người thừa kế thật sự trước khi gia đình nhận ra.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Cảnh cuối, máy tiến chậm dọc hành lang khách sạn Overlook tới một bức ảnh treo tường chụp buổi dạ tiệc năm 1921, rồi đẩy vào sát gương mặt Jack Torrance đang cười giữa đám đông.',
      why: 'Cú đẩy máy biến một chi tiết trang trí thành lời giải mở. Càng tới gần, khán giả càng chắc mình nhìn thấy Jack, nhưng càng khó giải thích anh làm gì ở đó.',
    },
    {
      film: 'Hereditary',
      year: 2018,
      director: 'Ari Aster',
      craft: 'Quay phim: Pawel Pogorzelski',
      scene:
        'Cảnh mở đầu: máy lướt qua xưởng đầy nhà mô hình thu nhỏ của Annie rồi tiến chậm vào một căn phòng ngủ mô hình. Khi khung hình đầy, căn phòng hoá thành phòng thật và người cha bước vào đánh thức con trai.',
      why: 'Cú đẩy máy vào mô hình tuyên bố luật chơi của cả phim: gia đình này là những con rối trong một ngôi nhà búp bê, bị điều khiển bởi một bàn tay họ không thấy.',
    },
    {
      film: 'Portrait of a Lady on Fire',
      year: 2019,
      director: 'Céline Sciamma',
      craft: 'Quay phim: Claire Mathon',
      scene:
        'Cảnh kết: nhiều năm sau, trong một nhà hát ở Milan, Marianne nhìn thấy Héloïse ngồi ở dãy ghế bên kia khán phòng. Dàn nhạc chơi chương Presto trong "Mùa hè" của Vivaldi, bản nhạc Marianne từng đánh trên đàn harpsichord cho cô nghe. Máy đặt trên cần cẩu tiến chậm về phía Héloïse trong khi bản nhạc vang lên, và cô lặng lẽ khóc, run lên, rồi bật cười.',
      why: 'Cả phim xoay quanh cái nhìn của người hoạ sĩ, và Claire Mathon kể rằng ê-kíp muốn hiện thân cái nhìn ấy qua khung ngắm. Cú đẩy máy không cắt trao cho khán giả ánh mắt của Marianne, trong khi Héloïse không hề nhìn lại. Khoảng cách thu hẹp dần để âm nhạc và ký ức diễn ra trọn vẹn trên một gương mặt.',
    },
  ],
  history:
    'Máy quay di chuyển xuất hiện rất sớm, khi người quay phim đặt máy trên tàu, thuyền hay xe, nhưng việc chủ ý đẩy máy về phía diễn viên để kể chuyện chỉ phổ biến từ thập niên 1910. Cabiria (1914) của Giovanni Pastrone dùng những cú đẩy chậm trên xe dolly qua các bối cảnh đồ sộ, nổi tiếng tới mức một thời người ta gọi chuyển động máy là "kiểu Cabiria".\n\nThập niên 1920, điện ảnh Đức đẩy kỹ thuật này đi xa: trong The Last Laugh (1924) của [[fw-murnau|F. W. Murnau]], Karl Freund gắn máy lên xe đẩy, thang máy, cả người mình, tạo ra "máy quay được giải phóng" ảnh hưởng tới Hollywood. Khi phim nói tới, máy quay nặng nằm trong hộp cách âm, và các hãng phát triển dolly chuyên dụng chạy trên ray hoặc bánh mềm để đẩy máy lặng lẽ trong khi thu tiếng.\n\n[[alfred-hitchcock|Hitchcock]] biến push in thành công cụ dẫn sự chú ý, đưa máy từ toàn cảnh tới một chi tiết then chốt. Từ thập niên 1970, Kubrick, Coppola, Spielberg dùng cú đẩy chậm để đánh dấu khoảnh khắc nhận thức. Ngày nay slider và gimbal làm push in rẻ tới mức nó xuất hiện trong mọi video, và chính sự phổ biến đó buộc người làm phim cân nhắc kỹ hơn khi nào thật sự cần đẩy máy.',
  milestones: [
    { year: '1914', text: 'Cabiria dùng những cú đẩy chậm trên dolly qua bối cảnh lớn, chuyển động máy được gọi là "kiểu Cabiria".' },
    { year: '1924', text: 'The Last Laugh của Murnau và Karl Freund mở ra "máy quay được giải phóng".' },
    { year: '1930s', text: 'Dolly chuyên dụng chạy ray giúp đẩy máy lặng lẽ khi thu tiếng đồng bộ.' },
    { year: '1960', text: 'Psycho kết thúc bằng cú đẩy chậm vào gương mặt Norman Bates.' },
    { year: '1980', text: 'The Shining kết thúc bằng cú đẩy vào bức ảnh năm 1921, một trong những push in được phân tích nhiều nhất.' },
    { year: '2010s', text: 'Slider và gimbal giá rẻ đưa push in vào video phổ thông.' },
  ],
  artistry:
    'Dolly in là cách điện ảnh nói "chú ý": nó làm điều mà cận cảnh làm, nhưng thêm thời gian và cảm giác tiến lại gần. Vì máy di chuyển trong không gian thật, khán giả cảm nhận cú đẩy bằng cơ thể như khi họ nghiêng người về phía một người đang nói điều quan trọng. Cú đẩy chậm vào gương mặt là một trong những cách hiệu quả nhất để cho thấy suy nghĩ mà không cần lời thoại.\n\nSức mạnh đó cũng dễ hao mòn. Phim truyền hình và video quảng cáo dùng push in liên tục cho mọi câu thoại, và khán giả đã quen tới mức nó không còn báo hiệu gì. Những cú đẩy được nhớ lâu như ở cuối Psycho hay The Shining đều dùng một lần, ở khoảnh khắc quan trọng nhất, và có điểm dừng làm thay đổi ý nghĩa cả bộ phim.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 2 },
  moods: ['tension', 'intimacy', 'revelation', 'subjectivity', 'dread'],
  related: [
    { id: 'dolly-out', note: 'Chuyển động ngược chiều: lùi máy khỏi chủ thể để mở rộng bối cảnh, tách nhân vật hoặc khép cảnh.' },
    { id: 'zoom', note: 'Dễ nhầm nhất: zoom vào phóng to hình mà không có thị sai, dolly in thật sự tiến vào không gian.' },
    { id: 'dolly-zoom', note: 'Đẩy máy vào kết hợp zoom ra để giữ cỡ chủ thể trong khi phối cảnh biến dạng.' },
    { id: 'close-up', note: 'Điểm đến thường gặp của push in: cú máy là con đường dẫn từ toàn cảnh tới cận cảnh.' },
    { id: 'tracking-shot', note: 'Cùng di chuyển máy trên ray, nhưng tracking thường đi ngang hoặc theo nhân vật, dolly in đi thẳng vào chủ thể.' },
    { id: 'crash-zoom', note: 'Cùng mục đích nhấn mạnh đột ngột nhưng dùng ống zoom, nhanh và thô hơn fast push in.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book' },
    { title: 'Camera dolly', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_dolly' },
  ],
} satisfies Technique;
