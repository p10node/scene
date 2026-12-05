import type { Technique } from '../../types';

export default {
  id: 'golden-ratio',
  category: 'composition',
  name: 'Golden Ratio',
  nameVi: 'Tỉ lệ vàng',
  aliases: ['Golden mean', 'Golden section', 'Divine proportion', 'Phi grid', 'Xoắn ốc vàng'],
  tagline: 'Chia khung theo tỉ lệ khoảng 1 : 1,618 thay cho các đường một phần ba, để điểm nhấn nằm gần tâm hơn một chút.',
  definition:
    'Golden ratio (tỉ lệ vàng, ký hiệu φ) là tỉ số xấp xỉ 1,618: chia một đoạn thẳng sao cho cả đoạn so với phần dài bằng phần dài so với phần ngắn. Áp vào khung hình, nó cho ra lưới phi: hai đường dọc và hai đường ngang đặt ở khoảng 38,2% và 61,8% chiều rộng, chiều cao, hơi dồn vào giữa so với các đường của [[rule-of-thirds|quy tắc một phần ba]]. Một dạng khác là xoắn ốc vàng: đường cong vẽ qua chuỗi hình vuông lồng nhau, dùng để dẫn mắt từ rìa khung về một điểm nhấn.\n\nQuy tắc một phần ba thường được mô tả như bản xấp xỉ dễ nhớ của tỉ lệ vàng, dù về lịch sử hai quy tắc hình thành độc lập. Khác biệt giữa hai lưới chỉ khoảng 5% bề ngang khung, nên trong thực hành điện ảnh, tỉ lệ vàng ít khi là công thức đo đạc mà là một gợi ý về cân bằng không đối xứng: đặt chủ thể lệch khỏi tâm, nhưng không quá xa.',
  purpose: [
    'Cân bằng không đối xứng: chủ thể lệch tâm vừa phải tạo cảm giác tự nhiên, có chuyển động, mà không kéo mắt ra quá sát mép khung.',
    'Dẫn mắt theo đường cong: xoắn ốc vàng sắp xếp các yếu tố theo một đường cuộn dần về điểm nhấn, mắt người xem đi một vòng trước khi dừng lại.',
    'Gợi trật tự cổ điển: tỉ lệ này gắn với kiến trúc và hội hoạ truyền thống trong hình dung của khán giả, nên gợi sự hài hoà, trang trọng.',
    'Tổ chức thời gian: một số nhà làm phim, nổi bật là Eisenstein, dùng tỉ lệ vàng để đặt điểm ngoặt trong cấu trúc cảnh hoặc cả phim.',
  ],
  whenToUse: [
    'Khung tĩnh, chiêm nghiệm, nơi khán giả có thời gian dò khắp bố cục: phong cảnh, nội thất, chân dung.',
    'Khi quy tắc một phần ba đẩy chủ thể quá xa tâm, nhất là trên khung 2.39:1 rất rộng.',
    'Thiết kế áp phích, khung chủ đề, title card cần cảm giác cân đối có chủ đích.',
    'Lập cấu trúc cho một cảnh hoặc một phim ngắn: đặt điểm ngoặt ở khoảng 62% thời lượng.',
    'Không nên đo đạc máy móc trên màn hình khi quay cảnh động; diễn viên di chuyển liên tục, bố cục thay đổi từng giây.',
  ],
  howTo: [
    'Bật lớp phủ lưới phi hoặc xoắn ốc vàng trên màn hình giám sát nếu thiết bị hỗ trợ; nếu không, đánh dấu bằng băng dính mảnh trên màn hình ở 38% và 62% chiều rộng, chiều cao.',
    'Đặt mắt nhân vật hoặc điểm nhấn chính lên một giao điểm của lưới phi. Với khung rộng 1920 pixel, hai đường dọc nằm ở khoảng pixel 733 và 1187.',
    'Dùng xoắn ốc vàng cho cảnh rộng: xếp đường dẫn như con đường, bờ biển, cầu thang theo đường cong lớn và để điểm nhấn ở tâm cuộn của xoắn ốc.',
    'Xoay hoặc lật xoắn ốc theo hướng của cảnh: nó có tám cách đặt (bốn góc, hai chiều cuộn), chọn cách để đường cong mở về phía có nhiều không gian.',
    'Với cấu trúc thời gian, đo thời lượng dự kiến của cảnh và đặt nhịp ngoặt quanh mốc 62%: cảnh dài 5 phút thì điểm ngoặt rơi vào khoảng 3 phút 5 giây.',
    'Coi lưới là công cụ kiểm tra ở khâu phân cảnh và hậu kỳ (crop, reframe), không phải luật bắt buộc mỗi lần đặt máy.',
  ],
  pitfalls: [
    'Vẽ xoắn ốc lên khung hình sau khi quay rồi tuyên bố mọi bố cục đẹp đều theo tỉ lệ vàng: xoắn ốc đủ linh hoạt để "khớp" với gần như mọi thứ.',
    'Đo đạc tới từng pixel trong khi khác biệt với lưới một phần ba chỉ vài phần trăm, tốn thời gian trên trường quay mà khán giả không nhận ra.',
    'Bỏ quên các yếu tố khác của bố cục như hướng nhìn, tương phản sáng tối, màu sắc, vốn kéo mắt mạnh hơn nhiều so với vị trí hình học.',
    'Tin vào những tuyên bố phóng đại về tỉ lệ vàng trong tự nhiên, kiến trúc cổ hay danh hoạ; nhiều tuyên bố như vậy đã bị các nhà toán học chỉ ra là thiếu cơ sở.',
  ],
  specs: [
    { label: 'Tỉ số', value: 'φ ≈ 1,618 (1 : 0,618)' },
    { label: 'Đường lưới phi', value: 'Khoảng 38,2% và 61,8% chiều rộng, chiều cao' },
    { label: 'So với một phần ba', value: 'Lệch vào tâm khoảng 5% bề ngang khung' },
    { label: 'Tỉ lệ khung gần φ', value: '16:10 (1,6) và 1.66:1 gần với φ nhưng không bằng' },
  ],
  variants: [
    {
      name: 'Lưới phi',
      text: 'Hai đường dọc, hai đường ngang ở 38,2% và 61,8%. Dùng như quy tắc một phần ba nhưng các giao điểm gần tâm hơn.',
    },
    {
      name: 'Xoắn ốc vàng',
      text: 'Đường cong đi qua chuỗi hình vuông lồng nhau trong một hình chữ nhật vàng, dùng để sắp xếp các yếu tố theo đường cuộn về điểm nhấn.',
    },
    {
      name: 'Tam giác vàng',
      text: 'Một đường chéo của khung cùng hai đường vuông góc hạ từ hai góc còn lại xuống nó, chia khung thành các tam giác đồng dạng; hợp với bố cục chéo.',
    },
    {
      name: 'Tỉ lệ vàng theo thời gian',
      text: 'Đặt điểm ngoặt của cảnh hoặc của phim ở khoảng 61,8% thời lượng. Eisenstein là người nổi tiếng nhất từng phân tích dựng phim theo ý tưởng này.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Quay phim: Eduard Tisse',
      scene:
        'Phim chia thành năm phần, đi từ cuộc nổi loạn vì món súp thịt dòi tới cuộc chạm trán với hạm đội. Trong các bài viết cuối thập niên 1930, Eisenstein phân tích rằng những điểm chuyển lớn, trong từng phần và trên toàn bộ phim, rơi gần các điểm chia vàng.',
      why: 'Đây là trường hợp hiếm hoi một đạo diễn lớn tự phân tích tác phẩm của mình theo tỉ lệ vàng, và áp dụng nó cho thời gian thay vì không gian. Nó cho thấy tỉ lệ vàng có thể là công cụ tổ chức nhịp, dù độ chính xác của các phép đo vẫn còn gây tranh luận.',
    },
    {
      film: 'Donald in Mathmagic Land',
      year: 1959,
      director: 'Hamilton Luske',
      scene:
        'Vịt Donald được một giọng dẫn vô hình đưa qua xứ sở toán học, khám phá hình chữ nhật vàng trong mặt tiền đền Parthenon, trong các công trình, tranh vẽ và cả cơ thể người, với các đường lưới hiện lên chồng trên hình ảnh.',
      why: 'Phim giáo dục của Disney đưa tỉ lệ vàng tới hàng triệu khán giả và gắn nó với vẻ đẹp kiến trúc, hội hoạ. Chính những minh hoạ hấp dẫn kiểu này góp phần tạo nên niềm tin phổ biến rằng tỉ lệ vàng có mặt ở khắp nơi.',
    },
    {
      film: 'Pi',
      year: 1998,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Matthew Libatique',
      scene:
        'Nhà toán học Max Cohen tìm kiếm một mẫu hình ẩn trong thị trường chứng khoán. Anh nhìn thấy hình xoắn ốc ở khắp nơi, như vòng kem tan trong cốc cà phê, và tin chúng là dấu vết của một trật tự số học nằm sau thế giới.',
      why: 'Pi không dùng tỉ lệ vàng để bố cục mà biến nó thành nỗi ám ảnh của nhân vật: niềm tin rằng mọi thứ đẹp và đúng đều tuân theo một con số. Phim đặt câu hỏi về chính niềm tin ấy, điều đáng nhớ với bất kỳ ai dùng tỉ lệ vàng như một bí quyết.',
    },
    {
      film: 'The Da Vinci Code',
      year: 2006,
      director: 'Ron Howard',
      craft: 'Quay phim: Salvatore Totino',
      scene:
        'Thi thể người quản lý bảo tàng Louvre được tìm thấy cùng một dãy số viết trên sàn. Sophie Neveu nhận ra đó là dãy Fibonacci bị xáo trộn, và dãy số sắp xếp lại trở thành mã tài khoản ngân hàng dẫn tới manh mối tiếp theo.',
      why: 'Tỉ số giữa hai số liên tiếp trong dãy Fibonacci tiến dần tới φ, và phim biến mối liên hệ ấy thành câu đố trinh thám. Nó cho thấy trong văn hoá đại chúng, tỉ lệ vàng thường mang màu huyền bí hơn là vai trò công cụ bố cục.',
    },
  ],
  history:
    'Euclid mô tả tỉ lệ này từ khoảng năm 300 TCN dưới tên phép chia "theo tỉ số cực và trung bình" trong bộ Cơ sở. Năm 1509, nhà toán học Luca Pacioli xuất bản De divina proportione (Về tỉ lệ thần thánh) với hình minh hoạ các khối đa diện của Leonardo da Vinci. Cái tên "lát cắt vàng" chỉ phổ biến từ thế kỷ 19 ở Đức, khi những nhà lý luận như Adolf Zeising coi nó là quy luật thẩm mỹ phổ quát của tự nhiên và nghệ thuật. Thế kỷ 20, kiến trúc sư Le Corbusier xây hệ tỉ lệ Modulor dựa trên tỉ lệ vàng và kích thước cơ thể người.\n\nTrong điện ảnh, [[sergei-eisenstein|Eisenstein]] là một trong số ít đạo diễn viết công khai về tỉ lệ vàng, chủ yếu cho cấu trúc thời gian và các điểm ngoặt trong dựng phim hơn là cho bố cục từng khung. Trong thực hành quay phim, tỉ lệ vàng tồn tại song song với quy tắc một phần ba, vốn đơn giản và dễ nhớ hơn, và nhiều sách giáo khoa chỉ nhắc tới nó như một biến thể.\n\nTừ thập niên 2000, phần mềm chỉnh ảnh, màn hình giám sát và ứng dụng điện thoại tích hợp lớp phủ lưới phi và xoắn ốc vàng, còn các video phân tích trên mạng hay phủ xoắn ốc lên khung hình của những phim nổi tiếng. Song song, các nhà toán học như Mario Livio chỉ ra rằng nhiều tuyên bố về tỉ lệ vàng trong đền Parthenon, tranh Leonardo hay sở thích thẩm mỹ bẩm sinh của con người thiếu bằng chứng.',
  milestones: [
    { year: 'khoảng 300 TCN', text: 'Euclid định nghĩa phép chia theo tỉ số cực và trung bình trong bộ Cơ sở.' },
    { year: '1509', text: 'Luca Pacioli xuất bản De divina proportione, với hình minh hoạ của Leonardo da Vinci.' },
    { year: '1854', text: 'Adolf Zeising tuyên bố lát cắt vàng là quy luật thẩm mỹ phổ quát, khởi đầu nhiều huyền thoại về sau.' },
    { year: '1925', text: 'Battleship Potemkin ra mắt; Eisenstein về sau phân tích cấu trúc phim theo tỉ lệ vàng.' },
    { year: '1948', text: 'Le Corbusier công bố hệ tỉ lệ Modulor dựa trên tỉ lệ vàng.' },
    { year: '1959', text: 'Donald in Mathmagic Land phổ biến hình chữ nhật vàng tới khán giả đại chúng.' },
    { year: '2002', text: 'Mario Livio xuất bản The Golden Ratio, bác bỏ nhiều tuyên bố phóng đại về φ.' },
  ],
  artistry:
    'Giá trị thực sự của tỉ lệ vàng trong điện ảnh nằm ở ý tưởng phía sau nó hơn là ở con số: sự cân bằng không đối xứng, một trật tự tạo cảm giác tự nhiên chứ không cứng nhắc. Ở mức đó, nó dạy người quay phim cùng bài học với quy tắc một phần ba, chỉ khác là các điểm nhấn gần tâm hơn một chút, hợp với những khung hình cần độ ổn định và trang trọng hơn kiểu lệch tâm mạnh hay [[center-framing|bố cục chính giữa]].\n\nVấn đề là tỉ lệ vàng mang theo một lớp huyền thoại dày. Các video phủ xoắn ốc lên những khung hình nổi tiếng hầu như luôn được làm sau, và vì xoắn ốc có thể xoay, lật, phóng to tuỳ ý, gần như khung nào cũng "khớp". Hiếm có tài liệu cho thấy các nhà quay phim đặt máy theo φ; họ làm việc bằng cảm giác về cân bằng, hướng nhìn và ánh sáng. Dùng tỉ lệ vàng như một gợi ý ở khâu phân cảnh hay khi crop hậu kỳ là hữu ích; coi nó là bí quyết của mọi bố cục đẹp là nhầm lẫn giữa trùng hợp và nguyên nhân.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 2, cost: 1 },
  moods: ['elegance', 'calm'],
  related: [
    { id: 'rule-of-thirds', note: 'Họ hàng gần và phổ biến hơn: các đường một phần ba nằm xa tâm hơn đường phi khoảng 5% bề ngang.' },
    { id: 'center-framing', note: 'Đối lập: đặt chủ thể chính giữa, đối xứng thay vì cân bằng lệch tâm.' },
    { id: 'diagonal-composition', note: 'Tam giác vàng là một cách tổ chức bố cục chéo theo tỉ lệ vàng.' },
    { id: 'leading-lines', note: 'Xoắn ốc vàng là một dạng đường dẫn cong đưa mắt về điểm nhấn.' },
    { id: 'aspect-ratio', note: 'Một số tỉ lệ khung như 16:10 hay 1.66:1 gần với φ, nhưng không chuẩn điện ảnh nào dựa trên nó.' },
    { id: 'negative-space', note: 'Lưới phi quyết định phần khoảng trống còn lại quanh chủ thể lệch tâm.' },
  ],
  references: [
    { title: 'The Golden Ratio: The Story of Phi, the World\'s Most Astonishing Number', author: 'Mario Livio', year: 2002, kind: 'book', note: 'Lịch sử và những huyền thoại quanh tỉ lệ vàng.' },
    { title: 'Nonindifferent Nature', author: 'Sergei Eisenstein', kind: 'book', note: 'Tập tiểu luận có phân tích cấu trúc Battleship Potemkin.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book' },
    { title: 'Golden ratio', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Golden_ratio' },
  ],
} satisfies Technique;
