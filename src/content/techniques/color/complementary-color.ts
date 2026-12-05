import type { Technique } from '../../types';

export default {
  id: 'complementary-color',
  category: 'color',
  name: 'Complementary Colors',
  nameVi: 'Phối màu bổ túc',
  aliases: ['Complementary color scheme', 'Màu bổ túc', 'Màu đối lập', 'Màu bổ sung'],
  tagline: 'Hai màu nằm đối diện trên vòng màu đặt cạnh nhau: chiếc váy vàng rực lên giữa bầu trời tím, bức tường đỏ làm tấm khăn lục sáng như ngọc.',
  definition:
    'Phối màu bổ túc dùng hai màu nằm đối diện nhau trên vòng màu. Trên vòng màu của hoạ sĩ (đỏ, vàng, lam là màu gốc), các cặp kinh điển là đỏ–lục, lam–cam, vàng–tím. Trên vòng màu ánh sáng RGB dùng trong màn hình và phòng màu, các cặp là đỏ–cyan, lục–magenta, lam–vàng. Đặt cạnh nhau, hai màu bổ túc làm nhau rực lên mạnh nhất; trộn vào nhau, chúng triệt tiêu thành xám.\n\nTrong phim, phối bổ túc thường không chia đôi khung: một màu chiếm phần lớn không gian, màu kia xuất hiện ở diện tích nhỏ trên nhân vật hay một đồ vật, và mắt người xem bị kéo thẳng tới đó. Nó khác [[analogous-color|phối màu tương đồng]], vốn dùng các màu kề nhau để tạo hài hoà, và khác [[triadic-color|phối màu bộ ba]] với ba màu cách đều. [[teal-and-orange]] là một biến thể công nghiệp hoá của phối bổ túc, gắn chặt với màu da.',
  purpose: [
    'Tạo tương phản màu mạnh nhất: chủ thể mang màu bổ túc của nền tách khỏi nền ngay cả khi độ sáng hai bên gần bằng nhau.',
    'Kịch hoá xung đột: gán mỗi màu cho một phe, một thế giới, một trạng thái, khiến sự đối lập trong câu chuyện hiện thành sự đối lập trên mặt hình.',
    'Dẫn mắt: một mảng nhỏ màu bổ túc giữa một nền rộng đơn sắc trở thành điểm hút mắt mạnh nhất của khung, mạnh hơn cả độ sáng.',
    'Tạo năng lượng và cảm xúc cao: hình ảnh rực, sống động, hợp với nhạc kịch, phim cổ tích, phim hài lãng mạn hay những khoảnh khắc đỉnh điểm.',
    'Phân biệt tuyến truyện qua cú cắt: hai tuyến mang hai màu bổ túc giúp khán giả định vị ngay lập tức khi phim chuyển cảnh.',
  ],
  whenToUse: [
    'Khi nhân vật cần nổi bật tức thì giữa một khung đông người hay một không gian rộng.',
    'Phim có hai thế giới, hai tuyến truyện hay hai lực lượng đối lập cần phân biệt bằng mắt.',
    'Nhạc kịch, cổ tích, phim mang tính sân khấu muốn hình ảnh rực và có chủ ý.',
    'Cảnh mà cảm xúc của nhân vật xung đột với môi trường: đam mê giữa lạnh lẽo, nguy hiểm giữa bình yên.',
    'Không nên dùng hai màu bổ túc cùng bão hoà, cùng diện tích: hình chói, rẻ và mệt mắt.',
  ],
  howTo: [
    'Chốt cặp màu trong color script cùng đạo diễn, thiết kế mỹ thuật và phục trang: màu nào là nền, màu nào là điểm nhấn, gắn với nhân vật hay ý nghĩa nào. Diện tích hai màu không nên bằng nhau.',
    'Mỹ thuật và phục trang thực hiện trước tiên: sơn tường, chọn đạo cụ, vải và xe cộ theo bảng màu; loại khỏi khung những màu lạc như biển hiệu, xe đỗ, áo của diễn viên quần chúng.',
    'Ánh sáng có thể tạo cặp bổ túc: key ấm khoảng 3.200K cho da, nền hoặc ambient lạnh khoảng 5.600K trở lên; hoặc dùng gel và LED RGB cho cặp đỏ–lục, magenta–cyan.',
    'Kiểm tra trên vectorscope ở trường quay và khi chỉnh màu: hai cụm màu nên nằm gần đối xứng qua tâm. Nếu một cụm lệch, cặp bổ túc chưa thật sự đối nhau.',
    'Ở phòng màu, cân trung tính trước, sau đó dùng hue vs hue để kéo các sắc lân cận về đúng màu nền, hue vs saturation để giảm các màu thứ ba làm loãng cặp chính.',
    'Điều chỉnh tỉ lệ bão hoà: thường giảm bão hoà màu nền để màu nhấn rực hơn, và giữ da người nằm trên skin tone line dù cả khung ngả màu.',
    'Phương án ít tiền: chọn bối cảnh có sẵn một màu chủ đạo như bức tường xanh, cánh đồng, bầu trời chạng vạng, rồi cho nhân vật mặc trang phục màu bổ túc.',
  ],
  pitfalls: [
    'Hai màu cùng diện tích, cùng độ bão hoà: khung hình như lá cờ, không có điểm nhấn. Cho một màu làm nền, một màu làm nhấn.',
    'Để màu thứ ba lẫn vào: một chiếc xe đỏ trong cảnh cam–lam làm hỏng cả hệ màu. Rà soát khung trước khi quay.',
    'Da người bị kéo theo: đẩy cả khung về một màu khiến da ngả lục hay tím. Tách da bằng qualifier ở phòng màu.',
    'Lặp một cặp bổ túc trong mọi cảnh chỉ vì nó bắt mắt: khán giả quen và hình mất sức. Đổi cường độ, đổi cặp hoặc để màu tiến triển theo câu chuyện.',
  ],
  specs: [
    { label: 'Vị trí trên vòng màu', value: 'Cách nhau 180°' },
    { label: 'Cặp màu hoạ sĩ (RYB)', value: 'Đỏ–lục, lam–cam, vàng–tím' },
    { label: 'Cặp màu ánh sáng (RGB)', value: 'Đỏ–cyan, lục–magenta, lam–vàng' },
    { label: 'Công cụ phòng màu', value: 'Vectorscope, hue vs hue, hue vs sat, qualifier' },
  ],
  variants: [
    {
      name: 'Bổ túc trực tiếp',
      text: 'Một cặp màu đối diện trong cùng khung: nền một màu, nhân vật hoặc đồ vật mang màu kia. Tương phản mạnh nhất, dễ đọc nhất.',
    },
    {
      name: 'Bổ túc lệch',
      text: 'Một màu chính kết hợp với hai màu nằm hai bên màu đối diện của nó, như lam với vàng cam và đỏ cam. Vẫn tương phản nhưng mềm và đa dạng hơn (split-complementary).',
    },
    {
      name: 'Bổ túc bằng ánh sáng',
      text: 'Cặp màu được tạo bởi hai nguồn sáng thay vì vật thể: nắng ấm và bóng râm lạnh, đèn tungsten trong nhà và ánh trời xanh ngoài cửa sổ.',
    },
    {
      name: 'Bổ túc theo cấu trúc',
      text: 'Hai màu không đứng cùng khung mà phân cho hai tuyến truyện hay hai phần phim. Sự đối lập hiện ra qua cú cắt.',
    },
  ],
  examples: [
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene:
        'Scottie lần đầu nhìn thấy Madeleine trong nhà hàng Ernie\'s, nơi bốn bức tường phủ giấy dán đỏ thẫm. Cô đi ngang qua trong chiếc váy đen với khăn choàng màu lục ngọc.',
      why: 'Màu lục bổ túc với nền đỏ khiến Madeleine nổi lên như một ảo ảnh giữa đám đông. Đỏ và lục sau đó trở thành hai cực của cả bộ phim: dục vọng và bóng ma.',
    },
    {
      film: 'Traffic',
      year: 2000,
      director: 'Steven Soderbergh',
      craft: 'Quay phim: Steven Soderbergh (ký tên Peter Andrews)',
      scene:
        'Tuyến truyện ở Mexico ngả vàng nâu như khói thuốc, gắt và nhiều hạt. Tuyến truyện của vị thẩm phán ở Ohio và Washington lạnh, xanh lam, sạch sẽ.',
      why: 'Ba tuyến truyện đan xen liên tục, và cặp vàng–lam cho phép khán giả biết mình đang ở đâu ngay khung hình đầu tiên sau cú cắt. Màu còn mang nghĩa: sức nóng hỗn loạn của nơi sản xuất ma tuý đối lập với sự lạnh lùng của bộ máy chính quyền.',
    },
    {
      film: 'Amélie',
      year: 2001,
      director: 'Jean-Pierre Jeunet',
      craft: 'Quay phim: Bruno Delbonnel',
      scene:
        'Amélie trong căn hộ tường đỏ thẫm, trong quán cà phê Deux Moulins ánh vàng ấm, trên những con phố Montmartre ngả lục. Cả khu phố như được nhuộm lại bằng đỏ và lục bão hoà.',
      why: 'Cặp đỏ–lục được chỉnh màu số đẩy lên mạnh tạo ra một Paris cổ tích, không giống Paris thật nhưng đúng với cách Amélie nhìn thế giới. Bảng màu này trở thành chữ ký của phim.',
    },
    {
      film: 'La La Land',
      year: 2016,
      director: 'Damien Chazelle',
      craft: 'Quay phim: Linus Sandgren',
      scene:
        'Mia trong chiếc váy vàng và Sebastian nhảy tap trên con đường dốc nhìn xuống Los Angeles, khi bầu trời chạng vạng chuyển sang tím xanh.',
      why: 'Vàng và tím là cặp bổ túc kinh điển, khiến Mia rực lên giữa bầu trời đang tối dần. Màu sắc đưa cảnh nhảy về phía nhạc kịch Hollywood cổ điển, nơi hình ảnh không cần giả vờ là hiện thực.',
    },
  ],
  history:
    'Lý thuyết về màu bổ túc hình thành trong hội hoạ và khoa học thế kỷ 19. Goethe mô tả hiện tượng ảnh dư màu bổ túc trong cuốn Lý thuyết màu sắc (1810). Nhà hoá học Michel Eugène Chevreul, khi làm việc ở xưởng dệt thảm Gobelins, công bố định luật tương phản đồng thời năm 1839: hai màu bổ túc đặt cạnh nhau làm nhau rực hơn. Các hoạ sĩ trường phái Ấn tượng và Hậu ấn tượng áp dụng trực tiếp, như Van Gogh với cặp đỏ–lục trong Quán cà phê đêm (1888).\n\nĐiện ảnh thừa hưởng tư duy đó khi có phim màu. Thời Technicolor, màu phải được thiết kế từ mỹ thuật và phục trang, và các đạo diễn như [[alfred-hitchcock|Hitchcock]] dùng cặp bổ túc như một hệ thống ý nghĩa, rõ nhất là đỏ và lục trong Vertigo (1958). Vì màu chỉ có thể điều khiển ở khâu dàn dựng và in ấn quang hoá, phối bổ túc thời đó chủ yếu được xây trên đồ vật và ánh sáng.\n\nDigital intermediate từ năm 2000 thay đổi cán cân. Traffic (2000) và Amélie (2001) cho thấy có thể đẩy cả một tuyến truyện hay cả một thành phố về một cặp màu ở phòng màu. [[color-grading|Chỉnh màu]] số cũng sinh ra cặp bổ túc phổ biến nhất của thế kỷ 21: cam của da người và xanh mòng két của nền. Ngày nay phối bổ túc vừa là công cụ cơ bản, vừa là một thói quen bị phê bình vì lạm dụng.',
  milestones: [
    { year: '1810', text: 'Goethe xuất bản Lý thuyết màu sắc, mô tả hiện tượng ảnh dư màu bổ túc.' },
    { year: '1839', text: 'Chevreul công bố định luật tương phản đồng thời, nền tảng khoa học của phối màu bổ túc.' },
    { year: '1888', text: 'Van Gogh vẽ Quán cà phê đêm, dùng đỏ và lục để diễn tả những đam mê dữ dội của con người.' },
    { year: '1958', text: 'Vertigo xây hệ thống đỏ–lục làm xương sống ý nghĩa của bộ phim.' },
    { year: '2000', text: 'Traffic phân hai tuyến truyện bằng vàng và lam, chứng minh phối bổ túc có thể vận hành qua cú cắt.' },
    { year: '2001', text: 'Amélie đẩy cặp đỏ–lục lên toàn phim bằng chỉnh màu số, mở đầu thời kỳ bảng màu thiết kế ở DI.' },
  ],
  artistry:
    'Phối bổ túc là công cụ mạnh nhất và cũng thô nhất trong bảng màu của người làm phim. Nó hiệu quả vì nó khai thác trực tiếp cơ chế thị giác: mắt người bị kéo về nơi có tương phản màu lớn nhất. Những bộ phim dùng nó đáng nhớ đều gán cho mỗi màu một nghĩa và giữ nghĩa đó: đỏ và lục của Vertigo, vàng và lam của Traffic. Khi đó, màu không chỉ đẹp mà còn kể chuyện.\n\nGiới hạn của nó là sự lộ liễu. Một cặp bổ túc bão hoà, chia đều khung hình, dễ khiến phim trông như poster quảng cáo. Cặp cam–xanh mòng két lan khắp phim bom tấn từ giữa thập niên 2000 là minh hoạ rõ nhất cho việc một nguyên lý đúng có thể biến thành công thức đồng phục. Người dùng giỏi thường tiết chế: giảm bão hoà một bên, để màu nhấn xuất hiện hiếm hoi, hoặc cho cặp màu thay đổi theo hành trình nhân vật.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['tension', 'energy', 'romance', 'dreamlike'],
  related: [
    { id: 'analogous-color', note: 'Đối lập về tư duy: dùng các màu kề nhau để hài hoà thay vì các màu đối nhau để xung đột.' },
    { id: 'triadic-color', note: 'Mở rộng thành ba màu cách đều trên vòng màu, rực rỡ nhưng cân bằng hơn.' },
    { id: 'teal-and-orange', note: 'Cặp bổ túc cụ thể gắn với màu da, được công nghiệp hoá trong phim bom tấn thời DI.' },
    { id: 'color-symbolism', note: 'Phối bổ túc phát huy khi mỗi màu được gán một ý nghĩa nhất quán suốt phim.' },
    { id: 'color-grading', note: 'Phòng màu là nơi cặp bổ túc được tinh chỉnh, cân lại và áp cho toàn bộ phim.' },
    { id: 'colored-lighting', note: 'Hai nguồn sáng màu đối nhau là cách tạo cặp bổ túc ngay tại trường quay.' },
  ],
  references: [
    { title: 'If It\'s Purple, Someone\'s Gonna Die', author: 'Patti Bellantoni', year: 2005, kind: 'book', note: 'Phân tích tác động của màu trong phim, nhiều ví dụ về cặp màu đối lập.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Chương về màu trình bày tương phản và tương đồng của sắc độ.' },
    { title: 'Complementary colors', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Complementary_colors' },
  ],
} satisfies Technique;
