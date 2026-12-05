import type { Technique } from '../../types';

export default {
  id: 'planimetric-composition',
  category: 'composition',
  name: 'Planimetric Composition',
  nameVi: 'Bố cục mặt phẳng',
  aliases: ['Planimetric shot', 'Planar composition', 'Bố cục phẳng', 'Tableau'],
  tagline: 'Máy nhìn vuông góc vào bức tường phía sau, nhân vật đứng thành hàng song song với khung như trên một mặt phẳng.',
  definition:
    'Planimetric composition (bố cục mặt phẳng) là kiểu khung hình trong đó máy đặt vuông góc với mặt phẳng nền, thường là một bức tường, và các nhân vật, đồ vật được xếp song song với mặt phẳng đó. Hình ảnh trông phẳng như một sân khấu nhìn từ hàng ghế giữa hoặc một hàng người trước máy chụp ảnh căn cước: nhân vật đứng cạnh nhau, quay mặt về máy hoặc nghiêng hẳn sang ngang, chân tường chạy ngang khung, chiều sâu bị giảm tối đa.\n\nCặp đối lập bố cục "phẳng" và "lùi sâu" bắt nguồn từ nhà sử học nghệ thuật Heinrich Wölfflin, và được David Bordwell đưa vào nghiên cứu điện ảnh. Bố cục mặt phẳng là đối cực của [[depth-staging|dàn cảnh chiều sâu]] và khác [[one-point-perspective|phối cảnh một điểm tụ]]: phối cảnh một điểm cũng nhìn thẳng vào tường nhưng khai thác các đường lùi về điểm tụ, còn bố cục mặt phẳng dồn mọi thứ lên một lớp, thường đặt sát nền.',
  purpose: [
    'Tạo khoảng cách quan sát: khán giả đứng đối diện nhân vật như đối diện một bức tranh hay một sân khấu, ít được mời bước vào không gian.',
    'Gây hài khô và phi lý: những gương mặt vô cảm xếp hàng nhìn thẳng ra, hành động diễn ra như trong ô truyện tranh, khiến tình huống trở nên lạ và buồn cười.',
    'Phô bày trật tự và kiểm soát: bố cục vuông vức gợi một thế giới được sắp đặt kỹ lưỡng, đôi khi đến mức ngột ngạt.',
    'Đặt tất cả lên cùng một mặt bằng: không ai được ưu ái bằng kích thước hay chiều sâu, nhân vật và đồ vật có trọng lượng thị giác ngang nhau.',
    'Làm nổi bật màu sắc và hình khối: khi chiều sâu bị san phẳng, mảng màu của bức tường và trang phục, đường nét của đồ vật trở thành chủ thể.',
  ],
  whenToUse: [
    'Phim có giọng điệu hài khô, châm biếm hay cổ tích, nơi sự nhân tạo của khung hình là một phần ý đồ.',
    'Cảnh nhóm cần khán giả so sánh các nhân vật ngang hàng: hội đồng, gia đình, hàng người chờ.',
    'Cảnh nhân vật đối diện một hệ thống, một bộ máy, một thủ tục: phòng thẩm vấn, văn phòng, quầy tiếp tân.',
    'Cú máy trượt ngang theo nhân vật đi dọc hành lang, dãy phòng, hoặc bối cảnh cắt lớp như nhà búp bê.',
    'Không phù hợp với cảnh cần đắm chìm cảm xúc hoặc hồi hộp theo chiều sâu; sự phẳng giữ khán giả ở bên ngoài.',
  ],
  howTo: [
    'Đặt máy vuông góc với bức tường nền, kiểm tra bằng thước thuỷ và đường chân tường song song với mép dưới khung. Lệch vài độ là bố cục trượt sang chéo.',
    'Đưa nhân vật lại gần nền, cách tường khoảng 1–2 m, để giảm chiều sâu; xếp họ thành hàng ngang, quay mặt về máy hoặc nghiêng hẳn 90 độ.',
    'Chọn ống 25–40mm (Super 35) đặt chính diện: đủ rộng để lấy trọn hàng người mà không làm cong đường thẳng; tránh ống siêu rộng làm méo mép tường.',
    'Ánh sáng đều, mềm, ít bóng đổ để mặt nền không bị chia thành vùng sâu nông; chọn màu tường và trang phục có chủ đích.',
    'Với chuyển động, dùng dolly trên ray song song với tường (lateral tracking), hoặc lia ngang 90 độ dứt khoát giữa hai khung phẳng.',
    'Đặt máy ngang tầm mắt hoặc ngang ngực, không chúc không ngước, để giữ cảm giác trung tính như bản vẽ mặt đứng kiến trúc.',
    'Phương án ít tiền: một bức tường màu trơn, máy cố định trên chân, diễn viên đứng thành hàng là đủ để có một khung phẳng rõ ràng.',
  ],
  pitfalls: [
    'Máy lệch khỏi vuông góc vài độ, đường tường chạy chéo, bố cục mất vẻ chủ đích và trông như lỗi.',
    'Lặp lại khung phẳng đối xứng cho mọi cảnh khiến phim thành bản sao Wes Anderson thay vì có tiếng nói riêng.',
    'Diễn viên đứng cứng nhắc mà giọng điệu phim không biện minh cho điều đó, cảnh trở nên giả tạo theo nghĩa xấu.',
    'Bỏ quên mảng nền: khi chiều sâu bị san phẳng, một ổ điện hay vết bẩn trên tường cũng nổi bật như một chủ thể.',
  ],
  specs: [
    { label: 'Hướng máy', value: 'Vuông góc với tường nền, đặt chính diện' },
    { label: 'Ống kính', value: '25–40mm (Super 35), tránh méo đường thẳng' },
    { label: 'Khoảng cách nhân vật–nền', value: 'Khoảng 1–2 m' },
    { label: 'Chuyển động hay dùng', value: 'Trượt ngang song song với tường, lia 90 độ' },
  ],
  variants: [
    {
      name: 'Hàng người chính diện',
      text: 'Các nhân vật đứng hoặc ngồi thành hàng, cùng quay mặt về máy như trong ảnh căn cước. Thường gặp ở Takeshi Kitano, Aki Kaurismäki, Wes Anderson.',
    },
    {
      name: 'Đối thoại nghiêng',
      text: 'Hai nhân vật đứng đối diện nhau, cả hai nghiêng 90 độ so với máy, như hai hình cắt giấy trên một mặt phẳng.',
    },
    {
      name: 'Trượt ngang',
      text: 'Máy chạy song song với tường theo nhân vật, không gian trôi qua như một cuộn tranh hay một màn chơi điện tử cuộn ngang.',
    },
    {
      name: 'Nhà búp bê',
      text: 'Bối cảnh dựng cắt lớp, máy nhìn vào mặt cắt và trượt qua nhiều phòng, nhiều tầng như nhìn vào mô hình.',
    },
  ],
  examples: [
    {
      film: 'A Trip to the Moon',
      year: 1902,
      director: 'Georges Méliès',
      scene:
        'Hội các nhà thiên văn họp bàn chuyến bay lên Mặt Trăng trong một phòng hội nghị vẽ trên phông. Máy đứng yên, nhìn chính diện như từ hàng ghế khán giả, các nhân vật đi ngang khung trước bức phông phẳng.',
      why: 'Méliès làm phim như dựng một buổi diễn ảo thuật trên sân khấu, và khung phẳng chính diện là quy ước tự nhiên của ông. Bố cục mặt phẳng hiện đại, khi dùng có chủ ý, gợi lại chính vẻ sân khấu nhân tạo ấy của điện ảnh thời kỳ đầu.',
    },
    {
      film: 'Weekend',
      year: 1967,
      director: 'Jean-Luc Godard',
      craft: 'Quay phim: Raoul Coutard',
      scene:
        'Cặp vợ chồng lái xe vượt qua một vụ kẹt xe dài trên đường nông thôn. Máy trượt ngang song song với con đường trong nhiều phút, đi qua hàng dài ô tô, người chơi bài, trẻ con chơi bóng, rồi tới hiện trường tai nạn với những xác người.',
      why: 'Godard biến cảnh kẹt xe thành một cuộn tranh nằm ngang về xã hội tiêu dùng, nơi mọi thứ, từ trò chơi tới cái chết, được bày ra trên cùng một mặt bằng. Cú trượt phẳng giữ khán giả ở vị trí quan sát lạnh lùng.',
    },
    {
      film: 'Oldboy',
      year: 2003,
      director: 'Park Chan-wook',
      craft: 'Quay phim: Chung Chung-hoon',
      scene:
        'Oh Dae-su cầm búa đánh nhau với cả đám côn đồ trong một hành lang hẹp. Máy trượt ngang song song với vách hành lang trong một cú máy liên tục, nhìn trận đánh từ bên cạnh.',
      why: 'Bố cục phẳng biến trận đánh thành một màn chơi điện tử cuộn ngang, như nhiều nhà phê bình đã so sánh. Không cận cảnh, không góc máy kịch tính, khán giả thấy trọn sự kiệt sức và tàn bạo của Dae-su gần như trong thời gian thực.',
    },
    {
      film: 'The Life Aquatic with Steve Zissou',
      year: 2004,
      director: 'Wes Anderson',
      craft: 'Quay phim: Robert Yeoman',
      scene:
        'Steve Zissou giới thiệu con tàu Belafonte. Bối cảnh là một mặt cắt dọc của con tàu dựng như nhà búp bê, máy trượt ngang và nâng hạ qua từng tầng, từng phòng, nơi các thành viên đoàn làm việc trong từng ô.',
      why: 'Mặt cắt phẳng cho thấy con tàu là một thế giới nhỏ do Zissou tự dựng nên, gọn gàng và hơi giả. Đây là một trong những hình ảnh tiêu biểu nhất cho lối bố cục mặt phẳng của Wes Anderson.',
    },
  ],
  history:
    'Năm 1915, trong Các nguyên lý lịch sử nghệ thuật, Heinrich Wölfflin phân biệt hội hoạ Phục Hưng, vốn xếp các lớp song song với mặt tranh, với hội hoạ Baroque, kéo mắt theo đường chéo lùi sâu vào không gian. Cặp đối lập "phẳng" và "lùi sâu" ấy về sau trở thành một công cụ phân tích khung hình điện ảnh.\n\nĐiện ảnh thời kỳ đầu vốn đã phẳng: Georges Méliès và nhiều người làm phim khác đặt máy chính diện như khán giả nhìn lên sân khấu. Khi nghề dựng và dàn cảnh chiều sâu phát triển, khung phẳng chính diện bị xem là thô sơ, và Hollywood cổ điển ưu tiên góc chéo ba phần tư cùng chiều sâu. Từ thập niên 1960, các nhà làm phim hiện đại châu Âu, nổi bật là [[jean-luc-godard|Godard]], quay lại với khung phẳng như một lựa chọn thẩm mỹ: tường màu, nhân vật nhìn thẳng ra, cú trượt ngang dài.\n\nDavid Bordwell mượn chữ "planimetric" của Wölfflin để gọi kiểu hình ảnh này, và lần ra nó ở nhiều đạo diễn về sau, như Hầu Hiếu Hiền, Theo Angelopoulos hay Takeshi Kitano. Từ cuối thập niên 1990, [[wes-anderson|Wes Anderson]] biến bố cục mặt phẳng thành chữ ký nhận ra ngay, và qua mạng xã hội, kiểu khung chính diện, đối xứng, tường màu pastel trở thành một thẩm mỹ đại chúng vượt ra khỏi điện ảnh.',
  milestones: [
    { year: '1902', text: 'A Trip to the Moon quay chính diện trước phông vẽ như một sân khấu, mẫu khung phẳng của điện ảnh thời kỳ đầu.' },
    { year: '1915', text: 'Heinrich Wölfflin đề ra cặp đối lập bố cục phẳng và lùi sâu trong Các nguyên lý lịch sử nghệ thuật.' },
    { year: '1967', text: 'Weekend của Godard có cú trượt ngang dài qua vụ kẹt xe, biến khung phẳng thành lời bình luận xã hội.' },
    { year: '1990s', text: 'David Bordwell đưa khái niệm "planimetric" vào phân tích phong cách điện ảnh hiện đại.' },
    { year: '2003', text: 'Oldboy dựng trận đánh hành lang bằng một cú trượt ngang phẳng, thường được so với trò chơi điện tử cuộn ngang.' },
    { year: '2004', text: 'The Life Aquatic with Steve Zissou dựng con tàu Belafonte như một mặt cắt nhà búp bê.' },
  ],
  artistry:
    'Bố cục mặt phẳng đi ngược bản năng của ngôn ngữ điện ảnh cổ điển, vốn coi chiều sâu là dấu hiệu của sự sống động và hiện thực. Chính vì thế nó mang tính tuyên ngôn: nó thừa nhận khung hình là một bề mặt, một tấm tranh, một sân khấu, và mời khán giả quan sát thay vì nhập vai. Ở Godard, sự phẳng là khoảng cách phê phán; ở Kitano, nó là sự tĩnh lặng trước những cơn bạo lực bất ngờ; ở Wes Anderson, nó là một thế giới thu nhỏ được kiểm soát tới từng chi tiết, như để che đi nỗi buồn của các nhân vật.\n\nGiới hạn của nó là dễ nhận diện và dễ bắt chước. Khung chính diện, đối xứng, tường màu trơn đã thành bộ lọc thẩm mỹ của quảng cáo và mạng xã hội, nhiều khi chỉ còn là vẻ ngoài dễ thương mà không chứa quan điểm nào. Bố cục mặt phẳng hiệu quả nhất khi sự phẳng có nghĩa: khi nhân vật thật sự bị dồn vào một bề mặt, một hệ thống, một khuôn khổ mà họ không thoát ra được.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['objectivity', 'comedy', 'elegance', 'calm', 'isolation'],
  related: [
    { id: 'depth-staging', note: 'Đối cực: hành động xếp lớp theo trục sâu thay vì trải trên một mặt phẳng.' },
    { id: 'one-point-perspective', note: 'Cũng nhìn chính diện, nhưng khai thác đường lùi về điểm tụ thay vì san phẳng chiều sâu.' },
    { id: 'center-framing', note: 'Thường đi cặp: chủ thể chính giữa trong một khung phẳng đối xứng.' },
    { id: 'tracking-shot', note: 'Cú trượt ngang song song với tường là chuyển động đặc trưng của bố cục mặt phẳng.' },
    { id: 'profile-shot', note: 'Nhân vật trong khung phẳng thường chính diện hoặc nghiêng hẳn 90 độ.' },
    { id: 'static-shot', note: 'Khung phẳng cố định nhấn mạnh tính tranh vẽ, tính sân khấu của hình ảnh.' },
  ],
  references: [
    { title: 'On the History of Film Style', author: 'David Bordwell', year: 1997, kind: 'book' },
    { title: 'Principles of Art History', author: 'Heinrich Wölfflin', year: 1915, kind: 'book', note: 'Nguồn gốc cặp đối lập bố cục phẳng và lùi sâu.' },
    { title: 'Wes Anderson // Centered', author: 'Kogonada', kind: 'video', note: 'Video essay về khung chính diện, đối xứng của Wes Anderson.' },
    { title: 'Heinrich Wölfflin', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Heinrich_W%C3%B6lfflin' },
  ],
} satisfies Technique;
