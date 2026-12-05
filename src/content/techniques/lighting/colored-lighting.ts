import type { Technique } from '../../types';

export default {
  id: 'colored-lighting',
  category: 'lighting',
  name: 'Colored Lighting',
  nameVi: 'Ánh sáng màu',
  aliases: ['Gel lighting', 'Color gels', 'RGB lighting', 'Neon lighting', 'Đèn gel màu'],
  tagline: 'Đèn được nhuộm đỏ, lục, tím hay hồng: màu không phủ lên sau mà rơi trực tiếp lên gương mặt, có hướng và có bóng.',
  definition:
    'Ánh sáng màu là việc dùng nguồn sáng có sắc độ rõ rệt để nhuộm màu lên chủ thể và không gian ngay lúc quay: gel màu gắn trước đèn, đèn LED RGB, neon, đèn natri đường phố, biển quảng cáo. Màu ở đây có hướng và có bóng: một bên mặt có thể đỏ, bên kia xanh lam, cái bóng của nhân vật mang màu của nguồn sáng đối diện.\n\nKhác với [[color-grading|chỉnh màu]], nơi màu được thêm vào toàn khung sau khi quay, ánh sáng màu tồn tại trong không gian và tương tác với khói, mặt nước, da người. Khác với [[color-temperature|nhiệt độ màu]], vốn chỉ dao động trong dải trắng ấm lạnh của các nguồn sáng tự nhiên, ánh sáng màu đi ra ngoài trục cam–lam để dùng cả những sắc mà mặt trời hay bóng đèn bình thường không bao giờ cho: đỏ máu, lục độc, tím, hồng.',
  purpose: [
    'Ngoại hiện tâm lý: màu của ánh sáng đổi theo trạng thái nhân vật, khán giả cảm nhận sự ám ảnh, dục vọng hay mất kiểm soát trước khi được giải thích.',
    'Phá vỡ hiện thực: ánh sáng màu không có nguồn gốc tự nhiên báo hiệu một thế giới mộng mị, siêu nhiên hoặc ác mộng.',
    'Định danh bối cảnh: neon, đèn club, đèn xe cảnh sát, đèn natri lập tức cho biết ta đang ở một đô thị về đêm, một quán bar, một vụ án.',
    'Tách lớp không gian: tiền cảnh một màu, hậu cảnh một màu khác tạo chiều sâu, nhất là khi hai màu nằm đối diện trên vòng màu.',
    'Mang biểu tượng: đỏ của nguy hiểm và dục vọng, lục của ma quái và độc hại, xanh lam của cô đơn, có thể được gán và lặp lại suốt phim.',
  ],
  whenToUse: [
    'Bối cảnh có nguồn màu thật: biển hiệu neon, quán bar, club, karaoke, đèn xe cảnh sát, màn hình, đèn natri.',
    'Phim kinh dị, giallo, phim mộng, cảnh ảo giác hay ký ức bị bóp méo.',
    'Khoảnh khắc nhân vật bước qua một ngưỡng tâm lý: ám ảnh trở thành hiện thực, cảm xúc vượt kiểm soát.',
    'MV, quảng cáo thời trang, phim mang tính trình diễn cao.',
    'Không nên dùng khi cần màu da và trang phục trung thực, hoặc khi màu chỉ được thêm vào vì đang là mốt mà không có lý do kể chuyện.',
  ],
  howTo: [
    'Xác định logic màu cùng đạo diễn và thiết kế mỹ thuật: màu nào thuộc về nhân vật, không gian hay trạng thái nào; màu có động cơ (neon, biển hiệu) hay hoàn toàn chủ quan.',
    'Chọn công cụ: gel màu của Rosco hoặc Lee gắn trước đèn tungsten hay HMI; đèn LED RGB hoặc RGBWW chỉnh hue và độ bão hoà qua app hay DMX; neon và ống LED làm practical trong khung.',
    'Quyết định số phận của da: giữ key gần trắng để da trung thực, đẩy màu đậm vào nền, rim và fill; hoặc chủ ý nhuộm cả gương mặt khi muốn nhân vật bị nuốt vào màu.',
    'Đo và phơi sáng lại sau khi gắn gel: gel bão hoà có thể ngốn nhiều stop. Theo dõi RGB parade để một kênh đơn, thường là đỏ hoặc lam, không bị cháy và mất chi tiết.',
    'Khoá cân bằng trắng máy quay ở một giá trị cố định, ví dụ 3.200K hoặc 5.600K, tắt chế độ tự động để máy không "sửa" màu bạn vừa tạo.',
    'Phối màu: hai màu đối nhau như đỏ–lục, cam–lam, magenta–cyan cho xung đột; các màu cùng họ cho không khí thống nhất. Thêm khói từ máy hazer để ánh sáng màu hiện thành khối trong không khí.',
    'Phương án ít tiền: đèn LED RGB cỡ nhỏ, một cuốn gel mẫu kẹp trước đèn bằng kẹp gỗ chịu nhiệt, dải LED dán tường, hoặc quay ở nơi có biển neon thật.',
  ],
  pitfalls: [
    'Cháy kênh màu: đỏ và lam bão hoà dễ vượt ngưỡng một kênh, hình vỡ thành mảng không chi tiết. Hạ cường độ, xem parade, ghi log hoặc RAW.',
    'Da người chết màu: phủ lục hoặc lam đậm lên toàn mặt khiến diễn viên trông bệnh tật không chủ ý. Giữ một nguồn gần trắng hoặc tách da ở phòng màu.',
    'Màu không có hệ thống: mỗi cảnh một màu chỉ vì đẹp khiến phim như một chuỗi MV. Đặt quy tắc màu và giữ nó.',
    'Lạm dụng tổ hợp hồng–xanh neon theo mốt: nhanh cũ và thiếu bản sắc. Tìm màu xuất phát từ câu chuyện và bối cảnh của chính phim.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Gel Rosco, Lee; LED RGB hoặc RGBWW; neon; ống LED' },
    { label: 'Hao sáng của gel', value: 'Gel bão hoà ngốn nhiều stop, đo lại sau khi gắn' },
    { label: 'Cân bằng trắng máy', value: 'Khoá cố định, tắt chế độ tự động' },
    { label: 'Hỗ trợ', value: 'Máy tạo khói (hazer) để màu hiện trong không khí' },
  ],
  variants: [
    {
      name: 'Gel trên đèn truyền thống',
      text: 'Tấm phim màu chịu nhiệt gắn trước đèn tungsten hoặc HMI. Màu sạch, nhiều lựa chọn, nhưng hao sáng và phải thay tấm mỗi lần đổi màu.',
    },
    {
      name: 'LED RGB',
      text: 'Đèn trộn màu điện tử, đổi sắc độ, độ bão hoà và cường độ tức thì, lập trình được hiệu ứng. Công cụ chính của ánh sáng màu từ giữa thập niên 2010.',
    },
    {
      name: 'Practical màu',
      text: 'Neon, biển hiệu, đèn natri, đèn xe xuất hiện trong khung và hợp thức hoá màu. Cách tự nhiên nhất để dùng ánh sáng màu trong phim hiện thực.',
    },
    {
      name: 'Tách màu hai phía',
      text: 'Hai nguồn màu khác nhau chiếu từ hai phía gương mặt, thường là cặp đối nhau như đỏ và xanh lam. Gương mặt bị chia đôi, gợi xung đột nội tâm.',
    },
  ],
  examples: [
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene:
        'Judy, sau khi bị Scottie sửa sang thành Madeleine, bước ra từ phòng tắm khách sạn Empire. Cô hiện ra trong làn sáng xanh lục từ biển hiệu neon ngoài cửa sổ, như một bóng ma đi ra từ sương mù.',
      why: 'Màu lục đã gắn với Madeleine suốt phim, từ chiếc khăn choàng tới chiếc xe. Ánh neon có động cơ hoàn toàn nhưng tác dụng là siêu nhiên: người chết như đang sống lại trước mắt Scottie.',
    },
    {
      film: 'Blood and Black Lace',
      year: 1964,
      director: 'Mario Bava',
      scene:
        'Các người mẫu của một nhà mốt ở Rome lần lượt bị một kẻ đeo mặt nạ trắng sát hại. Phòng trưng bày, hành lang, phòng thử đồ ngập trong những mảng đỏ, lục, tím, xanh lam không có nguồn nào trong bối cảnh.',
      why: 'Bava dùng ánh sáng màu hoàn toàn phi hiện thực để biến những vụ giết người thành những bức tranh rực rỡ và tàn nhẫn. Phim thường được xem là khuôn mẫu cho thể loại giallo của Ý.',
    },
    {
      film: 'Suspiria',
      year: 1977,
      director: 'Dario Argento',
      craft: 'Quay phim: Luciano Tovoli',
      scene:
        'Vụ giết người đầu tiên trong toà nhà có trần kính màu: nạn nhân bị tấn công trong ánh đỏ, lam và lục bão hoà, rồi rơi xuyên qua mái kính giữa sảnh.',
      why: 'Ánh sáng gel đậm đặc, cộng với việc phim được in bằng quy trình dye-transfer của Technicolor, tạo màu sắc gần như không có thật. Ác mộng ở đây là ác mộng màu chứ không chỉ là ác mộng hình.',
    },
    {
      film: 'Moonlight',
      year: 2016,
      director: 'Barry Jenkins',
      craft: 'Quay phim: James Laxton',
      scene:
        'Chiron bé nhỏ đứng trong hành lang nhìn mẹ quát lên những lời mà khán giả không nghe được; cánh cửa phía sau bà toả ra thứ ánh sáng hồng tím bất thường.',
      why: 'Ánh sáng màu biến một ký ức bạo lực thành một khoảnh khắc nửa thực nửa mơ, đúng cách một đứa trẻ ghi nhớ chấn thương. Màu sắc trong phim gắn với cảm xúc của Chiron hơn là với hiện thực.',
    },
  ],
  history:
    'Sân khấu dùng ánh sáng màu từ rất lâu trước điện ảnh: kính màu, lụa màu rồi các tấm gelatin nhuộm đặt trước đèn, từ đó có chữ "gel" mà người trong nghề vẫn dùng dù vật liệu ngày nay là polyester hoặc polycarbonate. Thời phim câm, màu chủ yếu đến từ việc nhuộm bản phim. Khi Technicolor ba dải ra đời (phim hoạt hình từ 1932, phim người đóng từ 1935), hệ thống này cần lượng sáng rất lớn và các cố vấn màu của hãng thường kiềm chế những mảng màu gắt, nên ánh sáng màu đậm hiếm khi xuất hiện.\n\nBước đột phá đến cuối thập niên 1950 và đầu thập niên 1960. [[alfred-hitchcock|Hitchcock]] dùng neon lục trong Vertigo (1958) như một nguồn sáng có động cơ mang ý nghĩa siêu nhiên. Ở Ý, Mario Bava biến gel màu phi hiện thực thành phong cách của phim kinh dị gothic và giallo, rồi Dario Argento đẩy nó tới cực điểm trong Suspiria (1977). Thập niên 1980, [[vittorio-storaro|Vittorio Storaro]] phát triển một lý thuyết về ý nghĩa của từng màu ánh sáng, còn neon đô thị tràn vào phim hành động và MV.\n\nThập niên 1990, [[christopher-doyle|Christopher Doyle]] cùng [[wong-kar-wai|Vương Gia Vệ]] biến ánh neon Hồng Kông thành một thứ thơ ca đô thị. Từ giữa thập niên 2010, đèn LED RGB rẻ và chính xác cho phép bất kỳ đoàn phim nào tạo màu tức thì, dẫn tới làn sóng "neon noir" trong phim độc lập, phim truyền hình và MV.',
  milestones: [
    { year: '1930s', text: 'Technicolor ba dải ra đời; các cố vấn màu thường kiềm chế ánh sáng màu đậm để giữ hình ảnh "tự nhiên".' },
    { year: '1958', text: 'Vertigo dùng ánh neon lục từ biển hiệu khách sạn để biến Judy thành bóng ma của Madeleine.' },
    { year: '1964', text: 'Blood and Black Lace của Mario Bava xác lập phong cách ánh sáng màu phi hiện thực của giallo.' },
    { year: '1977', text: 'Suspiria đẩy gel màu bão hoà tới cực điểm, trở thành chuẩn mực của ánh sáng màu trong phim kinh dị.' },
    { year: '1990s', text: 'Các phim của Vương Gia Vệ do Christopher Doyle quay biến ánh neon Hồng Kông thành ngôn ngữ cảm xúc.' },
    { year: '2010s', text: 'Đèn LED RGB phổ biến, ánh sáng màu trở thành công cụ rẻ và tức thì cho mọi đoàn phim.' },
  ],
  artistry:
    'Ánh sáng màu là nơi quay phim gần với hoạ sĩ nhất: màu không chỉ mô tả thế giới mà còn bày tỏ cảm xúc về nó. Những lần dùng đáng nhớ nhất đều có hệ thống. Lục của Vertigo không đẹp vì bản thân nó, mà vì nó đã được gieo từ đầu phim và trở lại đúng lúc người chết sống dậy. Đỏ và lam của Suspiria không mô tả căn phòng nào, nhưng tạo ra một thế giới mà luật lệ của nó là ác mộng.\n\nCũng vì quá dễ dùng trong thời LED, ánh sáng màu dễ thành trang trí. Tổ hợp hồng và xanh neon đã trở thành dấu hiệu nhận biết của hàng loạt MV, quảng cáo và phim tự nhận là "phong cách", nhiều đến mức khán giả và giới phê bình bắt đầu thấy nhàm. Thước đo vẫn là câu hỏi cũ: nếu đổi màu đèn sang một màu khác mà cảnh phim không mất gì, thì màu đó chưa có lý do tồn tại.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 3, cost: 2 },
  moods: ['dreamlike', 'unease', 'dread', 'romance'],
  related: [
    { id: 'color-temperature', note: 'Nhiệt độ màu chỉ dao động trong dải trắng ấm lạnh; ánh sáng màu đi ra ngoài dải đó.' },
    { id: 'color-grading', note: 'Màu thêm vào sau khi quay, phủ toàn khung; ánh sáng màu tạo màu tại chỗ, có hướng và có bóng.' },
    { id: 'practical-lighting', note: 'Neon, biển hiệu, đèn natri trong khung là cách hợp thức hoá ánh sáng màu tự nhiên nhất.' },
    { id: 'color-symbolism', note: 'Ánh sáng màu là phương tiện mạnh nhất để gán ý nghĩa cho một màu và lặp lại nó suốt phim.' },
    { id: 'complementary-color', note: 'Hai nguồn màu đối nhau trên vòng màu là tổ hợp ánh sáng màu phổ biến nhất.' },
    { id: 'low-key-lighting', note: 'Ánh sáng màu phát huy rõ nhất trong không gian tối, nơi màu không bị ánh sáng trắng làm loãng.' },
  ],
  references: [
    { title: 'If It\'s Purple, Someone\'s Gonna Die', author: 'Patti Bellantoni', year: 2005, kind: 'book', note: 'Phân tích tác động tâm lý của màu trong phim, nhiều ví dụ về ánh sáng màu.' },
    { title: 'Writing with Light', author: 'Vittorio Storaro', kind: 'book', note: 'Bộ sách của Storaro trình bày lý thuyết về ý nghĩa của ánh sáng và màu.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Color gel', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Color_gel' },
  ],
} satisfies Technique;
