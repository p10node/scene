import type { Technique } from '../../types';

export default {
  id: 'macro-shot',
  category: 'lens',
  name: 'Macro Shot',
  nameVi: 'Cảnh quay macro',
  aliases: ['Macro cinematography', 'Macro photography', 'Cảnh macro', 'Quay siêu cận'],
  tagline: 'Đưa ống kính sát đến mức một con ngươi, một giọt cà phê hay một sợi vải choán hết màn ảnh và trở thành phong cảnh.',
  definition:
    'Cảnh quay macro là cảnh quay ở khoảng cách cực gần bằng ống kính hoặc phụ kiện chuyên dụng, để vật nhỏ hiện lên thật lớn. Theo định nghĩa chặt, macro bắt đầu khi ảnh của vật trên cảm biến lớn bằng vật thật (tỉ lệ 1:1); trong thực tế làm phim, các ống cho tỉ lệ từ 1:2 trở lên đều được gọi là macro. Ở tỉ lệ 1:1 trên Super 35, một vùng chỉ rộng khoảng 25mm lấp đầy khung hình: một con mắt, một đồng xu.\n\nMacro là phương tiện quang học, không phải một cỡ cảnh. [[extreme-close-up|Đặc tả cực cận]] một con mắt có thể quay bằng ống thường, còn macro đi tiếp vào vùng mà ống thường không lấy nét nổi: vân mống mắt, bọt khí, hạt bụi. Dấu hiệu nhận biết là vùng nét chỉ dày vài milimet và cảm giác mất thang đo: không còn biết vật to hay nhỏ.',
  purpose: [
    'Đổi thang đo của thế giới: vật nhỏ nhặt hằng ngày thành một cảnh quan xa lạ, buộc khán giả nhìn lại thứ họ tưởng đã biết.',
    'Dồn nghĩa vào một chi tiết: khi một vật choán hết màn ảnh, người xem hiểu nó quan trọng với câu chuyện mà không cần lời giải thích.',
    'Đi vào bên trong cơ thể và cảm giác: đồng tử giãn, lông tơ dựng, giọt mồ hôi cho thấy phản ứng sinh lý mà diễn xuất toàn thân không lộ ra.',
    'Tạo hình ảnh trừu tượng: mực loang, tinh thể, bọt khí quay macro trở thành tinh vân, hành tinh, giấc mơ mà không cần đồ hoạ máy tính.',
    'Gợi sự ám ảnh và tập trung: điểm nhìn của một nhân vật đang dán mắt vào một thứ duy nhất, quên hết xung quanh.',
  ],
  whenToUse: [
    'Chi tiết then chốt của cốt truyện quá nhỏ để thấy bằng ống thường: vết khắc, con chữ, cơ cấu đồng hồ, đầu kim tiêm.',
    'Chuỗi dựng nhanh về một nghi thức lặp lại: pha thuốc, nấu ăn, lắp ráp, trang điểm.',
    'Cảnh chủ quan khi nhân vật chìm vào suy nghĩ và nhìn chằm chằm vào một vật.',
    'Phim về thiên nhiên, côn trùng, hoặc hình ảnh vũ trụ, vi mô làm bằng hiệu ứng thật.',
    'Không nên chen vào chỉ vì hình đẹp: một cảnh macro không gắn với điều nhân vật đang chú ý sẽ đứng ngoài mạch phim như một đoạn quảng cáo.',
  ],
  howTo: [
    'Chọn công cụ theo tỉ lệ cần đạt: ống macro 100mm (1:1) cho khoảng cách làm việc thoải mái khoảng 15–30 cm tính từ kính trước; ống 50–60mm macro khi cần rộng hơn; ống probe 24mm (2:1) để luồn vào chỗ hẹp hoặc đặt sát mặt nước.',
    'Khoá máy cứng: chân máy nặng, đầu bánh răng hoặc thanh trượt macro có vít vi chỉnh. Ở tỉ lệ 1:1, máy xê dịch 1 mm là khung hình trượt đi thấy rõ.',
    'Khép khẩu và bù sáng: ở 1:1, khẩu f/8 trên full-frame chỉ cho vùng nét dày khoảng 1 mm, và ống mất chừng 2 stop sáng do độ kéo dãn. Thường phải quay ở f/8–f/16 với nhiều đèn.',
    'Chiếu sáng bằng nguồn nhỏ đặt sát: đèn LED cỡ bàn tay, sợi quang, gương nhỏ, giấy phản quang. Chú ý ống kính và chính máy quay dễ che mất đèn vì ở quá gần vật.',
    'Lấy nét bằng cách dịch máy hoặc dịch vật trên thanh trượt thay vì vặn vòng nét; kiểm tra bằng chế độ phóng to trên monitor.',
    'Thiết kế chuyển động thật chậm: trượt 2–5 cm trong vài giây, hoặc để chính vật chuyển động (giọt nước rơi, mực loang) trong khung tĩnh. Cân nhắc quay 48–120 fps để làm mượt.',
    'Dọn sạch vật quay: bụi, xơ vải, dấu vân tay hiện lên to như sỏi đá. Chuẩn bị bình khí nén, nhíp, găng tay.',
    'Ít tiền: vòng nối (extension tube), kính cận gắn trước ống (close-up diopter), hoặc đảo ngược một ống 28–50mm cũ bằng vòng đảo đầu.',
  ],
  pitfalls: [
    'Vùng nét quá mỏng nên vật vừa nhúc nhích đã nhoè; cố định vật, khép khẩu và tăng sáng thay vì hy vọng may mắn.',
    'Rung cực nhỏ thành rung lắc lớn: tránh chạm tay vào máy khi quay, dùng điều khiển từ xa, đứng yên trên sàn gỗ.',
    'Thiếu sáng do quên phần hao hụt khi kéo dãn ống kính, dẫn tới đẩy ISO quá cao và nhiễu hạt.',
    'Mất ngữ cảnh: chuỗi macro quá dài khiến khán giả không biết mình đang nhìn gì và ở đâu; hãy neo bằng một cảnh rộng hơn trước hoặc sau.',
    'Bóng của ống kính đổ lên vật hoặc ống phản chiếu trên bề mặt bóng; đổi góc đèn, dùng ống tiêu cự dài hơn để lùi máy ra.',
  ],
  specs: [
    { label: 'Tỉ lệ phóng đại', value: '1:2 đến 1:1 (ống macro thường); 2:1 trở lên với ống probe, ống siêu macro' },
    { label: 'Ống kính điển hình', value: 'Macro 60mm, 100mm; probe 24mm; vòng nối, diopter' },
    { label: 'Khoảng cách làm việc', value: 'Vài cm đến khoảng 30 cm tính từ kính trước' },
    { label: 'Khẩu độ hay dùng', value: 'f/8–f/16 để có vài mm vùng nét' },
    { label: 'Hao sáng ở 1:1', value: 'Khoảng 2 stop' },
  ],
  variants: [
    {
      name: 'Macro chi tiết (insert macro)',
      text: 'Cảnh chèn cực cận một vật mang thông tin cốt truyện: con ngươi, đầu bút, vết nứt. Là dạng phổ biến nhất trong phim truyện.',
    },
    {
      name: 'Macro bằng ống probe',
      text: 'Ống dài, mảnh như cái que, thường chống nước ở đầu, cho phép luồn máy qua đồ vật, lướt sát mặt bàn hoặc chui vào ly nước mà vẫn giữ nền tương đối rộng.',
    },
    {
      name: 'Macro hiệu ứng (cloud tank, hoá chất)',
      text: 'Quay cận mực, sơn, dầu, hoá chất phản ứng trong bể hoặc đĩa nhỏ để tạo hình ảnh tinh vân, vũ trụ, tế bào. Một lựa chọn thay cho đồ hoạ máy tính.',
    },
    {
      name: 'Macro thiên nhiên',
      text: 'Quay côn trùng, thực vật ở tỉ lệ lớn, thường cần hệ thống điều khiển chuyển động riêng và kiên nhẫn tính bằng tháng.',
    },
  ],
  examples: [
    {
      film: '2 or 3 Things I Know About Her',
      year: 1967,
      director: 'Jean-Luc Godard',
      craft: 'Quay phim: Raoul Coutard',
      scene:
        'Trong quán cà phê, máy nhìn thẳng xuống một tách cà phê đen. Bọt khí xoay tròn, tụ lại rồi tan ra, choán hết màn ảnh rộng trong khi giọng Godard thì thầm suy tưởng.',
      why: 'Ở thang macro, tách cà phê thành một thiên hà. Hình ảnh cho lời độc thoại triết học một chỗ dựa thị giác, và cho thấy cái vũ trụ nằm ngay trong thứ tầm thường nhất.',
    },
    {
      film: 'Blade Runner',
      year: 1982,
      director: 'Ridley Scott',
      craft: 'Quay phim: Jordan Cronenweth',
      scene:
        'Mở đầu phim, một con mắt lấp đầy khung hình, phản chiếu Los Angeles năm 2019 với những cột lửa phụt lên trong đêm.',
      why: 'Con mắt là chủ đề xuyên suốt của phim: phép thử phân biệt người với người nhân bản dựa vào phản ứng của mắt. Cận tới mức này, thành phố nằm gọn trong một cái nhìn.',
    },
    {
      film: 'Three Colours: Blue',
      year: 1993,
      director: 'Krzysztof Kieślowski',
      craft: 'Quay phim: Sławomir Idziak',
      scene:
        'Julie ngồi trong quán cà phê, chạm góc một viên đường vào mặt cà phê. Máy quay cận cảnh viên đường ngấm dần từ trắng sang nâu trong vài giây.',
      why: 'Chi tiết nhỏ cho thấy Julie đang thu thế giới của mình lại bằng kích thước một viên đường để khỏi phải nghĩ về mất mát. Sự chú tâm của máy trùng với sự chú tâm của nhân vật.',
    },
    {
      film: 'Microcosmos',
      year: 1996,
      director: 'Claude Nuridsany & Marie Pérennou',
      scene:
        'Một đồng cỏ nước Pháp nhìn ở tầm côn trùng: hai con ốc sên quấn lấy nhau, bọ hung vật lộn đẩy viên phân, giọt mưa rơi xuống như bom.',
      why: 'Thiết bị macro điều khiển chuyển động làm riêng cho phim cho phép máy lướt mượt bên các sinh vật vài milimet, biến phim tài liệu thiên nhiên thành một vở kịch có nhân vật.',
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Matthew Libatique',
      scene:
        'Mỗi lần nhân vật dùng ma tuý, phim cắt một chuỗi cực nhanh các hình siêu cận: bột hoà tan, bật lửa, kim tiêm, rồi một đồng tử giãn nở.',
      why: 'Chuỗi macro lặp lại nhiều lần với nhịp ngày càng gấp. Sự cận cảnh máy móc ấy tả cơn nghiện như một cơ chế sinh hoá vận hành ngoài ý chí con người.',
    },
    {
      film: 'The Fountain',
      year: 2006,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Matthew Libatique; hình ảnh macro: Peter Parks',
      scene:
        'Phi thuyền hình bong bóng trôi qua một tinh vân vàng rực đang cuộn xoáy trên đường tới ngôi sao sắp chết.',
      why: 'Tinh vân được tạo từ các phản ứng hoá chất trong đĩa nhỏ do Peter Parks quay macro, không phải đồ hoạ máy tính. Chất hữu cơ của hình ảnh khớp với chủ đề sinh tử của phim.',
    },
  ],
  history:
    'Quay cận vật nhỏ xuất hiện rất sớm trong phim khoa học. Tại Anh, F. Percy Smith làm The Birth of a Flower (1910) và nhiều phim về côn trùng; tại Pháp, Jean Painlevé quay sinh vật biển trong bể kính từ cuối thập niên 1920, nổi tiếng nhất là L\'Hippocampe (1934) về cá ngựa. Giới siêu thực yêu thích những phim này vì chúng làm thế giới quen thuộc trở nên kỳ dị.\n\nTrong nhiều thập niên, phim truyện ít dùng macro vì ống kính thông thường không lấy nét đủ gần, phải lắp thêm ống thổi, vòng nối và cần rất nhiều ánh sáng. Giữa thập niên 1950, các ống macro đầu tiên cho máy ảnh 35mm ra đời và dần được chuyển sang dùng cho máy quay. Từ thập niên 1960, macro đi vào phim tác giả như một công cụ suy tưởng: tách cà phê của [[jean-luc-godard|Godard]], rồi những chi tiết cận của Kieślowski. Cùng thời, các nhà làm hiệu ứng quay cận mực và hoá chất trong bể để tạo hình ảnh vũ trụ.\n\nThập niên 1990 mang tới hai hướng mới. Microcosmos (1996) dùng hệ thống macro điều khiển chuyển động để kể chuyện côn trùng như phim truyện; ống kính kiểu snorkel và probe, cùng hệ thống ống Frazier cho vùng nét sâu bất thường, giúp quảng cáo và phim đưa máy luồn qua đồ vật. Requiem for a Dream (2000) biến chuỗi macro dựng nhanh thành một thủ pháp được bắt chước rộng rãi. Từ cuối thập niên 2010, ống probe giá rẻ và máy quay nhỏ đưa macro vào video ẩm thực, quảng cáo và phim độc lập.',
  milestones: [
    { year: '1910', text: 'F. Percy Smith làm The Birth of a Flower, một trong những phim khoa học cận cảnh đầu tiên gây tiếng vang với công chúng.' },
    { year: '1934', text: 'Jean Painlevé hoàn thành L\'Hippocampe, quay cận cá ngựa trong bể kính, nối phim khoa học với nghệ thuật tiên phong.' },
    { year: 'giữa thập niên 1950', text: 'Các ống macro đầu tiên cho máy ảnh 35mm xuất hiện, lấy nét liên tục từ vô cực tới cự ly cận mà không cần ống thổi.' },
    { year: '1967', text: 'Godard quay cận tách cà phê trong 2 or 3 Things I Know About Her, đưa macro vào phim tiểu luận.' },
    { year: '1996', text: 'Microcosmos kể chuyện côn trùng bằng thiết bị macro điều khiển chuyển động làm riêng cho phim.' },
    { year: '2000', text: 'Requiem for a Dream phổ biến chuỗi macro dựng nhanh như một cách tả cơn nghiện.' },
    { year: 'cuối thập niên 2010', text: 'Ống probe macro giá rẻ ra thị trường, đưa lối quay luồn lách cực cận vào video ẩm thực và phim kinh phí thấp.' },
  ],
  artistry:
    'Sức mạnh của macro là sự lạ hoá. Jean Painlevé và giới siêu thực đã nhận ra điều này từ rất sớm: không cần dựng cảnh kỳ ảo, chỉ cần nhìn đủ gần là thế giới thật đã thành phi thực. Trong phim truyện, những cảnh macro đáng nhớ đều gắn với ý thức của nhân vật. Tách cà phê của Godard là nơi một người kể chuyện chìm vào suy tưởng; viên đường của Kieślowski là cách một người đàn bà tránh nhìn vào nỗi đau; con mắt trong Blade Runner đặt câu hỏi ai đang nhìn và ai là người.\n\nMặt trái là macro rất dễ đẹp và vì thế rất dễ rỗng. Quảng cáo đã dùng cạn kiểu hình giọt nước, hạt cà phê quay chậm, nên một cảnh macro không có lý do tự sự lập tức mang mùi thương mại. Chuỗi dựng nhanh kiểu Requiem for a Dream cũng đã thành công thức. Macro còn tách vật khỏi không gian, nên dùng nhiều sẽ làm phim mất cảm giác nơi chốn. Nó hiệu quả nhất khi hiếm, và khi khán giả hiểu vì sao lúc này mình phải nhìn gần đến thế.',
  ratings: { difficulty: 4, impact: 3, ubiquity: 2, cost: 3 },
  moods: ['intimacy', 'dreamlike', 'subjectivity', 'mystery', 'awe'],
  related: [
    { id: 'extreme-close-up', note: 'Cỡ cảnh gần nhất trong thang cỡ cảnh; macro là phương tiện quang học để đi xa hơn giới hạn lấy nét của ống thường.' },
    { id: 'insert-shot', note: 'Phần lớn cảnh macro trong phim truyện đóng vai trò cảnh chèn chi tiết.' },
    { id: 'shallow-focus', note: 'Macro luôn kéo theo vùng nét cực mỏng; người quay phải chọn chính xác vài milimet nào được nét.' },
    { id: 'montage', note: 'Chuỗi macro dựng nhanh là công thức quen thuộc để tả một nghi thức hoặc một quy trình.' },
    { id: 'slow-motion', note: 'Quay tốc độ cao làm mượt các chuyển động nhỏ vốn bị macro phóng đại thành giật cục.' },
    { id: 'rack-focus', note: 'Trong macro, dịch nét vài milimet đã đủ chuyển sự chú ý từ chi tiết này sang chi tiết khác.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Có chương riêng về macro shot.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Phần về diopter, vòng nối và quang học cận cảnh.' },
    { title: 'Microcosmos', author: 'Claude Nuridsany & Marie Pérennou', year: 1996, kind: 'film' },
    { title: 'Macro photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Macro_photography' },
  ],
} satisfies Technique;
