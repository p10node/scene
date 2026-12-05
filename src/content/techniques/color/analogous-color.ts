import type { Technique } from '../../types';

export default {
  id: 'analogous-color',
  category: 'color',
  name: 'Analogous Colors',
  nameVi: 'Phối màu tương đồng',
  aliases: ['Analogous color scheme', 'Màu liền kề', 'Phối màu lân cận'],
  tagline: 'Đỏ, cam, vàng trượt vào nhau như một ngọn lửa: những màu kề nhau trên vòng màu dệt nên một không khí duy nhất.',
  definition:
    'Phối màu tương đồng dùng hai đến bốn màu nằm cạnh nhau trên vòng màu, như vàng–cam–đỏ, hoặc lam–lục lam–lục. Thường có một màu chủ đạo, các màu kề làm sắc độ chuyển tiếp, và tất cả được phân biệt thêm bằng độ sáng, độ bão hoà. Kết quả là một khung hình hài hoà, ít xung đột, nơi mắt người xem cảm nhận một không khí trước khi nhận ra từng vật thể.\n\nPhối tương đồng khác [[monochromatic-color|phối đơn sắc]], vốn chỉ dùng một sắc độ ở nhiều mức sáng tối, và đối lập với [[complementary-color|phối bổ túc]], nơi các màu đứng ở hai đầu vòng màu để va chạm. Vì thiếu tương phản màu, phối tương đồng phải dựa vào tương phản độ sáng, kết cấu và bố cục để dẫn mắt.',
  purpose: [
    'Tạo không khí thống nhất: cả khung chìm trong một họ màu, khán giả cảm nhận nhiệt độ cảm xúc của cảnh ngay lập tức.',
    'Gợi một thế giới, một thời kỳ: dải màu hổ phách nâu gợi ký ức và quá khứ, dải lam lục gợi biển cả, sự lạnh lẽo hay tương lai.',
    'Làm dịu và giữ tĩnh: ít xung đột màu nên mắt nghỉ ngơi, hợp với cảnh chiêm nghiệm, thân mật hay u buồn.',
    'Nhấn mạnh sự ngột ngạt: khi họ màu bão hoà và phủ kín khung, như cam đặc hay lục độc, không gian trở nên đặc quánh, không lối thoát.',
    'Làm nền cho một điểm nhấn: một chi tiết nhỏ màu ngoài họ sẽ trở nên cực kỳ nổi bật giữa nền tương đồng.',
  ],
  whenToUse: [
    'Khi cả cảnh hay cả phần phim cần một nhiệt độ cảm xúc rõ ràng: ấm áp, hoài niệm, lạnh lẽo, ngột ngạt.',
    'Phim cổ trang, hồi tưởng, ký ức muốn dải màu hổ phách, nâu, vàng úa.',
    'Bối cảnh tự nhiên vốn tương đồng: rừng thu, sa mạc, biển, ánh lửa, hoàng hôn.',
    'Khi muốn chia phim thành các chương, mỗi chương một họ màu.',
    'Không nên dùng khi cảnh cần tách chủ thể khỏi nền bằng màu mà ánh sáng không đủ tương phản: nhân vật sẽ hoà lẫn vào nền.',
  ],
  howTo: [
    'Chọn họ màu chủ đạo trong color script, xác định màu chính và một hai màu kề, cùng giới hạn của dải: không đi quá một phần tư vòng màu.',
    'Thiết kế mỹ thuật và phục trang trong cùng họ: tường, đồ đạc, vải, đạo cụ đều được chọn theo dải màu; loại bỏ các màu đối lập khỏi khung.',
    'Ánh sáng củng cố họ màu: tungsten và gel CTO cho dải ấm, ánh ngày và gel CTB hay lục lam cho dải lạnh; khói nhẹ giúp màu trộn vào nhau.',
    'Tạo tương phản bằng độ sáng và bão hoà thay vì sắc độ: giữ gương mặt sáng hơn nền ít nhất một stop, nền tối và ít bão hoà hơn.',
    'Ở phòng màu, dùng hue vs hue để kéo các sắc lạc về họ màu chính, như kéo lục cỏ về vàng; giảm bão hoà các màu nằm ngoài dải.',
    'Kiểm tra trên vectorscope: các điểm màu nên tụ lại trong một hình quạt hẹp về một phía; da người vẫn phải ở gần skin tone line.',
    'Phương án ít tiền: quay trong bối cảnh tự nhiên có sẵn dải màu như rừng thu hay giờ vàng, chọn trang phục cùng họ, chỉnh nhẹ ở hậu kỳ.',
  ],
  pitfalls: [
    'Nhân vật hoà vào nền vì trang phục, da và tường cùng màu, cùng độ sáng: tách bằng ánh sáng viền, độ sáng hoặc độ bão hoà.',
    'Phim đơn điệu khi toàn bộ phim chỉ một họ màu không thay đổi: cho dải màu tiến triển hoặc dành chỗ cho các điểm nhấn hiếm hoi.',
    'Kéo quá tay ở phòng màu khiến da người bị nhuộm theo họ màu, vàng như bệnh hay xanh như xác: tách da bằng qualifier.',
    'Trượt từ tương đồng sang đơn sắc ngoài ý muốn: hình mất chiều sâu màu. Giữ ít nhất hai sắc độ phân biệt được.',
  ],
  specs: [
    { label: 'Vị trí trên vòng màu', value: '2–4 màu liền kề, trong khoảng 90°' },
    { label: 'Dải ấm điển hình', value: 'Vàng, cam, đỏ, hổ phách, nâu' },
    { label: 'Dải lạnh điển hình', value: 'Lục, lục lam, lam' },
    { label: 'Công cụ phòng màu', value: 'Hue vs hue, hue vs sat, vectorscope' },
  ],
  variants: [
    {
      name: 'Tương đồng ấm',
      text: 'Vàng, cam, đỏ và các sắc nâu, hổ phách. Gợi lửa, nắng, ký ức, hoài niệm hoặc sức nóng ngột ngạt.',
    },
    {
      name: 'Tương đồng lạnh',
      text: 'Lục, lục lam, lam. Gợi biển, rừng, đêm, sự xa cách, lạnh lẽo hoặc thế giới công nghệ.',
    },
    {
      name: 'Tương đồng có điểm nhấn',
      text: 'Một họ màu phủ gần như toàn khung, chỉ một chi tiết nhỏ mang màu đối lập để hút mắt. Kết hợp sự hài hoà của tương đồng với sức hút của bổ túc.',
    },
  ],
  examples: [
    {
      film: 'Gone with the Wind',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Quay phim: Ernest Haller, Ray Rennahan',
      scene:
        'Rhett Butler đánh xe ngựa chở Scarlett, Melanie và đứa trẻ sơ sinh lao qua Atlanta đang bốc cháy. Cả khung hình rực lên bằng đỏ, cam và vàng của lửa, nhân vật chỉ còn là bóng đen.',
      why: 'Dải màu tương đồng ấm của lửa phủ kín màn ảnh Technicolor, biến sự sụp đổ của miền Nam thành một cảnh tượng vừa hùng vĩ vừa kinh hoàng. Bộ phim giúp Haller và Rennahan nhận giải Oscar quay phim màu.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Các nội cảnh của gia đình Corleone: văn phòng gỗ tối, đèn vàng, da người ngả hổ phách, quần áo nâu và đen. Ngay cả ánh sáng ngoài cửa sổ cũng ngả vàng như ảnh cũ.',
      why: 'Dải vàng, hổ phách, nâu gợi một thời đã qua và tạo cảm giác ấm áp của gia đình, nhưng cũng đặc quánh như một căn phòng không có lối ra. Tông màu này được bắt chước trong vô số phim về quá khứ.',
    },
    {
      film: 'Hero',
      year: 2002,
      director: 'Zhang Yimou',
      craft: 'Quay phim: Christopher Doyle',
      scene:
        'Phi Tuyết và Như Nguyệt, cả hai trong áo đỏ, giao đấu giữa khu rừng lá vàng rực. Khi trận đấu kết thúc, cả khu rừng chuyển sang đỏ thẫm như máu.',
      why: 'Đỏ, cam và vàng kề nhau trên vòng màu tạo nên một cảnh tượng hoà quyện, nơi nhân vật và thiên nhiên như cùng một chất liệu. Sự chuyển từ vàng sang đỏ cho thấy cái chết mà không cần một giọt máu.',
    },
    {
      film: 'Her',
      year: 2013,
      director: 'Spike Jonze',
      craft: 'Quay phim: Hoyte van Hoytema',
      scene:
        'Theodore trong những chiếc áo sơ mi đỏ san hô, đi giữa một Los Angeles tương lai đầy các sắc hồng đào, cam nhạt, đỏ ấm, hầu như vắng bóng xanh lam.',
      why: 'Dải màu ấm, mềm tạo ra một tương lai không lạnh lẽo mà dịu dàng, phù hợp với câu chuyện về sự cô đơn và khao khát kết nối. Sự vắng mặt của các màu lạnh khiến thế giới trông dễ chịu nhưng hơi khép kín.',
    },
    {
      film: 'Blade Runner 2049',
      year: 2017,
      director: 'Denis Villeneuve',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'K đi vào Las Vegas bỏ hoang. Cả không gian chìm trong bụi mù cam đặc, từ vàng nghệ tới nâu đỏ, những bức tượng khổng lồ hiện ra lờ mờ qua làn bụi.',
      why: 'Một họ màu duy nhất phủ kín khung tạo cảm giác một thế giới chết, nhiễm độc và không thể thở. Sự tương phản với Los Angeles lạnh xám ở các phần trước khiến chuyến đi như bước sang một hành tinh khác.',
    },
  ],
  history:
    'Phối màu tương đồng có gốc rễ sâu trong hội hoạ, từ những bức tranh phong cảnh tông nâu vàng của hội hoạ cổ điển tới loạt tranh Nocturne xanh lam lục của Whistler ở thế kỷ 19. Nó là cách tự nhiên nhất để tạo không khí: ánh lửa, hoàng hôn, biển, rừng vốn đã là những dải màu tương đồng.\n\nTrong điện ảnh Technicolor, phối tương đồng chủ yếu đến từ thiết kế mỹ thuật và những cảnh tượng như lửa, hoàng hôn, như cảnh Atlanta bốc cháy trong Gone with the Wind (1939). Đến thập niên 1970, [[gordon-willis|Gordon Willis]] và các quay phim [[new-hollywood]] dùng kỹ thuật phòng lab để kéo cả phim về một dải ấm, như sắc hổ phách của The Godfather, mở ra truyền thống dùng tông màu tương đồng để gợi quá khứ.\n\nDigital intermediate biến phối tương đồng thành một lựa chọn có thể áp cho từng cảnh. O Brother, Where Art Thou? (2000) kéo toàn bộ màu lục của cây cỏ về vàng úa. Điện ảnh châu Á đầu thập niên 2000 cũng khai thác mạnh: Hero (2002) của Trương Nghệ Mưu chia phim thành các chương, mỗi chương một họ màu. Ngày nay phối tương đồng là nền tảng của phần lớn các look trong phim và quảng cáo, đặc biệt khi người làm phim muốn khán giả "cảm" một cảnh trước khi "nhìn".',
  milestones: [
    { year: '1939', text: 'Gone with the Wind dùng ánh lửa đỏ, cam, vàng trong cảnh Atlanta bốc cháy, một trong những cảnh tượng màu nổi tiếng nhất thời Technicolor.' },
    { year: '1972', text: 'The Godfather kéo cả phim về dải vàng, hổ phách, nâu, tạo chuẩn mực cho tông màu hoài niệm.' },
    { year: '2000', text: 'O Brother, Where Art Thou? dùng digital intermediate để kéo màu lục về vàng úa trên toàn phim.' },
    { year: '2002', text: 'Hero chia phim thành các chương theo họ màu, với trận đấu giữa rừng lá vàng chuyển đỏ.' },
    { year: '2013', text: 'Her xây một tương lai bằng dải màu ấm, hầu như vắng xanh lam.' },
  ],
  artistry:
    'Phối màu tương đồng là nghệ thuật của không khí. Nó không giật mắt như phối bổ túc, nhưng thấm vào cảm xúc người xem một cách lặng lẽ, khiến cả cảnh phim có một nhiệt độ. Những tác phẩm dùng nó hay nhất thường dùng sự hài hoà như một lớp nghĩa: sự ấm áp của gia đình Corleone đồng thời là sự ngột ngạt của nó, vẻ dịu dàng của tương lai trong Her đồng thời là sự khép kín.\n\nĐiểm yếu của phối tương đồng là dễ đơn điệu và dễ làm nhân vật chìm vào nền. Nó cũng dễ thành công thức: tông vàng úa cho mọi phim về quá khứ, tông lam lục cho mọi phim tương lai. Người làm phim giỏi cho dải màu tiến triển theo câu chuyện, hoặc giữ một chi tiết ngoài họ màu cho khoảnh khắc quan trọng, để sự hài hoà có lúc bị phá vỡ.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 2 },
  moods: ['calm', 'nostalgia', 'melancholy', 'intimacy', 'dreamlike'],
  related: [
    { id: 'complementary-color', note: 'Đối lập: màu ở hai đầu vòng màu để va chạm, thay vì màu kề nhau để hoà quyện.' },
    { id: 'monochromatic-color', note: 'Gần nhất: chỉ một sắc độ ở nhiều mức sáng tối, hẹp hơn phối tương đồng.' },
    { id: 'triadic-color', note: 'Ba màu cách đều trên vòng màu, rực rỡ và đa dạng hơn nhiều.' },
    { id: 'color-temperature', note: 'Dải ấm hay lạnh của phối tương đồng thường bắt nguồn từ nhiệt độ màu của ánh sáng.' },
    { id: 'color-grading', note: 'Phòng màu là nơi các sắc lạc được kéo về họ màu chính.' },
    { id: 'magic-hour', note: 'Giờ vàng tự nhiên tạo ra dải màu tương đồng ấm trên toàn khung.' },
  ],
  references: [
    { title: 'If It\'s Purple, Someone\'s Gonna Die', author: 'Patti Bellantoni', year: 2005, kind: 'book' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Khái niệm tương đồng và tương phản màu trong cấu trúc thị giác của phim.' },
    { title: 'Analogous colors', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Analogous_colors' },
  ],
} satisfies Technique;
