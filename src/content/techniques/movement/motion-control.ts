import type { Technique } from '../../types';

export default {
  id: 'motion-control',
  category: 'movement',
  name: 'Motion Control',
  nameVi: 'Motion control (máy quay điều khiển bằng máy tính)',
  abbr: 'MoCo',
  aliases: ['Motion control photography', 'Robot camera', 'Cánh tay robot quay phim'],
  tagline: 'Một cánh tay robot lặp lại cùng một chuyển động máy chính xác tuyệt đối, lần này qua lần khác, để ghép những thứ không thể cùng có mặt.',
  definition:
    'Motion control là hệ thống điều khiển chuyển động máy quay bằng máy tính: dolly, cần cẩu hoặc cánh tay robot được gắn mô-tơ trên mọi trục (trượt, nâng, xoay cần, lia, nghiêng, lấy nét, zoom), ghi lại một đường đi và tái hiện nó y hệt bao nhiêu lần cũng được. Nhờ khả năng lặp lại, đoàn phim quay được nhiều lượt (pass) với cùng một chuyển động: một lượt có diễn viên, một lượt nền trống, một lượt mô hình, một lượt cùng diễn viên ở vị trí khác, rồi ghép lại ở hậu kỳ mà mọi lớp vẫn khớp phối cảnh.\n\nTrong khung hình, khán giả thường không nhận ra motion control; họ chỉ thấy một cú máy mượt mà, trong đó một diễn viên xuất hiện hai lần, một con tàu vũ trụ mô hình lướt qua như thật, hay thời gian trôi nhanh trong khi máy vẫn chuyển động. Khác với [[crane-shot]] hay [[tracking-shot]] do người điều khiển, motion control loại bỏ sai số con người; khác với máy quay ảo trong CGI, nó ghi lại vật thể thật.',
  purpose: [
    'Ghép lớp liền mạch: kết hợp người thật, mô hình, CGI và nền trong một cú máy có chuyển động mà không lộ đường nối.',
    'Nhân bản diễn viên: một người đóng nhiều vai trong cùng khung hình mà máy vẫn chuyển động tự nhiên, không bị khoá cứng.',
    'Tạo chuyển động vượt sức người: tốc độ cực cao và chính xác tuyệt đối, như cánh tay robot lao theo giọt nước trong quảng cáo quay tốc độ cao.',
    'Làm chủ mô hình thu nhỏ: chuyển động máy được tính theo tỉ lệ để mô hình trông khổng lồ và nặng nề như thật.',
    'Kết hợp thời gian: time-lapse có chuyển động máy, hoặc chồng các thời điểm khác nhau của cùng một nơi trong một khung.',
  ],
  whenToUse: [
    'Cảnh một diễn viên đóng hai hay nhiều vai cùng xuất hiện và tương tác trong khung có máy di chuyển.',
    'Cảnh mô hình thu nhỏ, phương tiện, sinh vật cần ghép với người thật.',
    'Quảng cáo sản phẩm tốc độ cao: chất lỏng bắn, đồ vật bay, cần chuyển động chính xác và lặp lại.',
    'Nhân bản đám đông bằng cách ghép nhiều lượt quần chúng quay cùng một chuyển động.',
    'Không nên dùng cho cảnh cần sự tự phát và ứng biến; motion control đòi hỏi mọi thứ được lập trình trước.',
  ],
  howTo: [
    'Previz: thiết kế đường đi máy trong phần mềm 3D, xác định các lượt cần quay và phần nào sẽ ghép ở hậu kỳ.',
    'Chọn hệ thống: Milo hoặc Cyclops của Mark Roberts Motion Control cho phim truyện; cánh tay robot tốc độ cao Bolt cho quảng cáo; cẩu ống lồng có mô-tơ như Technodolly cho cú máy dài.',
    'Lập trình chuyển động: đặt các điểm khoá bằng tay điều khiển hoặc nhập từ previz, kiểm tra tốc độ và gia tốc để an toàn cho diễn viên và bối cảnh.',
    'Quay các lượt: lượt diễn viên ở vai A, lượt cùng diễn viên ở vai B (đổi trang phục, hoá trang), lượt nền trống (clean plate), lượt tham chiếu ánh sáng. Giữ ánh sáng và tiêu cự không đổi giữa các lượt.',
    'Dùng diễn viên đóng thế hoặc vật đánh dấu ở vị trí nhân vật còn lại để diễn viên chính nhìn đúng hướng; phát lại thoại của lượt trước qua tai nghe để khớp nhịp.',
    'Xuất dữ liệu chuyển động sang phần mềm kỹ xảo để CGI khớp chính xác với máy thật.',
    'Phương án ít tiền: slider hoặc đầu lia có mô-tơ lập trình được (Edelkrone, Rhino, eMotimo) cho cú máy ngắn lặp lại, đủ để nhân bản diễn viên hay quay time-lapse có chuyển động.',
  ],
  pitfalls: [
    'Ánh sáng thay đổi giữa các lượt, nhất là ngoài trời, làm các lớp ghép lệch màu và bóng. Quay trong studio hoặc dồn các lượt vào khoảng thời gian ngắn.',
    'Diễn viên nhìn sai hướng khi đóng cặp với chính mình; dùng người đóng thế, dấu băng dính và phát lại thoại qua tai nghe.',
    'Chuyển động trông máy móc, quá hoàn hảo; thêm gia tốc mềm hoặc chút dao động để giống người điều khiển.',
    'An toàn: cánh tay robot tốc độ cao có thể gây thương tích nghiêm trọng; thiết lập vùng cấm và người giám sát nút dừng khẩn cấp.',
    'Chi phí và thời gian setup lớn; chỉ dùng khi việc lặp lại chuyển động là bắt buộc, không phải vì nó tiện.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Milo, Cyclops, Bolt (MRMC), Technodolly hoặc slider có mô-tơ' },
    { label: 'Trục điều khiển', value: 'Thường 6–10 trục, gồm cả lấy nét và zoom' },
    { label: 'Độ lặp lại', value: 'Đủ chính xác để các lượt ghép khớp nhau tới từng điểm ảnh' },
    { label: 'Ê-kíp', value: 'Kỹ thuật viên motion control, người lập trình, giám sát kỹ xảo' },
    { label: 'Thời gian setup', value: 'Vài giờ tới một ngày cho mỗi cú máy phức tạp' },
  ],
  variants: [
    {
      name: 'Ghép nhiều lượt',
      text: 'Kiểu kinh điển: cùng một chuyển động lặp lại để quay các lớp riêng như diễn viên, nền, mô hình, rồi ghép lại.',
    },
    {
      name: 'Nhân bản diễn viên',
      text: 'Một diễn viên đóng nhiều vai trong cùng khung có máy di chuyển, như Dead Ringers hay Back to the Future Part II.',
    },
    {
      name: 'Robot tốc độ cao',
      text: 'Cánh tay như Bolt di chuyển máy cực nhanh, kết hợp máy quay tốc độ cao, phổ biến trong quảng cáo đồ ăn, thức uống.',
    },
    {
      name: 'Robot quanh diễn viên',
      text: 'Robot di chuyển máy và cả nguồn sáng quanh một diễn viên gần như đứng yên để tạo ảo giác chuyển động, như các cánh tay robot trong Gravity.',
    },
    {
      name: 'Motion control mô hình',
      text: 'Chuyển động máy được thu nhỏ theo tỉ lệ để quay mô hình tàu vũ trụ hay thành phố, như các trận chiến không gian của Star Wars (1977).',
    },
  ],
  examples: [
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Kỹ xảo: Douglas Trumbull, Wally Veevers, Con Pederson, Tom Howard',
      scene:
        'Tàu vũ trụ Discovery lướt chậm qua không gian. Mô hình được quay bằng những giàn cơ khí lớn lặp lại chính xác cùng một chuyển động nhiều lần, mỗi lần ghi một lớp hình ảnh riêng để chồng lên nhau.',
      why: 'Trước kỷ nguyên máy tính, sự chính xác cơ khí đã cho phép các lớp phơi sáng khớp tuyệt đối. Con tàu trông khổng lồ và nặng nề, đặt chuẩn mực cho kỹ xảo không gian suốt nhiều năm.',
    },
    {
      film: 'Star Wars',
      year: 1977,
      director: 'George Lucas',
      craft: 'Kỹ xảo: John Dykstra (ILM)',
      scene:
        'Các trận không chiến giữa X-wing và TIE fighter cùng cuộc tấn công vào rãnh của Death Star. Mô hình tàu đứng yên, còn máy Dykstraflex do máy tính điều khiển lao qua chúng, lặp lại từng đường bay cho nhiều lớp ghép.',
      why: 'Lần đầu tiên chuyển động máy phức tạp được lặp lại bằng điều khiển số ở quy mô lớn, cho phép những trận chiến không gian nhanh và động như phim thời sự chiến tranh. Dykstra và cộng sự nhận giải kỹ thuật của Viện Hàn lâm năm 1978.',
    },
    {
      film: 'Dead Ringers',
      year: 1988,
      director: 'David Cronenberg',
      craft: 'Quay phim: Peter Suschitzky',
      scene:
        'Jeremy Irons đóng cặp song sinh Beverly và Elliot Mantle. Hai anh em ngồi cùng bàn, đi lại quanh nhau trong căn hộ và phòng khám, trong khi máy vẫn chuyển động.',
      why: 'Máy quay điều khiển bằng máy tính giải phóng cảnh song sinh khỏi khung khoá cứng chia đôi màn hình kiểu cũ. Khán giả quên rằng đây là một diễn viên, và sự tinh tế của Irons trong việc tách bạch hai nhân vật trở thành trung tâm của phim.',
    },
    {
      film: 'Back to the Future Part II',
      year: 1989,
      director: 'Robert Zemeckis',
      craft: 'Quay phim: Dean Cundey; kỹ xảo: Industrial Light & Magic',
      scene:
        'Bữa tối của gia đình McFly năm 2015: Michael J. Fox đóng cả Marty trung niên, Marty Jr. và Marlene cùng ngồi quanh bàn, trong khi máy vẫn trượt và lia tự nhiên.',
      why: 'Hệ dolly điều khiển bằng máy tính VistaGlide cho phép máy chuyển động trong một cảnh nhân bản ba vai, điều trước đó thường chỉ làm được với máy đứng yên. Cảnh phim thành mốc kỹ thuật cho hiệu ứng nhân bản diễn viên.',
    },
    {
      film: 'Gravity',
      year: 2013,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Ryan Stone xoay tròn giữa không gian sau khi tàu con thoi bị mảnh vỡ va trúng. Trong nhiều cảnh, Sandra Bullock ở gần như yên trong một hộp đèn LED, còn cánh tay robot công nghiệp mang máy quay di chuyển quanh cô theo đường đi đã lập trình.',
      why: 'Thay vì xoay diễn viên, đoàn phim cho máy và ánh sáng chuyển động quanh cô để tạo ảo giác không trọng lực. Motion control trở thành cầu nối giữa gương mặt thật và một môi trường gần như hoàn toàn CGI.',
    },
  ],
  history:
    'Ý tưởng dùng máy móc để lặp lại chuyển động máy quay có từ giữa thế kỷ 20. John Whitney dùng các máy tính tương tự lấy từ hệ thống ngắm pháo phòng không thời chiến để điều khiển chuyển động trong phim hoạt hình trừu tượng như Catalog (1961), và cộng tác với Saul Bass trên phần hình ảnh mở đầu của Vertigo (1958). Cho 2001: A Space Odyssey (1968), [[stanley-kubrick|Kubrick]] và đội kỹ xảo dùng các giàn cơ khí lớn lặp lại chuyển động máy và mô hình để chồng nhiều lớp phơi sáng.\n\nBước ngoặt là Star Wars (1977). John Dykstra và nhóm của ông tại Industrial Light & Magic chế tạo Dykstraflex, máy quay điều khiển số lặp lại các chuyển động phức tạp quanh mô hình tàu đứng yên; Dykstra, Alvah J. Miller và Jerry Jeffress nhận giải kỹ thuật của Viện Hàn lâm năm 1978. Thập niên 1980 là thời hoàng kim của motion control trong kỹ xảo phim viễn tưởng và quảng cáo; các hãng như Moving Picture Company ở Anh xây hệ thống riêng, và những công ty chuyên biệt như Mark Roberts Motion Control về sau làm ra Milo và Bolt.\n\nKhi CGI phát triển từ thập niên 1990, tàu vũ trụ và sinh vật dần được dựng bằng máy tính, motion control mất vai trò quay mô hình. Nhưng nó tìm được chỗ đứng mới: nhân bản diễn viên, quay nền khớp cho kỹ xảo 3D, quảng cáo tốc độ cao với cánh tay robot. Gravity (2013) của [[alfonso-cuaron|Alfonso Cuarón]] dùng cánh tay robot công nghiệp di chuyển máy quanh diễn viên trong hộp đèn LED, một bước đệm cho các phim trường ảo (virtual production) ngày nay.',
  milestones: [
    { year: '1950s–1960s', text: 'John Whitney dùng máy tính tương tự quân sự để điều khiển chuyển động trong phim trừu tượng và phần mở đầu Vertigo.' },
    { year: '1968', text: '2001: A Space Odyssey dùng giàn cơ khí lặp lại chuyển động để chồng nhiều lớp phơi sáng mô hình.' },
    { year: '1977', text: 'Dykstraflex của ILM, lần đầu dùng điều khiển số ở quy mô lớn, tạo nên các trận chiến không gian của Star Wars.' },
    { year: '1988', text: 'Dead Ringers dùng máy quay điều khiển bằng máy tính cho cảnh Jeremy Irons đóng cặp song sinh.' },
    { year: '1989', text: 'Back to the Future Part II dùng dolly VistaGlide cho cảnh Michael J. Fox đóng ba vai cùng lúc.' },
    { year: '2013', text: 'Gravity dùng cánh tay robot công nghiệp di chuyển máy quanh diễn viên trong hộp đèn LED.' },
  ],
  artistry:
    'Motion control là kỹ thuật vô hình bậc nhất: thành công của nó được đo bằng việc khán giả không nhận ra nó tồn tại. Giá trị nghệ thuật không nằm ở chính chuyển động mà ở những gì nó cho phép: một diễn viên trò chuyện với chính mình, một con tàu mô hình có trọng lượng của kim loại thật, một chuyển động liền mạch xuyên qua nhiều lớp thực tại được ghép lại. Thời kỳ từ Star Wars tới cuối thập niên 1980 chứng minh rằng máy chuyển động tự do là điều kiện để kỹ xảo trông thật: một cú máy đứng yên luôn tố cáo sự ghép nối.\n\nGiới hạn của motion control là tính máy móc. Chuyển động quá hoàn hảo, thiếu những dao động nhỏ của người điều khiển, có thể trông vô hồn, và quy trình lập trình trước bóp nghẹt sự ứng biến của diễn viên và đạo diễn. CGI và máy quay ảo đã thay thế nó ở nhiều vai trò. Nhưng ở những nơi cần sự giao thoa giữa vật thể thật và hình ảnh tổng hợp, từ quảng cáo tốc độ cao tới phim trường ảo, cánh tay robot vẫn là cây cầu chính xác nhất giữa hai thế giới.',
  ratings: { difficulty: 5, impact: 3, ubiquity: 2, cost: 5 },
  moods: ['awe', 'elegance', 'dreamlike'],
  related: [
    { id: 'crane-shot', note: 'Motion control thường là một cần cẩu hay cánh tay có mô-tơ, được lập trình để lặp lại chính xác.' },
    { id: 'tracking-shot', note: 'Dolly có mô-tơ lập trình được là dạng motion control đơn giản nhất.' },
    { id: 'bullet-time', note: 'Cùng là kỹ thuật máy quay phục vụ kỹ xảo tổng hợp, tách chuyển động máy khỏi thời gian thực.' },
    { id: 'time-lapse', note: 'Motion control cho phép time-lapse có chuyển động máy chính xác kéo dài hàng giờ.' },
    { id: 'split-screen', note: 'Cách cũ để nhân bản diễn viên với máy đứng yên; motion control cho phép máy chuyển động.' },
    { id: 'slow-motion', note: 'Robot tốc độ cao thường đi cùng máy quay hàng nghìn khung hình mỗi giây trong quảng cáo.' },
  ],
  references: [
    { title: 'Special Effects: The History and Technique', author: 'Richard Rickitt', kind: 'book', note: 'Lịch sử kỹ xảo, gồm John Whitney, Dykstraflex và motion control.' },
    { title: 'Light & Magic', year: 2022, kind: 'video', note: 'Loạt phim tài liệu về ILM, gồm quá trình chế tạo Dykstraflex cho Star Wars.' },
    { title: 'Motion control photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Motion_control_photography' },
  ],
} satisfies Technique;
