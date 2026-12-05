import type { Technique } from '../../types';

export default {
  id: 'overhead-shot',
  category: 'angle',
  name: 'Overhead Shot',
  nameVi: 'Góc máy thẳng từ trên xuống',
  aliases: ['Top shot', 'Bird\'s-eye view', 'God\'s-eye view', 'Top-down shot', 'Góc chim bay', 'Góc đỉnh đầu'],
  tagline: 'Máy treo ngay trên đỉnh đầu, chúc thẳng 90°: không còn chân trời, con người thành hình vẽ trên mặt sàn.',
  definition:
    'Overhead shot là cú máy đặt ngay phía trên chủ thể với trục ống kính vuông góc mặt đất, tức chúc 90°. Độ cao máy từ 1,5–3 m cho mặt bàn hay một chiếc giường, 4–12 m cho cả căn phòng hoặc khoảng sân. Trong khung không có đường chân trời và gần như không có chiều sâu: người đứng chỉ còn đỉnh đầu và hai vai, người nằm thì lộ trọn gương mặt, đồ vật thành hình khối, sàn nhà thành mặt giấy. Nghề gọi nó bằng nhiều tên: top shot cho bản thấp và gần, bird\'s-eye view cho bản cao và rộng, God\'s-eye view khi cú máy mang hàm ý phán xét hay định mệnh.\n\n[[high-angle]] cũng nhìn xuống nhưng xiên 15–60°, vẫn giữ gương mặt và phối cảnh. [[aerial-shot]] được định nghĩa bằng phương tiện bay và quy mô địa hình; một cú aerial chúc thẳng thì đồng thời là overhead. Overhead được định nghĩa bằng hướng nhìn: thẳng đứng.',
  purpose: [
    'Đồ hoạ hoá: thân người, bàn ghế, bóng đổ thành đường nét và hoa văn. Thứ chỉ máy quay thấy được, người đứng trong cảnh thì không.',
    'Trình bày sơ đồ: ai ngồi đâu quanh bàn, vật gì nằm trên mặt bàn, lối đi nào thông với phòng nào. Thông tin không gian rõ nhất trong mọi góc máy.',
    'Cái nhìn của định mệnh: từ đỉnh đầu, nhân vật không thể nhìn lại máy, khán giả ở vào vị trí một thế lực đứng trên câu chuyện. Vì thế mới có tên God\'s-eye view.',
    'Bày ra hậu quả: sau bạo lực, một cú nhìn thẳng xuống hiện trường làm thời gian ngưng lại và buộc khán giả kiểm kê những gì vừa xảy ra.',
    'Đảo ngược: với người đang nằm, máy trên đỉnh lại là góc đối diện trực tiếp. Hai người nằm cạnh nhau trên giường hay bãi cỏ quay từ trên là một trong những khung thân mật nhất, không hề lạnh lùng.',
  ],
  whenToUse: [
    'Nhân vật nằm: trên giường, sàn nhà, bãi cỏ, mặt nước. Đây là cách duy nhất để thấy trọn gương mặt và tư thế của họ cùng lúc.',
    'Cận cảnh thao tác trên mặt phẳng: viết thư, bày bài, nấu ăn, lắp súng, trải bản đồ kế hoạch.',
    'Cảnh có đội hình hoặc vũ đạo mà vẻ đẹp nằm ở hình xếp trên mặt sàn.',
    'Ngay sau một biến cố, khi bạn muốn rút khán giả ra khỏi cảm xúc của nhân vật để nhìn toàn bộ hiện trường.',
    'Không nên dùng cho đoạn thoại cần đọc nét mặt người đang đứng hay ngồi: từ đỉnh đầu, diễn xuất gần như biến mất.',
  ],
  howTo: [
    'Tính độ cao theo vùng cần phủ. Trên cảm biến Super 35, ống 24mm ở độ cao 3 m lấy được một vùng sàn khoảng 3,1 × 1,7 m; muốn gấp đôi diện tích thì nâng máy hoặc đổi ống rộng hơn, nhưng tránh dưới 18mm vì méo rìa.',
    'Chọn cách treo máy. Mặt bàn: chân máy có tay ngang hoặc C-stand với đầu nghiêng 90°, chèn bao cát đối trọng. Cả phòng: goalpost (ống speed rail gác giữa hai chân combo) hoặc menace arm. Cao hơn: jib hay cần cẩu với đầu remote, hoặc tháo một ô trần trường quay.',
    'Cân máy vuông góc tuyệt đối: áp thước thuỷ lên vòng trước ống kính, rồi so các đường thẳng trong cảnh (mép bàn, mạch gạch) với mép khung. Lệch 2–3° đã trông như lỗi.',
    'Đánh sáng xiên từ hai bên ở góc thấp để vật thể có bóng đổ và khối. Đèn không thể nằm trên đỉnh vì máy đang ở đó; kiểm tra bóng của máy và tay đòn không rơi vào khung.',
    'Thiết kế mặt sàn như một bức tranh: màu ga giường, vân gỗ, hoa văn gạch, vị trí từng món đồ. Dàn diễn viên bằng dấu trên sàn và quyết định trước hướng nào là cạnh trên của khung.',
    'Ngắm và kéo nét qua monitor không dây, follow focus không dây. Mọi thứ treo trên đầu diễn viên phải có cáp an toàn thứ hai.',
    'Phương án ít tiền: kẹp điện thoại vào một thanh gỗ gác giữa hai lưng ghế hoặc hai giá sách; ngoài trời dùng drone nhỏ treo tại chỗ ở 5–10 m với gimbal chúc hết cỡ.',
  ],
  pitfalls: [
    'Máy chúc 80–85° thay vì 90°: các đường song song hội tụ nhẹ, khung hình không ra top shot mà cũng không ra góc cao. Cân lại cho vuông hẳn.',
    'Bóng tay đòn, bóng máy hoặc dây cáp đổ lên chủ thể vì nguồn sáng chính đặt quá cao. Hạ đèn và đưa ra hai bên.',
    'Dùng làm điểm nhấn quá thường xuyên: mỗi lần lên đỉnh đầu là một lần khán giả rời khỏi nhân vật, phim thành lạnh và kiểu cách.',
    'Treo máy không có cáp an toàn hoặc không đối trọng. Một thân máy điện ảnh rơi từ 3 m xuống là tai nạn nghiêm trọng.',
  ],
  specs: [
    { label: 'Góc chúc', value: '90°, sai số dưới 2°' },
    { label: 'Độ cao máy', value: '1,5–3 m (mặt bàn, giường); 4–12 m (phòng, sân)' },
    { label: 'Ống kính', value: '24–35mm; tránh dưới 18mm vì méo rìa' },
    { label: 'Vùng phủ tham khảo', value: '24mm trên Super 35 ở cao 3 m: khoảng 3,1 × 1,7 m' },
    { label: 'Thiết bị', value: 'Tay ngang, goalpost, menace arm, jib có đầu remote, drone' },
  ],
  variants: [
    {
      name: 'Top shot mặt bàn',
      text: 'Máy cao 1–2 m trên một mặt phẳng, quay tay và đồ vật. Dạng insert quen thuộc trong phim Wes Anderson và là khuôn mẫu của video nấu ăn trên mạng.',
    },
    {
      name: 'God\'s-eye view',
      text: 'Máy trên đỉnh một căn phòng hoặc hiện trường, thường tĩnh hoặc trôi rất chậm, mang nghĩa phán xét, định mệnh. Gắn với Hitchcock và Scorsese.',
    },
    {
      name: 'Top shot vũ đạo',
      text: 'Kiểu Busby Berkeley: máy treo thật cao, vũ công xếp thành hình vạn hoa chỉ đọc được từ trên. Về sau xuất hiện lại trong phim ca nhạc, MV và lễ khai mạc thể thao.',
    },
    {
      name: 'Bird\'s-eye view',
      text: 'Bản cao và rộng, thường từ cần cẩu hoặc drone, lấy cả một ngã tư, bãi biển, cánh đồng. Ranh giới với aerial shot chỉ còn là phương tiện.',
    },
    {
      name: 'Overhead trượt',
      text: 'Máy chúc thẳng và di chuyển ngang trên ray trần hoặc cáp, lướt qua nhiều căn phòng như nhìn vào nhà búp bê đã dỡ mái.',
    },
  ],
  examples: [
    {
      film: 'Footlight Parade',
      year: 1933,
      director: 'Lloyd Bacon',
      craft: 'Dàn dựng ca vũ: Busby Berkeley',
      scene:
        'Tiết mục "By a Waterfall": hàng chục vũ công bơi trong bể nước, xếp thành những vòng tròn và bông hoa xoè ra khép lại, quay thẳng từ trên xuống.',
      why: 'Không khán giả sân khấu nào thấy được hình này. Berkeley biên đạo cho ống kính chứ không cho hàng ghế, và top shot biến thân người thành hoa văn thuần tuý.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: John L. Russell',
      scene:
        'Thám tử Arbogast bước lên cầu thang nhà Bates. Phim cắt lên một cú máy từ đỉnh chiếu nghỉ đúng lúc một bóng người lao ra từ cửa phòng.',
      why: 'Từ trên đỉnh, khán giả không thể thấy mặt kẻ tấn công mà không có cảm giác bị giấu. Hitchcock còn muốn độ tương phản giữa cú máy xa này và cận cảnh gương mặt Arbogast ngay sau đó.',
    },
    {
      film: 'Taxi Driver',
      year: 1976,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Michael Chapman',
      scene:
        'Sau cuộc đấu súng, máy chúc thẳng từ trần, trôi chậm qua Travis trên ghế, các xác người, những cảnh sát đứng sững ở cửa rồi ra hành lang.',
      why: 'Tiếng súng dứt, thời gian đặc lại. Cái nhìn từ trần nhà tách khán giả khỏi Travis và bắt họ nhìn cuộc tàn sát như một hiện trường, không còn như một chiến công.',
    },
    {
      film: 'Minority Report',
      year: 2002,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Janusz Kamiński',
      scene:
        'Những con nhện máy tràn vào khu chung cư để quét võng mạc. Máy lướt phía trên các căn hộ không có trần, nhìn xuống từng gia đình đang sinh hoạt.',
      why: 'Cú overhead trượt dỡ mái mọi căn phòng cùng lúc. Một xã hội không còn chỗ riêng tư được diễn tả bằng đúng hình thức của góc máy.',
    },
    {
      film: 'Dogville',
      year: 2003,
      director: 'Lars von Trier',
      craft: 'Quay phim: Anthony Dod Mantle',
      scene:
        'Phim mở bằng cú nhìn thẳng xuống thị trấn: nhà cửa chỉ là những nét phấn vẽ trên sàn trường quay, dân thị trấn đi lại trong các căn nhà không tường.',
      why: 'Cú máy tuyên bố luật chơi của cả phim. Từ trên nhìn xuống, thị trấn là một sơ đồ nơi không ai giấu được ai, và khán giả được trao vị trí kẻ phán xét.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Quay phim: Robert Yeoman',
      scene:
        'Xuyên suốt phim, những món đồ then chốt như hộp bánh Mendl\'s, thư từ, báo chí được quay bằng insert chúc thẳng xuống mặt bàn, đặt ngay ngắn giữa khung.',
      why: 'Top shot mặt bàn hợp với thế giới phẳng, đối xứng của Anderson. Đồ vật được trình bày như hiện vật trong tủ kính, vừa cung cấp thông tin vừa tạo nhịp hài.',
    },
  ],
  history:
    'Chân máy không cho phép chúc thẳng xuống, nên trong hai thập niên đầu của điện ảnh góc này gần như vắng mặt. Thập niên 1920, nhiếp ảnh tiền phong mở đường: Rodchenko ở Moskva, Moholy-Nagy ở Berlin chụp phố xá từ ban công và tháp cao theo phương thẳng đứng, biến người đi đường thành chấm và bóng đổ.\n\nNgười đưa top shot vào điện ảnh đại chúng là Busby Berkeley, biên đạo Broadway tới Hollywood năm 1930. Cú nhìn từ đỉnh xuống đội vũ công đã có trong The Cocoanuts (1929), nhưng Berkeley biến nó thành nguyên tắc sáng tác từ Whoopee! (1930) rồi loạt phim Warner năm 1933: 42nd Street, Gold Diggers of 1933, Footlight Parade. Ông chỉ dùng một máy, treo thật cao, và người ta thường kể ông cho khoét mái trường quay để lấy thêm độ cao.\n\nSau chiến tranh, góc đỉnh đầu chuyển từ trang trí sang đạo đức. [[alfred-hitchcock|Hitchcock]] dùng nó cho những khoảnh khắc án mạng, còn [[martin-scorsese|Scorsese]] biến nó thành chữ ký, từ Taxi Driver (1976) về sau, thường được giới phê bình liên hệ với nền giáo dục Công giáo của ông. Đầu remote, máy số nhẹ và motion control khiến việc treo máy lên trần thành chuyện thường. Từ thập niên 2010, drone đưa bird\'s-eye view tới mọi đám cưới, còn video nấu ăn quay thẳng xuống mặt bếp biến top shot thành một trong những khung hình được xem nhiều nhất trên mạng.',
  milestones: [
    { year: '1929', text: 'The Cocoanuts có một cú máy nhìn từ đỉnh xuống đội vũ công xếp hình, một trong những top shot vũ đạo sớm của phim nói.' },
    { year: '1930', text: 'Busby Berkeley làm phim đầu tay ở Hollywood, Whoopee!, và bắt đầu biên đạo cho ống kính treo trên cao.' },
    { year: '1933', text: '42nd Street, Gold Diggers of 1933 và Footlight Parade định hình "Berkeley top shot" với các hình vạn hoa bằng thân người.' },
    { year: '1960', text: 'Psycho dùng cú máy từ đỉnh cầu thang trong cảnh giết Arbogast, vừa giấu mặt hung thủ vừa tạo cú sốc về cỡ hình.' },
    { year: '1976', text: 'Taxi Driver kết cuộc đấu súng bằng cú overhead trôi chậm qua hiện trường, hình mẫu cho God\'s-eye view hiện đại.' },
    { year: '2003', text: 'Dogville dựng cả bộ phim trên một sàn trường quay kẻ phấn và mở đầu bằng cú nhìn thẳng từ trên xuống.' },
    { year: '2010s', text: 'Drone dân dụng và video nấu ăn trên mạng xã hội đưa góc chúc thẳng thành hình ảnh hằng ngày.' },
  ],
  artistry:
    'Overhead là góc máy ít "người" nhất và nhiều "hình" nhất. Giá trị của nó nằm ở chỗ biến thế giới ba chiều thành bố cục phẳng, điều mà Siegfried Kracauer, khi viết về các đội vũ nữ xếp hình thập niên 1920, gọi là thứ trang trí làm từ đám đông: cá nhân tan vào hoa văn. Phim Berkeley thường được đọc bằng khái niệm ấy, vừa như đỉnh cao của khoái cảm thị giác, vừa như hình ảnh con người bị tiêu chuẩn hoá.\n\nNửa kia của truyền thống là cái nhìn phán xét. Hitchcock, Scorsese, von Trier dùng đỉnh đầu để đặt khán giả vào vị trí không thuộc về ai trong cảnh, nên cú máy luôn có vị lạnh. Đó cũng là giới hạn: lặp lại nhiều, nó thành tư thế trịch thượng hoặc thành mốt, như những cú drone chúc thẳng nối nhau trong video du lịch. Ngoại lệ đáng nhớ là khi người trong khung nằm ngửa nhìn lên: lúc ấy góc máy xa cách nhất lại thành góc đối diện, và overhead chứa được cả sự dịu dàng.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 3, cost: 3 },
  moods: ['objectivity', 'elegance', 'isolation', 'awe'],
  related: [
    { id: 'high-angle', note: 'Cùng nhìn xuống nhưng xiên 15–60°, còn giữ gương mặt và chiều sâu; overhead là điểm tận cùng của nó.' },
    { id: 'aerial-shot', note: 'Định nghĩa bằng phương tiện bay và quy mô địa hình; khi chúc thẳng xuống, hai khái niệm chồng lên nhau.' },
    { id: 'drone-shot', note: 'Drone là cách rẻ nhất hiện nay để có bird\'s-eye view ngoài trời, treo tại chỗ hoặc bay thẳng lên.' },
    { id: 'crane-shot', note: 'Cần cẩu với đầu remote cho phép đi từ góc ngang lên top shot trong một cú máy liền.' },
    { id: 'insert-shot', note: 'Top shot mặt bàn là dạng insert rõ ràng nhất cho thư từ, bản đồ, đồ vật.' },
    { id: 'planimetric-composition', note: 'Cùng tinh thần làm phẳng không gian; overhead làm phẳng theo trục dọc, bố cục planimetric theo trục ngang.' },
  ],
  references: [
    { title: 'Showstoppers: Busby Berkeley and the Tradition of Spectacle', author: 'Martin Rubin', year: 1993, kind: 'book' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock giải thích cú máy từ đỉnh cầu thang trong Psycho.' },
    { title: 'Bird\'s-eye view', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Bird%27s-eye_view' },
  ],
} satisfies Technique;
