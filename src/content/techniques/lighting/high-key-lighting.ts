import type { Technique } from '../../types';

export default {
  id: 'high-key-lighting',
  category: 'lighting',
  name: 'High-Key Lighting',
  nameVi: 'Ánh sáng tông sáng',
  aliases: ['High key', 'Ánh sáng high-key', 'Tông sáng', 'Flat lighting'],
  tagline: 'Khung hình ngập sáng, bóng đổ mờ nhạt, gương mặt và căn phòng đều rõ ràng như không có gì để giấu.',
  definition:
    'High-key lighting là lối chiếu sáng có tỉ lệ tương phản thấp: đèn fill mạnh gần bằng key, nền và không gian được chiếu sáng nhiều, phần lớn khung hình nằm ở vùng sáng và trung tính. Bóng đổ có nhưng mờ, mềm và nhỏ; hầu như không có mảng đen sâu. Tỉ lệ key/fill thường từ 1:1 đến 2:1, tức chênh nhau không quá 1 stop.\n\nTên gọi đến từ "key" theo nghĩa tông chủ đạo của bức ảnh, không chỉ đèn key: ảnh high-key là ảnh có tông sáng chiếm ưu thế. Nó đối lập trực tiếp với [[low-key-lighting]], nơi bóng tối chiếm phần lớn khung. High-key không đồng nghĩa với cháy sáng: vùng sáng vẫn giữ chi tiết, chỉ là khoảng cách giữa sáng nhất và tối nhất được thu hẹp.',
  purpose: [
    'Báo hiệu một thế giới an toàn: không có góc tối nào để mối nguy ẩn nấp, khán giả thư giãn và sẵn sàng cười.',
    'Ưu tiên sự rõ ràng: mọi biểu cảm, động tác và đạo cụ đều đọc được, hợp với hài kịch thể chất, nhạc kịch và quảng cáo.',
    'Tạo vẻ ngây thơ, trong trẻo hoặc lý tưởng hoá: thế giới phim trông sạch sẽ, tươi tắn như trong ký ức hay giấc mơ đẹp.',
    'Đảo ngược kỳ vọng: khi dùng cho thế giới phản địa đàng hay kinh dị, sự sáng sủa vô trùng trở nên lạnh lẽo vì không còn chỗ nào để trốn.',
  ],
  whenToUse: [
    'Phim hài, phim gia đình, nhạc kịch, sitcom nhiều máy quay đồng thời.',
    'Quảng cáo mỹ phẩm, thời trang, sản phẩm, nơi chi tiết và màu sắc phải sạch.',
    'Cảnh hồi tưởng hạnh phúc, giấc mơ, thiên đường, hoặc những không gian y tế, phòng thí nghiệm, tương lai vô trùng.',
    'Kinh dị giữa ban ngày, khi muốn nỗi sợ đến từ chỗ mọi thứ đều phơi bày.',
    'Không nên dùng cho cảnh cần bí ẩn, căng thẳng hay thân mật: ánh sáng đều xoá mất chiều sâu và khối.',
  ],
  howTo: [
    'Bắt đầu bằng một key mềm và lớn: LED 600 W–1,2 kW qua khung vải 6×6 ft hoặc 8×8 ft, hoặc hắt vào trần trắng. Nguồn càng lớn so với chủ thể thì bóng càng mềm.',
    'Đưa fill lên gần bằng key, tỉ lệ 1:1 đến 2:1. Có thể đặt fill sát trục máy, dùng tấm xốp lớn hoặc hệ đèn hắt toàn trần.',
    'Chiếu sáng nền ngang hoặc sáng hơn gương mặt khoảng 0,5–1 stop. Nền trắng hoặc màu nhạt giúp tông sáng lan khắp khung.',
    'Với cảnh nhiều máy hoặc diễn viên di chuyển nhiều, treo đèn mềm trên lưới trần (space light, đèn ống, LED panel) để mọi vị trí đều đủ sáng mà không cần chỉnh lại đèn.',
    'Đo bằng incident meter ở nhiều điểm trong vùng diễn: chênh lệch giữa các vị trí không quá 0,5 stop. Trên waveform, phần lớn tín hiệu nằm ở nửa trên, da khoảng 65–75 IRE.',
    'Giữ một chút khối: vẫn đặt key lệch trục và thêm backlight nhẹ, để ảnh sáng mà không phẳng như ảnh thẻ.',
    'Phối hợp với thiết kế mỹ thuật và phục trang: tường, đồ đạc, quần áo sáng màu quyết định tông ảnh nhiều không kém đèn.',
    'Ít tiền: quay gần cửa sổ lớn có rèm mỏng, hắt thêm bằng tấm xốp trắng; ngoại cảnh chọn trời nhiều mây mỏng hoặc bóng râm mở.',
  ],
  pitfalls: [
    'Ảnh phẳng, mất khối, gương mặt như dán lên nền. Giữ key lệch trục và chênh lệch ít nhất nửa stop với fill.',
    'Cháy sáng vùng da và nền trắng, mất chi tiết. Đo vùng sáng nhất, giữ dưới ngưỡng clip của máy, dùng false color để kiểm tra.',
    'Bóng nhiều chiều chồng lên nhau do dùng nhiều đèn cứng thay vì một nguồn mềm lớn.',
    'Hình ảnh trông rẻ, như chương trình truyền hình thập niên 1990, khi high-key dùng chỉ vì tiện mà không gắn với ý đồ. Thêm chiều sâu bằng màu sắc, bố cục hoặc một chút gradient trên nền.',
  ],
  specs: [
    { label: 'Tỉ lệ key/fill', value: '1:1 đến 2:1 (chênh tối đa 1 stop)' },
    { label: 'Nguồn sáng', value: 'Nguồn mềm lớn: khung vải 6×6–8×8 ft, space light, LED panel' },
    { label: 'Nền', value: 'Ngang hoặc sáng hơn mặt 0,5–1 stop' },
    { label: 'Waveform', value: 'Phần lớn tín hiệu ở nửa trên, da 65–75 IRE' },
  ],
  variants: [
    {
      name: 'High-key hài và nhạc kịch',
      text: 'Kiểu cổ điển của phim hài, nhạc kịch Hollywood và sitcom: sáng, ấm, màu tươi, mọi diễn viên đều rõ ở mọi vị trí.',
    },
    {
      name: 'High-key vô trùng',
      text: 'Không gian trắng toát, ánh sáng không có hướng, dùng cho tương lai phản địa đàng, bệnh viện, phòng thí nghiệm. Sự sạch sẽ trở thành lạnh lùng.',
    },
    {
      name: 'High-key thời trang',
      text: 'Nền trắng cháy có kiểm soát, gương mặt chiếu bằng nguồn mềm lớn trực diện. Kiểu của quảng cáo mỹ phẩm và video ca nhạc.',
    },
  ],
  examples: [
    {
      film: "Singin' in the Rain",
      year: 1952,
      director: 'Gene Kelly, Stanley Donen',
      craft: 'Quay phim: Harold Rosson',
      scene:
        'Các số nhạc trong trường quay và phòng khách, như cảnh ba nhân vật nhảy múa khắp căn nhà lúc sáng sớm: không gian ngập sáng, bóng mờ, màu Technicolor rực rỡ.',
      why: 'Ánh sáng đều cho phép máy theo trọn thân hình vũ công ở mọi vị trí, và chính sự sáng sủa ấy nói rằng đây là thế giới của niềm vui thuần khiết.',
    },
    {
      film: 'Playtime',
      year: 1967,
      director: 'Jacques Tati',
      craft: 'Quay phim: Jean Badal, Andréas Winding',
      scene:
        'Monsieur Hulot lạc giữa các văn phòng và sảnh kính của một Paris hiện đại, nơi mọi bề mặt đều sáng đều, xám lạnh và phản chiếu.',
      why: 'Ánh sáng không có bóng phơi bày toàn bộ bố cục rộng để khán giả tự tìm các trò cười rải khắp khung, đồng thời biến thành phố hiện đại thành một không gian vô hồn.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Geoffrey Unsworth',
      scene:
        'Nội thất trạm không gian và tàu Discovery: hành lang trắng, ánh sáng toả đều từ tường và trần, các phi hành gia di chuyển trong không gian gần như không có bóng.',
      why: 'High-key ở đây không vui vẻ mà vô cảm. Thế giới sạch sẽ, tiện nghi và hoàn toàn thiếu hơi ấm, đúng với một tương lai do máy móc kiểm soát.',
    },
    {
      film: 'THX 1138',
      year: 1971,
      director: 'George Lucas',
      scene:
        'THX bị giam trong một khoảng trắng mênh mông không tường không trần. Người và đồ vật trôi nổi trên nền trắng tuyệt đối.',
      why: 'Cực điểm của high-key: khi không còn bóng, không còn đường chân trời, không gian mất hết mốc định hướng và trở thành nhà tù.',
    },
    {
      film: 'The Truman Show',
      year: 1998,
      director: 'Peter Weir',
      craft: 'Quay phim: Peter Biziou',
      scene:
        'Đời sống thường ngày ở thị trấn Seahaven: những con phố nắng, bãi cỏ xanh, ngôi nhà sạch bong được chiếu sáng như một chương trình truyền hình.',
      why: 'Sự sáng sủa hoàn hảo là manh mối đầu tiên rằng thế giới của Truman là giả. Ánh sáng không có góc khuất tương ứng với một cuộc đời bị giám sát từng giây.',
    },
    {
      film: 'Midsommar',
      year: 2019,
      director: 'Ari Aster',
      craft: 'Quay phim: Pawel Pogorzelski',
      scene:
        'Lễ hội giữa mùa hè ở một cộng đồng Thuỵ Điển, nơi mặt trời gần như không lặn. Những nghi lễ kinh hoàng diễn ra giữa đồng cỏ hoa, quần áo trắng và ánh sáng ban ngày tràn ngập.',
      why: 'Phim lật ngược quy ước kinh dị: không có bóng tối để trốn, nỗi sợ đến từ việc phải nhìn rõ mọi thứ. High-key trở thành cảm giác bị phơi bày.',
    },
  ],
  history:
    'Những bộ phim đầu tiên mặc nhiên là high-key: phim nhựa kém nhạy, nên các studio mái kính và sân quay ngoài trời tận dụng tối đa ánh sáng tán đều. Khi các hãng chuyển vào trường quay kín, ánh sáng sáng sủa, đều khắp trở thành chuẩn mực cho phim hài và phim tình cảm của [[classical-hollywood|Hollywood cổ điển]], trong khi lối tông tối dành cho phim kinh dị và tội phạm.\n\nTechnicolor ba dải màu từ giữa thập niên 1930 củng cố xu hướng này. Máy quay tách màu cần lượng ánh sáng rất lớn, và các hãng muốn khán giả thấy màu rực rỡ, nên phim màu, đặc biệt nhạc kịch, gần như luôn high-key. Năm 1951, Karl Freund thiết kế hệ thống chiếu sáng cho I Love Lucy quay bằng ba máy cùng lúc trước khán giả trường quay: ánh sáng phải đủ đều cho mọi góc máy. Mô hình ấy định hình diện mạo sitcom suốt nhiều thập niên.\n\nTừ cuối thập niên 1960, các đạo diễn bắt đầu khai thác mặt tối của sự sáng sủa: 2001: A Space Odyssey và THX 1138 dùng high-key cho những tương lai vô cảm. Thế kỷ 21, high-key vừa thống trị quảng cáo và video mạng xã hội, vừa trở thành công cụ phản quy ước trong kinh dị ban ngày như Midsommar, và trong những thế giới cố ý giả tạo như Barbie (2023).',
  milestones: [
    { year: '1900s–1910s', text: 'Studio mái kính và sân quay ngoài trời cho hình ảnh tán đều, sáng phẳng.' },
    { year: '1930s', text: 'Technicolor ba dải màu cần lượng sáng lớn; nhạc kịch và phim màu gắn chặt với high-key.' },
    { year: '1951', text: 'Karl Freund chiếu sáng I Love Lucy cho ba máy quay đồng thời, đặt chuẩn cho sitcom truyền hình.' },
    { year: '1968', text: '2001: A Space Odyssey dùng nội thất trắng sáng đều để gợi một tương lai vô cảm.' },
    { year: '1971', text: 'THX 1138 đẩy high-key tới cực điểm với không gian trắng vô tận.' },
    { year: '2019', text: 'Midsommar dùng ánh sáng ban ngày tràn ngập làm nền cho phim kinh dị.' },
  ],
  artistry:
    'High-key thường bị coi là lựa chọn mặc định, thậm chí lười biếng: ánh sáng của sitcom, của tin tức, của quảng cáo bột giặt. Nó ít được giới phê bình ca ngợi như lối tông tối của phim noir, vì sức mạnh của nó kín đáo. Dùng đúng, nó trao cho khán giả sự rõ ràng tuyệt đối, để diễn xuất, vũ đạo và bố cục tự lên tiếng, như nhạc kịch MGM hay những khung hình rộng đầy chi tiết của Jacques Tati.\n\nNhững lần dùng đáng nhớ nhất là khi high-key nói ngược nghĩa thông thường của nó. Trong 2001, THX 1138, The Truman Show hay Midsommar, sự sáng sủa thành dấu hiệu của kiểm soát, giả tạo hoặc phơi bày. Giới hạn của nó là chiều sâu: không có bóng, gương mặt mất khối và không gian mất tầng lớp, nên quay phim giỏi luôn giữ lại một chút hướng sáng và tương phản để ảnh không bị phẳng.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 3 },
  moods: ['comedy', 'calm', 'objectivity', 'unease'],
  related: [
    { id: 'low-key-lighting', note: 'Đối lập trực tiếp: tỉ lệ tương phản cao, bóng tối chiếm ưu thế.' },
    { id: 'three-point-lighting', note: 'High-key thường là sơ đồ ba điểm với fill được đẩy lên gần bằng key.' },
    { id: 'hard-vs-soft-light', note: 'High-key gần như luôn dùng nguồn mềm lớn để bóng không rõ cạnh.' },
    { id: 'butterfly-lighting', note: 'Kiểu chiếu sáng gương mặt hay đi kèm high-key trong quảng cáo và chân dung thời trang.' },
    { id: 'natural-light', note: 'Trời nhiều mây hoặc bóng râm mở là high-key tự nhiên, không cần đèn.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Phân biệt high-key và low-key trong chương về mise-en-scène.' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book' },
    { title: 'High-key lighting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/High-key_lighting' },
  ],
} satisfies Technique;
