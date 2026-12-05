import type { Technique } from '../../types';

export default {
  id: 'whip-pan',
  category: 'movement',
  name: 'Whip Pan',
  nameVi: 'Lia máy nhanh',
  aliases: ['Swish pan', 'Flash pan', 'Zip pan', 'Flick pan', 'Lia vụt'],
  tagline: 'Cú lia nhanh tới mức khung hình tan thành vệt nhoè ngang, quăng mắt khán giả từ điểm này sang điểm khác.',
  definition:
    'Whip pan là cú lia ngang được thực hiện nhanh tới mức mọi thứ nằm giữa khung đầu và khung cuối chỉ còn là những vệt sáng nhoè. Ở 24 fps, đoạn nhoè thường chỉ kéo dài 4–10 khung hình, chưa tới nửa giây. Khán giả thấy rõ điểm xuất phát, thấy rõ điểm đến, còn quãng không gian ở giữa bị xoá.\n\nĐó là khác biệt với [[pan]] thông thường, nơi cú lia tồn tại để người xem đọc được không gian nó quét qua. Whip pan có hai cách dùng: trong một cú máy, nó nối hai chủ thể ở cùng địa điểm; ở bàn dựng, hai cú lia cùng hướng được ghép tại đoạn nhoè nhất để chuyển sang một nơi khác hoặc một thời điểm khác, hoặc để giấu một vết cắt.',
  purpose: [
    'Truyền năng lượng: vệt nhoè là dấu vết thị giác của tốc độ, một cảnh đứng yên cũng thành có đà chỉ nhờ cách máy rời khỏi nó.',
    'Nối nhân quả tức thì: từ người ném sang người trúng, từ câu hỏi sang gương mặt người bị hỏi, nhanh như cắt nhưng vẫn giữ hai người trong cùng một không gian liền.',
    'Nén thời gian và địa điểm: khi dùng làm chuyển cảnh, cú lia cho cảm giác bị cuốn đi thay vì được dẫn sang, hợp với montage và các đoạn tóm lược.',
    'Giấu vết cắt: vài khung hình nhoè là chỗ ghép hai lần quay thành một cú máy dài trông như liền mạch.',
    'Đánh nhịp hài: cú lia dừng phắt ở một gương mặt tỉnh bơ hoạt động như dấu chấm của câu đùa.',
  ],
  whenToUse: [
    'Cảnh thoại nhanh giữa hai người đứng cách xa, khi cắt qua lại quá bình thường và bạn muốn giữ nhịp như đánh bóng bàn.',
    'Chuyển cảnh trong chuỗi montage: di chuyển, chuẩn bị, thời gian trôi qua nhiều năm ở cùng một chỗ.',
    'Cảnh hành động hoặc âm nhạc cần hình ảnh bắt đúng phách.',
    'Nối các đoạn của một cú máy dài quay ở nhiều bối cảnh hoặc nhiều ngày khác nhau.',
    'Không nên dùng trong cảnh cần khán giả nắm rõ địa hình: whip pan xoá đúng phần thông tin không gian đó.',
  ],
  howTo: [
    'Dựng khung đầu và khung cuối như hai bố cục hoàn chỉnh. Chọn một mốc vật lý cho điểm dừng, hoặc dán băng dính đánh dấu trên đế đầu máy.',
    'Nới hết lực cản trục pan của đầu fluid và khoá trục tilt để vệt nhoè chạy thẳng ngang. Muốn thô và gấp hơn thì vác vai hoặc cầm tay.',
    'Giữ màn trập 180° (1/48 giây ở 24 fps) hoặc mở rộng hơn. Ngoài trời nắng phải gắn kính ND, vì tốc độ màn trập cao làm hình giật từng nấc thay vì nhoè.',
    'Xoay bằng cả thân người, bật đi dứt khoát và phanh gọn ở điểm cuối: khoảng 90° trong 6–8 khung hình. Tập năm tới mười lần trước khi bấm máy.',
    'Đặt nét sẵn cho khung đến. Nếu hai chủ thể ở khoảng cách khác nhau, focus puller kéo nét ngay trong lúc lia, khi khán giả không nhìn thấy gì.',
    'Với chuyển cảnh: kết cảnh A bằng một cú vụt ra, mở cảnh B bằng một cú vụt vào cùng hướng và cùng tốc độ, rồi ghép ở hai ba khung hình nhoè nhất.',
    'Thêm âm thanh: một tiếng gió lướt ngắn hoặc để âm thanh cảnh sau vào sớm vài khung hình giúp cú lia liền hơn.',
    'Ít tiền: quay cầm tay bằng máy nhỏ hoặc điện thoại, và nếu vệt nhoè chưa đủ thì thêm directional blur ở hậu kỳ.',
  ],
  pitfalls: [
    'Trượt quá điểm dừng rồi rà lại: cú lia mất hết độ sắc. Đặt mốc, tập, và chấp nhận quay nhiều lần.',
    'Hai nửa của chuyển cảnh lệch hướng hoặc lệch tốc độ, vết ghép hiện ra như một cú giật. Quay cả hai với cùng ống kính, cùng chiều xoay.',
    'Màn trập quá nhanh làm mất motion blur: thay vì vệt mềm, khán giả thấy một chuỗi ảnh rời nhấp nháy.',
    'Lạm dụng thành tật: sau cú thứ mười, khán giả mỏi mắt và hiệu ứng không còn nhấn được gì. Để dành cho chỗ cần đổi nhịp.',
  ],
  specs: [
    { label: 'Thời lượng đoạn nhoè', value: '4–10 khung hình ở 24 fps' },
    { label: 'Góc xoay', value: 'Thường 60–180°; 90° cho kiểu lia vuông góc' },
    { label: 'Màn trập', value: '180° hoặc rộng hơn để giữ motion blur' },
    { label: 'Thiết bị', value: 'Đầu fluid nới hết drag, hoặc cầm tay, vác vai, Steadicam' },
    { label: 'Ống kính', value: '24–50mm dễ phanh đúng khung; ống tele rất khó dừng chính xác' },
  ],
  variants: [
    {
      name: 'Whip pan trong cảnh',
      text: 'Lia vụt từ chủ thể A sang chủ thể B ở cùng một địa điểm, không cắt. Giữ được thời gian thật và quan hệ vị trí giữa hai người.',
    },
    {
      name: 'Swish-pan transition',
      text: 'Hai cú lia ghép ở đoạn nhoè để chuyển sang cảnh khác. Về chức năng nó thay cho dissolve hoặc wipe, nhưng nhanh và có đà hơn.',
    },
    {
      name: 'Whip pan giấu vết cắt',
      text: 'Dùng đoạn nhoè làm chỗ nối hai lần quay để tạo ảo giác một cú máy dài liền, kỹ thuật quen thuộc của các phim trông như quay một lần.',
    },
    {
      name: 'Whip tilt',
      text: 'Cùng nguyên lý nhưng theo trục dọc: máy vụt lên hoặc vụt xuống, thường để nối một người với thứ ở trên đầu hay dưới chân họ.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland; dựng phim: Robert Wise',
      scene:
        'Chuỗi bữa sáng của Kane và Emily: vài đoạn thoại ngắn ở cùng một bàn ăn, nối với nhau bằng các cú lia vụt. Qua mỗi cú lia, nhiều năm trôi đi, hai vợ chồng ngồi xa nhau hơn, và cuối cùng họ im lặng đọc hai tờ báo đối địch.',
      why: 'Cả một cuộc hôn nhân tàn lụi trong khoảng hai phút. Cú lia vụt vừa là dấu thời gian vừa cho cảm giác những năm tháng ấy bị cuốn đi mà không ai kịp giữ.',
    },
    {
      film: 'Boogie Nights',
      year: 1997,
      director: 'Paul Thomas Anderson',
      craft: 'Quay phim: Robert Elswit',
      scene:
        'Cú Steadicam mở đầu đi từ biển hiệu ngoài phố vào hộp đêm Hot Traxx, rồi lia vụt từ người này sang người khác trên sàn nhảy để giới thiệu lần lượt cả dàn nhân vật.',
      why: 'Mỗi cú lia là một câu giới thiệu ngắn, gọn, đúng nhịp nhạc disco. Khán giả gặp gần chục nhân vật trong một cú máy mà vẫn thấy họ thuộc cùng một thế giới.',
    },
    {
      film: 'Hot Fuzz',
      year: 2007,
      director: 'Edgar Wright',
      craft: 'Quay phim: Jess Hall',
      scene:
        'Nicholas Angel bị điều từ London về thị trấn Sandford. Hành trình dài bằng taxi và tàu được nén thành một chuỗi cận cảnh rất ngắn nối bằng lia vụt và tiếng gió lướt.',
      why: 'Wright dùng ngôn ngữ của phim hành động cho việc nhàm chán nhất, và độ vênh đó là tiếng cười. Cú lia cũng làm đúng việc kể chuyện: vài giây là xong một chuyến đi.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Quay phim: Robert Yeoman',
      scene:
        'Trong nhiều cảnh thoại, máy đặt vuông góc với bối cảnh rồi lia vụt đúng 90° từ M. Gustave sang người đối diện và dừng ở một khung cân đối khác.',
      why: 'Cú lia vuông góc giữ nguyên thế giới hình hộp ngăn nắp của Anderson mà vẫn có nhịp nhanh. Nó thay cho shot/reverse shot và cho mỗi câu đáp một cú đánh nhịp gây cười.',
    },
    {
      film: 'Whiplash',
      year: 2014,
      director: 'Damien Chazelle',
      craft: 'Quay phim: Sharone Meir',
      scene:
        'Trong màn trình diễn Caravan cuối phim, máy lia vụt qua lại giữa Andrew sau dàn trống và Fletcher đang chỉ huy, càng lúc càng nhanh theo nhịp trống.',
      why: 'Hai nhân vật không nói với nhau câu nào, cú lia nói thay: đó là cuộc đấu tay đôi. Máy trở thành một nhạc cụ nữa của ban nhạc, và sự đồng điệu cuối cùng giữa thầy và trò hiện ra bằng nhịp lia.',
    },
  ],
  history:
    'Cú lia vụt có mặt từ khá sớm như một kiểu chuyển cảnh, bên cạnh fade, dissolve và wipe. Ví dụ kinh điển nhất của thời kỳ đầu là chuỗi bữa sáng trong Citizen Kane (1941), nơi [[orson-welles|Orson Welles]] dùng nó để nhảy qua nhiều năm của một cuộc hôn nhân.\n\nSang thập niên 1960, máy quay nhẹ cầm tay của phim tài liệu [[cinema-verite]] và của [[french-new-wave|Làn sóng mới Pháp]] khiến những cú lia gấp giữa hai người đang nói trở nên quen mắt, còn truyền hình dùng swish pan làm dấu chuyển cảnh, nổi tiếng nhất là loạt phim điệp viên The Man from U.N.C.L.E. Thập niên 1970, phim võ thuật Hong Kong ghép lia vụt với [[crash-zoom]] thành một lối quay hành động rất dễ nhận.\n\nTừ thập niên 1990, một thế hệ đạo diễn lớn lên với những bộ phim đó biến whip pan thành chữ ký: [[paul-thomas-anderson|Paul Thomas Anderson]] trong các cú Steadicam, [[edgar-wright|Edgar Wright]] trong montage hài, [[wes-anderson|Wes Anderson]] với cú lia 90°. Kỹ thuật số thêm cho nó một vai trò nữa: Birdman (2014) giấu nhiều vết ghép trong các cú lia nhanh để cả bộ phim trông như một cú máy.',
  milestones: [
    { year: '1941', text: 'Citizen Kane dùng lia vụt nối các đoạn của chuỗi bữa sáng, mỗi cú lia là một bước nhảy thời gian.' },
    { year: '1964', text: 'Loạt phim truyền hình The Man from U.N.C.L.E. lấy swish pan làm kiểu chuyển cảnh đặc trưng.' },
    { year: '1970s', text: 'Phim võ thuật Hong Kong kết hợp lia vụt với zoom giật trong các cảnh giao đấu.' },
    { year: '1997', text: 'Boogie Nights: lia vụt trong cú Steadicam mở đầu trở thành dấu ấn của Paul Thomas Anderson.' },
    { year: '2004', text: 'Shaun of the Dead đưa lên màn ảnh rộng lối montage lia vụt cho việc thường ngày mà Edgar Wright đã dùng trong sitcom Spaced.' },
    { year: '2014', text: 'Birdman giấu vết cắt trong các cú lia nhanh; cùng năm, Whiplash dựng cao trào bằng lia vụt theo nhịp trống.' },
  ],
  artistry:
    'Whip pan đứng giữa chuyển động máy và cắt dựng. Nó có tốc độ của một cú cắt nhưng vẫn cam kết với không gian thật: máy đã thật sự xoay từ đây sang đó. Chính cam kết ấy làm nó hợp với hài kịch và âm nhạc, nơi khoảng cách và nhịp điệu là tất cả. Edgar Wright và Damien Chazelle dùng nó như dấu câu, còn Paul Thomas Anderson dùng nó để giữ cho một cú máy dài không bao giờ chùng.\n\nNhược điểm là nó lộ. Khán giả luôn nhận ra một cú lia vụt, nên dùng quá tay thì phim trông như đang cố tỏ ra sôi nổi, một lời chê quen thuộc với phim ca nhạc và video mạng. Nó cũng là kỹ thuật khó giả: phanh sai vài phân là hỏng, và vệt nhoè thêm ở hậu kỳ hiếm khi có độ thô ráp của một cú xoay thật. Dùng tốt nhất khi cú lia trả lời một câu hỏi mà khung hình trước vừa đặt ra.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 3, cost: 1 },
  moods: ['energy', 'comedy', 'chaos', 'tension'],
  related: [
    { id: 'pan', note: 'Cùng động tác xoay máy; pan cho khán giả đọc không gian ở giữa, whip pan xoá nó đi.' },
    { id: 'crash-zoom', note: 'Người anh em theo trục sâu: thay vì quăng khung sang ngang thì lao khung vào chủ thể. Hai kỹ thuật hay đi cùng nhau.' },
    { id: 'smash-cut', note: 'Cùng mục đích đổi cảnh đột ngột; smash cut không có vệt nhoè làm cầu nối nên gắt hơn.' },
    { id: 'invisible-cut', note: 'Đoạn nhoè của whip pan là một trong những chỗ giấu vết cắt phổ biến nhất.' },
    { id: 'long-take', note: 'Whip pan giúp cú máy dài đổi chủ thể nhanh mà không cần cắt, hoặc nối nhiều lần quay thành một.' },
    { id: 'wipe', note: 'Về chức năng chuyển cảnh, swish pan là một kiểu wipe do chính máy quay tạo ra.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    {
      title: 'Edgar Wright - How to Do Visual Comedy',
      author: 'Tony Zhou (Every Frame a Painting)',
      year: 2014,
      kind: 'video',
      note: 'Phân tích cách Edgar Wright dùng lia vụt và zoom giật để gây cười.',
    },
    { title: 'Whip pan', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Whip_pan' },
  ],
} satisfies Technique;
