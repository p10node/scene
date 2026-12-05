import type { Technique } from '../../types';

export default {
  id: 'backlight',
  category: 'lighting',
  name: 'Backlight',
  nameVi: 'Ánh sáng ngược',
  aliases: ['Back light', 'Rim light', 'Hair light', 'Kicker', 'Đèn ven', 'Đèn tóc', 'Contre-jour'],
  tagline: 'Một ngọn đèn đặt sau lưng nhân vật vẽ đường viền sáng quanh tóc và vai, tách họ khỏi nền.',
  definition:
    'Backlight là nguồn sáng đặt phía sau chủ thể, chiếu ngược về phía máy quay. Nó không làm sáng gương mặt mà chỉ chạm vào mép: tóc, vai, đường viền má, tạo một dải sáng mảnh bao quanh người. Dải sáng đó tách nhân vật khỏi nền và cho hình ảnh phẳng của màn ảnh thêm cảm giác chiều sâu. Trong sơ đồ [[three-point-lighting]], backlight là ngọn đèn thứ ba bên cạnh key và fill.\n\nTuỳ vị trí và phạm vi, người trong nghề gọi nó bằng các tên khác nhau: hair light chỉ rọi tóc, rim light viền trọn đường bao cơ thể, kicker đánh xiên từ sau lên một bên má. Backlight khác [[silhouette]] ở chỗ mặt trước vẫn được chiếu sáng, và khác đèn nền (background light), vốn rọi vào phông chứ không rọi vào người.',
  purpose: [
    'Tách chủ thể khỏi nền: tóc đen trên tường tối sẽ dính làm một nếu không có viền sáng. Trên phim đen trắng, nơi không có màu để phân lớp, đây là công cụ tạo chiều sâu chính.',
    'Tạo hào quang: vầng sáng quanh đầu khiến nhân vật trông rạng rỡ, lý tưởng hoá, có khi gần như thần thánh. Hollywood dùng nó để dựng hình tượng ngôi sao.',
    'Làm hiện những thứ trong suốt: khói thuốc, mưa, bụi, hơi thở, sương, tóc bay chỉ sáng lên khi được chiếu từ phía sau.',
    'Gợi sự siêu nhiên hoặc đe doạ: luồng sáng mạnh sau một dáng người vừa giấu mặt họ vừa báo có một nguồn năng lượng lớn sau lưng.',
    'Giữ liên tục ánh sáng ngoại cảnh: đặt mặt trời sau lưng diễn viên giúp gương mặt nằm trong bóng râm mềm, dễ khớp sáng giữa các cú máy quay cách nhau nhiều giờ.',
  ],
  whenToUse: [
    'Cảnh đêm hoặc nội cảnh tối, khi tóc và áo nhân vật sẫm màu gần bằng nền.',
    'Cảnh có mưa, khói, bụi, hơi nước mà bạn muốn khán giả nhìn thấy.',
    'Chân dung lãng mạn, cảnh hồi tưởng, khoảnh khắc nhân vật được nhìn bằng con mắt ngưỡng mộ.',
    'Ngoại cảnh ban ngày: xoay cảnh để mặt trời thành backlight, dùng tấm hắt sáng làm key.',
    'Không nên dùng theo quán tính trong phim tả thực: một vầng sáng trên tóc không có nguồn nào giải thích sẽ làm cảnh trông như phim trường truyền hình.',
  ],
  howTo: [
    'Đặt đèn sau chủ thể, đối diện máy qua trục nhân vật, nâng cao để chùm sáng chiếu xuống khoảng 45° so với phương ngang. Đèn cao giúp chân đèn nằm ngoài khung và ánh sáng không rọi thẳng vào ống kính.',
    'Chọn loại đèn dễ gom tia: Fresnel tungsten 300–650 W hoặc LED Fresnel cho cảnh cận, HMI 1,2–4 kW cho cảnh rộng và ngoại cảnh đêm. Ống LED treo sau lưng cho viền mềm và dài.',
    'Với kicker, dời đèn sang một bên phía sau, lệch khoảng 135–160° so với trục máy, ngang tầm đầu hoặc thấp hơn một chút, ở bên đối diện key. Ánh sáng chỉ nên liếm lên gò má và quai hàm, không tràn tới mũi.',
    'Đo sáng bằng incident meter đặt ở gáy nhân vật, hướng mặt đo về phía đèn. Mức khởi điểm: bằng key với tóc sáng màu, hơn key 0,5–1 stop với tóc đen; muốn kiểu cháy sáng cách điệu thì hơn 2 stop trở lên.',
    'Chặn flare: khép barn door, dựng flag phía trên trước ống kính hoặc dùng matte box có cờ che. Nhìn vào mặt kính trước của ống kính, nếu còn thấy bóng đèn phản chiếu trên đó thì vẫn còn flare.',
    'Kiểm tra nền: viền sáng chỉ hiện trên nền tối hơn nó. Nếu nền sáng, hạ nền bằng flag hoặc đổi góc máy.',
    'Thêm khói mỏng (hazer) nếu muốn thấy luồng sáng; lệch màu backlight so với key một chút, ví dụ thêm gel 1/4 CTB hoặc 1/4 CTO, để viền tách rõ hơn.',
    'Ít tiền: dùng mặt trời làm backlight và tấm xốp trắng hoặc reflector 5 trong 1 hắt sáng lên mặt; trong nhà, đặt nhân vật quay lưng về cửa sổ hoặc kẹp một đèn LED nhỏ lên giá sách phía sau.',
  ],
  pitfalls: [
    'Viền quá gắt: tóc và vai cháy trắng, mất hết chi tiết, nhất là với người hói hoặc tóc bạc. Giảm cường độ, thêm diffusion hoặc nâng đèn cao hơn.',
    'Flare ngoài ý muốn phủ sương lên cả khung và làm bệch vùng tối. Luôn che ống kính trước, rồi mới quyết định có giữ flare hay không.',
    'Lộ đèn hoặc chân đèn trong khung, hoặc bóng của chủ thể đổ dài về phía máy trên sàn. Treo đèn lên cao bằng boom hoặc kẹp trần.',
    'Kicker tràn sang mũi và má trước, tạo mảng sáng thứ hai cạnh tranh với key. Dùng flag cắt mép chùm sáng.',
    'Backlight vô cớ: nhân vật ngồi trong hầm tối mà tóc vẫn sáng rực. Nếu phim theo lối tả thực, tìm cho nó một nguồn hợp lý như cửa sổ, đèn đường, ngọn đèn bàn phía sau.',
  ],
  specs: [
    { label: 'Vị trí', value: 'Sau chủ thể, đối diện máy, chiếu xuống khoảng 45°' },
    { label: 'Cường độ so với key', value: 'Bằng key đến +1 stop; kiểu cách điệu +2 stop trở lên' },
    { label: 'Loại đèn', value: 'Fresnel 300–650 W, HMI 1,2–4 kW, ống LED' },
    { label: 'Kicker', value: 'Lệch 135–160° so với trục máy, ngang tầm đầu' },
    { label: 'Dụng cụ', value: 'Barn door, flag, matte box, hazer, boom treo đèn' },
  ],
  variants: [
    {
      name: 'Hair light',
      text: 'Chùm hẹp rọi từ trên sau xuống đỉnh đầu, chỉ làm sáng tóc. Chuẩn mực của chân dung ngôi sao Hollywood và phỏng vấn truyền hình.',
    },
    {
      name: 'Rim light',
      text: 'Viền sáng chạy trọn đường bao đầu, vai, cánh tay. Thường cần nguồn mạnh đặt gần như thẳng sau lưng, bị thân người che khỏi ống kính.',
    },
    {
      name: 'Kicker',
      text: 'Đánh xiên từ sau một bên, thấp hơn hair light, tạo vệt sáng trên gò má và quai hàm. Hay dùng cho cảnh hành động, cảnh đêm, gương mặt góc cạnh.',
    },
    {
      name: 'Mặt trời làm backlight',
      text: 'Xoay cảnh để diễn viên quay lưng về phía nắng, mặt nằm trong bóng râm và được bù bằng tấm hắt sáng. Lối quay ngoại cảnh có từ thời phim câm.',
    },
    {
      name: 'Backlight qua khói',
      text: 'Nguồn mạnh rọi xuyên khói hoặc sương về phía máy, biến không khí thành khối sáng. Gắn với Spielberg, Ridley Scott và phim quảng cáo thập niên 1980.',
    },
  ],
  examples: [
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Quay phim: Arthur Edeson',
      scene:
        'Các cận cảnh của Ilsa trong quán Rick: gương mặt Ingrid Bergman được chiếu mềm từ phía trước, mắt long lanh, trong khi một ngọn đèn phía sau viền sáng mái tóc và bờ vai.',
      why: 'Đây là lối chiếu sáng ngôi sao của hãng phim cổ điển ở dạng hoàn chỉnh: backlight tách cô khỏi nền quán tối và phủ lên nhân vật một vầng lý tưởng hoá, đúng như cách Rick nhớ về cô.',
    },
    {
      film: 'Rashomon',
      year: 1950,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Kazuo Miyagawa',
      scene:
        'Người tiều phu đi sâu vào rừng. Máy quay ngước lên, chĩa thẳng vào mặt trời đang nhấp nháy sau tán lá, điều mà giới quay phim thời đó vẫn tránh.',
      why: 'Mặt trời thành một backlight khổng lồ, lá cây thành mạng sáng tối chập chờn phủ lên nhân vật, báo trước một câu chuyện không ai thấy rõ sự thật. Miyagawa dùng gương hắt nắng để bù sáng cho gương mặt.',
    },
    {
      film: 'Close Encounters of the Third Kind',
      year: 1977,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Vilmos Zsigmond',
      scene:
        'Cậu bé Barry mở cửa nhà giữa đêm. Luồng sáng cam rực từ bên ngoài tràn qua khung cửa, nuốt gần hết dáng đứa trẻ đang đứng nhìn ra.',
      why: 'Backlight cực mạnh thay cho việc cho thấy đĩa bay: khán giả chỉ biết ngoài kia có thứ gì đó rất lớn. Vừa kỳ diệu vừa đáng sợ, kiểu ánh sáng này thành chữ ký của Spielberg.',
    },
    {
      film: 'Blade Runner',
      year: 1982,
      director: 'Ridley Scott',
      craft: 'Quay phim: Jordan Cronenweth',
      scene:
        'Rachael ngồi làm bài kiểm tra Voight-Kampff trong văn phòng Tyrell. Khói thuốc của cô cuộn lên, sáng rực trong luồng sáng chiếu từ phía sau.',
      why: 'Backlight xuyên khói cho không gian một độ dày nhìn thấy được và giữ gương mặt nửa kín nửa hở, hợp với câu hỏi của cả phim: người trước mặt có phải là người thật.',
    },
    {
      film: 'Casino',
      year: 1995,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Ace Rothstein đi giữa các bàn bạc ở sòng Tangiers. Một chùm sáng gắt từ trên sau rọi xuống làm tóc và vai áo vest cháy trắng, ánh sáng dội từ mặt bàn lên bù cho gương mặt.',
      why: 'Richardson đẩy backlight vượt xa mức đúng sáng và biến nó thành chữ ký riêng. Quầng sáng cháy khiến các nhân vật trông hào nhoáng quá mức, như chính Las Vegas trong phim.',
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      director: 'Terrence Malick',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Người mẹ đùa với các con trên bãi cỏ và trong nhà lúc chiều muộn. Máy quay góc rộng gần như luôn hướng về phía mặt trời, nắng viền quanh tóc và váy áo của họ.',
      why: 'Quay ngược nắng giữ cho ánh sáng nhất quán suốt những cảnh ứng tác và phủ lên ký ức tuổi thơ một vầng sáng như ân sủng, chủ đề của bộ phim.',
    },
  ],
  history:
    'Những năm đầu, phim được quay dưới nắng trực diện hoặc ánh sáng tán đều qua mái kính, hình ảnh phẳng và người dính vào phông. Billy Bitzer, quay phim của D. W. Griffith, thường được ghi nhận là người phổ biến lối quay ngược nắng trong thập niên 1910: để mặt trời sau lưng diễn viên cho tóc sáng lên, rồi dùng tấm phản quang hắt sáng trở lại gương mặt.\n\nKhi các hãng phim chuyển vào trường quay kín với đèn hồ quang và đèn sợi đốt, backlight được chuẩn hoá thành ngọn đèn thứ ba của three-point lighting trong thập niên 1920. Với phim đen trắng, nó giải quyết một vấn đề thực tế: tách tóc sẫm khỏi nền sẫm. Hệ thống ngôi sao của [[classical-hollywood|Hollywood cổ điển]] biến nó thành dấu hiệu của vẻ đẹp, mỗi nữ minh tinh có một vầng sáng trên tóc bất kể cảnh diễn ra ở đâu.\n\nTừ thập niên 1960, các quay phim theo lối tả thực như [[nestor-almendros|Néstor Almendros]] bác bỏ thứ đèn tóc không có nguồn gốc ấy và chỉ giữ backlight khi trong cảnh có cửa sổ hay ngọn đèn giải thích cho nó. Cùng lúc, một hướng khác đẩy backlight thành hiệu ứng: Spielberg và Ridley Scott rọi đèn mạnh xuyên khói thẳng về phía máy, còn [[robert-richardson|Robert Richardson]] cho nó cháy sáng có chủ ý. Ngày nay, với cảm biến nhạy sáng, mặt trời đặt sau lưng diễn viên là nền tảng của lối quay ánh sáng tự nhiên mà [[emmanuel-lubezki|Emmanuel Lubezki]] theo đuổi.',
  milestones: [
    { year: '1910s', text: 'Billy Bitzer và D. W. Griffith phổ biến lối quay ngược nắng kèm tấm phản quang hắt sáng lên mặt diễn viên.' },
    { year: '1920s', text: 'Các hãng phim Hollywood chuẩn hoá three-point lighting, backlight thành ngọn đèn quen thuộc trong trường quay.' },
    { year: '1950', text: 'Rashomon chĩa máy thẳng vào mặt trời qua tán lá, phá một điều kiêng kỵ của nghề quay phim.' },
    { year: '1977', text: 'Close Encounters of the Third Kind dùng luồng sáng ngược cực mạnh thay cho hình ảnh đĩa bay.' },
    { year: '1982', text: 'Blade Runner kết hợp backlight với khói và mưa, định hình diện mạo phim khoa học viễn tưởng và quảng cáo suốt thập niên.' },
    { year: '2011', text: 'The Tree of Life cho thấy lối quay ánh sáng tự nhiên luôn hướng máy về phía mặt trời.' },
  ],
  artistry:
    'Backlight là ngọn đèn ít thật nhất trong bộ ba cổ điển: ngoài đời hiếm khi có nguồn sáng nào tình cờ nằm đúng sau gáy ta. Chính vì thế nó là dấu vân tay của sự dàn dựng. Ở Hollywood cổ điển, vầng sáng trên tóc nói với khán giả rằng đây là ngôi sao, hãy ngắm nhìn. John Alton, trong Painting with Light, coi backlight và kicker là những ngọn đèn cơ bản để tạo chiều sâu cho hình ảnh đen trắng.\n\nPhê bình hiện đại nhìn nó hai chiều. Dùng theo công thức, backlight làm mọi cảnh giống nhau và phản bội logic ánh sáng của không gian, điều mà thế hệ quay phim tả thực đã bác bỏ. Dùng có chủ đích, nó là một trong những công cụ biểu cảm mạnh nhất: luồng sáng sau cánh cửa của Spielberg, khói sáng của Cronenweth, quầng cháy của Richardson đều biến ánh sáng thành một nhân vật. Phép thử đơn giản là hỏi nguồn sáng ấy là gì trong thế giới của phim, hoặc nó đang nói điều gì thay cho lời thoại.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['elegance', 'romance', 'awe', 'mystery', 'dreamlike'],
  related: [
    { id: 'three-point-lighting', note: 'Backlight là ngọn đèn thứ ba của sơ đồ này, sau key và fill.' },
    { id: 'silhouette', note: 'Bỏ key và fill, chỉ giữ ánh sáng phía sau thì backlight thành silhouette.' },
    { id: 'lens-flare', note: 'Hệ quả trực tiếp khi backlight lọt vào ống kính; có thể là lỗi hoặc là chủ ý.' },
    { id: 'magic-hour', note: 'Mặt trời thấp cuối ngày là backlight tự nhiên mềm và ấm nhất.' },
    { id: 'natural-light', note: 'Lối quay ánh sáng tự nhiên thường đặt mặt trời sau lưng diễn viên để dễ kiểm soát gương mặt.' },
    { id: 'motivated-lighting', note: 'Cách chữa bệnh backlight vô cớ: tìm cho viền sáng một nguồn hợp lý trong cảnh.' },
    { id: 'low-key-lighting', note: 'Cảnh tối cần backlight hoặc kicker để nhân vật không tan vào nền đen.' },
  ],
  references: [
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'A Man with a Camera', author: 'Néstor Almendros', year: 1984, kind: 'book', note: 'Hồi ký nghề, trình bày quan điểm chỉ dùng ánh sáng có nguồn hợp lý.' },
    { title: 'Backlighting (lighting design)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Backlighting_(lighting_design)' },
  ],
} satisfies Technique;
