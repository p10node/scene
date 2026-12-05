import type { Technique } from '../../types';

export default {
  id: 'mirror-shot',
  category: 'framing',
  name: 'Mirror Shot',
  nameVi: 'Cảnh qua gương',
  aliases: ['Reflection shot', 'Cảnh phản chiếu', 'Mirror framing'],
  tagline: 'Nhân vật hiện ra trong gương, cửa kính, mặt nước: một khung hình chứa cả người thật lẫn hình ảnh của họ.',
  definition:
    'Mirror shot (cảnh qua gương) là khung hình trong đó nhân vật, hoặc một phần không gian, được nhìn thấy qua hình phản chiếu trên gương, cửa kính, mặt nước, màn hình tắt hay bất kỳ bề mặt bóng nào. Có khi khung chỉ chứa hình phản chiếu; có khi người thật và ảnh của họ cùng xuất hiện, tạo thành hai phiên bản của một nhân vật trong một khung. Gương cũng cho phép thấy những gì ở sau lưng máy hoặc ngoài khung mà không cần cắt.\n\nCảnh qua gương là một dạng [[frame-within-frame|khung trong khung]], nhưng khung phụ không mở ra không gian mới mà nhân đôi không gian cũ. Nó khác [[point-of-view|cảnh điểm nhìn]]: nhân vật soi gương không nhìn bằng mắt khán giả, mà khán giả thấy nhân vật đang nhìn chính mình. Khi nhân vật nói với hình ảnh của mình trong gương, ánh mắt họ thường hướng sát ống kính, một họ hàng gần của [[direct-address]].',
  purpose: [
    'Phơi bày nội tâm chia đôi: hai phiên bản của một người trong cùng khung gợi danh tính rạn vỡ, bản ngã thứ hai, con người mà nhân vật muốn trở thành hoặc sợ trở thành.',
    'Tự vấn: nhân vật nhìn vào gương là khoảnh khắc tự đánh giá, chuẩn bị, tập dượt, hoặc không còn nhận ra chính mình.',
    'Mở rộng không gian: gương cho thấy cánh cửa sau lưng, người bước vào, vật bị giấu, tạo bất ngờ hoặc phát lộ mà không cần cắt.',
    'Gây bất an: hình phản chiếu không khớp, bị vỡ, bị nhân lên vô tận làm thế giới phim trở nên không đáng tin.',
    'Nói về sự phù phiếm và cái nhìn: gương gắn với trang điểm, ngắm nghía, với việc bị nhìn và tự nhìn mình như một đối tượng.',
  ],
  whenToUse: [
    'Khoảnh khắc nhân vật đối diện chính mình: quyết định, thú nhận, khủng hoảng danh tính.',
    'Cảnh chuẩn bị trước sự kiện lớn: trang điểm, mặc đồ, tập nói, tập rút súng.',
    'Phim tâm lý, kinh dị cần người song trùng, ảo giác hoặc thứ gì đó xuất hiện sau lưng nhân vật.',
    'Khi muốn có hai thông tin trong một khung mà không cắt: nhân vật ở tiền cảnh và người đang tiến lại phía sau.',
    'Tránh dùng cảnh soi gương chỉ để giới thiệu ngoại hình nhân vật; đó là sáo ngữ quen thuộc của kịch bản non tay.',
  ],
  howTo: [
    'Tính góc phản xạ trước: góc tới bằng góc phản xạ, nên máy phải đứng lệch khỏi trục vuông góc với mặt gương để không thấy chính nó. Đứng chéo 20–40 độ so với trục đó là điểm khởi đầu.',
    'Vẽ sơ đồ máy, diễn viên và gương trên giấy hoặc bằng ứng dụng mô phỏng; nghiêng hoặc xoay gương vài độ thường dễ hơn dời máy.',
    'Lấy nét theo tổng quãng đường ánh sáng: máy cách gương 1 m, diễn viên cách gương 1,5 m thì nét đặt ở khoảng 2,5 m, không phải ở mặt gương.',
    'Che lộ: người quay mặc đồ đen, dùng vải đen hoặc cờ che quanh máy, che đèn báo ghi hình; với gương lớn phải kiểm tra cả những góc phản chiếu ở rìa khung.',
    'Gương giả: tháo mặt kính và cho một diễn viên đóng thế bắt chước động tác ở phía bên kia khung, hoặc dựng hai nửa phòng đối xứng; đây là cách cổ điển để đặt máy ngay chính diện "gương".',
    'Gương bán phản (beam splitter) cho phép quay xuyên qua gương; khi không còn cách nào khác, kỹ xảo số xoá máy và ê-kíp khỏi hình phản chiếu ở hậu kỳ.',
    'Phương án ít tiền: dùng cửa kính, mặt bàn bóng, vũng nước, màn hình điện thoại tắt; bề mặt phản chiếu mờ dễ giấu máy hơn gương thật.',
  ],
  pitfalls: [
    'Lộ máy, đèn hoặc người quay trong gương. Duyệt khung ở mọi vị trí diễn viên đi qua, không chỉ ở điểm đứng cuối.',
    'Mất nét vì lấy nét vào mặt gương thay vì khoảng cách tới hình phản chiếu.',
    'Hình ảnh bị đảo trái phải làm sai chi tiết liên tục như chữ in, ngôi tóc, tay cầm đồ vật.',
    'Dùng gương như ẩn dụ quá lộ: nhân vật mâu thuẫn nội tâm soi vào gương vỡ là hình ảnh đã thành sáo.',
  ],
  specs: [
    { label: 'Góc máy so với gương', value: 'Lệch 20–40 độ so với trục vuông góc' },
    { label: 'Khoảng cách lấy nét', value: 'Máy tới gương cộng gương tới chủ thể' },
    { label: 'Thiết bị', value: 'Vải đen, cờ che, gương xoay được; tuỳ chọn gương bán phản' },
    { label: 'Hậu kỳ', value: 'Xoá máy và ê-kíp khỏi hình phản chiếu khi cần' },
  ],
  variants: [
    {
      name: 'Soi gương',
      text: 'Nhân vật nhìn vào gương, thường ở cận hoặc trung cận, hình phản chiếu là chủ thể chính. Dạng phổ biến nhất.',
    },
    {
      name: 'Người và bóng',
      text: 'Người thật và hình phản chiếu cùng ở trong khung, nhấn mạnh sự nhân đôi và khoảng cách giữa hai phiên bản.',
    },
    {
      name: 'Gương phát lộ',
      text: 'Gương cho thấy thứ ở sau lưng nhân vật hoặc ngoài khung, tạo bất ngờ ngay trong cùng một cú máy.',
    },
    {
      name: 'Phòng gương',
      text: 'Nhiều gương phản chiếu lẫn nhau, nhân hình ảnh lên vô số lần, gợi mê cung và mất phương hướng.',
    },
    {
      name: 'Gương giả',
      text: 'Không có gương thật; một diễn viên đóng thế hoặc bối cảnh đối xứng tạo ảo giác phản chiếu, cho phép đặt máy chính diện.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Sau khi Susan bỏ đi, Kane già nua bước qua hành lang lâu đài Xanadu giữa hai tấm gương đặt đối diện; hình ảnh ông nhân lên thành một dãy dài vô tận lùi vào bóng tối.',
      why: 'Kane chỉ còn lại những phiên bản của chính mình. Hình ảnh vô tận mà trống rỗng phản ánh câu hỏi xuyên suốt phim: không ai, kể cả Kane, nắm được con người thật của ông.',
    },
    {
      film: 'The Lady from Shanghai',
      year: 1947,
      director: 'Orson Welles',
      craft: 'Quay phim: Charles Lawton Jr.',
      scene:
        'Cảnh kết trong nhà gương ở khu vui chơi: Elsa và chồng cô, Arthur Bannister, bắn nhau giữa hàng chục hình phản chiếu, mỗi phát đạn làm vỡ một mảng gương, trong khi Michael đứng kẹt ở giữa.',
      why: 'Không ai biết đâu là người thật, đâu là ảnh, đúng như cả câu chuyện lừa lọc của phim. Khi gương vỡ hết, những lớp mặt nạ cũng vỡ theo.',
    },
    {
      film: 'Cléo from 5 to 7',
      year: 1962,
      director: 'Agnès Varda',
      craft: 'Quay phim: Jean Rabier',
      scene:
        'Cô ca sĩ Cléo chờ kết quả xét nghiệm, đi qua Paris và liên tục soi mình vào gương: trong cửa hàng mũ, ở quán cà phê, trong căn hộ của mình.',
      why: 'Gương là nơi Cléo xác nhận mình là một hình ảnh đẹp để người khác ngắm. Khi nỗi sợ cái chết lớn dần, cô bắt đầu rời mắt khỏi gương để nhìn thế giới, và phim đo hành trình đó bằng chính những lần soi gương.',
    },
    {
      film: 'Taxi Driver',
      year: 1976,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Michael Chapman',
      scene:
        'Travis Bickle đứng một mình trong căn hộ, tập rút khẩu súng giấu trong tay áo trước gương và gây sự với hình ảnh của chính mình như với một kẻ thù tưởng tượng.',
      why: 'Đối thủ duy nhất của Travis là chính anh ta. Gương cho thấy một người cô độc đang tự dựng nên một bản thân mới, nguy hiểm, và khán giả thấy cả hai phiên bản cùng lúc.',
    },
    {
      film: 'Contact',
      year: 1997,
      director: 'Robert Zemeckis',
      craft: 'Quay phim: Don Burgess',
      scene:
        'Cô bé Ellie thấy cha gục xuống, chạy lên cầu thang tới tủ thuốc. Máy chạy theo cô liền một mạch, và cuối cú máy mới lộ ra rằng tất cả đang được nhìn qua tấm gương trên cửa tủ thuốc.',
      why: 'Cú máy liền mạch kéo dài vài giây hoảng loạn của đứa trẻ, và hình ảnh trong gương khép lại khoảnh khắc Ellie mất cha. Kỹ xảo số cho phép một chuyển động mà gương thật không bao giờ cho phép.',
    },
    {
      film: 'Black Swan',
      year: 2010,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Matthew Libatique',
      scene:
        'Nina tập múa trong phòng tập phủ gương và ngồi trước gương phòng thay đồ; dần dần hình phản chiếu của cô bắt đầu cử động lệch khỏi cô, chậm hơn hoặc làm điều cô không làm.',
      why: 'Gương là công cụ hằng ngày của vũ công, nên phim không cần bịa cớ để đặt chúng khắp nơi. Khi hình phản chiếu tách khỏi người thật, khán giả thấy danh tính Nina rạn vỡ trước khi cô nhận ra.',
    },
  ],
  history:
    'Gương có mặt trong hội hoạ châu Âu từ lâu trước điện ảnh như một cách mở rộng không gian và gài thêm nghĩa: tấm gương lồi trong The Arnolfini Portrait (1434) của Jan van Eyck phản chiếu những người đứng ngoài tranh, Las Meninas (1656) của Velázquez đặt nhà vua và hoàng hậu vào tấm gương cuối phòng. Điện ảnh tiếp nhận cả hai chức năng đó.\n\nPhim câm Đức sớm gắn gương với người song trùng: trong The Student of Prague (1913), chàng sinh viên bán hình phản chiếu của mình và hình ảnh ấy bước ra sống đời riêng, một chủ đề mà [[german-expressionism|Chủ nghĩa biểu hiện Đức]] tiếp tục khai thác. Phim hài thì biết dùng gương mà không cần gương: màn bắt chước qua khung gương trống trong Duck Soup (1933) của anh em Marx là ví dụ kinh điển của gương giả.\n\n[[orson-welles|Orson Welles]] đưa cảnh qua gương lên tầm biểu tượng với dãy gương vô tận trong Citizen Kane (1941) và cuộc đấu súng trong nhà gương của The Lady from Shanghai (1947). Từ thập niên 1970, gương thành nơi những nhân vật cô độc tự dựng lại bản thân, như Travis Bickle của [[martin-scorsese|Scorsese]]. Từ cuối thập niên 1990, kỹ xảo số, với những cảnh như trong Contact (1997), xoá dần giới hạn vật lý của gương: máy có thể đứng chính diện, đi xuyên qua gương, và hình phản chiếu có thể hành động độc lập như trong Black Swan (2010).',
  milestones: [
    { year: '1913', text: 'The Student of Prague biến hình phản chiếu thành người song trùng có đời sống riêng.' },
    { year: '1933', text: 'Duck Soup dựng màn gương giả kinh điển, không có tấm gương nào trong khung.' },
    { year: '1941', text: 'Citizen Kane nhân Kane lên vô tận giữa hai tấm gương đối diện ở Xanadu.' },
    { year: '1947', text: 'The Lady from Shanghai kết phim bằng cuộc đấu súng trong nhà gương.' },
    { year: '1976', text: 'Taxi Driver để Travis Bickle đối thoại với chính mình trước gương.' },
    { year: '1997', text: 'Contact dùng kỹ xảo số để hé lộ một cú máy dài thực chất là hình trong gương.' },
    { year: '2010', text: 'Black Swan cho hình phản chiếu cử động độc lập với nhân vật.' },
  ],
  artistry:
    'Gương là đạo cụ hiếm hoi mang sẵn ý nghĩa trong chính cấu tạo của nó: nó nhân đôi, đảo ngược, và cho thấy thứ ta không nhìn thẳng được. Vì thế cảnh qua gương là lối tắt mạnh nhất để nói về danh tính, sự tự ý thức và tính hai mặt mà không cần lời. Những người dùng hay nhất, như Welles hay Varda, biến gương thành cấu trúc của cả bộ phim chứ không chỉ một khoảnh khắc, và để mỗi lần soi gương nói thêm một điều mới về nhân vật.\n\nChính vì mang sẵn ý nghĩa, gương cũng dễ thành sáo bậc nhất. Nhân vật khủng hoảng nhìn vào gương, gương vỡ khi danh tính vỡ, bóng ma hiện ra sau lưng khi cửa tủ thuốc đóng lại: những hình ảnh này lặp lại đến mức khán giả đoán trước được. Cảnh qua gương giá trị nhất khi nó vừa có nghĩa vừa giải quyết một bài toán dàn cảnh, như đặt hai người vào một khung hay mở ra không gian sau lưng nhân vật, chứ không chỉ để tuyên bố một ẩn dụ.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 3, cost: 2 },
  moods: ['unease', 'subjectivity', 'mystery', 'isolation', 'revelation'],
  related: [
    { id: 'frame-within-frame', note: 'Gương là một khung phụ, nhưng nhân đôi không gian cũ thay vì mở ra không gian mới.' },
    { id: 'point-of-view', note: 'Dễ nhầm: cảnh qua gương cho thấy nhân vật nhìn chính mình, không phải thứ nhân vật nhìn.' },
    { id: 'direct-address', note: 'Nói với gương thường đưa ánh mắt diễn viên sát ống kính, gần với nhìn thẳng khán giả.' },
    { id: 'superimposition', note: 'Phản chiếu trên kính trong suốt tạo hai lớp hình chồng lên nhau ngay trong máy, như một chồng hình tự nhiên.' },
    { id: 'single-shot', note: 'Cảnh soi gương biến khung một người thành hai phiên bản của cùng một nhân vật.' },
    { id: 'deep-focus', note: 'Gương và tiêu cự sâu cùng giúp đặt nhiều lớp thông tin vào một khung mà không cần cắt.' },
  ],
  references: [
    { title: 'Cinematic Storytelling', author: 'Jennifer Van Sijll', year: 2005, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Lady from Shanghai', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/The_Lady_from_Shanghai', note: 'Phim có cảnh đấu súng trong nhà gương nổi tiếng.' },
  ],
} satisfies Technique;
