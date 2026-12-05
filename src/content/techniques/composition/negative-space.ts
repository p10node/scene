import type { Technique } from '../../types';

export default {
  id: 'negative-space',
  category: 'composition',
  name: 'Negative Space',
  nameVi: 'Không gian âm',
  aliases: ['Khoảng trống', 'Khoảng âm', 'Empty space', 'Lưu bạch', 'Ma'],
  tagline: 'Phần lớn khung hình để trống, bầu trời, bức tường, bóng tối hay mặt nước, và chính khoảng trống ấy nói thay nhân vật.',
  definition:
    'Không gian âm là phần khung hình không chứa chủ thể: một mảng trời, tường trơn, sàn, sương mù, bóng tối, hoặc một vùng mất nét đồng nhất. Trong bố cục dùng không gian âm, phần này chiếm diện tích áp đảo, thường từ hai phần ba khung trở lên, còn chủ thể (không gian dương) bị thu nhỏ hoặc dồn về một góc, một mép.\n\nKhoảng trống ở đây không phải là chỗ thừa mà là một khối có trọng lượng thị giác, có hình dạng và sắc độ được tính toán. Nó khác [[headroom-lead-room]] thông thường ở mức độ: khoảng trống vượt xa nhu cầu cân bằng và trở thành nội dung của khung. Nó cũng khác [[frame-within-frame]]: thay vì vây nhân vật bằng đồ vật, nó bỏ nhân vật lại giữa sự trống trải.',
  purpose: [
    'Thể hiện cô độc: một người nhỏ giữa khung trống cho khán giả thấy ngay khoảng cách giữa họ và mọi người, mọi thứ khác.',
    'Tạo sức ép vô hình: khoảng trống lớn phía trên hoặc phía sau nhân vật đè lên họ như định chế, đức tin, quá khứ hoặc một mối đe doạ chưa lộ diện.',
    'Dành chỗ cho điều vắng mặt: nửa khung trống cạnh một người gợi tới người lẽ ra phải ở đó.',
    'Làm dịu và làm chậm: ít thông tin trong khung cho mắt nghỉ, hợp với nhịp chiêm nghiệm.',
    'Tạo hồi hộp: khoảng tối hoặc khoảng trống sau lưng nhân vật khiến khán giả chờ thứ gì đó lấp vào.',
    'Nhấn mạnh quy mô: khoảng trống mênh mông của sa mạc, đại dương, vũ trụ làm con người nhỏ lại mà không cần lời bình.',
  ],
  whenToUse: [
    'Sau một mất mát: nhân vật một mình trong căn phòng, khoảng trống chiếm chỗ của người đã đi.',
    'Nhân vật đối diện một thế lực lớn hơn mình: nhà thờ, toà án, thiên nhiên, khoảng không.',
    'Cảnh kinh dị và giật gân cần khán giả tự tưởng tượng điều nấp trong vùng trống.',
    'Phim tối giản, phim chậm, nơi mỗi khung hình cần thời gian để nhìn.',
    'Khoảnh khắc lặng trước hoặc sau cao trào, để cảm xúc lắng xuống.',
    'Không nên dùng khi cảnh cần thông tin và nhịp nhanh: khung trống sẽ bị đọc là chậm và trống rỗng.',
  ],
  howTo: [
    'Tìm một mặt nền sạch: tường trơn, trời không mây hoặc mây đều, mặt nước, cánh đồng, bãi đỗ xe vắng. Dọn mọi vật lặt vặt khỏi vùng định để trống.',
    'Lùi máy xa hoặc dùng ống rộng 24–35mm để chủ thể chỉ chiếm 5–20% diện tích khung. Với cận cảnh, giữ cỡ người nhưng tilt hoặc pan để dồn họ về mép và mở khoảng trống.',
    'Quyết định khoảng trống nằm ở đâu: phía trên đầu gợi sức ép từ trên, phía sau gáy gợi bất an, phía trước mặt gợi chờ đợi, bao quanh gợi lạc lõng.',
    'Giữ khoảng trống đồng nhất về sắc độ và màu. Đo sáng để nó không cháy trắng hoặc đen đặc trừ khi cố ý; chênh với chủ thể 1–2 stop là đủ để tách.',
    'Đặt chủ thể tại nơi có tương phản cao nhất với nền: áo tối trên tường sáng, gương mặt được chiếu trên nền tối. Chủ thể nhỏ nhưng phải đọc được ngay.',
    'Giữ khung đủ lâu, thường từ 5–10 giây trở lên và hạn chế chuyển động máy, để khán giả kịp cảm nhận sự trống trải.',
    'Phương án ít tiền: quay ngược lên trời từ góc thấp, dùng một bức tường sơn trơn, hoặc mở khẩu lớn với ống tele để nền nhoè thành một mảng màu.',
  ],
  pitfalls: [
    'Khoảng trống có rác thị giác: ổ điện, biển báo, vệt bẩn, đám mây lẻ kéo mắt khỏi chủ thể. Dọn bối cảnh hoặc đổi góc.',
    'Chủ thể chìm vào nền vì thiếu tương phản. Khán giả chỉ thấy một khung trống và không hiểu nhìn vào đâu.',
    'Trống mà không có lý do kịch: khung hình đẹp như ảnh bìa tạp chí thiết kế nhưng không nói gì về nhân vật. Khoảng trống phải gắn với trạng thái trong cảnh.',
    'Không tính bản crop cho màn hình khác: khi cắt từ 2.39:1 sang 16:9 hoặc 9:16, khoảng trống biến mất hoặc chủ thể bị cắt.',
    'Lặp lại ở mọi cảnh làm mất tác dụng. Khoảng trống mạnh nhất khi đứng cạnh những khung đầy.',
  ],
  specs: [
    { label: 'Diện tích chủ thể', value: 'Khoảng 5–20% khung; phần còn lại là nền đồng nhất' },
    { label: 'Ống kính', value: '24–35mm cho toàn cảnh; tele khẩu lớn để nhoè nền' },
    { label: 'Chênh sáng với nền', value: '1–2 stop, đủ tách chủ thể mà nền còn chi tiết' },
    { label: 'Thời lượng giữ khung', value: 'Thường từ 5–10 giây trở lên' },
    { label: 'Nền hợp', value: 'Trời, tường trơn, mặt nước, sương, bóng tối, tuyết' },
  ],
  variants: [
    {
      name: 'Khoảng trống sáng',
      text: 'Nền trắng hoặc sáng đều: tuyết, sương, tường vôi, phòng trắng. Gợi vô trùng, trống rỗng, siêu thực hoặc thanh khiết.',
    },
    {
      name: 'Khoảng trống tối',
      text: 'Nhân vật là một đảo sáng giữa bóng đen. Gợi cô lập, bí ẩn, hiểm nguy. Thường đi cùng low-key lighting.',
    },
    {
      name: 'Khoảng trống phía trên',
      text: 'Nhân vật ở đáy khung, phía trên là trần, trời hoặc tường. Dạng cực đoan của headroom, gợi sức ép từ trên cao.',
    },
    {
      name: 'Khoảng trống sau lưng',
      text: 'Nhân vật nhìn ra mép khung gần, sau gáy là vùng trống lớn. Dạng short-siding, gợi bất an và bị theo dõi.',
    },
    {
      name: 'Khung vắng người',
      text: 'Không có chủ thể nào: căn phòng, con phố sau khi nhân vật đã đi. Khoảng trống trở thành toàn bộ nội dung.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Quay phim: Rudolph Maté',
      scene:
        'Gương mặt Jeanne và các quan toà được quay cận trên những bức tường trơn gần như trắng, không đồ đạc, không chiều sâu, đôi khi mặt bị dồn sát mép khung.',
      why: 'Bỏ hết bối cảnh, Dreyer chỉ để lại gương mặt và khoảng trắng. Jeanne như đứng giữa hư không, không có gì che chắn trước những người xét xử cô.',
    },
    {
      film: `L'Eclisse`,
      year: 1962,
      director: 'Michelangelo Antonioni',
      craft: 'Quay phim: Gianni Di Venanzo',
      scene:
        'Bảy phút cuối phim: máy quay trở lại góc phố nơi đôi tình nhân hẹn gặp, nhưng cả hai đều không tới. Chỉ còn vỉa hè, công trình dang dở, thùng nước, đèn đường lên dần.',
      why: 'Sự vắng mặt của nhân vật trở thành sự kiện chính. Những khung hình vắng người nói về mối tình đã tan rõ hơn bất kỳ cảnh chia tay nào.',
    },
    {
      film: 'THX 1138',
      year: 1971,
      director: 'George Lucas',
      scene:
        'Nhà tù trong phim là một khoảng trắng vô tận không tường, không chân trời. Các tù nhân mặc đồ trắng, đầu cạo trọc, lơ lửng như những chấm nhỏ giữa khung.',
      why: 'Không có song sắt nào, chính sự trống trải là nhà giam. Khán giả mất mọi mốc định hướng, cảm thấy sự kiểm soát tuyệt đối của một xã hội đã xoá hết khác biệt.',
    },
    {
      film: 'Gravity',
      year: 2013,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Sau khi mảnh vỡ phá huỷ tàu con thoi, Ryan Stone văng khỏi cánh tay robot và xoay tròn nhỏ dần vào khoảng không đen đặc, chỉ còn tiếng thở trong mũ.',
      why: 'Vũ trụ là không gian âm tuyệt đối: không trên dưới, không điểm bám. Một thân người nhỏ dần giữa màn đen cho thấy nỗi sợ bị bỏ lại ở dạng thuần nhất.',
    },
    {
      film: 'Under the Skin',
      year: 2013,
      director: 'Jonathan Glazer',
      craft: 'Quay phim: Daniel Landin',
      scene:
        'Những người đàn ông đi theo nhân vật nữ vào một căn phòng đen không tường, không sàn nhìn thấy được, rồi chìm dần xuống mặt chất lỏng đen bóng.',
      why: 'Bóng tối đồng nhất xoá hết không gian quen thuộc. Khán giả không đo được căn phòng rộng bao nhiêu, và sự trống rỗng ấy làm kẻ săn mồi càng khó hiểu.',
    },
  ],
  history:
    'Khái niệm không gian âm đến từ mỹ thuật và thiết kế, nơi người vẽ được dạy nhìn hình dạng của khoảng trống quanh vật thể. Truyền thống Đông Á coi trọng nó từ rất sớm: tranh thuỷ mặc Trung Hoa có lối lưu bạch, để giấy trắng làm mây, nước và khoảng không; mỹ học Nhật có khái niệm ma, khoảng cách và quãng nghỉ giữa các vật.\n\nĐiện ảnh thời đầu ít khi để trống khung vì khung 1.33:1 khá chật và mỗi mét phim đều đắt. Ngoại lệ lớn là The Passion of Joan of Arc (1928), nơi Dreyer cho dựng bối cảnh tốn kém rồi gần như chỉ quay gương mặt trên tường trơn. Màn ảnh rộng từ năm 1953 làm thay đổi phép tính: khung 2.35:1 quá rộng cho một gương mặt, và các đạo diễn phải quyết định làm gì với phần còn lại. Phim viễn Tây và phim sử thi lấp nó bằng phong cảnh; Michelangelo Antonioni thì để nó trống, đặt nhân vật cạnh những bức tường, công trình và đường phố vắng trong bộ ba L\'Avventura, La Notte, L\'Eclisse (1960–1962).\n\nTừ đó không gian âm trở thành dấu hiệu của điện ảnh hiện đại và tối giản, từ [[yasujiro-ozu|Ozu]] với những khung hình vắng người chen giữa các cảnh đến dòng [[slow-cinema|điện ảnh chậm]]. Thập niên 2010 chứng kiến một đợt dùng cực đoan: Ida (2013) dồn nhân vật xuống đáy khung 1.37:1, và phim truyền hình Mr. Robot (2015) đẩy người vào góc màn ảnh rộng để diễn tả hoang tưởng.',
  milestones: [
    { year: '1928', text: 'The Passion of Joan of Arc quay gương mặt trên nền tường trơn, bỏ gần hết bối cảnh.' },
    { year: '1953', text: 'Màn ảnh rộng CinemaScope tạo ra bài toán mới: làm gì với phần khung dư quanh nhân vật.' },
    { year: '1960–1962', text: 'Bộ ba của Antonioni biến tường trống và phố vắng thành hình ảnh của sự xa cách hiện đại.' },
    { year: '1971', text: 'THX 1138 dựng một nhà tù bằng khoảng trắng vô tận.' },
    { year: '2013', text: 'Gravity, Under the Skin và Ida cùng ra mắt, mỗi phim dùng một kiểu khoảng trống: đen của vũ trụ, đen của hư vô, xám của bầu trời Ba Lan.' },
    { year: '2015', text: 'Phim truyền hình Mr. Robot phổ biến lối dồn nhân vật vào góc khung với khoảng trống lớn phía sau.' },
  ],
  artistry:
    'Không gian âm đòi người làm phim tin vào sự im lặng của hình ảnh. Nó đi ngược bản năng lấp đầy khung, và vì thế thường là dấu hiệu của một tác giả tự tin: Dreyer, Antonioni, Ozu, về sau là Glazer hay Pawlikowski. Giới phê bình đánh giá cao kỹ thuật này vì nó giao việc cho khán giả. Khung hình không nói nhân vật cô đơn, nó để người xem tự cảm thấy khoảng cách.\n\nĐiểm yếu của nó là rất dễ thành kiểu cách. Một người nhỏ xíu ở góc khung trước bức tường bê tông đã trở thành hình ảnh quen của phim nghệ thuật và quảng cáo cao cấp, đến mức có thể đoán trước. Khoảng trống chỉ có nghĩa khi nó tương ứng với một điều cụ thể trong truyện: người vắng mặt trong L\'Eclisse, Chúa trong Ida, cái chết trong Gravity. Nó cũng kén màn hình: trên điện thoại, nhân vật chiếm 5% khung gần như biến mất, điều người làm nội dung trực tuyến cần cân nhắc.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 3, cost: 1 },
  moods: ['isolation', 'melancholy', 'calm', 'vulnerability', 'dread'],
  related: [
    { id: 'headroom-lead-room', note: 'Quy ước về lượng khoảng trống thông thường quanh đầu và trước mặt; không gian âm là khi vượt hẳn quy ước ấy.' },
    { id: 'extreme-wide-shot', note: 'Cỡ cảnh dễ tạo không gian âm nhất: con người chỉ còn là một chấm trong phong cảnh.' },
    { id: 'rule-of-thirds', note: 'Đặt chủ thể lên đường một phần ba là mức khoảng trống ôn hoà; không gian âm đẩy tỉ lệ ấy đi xa hơn.' },
    { id: 'frame-within-frame', note: 'Cách cô lập ngược lại: vây nhân vật bằng vật thể thay vì bỏ họ giữa khoảng trống.' },
    { id: 'low-key-lighting', note: 'Bóng tối là nguồn không gian âm rẻ và mạnh nhất trong cảnh nội.' },
    { id: 'silhouette', note: 'Chủ thể thành bóng đen trên nền sáng trống, hai kỹ thuật thường xuất hiện cùng nhau.' },
    { id: 'static-shot', note: 'Máy tĩnh và khung giữ lâu cho khoảng trống thời gian để tác động.' },
  ],
  references: [
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Bàn về không gian, cân bằng và tương phản giữa khung đầy và khung trống.' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Negative space', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Negative_space' },
  ],
} satisfies Technique;
