import type { Technique } from '../../types';

export default {
  id: 'shot-reverse-shot',
  category: 'editing',
  name: 'Shot/Reverse Shot',
  nameVi: 'Cắt đối đáp',
  aliases: ['Shot-countershot', 'Champ-contrechamp', 'Góc ngược', 'Cảnh và nghịch cảnh'],
  tagline: 'Người này nhìn sang phải, người kia nhìn sang trái; cú cắt qua lại giữa hai gương mặt đặt khán giả ngồi giữa cuộc trò chuyện.',
  definition:
    'Shot/reverse shot là cách dựng xen kẽ hai cú máy quay hai nhân vật đối diện nhau, mỗi cú nhìn từ phía gần như ngược với cú kia. Thường thì cú thứ nhất qua vai A nhìn về B, cú thứ hai qua vai B nhìn về A, hoặc là hai cận cảnh đơn của từng người. Hai nhân vật nhìn về hai hướng ngược nhau trong khung, một người hướng phải, một người hướng trái, nên khi nối lại khán giả hiểu họ đang nhìn nhau, dù có thể không bao giờ thấy cả hai trong cùng một hình.\n\nĐây là cách dựng mặc định cho đối thoại trong điện ảnh và truyền hình, dựa trên [[180-degree-rule|quy tắc 180 độ]] và [[eyeline-match|khớp hướng nhìn]]. Khác [[two-shot]], nơi hai người cùng trong khung và khán giả tự chọn nhìn ai, shot/reverse shot để người dựng quyết định từng giây ai được thấy, ai nói, ai nghe. Tiếng Pháp gọi là champ-contrechamp.',
  purpose: [
    'Đặt khán giả vào giữa cuộc trò chuyện: luân phiên góc nhìn tạo cảm giác ta ngồi giữa hai người, lần lượt đón từng ánh mắt.',
    'Điều khiển nhịp và trọng tâm: người dựng quyết định ai lên hình lúc nào, nên có thể nhấn một câu thoại, giấu một phản ứng hoặc làm nổi một khoảng im lặng.',
    'Biểu đạt quan hệ quyền lực: cỡ cảnh, góc máy và độ dài cú máy không đối xứng giữa hai người cho thấy ai lấn át, ai yếu thế.',
    'Tăng dần thân mật và căng thẳng: thu hẹp từ qua vai sang cận cảnh khi cuộc nói chuyện leo thang kéo khán giả lại gần.',
    'Khiến khán giả nhập vai: khi một người nhìn gần thẳng vào ống kính, khán giả có cảm giác chính mình là người đối diện.',
  ],
  whenToUse: [
    'Gần như mọi cảnh hai người đối thoại, khi bạn cần linh hoạt điều chỉnh nhịp ở bàn dựng.',
    'Đối đầu, thẩm vấn, thương lượng, nơi phản ứng của từng người quan trọng không kém lời nói.',
    'Cảnh tình cảm cần dần tách hai người khỏi thế giới xung quanh bằng cận cảnh.',
    'Khi muốn khán giả cảm thấy bị nhìn: đặt máy sát trục nhìn để diễn viên gần như nhìn vào ống kính.',
    'Không nên dùng theo phản xạ khi quan hệ không gian giữa hai người kể nhiều hơn: một two-shot giữ cả hai trong khung có thể mạnh hơn hàng chục cú cắt.',
  ],
  howTo: [
    'Quay một master toàn cảnh để xác lập vị trí hai nhân vật và trục hành động. Mọi góc máy tiếp theo đặt cùng một phía của trục.',
    'Đặt máy ở hai vị trí đối xứng qua trục, qua vai A về B và qua vai B về A, với cùng tiêu cự (thường 35–85mm), cùng độ cao mắt, cùng khoảng cách, để hai cỡ cảnh khớp nhau khi nối.',
    'Canh hướng nhìn: diễn viên nhìn vào mắt bạn diễn hoặc vào điểm đánh dấu sát cạnh ống kính, ở phía của người đối diện. Càng gần ống kính, cú máy càng thân mật; lệch quá xa, khán giả có cảm giác họ không nhìn nhau.',
    'Quay trọn cảnh ở mỗi góc, kể cả khi nhân vật trong khung không nói, để có phản ứng liên tục. Nếu có hai máy quay đồng thời hai phía, diễn viên chồng lời tự nhiên hơn.',
    'Quay thêm một bậc cỡ cảnh chặt hơn (cận cảnh đơn) cho mỗi người, dành cho phần cao trào của cuộc nói chuyện.',
    'Ở bàn dựng, đừng cắt theo người đang nói mà theo người có điều đáng xem nhất lúc đó; dùng J-cut, L-cut để lời thoại tràn qua hình người nghe.',
    'Thay đổi tương quan theo diễn biến: bắt đầu bằng qua vai cân bằng rồi thu dần về cận cảnh, hoặc giữ một người ở cỡ rộng hơn để họ trông xa cách.',
  ],
  pitfalls: [
    'Vượt trục: một góc đặt sai phía khiến hai người cùng nhìn về một hướng, khán giả mất cảm giác họ đối diện nhau.',
    'Hai phía lệch cỡ cảnh hoặc độ cao máy mà không có ý đồ: một người trông to hơn hay cao hơn hẳn, tạo ra nghĩa ngoài ý muốn.',
    'Nhịp bóng bàn: cắt máy móc theo từng câu thoại khiến cảnh đều đều, mất trọng tâm cảm xúc.',
    'Dùng cho mọi cảnh: phim chỉ toàn qua vai và cận cảnh xen kẽ trông như phim truyền hình quay an toàn, mất cơ hội kể bằng không gian và dàn cảnh.',
  ],
  specs: [
    { label: 'Ống kính', value: '35–85mm, cùng tiêu cự cho hai phía' },
    { label: 'Độ cao máy', value: 'Ngang tầm mắt diễn viên, khớp nhau ở hai phía' },
    { label: 'Vị trí máy', value: 'Cùng một phía của trục hành động' },
    { label: 'Điểm nhìn', value: 'Sát cạnh ống kính, ở phía của người đối diện' },
    { label: 'Số máy', value: '1 máy quay lần lượt hai phía, hoặc 2 máy quay đồng thời' },
  ],
  variants: [
    {
      name: 'Qua vai (OTS)',
      text: 'Mỗi cú có vai và gáy người kia ở tiền cảnh, giữ cảm giác hai người cùng chung một không gian.',
    },
    {
      name: 'Cận cảnh đơn (clean single)',
      text: 'Chỉ một người trong khung, tách họ khỏi người đối diện; thường dùng khi cuộc trò chuyện leo thang hoặc cần cô lập nhân vật.',
    },
    {
      name: 'Nhìn gần thẳng ống kính',
      text: 'Diễn viên nhìn gần như vào ống kính, đặt khán giả vào vị trí người đối diện. Ozu và Jonathan Demme là hai đạo diễn nổi tiếng với lối này.',
    },
    {
      name: 'Bất đối xứng',
      text: 'Hai phía khác nhau về cỡ cảnh, góc máy hay độ dài, cho thấy sự chênh lệch quyền lực hoặc cảm xúc giữa hai người.',
    },
  ],
  examples: [
    {
      film: 'Late Spring',
      year: 1949,
      director: 'Yasujiro Ozu',
      scene:
        'Các cuộc trò chuyện giữa Noriko và người cha goá vợ được quay bằng những cú máy gần như chính diện, máy đặt thấp, mỗi người nhìn gần thẳng vào ống kính khi nói với người kia.',
      why: 'Ozu không theo quy tắc trục của Hollywood, hướng nhìn của hai người không đối xứng như thường lệ, nhưng khán giả vẫn hiểu họ nói với nhau. Cách quay chính diện đặt khán giả vào chỗ người đối diện, chịu trọn những cảm xúc kìm nén trên từng gương mặt.',
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Quay phim: Tak Fujimoto; dựng phim: Craig McKay',
      scene:
        'Trong các cuộc gặp giữa Clarice Starling và Hannibal Lecter qua vách kính nhà giam, hai người được quay bằng những cận cảnh gần chính diện, mỗi người nhìn gần như thẳng vào ống kính khi nói với người kia.',
      why: 'Khán giả lần lượt đứng vào chỗ của từng người: bị Lecter nhìn xuyên qua, rồi nhìn Clarice gắng giữ bình tĩnh. Cuộc đấu trí thành trải nghiệm trực tiếp, như thể chính khán giả đang bị thẩm vấn.',
    },
    {
      film: 'Heat',
      year: 1995,
      director: 'Michael Mann',
      scene:
        'Thám tử Vincent Hanna và tên trộm Neil McCauley ngồi đối diện nhau trong một quán ăn, lần đầu nói chuyện trực tiếp. Phần lớn cảnh được dựng bằng các cú qua vai luân phiên, gần như cân bằng tuyệt đối giữa hai người.',
      why: 'Sự đối xứng của hai phía biến cuộc trò chuyện thành ván cờ giữa hai đối thủ ngang tài: không ai lấn át về hình ảnh, mỗi người như tấm gương của người kia. Đây cũng là lần đầu Al Pacino và Robert De Niro cùng xuất hiện trong một cảnh, nên cách dựng mang thêm sức nặng ngoài phim.',
    },
    {
      film: 'Taste of Cherry',
      year: 1997,
      director: 'Abbas Kiarostami',
      scene:
        'Ông Badii lái xe quanh ngoại ô Tehran, lần lượt trò chuyện với những người đi nhờ xe để tìm ai đó chịu chôn ông nếu ông tự tử thành công. Các cuộc đối thoại trong xe được dựng hoàn toàn bằng cú máy đơn của người lái và người ngồi ghế bên.',
      why: 'Kiarostami thường quay riêng từng diễn viên, chính ông ngồi ở ghế đối diện để trò chuyện, nên hai nhân vật có thể chưa từng thực sự ngồi cạnh nhau. Shot/reverse shot ở đây cho thấy sức mạnh của dựng: cuộc gặp gỡ tồn tại nhờ cú cắt.',
    },
    {
      film: 'The Social Network',
      year: 2010,
      director: 'David Fincher',
      craft: 'Dựng phim: Kirk Baxter, Angus Wall',
      scene:
        'Mở phim, Mark Zuckerberg và bạn gái Erica nói chuyện trong một quán bar đông người. Lời thoại dồn dập được dựng bằng shot/reverse shot qua vai, nhịp cắt nhanh bám sát những câu nói chồng lên nhau, cho tới khi Erica chia tay anh.',
      why: 'Nhịp cắt nhanh, đều khiến cuộc trò chuyện giống một trận đấu, cho thấy Mark luôn nói nhiều hơn nghe. Chỉ bằng những cú cắt qua lại, cảnh mở đầu đặt ra nhịp độ và tính cách nhân vật cho cả bộ phim.',
    },
  ],
  history:
    'Những năm đầu, hai người nói chuyện thường được quay chung trong một khung toàn như trên sân khấu. Từ giữa thập niên 1910, phim Mỹ bắt đầu cắt qua lại giữa hai nhân vật bằng các góc gần đối nhau, và đến đầu thập niên 1920, shot/reverse shot đã là một phần quen thuộc của [[classical-hollywood|Hollywood cổ điển]], đi cùng quy tắc trục và khớp hướng nhìn.\n\nNhững năm đầu phim nói, máy quay bị nhốt trong buồng cách âm khiến góc máy kém linh hoạt, nhưng chỉ vài năm sau, đối thoại được quay bằng nhiều thiết lập máy (coverage) và shot/reverse shot thành xương sống của mọi cảnh thoại. Không phải ai cũng theo: [[yasujiro-ozu|Ozu]] tạo ra lối cắt chính diện riêng, không màng quy tắc 180 độ, và nhà nghiên cứu David Bordwell xem đó là một hệ thống thay thế hoàn chỉnh chứ không phải sai sót.\n\nNăm 1969, Jean-Pierre Oudart viết trên Cahiers du Cinéma về "khâu vá" (suture), lý thuyết cho rằng shot/reverse shot kéo khán giả vào vị trí nhân vật và giấu đi sự hiện diện của máy quay. Từ đó kỹ thuật này vừa là công cụ nghề vừa là đối tượng phê bình. Thời kỹ thuật số, quay hai máy đồng thời rẻ hơn nhiều, nên nhiều cảnh thoại hiện nay được quay cả hai phía cùng lúc, cho diễn viên chồng lời tự nhiên hơn.',
  milestones: [
    { year: 'giữa 1910s', text: 'Phim Mỹ bắt đầu cắt qua lại giữa hai nhân vật bằng các góc gần đối nhau.' },
    { year: 'đầu 1920s', text: 'Shot/reverse shot thành quy ước chuẩn của dựng liên tục Hollywood.' },
    { year: '1949', text: 'Late Spring tiêu biểu cho lối đối đáp chính diện của Ozu, đi ngược quy tắc trục.' },
    { year: '1969', text: 'Jean-Pierre Oudart đề xuất lý thuyết suture về cách shot/reverse shot cuốn khán giả vào phim.' },
    { year: '1991', text: 'The Silence of the Lambs dùng cận cảnh nhìn gần thẳng ống kính cho các cuộc đối đầu Starling và Lecter.' },
    { year: '1997', text: 'Taste of Cherry dựng cả những cuộc đối thoại mà hai diễn viên có thể không quay cùng nhau.' },
  ],
  artistry:
    'Shot/reverse shot được dùng nhiều đến mức trở thành vô hình, và chính vì thế nó là nơi phân biệt rõ người dựng giỏi với người dựng thường. Ở mức tầm thường, nó chỉ ghi lại ai đang nói. Ở mức cao, độ dài từng cú máy, khoảnh khắc chuyển sang người nghe, độ lệch cỡ cảnh giữa hai phía đều kể chuyện: ai đang thắng thế, ai đang nói dối, ai sắp vỡ oà.\n\nCác nhà lý thuyết theo hướng suture phê phán rằng nó buộc khán giả đồng nhất với nhân vật và che giấu tính dàn dựng của phim. Nhiều đạo diễn đã tìm lối khác: Ozu nhìn thẳng chính diện, Godard cố ý phá trục, nhiều phim hiện đại ưa two-shot tĩnh hoặc cú máy dài để giữ cả hai người trong một khung. Lời phê bình phổ biến nhất nhắm vào truyền hình: những cảnh thoại chỉ gồm qua vai và cận cảnh xen kẽ, quay an toàn để dựng kiểu gì cũng được, nhưng không còn ý đồ thị giác.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['intimacy', 'tension', 'romance', 'power'],
  related: [
    { id: 'over-the-shoulder', note: 'Cỡ cảnh hay dùng nhất cho mỗi phía của shot/reverse shot.' },
    { id: '180-degree-rule', note: 'Nền tảng không gian: mọi góc phải ở cùng một phía của trục để hai người trông như đối diện nhau.' },
    { id: 'eyeline-match', note: 'Hướng nhìn của hai người phải khớp nhau thì cú cắt qua lại mới đọc được là họ nhìn nhau.' },
    { id: 'two-shot', note: 'Lựa chọn thay thế: giữ cả hai người trong một khung, để không gian và dàn cảnh kể chuyện.' },
    { id: 'reaction-shot', note: 'Một nửa giá trị của shot/reverse shot nằm ở cú máy người nghe.' },
    { id: 'j-cut-l-cut', note: 'Gần như luôn đi cặp để lời thoại tràn qua hình người nghe, tránh nhịp bóng bàn.' },
    { id: 'direct-address', note: 'Khi diễn viên nhìn đúng vào ống kính trong shot/reverse shot, ranh giới với lối nói thẳng với khán giả trở nên rất mỏng.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Ozu and the Poetics of Cinema', author: 'David Bordwell', year: 1988, kind: 'book', note: 'Phân tích lối cắt chính diện và cách Ozu xử lý không gian ngoài quy tắc trục.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Shot reverse shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shot_reverse_shot' },
  ],
} satisfies Technique;
