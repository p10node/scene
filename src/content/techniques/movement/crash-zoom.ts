import type { Technique } from '../../types';

export default {
  id: 'crash-zoom',
  category: 'movement',
  name: 'Crash Zoom',
  nameVi: 'Zoom giật',
  aliases: ['Snap zoom', 'Whip zoom', 'Smash zoom', 'Zoom nhanh'],
  tagline: 'Ống kính lao vào gương mặt hay chi tiết chỉ trong vài khung hình, như một cái tát thị giác hoặc một dấu chấm than.',
  definition:
    'Crash zoom là cú zoom cực nhanh, thường chỉ kéo dài vài khung hình đến chưa đầy một giây, đi từ cỡ rộng hoặc trung thẳng vào cận cảnh, đặc tả, hiếm hơn là bật ngược ra. Khung hình như bị hút tới chủ thể; chuyển động nhanh đến mức hình nhòe trong lúc zoom, rồi khựng lại đột ngột ở điểm cuối.\n\nKhác với [[zoom]] thường, vốn chậm và dẫn dắt sự chú ý, crash zoom là một cú nhấn: nó đánh dấu một khoảnh khắc như dấu chấm than cuối câu. Khác với cú cắt thẳng sang cận cảnh, nó giữ khán giả trong cùng một cú máy nên cảm giác bị kéo đi bằng cơ thể. Nó cũng khác [[dolly-zoom]]: crash zoom không bẻ cong phối cảnh mà chỉ phóng to cực nhanh, nên cảm giác thô, trực diện và thường cố ý lộ liễu.',
  purpose: [
    'Giật mình: cú zoom đột ngột tạo phản xạ cơ thể, đánh dấu một phát hiện, một mối nguy hay một cú sốc trước khi khán giả kịp hiểu.',
    'Nhấn nhịp: trong cảnh đánh nhau hoặc dựng nhanh, crash zoom đóng vai như tiếng trống, khớp với cú đấm, tiếng súng hay nốt nhạc.',
    'Gây cười: phóng đại một phản ứng tầm thường bằng ngôn ngữ của phim hành động là công thức hài quen thuộc.',
    'Trích dẫn thể loại: crash zoom lập tức gợi phim võ thuật Hong Kong và phim khai thác thập niên 1970, tạo màu hoài cổ hoặc nhại.',
    'Chộp khoảnh khắc: trong phong cách giả tài liệu, zoom vội như người quay vừa bắt gặp điều gì đó, tăng cảm giác tự phát.',
  ],
  whenToUse: [
    'Khoảnh khắc nhân vật nhận ra hoặc nhìn thấy điều quan trọng và cần một phản ứng tức thì.',
    'Cảnh võ thuật, đấu súng, đối đầu kiểu viễn tây muốn nhịp giật cục, phong cách hoá.',
    'Hài kịch: thổi phồng thao tác nhỏ như đặt cốc, đóng dấu, liếc mắt.',
    'Phim giả tài liệu hoặc mockumentary: người quay "bắt" được một biểu cảm.',
    'Không nên dùng cho chính kịch nghiêm, giọng tiết chế; crash zoom luôn mang chút tự ý thức và dễ phá vỡ không khí.',
  ],
  howTo: [
    'Chọn ống zoom có dải rộng, tối thiểu 4×, ví dụ 25–100mm hoặc 24–290mm. Dải càng rộng, cú zoom càng mạnh trong cùng thời lượng.',
    'Canh khung đích trước: đặt chủ thể ở vị trí mà khi tele hết cỡ vẫn nằm trọn trong khung, thường là chính giữa, vì không có thời gian chỉnh khung trong lúc zoom.',
    'Lấy nét ở tiêu cự cuối. Với ống parfocal, lấy nét ở đầu tele rồi lùi về đầu rộng, nét sẽ giữ suốt cú zoom.',
    'Zoom bằng tay thật dứt khoát trong 4–12 khung hình (ở 24 fps); gắn cần zoom dài vào vòng ống kính để xoay nhanh hơn. Mô-tơ zoom thường quá chậm.',
    'Khoá chân máy chắc: ở cuối cú zoom, rung nhỏ bị khuếch đại thành giật mạnh. Có thể chấp nhận chút nảy nếu muốn chất thô kiểu thập niên 1970.',
    'Phối hợp âm thanh và dựng: crash zoom gần như luôn cần tiếng "whoosh", tiếng va chạm hoặc nốt nhạc ở điểm dừng để có lực.',
    'Phương án ít tiền: quay cảnh rộng ở độ phân giải cao rồi phóng to bằng keyframe ở hậu kỳ trong 3–8 khung hình, thêm motion blur để giả cú zoom quang học.',
  ],
  pitfalls: [
    'Lạm dụng: crash zoom ở mọi khoảnh khắc khiến không gì còn nổi bật và phim trông như đang tự nhại mình.',
    'Điểm dừng lệch khung: chủ thể trượt ra mép hoặc bị cắt đầu ở tele. Tập vài lần và đánh dấu bố cục cuối.',
    'Mất nét ở đầu tele vì ống không parfocal; kiểm tra ống trước và lấy nét ở tiêu cự dài nhất.',
    'Lệch giọng: một cú crash zoom chen vào cảnh bi kịch dễ khiến khán giả bật cười ngoài ý muốn.',
  ],
  specs: [
    { label: 'Thời lượng', value: '4–12 khung hình, khoảng 0,2–0,5 giây ở 24 fps' },
    { label: 'Dải zoom', value: 'Tối thiểu 4×, thường từ trung cảnh vào cận cảnh hoặc đặc tả' },
    { label: 'Thiết bị', value: 'Ống zoom parfocal, cần zoom tay, chân máy chắc' },
    { label: 'Âm thanh đi kèm', value: 'Whoosh, tiếng va chạm, nốt nhạc hoặc tiếng còi nhấn' },
  ],
  variants: [
    {
      name: 'Crash zoom vào',
      text: 'Phổ biến nhất: lao từ cỡ rộng vào mắt, bàn tay hay vật thể. Dùng cho phát hiện, cú sốc, khoảnh khắc đối đầu.',
    },
    {
      name: 'Crash zoom ra',
      text: 'Bật ngược từ cận ra toàn cảnh, thường để lộ hoàn cảnh trớ trêu hoặc khoảng trống quanh nhân vật; hay dùng trong hài.',
    },
    {
      name: 'Zoom nhấn đòn',
      text: 'Kiểu phim võ thuật Shaw Brothers: zoom nhanh vào cú đòn, vũ khí hay gương mặt rồi cắt sang góc khác, khớp với nhịp ra đòn và nhịp dừng.',
    },
    {
      name: 'Snap zoom đồ hoạ',
      text: 'Kiểu Wes Anderson: zoom nhanh, gọn trên những khung đối xứng, mang tính đồ hoạ và hài khô hơn là kịch tính.',
    },
  ],
  examples: [
    {
      film: 'The 36th Chamber of Shaolin',
      year: 1978,
      director: 'Lau Kar-leung',
      scene:
        'Các phân cảnh San Te (Gordon Liu) vượt qua từng phòng luyện của chùa Thiếu Lâm rồi bước vào những trận đấu. Đúng lối quen thuộc của Lau Kar-leung, khi động tác tạm dừng, máy zoom nhanh vào một chi tiết như bàn tay hay ánh mắt, rồi cắt sang góc khác và zoom ra khi trận đấu tiếp tục.',
      why: 'Zoom khớp với nhịp đòn và nhịp dừng của võ thuật, biến chuyển động máy thành một phần vũ đạo. David Bordwell gọi zoom giật là thủ pháp có lẽ khét tiếng nhất của phim kiếm hiệp Hong Kong, và khen "zoom chính xác" là một phần trong cách Lau dàn dựng những trận đấu phức tạp chưa từng có.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Wendy tỉnh dậy, nhìn vào gương và thấy chữ "REDRUM" Danny viết trên cửa hiện thành "MURDER"; khoảnh khắc ấy được nhấn bằng một cú zoom giật. Gần cuối phim, khi cô chạy qua sảnh khách sạn Overlook và bắt gặp thi thể đầu bếp Hallorann, máy lại zoom giật vào cái xác.',
      why: 'Kubrick, vốn nổi tiếng với những cú máy trôi êm trên ray và Steadicam, dành những cú zoom thô, đột ngột cho các khoảnh khắc nhận ra kinh hoàng. Sự lạc giọng về hình ảnh truyền thẳng cú sốc của Wendy sang khán giả.',
    },
    {
      film: 'Kill Bill: Vol. 1',
      year: 2003,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Vernita Green mở cửa ngôi nhà ở Pasadena và nhận ra The Bride. Máy zoom giật vào mắt The Bride, rồi phim chớp sang hình ảnh hồi tưởng cùng tiếng nhạc rít lên như còi báo động.',
      why: 'Kịch bản của Tarantino ghi rõ đây là cú zoom "kiểu Shaw Brothers". Nó vừa là phản xạ nhận ra kẻ thù vừa là lời tri ân thể loại, đặt giọng điệu nửa nghiêm nửa đùa cho cả phim.',
    },
    {
      film: 'Hot Fuzz',
      year: 2007,
      director: 'Edgar Wright',
      craft: 'Quay phim: Jess Hall',
      scene:
        'Những việc vặt của cảnh sát Nicholas Angel, từ điền giấy tờ, khoá cửa tới nhận nhiệm sở mới ở làng Sandford, được dựng thành chuỗi cú zoom giật và cú cắt cực nhanh kèm tiếng "whoosh" như phim hành động Mỹ.',
      why: 'Wright khoác ngôn ngữ của phim hành động bom tấn lên những thao tác tẻ nhạt nhất. Độ vênh giữa hình thức hoành tráng và nội dung vụn vặt chính là cái hài.',
    },
  ],
  history:
    'Crash zoom chỉ có thể ra đời khi ống zoom đủ sáng và đủ nét để dùng trong phim truyện, tức từ khoảng cuối thập niên 1950, khi Angénieux giải quyết bài toán giữ nét trong lúc zoom. Trước đó, cách duy nhất để "lao" vào một gương mặt là cú cắt thẳng hoặc dolly nhanh, vốn chậm và tốn kém hơn nhiều.\n\nThập niên 1960 và 1970, zoom nhanh trở thành dấu hiệu của điện ảnh thể loại giá rẻ ở nhiều nơi: phim viễn tây Ý, phim kinh dị châu Âu, và đặc biệt là phim võ hiệp, kung fu của hãng Shaw Brothers ở Hong Kong. David Bordwell chỉ ra rằng zoom còn hiếm ở đầu làn sóng võ hiệp, nhưng đến thập niên 1970 các đạo diễn như Chang Cheh và Lau Kar-leung dùng nó như dấu câu, zoom vào một cú đòn hay một ánh mắt rồi cắt sang góc khác, khớp với nhịp ra đòn và dừng của võ thuật. Truyền hình Mỹ cùng thời cũng dùng zoom nhanh dày đặc.\n\nVì gắn với phim rẻ tiền, crash zoom bị Hollywood chính thống xa lánh suốt thập niên 1980. Nó trở lại như một trích dẫn: [[quentin-tarantino|Quentin Tarantino]] viết thẳng "zoom kiểu Shaw Brothers" vào kịch bản Kill Bill (2003), [[edgar-wright|Edgar Wright]] biến nó thành công cụ hài trong Hot Fuzz (2007), [[wes-anderson|Wes Anderson]] dùng snap zoom như một nét đồ hoạ. Các phim truyền hình giả tài liệu những năm 2000 cũng khai thác zoom vội để tạo cảm giác người quay đang chộp khoảnh khắc thật.',
  milestones: [
    { year: '1956', text: 'Angénieux giải bài toán giữ nét khi zoom, mở đường cho những cú zoom nhanh dùng được trong phim truyện.' },
    { year: '1970s', text: 'Phim kung fu của Shaw Brothers biến crash zoom thành dấu câu của các trận đấu.' },
    { year: '1978', text: 'The 36th Chamber of Shaolin của Lau Kar-leung dùng zoom chính xác như một phần vũ đạo.' },
    { year: '2003', text: 'Kill Bill: Vol. 1 hồi sinh crash zoom như một trích dẫn có chủ ý từ phim Hong Kong và viễn tây Ý.' },
    { year: '2007', text: 'Hot Fuzz biến crash zoom thành công cụ hài, nhại ngôn ngữ phim hành động Mỹ.' },
  ],
  artistry:
    'Crash zoom là kỹ thuật không bao giờ trung tính: nó luôn tự tuyên bố sự hiện diện của mình. Trong phim võ hiệp Hong Kong, sự thô ráp ấy là một phần thẩm mỹ, khớp với vũ đạo phong cách hoá và nhạc nền dồn dập. Nhưng chính vì gắn với phim giá rẻ thập niên 1970, nó mang theo một lớp nghĩa văn hoá: dùng crash zoom ngày nay hầu như luôn là một lựa chọn có ý thức, một cái nháy mắt với khán giả hiểu phim.\n\nNhững người dùng hay nhất hiểu rõ lớp nghĩa đó. Tarantino dùng nó như trích dẫn có tình yêu, Edgar Wright dùng nó để chọc vào sự phóng đại của phim hành động, Kubrick dành nó cho vài khoảnh khắc sốc trong The Shining để phá vỡ nhịp trôi êm của cả phim. Crash zoom thành sáo khi người làm phim dùng nó như hiệu ứng có sẵn để tạo "năng lượng" mà không có lý do, hoặc khi nó xuất hiện dày đặc đến mức khán giả không còn giật mình.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 3, cost: 1 },
  moods: ['energy', 'comedy', 'revelation', 'tension'],
  related: [
    { id: 'zoom', note: 'Bản chậm của cùng thao tác: dẫn dắt sự chú ý thay vì giật mình.' },
    { id: 'whip-pan', note: 'Người anh em của crash zoom: cùng là chuyển động cực nhanh tạo nhòe và năng lượng, nhưng lia theo phương ngang.' },
    { id: 'dolly-zoom', note: 'Cùng phục vụ cú sốc nhận thức nhưng tinh vi hơn, bẻ cong phối cảnh thay vì chỉ phóng to.' },
    { id: 'smash-cut', note: 'Cú cắt đột ngột cũng tạo giật mình; crash zoom làm điều đó trong cùng một cú máy.' },
    { id: 'handheld', note: 'Hay đi cặp trong phong cách giả tài liệu: máy rung và zoom vội để chộp chi tiết.' },
    { id: 'extreme-close-up', note: 'Điểm đến thường gặp của crash zoom: đôi mắt, bàn tay, vật thể then chốt.' },
  ],
  references: [
    { title: 'Another Shaw Production: Anamorphic Adventures in Hong Kong', author: 'David Bordwell', year: 2009, kind: 'article', note: 'Phân tích cách phim võ hiệp Shaw Brothers dùng zoom nhanh như dấu câu của trận đấu.' },
    { title: 'Edgar Wright: How to Do Visual Comedy', author: 'Every Frame a Painting', year: 2014, kind: 'video' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Whip zoom', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Whip_zoom' },
  ],
} satisfies Technique;
