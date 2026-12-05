import type { Technique } from '../../types';

export default {
  id: 'monochromatic-color',
  category: 'color',
  name: 'Monochromatic Color Scheme',
  nameVi: 'Phối màu đơn sắc',
  aliases: ['Monochromatic palette', 'Monochrome color', 'Bảng màu một tông', 'Đơn sắc'],
  tagline: 'Cả khung hình chỉ dùng một sắc độ, biến thiên từ nhạt tới đậm, như thể thế giới bị nhúng vào một lọ mực duy nhất.',
  definition:
    'Phối màu đơn sắc dùng một sắc độ duy nhất trên vòng màu và chỉ thay đổi độ sáng cùng độ bão hoà của nó. Một khung hình đơn sắc xanh lục có thể chứa từ lục gần đen trong bóng tối tới lục nhạt gần trắng ở vùng sáng, nhưng không có đỏ, vàng hay lam thật sự. Màu trung tính như đen, trắng, xám thường vẫn được phép có mặt.\n\nCần phân biệt với [[black-and-white|đen trắng]], vốn không có sắc độ nào, và với [[analogous-color|phối màu tương đồng]], nơi hai ba màu liền kề cùng xuất hiện. Đơn sắc có thể đến từ ba nguồn, thường là kết hợp cả ba: mỹ thuật và phục trang chỉ dùng một họ màu, ánh sáng nhuộm cả cảnh bằng gel hay đèn màu, hoặc chỉnh màu kéo mọi sắc độ về một hướng. Vì mất tương phản màu, khung hình phải tách lớp bằng độ sáng, chất liệu và đường nét.',
  purpose: [
    'Tạo một thế giới khép kín: khi mọi vật cùng mang một sắc, khán giả hiểu đây là nơi có luật riêng, như thế giới mô phỏng xanh lục trong The Matrix.',
    'Ép một trạng thái cảm xúc lên toàn cảnh: không có màu đối lập để mắt nghỉ, cảm giác ngột ngạt, mê hoặc hoặc tang tóc kéo dài không lối thoát.',
    'Phân chương và phân tuyến: mỗi phần phim một màu giúp khán giả theo được cấu trúc kể chuyện phức tạp, như các phiên bản câu chuyện trong Hero.',
    'Làm nổi thứ phá luật: sau một trường đoạn đơn sắc, chỉ cần một vệt màu khác xuất hiện là thành sự kiện.',
    'Đẩy hình ảnh về phía trừu tượng: bớt màu là bớt thông tin đời thường, hình khối và ánh sáng hiện rõ hơn.',
  ],
  whenToUse: [
    'Không gian có quy luật khác thường: giấc mơ, thế giới ảo, ký ức, địa ngục riêng của nhân vật.',
    'Trường đoạn bị một cảm xúc duy nhất thống trị, ví dụ một đêm ghen tuông, một ngày tang lễ, một cơn sốt.',
    'Phim nhiều chương hoặc nhiều người kể cần mã màu để phân biệt.',
    'Bối cảnh có sẵn ánh sáng đơn sắc hợp lý: phòng tối tráng ảnh đèn đỏ, bão cát, sương mù, đèn natri, hộp đêm.',
    'Không nên kéo dài cả phim nếu thiếu biến thiên về sáng tối và chất liệu: mắt sẽ mỏi và hình phẳng lại sau chừng mười phút.',
  ],
  howTo: [
    'Chọn sắc độ từ câu chuyện rồi viết ra lý do: màu này thuộc về ai, nơi nào, trạng thái nào. Chọn luôn thời điểm phá luật, nếu có.',
    'Lập thang giá trị: ít nhất ba bậc sáng, trung, tối của cùng một màu cho tường, đồ đạc và phục trang, để nhân vật không tan vào nền. Chụp thử các mẫu vải và sơn dưới ánh sáng thật.',
    'Quyết định số phận của da người: để da chìm hẳn vào tông chung (cực đoan, kiểu phòng tối đèn đỏ) hoặc giữ da hơi trung tính làm điểm neo. Phương án hai cần một nguồn sáng trắng yếu riêng cho mặt.',
    'Chiếu sáng: nhuộm cảnh bằng gel hoặc đèn LED RGB, hoặc giữ đèn trắng và để thiết kế gánh màu. Vì không còn tương phản màu, tách lớp bằng backlight, viền sáng, khói và chênh lệch độ sáng giữa các lớp.',
    'Quay log hoặc RAW và phơi sáng cẩn thận: ánh sáng đơn sắc đậm dễ làm cháy một kênh màu (thường là đỏ hoặc lam) trước khi waveform tổng báo cháy. Xem RGB parade khi quay.',
    'Ở phòng màu: cân bằng trước, sau đó dùng Hue vs Hue kéo các sắc lân cận về màu chủ, Hue vs Sat hạ các màu lạc, rồi đẩy offset nhẹ về tông chung. Trên vectorscope, tín hiệu phải dồn thành một vệt về một hướng.',
    'Kiểm tra độ đọc được: chuyển tạm sang đen trắng. Nếu khung hình vẫn rõ lớp lang thì đơn sắc sẽ đứng được; nếu thành một mảng xám thì phải sửa ánh sáng.',
  ],
  pitfalls: [
    'Úp một lớp màu lên cảnh quay bình thường ở hậu kỳ: kết quả đục, bẩn, da người hỏng. Đơn sắc đẹp bắt đầu từ thiết kế và ánh sáng.',
    'Thiếu tương phản sáng tối: mất tương phản màu mà không bù bằng độ sáng thì nhân vật dính vào nền.',
    'Cháy kênh màu: đèn đỏ hoặc lam bão hoà làm mất chi tiết da và vải, không cứu được ở hậu kỳ. Giảm cường độ đèn hoặc pha chút trắng.',
    'Gán màu theo định kiến: phủ vàng cho mọi cảnh ở Mexico hay Nam Á là công thức đã bị phê bình nhiều vì biến cả một vùng đất thành một tông bụi bặm.',
  ],
  specs: [
    { label: 'Số sắc độ', value: '1, độ lệch cho phép khoảng ±15° trên vòng màu' },
    { label: 'Biến thiên', value: 'Độ sáng và độ bão hoà; đen, trắng, xám được phép' },
    { label: 'Thang giá trị tối thiểu', value: '3 bậc: sáng, trung, tối' },
    { label: 'Nguồn tạo màu', value: 'Mỹ thuật và phục trang, gel hoặc LED RGB, chỉnh màu' },
    { label: 'Công cụ chỉnh màu', value: 'Hue vs Hue, Hue vs Sat, offset; kiểm tra bằng vectorscope' },
  ],
  variants: [
    {
      name: 'Đơn sắc bằng thiết kế',
      text: 'Ánh sáng trắng, còn tường, đồ đạc, phục trang cùng một họ màu. Cries and Whispers là mẫu mực: phòng đỏ, thảm đỏ, rèm đỏ.',
    },
    {
      name: 'Đơn sắc bằng ánh sáng',
      text: 'Một nguồn sáng màu nhuộm mọi bề mặt, kể cả da. Hợp với cảnh có nguồn hợp lý như đèn báo động, neon, bão cát.',
    },
    {
      name: 'Đơn sắc bằng chỉnh màu',
      text: 'Kéo toàn bộ sắc độ về một hướng ở hậu kỳ. Linh hoạt nhất nhưng dễ đục nếu chất liệu gốc nhiều màu.',
    },
    {
      name: 'Nhuộm và toning',
      text: 'Hình thức đơn sắc của thời phim câm: cả cảnh mang một màu thuốc nhuộm theo quy ước, lam cho đêm, hổ phách cho nội cảnh.',
    },
    {
      name: 'Sepia',
      text: 'Tông nâu ấm gốc từ kỹ thuật toning ảnh, nay là tín hiệu quen thuộc cho quá khứ và ký ức.',
    },
  ],
  examples: [
    {
      film: 'Le Samouraï',
      year: 1967,
      director: 'Jean-Pierre Melville',
      craft: 'Quay phim: Henri Decaë',
      scene:
        'Căn phòng của sát thủ Jef Costello: tường xám, khói thuốc xám, áo trench coat xám lam, ánh sáng lạnh như bình minh một ngày xấu trời. Thứ duy nhất sống động là con chim trong lồng.',
      why: 'Bảng màu xám lam gần như đơn sắc đưa một phim màu về sát đen trắng, đúng với sự trống rỗng có kỷ luật của nhân vật. Melville từng nói ông mơ làm một phim màu trông như đen trắng.',
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      director: 'Ingmar Bergman',
      craft: 'Quay phim: Sven Nykvist',
      scene:
        'Trong dinh thự nơi Agnes hấp hối, tường, thảm và rèm đều đỏ thẫm; các chị em và người hầu mặc váy trắng di chuyển giữa những căn phòng ấy. Chuyển cảnh mờ dần vào màn hình đỏ thay vì đen.',
      why: 'Màu đỏ vây kín khiến ngôi nhà giống bên trong một cơ thể. Bergman giải thích rằng từ nhỏ ông hình dung bên trong tâm hồn có màu đỏ. Nykvist phải thử nghiệm nhiều lần để giữ da người đúng giữa chừng ấy sắc đỏ.',
    },
    {
      film: 'The Matrix',
      year: 1999,
      director: 'The Wachowskis',
      craft: 'Quay phim: Bill Pope; thiết kế mỹ thuật: Owen Paterson',
      scene:
        'Mọi cảnh bên trong thế giới mô phỏng đều ngả xanh lục: văn phòng của Neo, phòng thẩm vấn, sảnh toà nhà. Các cảnh ở thế giới thật trên tàu Nebuchadnezzar chuyển sang lam lạnh.',
      why: 'Sắc lục gợi màn hình máy tính đơn sắc đời cũ, khiến khán giả cảm thấy thế giới có gì đó nhân tạo trước khi được giải thích. Về sau chỉ cần nhìn màu là biết cảnh đang ở trong hay ngoài Matrix.',
    },
    {
      film: 'Hero',
      year: 2002,
      director: 'Zhang Yimou',
      craft: 'Quay phim: Christopher Doyle',
      scene:
        'Mỗi phiên bản của câu chuyện ám sát Tần vương mang một màu: trường thư pháp và rừng lá trong phiên bản đỏ, trận đấu trên mặt hồ trong phiên bản lam, rồi trắng, lục cho hồi tưởng, đen cho triều đình nước Tần.',
      why: 'Trong mỗi chương, phục trang, rèm, cảnh vật và ánh sáng cùng một sắc, nên khán giả theo được cấu trúc nhiều lớp lời kể mà không cần chú thích. Màu ở đây làm việc của dấu chấm câu.',
    },
    {
      film: 'Blade Runner 2049',
      year: 2017,
      director: 'Denis Villeneuve',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'K đi bộ vào Las Vegas bỏ hoang. Bụi nhuộm cả thành phố một màu cam đỏ: trời, đất, các pho tượng khổng lồ và chính nhân vật chỉ khác nhau ở độ đậm nhạt.',
      why: 'Màu cam đặc quánh xoá đường chân trời và mọi mốc định hướng, biến thành phố thành một vùng ký ức lơ lửng. Lớp lang trong khung chỉ còn dựa vào bóng dáng và sương bụi.',
    },
  ],
  history:
    'Phim đơn sắc có trước phim màu. Thời phim câm, phần lớn bản phát hành được nhuộm hoặc toning: mỗi cảnh một màu thuốc nhuộm theo quy ước, lam cho đêm, hổ phách cho nội cảnh, đỏ cho lửa. Khán giả những năm 1910–1920 quen xem một bộ phim như chuỗi các trường đoạn đơn sắc nối nhau. Thói quen này lụi dần cuối thập niên 1920.\n\nKhi phim màu thành chuẩn, đơn sắc quay lại như một lựa chọn của thiết kế. Antonioni cho sơn lại cây cỏ, đường phố để kiểm soát màu trong Red Desert (1964). [[ingmar-bergman|Ingmar Bergman]] và [[sven-nykvist|Sven Nykvist]] nhốt Cries and Whispers (1972) trong những căn phòng đỏ. Các nhà quay phim thập niên 1970 như [[gordon-willis|Gordon Willis]] dùng tông hổ phách phủ lên cả một thời kỳ trong The Godfather.\n\nChỉnh màu kỹ thuật số khiến đơn sắc dễ hơn bao giờ hết. The Matrix (1999) gắn sắc lục với thế giới ảo, Traffic (2000) chia các tuyến truyện thành những tông riêng, Hero (2002) dành mỗi chương một màu. Từ đó, phủ một tông cho một địa điểm hay một dòng thời gian thành thủ pháp phổ thông, và cũng thành đối tượng phê bình khi bị dùng như nhãn dán.',
  milestones: [
    { year: 'Thập niên 1910', text: 'Nhuộm và toning thành thông lệ: mỗi cảnh phim câm mang một màu theo quy ước về thời gian và cảm xúc.' },
    { year: '1964', text: 'Red Desert: Antonioni cho sơn lại cảnh vật thật để thu hẹp và kiểm soát bảng màu của phim.' },
    { year: '1972', text: 'Cries and Whispers đặt gần như toàn bộ câu chuyện trong các căn phòng đỏ; Sven Nykvist đoạt Oscar quay phim.' },
    { year: '1999', text: 'The Matrix dùng sắc lục cho thế giới mô phỏng và lam cho thế giới thật, biến tông màu thành hệ thống định vị.' },
    { year: '2002', text: 'Hero kể mỗi phiên bản câu chuyện bằng một màu duy nhất phủ lên phục trang, bối cảnh và ánh sáng.' },
    { year: '2017', text: 'Blade Runner 2049 dựng trường đoạn Las Vegas bằng một sắc cam duy nhất.' },
  ],
  artistry:
    'Đơn sắc là lựa chọn cực đoan và vì thế giàu cá tính: nó tuyên bố rằng thế giới trong phim không trung lập. Khi sắc độ ấy bắt nguồn từ chủ đề, như màu đỏ bên trong của Bergman hay màu lục máy tính của The Matrix, nó trở thành thứ khán giả nhớ về bộ phim lâu hơn cả cốt truyện. Người làm tốt đều hiểu rằng bỏ tương phản màu thì phải trả lại bằng thứ khác: Nykvist bằng váy trắng trên nền đỏ, [[roger-deakins|Roger Deakins]] bằng bóng dáng và sương.\n\nMặt trái là sự dễ dãi. Từ khi một LUT có thể nhuộm cả cảnh trong vài giây, đơn sắc hay bị dùng thay cho thiết kế: hình đục, da người bệnh, mọi vật cùng một lớp bùn màu. Giới phê bình đặc biệt gay gắt với thói quen phủ vàng lên các nước đang phát triển trong phim Mỹ, coi đó là định kiến được mã hoá bằng màu. Một phép thử đơn giản: nếu tắt lớp màu đi mà khung hình vẫn có bố cục, lớp lang và ánh sáng tốt, thì đơn sắc đang được dùng đúng cách.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 3, cost: 3 },
  moods: ['dreamlike', 'unease', 'isolation', 'melancholy', 'elegance'],
  related: [
    { id: 'analogous-color', note: 'Mở rộng từ một màu sang hai ba màu liền kề: giàu sắc thái hơn, bớt ngột ngạt hơn.' },
    { id: 'complementary-color', note: 'Đối cực của đơn sắc: hai màu đối nhau tạo xung đột thay vì thống nhất.' },
    { id: 'black-and-white', note: 'Không có sắc độ nào; đơn sắc vẫn giữ một màu. Cả hai đều phải tách lớp bằng độ sáng.' },
    { id: 'color-grading', note: 'Công cụ kéo mọi sắc độ về một hướng, dùng tốt nhất để hoàn thiện một thiết kế đã đơn sắc từ trường quay.' },
    { id: 'colored-lighting', note: 'Cách tạo đơn sắc ngay khi quay bằng gel hoặc đèn màu nhuộm cả cảnh.' },
    { id: 'color-symbolism', note: 'Khi một màu phủ cả trường đoạn, nó gần như luôn mang nghĩa và cần được xây dựng như một mô-típ.' },
    { id: 'selective-color', note: 'Thủ pháp ngược chiều: bỏ hết màu, giữ lại đúng một sắc trên một vật.' },
  ],
  references: [
    { title: 'If It\'s Purple, Someone\'s Gonna Die: The Power of Color in Visual Storytelling', author: 'Patti Bellantoni', year: 2005, kind: 'book' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Chương về màu: sắc độ, độ sáng, độ bão hoà và cách kiểm soát bảng màu theo cấu trúc phim.' },
    { title: 'Monochrome', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Monochrome' },
    { title: 'Film tinting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Film_tinting' },
  ],
} satisfies Technique;
