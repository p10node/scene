import type { Technique } from '../../types';

export default {
  id: 'long-take',
  category: 'movement',
  name: 'Long Take',
  nameVi: 'Cú máy dài',
  aliases: ['Oner', 'Plan-séquence', 'Sequence shot', 'One-shot', 'Single take', 'Cảnh quay liền'],
  tagline: 'Máy không tắt, không cắt: cả một cảnh, đôi khi cả một bộ phim, diễn ra trọn vẹn trong một hơi thở duy nhất.',
  definition:
    'Long take là cú máy kéo dài bất thường so với nhịp dựng chung, thường từ một phút trở lên, trong đó một cảnh hoặc một chuỗi hành động diễn ra liên tục mà không có cú cắt. Máy có thể đứng yên như trong phim của Tsai Ming-liang hay Chantal Akerman, hoặc di chuyển phức tạp qua nhiều không gian bằng dolly, cần cẩu, Steadicam; khi đó người Pháp gọi là plan-séquence, một cú máy thay cho cả một trường đoạn.\n\nCần phân biệt long take (độ dài theo thời gian) với long shot (cỡ cảnh xa), hai khái niệm hay bị lẫn trong tiếng Việt. Long take cũng khác "phim một cú máy" kiểu Rope, Birdman hay 1917, nơi nhiều cú máy được nối bằng những cú cắt giấu kín ([[invisible-cut]]) để trông như liền mạch. Đối cực của long take là [[montage]] và dựng nhanh, nơi ý nghĩa sinh ra từ va chạm giữa các khung hình chứ không từ thời gian bên trong một khung.',
  purpose: [
    'Tôn trọng thời gian thực: khán giả trải qua từng giây cùng nhân vật, không được cú cắt giải thoát, nên căng thẳng hay mỏi mệt đều tích tụ thật.',
    'Giữ nguyên không gian: vị trí, khoảng cách, đường đi được bảo toàn, khán giả hiểu địa lý của cảnh bằng cảm nhận chứ không phải lắp ghép.',
    'Trao quyền lựa chọn cho khán giả: không có cận cảnh chỉ định, người xem tự quyết định nhìn vào đâu trong khung, điều André Bazin đề cao.',
    'Nhấn chìm vào hành động: cú máy dài di động qua trận chiến hay cuộc phục kích khiến khán giả không có lối thoát, giống như nhân vật.',
    'Phô bày màn trình diễn: diễn viên và ê-kíp thực hiện liền mạch, cảm giác "thật" và kỳ công được khán giả cảm nhận rõ.',
  ],
  whenToUse: [
    'Cảnh căng thẳng tăng dần mà một cú cắt sẽ xả áp lực quá sớm: phục kích, đàm phán, chờ đợi.',
    'Nhân vật di chuyển qua nhiều không gian và chính hành trình ấy có ý nghĩa: vào hộp đêm, băng qua chiến trường.',
    'Phim chiêm nghiệm, slow cinema muốn khán giả sống cùng thời gian của nhân vật.',
    'Cảnh mở đầu cần giới thiệu cả bối cảnh lẫn nhiều nhân vật trong một chuyển động.',
    'Không nên dùng chỉ để khoe kỹ thuật: nếu cảnh cần nhịp nhanh hay cần nhấn cận cảnh phản ứng, cú cắt làm tốt hơn.',
  ],
  howTo: [
    'Viết và vẽ blocking chi tiết: sơ đồ đường đi của máy và diễn viên, các điểm dừng tạo bố cục như những "cú máy" bên trong cú máy, các mốc thời gian theo lời thoại hoặc nhạc.',
    'Chọn phương tiện chuyển động: chân máy cho long take tĩnh; dolly và cẩu cho chuyển động chính xác; Steadicam hoặc gimbal cho đường đi qua cửa, cầu thang; có thể chuyền máy giữa các thiết bị ngay trong cú máy.',
    'Dựng ánh sáng cho mọi hướng: giấu đèn trong bối cảnh, dùng đèn practical và đèn treo trần, vì máy có thể quay về bất cứ phía nào.',
    'Tổng duyệt nhiều lần với toàn bộ ê-kíp: diễn viên, focus puller, người dịch đạo cụ, quần chúng. Ghi chú thời điểm từng người vào vị trí.',
    'Tính giới hạn ghi hình: cuộn phim 35mm 1000 feet chạy khoảng 11 phút ở 24 fps; máy số giới hạn bởi thẻ nhớ và pin. Chuẩn bị cho nhiều lần quay trọn vẹn.',
    'Nếu không thể quay liền, lên kế hoạch cú cắt giấu: lia qua vật tối, lưng người, cột nhà, hoặc dùng chuyển động nhanh để nối hai cú máy ở hậu kỳ.',
    'Âm thanh: micro boom khó theo trong không gian lớn, nên dùng micro cài áo không dây cho diễn viên và ghi âm đa kênh.',
    'Phương án ít tiền: long take tĩnh trên chân máy với diễn xuất mạnh và blocking tốt; đổi cỡ cảnh bằng cách cho diễn viên tiến lại gần hay lùi xa máy.',
  ],
  pitfalls: [
    'Long take khoe kỹ thuật: cú máy dài nhưng không có lý do kể chuyện, khán giả chú ý vào kỳ công thay vì nhân vật.',
    'Nhịp chùng: trong cảnh dài, mọi khoảng trống của diễn viên bị phơi ra. Tập kỹ và tạo điểm nhấn nội tại bằng blocking.',
    'Một lỗi nhỏ làm hỏng cả lần quay: dự trù đủ số lần quay và chuẩn bị sẵn điểm giấu cắt dự phòng.',
    'Bố cục lỏng ở đoạn chuyển tiếp: máy đi giữa các điểm dừng mà không giữ được khung có nghĩa; mỗi giây trong cú máy đều phải được thiết kế.',
  ],
  specs: [
    { label: 'Thời lượng', value: 'Thường từ 1 phút; các long take nổi tiếng 3–10 phút; cả phim trên 90 phút' },
    { label: 'Giới hạn cuộn phim 35mm', value: 'Khoảng 11 phút với cuộn 1000 feet ở 24 fps' },
    { label: 'Thiết bị', value: 'Chân máy, dolly, cẩu, Steadicam hoặc gimbal tuỳ đường đi' },
    { label: 'Ánh sáng', value: 'Đèn giấu trong bối cảnh, practical, đèn treo trần' },
    { label: 'Tập dượt', value: 'Từ vài giờ tới nhiều ngày cho cú máy phức tạp' },
  ],
  variants: [
    {
      name: 'Long take tĩnh',
      text: 'Máy đứng yên hoặc gần như yên, cảnh diễn ra trong một khung cố định. Đặc trưng của slow cinema: Chantal Akerman, Tsai Ming-liang, Béla Tarr ở nhiều cảnh.',
    },
    {
      name: 'Plan-séquence di động',
      text: 'Máy di chuyển qua nhiều không gian, đổi cỡ cảnh và điểm nhìn liên tục, thay cho cả một trường đoạn dựng. Ví dụ: mở đầu Touch of Evil, Copacabana trong Goodfellas.',
    },
    {
      name: 'Phim một cú máy thật',
      text: 'Toàn bộ phim quay liền không cắt, chỉ khả thi với máy kỹ thuật số: Russian Ark (2002), Victoria (2015).',
    },
    {
      name: 'Phim một cú máy giả',
      text: 'Nhiều cú máy dài nối bằng cú cắt giấu để trông như một: Rope (1948), Birdman (2014), 1917 (2019).',
    },
    {
      name: 'Long take hành động',
      text: 'Cú máy dài trong cảnh chiến đấu hay đột kích, khán giả không có lối thoát: Children of Men (2006), trận đánh trong hành lang của Oldboy (2003).',
    },
  ],
  examples: [
    {
      film: 'Rope',
      year: 1948,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Joseph Valentine, William V. Skall',
      scene:
        'Hai thanh niên giết một người bạn rồi tổ chức tiệc ngay bên chiếc rương giấu xác. Cả phim gồm khoảng mười cú máy dài tới gần mười phút; một số nối bằng cách cho máy lướt vào lưng áo vest tối màu, số khác bằng cú cắt thường.',
      why: 'Hitchcock muốn giữ cảm giác sân khấu: thời gian thực, không gian kín, khán giả không thoát khỏi căn phòng. Thí nghiệm cho thấy cả sức mạnh lẫn giới hạn của long take khi thiếu cú cắt để nhấn nhịp.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      director: 'Orson Welles',
      craft: 'Quay phim: Russell Metty',
      scene:
        'Mở đầu: một quả bom hẹn giờ được đặt vào cốp xe. Máy trên cần cẩu bay lên, hạ xuống, theo chiếc xe qua thị trấn biên giới Mỹ–Mexico trong khi vợ chồng Vargas đi bộ gần đó, cho tới khi quả bom phát nổ ở cú cắt đầu tiên.',
      why: 'Khán giả biết có bom còn nhân vật thì không: suốt hơn ba phút không cắt, mỗi giây là một lần chờ nổ. Long take ở đây là cỗ máy hồi hộp đúng nghĩa quả bom dưới gầm bàn mà Hitchcock từng mô tả.',
    },
    {
      film: 'Sátántangó',
      year: 1994,
      director: 'Béla Tarr',
      craft: 'Quay phim: Gábor Medvigy',
      scene:
        'Cảnh mở đầu: một đàn bò lững thững ra khỏi chuồng, đi qua sân trại tập thể lầy lội trong khoảng tám phút. Máy chậm rãi trượt ngang theo đàn bò, không có nhân vật hay lời thoại.',
      why: 'Trước khi câu chuyện bắt đầu, khán giả đã bị buộc chấp nhận nhịp thời gian của một làng quê tàn tạ. Bộ phim dài hơn bảy tiếng gần như dựng toàn bộ từ những cú máy dài như thế, và cảnh mở đầu là lời giao ước về cách xem.',
    },
    {
      film: 'Children of Men',
      year: 2006,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Theo, Julian, Kee và những người đồng hành trên một chiếc xe bị phục kích trên đường quê. Máy xoay quanh bên trong xe, ghi trọn đám đông tấn công, cái chết của Julian và cuộc tháo chạy trong một cú máy khoảng bốn phút.',
      why: 'Một rig máy đặc biệt gắn trong chiếc xe được cải tạo cho phép máy di chuyển tự do giữa các ghế. Không có cú cắt nào cho khán giả lùi lại an toàn, nên cái chết đột ngột của Julian ập tới như với chính những người trong xe.',
    },
    {
      film: 'Victoria',
      year: 2015,
      director: 'Sebastian Schipper',
      craft: 'Quay phim: Sturla Brandth Grøvlen',
      scene:
        'Một cô gái Tây Ban Nha rời hộp đêm ở Berlin lúc gần sáng, làm quen nhóm thanh niên địa phương và bị cuốn vào một vụ cướp ngân hàng. Toàn bộ 138 phút được quay liền trong một lần, qua hơn 20 địa điểm.',
      why: 'Không có cắt, mọi sai sót đều thành một phần câu chuyện. Cảm giác đêm dài không lối thoát của nhân vật trùng khít với thời gian thực mà khán giả trải qua.',
    },
  ],
  history:
    'Những phim đầu tiên của anh em Lumière chỉ là một cú máy liền dài chừng 50 giây, nên thuở ban đầu mọi cú máy đều là cú máy dài theo nghĩa đen. Khi dựng phim phát triển, với [[soviet-montage|trường phái montage Xô viết]] và hệ thống dựng liên tục của Hollywood, độ dài trung bình một cú máy rút ngắn và long take trở thành một lựa chọn có chủ ý. F. W. Murnau, Kenji Mizoguchi và Max Ophüls phát triển những cú máy dài, di động để giữ nhịp cảnh và không khí.\n\nSau Thế chiến II, long take có nền tảng lý thuyết. André Bazin ca ngợi cú máy dài và [[deep-focus]] của Welles, Wyler và phim [[italian-neorealism|tân hiện thực Ý]] vì chúng tôn trọng sự liên tục của hiện thực và để khán giả tự chọn điểm nhìn. Hitchcock thử làm cả phim như một cú máy với Rope (1948); [[orson-welles|Orson Welles]] mở Touch of Evil (1958) bằng một cú cẩu hơn ba phút. Thập niên 1960–1970, Miklós Jancsó ở Hungary và Theo Angelopoulos ở Hy Lạp dựng cả phim trên các cú máy dài dàn dựng như vũ đạo, còn [[andrei-tarkovsky|Tarkovsky]] dùng chúng để "điêu khắc thời gian".\n\nGiới hạn của cuộn phim và độ nặng của máy kìm hãm long take suốt thế kỷ 20. Steadicam (1975) mở ra các cú máy di động phức tạp như Copacabana trong Goodfellas (1990). Máy kỹ thuật số xoá giới hạn cuộn phim: Russian Ark (2002) là một cú máy duy nhất dài 96 phút, Victoria (2015) quay liền 138 phút. Song song, [[slow-cinema]] của Béla Tarr, Tsai Ming-liang biến long take thành nền tảng thẩm mỹ, còn Hollywood biến cú máy dài di động thành màn trình diễn, từ Children of Men (2006) tới Birdman (2014) và 1917 (2019).',
  milestones: [
    { year: '1895', text: 'Các phim của anh em Lumière là những cú máy liền dài chừng 50 giây, trước khi dựng phim ra đời.' },
    { year: '1948', text: 'Rope của Hitchcock thử nghiệm làm cả phim như một cú máy liên tục.' },
    { year: '1958', text: 'Touch of Evil mở đầu bằng cú cẩu hơn ba phút, mẫu mực của plan-séquence.' },
    { year: '1994', text: 'Sátántangó của Béla Tarr dài hơn bảy tiếng, dựng gần như toàn bộ từ những cú máy dài.' },
    { year: '2002', text: 'Russian Ark thường được coi là phim truyện dài đầu tiên quay trọn trong một cú máy duy nhất.' },
    { year: '2006', text: 'Children of Men đưa long take vào cảnh hành động với cảnh phục kích trong xe và trận chiến ở Bexhill.' },
    { year: '2015', text: 'Victoria quay liền 138 phút qua các đường phố Berlin trong một lần duy nhất.' },
  ],
  artistry:
    'Long take là nơi điện ảnh tranh luận về chính bản chất của nó. Với André Bazin, cú máy dài trung thành với hiện thực hơn dựng phim, vì nó không chặt thời gian và không gian thành mảnh để áp đặt nghĩa; với Eisenstein, ngược lại, nghĩa sinh ra từ va chạm giữa các cú cắt. Các đạo diễn chiêm nghiệm như Tarkovsky, Angelopoulos, Béla Tarr dùng long take để khán giả cảm nhận sức nặng của thời gian, đôi khi tới mức khó chịu, và chính sự khó chịu ấy là trải nghiệm.\n\nMặt trái là long take dễ biến thành màn biểu diễn kỹ thuật. Hitchcock về sau thừa nhận với Truffaut rằng Rope chỉ là một trò thử nghiệm mạo hiểm, và nhiều nhà phê bình cho rằng các phim "một cú máy" như 1917 khiến khán giả chú ý vào kỳ công hơn là nhân vật. Long take hay nhất không làm người xem tự hỏi "làm sao họ quay được", mà khiến họ quên rằng mình đang không được cắt đi đâu, cho tới khi cảnh kết thúc và họ nhận ra mình đã nín thở suốt từ đầu.',
  ratings: { difficulty: 5, impact: 5, ubiquity: 3, cost: 4 },
  moods: ['tension', 'realism', 'calm', 'objectivity'],
  related: [
    { id: 'montage', note: 'Đối cực lý thuyết: nghĩa sinh ra từ cú cắt thay vì từ thời gian liền trong một khung.' },
    { id: 'invisible-cut', note: 'Cách nối nhiều cú máy để giả một long take, như Rope hay Birdman.' },
    { id: 'steadicam', note: 'Công cụ chính cho các long take di động xuyên qua nhiều không gian.' },
    { id: 'deep-focus', note: 'Bạn đồng hành của long take trong lý thuyết Bazin: cả chiều sâu lẫn thời gian đều không bị cắt.' },
    { id: 'tracking-shot', note: 'Long take di động thường là một chuỗi tracking nối liền.' },
    { id: 'master-shot', note: 'Master shot cũng ghi trọn cảnh nhưng thường bị cắt xen cận cảnh khi dựng; long take giữ nguyên.' },
  ],
  references: [
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Các tiểu luận bảo vệ cú máy dài và chiều sâu trường ảnh.' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock kể về thử nghiệm Rope.' },
    { title: 'Sculpting in Time', author: 'Andrei Tarkovsky', year: 1986, kind: 'book' },
    { title: 'Long take', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Long_take' },
  ],
} satisfies Technique;
