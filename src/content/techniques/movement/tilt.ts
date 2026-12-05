import type { Technique } from '../../types';

export default {
  id: 'tilt',
  category: 'movement',
  name: 'Tilt',
  nameVi: 'Lia máy dọc',
  aliases: ['Tilt up', 'Tilt down', 'Lia dọc', 'Ngước máy', 'Chúc máy', 'Panoramique vertical'],
  tagline: 'Chân máy đứng yên, đầu máy ngẩng lên hoặc cúi xuống như ánh mắt dò từ chân lên đầu một người khổng lồ.',
  definition:
    'Tilt là chuyển động xoay máy quanh trục ngang trong khi chân máy đứng nguyên một chỗ: máy ngẩng lên (tilt up) hoặc cúi xuống (tilt down). Trong khung, cảnh vật trượt theo chiều dọc, từ mép dưới lên mép trên hoặc ngược lại. Vì điểm đặt máy không đổi, phối cảnh không đổi, nhưng góc nhìn thay đổi liên tục: một cú tilt up đi từ ngang tầm mắt sang [[low-angle|góc thấp]], tilt down đi về [[high-angle|góc cao]].\n\nTilt là người anh em theo chiều dọc của [[pan]]. Dễ nhầm nhất là [[pedestal]]: pedestal nâng hoặc hạ cả thân máy mà ống kính vẫn giữ phương ngang, nên khung hình trượt lên xuống như thang máy, còn tilt chỉ cúi ngẩng đầu máy nên đường thẳng đứng của toà nhà sẽ hội tụ dần khi máy ngước lên.',
  purpose: [
    'Đo chiều cao bằng thời gian: một vật càng mất nhiều giây để máy ngước hết, khán giả càng cảm thấy nó cao lớn, áp đảo.',
    'Phát lộ theo trình tự: lia từ đôi giày, khẩu súng, bàn tay lên tới gương mặt cho phép giữ danh tính nhân vật tới phút cuối của cú máy.',
    'Đổi quan hệ quyền lực ngay trong cú máy: điểm đầu ngang tầm mắt, điểm cuối ở góc thấp hoặc góc cao, khán giả thấy nhân vật lớn lên hoặc nhỏ lại mà không cần cắt.',
    'Nối đất với trời: ngước từ con người lên bầu trời, tán cây, ngọn tháp để mở cảnh sang chiều kích tâm linh, hoặc cúi từ bầu trời xuống mặt đất để kéo câu chuyện về đời thường.',
    'Đi theo hành động dọc: người leo thang, vật rơi, tên lửa phóng, chim bay lên.',
  ],
  whenToUse: [
    'Giới thiệu một nhân vật, sinh vật hay công trình mà kích thước là thông tin chính.',
    'Mở hoặc khép phim bằng chuyển động từ trời xuống đất, hay từ đất lên trời.',
    'Nhân vật nhìn lên hoặc nhìn xuống, và máy đi theo ánh mắt họ như một cú POV.',
    'Không nên tilt chỉ để nhét đủ một vật cao vào khung khi có thể lùi máy hoặc dùng ống rộng hơn; cú tilt vô cớ trông như người quay đang tìm khung.',
  ],
  howTo: [
    'Chốt khung đầu và khung cuối như hai bố cục hoàn chỉnh, rồi xác định động cơ: ánh mắt nhân vật, một vật đang rơi, hay ý định phát lộ.',
    'Cân chân máy bằng bọt thuỷ. Chân máy lệch ngang thì khi tilt, các đường dọc sẽ nghiêng dần sang một bên và rất khó sửa ở hậu kỳ.',
    'Cân bằng máy trên đầu fluid (chỉnh lò xo đối trọng hoặc dịch máy trên tấm đế) để máy đứng yên ở bất kỳ góc nào khi buông tay. Máy nặng mũi sẽ tự chúc xuống giữa cú tilt.',
    'Chọn tiêu cự theo ý đồ: 18–25mm làm các đường dọc hội tụ mạnh, toà nhà như vút lên; 50–85mm giữ đường dọc gần song song, cú tilt trông như ánh mắt bình thường.',
    'Tốc độ: theo cùng nguyên tắc chống giật như pan ở 24 fps, mép khung nên mất ít nhất 5 giây để quét qua một vật. Tilt chậm cho cảm giác uy nghi, tilt nhanh chỉ hợp khi bám một vật đang rơi hoặc bay.',
    'Giữ tĩnh 2–3 giây ở hai đầu cú máy cho bàn dựng, tăng và giảm tốc mềm. Đánh dấu điểm dừng trên vòng chia độ của đầu máy để phanh đúng.',
    'Ít tiền: chân máy ảnh có đầu video giá rẻ vẫn tilt được nếu tăng drag; gimbal ở chế độ khoá pan và chỉ bám trục tilt cho cú máy mượt khi cầm tay.',
  ],
  pitfalls: [
    'Đường chân trời và đường dọc xiên đi vì chân máy chưa cân: kiểm tra bọt thuỷ trước mỗi setup, không chỉ lúc đầu ngày.',
    'Máy tự trượt khi buông tay do không cân bằng: chỉnh đối trọng tới khi máy đứng yên ở cả góc ngửa lẫn góc chúc.',
    'Tilt lên trời và cháy sáng: phơi sáng thay đổi mạnh giữa mặt đất và bầu trời; đo cả hai đầu, chọn mức giữa hoặc kéo khẩu (iris pull) trong lúc lia.',
    'Dùng tilt thay pedestal khi cần giữ đường dọc thẳng, như mặt tiền kiến trúc hay cảnh cần trông khách quan: khi đó phải nâng hạ thân máy chứ không ngửa đầu máy.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Chân máy với đầu fluid có đối trọng, hoặc đầu bánh răng' },
    { label: 'Góc xoay', value: 'Thường 20–60°; tới 90° khi đi từ chân lên đỉnh vật cao' },
    { label: 'Tốc độ an toàn ở 24 fps', value: 'Mép khung mất từ 5 giây trở lên để quét hết một vật' },
    { label: 'Ống kính', value: '18–25mm cho đường dọc hội tụ; 50–85mm cho cái nhìn tự nhiên' },
    { label: 'Ê-kíp máy', value: '1 operator; thêm focus puller khi khoảng cách tới vật đổi nhiều' },
  ],
  variants: [
    {
      name: 'Tilt up',
      text: 'Ngước máy từ dưới lên. Dùng để giới thiệu nhân vật quyền lực, phát lộ chiều cao, hoặc mở ra bầu trời. Điểm cuối thường là một góc thấp.',
    },
    {
      name: 'Tilt down',
      text: 'Cúi máy từ trên xuống. Hay dùng để mở cảnh từ bầu trời, ngọn cây, biển hiệu xuống nhân vật, hoặc kết thúc ở một vật nằm dưới đất mà nhân vật chưa nhận ra.',
    },
    {
      name: 'Tilt kết hợp pan',
      text: 'Đầu máy xoay đồng thời hai trục thành đường chéo, ví dụ bám một quả bóng bay vút lên. Đây là cách operator chỉnh khung hằng ngày, khó nhận ra nhưng có mặt ở khắp nơi.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Hình đầu tiên của phim là tấm biển "NO TRESPASSING" trên hàng rào lưới sắt. Máy ngước dần lên theo hàng rào rồi, qua một chuỗi dissolve, vượt các lớp rào và cổng mang chữ K tới lâu đài Xanadu. Ở cảnh kết, từ làn khói bốc lên ống khói, hình dissolve về hàng rào và máy cúi xuống, dừng lại đúng tấm biển ấy.',
      why: 'Cú ngước lên ở đầu phim biến khán giả thành kẻ đột nhập đang trèo qua những bức tường Kane dựng quanh đời mình. Cú cúi xuống ở cuối khép cánh cửa lại: sau hai giờ điều tra, ta vẫn đứng ngoài hàng rào, và bí mật về con người ấy vẫn không cho phép ai bước vào.',
    },
    {
      film: 'Star Wars',
      year: 1977,
      director: 'George Lucas',
      craft: 'Quay phim: Gilbert Taylor',
      scene:
        'Dòng chữ mở đầu trôi khuất vào không gian. Máy cúi xuống khỏi bầu trời sao, lộ ra một hành tinh và các vệ tinh của nó, rồi một con tàu nhỏ lao qua đầu khán giả, bị một chiến hạm khổng lồ đuổi theo.',
      why: 'Cú tilt down chuyển khán giả từ trang chữ sang thế giới truyện, và đặt mặt phẳng hành tinh làm mốc để kích thước áp đảo của chiến hạm có chỗ để so sánh.',
    },
    {
      film: 'Jurassic Park',
      year: 1993,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Dean Cundey',
      scene:
        'Grant đứng sững trên xe, quay đầu Ellie về phía đồng cỏ. Máy lộ ra thân một con brachiosaurus rồi ngước dần theo chiếc cổ dài lên tới cái đầu đang ăn lá trên ngọn cây.',
      why: 'Thời gian máy cần để đi hết chiếc cổ chính là thước đo kích thước của con khủng long. Khán giả ngước nhìn cùng nhịp với nhân vật và chia sẻ cảm giác choáng ngợp của họ.',
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      director: 'Terrence Malick',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Xuyên suốt phần ký ức tuổi thơ ở Texas, máy nhiều lần rời các cậu bé và người mẹ để ngước lên tán cây, ánh nắng xuyên qua lá và bầu trời.',
      why: 'Những cú tilt up nối sinh hoạt gia đình với câu hỏi về Thượng đế mà nhân vật thì thầm qua lời kể. Chuyển động ngước lên trở thành cử chỉ cầu nguyện bằng hình ảnh.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Alfonso Cuarón',
      scene:
        'Cảnh mở đầu: máy chúc xuống nền gạch đang được dội nước, trong vũng nước phản chiếu một chiếc máy bay bay qua. Cảnh kết: Cleo leo cầu thang lên sân thượng và máy ngước lên bầu trời, nơi một chiếc máy bay khác đi ngang.',
      why: 'Hai cú máy nối đất với trời đóng khung toàn bộ bộ phim. Cleo thuộc về nền gạch và công việc lau chùi, còn bầu trời là nơi đời sống bên ngoài trôi qua mà cô chỉ nhìn thấy từ xa.',
    },
  ],
  history:
    'Tilt có mặt từ những năm đầu điện ảnh, khi đầu máy được làm để xoay được theo cả hai trục, nhưng trong suốt thời phim câm nó hiếm hơn pan nhiều: khung 1.33:1 đã khá cao, và máy quay quay tay đặt trên chân gỗ khó vừa quay tay vừa ngửa máy đều đặn.\n\nĐầu bánh răng (geared head) với hai tay quay, một cho pan và một cho tilt, trở thành tiêu chuẩn trong trường quay Hollywood từ thời phim nói. Nó cho phép operator vẽ những đường cong mềm bằng cách phối hợp hai tay, và tilt trở thành thao tác chỉnh khung vô hình khi diễn viên đứng lên ngồi xuống. Đầu fluid xuất hiện từ cuối thập niên 1940 giúp một người tilt mượt bằng một tay cầm.\n\nTừ thập niên 1950, màn ảnh rộng làm cú pan dễ hơn và cú tilt khó hơn, vì khung thấp dẹt buộc máy phải đi một quãng dài mới hết một vật cao. Chính vì vậy, các phim bom tấn khai thác tilt để phô diễn kích thước: tàu vũ trụ, khủng long, toà nhà. Ở chiều ngược lại, các đạo diễn chiêm nghiệm như [[terrence-malick|Terrence Malick]] biến cú ngước lên trời thành chữ ký thẩm mỹ.',
  milestones: [
    { year: '1930s', text: 'Đầu bánh răng hai tay quay thành tiêu chuẩn trường quay, tilt trở thành thao tác chỉnh khung hằng ngày.' },
    { year: 'cuối 1940s', text: 'Đầu fluid ra đời, cho phép tilt mượt bằng một tay cầm.' },
    { year: '1977', text: 'Star Wars mở đầu bằng cú tilt down từ bầu trời sao xuống hành tinh, một trong những cú tilt nổi tiếng nhất.' },
    { year: '1993', text: 'Jurassic Park dùng tilt up dọc cổ brachiosaurus làm cú phát lộ chiều cao.' },
    { year: '2011', text: 'The Tree of Life biến những cú ngước lên tán cây thành nhịp thị giác của cả bộ phim.' },
  ],
  artistry:
    'Tilt là chuyển động của sự ngưỡng mộ và sợ hãi, vì ngoài đời ta chỉ ngửa cổ nhìn thứ lớn hơn mình. Sức mạnh của nó nằm ở thời gian: một cú cắt cho thấy toà tháp cao, một cú tilt bắt khán giả trải qua chiều cao đó từng giây. Cú tilt từ chân lên mặt cũng là một trong những cách lâu đời nhất để trì hoãn danh tính nhân vật.\n\nChính vì gắn chặt với ý nghĩa "lớn lao", tilt dễ thành sáo: cú ngước từ giày bốt lên mặt người hùng, hay cú tilt lên trời ở đoạn kết để báo hiệu siêu thoát, đã được dùng tới mòn. Những cú tilt đáng nhớ thường tìm thấy hàm ý trong trục dọc, như cách Cuarón đặt nhân vật dưới mặt đất và đời sống bên ngoài trên bầu trời, thay vì chỉ dùng nó để đo kích thước.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['awe', 'power', 'revelation', 'calm'],
  related: [
    { id: 'pan', note: 'Cùng xoay máy tại chỗ nhưng theo trục dọc thay vì trục ngang; hai chuyển động hay phối hợp thành đường chéo.' },
    { id: 'pedestal', note: 'Dễ nhầm nhất: pedestal nâng hạ cả thân máy, đường dọc giữ thẳng; tilt chỉ ngửa cúi đầu máy, góc nhìn thay đổi.' },
    { id: 'low-angle', note: 'Điểm đến quen thuộc của tilt up: kết thúc ở góc thấp làm nhân vật hoặc công trình trông áp đảo.' },
    { id: 'high-angle', note: 'Điểm đến của tilt down: khán giả nhìn xuống, chủ thể nhỏ lại.' },
    { id: 'reveal-shot', note: 'Tilt là cách đơn giản để phát lộ theo trình tự, từ chi tiết lên toàn thể.' },
    { id: 'crane-shot', note: 'Khi cần vừa ngước vừa bay lên theo vật cao, người ta chuyển từ tilt sang cần cẩu.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Tilt (camera)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Tilt_(camera)' },
  ],
} satisfies Technique;
