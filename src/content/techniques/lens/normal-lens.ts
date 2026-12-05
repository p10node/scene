import type { Technique } from '../../types';

export default {
  id: 'normal-lens',
  category: 'lens',
  name: 'Normal Lens',
  nameVi: 'Ống kính tiêu chuẩn',
  aliases: ['Standard lens', 'Ống normal', 'Ống 50', 'Nifty fifty'],
  tagline: 'Tiêu cự không kéo dãn cũng không nén không gian: khán giả quên mất ống kính và chỉ còn thấy con người.',
  definition:
    'Ống kính tiêu chuẩn là ống có tiêu cự xấp xỉ đường chéo của khung phim hoặc cảm biến: khoảng 40–58mm trên full-frame (đường chéo 43mm, quen gọi là ống 50), khoảng 28–35mm trên Super 35. Góc nhìn ngang rơi vào khoảng 35–48 độ. Trong khung, tương quan giữa vật gần và vật xa giống điều ta quen thấy ngoài đời, đường thẳng không cong, gương mặt không phình cũng không dẹt.\n\nCâu "50mm giống mắt người" chỉ đúng một nửa. Trường nhìn của hai mắt rộng hơn nhiều; cái giống là phối cảnh: để có một trung cảnh bằng ống tiêu chuẩn, máy phải đứng ở khoảng cách mà một người thường đứng khi trò chuyện, nên tương quan không gian trông tự nhiên. So với [[wide-angle-lens|ống góc rộng]] và [[telephoto-lens|ống tele]], ống tiêu chuẩn không để lại dấu vân tay quang học, vì thế mọi biểu đạt phải đến từ bố cục, ánh sáng và diễn xuất.',
  purpose: [
    'Tạo cái nhìn trung tính: không có biến dạng nào nhắc khán giả về sự hiện diện của máy quay, câu chuyện có vẻ tự diễn ra.',
    'Giữ tỉ lệ thật của gương mặt và cơ thể: người xem đọc diễn xuất mà không bị hình dạng méo mó hay sự dồn nén đánh lạc hướng.',
    'Đặt khán giả ở khoảng cách của một người có mặt trong phòng: đủ gần để dự phần, đủ xa để quan sát.',
    'Thống nhất hình ảnh cả bộ phim: quay toàn bộ bằng một tiêu cự tiêu chuẩn tạo nhịp nhìn ổn định, mọi cảnh thuộc cùng một thế giới.',
    'Ép kỷ luật dàn cảnh: muốn đổi cỡ cảnh thì phải dời máy hoặc dời diễn viên, nên mỗi vị trí máy đều là một quyết định có chủ đích.',
  ],
  whenToUse: [
    'Phim tâm lý, phim thoại, chân dung nhân vật, nơi sự chân thực quan trọng hơn hiệu ứng thị giác.',
    'Cảnh nhìn theo điểm nhìn nhân vật mà không muốn tô đậm tính chủ quan.',
    'Phim quay bằng một ống duy nhất, vì ngân sách hoặc vì chủ trương thẩm mỹ.',
    'Trung cảnh và cận vừa quay trong nhà, khi máy có thể đứng cách diễn viên 1,5–3 m.',
    'Không nên dùng khi cảnh cần một cảm giác không gian mạnh: sự mênh mông, sự ngột ngạt hay sự rình rập đều đòi tiêu cự khác.',
  ],
  howTo: [
    'Xác định "normal" theo định dạng: 50mm cho full-frame, 32–35mm cho Super 35, khoảng 25mm cho Micro Four Thirds, 65–80mm cho phim 65mm và cảm biến large format cỡ Alexa 65.',
    'Đổi cỡ cảnh bằng khoảng cách: với ống 50mm full-frame, trung cảnh ngang hông cần máy cách diễn viên khoảng 2,5 m, cận cảnh ngang vai khoảng 1,2–1,5 m.',
    'Đặt máy ngang tầm mắt nhân vật, khoảng 1,5–1,6 m với người đứng, 1,1–1,2 m với người ngồi, để giữ sự trung tính.',
    'Dàn cảnh cho diễn viên di chuyển về phía máy hoặc ra xa máy để tạo các cỡ cảnh khác nhau trong cùng một cú bấm máy.',
    'Chọn khẩu theo ý đồ: f/1.4–f/2 để tách nhân vật khỏi nền khi quay cận, f/4–f/5.6 để giữ cả hai người trong một cảnh đôi cùng nét.',
    'Khi cần rộng hơn mà không có chỗ lùi, đừng vội đổi ống: thử dời bàn ghế, quay qua khung cửa hoặc qua gương trước.',
    'Ít tiền: ống 50mm f/1.8 là ống fix rẻ nhất của hầu hết các hệ máy và đủ để quay trọn một phim ngắn.',
  ],
  pitfalls: [
    'Hình ảnh nhạt vì thiếu ý đồ: ống tiêu chuẩn không tự tạo kịch tính, bố cục lỏng lẻo sẽ lộ ngay.',
    'Quên quy đổi theo cỡ cảm biến: 50mm gắn lên máy Super 35 cho góc nhìn tương đương khoảng 75mm full-frame, tức đã là tele ngắn.',
    'Cận quá sát ở 40–50mm: dưới khoảng 0,7 m, mũi và trán bắt đầu nổi lên; hãy lùi máy và chấp nhận cỡ cảnh rộng hơn hoặc đổi sang 75–85mm.',
    'Không gian chật, không lùi được máy, cảnh rộng không vào đủ: cần khảo sát bối cảnh với đúng ống trước ngày quay.',
  ],
  specs: [
    { label: 'Tiêu cự (full-frame)', value: '40–58mm, điển hình 50mm' },
    { label: 'Tiêu cự (Super 35)', value: '28–35mm, điển hình 32mm hoặc 35mm' },
    { label: 'Góc nhìn ngang', value: 'Khoảng 35–48°' },
    { label: 'Khoảng cách quay cận', value: '1,2–1,5 m (50mm full-frame)' },
    { label: 'Khẩu độ tối đa thường gặp', value: 'f/1.2–f/2' },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujirō Ozu',
      craft: 'Quay phim: Yūharu Atsuta',
      scene:
        'Hai ông bà già ngồi cạnh nhau trên bờ kè ở Atami, nhìn ra biển và nói chuyện về các con. Máy đặt thấp, bất động, ống 50mm.',
      why: 'Ozu gần như chỉ dùng một ống 50mm suốt sự nghiệp. Không có biến dạng nào chen vào giữa khán giả và hai nhân vật, nỗi buồn đến từ khoảng lặng và bố cục.',
    },
    {
      film: 'Pickpocket',
      year: 1959,
      director: 'Robert Bresson',
      craft: 'Quay phim: Léonce-Henri Burel',
      scene:
        'Michel và đồng bọn móc túi hành khách ở ga Lyon: những bàn tay luồn vào áo khoác, chuyền ví cho nhau trong các trung cảnh và cận cảnh ngắn, khô.',
      why: 'Bresson chủ trương quay bằng ống 50mm để mọi hình ảnh có cùng một phối cảnh, không cảnh nào "to tiếng" hơn cảnh nào. Sự phẳng lặng đó làm các cử chỉ nhỏ trở nên hệ trọng.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: John L. Russell',
      scene:
        'Marion Crane lái xe trong đêm mưa rồi rẽ vào nhà nghỉ Bates. Khán giả nhìn con đường và tấm biển hiệu qua kính chắn gió như chính cô đang nhìn.',
      why: 'Hitchcock yêu cầu quay phần lớn phim bằng ống 50mm để hình ảnh sát với cái nhìn của mắt người, khiến khán giả thành kẻ nhìn trộm bất đắc dĩ thay vì người xem một bộ phim.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Michael ngồi đối diện Sollozzo và đại uý McCluskey trong quán ăn Ý trước khi rút súng. Máy đứng ngang tầm mắt, khung hình giản dị như một bữa tối bình thường.',
      why: 'Theo Coppola, phần lớn phim được quay bằng một ống 40mm, máy gần như luôn ngang tầm mắt. Cái nhìn điềm tĩnh, không tô vẽ ấy khiến bạo lực nổ ra càng lạnh.',
    },
    {
      film: 'Son of Saul',
      year: 2015,
      director: 'László Nemes',
      craft: 'Quay phim: Mátyás Erdély',
      scene:
        'Máy bám sau gáy và trước mặt Saul khi anh làm việc trong lò thiêu Auschwitz. Phim 35mm, khung gần vuông, một ống 40mm suốt phim.',
      why: 'Tiêu cự tiêu chuẩn giữ gương mặt Saul đúng tỉ lệ ở khoảng cách một cánh tay. Khán giả bị buộc đi cùng một con người, không được lùi ra để nhìn toàn cảnh.',
    },
    {
      film: 'Call Me by Your Name',
      year: 2017,
      director: 'Luca Guadagnino',
      craft: 'Quay phim: Sayombhu Mukdeeprom',
      scene:
        'Elio và Oliver đi vòng quanh đài tưởng niệm chiến tranh giữa quảng trường thị trấn, mỗi người một bên, trong một cú máy dài.',
      why: 'Cả phim quay bằng một ống 35mm trên phim nhựa 35mm, tức tiêu cự tiêu chuẩn của định dạng. Mùa hè hiện ra như ký ức của một người đã ở đó, không qua lăng kính nào.',
    },
  ],
  history:
    'Ống 50mm, tức 2 inch, là ống mặc định của điện ảnh suốt thời phim câm. Trên khung phim 35mm bốn lỗ, nó thật ra dài gần gấp đôi đường chéo khung (khoảng 27mm) nên cho góc nhìn hẹp hơn một ống tiêu chuẩn đúng nghĩa, nhưng các hãng phim Hollywood coi đó là cái nhìn chuẩn và chỉ đổi ống khi có lý do. Năm 1925, máy ảnh Leica ra mắt với ống 50mm và biến con số này thành "tiêu chuẩn" của cả nhiếp ảnh khổ nhỏ.\n\nTừ cuối thập niên 1930, phong cách của [[gregg-toland|Gregg Toland]] kéo tiêu cự mặc định của Hollywood về phía rộng hơn: 35mm rồi 25mm xuất hiện thường xuyên. Chính lúc đó, việc trung thành với ống tiêu chuẩn trở thành một lựa chọn thẩm mỹ có ý thức. [[yasujiro-ozu|Ozu]] ở Nhật và Robert Bresson ở Pháp gần như chỉ quay ống 50mm, coi sự nhất quán phối cảnh là một phần của đạo đức làm phim. [[alfred-hitchcock|Hitchcock]] dùng 50mm trong Psycho vì một lý do khác: ông muốn hình ảnh trùng với cái nhìn của khán giả.\n\nKhái niệm "normal" luôn đi theo định dạng. Màn ảnh rộng anamorphic đẩy tiêu cự tiêu chuẩn lên dài hơn, Super 35 kỹ thuật số đưa nó về 32–35mm, còn làn sóng cảm biến full-frame và large format từ cuối thập niên 2010 lại trả ống 50mm về đúng vị trí cũ. Những phim như Son of Saul hay Call Me by Your Name cho thấy lối quay một ống tiêu chuẩn vẫn là tuyên ngôn về sự tiết chế.',
  milestones: [
    { year: '1910s–1920s', text: 'Ống 50mm (2 inch) là ống mặc định của các hãng phim Hollywood thời phim câm.' },
    { year: '1925', text: 'Leica I ra mắt với ống 50mm, định hình khái niệm ống tiêu chuẩn cho phim khổ 35mm.' },
    { year: '1953', text: 'Tokyo Story: đỉnh cao của lối quay một ống 50mm, máy thấp, bất động của Ozu.' },
    { year: '1959', text: 'Pickpocket: Bresson áp dụng nguyên tắc một tiêu cự cho toàn bộ phim.' },
    { year: '1960', text: 'Psycho: Hitchcock chọn ống 50mm để hình ảnh sát với thị giác người xem.' },
    { year: '2010s', text: 'Cảm biến full-frame và large format phổ biến trong điện ảnh, 50mm trở lại làm tiêu cự tiêu chuẩn theo đúng nghĩa.' },
  ],
  artistry:
    'Ống tiêu chuẩn thường bị coi là lựa chọn an toàn, nhưng trong tay các tác giả lớn nó là lựa chọn khắt khe nhất. Khi ống kính không đóng góp hiệu ứng gì, người xem chỉ còn bố cục, ánh sáng, nhịp và con người. Trong Notes on the Cinematographer, Bresson ví việc đổi ống kính liên tục với việc đổi kính đeo mắt liên tục. Ozu dựng cả một hệ thống hình thức chặt chẽ trên một tiêu cự duy nhất, và sự lặp lại đó khiến từng xê dịch nhỏ của máy mang sức nặng.\n\nGiới hạn của nó cũng rõ. Ống tiêu chuẩn không thể tự tạo ra sự choáng ngợp, sự chóng mặt hay sự dồn nén; những trạng thái ấy cần một phối cảnh bất thường. Với người mới, "quay 50mm cho giống điện ảnh" dễ thành cái cớ để không suy nghĩ về tiêu cự. Giá trị của ống tiêu chuẩn chỉ hiện ra khi nó là một quyết định: nhà làm phim biết mình từ bỏ điều gì và biết mình đòi hỏi gì ở phần còn lại của khung hình.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['realism', 'objectivity', 'intimacy', 'calm'],
  related: [
    { id: 'wide-angle-lens', note: 'Tiêu cự ngắn hơn: máy vào gần hơn, không gian dãn ra, môi trường lấn vào chân dung.' },
    { id: 'telephoto-lens', note: 'Tiêu cự dài hơn: máy lùi xa, hậu cảnh áp sát, nhân vật bị tách khỏi bối cảnh.' },
    { id: 'prime-vs-zoom', note: 'Ống 50mm fix là điểm khởi đầu kinh điển của lối quay bằng ống một tiêu cự.' },
    { id: 'eye-level', note: 'Cặp đôi trung tính: tiêu cự tiêu chuẩn cộng máy ngang tầm mắt cho cái nhìn ít can thiệp nhất.' },
    { id: 'medium-shot', note: 'Cỡ cảnh mà ống tiêu chuẩn phục vụ tự nhiên nhất, ở khoảng cách trò chuyện.' },
    { id: 'static-shot', note: 'Ozu và Bresson ghép ống 50mm với máy tĩnh để dồn sự chú ý vào cử chỉ và bố cục.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book', note: 'Phần về tiêu cự và quan hệ phối cảnh.' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Thống kê tiêu cự thông dụng qua từng thập niên.' },
    { title: 'Normal lens', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Normal_lens' },
  ],
} satisfies Technique;
