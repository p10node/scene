import type { Technique } from '../../types';

export default {
  id: 'deep-focus',
  category: 'lens',
  name: 'Deep Focus',
  nameVi: 'Lấy nét sâu',
  aliases: ['Pan-focus', 'Deep-focus cinematography', 'Nét sâu', 'Trường ảnh sâu'],
  tagline: 'Bàn tay sát ống kính, người đứng giữa phòng và ô cửa sổ cuối nhà cùng nét một lúc, để mắt khán giả tự chọn chỗ nhìn.',
  definition:
    'Lấy nét sâu là lối quay giữ cho mọi lớp của khung hình, từ tiền cảnh cách máy chưa đầy một mét tới hậu cảnh ở xa, cùng sắc nét trong một cú bấm máy. Về quang học, đó là độ sâu trường ảnh rất lớn, nhờ kết hợp bốn yếu tố: khẩu độ khép nhỏ, tiêu cự ngắn, điểm lấy nét đặt xa vừa đủ, và định dạng phim hoặc cảm biến không quá lớn. Cái giá là cần rất nhiều ánh sáng.\n\nCần phân biệt lấy nét sâu với [[depth-staging|dàn cảnh chiều sâu]]. Dàn cảnh chiều sâu là việc của đạo diễn: xếp diễn viên và hành động thành nhiều lớp gần xa. Lấy nét sâu là việc của quay phim: làm cho các lớp ấy cùng nét. Hai thứ thường đi cùng nhau nhưng không bắt buộc. Đối lập trực tiếp của nó là [[shallow-focus|lấy nét nông]], nơi máy quay chọn thay cho khán giả.',
  purpose: [
    'Trao quyền chọn cho khán giả: khi mọi thứ đều nét, người xem tự quyết định nhìn ai, giống như đứng trong căn phòng thật.',
    'Cho thấy quan hệ trong một khung: người ra quyết định ở tiền cảnh và người chịu hậu quả ở hậu cảnh cùng hiện diện, không cần cắt qua lại.',
    'Giữ trọn thời gian và không gian: hành động diễn ra liền mạch ở nhiều lớp, cảnh phim có sức nặng của một sự việc thật đang xảy ra.',
    'Tạo sự mơ hồ có nghĩa: không có cú cắt hay điểm nét nào bảo khán giả điều gì là quan trọng, nên ý nghĩa của cảnh mở ra nhiều cách đọc.',
    'Gắn con người với môi trường: bối cảnh sắc nét trở thành một phần của tính cách và hoàn cảnh nhân vật.',
  ],
  whenToUse: [
    'Cảnh nhiều nhân vật có hành động song song ở các khoảng cách khác nhau trong cùng một không gian.',
    'Cú máy dài mà diễn viên di chuyển liên tục giữa tiền cảnh và hậu cảnh.',
    'Khi muốn một chi tiết ở xa âm thầm làm đổi nghĩa điều đang diễn ra ở gần.',
    'Phim hài hình thể và phim quan sát xã hội, nơi nhiều việc nhỏ xảy ra đồng thời trong một khung rộng.',
    'Không nên dùng khi cảnh chỉ có một điểm quan tâm và hậu cảnh lộn xộn: mọi thứ cùng nét sẽ cạnh tranh với gương mặt diễn viên.',
  ],
  howTo: [
    'Chọn ống rộng: 18–28mm trên full-frame, 14–21mm trên Super 35. Tiêu cự càng ngắn, độ sâu trường ảnh càng lớn ở cùng khẩu độ.',
    'Khép khẩu về f/8–f/16. Tránh khép quá f/16 trên Super 35 hoặc f/22 trên full-frame vì nhiễu xạ làm cả khung mềm đi.',
    'Lấy nét ở khoảng cách siêu tiêu cự thay vì ở diễn viên. Ví dụ ống 24mm full-frame, f/11: lấy nét ở khoảng 1,8 m thì mọi thứ từ 0,9 m tới vô cực đều nét chấp nhận được.',
    'Bù ánh sáng: mỗi lần khép một stop cần gấp đôi lượng sáng. Trong nhà, f/11 đòi hỏi đèn công suất lớn hoặc ISO cao; máy quay hiện đại ở ISO 1600–3200 giúp việc này khả thi.',
    'Thiết kế bối cảnh và ánh sáng cho mọi lớp: hậu cảnh nét thì phải đẹp, phải được chiếu sáng và có nghĩa. Tách các lớp bằng độ sáng, màu và khung cửa thay vì bằng độ nhoè.',
    'Dàn diễn viên theo trục sâu: một người cách máy 1 m, một người 3–4 m, một người 8–10 m, đặt lệch nhau để không che nhau. Hướng sự chú ý bằng chuyển động, ánh mắt và lời thoại.',
    'Khi quang học không đủ, dùng mẹo: kính cận nửa khung (split diopter), ống tilt đặt mặt phẳng nét nằm chéo, hoặc quay hai lớp riêng rồi ghép, cách Citizen Kane đã làm với một số cảnh.',
    'Ít tiền: máy cảm biến nhỏ và điện thoại có độ sâu trường ảnh lớn sẵn; chỉ cần đủ sáng và một bối cảnh có chiều sâu.',
  ],
  pitfalls: [
    'Khung hình rối: mọi thứ đều nét mà không có bố cục dẫn mắt, khán giả không biết nhìn đâu. Dùng ánh sáng, đường nét và chuyển động để tạo thứ bậc.',
    'Thiếu sáng dẫn tới đẩy ISO quá cao, nhiễu hạt phá mất chính độ nét đang theo đuổi.',
    'Khép khẩu quá mức gây nhiễu xạ, hình mềm đều, tưởng là mất nét.',
    'Hậu cảnh bị bỏ quên: tường trống, đồ đạc vô nghĩa hay thiết bị đoàn phim lọt vào đều hiện rõ mồn một.',
    'Tiền cảnh quá gần vẫn nhoè vì nằm trong khoảng cách nét gần nhất; đo lại và lùi vật ra hoặc khép thêm khẩu.',
  ],
  specs: [
    { label: 'Tiêu cự (full-frame)', value: '18–28mm' },
    { label: 'Khẩu độ', value: 'f/8–f/16' },
    { label: 'Ví dụ siêu tiêu cự', value: '24mm, f/11, lấy nét 1,8 m: nét từ 0,9 m tới vô cực (full-frame)' },
    { label: 'Ánh sáng', value: 'Nhiều hơn 4–6 stop so với quay ở f/2' },
    { label: 'Mẹo thay thế', value: 'Split diopter, ống tilt, ghép hình hai lớp nét' },
  ],
  variants: [
    {
      name: 'Nét sâu quang học',
      text: 'Đạt hoàn toàn trong máy bằng ống rộng, khẩu nhỏ và nhiều ánh sáng. Đây là cách của Gregg Toland trong phần lớn các cảnh nổi tiếng.',
    },
    {
      name: 'Nét sâu ghép hình',
      text: 'Hai lớp cảnh được quay riêng với hai điểm nét rồi ghép bằng phơi sáng hai lần, máy in quang học hoặc kỹ thuật số. Cho kết quả vượt quá giới hạn của ống kính.',
    },
    {
      name: 'Nét sâu giả bằng split diopter',
      text: 'Nửa thấu kính cận gắn trước ống cho hai mặt phẳng nét trong một khung, có đường ranh nhoè ở giữa. Phổ biến trên phim màu màn ảnh rộng thập niên 1970.',
    },
    {
      name: 'Nét sâu mặc định',
      text: 'Phim thời kỳ đầu quay ngoài nắng, video cảm biến nhỏ và điện thoại có nét sâu vì đặc điểm thiết bị chứ không vì chủ ý thẩm mỹ.',
    },
  ],
  examples: [
    {
      film: 'The Rules of the Game',
      year: 1939,
      director: 'Jean Renoir',
      craft: 'Quay phim: Jean Bachelet',
      scene:
        'Buổi tối ở lâu đài La Colinière: khách khứa chúc nhau ngủ ngon dọc hành lang, cửa phòng mở ra đóng vào, người đi từ sát máy tới tận cuối hành lang trong cùng một cảnh.',
      why: 'Renoir để nhiều câu chuyện nhỏ chạy cùng lúc ở các lớp khác nhau. Khán giả thấy cả một xã hội vận hành trong một khung, không ai là trung tâm duy nhất.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Trong nhà trọ ở Colorado, mẹ Kane ký giấy giao con cho ngân hàng ở tiền cảnh, người cha đứng giữa phòng phản đối yếu ớt, và qua ô cửa sổ phía xa, cậu bé Kane vẫn chơi ném tuyết.',
      why: 'Ba lớp cùng nét đặt số phận đứa trẻ và những người quyết định nó vào chung một hình ảnh. Cậu bé nhỏ xíu trong khung cửa không hề biết đời mình vừa bị ký đi.',
    },
    {
      film: 'The Best Years of Our Lives',
      year: 1946,
      director: 'William Wyler',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Trong quán bar của Butch, Homer chơi piano bằng đôi móc sắt ở tiền cảnh, Al đứng xem. Tít cuối quán, trong buồng điện thoại, Fred đang gọi cuộc gọi chia tay Peggy.',
      why: 'Sự kiện hệ trọng nhất của cảnh nằm ở góc xa và nhỏ nhất của khung. André Bazin coi đây là ví dụ mẫu mực về cách Wyler để khán giả tự chia sự chú ý giữa hai hành động.',
    },
    {
      film: 'Playtime',
      year: 1967,
      director: 'Jacques Tati',
      craft: 'Quay phim: Jean Badal và Andréas Winding',
      scene:
        'Ông Hulot đứng trên ban công nhìn xuống một tầng văn phòng chia thành các ô vuông giống hệt nhau. Trong mỗi ô, một nhân viên làm một việc riêng, tất cả đều nét.',
      why: 'Tati quay phim 70mm với khung rộng nét sâu và gần như không có cận cảnh. Các mẩu hài nằm rải khắp khung, mỗi lần xem khán giả lại tìm ra một chi tiết mới.',
    },
    {
      film: 'Songs from the Second Floor',
      year: 2000,
      director: 'Roy Andersson',
      scene:
        'Mỗi cảnh là một khung tĩnh duy nhất quay trong trường quay: một con phố kẹt cứng xe, một hành lang công sở, nhân vật chính ở gần máy và những người khác tiếp tục việc của họ tới tận cuối bối cảnh.',
      why: 'Nét sâu và máy bất động biến mỗi cảnh thành một bức tranh sống. Bi kịch của người ở tiền cảnh diễn ra giữa sự thờ ơ của hậu cảnh, tạo nên chất hài u ám đặc trưng của Andersson.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Alfonso Cuarón',
      scene:
        'Cleo vào cửa hàng nội thất chọn nôi cho con. Qua dãy cửa kính phía sau cô, cuộc biểu tình của sinh viên trên phố biến thành vụ thảm sát.',
      why: 'Cuarón quay khổ lớn nhưng giữ nét sâu để chuyện riêng của một người giúp việc và biến cố lịch sử của Mexico cùng tồn tại trong khung, không cái nào bị đẩy thành nền.',
    },
  ],
  history:
    'Phim thời kỳ đầu có nét sâu một cách tự nhiên: quay ngoài nắng với khẩu nhỏ, mọi thứ đều rõ. Từ thập niên 1920, Hollywood chuyển sang phim panchromatic, đèn sợi đốt dịu hơn và thẩm mỹ hình ảnh mềm, quay ở khẩu lớn; vùng nét mỏng cùng dựng phim phân cảnh trở thành chuẩn. Vẫn có ngoại lệ, như Erich von Stroheim với Greed (1924) hay Jean Renoir ở Pháp suốt thập niên 1930.\n\nCuối thập niên 1930, một loạt cải tiến kỹ thuật hội tụ: phim âm bản nhạy hơn hẳn, đèn hồ quang mạnh, lớp tráng phủ giúp ống kính truyền sáng tốt hơn. [[gregg-toland|Gregg Toland]] tận dụng tất cả, thử nghiệm trong The Long Voyage Home (1940) rồi đẩy tới cùng trong Citizen Kane (1941) của Orson Welles: ống khoảng 24mm khép tới f/8–f/16, có cảnh phải ghép hai lớp nét bằng phơi sáng hai lần. Ông tiếp tục với William Wyler trong The Little Foxes (1941) và The Best Years of Our Lives (1946).\n\nNhà phê bình André Bazin biến nét sâu thành một lý thuyết. Trong các tiểu luận về sau in trong What Is Cinema?, ông cho rằng nét sâu kết hợp cảnh dài tôn trọng sự liền mạch của thực tại và sự tự do của người xem, trái với lối dựng áp đặt ý nghĩa của trường phái [[soviet-montage|montage Xô viết]]. Từ thập niên 1950, phim màu kém nhạy và ống anamorphic khiến nét sâu khó đạt hơn. Máy quay kỹ thuật số nhạy sáng cao đã trả lại lựa chọn này, như Roma cho thấy.',
  milestones: [
    { year: '1924', text: 'Greed của Erich von Stroheim dùng nét sâu để cho thấy hành động ngoài cửa sổ song song với cảnh trong phòng.' },
    { year: '1939', text: 'The Rules of the Game: Jean Renoir kết hợp nét sâu, cảnh dài và máy di động trong các cảnh lâu đài.' },
    { year: '1941', text: 'Citizen Kane: Gregg Toland và Orson Welles đưa nét sâu thành phong cách chủ đạo của một phim Hollywood.' },
    { year: '1946', text: 'The Best Years of Our Lives: Toland và William Wyler dùng nét sâu cho chính kịch đời thường.' },
    { year: '1950s', text: 'André Bazin viết các tiểu luận coi nét sâu và cảnh dài là nền tảng của chủ nghĩa hiện thực điện ảnh.' },
    { year: '1967', text: 'Playtime của Jacques Tati dùng phim 70mm nét sâu cho hài kịch nhiều lớp.' },
    { year: '2018', text: 'Roma chứng minh nét sâu khả thi trên máy quay kỹ thuật số khổ lớn nhờ độ nhạy sáng cao.' },
  ],
  artistry:
    'Với Bazin, nét sâu không chỉ là một kỹ thuật mà là một thái độ đạo đức đối với thực tại và khán giả. Dựng phim phân cảnh nói với người xem: hãy nhìn cái này, rồi cái này. Nét sâu nói: mọi thứ ở đây, hãy tự nhìn. Khung hình nhiều lớp mơ hồ như đời sống, và người xem phải tự lựa chọn. Lập luận này đặt nền cho cả một dòng điện ảnh hiện thực, từ [[italian-neorealism|Tân hiện thực Ý]] tới [[slow-cinema|điện ảnh chậm]] ngày nay.\n\nCác nhà nghiên cứu về sau, tiêu biểu là David Bordwell, chỉ ra rằng tự do ấy có giới hạn. Trong Citizen Kane hay phim Wyler, mắt khán giả vẫn bị dẫn dắt chặt chẽ bằng ánh sáng, bố cục, chuyển động và lời thoại; nét sâu chỉ đổi công cụ dẫn dắt chứ không bỏ nó. Nét sâu cũng không tự động là hiện thực: hình ảnh của Welles kịch tính hơn nhiều so với mắt thường. Giá trị bền vững của nó nằm ở khả năng đặt nhiều thứ có nghĩa cạnh nhau trong cùng một khoảnh khắc và để chúng soi sáng lẫn nhau.',
  ratings: { difficulty: 4, impact: 3, ubiquity: 3, cost: 3 },
  moods: ['realism', 'objectivity', 'tension', 'awe', 'calm'],
  related: [
    { id: 'shallow-focus', note: 'Đối lập trực tiếp: chỉ một lớp mỏng được nét, máy quay chọn thay cho khán giả.' },
    { id: 'depth-staging', note: 'Dàn cảnh nhiều lớp theo chiều sâu là lý do để cần nét sâu; một bên là blocking, một bên là quang học.' },
    { id: 'wide-angle-lens', note: 'Tiêu cự ngắn là công cụ chính để có độ sâu trường ảnh lớn.' },
    { id: 'long-take', note: 'Cặp đôi mà Bazin đề cao: nét sâu cho phép cảnh dài chứa nhiều hành động mà không cần cắt.' },
    { id: 'split-diopter', note: 'Cách giả lập hai lớp nét khi ánh sáng hoặc định dạng không cho phép nét sâu thật.' },
    { id: 'rack-focus', note: 'Lựa chọn thay thế: thay vì giữ mọi lớp cùng nét, chuyển nét lần lượt giữa các lớp.' },
    { id: 'frame-within-frame', note: 'Cửa sổ, khung cửa ở hậu cảnh nét là cách quen thuộc để tách các lớp trong khung nét sâu.' },
  ],
  references: [
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Các tiểu luận "The Evolution of the Language of Cinema" và bài về William Wyler.' },
    { title: 'On the History of Film Style', author: 'David Bordwell', kind: 'book', note: 'Xem xét lại luận điểm của Bazin và lịch sử dàn cảnh chiều sâu.' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Có phần về Gregg Toland và Citizen Kane.' },
    { title: 'Deep focus', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Deep_focus' },
  ],
} satisfies Technique;
