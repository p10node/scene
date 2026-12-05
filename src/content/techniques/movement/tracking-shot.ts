import type { Technique } from '../../types';

export default {
  id: 'tracking-shot',
  category: 'movement',
  name: 'Tracking Shot',
  nameVi: 'Cú máy trượt ray',
  aliases: ['Travelling', 'Trucking shot', 'Dolly shot', 'Lateral tracking', 'Máy trượt', 'Travelling latéral'],
  tagline: 'Máy lăn trên ray song song với nhân vật, tiền cảnh lướt qua nhanh, hậu cảnh trôi chậm, và cả thế giới như cuộn tròn theo bước chân.',
  definition:
    'Tracking shot là cú máy mà cả thân máy di chuyển trong không gian, thường trên dolly chạy ray, để đi cùng, đi trước hoặc đi ngang qua chủ thể. Kiểu điển hình là tracking ngang (lateral, còn gọi là trucking): máy chạy song song với nhân vật đang đi, giữ họ ở cùng cỡ cảnh trong khi bối cảnh trôi qua phía sau. Vì máy đổi vị trí liên tục nên có thị sai rõ: vật gần trượt qua khung nhanh, vật xa trôi chậm, tạo chiều sâu mà máy đứng yên không có.\n\nĐây là điểm phân biệt tracking với [[pan]]: pan xoay đầu máy tại chỗ, các lớp cảnh trôi cùng tốc độ. Khi máy chạy thẳng vào hoặc lùi khỏi chủ thể, người ta gọi cụ thể hơn là [[dolly-in]] hoặc [[dolly-out]]. Cú máy đi theo nhân vật bằng [[steadicam]] hoặc cầm tay đôi khi cũng được gọi là tracking, nhưng tracking trên ray có đặc tính riêng: quỹ đạo chính xác, chuyển động đều như trôi.',
  purpose: [
    'Đi cùng nhân vật trong thời gian thật: khán giả đi bên cạnh họ, cảm nhận quãng đường, tốc độ, sự mệt mỏi hay quyết tâm.',
    'Duyệt qua một không gian như cuộn tranh: máy trượt ngang qua dãy người, dãy xe, chiến hào, cho thấy quy mô mà một khung tĩnh không chứa nổi.',
    'Giữ hành động liên tục không cắt: các cuộc ẩu đả, rượt đuổi, cuộc đi bộ dài được thấy trọn vẹn, tăng cảm giác chân thực và căng thẳng.',
    'Tạo khoảng cách quan sát: tracking ngang đặt khán giả như người đi song song, chứng kiến chứ không nhập vai, phù hợp với cái nhìn khách quan.',
    'Tạo nhịp trôi chảy, thanh lịch: chuyển động đều trên ray mang cảm giác kiểm soát và trang trọng.',
  ],
  whenToUse: [
    'Nhân vật đi bộ và nói chuyện, và bạn muốn giữ họ cùng cỡ cảnh mà vẫn cho thấy nơi họ đi qua.',
    'Cảnh chiến trường, đường phố, hành lang dài cần cho thấy quy mô và sự liên tục của không gian.',
    'Cảnh hành động được dàn dựng như một màn trình diễn liền mạch, máy trượt ngang theo diễn viên.',
    'Cảnh quan sát xã hội, khi máy duyệt qua dãy người như một bản kiểm kê.',
    'Không nên chạy ray khi cảnh chỉ cần một khung tĩnh: chuyển động vô cớ làm loãng diễn xuất và tốn thời gian dựng ray.',
  ],
  howTo: [
    'Vẽ sơ đồ blocking từ trên xuống: đường đi của diễn viên, đường ray, khoảng cách giữa hai đường (thường 2–4 m cho trung cảnh với ống 35–50mm).',
    'Dựng ray song song với đường đi, cân bằng bằng nêm gỗ và bọt thuỷ ở từng đoạn ray. Ray thẳng dài 6–20 m cho tracking ngang; ray cong cho cú vòng qua chủ thể.',
    'Chọn ống kính: 25–35mm cho thị sai mạnh, bối cảnh trôi nhanh; 50–85mm cho nền trôi chậm và nhân vật tách khỏi bối cảnh.',
    'Đặt tiền cảnh có chủ đích: cột, cây, người đứng giữa máy và chủ thể để lướt qua khung, tăng cảm giác chuyển động và chiều sâu.',
    'Tập để dolly grip giữ tốc độ khớp với bước chân diễn viên; đánh dấu điểm bắt đầu, điểm dừng và các điểm diễn viên dừng lại trên ray.',
    'Focus puller đánh dấu khoảng cách tới diễn viên ở các mốc; nếu khoảng cách giữa ray và đường đi giữ đều, việc kéo nét dễ hơn nhiều.',
    'Ít tiền: xe lăn, xe đẩy hàng, ván trượt trên ống PVC, hoặc ngồi trên ô tô chạy chậm; gimbal cũng giúp chuyển động mượt nếu người quay đi đều.',
  ],
  pitfalls: [
    'Ray không phẳng làm hình rung nhẹ, rõ nhất với ống tele: cân từng đoạn ray và kiểm tra bằng cách chạy thử với ống dài nhất định dùng.',
    'Tốc độ máy và diễn viên lệch nhau, nhân vật trôi ra mép khung: tập nhiều lần, để dolly grip nhìn diễn viên chứ không nhìn ray.',
    'Lộ ray trong khung khi dùng ống rộng hoặc máy thấp: kiểm tra khung ở cả hai đầu ray.',
    'Chuyển động không có động cơ: cú trượt đẹp nhưng vô nghĩa làm khán giả để ý tới máy quay thay vì câu chuyện.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Dolly + ray thẳng hoặc cong; slider cho cú ngắn' },
    { label: 'Chiều dài ray', value: '6–20 m cho tracking ngang' },
    { label: 'Khoảng cách tới chủ thể', value: '2–4 m cho trung cảnh với ống 35–50mm' },
    { label: 'Ống kính', value: '25–35mm cho thị sai mạnh; 50–85mm cho nền trôi chậm' },
    { label: 'Ê-kíp máy', value: 'Operator, dolly grip, focus puller, grip dựng ray' },
  ],
  variants: [
    {
      name: 'Tracking ngang (lateral)',
      text: 'Máy chạy song song với chủ thể, giữ cỡ cảnh không đổi trong khi bối cảnh trôi qua. Kiểu kinh điển cho cảnh đi bộ, chiến trường, hành lang.',
    },
    {
      name: 'Leading shot',
      text: 'Máy lùi trước mặt nhân vật đang bước tới. Khán giả thấy gương mặt và phía sau họ, nhưng không thấy nơi họ đang đi đến.',
    },
    {
      name: 'Following shot',
      text: 'Máy đi sau lưng nhân vật, khán giả thấy điều nhân vật sắp thấy. Thường thực hiện bằng Steadicam hoặc gimbal hơn là ray.',
    },
    {
      name: 'Tracking vòng',
      text: 'Máy chạy trên ray cong quanh chủ thể, thường là đôi tình nhân hoặc người đang chịu áp lực. Gần với arc shot.',
    },
  ],
  examples: [
    {
      film: 'Paths of Glory',
      year: 1957,
      director: 'Stanley Kubrick',
      scene:
        'Đại tá Dax đi dọc chiến hào trước giờ tấn công. Máy lùi trước mặt ông qua hàng lính đứng dựa vách đất, đạn pháo nổ dồn dập trên đầu.',
      why: 'Cú máy đi trước giữ gương mặt điềm tĩnh của Dax ở trung tâm, trong khi những người lính trôi qua hai bên như một hành lang của những người sắp chết. Khán giả thấy cái giá của mệnh lệnh mà ông sắp phải thi hành.',
    },
    {
      film: 'Week End',
      year: 1967,
      director: 'Jean-Luc Godard',
      craft: 'Quay phim: Raoul Coutard',
      scene:
        'Đôi vợ chồng lái xe dọc một con đường quê bị tắc. Máy trượt ngang chậm rãi suốt nhiều phút dọc dãy xe đứng im, người chơi bài, cãi nhau, tiếng còi inh ỏi, cho tới khi đến hiện trường tai nạn với xác người trên đường.',
      why: 'Cú tracking dài biến cảnh tắc đường thành bản cáo trạng về xã hội tiêu dùng. Máy không cắt, không bám nhân vật, buộc khán giả kiểm kê từng chiếc xe như đọc một danh sách dài vô tận.',
    },
    {
      film: 'Oldboy',
      year: 2003,
      director: 'Park Chan-wook',
      craft: 'Quay phim: Chung Chung-hoon',
      scene:
        'Oh Dae-su cầm búa chiến đấu với hàng chục tay côn đồ trong một hành lang hẹp. Máy trượt ngang dọc hành lang trong một cú máy liền, như nhìn một mặt cắt của cuộc ẩu đả.',
      why: 'Tracking ngang biến cảnh hành động thành bức tranh cuộn: không cắt, không cận cảnh, khán giả thấy rõ sự mệt mỏi và đau đớn tích tụ của nhân vật. Cảnh đánh nhau mất vẻ hào nhoáng và trở thành một thử thách sức chịu đựng.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Alfonso Cuarón',
      scene:
        'Cleo, người không biết bơi, lội ra biển để cứu hai đứa trẻ bị sóng cuốn. Máy trượt ngang cùng cô qua những con sóng trong một cú máy liền, không cắt.',
      why: 'Máy giữ khoảng cách và không bao giờ chuyển sang cận cảnh, khán giả chịu đựng từng giây cùng nhân vật mà không có lối thoát bằng dựng phim. Sự kiềm chế của cú tracking làm khoảnh khắc trở nên chân thực tới mức khó thở.',
    },
  ],
  history:
    'Một trong những cú máy di chuyển sớm nhất thường được cho là của Alexandre Promio, người quay phim của anh em Lumière, khi ông đặt máy trên thuyền gondola để quay Kênh đào Lớn ở Venice năm 1896. Trong hơn một thập niên sau đó, người quay phim đặt máy trên tàu hoả, ô tô, thuyền để có những cảnh trượt qua phong cảnh.\n\nCabiria (1914) của Giovanni Pastrone đưa tracking vào phim truyện bằng những cú trượt chậm qua bối cảnh khổng lồ. Thập niên 1920, điện ảnh Đức và [[fw-murnau|F. W. Murnau]] giải phóng máy quay khỏi chân máy. Khi phim nói tới, Hollywood phát triển dolly chạy ray im lặng, và tracking trở thành phương tiện chính để giữ diễn viên trong khung khi họ đi lại.\n\nCác đạo diễn như Max Ophüls và Kenji Mizoguchi biến tracking thành phong cách: máy trượt liên tục, nối nhiều hành động trong một cú máy dài. Phim của [[jean-luc-godard|Godard]] trong thập niên 1960 dùng những cú tracking ngang rất dài như một tuyên ngôn chính trị. Steadicam ra đời năm 1976 giải phóng tracking khỏi ray, nhưng tracking trên dolly vẫn được ưa chuộng ở những cảnh cần quỹ đạo chính xác và chuyển động đều tuyệt đối.',
  milestones: [
    { year: '1896', text: 'Alexandre Promio quay Kênh đào Lớn ở Venice từ thuyền gondola, thường được xem là một trong những cú máy di chuyển đầu tiên.' },
    { year: '1914', text: 'Cabiria dùng những cú trượt chậm trên dolly qua bối cảnh lớn trong phim truyện.' },
    { year: '1924', text: 'The Last Laugh của Murnau giải phóng máy quay khỏi chân máy cố định.' },
    { year: '1967', text: 'Week End của Godard có cú tracking ngang dài nhiều phút dọc dãy xe tắc đường.' },
    { year: '1976', text: 'Steadicam ra đời, cho phép tracking không cần ray.' },
    { year: '2003', text: 'Oldboy dàn dựng cảnh đánh nhau trong hành lang bằng một cú tracking ngang liền.' },
  ],
  artistry:
    'Tracking là chuyển động cho phép điện ảnh làm điều hội hoạ và sân khấu không làm được: đi cùng con người qua không gian trong thời gian thật. André Bazin đánh giá cao những cú máy di chuyển dài vì chúng giữ nguyên tính liên tục của hiện thực, để khán giả tự chọn điều cần nhìn thay vì bị cú cắt chọn hộ. Tracking ngang đặc biệt mang tính quan sát: nó không nhập vai nhân vật mà đi song song, như một nhân chứng.\n\nGiới hạn của tracking là cám dỗ phô diễn. Những cú máy dài tốn công dựng ray dễ trở thành mục đích tự thân, và khán giả nhận ra sự khéo léo của kỹ thuật hơn là câu chuyện. Những cú tracking được nhớ lâu, như dãy xe trong Week End hay hành lang trong Oldboy, đều có lý do để không cắt: chuyển động liền chính là ý nghĩa của cảnh.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 3 },
  moods: ['objectivity', 'realism', 'energy', 'elegance'],
  related: [
    { id: 'pan', note: 'Dễ nhầm nhất: pan xoay đầu máy tại chỗ, không có thị sai; tracking dời cả thân máy nên các lớp cảnh trôi khác tốc độ.' },
    { id: 'dolly-in', note: 'Dolly in là tracking theo trục trước sau, đi thẳng vào chủ thể.' },
    { id: 'steadicam', note: 'Steadicam giải phóng tracking khỏi ray, đổi lại quỹ đạo kém chính xác hơn.' },
    { id: 'follow-shot', note: 'Bám nhân vật từ phía sau, thường bằng Steadicam hay gimbal hơn là ray.' },
    { id: 'long-take', note: 'Tracking dài là công cụ chính của cú máy dài, giữ không gian và thời gian liên tục.' },
    { id: 'arc-shot', note: 'Tracking trên ray cong quanh chủ thể.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Tracking shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Tracking_shot' },
  ],
} satisfies Technique;
