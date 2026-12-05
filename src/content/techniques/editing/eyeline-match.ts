import type { Technique } from '../../types';

export default {
  id: 'eyeline-match',
  category: 'editing',
  name: 'Eyeline Match',
  nameVi: 'Khớp hướng nhìn',
  aliases: ['Eye-line match', 'Glance-object cut', 'Cắt theo ánh nhìn', 'Khớp ánh mắt'],
  tagline: 'Nhân vật ngước nhìn ra ngoài khung, cú cắt cho ta thấy điều họ thấy, và hai hình lập tức gắn vào nhau bằng một sợi dây vô hình.',
  definition:
    'Khớp hướng nhìn là cú cắt nối cú máy một nhân vật đang nhìn ra ngoài khung với cú máy thứ họ đang nhìn, sao cho hướng và độ cao ánh mắt khớp với vị trí của đối tượng. Nhân vật ngước lên về bên phải thì cú sau cho thấy một vật ở trên cao, quay từ góc thấp tương ứng. Khán giả tự nối hai hình thành quan hệ nhìn và được nhìn, dù hai cú có thể được quay ở hai nơi, hai ngày khác nhau.\n\nKỹ thuật này khác [[point-of-view|cú máy chủ quan]]: cú máy chủ quan đặt máy đúng vị trí mắt nhân vật, còn khớp hướng nhìn chỉ cần cú sau cho thấy đối tượng theo hướng tương ứng, có thể từ một góc trung lập. Nó là nền móng của [[shot-reverse-shot|cắt đối đáp]] và là cơ chế để [[kuleshov-effect|hiệu ứng Kuleshov]] vận hành: điều nhân vật nhìn thấy quyết định cách ta đọc gương mặt họ.',
  purpose: [
    'Định hướng không gian: khán giả hiểu vị trí tương đối giữa nhân vật và đối tượng mà không cần một cú toàn cảnh.',
    'Chia sẻ sự chú ý của nhân vật: ta nhìn thứ họ nhìn, nên đồng hành cùng nỗi tò mò, sợ hãi hay ham muốn của họ.',
    'Tạo hồi hộp và phát lộ: trì hoãn cú máy đối tượng sau ánh nhìn, hoặc cho thấy dần từng phần, khiến khán giả chờ điều nhân vật đã thấy.',
    'Tạo nghĩa cho gương mặt: cùng một ánh nhìn, đặt cạnh những đối tượng khác nhau sẽ cho những cảm xúc khác nhau.',
    'Kết nối hai không gian xa nhau: một người nhìn qua cửa sổ, ống nhòm hay qua đám đông, cú cắt đưa ta tới nơi họ nhìn mà vẫn giữ logic không gian.',
  ],
  whenToUse: [
    'Nhân vật phát hiện điều gì đó, một người, một vật, một dấu hiệu, mà khán giả cần thấy cùng lúc với họ.',
    'Cảnh quan sát, theo dõi, nhìn trộm, nơi chính hành vi nhìn là trung tâm của cảnh.',
    'Xây dựng ham muốn hoặc cám dỗ: ánh mắt lặp đi lặp lại về một đối tượng cho thấy nhân vật đang bị thu hút.',
    'Dựng không gian bằng cắt ghép khi không thể quay nhân vật và đối tượng trong cùng khung (cảnh nguy hiểm, kỹ xảo, hai bối cảnh khác nhau).',
    'Không nên dùng khi muốn khán giả nghi ngờ điều nhân vật thấy mà không có dấu hiệu gì khác: một ánh nhìn rõ ràng khiến khán giả mặc định tin vào cú đối tượng.',
  ],
  howTo: [
    'Xác định vị trí đối tượng so với nhân vật trên sơ đồ bối cảnh: trái hay phải, cao hay thấp, xa hay gần. Mọi thiết lập máy sau đó tuân theo sơ đồ này.',
    'Quay cú nhìn: đặt một điểm đánh dấu (băng dính màu, bàn tay trợ lý, đầu chân đèn) đúng hướng và độ cao của đối tượng cho diễn viên nhìn vào. Đối tượng ở xa thì ánh mắt gần như song song; ở gần thì mắt hội tụ và lệch rõ khỏi ống kính.',
    'Quay cú đối tượng với góc máy nhất quán: nhân vật nhìn xuống thì cú đối tượng thường hơi chúc; nhìn lên thì máy hơi ngước. Giữ cùng một phía trục với cú nhìn.',
    'Chừa khoảng trống phía trước ánh nhìn (lead room) trong cú nhìn để hướng mắt đọc rõ trước khi cắt.',
    'Ở bàn dựng, cắt khi ánh mắt đã dừng hẳn trên đối tượng hoặc khi biểu cảm vừa bắt đầu thay đổi, tránh cắt lúc mắt đang đảo.',
    'Với cảnh phát lộ, sắp theo nhịp nhìn, thấy, phản ứng; có thể lặp chuỗi này nhiều lần với cú đối tượng chặt dần để tăng căng thẳng.',
  ],
  pitfalls: [
    'Hướng nhìn sai phía hoặc sai độ cao: nhân vật nhìn lên nhưng vật nằm dưới đất, khán giả mất phương hướng hoặc hiểu sai.',
    'Cú đối tượng vượt trục, khiến không gian bị lật ngược so với cú nhìn.',
    'Diễn viên nhìn vào khoảng không vì thiếu điểm đánh dấu: ánh mắt trôi, không tập trung, khán giả không tin họ đang nhìn một thứ cụ thể.',
    'Dùng đều đặn ở mọi cảnh, biến phim thành chuỗi nhìn rồi thấy đơn điệu; đôi khi để nhân vật và đối tượng cùng trong một khung lại mạnh hơn.',
  ],
  specs: [
    { label: 'Cấu trúc', value: 'Cú nhìn, cú đối tượng, có thể thêm cú phản ứng' },
    { label: 'Điểm nhìn', value: 'Đánh dấu đúng hướng và độ cao của đối tượng' },
    { label: 'Góc cú đối tượng', value: 'Khớp độ cao và hướng của ánh mắt' },
    { label: 'Trục', value: 'Hai cú máy cùng một phía của trục hành động' },
  ],
  variants: [
    {
      name: 'Khớp hướng nhìn khách quan',
      text: 'Cú đối tượng quay từ một góc trung lập, không đặt ở vị trí mắt nhân vật; khán giả biết nhân vật đang nhìn nhưng không nhìn qua mắt họ.',
    },
    {
      name: 'Cú máy chủ quan (POV)',
      text: 'Cú đối tượng đặt đúng vị trí mắt nhân vật, đôi khi kèm rung lắc hoặc khung che (ống nhòm, lỗ khoá) để nhấn mạnh tính chủ quan.',
    },
    {
      name: 'Khớp ngược',
      text: 'Đối tượng xuất hiện trước, rồi mới cắt sang người đang nhìn nó, tạo bất ngờ về việc ai đang quan sát.',
    },
    {
      name: 'Nhìn lẫn nhau',
      text: 'Hai người nhìn nhau qua một khoảng cách, hướng nhìn ngược chiều nhau; đây là dạng cơ bản của shot/reverse shot.',
    },
  ],
  examples: [
    {
      film: 'Bicycle Thieves',
      year: 1948,
      director: 'Vittorio De Sica',
      scene:
        'Sau cả ngày tìm kiếm vô vọng, Antonio ngồi trên vỉa hè gần sân vận động. Ánh mắt ông liên tục chuyển giữa một chiếc xe đạp không ai trông dựng ở cửa một toà nhà và dòng người đạp xe ùn ùn qua lại.',
      why: 'Mỗi lần ông nhìn, cú cắt cho thấy chiếc xe lẻ loi hoặc hàng trăm chiếc xe của người khác, và khán giả hiểu cám dỗ đang lớn dần trong ông mà không cần lời thoại. Khớp hướng nhìn biến một quyết định đạo đức thành một chuỗi ánh mắt.',
    },
    {
      film: 'The Birds',
      year: 1963,
      director: 'Alfred Hitchcock',
      craft: 'Dựng phim: George Tomasini',
      scene:
        'Melanie ngồi chờ trên băng ghế trước sân trường, sau lưng là khung leo trèo. Từng con quạ một đậu xuống khung mà cô không hay biết. Khi cô dõi mắt theo một con chim đang bay, cú cắt cho thấy khung leo trèo giờ đã kín đặc quạ.',
      why: 'Khán giả biết trước Melanie, nên mỗi lần phim quay lại khung leo trèo đông thêm là một nhịp hồi hộp. Đến khi ánh mắt cô và cú đối tượng gặp nhau, phát hiện của nhân vật trùng với nỗi sợ đã tích tụ trong khán giả.',
    },
    {
      film: 'Jaws',
      year: 1975,
      director: 'Steven Spielberg',
      craft: 'Dựng phim: Verna Fields',
      scene:
        'Cảnh sát trưởng Brody ngồi trên bãi biển đông người, căng mắt nhìn ra biển. Mỗi lần anh nhìn, cú cắt cho thấy một thứ có thể là cá mập: một cô gái hét lên khi đùa với bạn trai, một cái đầu đen nhô khỏi mặt nước hoá ra là ông già đội mũ bơi, một chú chó đang bơi.',
      why: 'Chuỗi khớp hướng nhìn đặt khán giả vào trạng thái cảnh giác của Brody, nên những báo động giả vừa làm ta thót tim vừa làm ta mệt mỏi như anh. Khi cuộc tấn công thật xảy ra, khán giả đã căng sẵn, và ánh mắt Brody được nối thẳng vào cú dolly zoom nổi tiếng.',
    },
    {
      film: 'Carol',
      year: 2015,
      director: 'Todd Haynes',
      craft: 'Dựng phim: Affonso Gonçalves',
      scene:
        'Ở cảnh cuối, Therese bước vào phòng ăn của một khách sạn, dò tìm giữa những bàn đông người. Cú máy theo ánh nhìn của cô lướt qua đám đông rồi dừng lại ở Carol, và Carol ngẩng lên nhìn lại cô.',
      why: 'Cả phim được xây bằng những ánh nhìn kín đáo giữa hai người phụ nữ trong một xã hội không cho phép họ công khai. Khi ánh nhìn của Therese được đáp lại trong một cú khớp hướng nhìn trọn vẹn, khoảnh khắc ấy mang sức nặng của cả câu chuyện mà không cần lời.',
    },
  ],
  history:
    'Một trong những ví dụ sớm của khớp hướng nhìn là phim ngắn Grandma\'s Reading Glass (1900) của George Albert Smith: cậu bé cầm kính lúp nhìn đồ vật, và phim cắt sang những cận cảnh phóng to trong khung tròn như nhìn qua kính. Cùng thời kỳ, Smith làm As Seen Through a Telescope với cấu trúc tương tự. Những phim này cho thấy khán giả sẵn sàng hiểu một cú cắt là "thứ nhân vật đang nhìn thấy".\n\nTrong thập niên 1910, khi [[continuity-editing|dựng liên tục]] được chuẩn hoá ở Hollywood, khớp hướng nhìn trở thành một trong những công cụ chính để nối không gian, cùng với quy tắc trục và cắt theo hành động. Ở Liên Xô, các thí nghiệm của Kuleshov cho thấy ánh nhìn có thể nối bất kỳ gương mặt nào với bất kỳ vật gì, và nghĩa nảy ra từ chính sự nối ấy.\n\n[[alfred-hitchcock|Hitchcock]] là người khai thác khớp hướng nhìn có hệ thống nhất, coi chuỗi nhìn, thấy, phản ứng là nền của điện ảnh chủ quan, từ Rear Window (1954) đến The Birds (1963). Thuật ngữ eyeline match phổ biến trong giới học thuật qua các sách của David Bordwell và Kristin Thompson. Ngày nay, khi kỹ xảo cho phép ghép diễn viên với những thứ không hề có mặt trên trường quay, khớp hướng nhìn càng quan trọng: một ánh mắt đặt đúng chỗ là thứ khiến khán giả tin rằng sinh vật kỹ thuật số thật sự đứng trước nhân vật.',
  milestones: [
    { year: '1900', text: 'Grandma\'s Reading Glass của George Albert Smith nối cậu bé cầm kính lúp với những gì cậu nhìn thấy, một trong những ví dụ sớm của khớp hướng nhìn.' },
    { year: '1910s', text: 'Khớp hướng nhìn trở thành công cụ chính của dựng liên tục Hollywood để nối không gian.' },
    { year: '1948', text: 'Bicycle Thieves dùng chuỗi ánh mắt để kể cám dỗ của nhân vật mà không cần lời thoại.' },
    { year: '1954', text: 'Rear Window xây cả bộ phim trên chuỗi nhìn, thấy, phản ứng.' },
    { year: '1963', text: 'The Birds dùng khớp hướng nhìn trì hoãn cho cảnh đàn quạ trên khung leo trèo.' },
    { year: '1975', text: 'Jaws biến chuỗi ánh nhìn của Brody trên bãi biển thành một trường đoạn hồi hộp.' },
  ],
  artistry:
    'Khớp hướng nhìn là kỹ thuật khiêm tốn nhưng gánh một phần lớn sức kể của điện ảnh: nó biến hành vi nhìn thành chuyện kể. Mỗi lần thấy nhân vật nhìn rồi thấy điều họ thấy, ta không chỉ nhận thông tin mà nhận cả tư thế của người nhìn: tò mò, sợ hãi, thèm khát. Laura Mulvey, trong bài luận năm 1975 về khoái cảm thị giác, phân tích cách điện ảnh cổ điển dùng chuỗi nhìn và được nhìn để đặt khán giả vào ánh mắt của nhân vật nam, cho thấy một kỹ thuật tưởng trung tính lại mang theo cả một hệ tư tưởng.\n\nỞ tay những đạo diễn giỏi, khớp hướng nhìn là công cụ điều khiển hồi hộp tinh vi: trì hoãn cú đối tượng, cho khán giả thấy trước nhân vật, hoặc lật ngược để người nhìn hoá ra đang bị nhìn. Giới hạn của nó nằm ở sự lặp lại: một phim chỉ toàn chuỗi nhìn rồi thấy trở nên thụ động, nhân vật thành những cặp mắt dẫn đường thay vì những con người hành động.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['subjectivity', 'mystery', 'revelation', 'tension'],
  related: [
    { id: 'point-of-view', note: 'Dạng chủ quan nhất của khớp hướng nhìn: cú đối tượng đặt đúng vị trí mắt nhân vật.' },
    { id: 'shot-reverse-shot', note: 'Hai khớp hướng nhìn ngược chiều nối nhau thành cắt đối đáp.' },
    { id: 'kuleshov-effect', note: 'Nguyên lý tâm lý đứng sau: điều nhân vật nhìn thấy quyết định cách khán giả đọc gương mặt họ.' },
    { id: 'reaction-shot', note: 'Thường khép chuỗi nhìn, thấy bằng một cú phản ứng.' },
    { id: '180-degree-rule', note: 'Giữ hai cú máy cùng phía trục để hướng nhìn và vị trí đối tượng không bị lật.' },
    { id: 'headroom-lead-room', note: 'Khoảng trống phía trước ánh mắt giúp hướng nhìn đọc rõ trước khi cắt.' },
    { id: 'insert-shot', note: 'Cú đối tượng thường là một insert: lá thư, đồng hồ, món đồ nhân vật vừa để ý.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Classical Hollywood Cinema', author: 'David Bordwell, Janet Staiger, Kristin Thompson', year: 1985, kind: 'book', note: 'Lịch sử hình thành các quy ước dựng liên tục, trong đó có khớp hướng nhìn.' },
    { title: 'Visual Pleasure and Narrative Cinema', author: 'Laura Mulvey', year: 1975, kind: 'article' },
    { title: 'Eyeline match', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Eyeline_match' },
  ],
} satisfies Technique;
