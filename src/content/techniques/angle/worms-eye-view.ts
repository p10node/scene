import type { Technique } from '../../types';

export default {
  id: 'worms-eye-view',
  category: 'angle',
  name: 'Worm\'s-Eye View',
  nameVi: 'Góc nhìn con sâu',
  aliases: ['Extreme low angle', 'Frog perspective', 'Froschperspektive', 'Góc ngước thẳng đứng', 'Góc máy sát đất ngước lên'],
  tagline: 'Máy nằm ngửa sát mặt đất, ngước gần thẳng đứng: cây cối, nhà cửa và con người chụm lại trên nền trời.',
  definition:
    'Worm\'s-eye view là dạng cực đoan của góc thấp: máy đặt sát mặt đất, có khi thấp hơn mặt đất, độ cao ống kính 0–0,3 m, ngước lên 60–90°. Trong khung, mọi đường thẳng đứng hội tụ về một điểm trên cao; thân cây, cột nhà, cao ốc chụm đầu vào nhau; người đứng gần máy chỉ còn đế giày, cằm và một khoảng trời. Hậu cảnh gần như toàn bộ là bầu trời, tán lá hoặc trần nhà.\n\nNó khác [[low-angle]] ở mức độ: góc thấp thông thường ngước 10–45° và vẫn giữ được gương mặt, quan hệ giữa các nhân vật. Nó khác [[ground-level]] ở hướng nhìn: ground-level cũng sát đất nhưng trục máy nằm ngang, nhìn dọc theo mặt đất. Và nó là ảnh đối xứng của [[overhead-shot]]: một bên nhìn thẳng xuống, một bên nhìn thẳng lên.',
  purpose: [
    'Choáng ngợp trước quy mô: rừng già, nhà thờ, cao ốc, tượng đài hiện ra đúng với tầm vóc của chúng so với một sinh vật nhỏ dưới chân.',
    'Bất lực hoàn toàn: đây là tầm nhìn của người nằm ngửa không dậy được, trên bàn mổ, dưới huyệt, sau cú ngã. Khán giả mất luôn khả năng nhìn quanh.',
    'Lạ hoá: nhìn từ dưới lên, vật quen thành hình khối trừu tượng. Giới tiền phong thập niên 1920 dùng góc này để buộc người xem nhìn lại thế giới.',
    'Đe doạ áp sát: một người đứng dạng chân phía trên ống kính, hay một chiếc xe lao qua đầu máy, là mối nguy không có đường lùi.',
    'Đảo ngược: ngước thẳng lên tán cây, lên ánh nắng cũng là tư thế của người nằm nghỉ, của sự buông xuôi, siêu thoát. Cùng góc máy ấy có thể là giây phút bình yên nhất phim.',
  ],
  whenToUse: [
    'Cú máy chủ quan của người nằm ngửa: bệnh nhân bị đẩy trên băng ca, nạn nhân dưới đất, người hấp hối, em bé trong nôi.',
    'Nhân vật vừa bước vào một nơi vượt quá tầm vóc mình: rừng, thánh đường, khu phố cao tầng.',
    'Vật thể đi qua phía trên máy: đoàn tàu, xe, bầy ngựa, bàn chân bước qua. Cảm giác tốc độ và khối lượng mạnh hơn mọi góc ngang.',
    'Vòng người cúi xuống nhìn vào ống kính, khi cần cho thấy nhân vật bị vây quanh hoặc vừa tỉnh lại.',
    'Không nên dùng khi trời trắng đục không mây, hoặc khi cảnh cần đọc nét mặt: từ dưới lên, gương mặt biến dạng và ánh mắt biến mất.',
  ],
  howTo: [
    'Đặt thân máy nằm ngửa trên bao cát hoặc hi-hat nghiêng 90°. Máy lớn không nằm ngửa được thì đặt ngang và nhìn qua gương 45° hoặc ống kính periscope. Máy mirrorless hay action cam làm việc này dễ nhất.',
    'Muốn thấp hơn mặt đất: đào hố máy, dùng miệng cống, hoặc cho diễn viên đi trên sàn kính cường lực hay tấm plexiglass dày, máy đặt bên dưới.',
    'Dùng ống 14–24mm để gom nhiều đường hội tụ. Khép khẩu T5.6–T8 và đặt nét hyperfocal vì không ai với tới vòng nét khi máy nằm trong hố.',
    'Đo sáng theo chủ thể chứ không theo trời. Chọn giờ mặt trời thấp, hoặc chấp nhận để nhân vật thành bóng đen. Che ống kính bằng kính phẳng quang học nếu có mưa, bụi, nước bắn.',
    'Dàn diễn viên theo vòng tròn quanh ống kính, cho họ cúi vào giữa khung. Đánh dấu vị trí chân vì lệch 20 cm là mất mặt khỏi khung.',
    'Khi có xe, ngựa hay vật nặng chạy qua, đặt máy trong hộp bảo vệ, bấm máy từ xa và không để ai ở cạnh máy.',
    'Phương án ít tiền: đặt điện thoại nằm ngửa trên đất, chọn camera góc siêu rộng, bấm hẹn giờ hoặc điều khiển bằng đồng hồ, tai nghe.',
  ],
  pitfalls: [
    'Khung hình chỉ còn lỗ mũi, cằm và đũng quần. Lùi nhân vật ra khỏi trục thẳng đứng 0,5–1 m hoặc cho họ cúi hẳn xuống để lấy lại gương mặt.',
    'Trời cháy trắng, mặt đen kịt vì chênh sáng 4–5 stop. Dùng tấm hắt trắng dưới đất quanh máy hoặc quay lúc trời có mây làm nền.',
    'Ống siêu rộng ngước lên bao gần hết bán cầu phía trên, nên cần boom, đèn, ê-kíp đứng cạnh đều lọt khung. Dọn sạch khu vực quanh máy.',
    'Dùng như một trò lạ mắt không gắn với điểm nhìn hay cảm xúc nào. Góc này tự gây chú ý rất mạnh, mỗi phim chỉ chịu được vài lần.',
  ],
  specs: [
    { label: 'Độ cao máy', value: '0–0,3 m; có thể dưới mặt đất (hố máy, sàn kính)' },
    { label: 'Góc ngước', value: '60–90°' },
    { label: 'Ống kính', value: '14–24mm, khẩu T5.6–T8, nét hyperfocal' },
    { label: 'Thiết bị', value: 'Hi-hat nghiêng 90°, bao cát, gương 45°, sàn kính, hộp bảo vệ máy' },
  ],
  examples: [
    {
      film: 'Man with a Movie Camera',
      year: 1929,
      director: 'Dziga Vertov',
      craft: 'Quay phim: Mikhail Kaufman',
      scene:
        'Một đoàn tàu lao thẳng về phía khán giả rồi chạy qua ngay trên ống kính. Máy được đặt trong hố đào dưới đường ray.',
      why: 'Con mắt người không thể nằm ở đó. Vertov dùng góc nhìn này để chứng minh luận điểm của ông: máy quay thấy được thế giới theo cách thân thể con người không thể.',
    },
    {
      film: 'Rashomon',
      year: 1950,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Kazuo Miyagawa',
      scene:
        'Người tiều phu đi sâu vào rừng. Xen giữa các bước chân là những cú máy ngước thẳng lên tán lá, mặt trời loé qua kẽ lá.',
      why: 'Ánh sáng bị lá cây xé vụn báo trước một câu chuyện mà sự thật cũng vụn như thế. Chĩa máy thẳng lên mặt trời khi ấy còn là điều các nhà quay phim tránh.',
    },
    {
      film: 'The Cranes Are Flying',
      year: 1957,
      director: 'Mikhail Kalatozov',
      craft: 'Quay phim: Sergei Urusevsky',
      scene:
        'Boris trúng đạn giữa rừng bạch dương. Anh ngã xuống, những ngọn cây quay tròn trên đầu và chồng lên hình ảnh đám cưới anh không bao giờ có.',
      why: 'Khán giả chết cùng nhân vật từ đúng tư thế của anh. Bầu trời xoay là hình ảnh cuối cùng của ý thức, và góc ngước thẳng biến nó thành trải nghiệm chứ không phải thông tin.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Jack bị nhốt trong kho thực phẩm, tì người vào cánh cửa nói vọng ra với Wendy. Máy nằm sát sàn, ngước gần thẳng đứng lên gương mặt ông.',
      why: 'Từ dưới lên, gương mặt Jack Nicholson bị kéo thành một chiếc mặt nạ. Hắn đang bị nhốt mà vẫn áp đảo, vì góc máy đặt khán giả nằm dưới chân hắn.',
    },
    {
      film: 'The Thin Red Line',
      year: 1998,
      director: 'Terrence Malick',
      craft: 'Quay phim: John Toll',
      scene:
        'Giữa các trận đánh trên đảo Guadalcanal, máy nhiều lần ngước thẳng lên tán rừng nhiệt đới, nắng rọi thành tia qua lá.',
      why: 'Quy ước bị đảo: nhìn lên ở đây không phải là bị đè nén mà là hướng về một thứ lớn hơn cuộc chiến. Thiên nhiên dửng dưng và đẹp, ngay trên đầu những người đang giết nhau.',
    },
    {
      film: 'Kill Bill: Vol. 2',
      year: 2004,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Cô dâu bị trói, nằm ngửa cạnh huyệt mộ rồi trong quan tài. Máy nhìn từ chỗ cô lên Budd và lên nắp quan tài đang đóng lại.',
      why: 'Điểm nhìn của người sắp bị chôn sống không cho khán giả lối thoát. Khi tấm nắp sập xuống, khung hình tối cùng lúc với thế giới của nhân vật.',
    },
  ],
  history:
    'Góc nhìn này đến từ nhiếp ảnh tiền phong trước khi vào điện ảnh. Giữa thập niên 1920, Aleksandr Rodchenko chụp những rặng thông, cột điện, ban công từ ngay dưới chân lên; tiếng Đức gọi lối nhìn ấy là Froschperspektive, phối cảnh con ếch. Năm 1928, ông bị công kích trên báo chí Xô viết vì chủ nghĩa hình thức và phải viết bài bảo vệ quyền nhìn từ dưới lên, từ trên xuống.\n\nĐiện ảnh cùng thời tìm cách đưa máy xuống dưới chân diễn viên. Trong Entr\'acte (1924), René Clair quay một vũ công ba lê từ bên dưới qua tấm kính. [[alfred-hitchcock|Hitchcock]] dựng một sàn kính dày cho The Lodger (1927) để khán giả phim câm thấy bước chân đi lại ở tầng trên. Dziga Vertov và Mikhail Kaufman đào hố dưới đường ray cho Man with a Movie Camera (1929).\n\nSau chiến tranh, góc ngước thẳng chuyển sang diễn tả nội tâm. [[kazuo-miyagawa|Miyagawa]] chĩa máy lên mặt trời qua tán lá trong Rashomon (1950); Urusevsky cho rừng bạch dương quay tròn trong The Cranes Are Flying (1957); [[stanley-kubrick|Kubrick]] đặt máy dưới cằm Jack trong The Shining (1980). Đến đầu thập niên 2010, action cam và máy mirrorless nhỏ, chịu va đập, khiến việc đặt máy nằm ngửa dưới đất hay dưới gầm xe không còn cần hố máy hay sàn kính.',
  milestones: [
    { year: '1924', text: 'Entr\'acte của René Clair quay vũ công ba lê từ bên dưới qua một tấm kính.' },
    { year: '1927', text: 'Hitchcock dùng sàn kính trong The Lodger để cho thấy bước chân người thuê trọ từ phía dưới; Rodchenko chụp loạt ảnh rặng thông từ gốc nhìn lên.' },
    { year: '1929', text: 'Man with a Movie Camera đặt máy trong hố dưới đường ray để đoàn tàu chạy qua trên ống kính.' },
    { year: '1950', text: 'Rashomon chĩa máy thẳng lên mặt trời qua tán rừng, hình ảnh được nhắc lại nhiều trong lịch sử quay phim.' },
    { year: '1957', text: 'The Cranes Are Flying dùng góc ngước thẳng và rừng cây xoay tròn cho cái chết của Boris.' },
    { year: '1980', text: 'The Shining quay Jack Nicholson từ sát sàn nhìn lên trong cảnh kho thực phẩm.' },
    { year: '2010s', text: 'Action cam và máy mirrorless nhỏ biến góc nhìn từ mặt đất lên thành thứ ai cũng quay được.' },
  ],
  artistry:
    'Worm\'s-eye view sinh ra như một luận điểm: thói quen nhìn ngang tầm bụng là thói quen tư duy, và muốn thấy thế giới mới thì phải đổi chỗ đặt mắt. Rodchenko và Vertov tin vào điều đó theo nghĩa đen. Di sản của họ là ý niệm lạ hoá: cái cây, toà nhà, đoàn tàu chỉ thật sự được nhìn thấy khi bị quay từ một vị trí con người không bao giờ đứng.\n\nNhững lần dùng hay nhất về sau lại gắn góc máy với một thân thể cụ thể: người lính ngã xuống của Urusevsky, người lính nằm nhìn tán rừng của [[terrence-malick|Malick]]. Khi có lý do thân xác như vậy, góc ngước thẳng là một trong những hình ảnh chủ quan mạnh nhất của điện ảnh. Khi không có, nó thành trò phô diễn: vòng tròn cao ốc xoay trên đầu, nhóm bạn chụm đầu nhìn xuống ống kính là những khuôn hình đã mòn trong quảng cáo và MV. Giới hạn lớn nhất của nó là xoá gương mặt, nên nó nói được về tư thế và quy mô, hiếm khi nói được về tâm lý tinh tế.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 2, cost: 2 },
  moods: ['awe', 'vulnerability', 'subjectivity', 'dread', 'dreamlike'],
  related: [
    { id: 'low-angle', note: 'Họ hàng ôn hoà hơn: ngước 10–45°, còn giữ gương mặt và quan hệ quyền lực giữa các nhân vật.' },
    { id: 'ground-level', note: 'Cùng độ cao sát đất nhưng trục máy nằm ngang; chỉ cần ngước ống kính lên là chuyển sang worm\'s-eye.' },
    { id: 'overhead-shot', note: 'Ảnh đối xứng: nhìn thẳng xuống thay vì thẳng lên. Hai góc hay được cắt nối với nhau thành cặp nhìn và bị nhìn.' },
    { id: 'point-of-view', note: 'Góc ngước thẳng thuyết phục nhất khi là điểm nhìn của một người đang nằm ngửa.' },
    { id: 'wide-angle-lens', note: 'Ống 14–24mm là điều kiện để các đường thẳng đứng hội tụ rõ và gom đủ vật thể vào khung.' },
    { id: 'trunk-shot', note: 'Cùng logic nhìn từ dưới lên người đang cúi xuống, nhưng máy đặt trong cốp xe và góc ngước thoải hơn.' },
  ],
  references: [
    { title: 'Aleksandr Rodchenko: Experiments for the Future', author: 'Aleksandr Rodchenko', year: 2005, kind: 'book', note: 'Tuyển nhật ký, tiểu luận, thư từ; có bài "Những con đường của nhiếp ảnh hiện đại" (1928).' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Worm\'s-eye view', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Worm%27s-eye_view' },
  ],
} satisfies Technique;
