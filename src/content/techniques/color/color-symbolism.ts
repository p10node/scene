import type { Technique } from '../../types';

export default {
  id: 'color-symbolism',
  category: 'color',
  name: 'Color Symbolism',
  nameVi: 'Biểu tượng màu sắc',
  aliases: ['Color motif', 'Color coding', 'Mã màu', 'Ẩn dụ màu'],
  tagline: 'Một màu được lặp lại cho tới khi tự nó mang nghĩa: xanh lục là ảo ảnh, đỏ là cái chết đang tới gần.',
  definition:
    'Color symbolism (biểu tượng màu sắc) là việc gán cho một màu một ý nghĩa ổn định trong phạm vi bộ phim, rồi lặp lại và biến đổi màu đó để kể chuyện. Một nhân vật luôn gắn với màu xanh lục, một sắc đỏ chỉ xuất hiện khi thế giới siêu nhiên chạm vào đời thực, hay mỗi chương phim mang một màu chủ đạo: khán giả dần học được "từ vựng" ấy mà thường không nhận ra mình đang học.\n\nÝ nghĩa của màu không cố định từ trước. Đỏ có thể là đam mê, bạo lực, nguy hiểm hay may mắn tuỳ nền văn hoá và tuỳ bộ phim; chính bộ phim xác lập nghĩa qua sự lặp lại. Color symbolism khác [[color-grading]], vốn đặt tông màu chung cho cảnh, và khác các phối màu như [[complementary-color]], vốn lo sự hài hoà thị giác hơn là ý nghĩa.',
  purpose: [
    'Gắn nhân vật với một dấu hiệu thị giác: khán giả cảm nhận sự hiện diện và ảnh hưởng của một người ngay cả khi họ không có mặt trong khung.',
    'Báo trước và cài cắm: một màu lặp lại trước mỗi biến cố khiến khán giả dần bất an mỗi khi nó xuất hiện.',
    'Theo dõi hành trình nội tâm: màu đậm lên, nhạt đi hoặc biến mất cùng sự thay đổi của nhân vật.',
    'Tổ chức cấu trúc phim: mỗi chương, mỗi phiên bản sự thật hay mỗi thời kỳ mang một màu riêng, giúp khán giả định vị.',
    'Truyền tải chủ đề mà không cần lời thoại: màu nói về đam mê, tang tóc, tội lỗi trong khi nhân vật im lặng.',
  ],
  whenToUse: [
    'Phim có nhân vật trung tâm cần được nhận diện bằng một dấu hiệu lặp lại.',
    'Phim nhiều tuyến hoặc nhiều phiên bản sự thật cần phân biệt bằng mắt.',
    'Phim tâm lý, kinh dị cần cài cắm tín hiệu mà khán giả cảm nhận trước khi hiểu.',
    'Phim tác giả có chủ đề rõ ràng muốn lặp lại bằng hình ảnh thay vì lời thoại.',
    'Không nên áp từ điển màu có sẵn kiểu "đỏ là nguy hiểm" một cách máy móc: nghĩa phải do bộ phim xây dựng, nếu không sẽ thành minh hoạ.',
  ],
  howTo: [
    'Chọn 1–3 màu mang nghĩa và viết rõ nghĩa của từng màu dựa trên chủ đề và nhân vật của phim, không dựa trên bảng tra màu chung chung.',
    'Lập color script: một dải hình thu nhỏ của toàn phim theo từng cảnh, đánh dấu nơi màu xuất hiện, đậm nhất và biến mất. Đây là công cụ quen thuộc của các xưởng hoạt hình và áp dụng tốt cho phim người đóng.',
    'Giao cho thiết kế mỹ thuật và phục trang: màu mang nghĩa đi vào quần áo, đạo cụ, tường, xe cộ. Đồng thời loại nó khỏi những nơi không mang nghĩa, kể cả biển hiệu, xe đỗ ở hậu cảnh hay áo của diễn viên quần chúng.',
    'Dùng ánh sáng để mang màu vào đúng khoảnh khắc: đèn neon, đèn practical hay gel màu có thể phủ màu lên nhân vật khi cần, như ánh neon xanh lục trong Vertigo.',
    'Ở khâu grading, bảo vệ màu đích bằng qualifier và hạ bão hoà nhẹ các màu gần nó, để màu mang nghĩa luôn là màu nổi nhất trong khung.',
    'Để nghĩa biến đổi theo câu chuyện: màu gắn với hạnh phúc ở hồi một có thể thành dấu hiệu mất mát ở hồi ba. Một biểu tượng đứng yên dễ thành nhãn dán.',
    'Chiếu thử cho người chưa đọc kịch bản: nếu họ cảm thấy mà không gọi tên được hệ thống màu, mức độ thường là vừa phải; nếu họ chỉ ra ngay từ lần xem đầu, có thể nó đang quá lộ.',
  ],
  pitfalls: [
    'Màu đích xuất hiện tràn lan ngoài ý muốn, làm loãng nghĩa. Soát hậu cảnh, phục trang quần chúng và đạo cụ ở từng cảnh.',
    'Giải thích biểu tượng bằng lời thoại: khi nhân vật nói ra ý nghĩa của màu, phép ẩn dụ mất sức mạnh.',
    'Dùng nghĩa màu của một nền văn hoá cho khán giả thuộc nền văn hoá khác mà không xây dựng lại: màu trắng gắn với tang lễ ở nhiều nước châu Á nhưng gắn với đám cưới ở phương Tây.',
    'Quá nhiều màu mang nghĩa: vượt quá ba màu, khán giả không còn theo dõi được và hệ thống biến thành nhiễu.',
  ],
  specs: [
    { label: 'Số màu mang nghĩa', value: '1–3 màu cho một phim' },
    { label: 'Công cụ tiền kỳ', value: 'Color script, bảng màu nhân vật, bối cảnh, phục trang' },
    { label: 'Phương tiện mang màu', value: 'Phục trang, đạo cụ, bối cảnh, đèn practical, gel màu' },
    { label: 'Grading', value: 'Qualifier bảo vệ màu đích, đường cong hue vs saturation cho màu còn lại' },
  ],
  variants: [
    { name: 'Màu nhân vật', text: 'Một màu đi theo một người, như sắc xanh lục của Madeleine trong Vertigo, xuất hiện ở trang phục, xe và cả ánh đèn.' },
    { name: 'Màu tín hiệu', text: 'Một màu báo trước biến cố, như sắc đỏ xuất hiện mỗi khi thế giới người chết chạm vào cậu bé Cole trong The Sixth Sense.' },
    { name: 'Màu chương', text: 'Mỗi phần phim một màu chủ đạo, như các phiên bản câu chuyện trong Hero, giúp khán giả theo dõi cấu trúc bằng mắt.' },
    { name: 'Màu chủ đề', text: 'Một màu phủ cả bộ phim, gắn với chủ đề trung tâm, như xanh lam trong Three Colors: Blue hay đỏ trong Cries and Whispers.' },
    { name: 'Màu biến đổi', text: 'Nghĩa của màu thay đổi theo hành trình nhân vật: cùng một sắc màu mang nghĩa khác nhau ở đầu và cuối phim.' },
  ],
  examples: [
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene: `Scottie lần đầu thấy Madeleine trong nhà hàng Ernie's, chiếc khăn choàng xanh lục của cô nổi bật trên nền tường đỏ. Về sau, Judy bước ra từ phòng tắm khách sạn, đứng trong quầng sáng neon xanh lục từ biển hiệu bên ngoài, như bóng ma của Madeleine.`,
      why: 'Xanh lục trở thành dấu hiệu của ảo ảnh Madeleine mà Scottie ám ảnh tìm lại. Khi Judy được ánh xanh bao phủ, khán giả thấy ảo ảnh đã được tái tạo hoàn toàn, và cũng hiểu nó giả dối tới mức nào.',
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      director: 'Ingmar Bergman',
      craft: 'Quay phim: Sven Nykvist',
      scene:
        'Ba chị em và người hầu gái trong trang viên nơi Agnes đang hấp hối vì ung thư. Tường, thảm, rèm đều màu đỏ thẫm, và nhiều cảnh kết thúc bằng cú fade sang màu đỏ thay vì màu đen.',
      why: 'Màu đỏ bao trùm biến ngôi nhà thành một cơ thể sống, nơi đau đớn, ham muốn và cái chết không tách rời. Nykvist đoạt Oscar quay phim cho bộ phim này.',
    },
    {
      film: 'Three Colors: Blue',
      year: 1993,
      director: 'Krzysztof Kieślowski',
      craft: 'Quay phim: Sławomir Idziak',
      scene:
        'Julie mất chồng và con gái trong một tai nạn xe hơi. Màu xanh lam đi theo cô: chuỗi pha lê xanh mang theo từ căn phòng của con, ánh xanh của hồ bơi nơi cô bơi một mình trong đêm.',
      why: 'Màu xanh vừa là ký ức vừa là nỗi đau cô không thoát ra được. Trong bộ ba, mỗi phim gắn với một màu cờ Pháp và một lý tưởng; Blue gắn với tự do, thứ tự do đau đớn của người mất tất cả.',
    },
    {
      film: 'The Sixth Sense',
      year: 1999,
      director: 'M. Night Shyamalan',
      craft: 'Quay phim: Tak Fujimoto',
      scene:
        'Cole, cậu bé nhìn thấy người chết, và nhà tâm lý Malcolm. Màu đỏ hầu như vắng mặt trong phim, chỉ xuất hiện ở những thời điểm gắn với thế giới bên kia: quả bóng bay đỏ, nắm cửa đỏ, căn lều vải đỏ nơi Cole trốn.',
      why: 'Khán giả học được tín hiệu mà không ai giải thích. Khi biết sự thật ở cuối phim, họ có thể nhìn lại cả câu chuyện qua những lần màu đỏ xuất hiện.',
    },
    {
      film: 'Hero',
      year: 2002,
      director: 'Zhang Yimou',
      craft: 'Quay phim: Christopher Doyle',
      scene:
        'Vô Danh kể với Tần vương cách anh hạ ba thích khách. Mỗi phiên bản câu chuyện, kể cả phiên bản nhà vua tự suy đoán, mang một màu chủ đạo như đỏ, xanh lam, xanh lục, trắng, phủ lên phục trang, bối cảnh và ánh sáng.',
      why: 'Màu tách các lớp lời kể và sự thật, đồng thời cho mỗi phiên bản một cảm xúc riêng. Khán giả theo dõi một cấu trúc phức tạp chỉ bằng mắt.',
    },
  ],
  history: `Màu mang nghĩa từ lâu trước điện ảnh, trong hội hoạ tôn giáo, huy hiệu, sân khấu. Ở thời phim câm, các bản chiếu nhuộm màu đã có những quy ước khá phổ biến: xanh lam cho cảnh đêm, hổ phách cho nội cảnh có đèn, đỏ cho lửa cháy. Đó là biểu tượng màu ở cấp độ thô, gán cả một đoạn phim với một trạng thái.\n\nKhi Technicolor ba dải ra đời, màu trở thành thứ được thiết kế từng mảng. Natalie Kalmus, người đứng đầu bộ phận tư vấn màu của hãng, viết tiểu luận "Color Consciousness" (1935) về những liên tưởng cảm xúc của màu. Nhưng [[alfred-hitchcock|Hitchcock]] với Vertigo (1958) và Michelangelo Antonioni với Red Desert (1964), phim màu đầu tiên của ông, mới cho thấy màu có thể mang một nghĩa riêng do chính bộ phim xác lập; Antonioni nổi tiếng với việc cho sơn lại cả bối cảnh để bảng màu phản ánh tâm lý nhân vật.\n\nTừ thập niên 1970, các đạo diễn tác giả xây dựng hệ thống màu ngày càng chặt: [[ingmar-bergman|Ingmar Bergman]] phủ đỏ lên Cries and Whispers (1972), Krzysztof Kieślowski đặt tên bộ ba Three Colors (1993–1994) theo màu cờ Pháp, Trương Nghệ Mưu chia Hero (2002) thành những chương màu. Cuốn If It's Purple, Someone's Gonna Die (2005) của Patti Bellantoni hệ thống hoá các liên tưởng màu trong phim, và color script của xưởng hoạt hình trở thành công cụ quen thuộc của cả phim người đóng.`,
  milestones: [
    { year: '1910s–1920s', text: 'Bản chiếu phim câm nhuộm màu theo quy ước: xanh lam cho đêm, hổ phách cho nội cảnh, đỏ cho lửa.' },
    { year: '1935', text: 'Natalie Kalmus của Technicolor viết tiểu luận "Color Consciousness" về liên tưởng cảm xúc của màu.' },
    { year: '1958', text: 'Vertigo gắn sắc xanh lục với ảo ảnh Madeleine, một trong những hệ thống màu nhân vật kinh điển.' },
    { year: '1964', text: 'Red Desert, phim màu đầu tiên của Antonioni, dùng màu để diễn tả tâm lý bất ổn của nhân vật.' },
    { year: '1972', text: 'Cries and Whispers của Bergman phủ đỏ lên cả không gian và dùng fade sang đỏ.' },
    { year: '1993', text: 'Three Colors: Blue mở đầu bộ ba lấy màu cờ Pháp làm cấu trúc chủ đề.' },
    { year: '2002', text: 'Hero của Trương Nghệ Mưu chia các phiên bản câu chuyện thành những chương màu.' },
  ],
  artistry:
    'Biểu tượng màu là nơi điện ảnh gần với hội hoạ và thi ca nhất: một sắc màu, lặp lại đủ lâu, gánh được một ý nghĩa mà lời thoại không chạm tới. Sức mạnh của nó nằm ở chỗ khán giả cảm nhận trước khi hiểu. Màu xanh lục trong Vertigo hay màu đỏ trong The Sixth Sense hoạt động gần như vô thức trong lần xem đầu, rồi mở ra cả một tầng nghĩa ở lần xem lại.\n\nGiới hạn của kỹ thuật là nó rất dễ biến thành trò giải đố. Phê bình đại chúng thích đi tìm "ý nghĩa" của từng màu, và một số phim đáp lại bằng những hệ thống quá lộ, khiến màu chỉ còn là chú thích cho chủ đề. Những người dùng hay nhất, từ Hitchcock, Bergman tới [[wong-kar-wai|Vương Gia Vệ]], để màu vừa mang nghĩa vừa đẹp tự thân và luôn biến đổi, để khán giả không bao giờ đọc được nó như một bảng tra.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['mystery', 'revelation', 'romance', 'dread', 'melancholy'],
  related: [
    { id: 'color-grading', note: 'Đặt tông chung cho cảnh; biểu tượng màu chọn một sắc riêng để gánh nghĩa.' },
    { id: 'selective-color', note: 'Dạng cực đoan: tước màu khỏi mọi thứ để một màu mang nghĩa đứng một mình.' },
    { id: 'complementary-color', note: 'Giúp màu mang nghĩa nổi trên nền màu đối lập, như khăn xanh lục của Madeleine trên tường đỏ.' },
    { id: 'monochromatic-color', note: 'Khi một màu phủ cả cảnh hoặc cả chương, như các phần của Hero.' },
    { id: 'colored-lighting', note: 'Đưa màu biểu tượng vào đúng khoảnh khắc, như ánh neon xanh lục trong Vertigo.' },
    { id: 'technicolor', note: 'Thời kỳ màu bắt đầu được thiết kế từng mảng có chủ đích.' },
  ],
  references: [
    { title: `If It's Purple, Someone's Gonna Die`, author: 'Patti Bellantoni', year: 2005, kind: 'book', note: 'Hệ thống hoá liên tưởng tâm lý của từng màu qua nhiều phim.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Có chương về màu như một thành phần thị giác có thể kiểm soát và phát triển.' },
    { title: 'Color Consciousness', author: 'Natalie Kalmus', year: 1935, kind: 'article' },
    { title: 'Color symbolism', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Color_symbolism' },
  ],
} satisfies Technique;
