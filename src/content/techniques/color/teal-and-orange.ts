import type { Technique } from '../../types';

export default {
  id: 'teal-and-orange',
  category: 'color',
  name: 'Teal and Orange',
  nameVi: 'Xanh mòng két và cam',
  aliases: ['Orange and teal', 'Orange-teal look', 'Blockbuster look', 'Xanh ngọc và cam'],
  tagline: 'Da người ngả cam đồng, bầu trời, bóng tối và kính ngả xanh mòng két: công thức màu quen thuộc nhất của phim bom tấn thời kỹ thuật số.',
  definition:
    'Teal and orange là một look chỉnh màu đẩy vùng da người và vùng sáng về cam ấm, còn vùng tối, nền, bầu trời, mặt nước về xanh mòng két (teal, một sắc cyan pha lục lam). Lý do nằm ở sinh học: da người thuộc mọi sắc tộc đều nằm quanh vùng cam trên vectorscope, và màu đối diện với cam trên vòng màu chính là teal. Đẩy nền về teal là cách nhanh nhất để gương mặt diễn viên nổi bật trong mọi khung hình.\n\nVề bản chất, đây là một trường hợp cụ thể của [[complementary-color|phối màu bổ túc]], nhưng khác ở chỗ cặp màu được quyết định bởi màu da chứ không bởi câu chuyện, và được áp gần như tự động bằng công cụ tách tông của [[color-grading|chỉnh màu]] số. Nó cũng khác sự tương phản ấm lạnh tự nhiên của [[color-temperature|nhiệt độ màu]] ở mức độ: teal ở đây thường bão hoà và lệch về lục hơn ánh trời thật.',
  purpose: [
    'Đẩy diễn viên ra khỏi nền: da cam trên nền teal là tương phản màu cực đại, gương mặt luôn là thứ nổi nhất trong khung.',
    'Tạo cảm giác "điện ảnh" thương mại: khán giả đã quen look này từ trailer và phim bom tấn, nên nó lập tức báo hiệu một sản phẩm lớn, hoành tráng.',
    'Dễ đọc ở nhịp dựng nhanh: chỉ hai họ màu, ít nhiễu, mắt bắt chủ thể ngay trong những shot dài vài khung hình.',
    'Cường điệu một tương phản có thật: nắng vàng và bóng râm xanh, đèn tungsten trong nhà và trời chạng vạng ngoài cửa sổ vốn đã là một cặp ấm lạnh.',
  ],
  whenToUse: [
    'Phim hành động, phiêu lưu, khoa học viễn tưởng cần hình ảnh rực và dễ đọc.',
    'Bối cảnh vốn có cặp màu: sa mạc dưới trời xanh, bãi biển lúc hoàng hôn, đèn natri cam giữa đêm thành phố.',
    'Cảnh hành động dựng nhanh, nơi chủ thể cần được nhận ra trong tích tắc.',
    'Quảng cáo, trailer, video thương mại muốn vẻ ngoài quen thuộc của điện ảnh lớn.',
    'Không nên áp mặc định cho mọi phim, nhất là chính kịch tinh tế: da cam cháy và nước xanh như hồ bơi khiến phim nhanh cũ.',
  ],
  howTo: [
    'Chuẩn bị từ trường quay: mỹ thuật và phục trang tránh để lục, tím, đỏ bão hoà lẫn vào khung; chọn bối cảnh có nền lạnh như kính, biển, trời, bê tông và nguồn sáng ấm như tungsten, hoàng hôn.',
    'Ánh sáng tạo sẵn cặp màu: key ấm, ví dụ đèn ngày gắn gel CTO 1/4–1/2, chiếu lên da; fill, nền và ambient lạnh hơn bằng ánh ngày hoặc gel CTB. Đặt cân bằng trắng máy ở giữa hai nguồn.',
    'Ở phòng màu, cân trung tính trước bằng primary: điểm đen, điểm trắng, khử ám màu. Không áp look lên chất liệu chưa cân.',
    'Tách tông: đẩy lift hoặc vùng tối về phía teal, đẩy gain hoặc vùng sáng về phía cam, dùng log wheels để giới hạn vùng ảnh hưởng. Da thường nằm ở vùng trung và sáng nên tự nhiên ngả ấm.',
    'Tinh chỉnh sắc độ: hue vs hue kéo lục và lam về teal, hue vs saturation giảm các màu nằm ngoài cặp. Kiểm tra vectorscope: hai cụm màu nên nằm ở hai phía đối nhau.',
    'Bảo vệ da: dùng qualifier tách da, giữ da trên skin tone line và không để cam quá bão hoà. Da phải trông ấm, không được trông như bị rám nắng nhân tạo.',
    'Điều chỉnh cường độ: giảm độ mạnh của node look cho tới khi khán giả cảm thấy sự ấm lạnh mà không nhìn thấy công thức. Xem lại cả phim liền mạch để tránh lệch giữa các cảnh.',
  ],
  pitfalls: [
    'Da cam cháy như rám nắng nhân tạo: kéo bão hoà vùng da xuống và kiểm tra trên vectorscope sau mỗi lần chỉnh look.',
    'Mọi thứ không phải da đều thành teal, kể cả cây cỏ, quần áo, đồ vật: thế giới mất màu và trông nhân tạo. Giữ lại một phần sắc độ gốc.',
    'Áp look lên mọi cảnh bất kể bối cảnh: một bữa ăn tối ấm cúng cũng ngả xanh lạnh ở vùng tối. Mỗi cảnh cần được đánh giá riêng.',
    'Chạy theo mốt: look này gắn chặt với một giai đoạn của phim bom tấn, dùng thiếu lý do khiến phim trông như sản phẩm sao chép.',
  ],
  specs: [
    { label: 'Vùng tối và nền', value: 'Teal, cyan pha lục lam, khoảng 180–200° trên vòng hue, gần đối diện cam' },
    { label: 'Vùng sáng và da', value: 'Cam, khoảng 30° trên vòng hue' },
    { label: 'Công cụ', value: 'Log/color wheels, hue vs hue, hue vs sat, qualifier' },
    { label: 'Tiền đề', value: 'Da người nằm quanh vùng cam trên vectorscope' },
  ],
  variants: [
    {
      name: 'Bản tinh tế',
      text: 'Tách tông nhẹ, teal chỉ phảng phất trong bóng tối, cam chỉ làm ấm da. Khán giả cảm thấy hình ảnh có chiều sâu màu mà không nhận ra công thức.',
    },
    {
      name: 'Bản cường điệu',
      text: 'Cả khung chỉ còn hai họ màu bão hoà, da cam đồng, mọi thứ còn lại xanh mòng két. Gắn với phim hành động của Michael Bay và nhiều phim bom tấn giữa thập niên 2000.',
    },
    {
      name: 'Bản có động cơ',
      text: 'Cặp màu xuất phát từ nguồn sáng thật trong bối cảnh: đèn đường natri và trời đêm, lửa trại và ánh trăng, cát sa mạc và bầu trời. Look dựa vào thực tế và chỉ được khuếch đại ở phòng màu.',
    },
  ],
  examples: [
    {
      film: 'Bad Boys II',
      year: 2003,
      director: 'Michael Bay',
      scene:
        'Hai cảnh sát Mike và Marcus lao qua Miami trong các cảnh rượt đuổi và đấu súng. Da diễn viên ngả cam nâu, bầu trời, mặt biển, kính xe và bóng tối ngả xanh mòng két.',
      why: 'Đây thường được nhắc tới như một trong những phim định hình look này trong thời DI. Cặp màu làm nổi diễn viên giữa những pha hành động hỗn loạn và tạo cảm giác bóng bẩy, đắt tiền, đúng chất phim của Michael Bay.',
    },
    {
      film: 'Transformers',
      year: 2007,
      director: 'Michael Bay',
      craft: 'Quay phim: Mitchell Amundsen',
      scene:
        'Từ cuộc tấn công vào căn cứ quân sự ở sa mạc Qatar tới trận chiến cuối cùng ở Mission City, các cảnh hành động đều mang cùng công thức: da người cam đồng dưới nắng xiên, bầu trời, khói và kim loại ngả teal.',
      why: 'Trong những khung hình chật kín robot kim loại và hiệu ứng, cặp màu giữ con người nổi bật. Phim trở thành biểu tượng của look teal and orange và cũng là mục tiêu chính của những lời chỉ trích sau đó.',
    },
    {
      film: 'Hugo',
      year: 2011,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Hugo luồn lách trong ga tàu Paris thập niên 1930: bên trong là ánh đèn vàng cam ấm áp của sảnh ga và các cửa hàng, bên ngoài là thành phố tuyết phủ trong sắc xanh mòng két lạnh.',
      why: 'Richardson kể rằng thử nghiệm cho thấy trộn ánh sáng ấm với lạnh, kể cả đèn tungsten dán gel xanh trên trần, tạo chiều sâu 3D rõ hơn hẳn một tông màu duy nhất. Cặp màu vì thế phục vụ một bảng màu cổ tích hơn là một công thức hành động: hơi ấm của ga tàu là nơi trú ẩn của cậu bé mồ côi, cái lạnh bên ngoài là thế giới cậu chưa thuộc về.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Quay phim: John Seale; chỉnh màu: Eric Whipp',
      scene:
        'Đoàn xe chiến của Immortan Joe đuổi theo cỗ xe bồn của Furiosa qua sa mạc: cát cam rực trải dài dưới bầu trời xanh mòng két bão hoà, bụi bốc lên thành những cột cam.',
      why: 'Miller đẩy cặp màu tới cực độ thay vì giấu nó, biến công thức bị chê là nhàm thành một phong cách có chủ ý. Bối cảnh sa mạc và bầu trời cho look một động cơ tự nhiên, khiến nó trông như thiên nhiên được phóng đại chứ không như một lớp phủ.',
    },
  ],
  history:
    'Tương phản giữa ấm và lạnh có trong tự nhiên từ trước khi có điện ảnh: nắng trực tiếp vàng, bóng râm được bầu trời xanh chiếu sáng nên ngả lam. Thời phim nhựa, quay phim tạo cặp ấm lạnh bằng ánh sáng: đèn tungsten trong nhà và ánh ngày ngoài cửa sổ, ánh lửa và ánh trăng. Nhưng phòng lab chỉ có thể đẩy cả khung về một hướng, nên không thể tách riêng da và nền.\n\nDigital intermediate thay đổi điều đó. Sau O Brother, Where Art Thou? (2000), phim Hollywood đầu tiên chỉnh màu số toàn bộ, DI nhanh chóng trở thành quy trình mặc định. Các công cụ như lift, gamma, gain, qualifier và hue curves cho phép đẩy vùng tối một hướng, vùng sáng một hướng khác chỉ trong vài thao tác. Phim hành động giữa thập niên 2000, tiêu biểu là các phim của Michael Bay như Bad Boys II (2003) và Transformers (2007), đẩy cặp cam–teal tới mức bão hoà cao.\n\nKhoảng năm 2010, look này lan rộng tới mức trở thành đề tài châm biếm: các bài viết, ảnh so sánh poster và trailer lan truyền trên mạng, chỉ ra hàng loạt phim bom tấn cùng chung một bảng màu. Các phim sau đó phản ứng theo hai hướng: tiết chế, hoặc như Mad Max: Fury Road (2015) chủ động đẩy look tới cực độ cho tới khi nó thành phong cách. Khi các gói LUT bán trực tuyến và DaVinci Resolve miễn phí phổ biến, teal and orange tràn sang video YouTube, đám cưới và quảng cáo, trở thành look mặc định của vô số người làm phim nghiệp dư.',
  milestones: [
    { year: '2000', text: 'O Brother, Where Art Thou? mở đầu kỷ nguyên DI, cho phép tách tông riêng vùng sáng và vùng tối trên toàn phim.' },
    { year: '2003', text: 'Bad Boys II đẩy cặp cam–teal lên mức bão hoà cao trong phim hành động thương mại.' },
    { year: '2007', text: 'Transformers trở thành biểu tượng của look teal and orange trong phim bom tấn.' },
    { year: 'Khoảng 2010', text: 'Các bài viết và ảnh so sánh poster lan truyền trên mạng, chỉ trích sự đồng phục màu sắc của phim Hollywood.' },
    { year: '2015', text: 'Mad Max: Fury Road đẩy cặp màu tới cực độ, biến công thức thành phong cách có chủ ý.' },
    { year: '2010s', text: 'Gói LUT trực tuyến và phần mềm chỉnh màu miễn phí đưa look này tới video nghiệp dư, đám cưới và quảng cáo.' },
  ],
  artistry:
    'Teal and orange đứng trên một nguyên lý thị giác đúng: da người là màu ấm, và đặt nó trên nền màu đối diện là cách hiệu quả nhất để giữ mắt khán giả trên gương mặt. Ở mức tốt nhất, như trong Hugo hay Fury Road, cặp màu có động cơ từ bối cảnh và mang ý nghĩa: hơi ấm và cái lạnh, cát và trời. Khán giả cảm nhận sự rực rỡ mà không nghĩ đến công thức.\n\nNhưng không look nào bị chỉ trích nhiều bằng nó trong thời kỹ thuật số. Giới phê bình và chính người trong nghề coi nó là biểu tượng của sự đồng phục hoá hình ảnh: mọi phim bom tấn trông như nhau, mọi bầu trời đều cùng một sắc xanh, mọi làn da đều cùng một sắc cam. Vấn đề không nằm ở cặp màu mà ở việc áp nó vô điều kiện, như một nút bấm thay cho quyết định thẩm mỹ. Thước đo vẫn như với mọi look khác: nếu bỏ nó đi mà cảnh phim không mất ý nghĩa, look đang chỉ là lớp trang điểm.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['energy', 'power', 'awe', 'tension'],
  related: [
    { id: 'complementary-color', note: 'Nguyên lý gốc: teal and orange là một cặp bổ túc cụ thể, được chọn theo màu da.' },
    { id: 'color-grading', note: 'Look này là sản phẩm trực tiếp của công cụ tách tông và hue curves trong chỉnh màu số.' },
    { id: 'color-temperature', note: 'Tương phản ấm lạnh của nguồn sáng tự nhiên là động cơ thực tế mà look này khuếch đại.' },
    { id: 'colored-lighting', note: 'Có thể tạo cặp màu ngay tại trường quay bằng gel CTO và CTB thay vì chỉ ở phòng màu.' },
    { id: 'magic-hour', note: 'Giờ vàng cho sẵn da ấm dưới nắng xiên và bóng xanh của bầu trời, phiên bản tự nhiên của look này.' },
  ],
  references: [
    { title: 'Color Correction Handbook: Professional Techniques for Video and Cinema', author: 'Alexis Van Hurkman', year: 2013, kind: 'book', note: 'Giải thích vị trí màu da trên vectorscope và kỹ thuật tách tông.' },
    { title: 'If It\'s Purple, Someone\'s Gonna Die', author: 'Patti Bellantoni', year: 2005, kind: 'book' },
    { title: 'Digital intermediate', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Digital_intermediate' },
  ],
} satisfies Technique;
