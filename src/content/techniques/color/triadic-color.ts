import type { Technique } from '../../types';

export default {
  id: 'triadic-color',
  category: 'color',
  name: 'Triadic Colors',
  nameVi: 'Phối màu bộ ba',
  aliases: ['Triadic color scheme', 'Tam giác màu', 'Bộ ba màu cơ bản'],
  tagline: 'Đỏ, vàng, lam cùng hiện diện như trong tranh Mondrian: ba màu cách đều trên vòng màu, rực rỡ mà vẫn giữ thế cân bằng.',
  definition:
    'Phối màu bộ ba dùng ba màu cách đều nhau khoảng 120 độ trên vòng màu, tạo thành một tam giác đều. Bộ ba quen thuộc nhất là đỏ–vàng–lam, ba màu gốc của vòng màu hoạ sĩ; bộ ba thứ cấp là cam–lục–tím. Trên vòng màu ánh sáng RGB, bộ ba tương ứng là đỏ–lục–lam hoặc cyan–magenta–vàng. Vì không có cặp nào đối nhau trực tiếp, bộ ba rực rỡ mà không va chạm gay gắt như [[complementary-color|phối bổ túc]].\n\nTrong phim, bộ ba hiếm khi xuất hiện ở cường độ ngang nhau. Thường một màu chủ đạo, hai màu còn lại làm điểm nhấn, hoặc cả ba được giảm bão hoà. Khi để cả ba ở mức bão hoà cao, hình ảnh lập tức gợi truyện tranh, đồ chơi, pop art và nhạc kịch, khác hẳn sự hài hoà dịu của [[analogous-color|phối màu tương đồng]].',
  purpose: [
    'Tạo năng lượng và sự vui tươi: ba màu gốc bão hoà gợi tuổi thơ, đồ chơi, truyện tranh, lễ hội, khán giả bước vào một thế giới không hoàn toàn hiện thực.',
    'Cân bằng sự rực rỡ: ba màu cách đều kéo mắt đi khắp khung mà không màu nào lấn át, giữ hình ảnh sống động nhưng không chói như cặp bổ túc.',
    'Phân biệt ba phe hay ba nhân vật: gán mỗi màu cho một lực lượng giúp khán giả theo dõi những cảnh đông người, nhất là cảnh chiến trận.',
    'Tuyên bố phong cách: bộ ba màu gốc là dấu hiệu của sự dàn dựng có chủ ý, cho thấy người làm phim không giả vờ phản ánh hiện thực.',
  ],
  whenToUse: [
    'Phim chuyển thể truyện tranh, phim thiếu nhi, nhạc kịch, phim hài mang tính trình diễn.',
    'Cảnh có ba lực lượng hay ba nhân vật cần phân biệt ngay bằng mắt.',
    'Phim mang tinh thần pop art, tự ý thức về tính giả tạo của điện ảnh.',
    'Khi muốn một thế giới rực rỡ nhưng có trật tự, khác với sự hỗn loạn của nhiều màu ngẫu nhiên.',
    'Không nên dùng cho chính kịch hiện thực hay cảnh cần sự tinh tế, trừ khi giảm bão hoà rất mạnh.',
  ],
  howTo: [
    'Chọn bộ ba và vai trò của từng màu trong color script: màu nào chiếm phần lớn khung, màu nào làm nhấn, mỗi màu gắn với nhân vật hay lực lượng nào.',
    'Thiết kế mỹ thuật và phục trang thực hiện bộ ba trên đồ vật thật: trang phục, xe cộ, cờ hiệu, tường. Bộ ba sống nhờ những mảng màu đặc, phẳng, dễ nhận diện.',
    'Giữ nền trung tính hoặc thuộc một trong ba màu để bộ ba không bị loãng bởi màu thứ tư; trắng, đen và xám là những màu nền an toàn.',
    'Ánh sáng giữ màu trung thực: chiếu sáng gần trắng, tránh ánh sáng màu đậm làm lệch bộ ba; đo phơi sáng để màu đỏ và lam không bị cháy kênh.',
    'Ở phòng màu, dùng hue vs hue để đưa ba màu về đúng vị trí cách đều nhau, hue vs sat để giảm các màu ngoài bộ ba; kiểm tra trên vectorscope, ba cụm màu nên tạo thành một tam giác.',
    'Phương án ít tiền: chọn ba món trang phục hay đạo cụ đúng ba màu gốc trên một nền trắng, xám hoặc be. Cách này đủ tạo hiệu ứng bộ ba rõ ràng.',
  ],
  pitfalls: [
    'Ba màu ngang nhau về diện tích và bão hoà: hình như bảng màu thử, mệt mắt. Chọn một màu chủ, hai màu phụ.',
    'Màu thứ tư lẫn vào làm vỡ bộ ba: rà soát khung, nhất là trang phục quần chúng và đồ vật nền.',
    'Hình ảnh trẻ con ngoài ý muốn: bộ ba màu gốc bão hoà kéo phim về phía hoạt hình, đồ chơi. Giảm bão hoà nếu không muốn giọng đó.',
    'Da người lạc lõng giữa ba màu bão hoà: da không nằm trong bộ ba nên cần được giữ tự nhiên và chiếu sáng cẩn thận.',
  ],
  specs: [
    { label: 'Vị trí trên vòng màu', value: 'Ba màu cách nhau 120°' },
    { label: 'Bộ ba hoạ sĩ (RYB)', value: 'Đỏ–vàng–lam; cam–lục–tím' },
    { label: 'Bộ ba ánh sáng (RGB)', value: 'Đỏ–lục–lam; cyan–magenta–vàng' },
    { label: 'Nền gợi ý', value: 'Trắng, đen, xám hoặc một trong ba màu' },
  ],
  variants: [
    {
      name: 'Bộ ba màu gốc',
      text: 'Đỏ, vàng, lam bão hoà. Gợi truyện tranh, Mondrian, pop art, đồ chơi. Mạnh và dễ nhận ra nhất.',
    },
    {
      name: 'Bộ ba thứ cấp',
      text: 'Cam, lục, tím. Ít phổ biến hơn, cho cảm giác lạ, hơi siêu thực, thường gặp trong phim giả tưởng và phim kinh dị màu sắc.',
    },
    {
      name: 'Bộ ba giảm bão hoà',
      text: 'Ba màu được làm nhạt hoặc tối đi, như đỏ gạch, vàng mù tạt, lam xám. Giữ cấu trúc cân bằng của bộ ba nhưng tinh tế, hợp với phim không muốn quá rực.',
    },
  ],
  examples: [
    {
      film: 'The Wizard of Oz',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Quay phim: Harold Rosson',
      scene:
        'Dorothy trong chiếc váy kẻ ô xanh lam, đôi giày hồng ngọc đỏ, bước lên con đường lát gạch vàng xoắn ốc giữa xứ Munchkin rực rỡ.',
      why: 'Ba màu gốc trên chính nhân vật và con đường cô đi tạo nên biểu tượng thị giác của cả bộ phim. Sau phần mở đầu đen trắng nhuộm nâu sepia ở Kansas, bộ ba bão hoà của Technicolor là lời tuyên bố rằng ta đã bước vào xứ thần tiên.',
    },
    {
      film: 'Pierrot le Fou',
      year: 1965,
      director: 'Jean-Luc Godard',
      craft: 'Quay phim: Raoul Coutard',
      scene:
        'Cuối phim, Ferdinand sơn mặt mình màu xanh lam, quấn quanh đầu những thỏi thuốc nổ đỏ và vàng, châm ngòi bên bờ biển Địa Trung Hải.',
      why: 'Godard dùng ba màu gốc xuyên suốt phim như tranh pop art, và khoảnh khắc cuối dồn cả ba lên một con người. Sự rực rỡ phi hiện thực khiến cái chết vừa bi kịch vừa phi lý, đúng tinh thần Làn sóng mới.',
    },
    {
      film: 'Ran',
      year: 1985,
      director: 'Akira Kurosawa',
      scene:
        'Đạo quân của ba người con trai lãnh chúa Hidetora mang cờ hiệu ba màu: Taro màu vàng, Jiro màu đỏ, Saburo màu lam. Trong các cảnh giao tranh, những dải cờ đổ dồn vào nhau trên cánh đồng.',
      why: 'Trong những cảnh chiến trận đông người quay từ xa, bộ ba màu gốc cho phép khán giả biết ngay phe nào đang tiến, phe nào đang tan. Màu còn biến cuộc nội chiến gia đình thành một bức tranh có trật tự lạnh lùng.',
    },
    {
      film: 'Dick Tracy',
      year: 1990,
      director: 'Warren Beatty',
      craft: 'Quay phim: Vittorio Storaro; thiết kế: Richard Sylbert',
      scene:
        'Thám tử Tracy trong áo khoác và mũ vàng chói đi giữa một thành phố có bảng màu bị giới hạn chặt vào những màu đậm, phẳng như trang truyện tranh.',
      why: 'Bảng màu giới hạn vào các màu gốc tái tạo cảm giác của dải truyện tranh in trên báo. Phim đoạt giải Oscar chỉ đạo nghệ thuật, minh chứng cho việc màu có thể là toàn bộ concept thị giác.',
    },
    {
      film: 'The Life Aquatic with Steve Zissou',
      year: 2004,
      director: 'Wes Anderson',
      craft: 'Quay phim: Robert Yeoman',
      scene:
        'Đội của Zissou trên con tàu Belafonte: đồng phục xanh lam nhạt, mũ len đỏ, và chiếc tàu ngầm mini màu vàng chờ được thả xuống biển.',
      why: 'Bộ ba màu gốc biến đoàn thám hiểm thành những món đồ chơi, vừa đáng yêu vừa hơi lố bịch. Chiếc mũ đỏ là sự tham chiếu tới đoàn thám hiểm của Jacques Cousteau, nâng hình ảnh thành một sự tưởng nhớ hoài niệm.',
    },
  ],
  history:
    'Bộ ba đỏ–vàng–lam có lịch sử dài trong lý thuyết màu của hoạ sĩ, nơi chúng được coi là ba màu gốc không thể pha ra từ màu khác. Đầu thế kỷ 20, nhóm De Stijl và Piet Mondrian biến chúng thành ngôn ngữ của hội hoạ trừu tượng, những ô màu đỏ, vàng, lam giữa lưới đường kẻ đen. Truyện tranh báo in bằng mực màu gốc và chấm Ben-Day, rồi pop art thập niên 1960 lấy chính thẩm mỹ đó làm chất liệu.\n\nTrong điện ảnh, Technicolor ba dải với khả năng tái tạo màu gốc bão hoà là mảnh đất tự nhiên cho bộ ba. The Wizard of Oz (1939) dùng đỏ, vàng, lam trên chính nhân vật và con đường. Thập niên 1960, [[jean-luc-godard|Jean-Luc Godard]] mang tinh thần pop art vào [[french-new-wave|Làn sóng mới]] với những bộ phim màu đậm đặc màu gốc như Pierrot le Fou (1965). Ở Nhật, [[akira-kurosawa|Kurosawa]] dùng bộ ba để phân biệt các đạo quân trong Ran (1985).\n\nTừ thập niên 1990, bộ ba trở thành dấu hiệu của các phim chuyển thể truyện tranh và các đạo diễn có phong cách đồ hoạ như [[wes-anderson|Wes Anderson]]. Digital intermediate giúp tinh chỉnh từng màu trong bộ ba, nhưng phối bộ ba vẫn phụ thuộc chủ yếu vào thiết kế mỹ thuật và phục trang, vì màu phải tồn tại trên đồ vật thật.',
  milestones: [
    { year: '1920s', text: 'Piet Mondrian và nhóm De Stijl đưa bộ ba đỏ, vàng, lam thành ngôn ngữ của nghệ thuật trừu tượng.' },
    { year: '1939', text: 'The Wizard of Oz dùng váy xanh, giày đỏ và con đường vàng làm biểu tượng thị giác của phim Technicolor.' },
    { year: '1965', text: 'Pierrot le Fou của Godard đưa thẩm mỹ màu gốc của pop art vào Làn sóng mới.' },
    { year: '1985', text: 'Ran gán ba màu gốc cho ba đạo quân, biến bộ ba thành công cụ kể chuyện trong cảnh chiến trận.' },
    { year: '1990', text: 'Dick Tracy giới hạn bảng màu vào các màu đậm của truyện tranh, đoạt giải Oscar chỉ đạo nghệ thuật.' },
  ],
  artistry:
    'Phối màu bộ ba là phối màu của sự tự tin. Nó không giấu mình như phối tương đồng, cũng không đấu tranh như phối bổ túc, mà phô bày cả ba màu gốc trong một trật tự cân bằng. Khi dùng đúng, như ở Godard hay Kurosawa, nó biến hình ảnh thành một tuyên bố: đây là điện ảnh, là tranh vẽ, không phải cửa sổ nhìn ra thế giới.\n\nChính vì thế nó khó dùng trong phim hiện thực, và dễ khiến phim trông trẻ con hoặc như quảng cáo đồ chơi nếu không có lý do. Nhiều phim chuyển thể truyện tranh dùng bộ ba như một lớp sơn mà không có hệ thống ý nghĩa nào bên dưới. Những người dùng hay nhất gắn mỗi màu với một nhân vật hay một lực lượng, giữ nền trung tính để bộ ba thở, và biết rằng sức mạnh của ba màu gốc nằm ở sự tiết chế chứ không ở việc phủ kín khung.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['energy', 'comedy', 'dreamlike', 'nostalgia'],
  related: [
    { id: 'complementary-color', note: 'Hai màu đối diện thay vì ba màu cách đều; tương phản gay gắt hơn, ít cân bằng hơn.' },
    { id: 'analogous-color', note: 'Đối lập về tinh thần: các màu kề nhau cho sự hài hoà dịu thay vì sự rực rỡ của bộ ba.' },
    { id: 'color-symbolism', note: 'Bộ ba phát huy khi mỗi màu được gán cho một nhân vật hay lực lượng cụ thể.' },
    { id: 'technicolor', note: 'Hệ màu với khả năng tái tạo màu gốc bão hoà, mảnh đất tự nhiên cho phối bộ ba.' },
    { id: 'center-framing', note: 'Các đạo diễn có phong cách đồ hoạ thường kết hợp bộ ba màu với bố cục đối xứng, chính diện.' },
  ],
  references: [
    { title: 'If It\'s Purple, Someone\'s Gonna Die', author: 'Patti Bellantoni', year: 2005, kind: 'book' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Phần về sắc độ và cấu trúc màu trong phim.' },
    { title: 'Color scheme', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Color_scheme', note: 'Các kiểu phối màu, trong đó có phối bộ ba.' },
  ],
} satisfies Technique;
