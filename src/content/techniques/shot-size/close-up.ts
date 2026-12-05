import type { Technique } from '../../types';

export default {
  id: 'close-up',
  category: 'shot-size',
  name: 'Close-Up',
  nameVi: 'Cận cảnh',
  abbr: 'CU',
  aliases: ['Cận mặt', 'Head shot', 'Gros plan'],
  tagline: 'Gương mặt lấp đầy màn ảnh: khán giả không còn nhìn một người trong không gian, mà nhìn vào bên trong họ.',
  definition:
    'Close-up đóng khung gương mặt từ ngay dưới cằm hoặc ngang cổ lên tới đỉnh đầu, đôi khi cắt nhẹ phần tóc phía trên. Gương mặt chiếm gần hết khung hình, hậu cảnh chỉ còn là một mảng màu hoặc ánh sáng. Với đồ vật, cận cảnh là khung đủ chặt để một vật cỡ bàn tay, một lá thư hay một khẩu súng chiếm trọn màn ảnh.\n\nCận cảnh hẹp hơn [[medium-close-up]], vốn còn vai và phần trên của ngực, và rộng hơn [[choker-shot]] hay [[extreme-close-up]], vốn cắt vào trán, cằm hoặc chỉ giữ một chi tiết như đôi mắt. Ở cỡ này, không gian và cơ thể gần như biến mất. Thứ còn lại là những chuyển động rất nhỏ của mắt, môi, cơ mặt mà ngoài đời ta chỉ thấy khi đứng sát một người, ở khoảng cách dành cho người thân hoặc kẻ thù.',
  purpose: [
    'Phóng đại nội tâm: một cái chớp mắt hay khoé miệng run lên trở thành sự kiện, khán giả đọc được điều nhân vật không nói ra.',
    'Tạo đồng cảm: nhìn gương mặt ở khoảng cách thân mật khiến khán giả nghiêng về phía nhân vật, kể cả khi nhân vật đó không đáng tin.',
    'Nhấn mạnh và định hướng: cắt vào cận báo cho khán giả rằng khoảnh khắc này, người này hoặc đồ vật này là quan trọng nhất.',
    'Cô lập khỏi thế giới: hậu cảnh biến mất, nhân vật bị tách khỏi bối cảnh và đối diện một mình với cảm xúc của họ.',
    'Giấu không gian để tạo bất an: khi chỉ thấy gương mặt, khán giả không biết chuyện gì đang diễn ra quanh nhân vật.',
  ],
  whenToUse: [
    'Cao trào cảm xúc của cảnh: lời thú nhận, khoảnh khắc nhận ra sự thật, quyết định không thể rút lại.',
    'Cảnh phản ứng khi phản ứng quan trọng hơn hành động, ví dụ nhân vật nghe tin dữ.',
    'Khi cần khán giả nhớ một đồ vật hay một chi tiết sẽ trở lại về sau.',
    'Phim kinh phí thấp, bối cảnh nghèo: cận cảnh giấu bớt không gian và dồn sức nặng vào diễn xuất.',
    'Không nên dùng ngay đầu cảnh khi khán giả chưa biết nhân vật ở đâu, với ai; dùng quá sớm hoặc quá dày làm cận cảnh mất trọng lượng.',
  ],
  howTo: [
    'Đặt khung từ dưới cằm hoặc ngang cổ áo lên tới đỉnh đầu; nếu cần chặt hơn, cắt phần trên của tóc chứ không cắt cằm. Mắt nằm quanh đường một phần ba trên.',
    'Ống 75–100mm (Super 35) ở khoảng cách 1,5–2,5 m cho gương mặt tỉ lệ đẹp, nền nhòe. Ống 25–35mm đặt sát mặt, khoảng 40–60 cm, làm mũi to, nền rộng, tạo cảm giác méo và xâm phạm.',
    'Đặt máy ngang mắt diễn viên. Máy cao hơn một chút làm nhân vật nhỏ, yếu; thấp hơn một chút làm nhân vật trội, khó gần.',
    'Đặt đường nhìn sát mép ống kính: diễn viên nhìn vào mắt người đối diện đứng ngay cạnh máy. Đường nhìn càng gần trục ống kính, cận cảnh càng trực diện.',
    'Chiếu sáng gương mặt bằng nguồn mềm lớn (khung tản sáng từ 1,2 × 1,2 m) lệch 30–45 độ, thêm điểm sáng trong mắt (catchlight). Ở cỡ này mọi khuyết điểm của ánh sáng và trang điểm đều lộ rõ.',
    'Khẩu T2–T2.8, focus puller kéo nét vào mắt gần máy. Đánh dấu chỗ đứng cho diễn viên, vì lệch 5–10 cm là mất nét.',
    'Thường quay cận sau cùng trong một cảnh, sau toàn và trung, khi diễn viên đã ấm và ánh sáng đã khoá.',
    'Ít tiền: ống chân dung 85mm f/1.8 cho máy ảnh, một tấm tản sáng hoặc rèm trắng trước cửa sổ làm key light.',
  ],
  pitfalls: [
    'Cắt vào cằm thay vì đỉnh đầu khiến gương mặt trông như treo lơ lửng. Ưu tiên cắt tóc, giữ cằm.',
    'Dùng cận cho mọi câu thoại: khán giả mệt và cận cảnh mất sức nặng. Để dành cho những nhịp quan trọng nhất của cảnh.',
    'Ống góc rộng đặt quá gần khi không có ý đồ, làm méo mặt diễn viên. Lùi máy và dùng ống dài hơn.',
    'Diễn quá tay: biểu cảm vừa đủ ở toàn cảnh thành nhăn nhó ở cận. Nhắc diễn viên giảm cường độ và để ống kính làm việc.',
    'Mất nét ở khẩu mở lớn khi diễn viên hay di chuyển. Khép khẩu về T2.8–T4 hoặc giới hạn vùng di chuyển.',
  ],
  specs: [
    { label: 'Điểm cắt', value: 'Dưới cằm hoặc ngang cổ đến đỉnh đầu' },
    { label: 'Ống kính', value: '75–100mm (Super 35)' },
    { label: 'Khoảng cách', value: '1,5–2,5 m' },
    { label: 'Độ cao máy', value: 'Ngang mắt diễn viên' },
    { label: 'Khẩu độ', value: 'T2–T2.8' },
  ],
  variants: [
    {
      name: 'Cận chuẩn',
      text: 'Từ cổ hoặc vai trên tới đỉnh đầu, còn chút khoảng trên tóc. Cỡ phổ biến nhất cho những nhịp quan trọng của cảnh thoại.',
    },
    {
      name: 'Cận chặt (tight close-up)',
      text: 'Cắt mất phần trên của tóc, gương mặt lấp đầy khung. Dùng ở cao trào. Chặt hơn nữa, cắt cả trán và cằm, là choker.',
    },
    {
      name: 'Cận đồ vật',
      text: 'Một vật cỡ bàn tay lấp đầy khung: lá thư, chìa khoá, khẩu súng. Khi chen giữa cảnh để đưa thông tin, nó thường được gọi là insert.',
    },
    {
      name: 'Cận góc rộng',
      text: 'Ống 18–35mm đặt rất sát mặt, gương mặt méo nhẹ mà nền vẫn rộng. Dùng cho cảm giác ngột ngạt, xâm phạm hoặc hài hước.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Quay phim: Rudolph Maté',
      scene:
        'Joan bị các thẩm phán thẩm vấn suốt phiên toà. Gương mặt không trang điểm của Renée Falconetti, đẫm nước mắt, lấp đầy khung trên nền tường trắng, xen kẽ với cận cảnh gương mặt các thẩm phán.',
      why: 'Dreyer kể gần như cả phiên toà bằng cận cảnh và bỏ qua không gian phòng xử. Khán giả không rõ ai đứng đâu, chỉ có những gương mặt đối diện nhau, nên cuộc thẩm vấn thành một cuộc giằng co tinh thần.',
    },
    {
      film: '12 Angry Men',
      year: 1957,
      director: 'Sidney Lumet',
      craft: 'Quay phim: Boris Kaufman',
      scene:
        'Mười hai bồi thẩm viên tranh luận trong một căn phòng nóng bức. Càng về cuối phim, khung hình càng siết dần vào gương mặt từng người.',
      why: 'Trong sách Making Movies, Lumet kể ông chia phim làm ba phần, dần chuyển sang ống kính tiêu cự dài hơn và hạ máy từ trên tầm mắt xuống dưới tầm mắt. Căn phòng như thu hẹp lại, và các cận cảnh cuối phim ngột ngạt trước khi khán giả kịp nhận ra vì sao.',
    },
    {
      film: 'Persona',
      year: 1966,
      director: 'Ingmar Bergman',
      craft: 'Quay phim: Sven Nykvist',
      scene:
        'Sau màn độc thoại về đứa con trai của Elisabet, gương mặt hai người phụ nữ được ghép lại: một nửa của Liv Ullmann, một nửa của Bibi Andersson, thành một khuôn mặt duy nhất trong khung.',
      why: 'Bergman dùng cận cảnh làm chất liệu chính của cả phim và ở đây đẩy nó tới giới hạn: gương mặt không còn thuộc về một người. Ranh giới giữa hai nhân vật tan đi bằng chính hình ảnh, không cần lời giải thích.',
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Quay phim: Tak Fujimoto',
      scene:
        'Clarice Starling và Hannibal Lecter đối thoại qua vách kính phòng giam. Demme cắt qua lại giữa hai cận cảnh, mỗi người nhìn gần như thẳng vào ống kính.',
      why: 'Đường nhìn sát trục ống kính đặt khán giả vào đúng chỗ người đối diện, bị Lecter nhìn xuyên qua như Clarice. Cận cảnh trực diện biến cuộc trò chuyện thành một trận đấu tâm lý.',
    },
    {
      film: 'Shoplifters',
      year: 2018,
      director: 'Hirokazu Kore-eda',
      craft: 'Quay phim: Ryūto Kondō',
      scene:
        'Sau khi gia đình tan vỡ, Nobuyo bị cảnh sát thẩm vấn. Cô ngồi đối diện máy quay trong cận cảnh, nghe những câu hỏi về quan hệ của mình với bọn trẻ và lặng lẽ lau nước mắt.',
      why: 'Sakura Ando gần như chỉ lắng nghe, nhưng cận cảnh giữ khán giả sát gương mặt chị đủ lâu để mọi điều bộ phim chưa nói thành lời dồn cả lên đó.',
    },
    {
      film: 'Portrait of a Lady on Fire',
      year: 2019,
      director: 'Céline Sciamma',
      craft: 'Quay phim: Claire Mathon',
      scene:
        'Cảnh cuối: Marianne nhìn Héloïse từ phía bên kia một nhà hát. Máy đẩy chậm vào cận cảnh Héloïse đang nghe bản Mùa hè của Vivaldi, gương mặt chuyển từ nước mắt sang nụ cười rồi lại khóc, không một cú cắt.',
      why: 'Cận cảnh dài để một gương mặt kể lại toàn bộ chuyện tình. Khán giả nhìn qua mắt Marianne, người không được đến gần, nên khoảng cách thân mật của khung hình càng trở nên đau đớn.',
    },
  ],
  history:
    'Cận cảnh xuất hiện rất sớm, nhưng ban đầu chủ yếu là trò lạ mắt. Edison quay Fred Ott hắt hơi ở cự ly gần năm 1894; ở Anh, George Albert Smith dùng khung tròn mô phỏng kính lúp trong Grandma\'s Reading Glass (1900) để phóng to từng đồ vật; James Williamson cho một người đàn ông tiến sát ống kính tới khi miệng anh nuốt chửng máy quay trong The Big Swallow (1901). Edwin S. Porter kèm theo The Great Train Robbery (1903) một cận cảnh tên cướp bắn thẳng về phía khán giả, có thể chiếu ở đầu hoặc cuối phim.\n\nTrong thập niên 1910, D.W. Griffith thường được cho là người đưa cận cảnh vào giữa mạch kể như một công cụ cảm xúc, dù ông không phải người phát minh ra nó. Cận cảnh dần được cài vào lối dựng phân tích: toàn, trung, rồi cận ở khoảnh khắc quan trọng nhất. Năm 1924, nhà lý luận Béla Balázs viết về gương mặt trên màn ảnh như một thế giới mà chỉ điện ảnh mở ra được, và bốn năm sau Dreyer dựng gần trọn The Passion of Joan of Arc bằng những gương mặt.\n\n[[classical-hollywood|Hollywood cổ điển]] biến cận cảnh thành tài sản của ngôi sao: ánh sáng riêng, kính lọc làm mềm cho nữ diễn viên chính. Khi màn ảnh rộng CinemaScope ra đời năm 1953, khung quá ngang ban đầu bị cho là khó hợp với cận cảnh, nhưng [[sergio-leone|Sergio Leone]] và nhiều đạo diễn khác lại khai thác chính bề ngang ấy. Truyền hình, rồi màn hình điện thoại, kéo cỡ cảnh chung ngày càng gần, khiến cận cảnh ngày nay phổ biến hơn bất kỳ thời kỳ nào.',
  milestones: [
    { year: '1894', text: 'Edison quay Fred Ott hắt hơi ở cự ly gần, một trong những cận cảnh sớm nhất còn lưu.' },
    { year: '1900', text: 'Grandma\'s Reading Glass của George Albert Smith xen cận cảnh đồ vật qua khung kính lúp vào giữa cảnh rộng.' },
    { year: '1903', text: 'The Great Train Robbery kèm cận cảnh tên cướp bắn thẳng về phía khán giả.' },
    { year: '1924', text: 'Béla Balázs xuất bản Der sichtbare Mensch, lý giải cận cảnh như cách điện ảnh khám phá gương mặt người.' },
    { year: '1928', text: 'The Passion of Joan of Arc của Dreyer kể gần như cả phiên toà bằng cận cảnh.' },
    { year: '1957', text: 'Sidney Lumet siết dần cỡ cảnh và kéo dài tiêu cự suốt 12 Angry Men để căn phòng ngột ngạt dần.' },
  ],
  artistry:
    'Nhiều nhà lý luận coi cận cảnh là phát hiện riêng của điện ảnh. Sân khấu giữ khán giả ở một khoảng cách cố định; điện ảnh có thể đưa họ tới sát một gương mặt, nơi một ý nghĩ thoáng qua cũng hiện thành hình ảnh. Béla Balázs gọi đó là vùng "vi diện mạo" (microphysiognomy) mà chỉ máy quay mới khai mở, và những bộ phim như The Passion of Joan of Arc hay Persona chứng minh một tác phẩm có thể đứng vững chủ yếu trên những gương mặt.\n\nSức mạnh ấy đi kèm điều kiện: cận cảnh mạnh vì nó hiếm. Lối dựng dày đặc cận cảnh, phổ biến trong truyền hình và phim thương mại, nén cảm xúc thành một chuỗi gương mặt to như nhau, không còn nấc nào cao hơn. Cận cảnh cũng đòi hỏi lối diễn điện ảnh thực thụ: biểu cảm phóng đại sẽ thành nhăn nhó. Những người dùng nó hay nhất, từ Dreyer, Bergman đến Kore-eda hay Sciamma, đều kiên nhẫn: họ giữ cận cảnh đủ lâu để gương mặt tự thay đổi trước ống kính.',
  ratings: { difficulty: 2, impact: 5, ubiquity: 5, cost: 1 },
  moods: ['intimacy', 'subjectivity', 'vulnerability', 'revelation'],
  related: [
    { id: 'medium-close-up', note: 'Rộng hơn một nấc: còn vai và ngực, gương mặt vẫn gắn với bối cảnh.' },
    { id: 'choker-shot', note: 'Chặt hơn: cắt vào trán và cằm, chỉ giữ vùng mắt, mũi, miệng.' },
    { id: 'extreme-close-up', note: 'Chặt nhất: một con mắt, đôi môi hoặc một chi tiết đồ vật.' },
    { id: 'insert-shot', note: 'Cận cảnh đồ vật chen vào giữa cảnh để đưa thông tin thường được gọi là insert.' },
    { id: 'reaction-shot', note: 'Cận cảnh là cỡ mạnh nhất cho cảnh phản ứng.' },
    { id: 'shallow-focus', note: 'Cặp đi kèm quen thuộc: khẩu mở lớn xoá hậu cảnh, chỉ giữ đôi mắt nét.' },
    { id: 'kuleshov-effect', note: 'Thí nghiệm kinh điển cho thấy nghĩa của một cận cảnh phụ thuộc vào hình ảnh được dựng cạnh nó.' },
  ],
  references: [
    { title: 'Making Movies', author: 'Sidney Lumet', year: 1995, kind: 'book', note: 'Lumet kể cách đổi ống kính và độ cao máy suốt 12 Angry Men.' },
    { title: 'Theory of the Film: Character and Growth of a New Art', author: 'Béla Balázs', kind: 'book', note: 'Các chương về cận cảnh và gương mặt người trên màn ảnh.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Close-up', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Close-up' },
  ],
} satisfies Technique;
