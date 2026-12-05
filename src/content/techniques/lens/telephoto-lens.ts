import type { Technique } from '../../types';

export default {
  id: 'telephoto-lens',
  category: 'lens',
  name: 'Telephoto Lens',
  nameVi: 'Ống kính tele',
  aliases: ['Long lens', 'Long-focus lens', 'Ống tiêu cự dài', 'Ống tele'],
  tagline: 'Đứng thật xa mà nhìn thật gần: hậu cảnh dồn sát lưng nhân vật, người chạy mãi mà như không tiến thêm bước nào.',
  definition:
    'Ống kính tele là ống có tiêu cự dài hơn ống tiêu chuẩn: từ khoảng 85mm trở lên trên full-frame (khoảng 60mm trên Super 35), góc nhìn ngang hẹp hơn 24 độ. Trong nghề thường gọi chung là "long lens"; "telephoto" đúng nghĩa là kiểu thiết kế cho thân ống ngắn hơn tiêu cự. Trong khung, ống tele cắt một mảnh hẹp của thế giới, vùng nét mỏng, nền nhoè thành mảng màu.\n\nHiệu ứng "nén không gian" nổi tiếng của ống tele không do thấu kính tạo ra mà do khoảng cách. Góc nhìn hẹp buộc máy lùi ra xa hàng chục mét để giữ cỡ cảnh, và ở khoảng cách đó, chênh lệch kích thước giữa vật gần và vật xa gần như biến mất: núi áp sát lưng người, dòng xe chồng lên nhau. Ngược với [[wide-angle-lens|ống góc rộng]], chuyển động dọc trục máy bị triệt tiêu, còn chuyển động ngang khung lướt đi rất nhanh.',
  purpose: [
    'Nén không gian: các lớp cảnh chồng sát nhau khiến thế giới trông đặc, chật, không lối thoát, hoặc khiến mối nguy ở xa như đã kề sau lưng.',
    'Cô lập nhân vật: góc nhìn hẹp và vùng nét mỏng xoá bối cảnh, giữ lại một gương mặt giữa đám đông nhoè.',
    'Tạo cái nhìn từ xa: hình ảnh mang cảm giác theo dõi, nhìn trộm, tài liệu, vì khán giả biết máy không ở gần.',
    'Làm chậm chuyển động về phía máy: người chạy, xe lao tới gần như đứng yên trong khung, kéo dài sự chờ đợi.',
    'Tôn gương mặt: quay cận từ xa cho tỉ lệ khuôn mặt hài hoà, mũi và tai gần về cùng một mặt phẳng.',
  ],
  whenToUse: [
    'Cảnh theo dõi, giám sát, rình rập, khi điểm nhìn thuộc về kẻ quan sát giấu mặt.',
    'Cận cảnh cảm xúc cần phông sạch, đặc biệt trong không gian nền lộn xộn.',
    'Cảnh đám đông, giao thông, chiến trận cần cảm giác dày đặc mà không đủ diễn viên quần chúng để phủ kín chiều sâu.',
    'Khi không thể hoặc không nên đưa máy lại gần: động vật, trẻ em, diễn viên không chuyên, cảnh nguy hiểm, quay lén trên phố.',
    'Không nên dùng khi cần khán giả cảm thấy đang ở trong cảnh: ống tele luôn đặt người xem ở bên ngoài.',
  ],
  howTo: [
    'Chọn tiêu cự theo mức nén: 85–135mm full-frame (60–100mm Super 35) cho chân dung; 200–300mm để hậu cảnh áp sát; 400mm trở lên cho hiệu ứng ảo ảnh và chạy tại chỗ.',
    'Lùi máy ra xa: ở 200mm full-frame, một trung cảnh ngang hông cần máy cách diễn viên khoảng 10 m. Khảo sát trước để chắc bối cảnh có đủ chiều sâu trống phía trước.',
    'Kéo dãn khoảng cách giữa chủ thể và hậu cảnh có chủ đích: vật ở xa hàng trăm mét phía sau vẫn sẽ hiện lên rất lớn, hãy chọn nó như chọn một đạo cụ.',
    'Dùng chân máy nặng và đầu fluid tốt, hoặc đầu bánh răng; ở tiêu cự dài mọi rung nhỏ đều bị phóng đại. Bật chống rung nếu quay cầm tay ở 85–135mm.',
    'Chuẩn bị cho focus puller: vùng nét ở 200mm, f/2.8, cách 10 m chỉ dày khoảng 40 cm. Đánh dấu vị trí diễn viên, tập trước, khép về f/5.6 nếu đủ sáng.',
    'Tính đến không khí: quay xa qua mặt đường nóng sẽ có sóng nhiệt, bụi và sương làm giảm tương phản. Có thể tận dụng để tạo ảo ảnh hoặc quay sáng sớm để tránh.',
    'Liên lạc với diễn viên bằng bộ đàm hoặc tín hiệu tay vì máy đứng ngoài tầm nghe.',
    'Ít tiền: ống 70–200mm f/4 hoặc ống fix 135mm đời cũ; trên máy Super 35, ống 85mm đã cho hiệu ứng tele rõ.',
  ],
  pitfalls: [
    'Rung máy: gió, bước chân người đi gần chân máy hay tay chạm vào ống đều thành rung lắc thấy rõ ở 200mm trở lên.',
    'Mất nét khi diễn viên dịch chuyển vài chục centimet; cần tập với focus puller hoặc cho diễn viên đi ngang khung thay vì dọc trục máy.',
    'Lạm dụng phông nhoè khiến mọi cảnh giống nhau, mất hẳn thông tin về nơi chốn.',
    'Tưởng đổi sang ống tele là có "nén" trong khi vẫn đứng nguyên chỗ: khi đó chỉ được một khung cắt chật hơn, phối cảnh không đổi.',
    'Lia theo chủ thể chạy ngang ở tiêu cự dài dễ giật và trượt khung; cần đầu máy có lực cản đủ nặng và người bấm máy quen tay.',
  ],
  specs: [
    { label: 'Tiêu cự (full-frame)', value: '85–135mm tele ngắn; 200–600mm tele dài' },
    { label: 'Tiêu cự (Super 35)', value: 'Từ khoảng 60mm; tele dài từ 135mm' },
    { label: 'Góc nhìn ngang', value: 'Khoảng 24° (85mm) xuống 5° (400mm) trên full-frame' },
    { label: 'Khoảng cách máy', value: '5–100 m tuỳ tiêu cự và cỡ cảnh' },
    { label: 'Thiết bị đỡ', value: 'Chân máy nặng, đầu fluid hoặc đầu bánh răng, giá đỡ ống kính' },
  ],
  variants: [
    {
      name: 'Tele chân dung (85–135mm full-frame)',
      text: 'Tiêu cự của cận cảnh cổ điển: máy cách diễn viên 2–4 m, gương mặt cân đối, nền nhoè vừa phải. Hollywood dùng 75–100mm cho cận cảnh ngôi sao từ thập niên 1930.',
    },
    {
      name: 'Tele dài (200–600mm)',
      text: 'Hiệu ứng nén rõ rệt, sóng nhiệt và bụi thành một phần hình ảnh. Dùng cho cảnh theo dõi, chiến trận, nhân vật nhỏ nhoi giữa đám đông hoặc sa mạc.',
    },
    {
      name: 'Đầu tele của ống zoom',
      text: 'Từ thập niên 1960, phần lớn hình ảnh tele trong phim đến từ ống zoom vặn hết về đầu dài, thường kèm một cú zoom chậm trong cảnh.',
    },
  ],
  examples: [
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Asakazu Nakai',
      scene:
        'Trận đánh cuối trong mưa: ngựa, người và bùn quấn vào nhau giữa làng. Nhiều máy quay cùng lúc từ xa bằng ống tele.',
      why: 'Ống dài ép các lớp người ngựa vào nhau thành một khối hỗn loạn dày đặc, và cho phép diễn viên diễn hết mình mà không biết máy nào đang bắt mình.',
    },
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Quay phim: Freddie Young',
      scene:
        'Bên giếng nước, Lawrence nhìn một chấm đen run rẩy trong ảo ảnh sa mạc. Chấm đen lớn dần rất chậm thành Sherif Ali cưỡi lạc đà.',
      why: 'Freddie Young dùng một ống Panavision 482mm làm riêng cho cảnh này. Tiêu cự cực dài nén cả cây số sa mạc và lớp không khí nóng thành một màn ảo ảnh, kéo dài sự hồi hộp.',
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: 'Quay phim: Robert Surtees',
      scene:
        'Benjamin chạy bộ về phía nhà thờ để ngăn đám cưới của Elaine. Anh chạy hết sức thẳng về phía máy nhưng gần như không lớn lên trong khung.',
      why: 'Ống tele rất dài triệt tiêu chuyển động dọc trục: nỗ lực tuyệt vọng của nhân vật biến thành hình ảnh chạy tại chỗ, đúng cảm giác của một cơn ác mộng.',
    },
    {
      film: 'The Conversation',
      year: 1974,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Bill Butler; cảnh mở đầu do Haskell Wexler quay',
      scene:
        'Cảnh mở đầu nhìn từ trên cao xuống quảng trường Union ở San Francisco, khung hình siết dần vào đám đông giờ trưa rồi bám theo một cặp đôi đang bị nghe lén.',
      why: 'Hình ảnh mang đúng logic của thiết bị theo dõi: nhìn từ rất xa, chọn một mục tiêu giữa đám đông. Khán giả bị đặt vào vị trí kẻ nghe trộm trước khi biết nhân vật là ai.',
    },
    {
      film: 'Tinker Tailor Soldier Spy',
      year: 2011,
      director: 'Tomas Alfredson',
      craft: 'Quay phim: Hoyte van Hoytema',
      scene:
        'Các điệp viên của "Circus" được quan sát qua cửa kính, khung cửa, từ bên kia đường hoặc từ đầu kia căn phòng, hiếm khi máy đứng gần họ.',
      why: 'Lối quay ống dài từ xa khiến mọi nhân vật đều như đang bị ai đó theo dõi, biến sự nghi kỵ của thế giới tình báo thành kết cấu hình ảnh của cả bộ phim.',
    },
  ],
  history:
    'Ống tiêu cự dài có mặt từ sớm trong phim thời sự, thể thao và phim về động vật, nơi máy không thể đến gần. Trong phim truyện, Hollywood thập niên 1930 dùng ống 75–100mm cho cận cảnh ngôi sao nhưng hiếm khi đi xa hơn: ống dài thời đó tối, nặng, và máy quay không ngắm qua ống kính nên rất khó lấy nét.\n\n[[akira-kurosawa|Akira Kurosawa]] là người đưa ống tele thành phong cách kể chuyện. Từ Seven Samurai (1954), ông đặt nhiều máy ở xa với ống dài, vừa để diễn viên quên máy quay, vừa để ép không gian thành những khối đặc. Năm 1962, Freddie Young quay cảnh ảo ảnh của Lawrence of Arabia bằng ống 482mm, cùng năm Angénieux ra ống zoom 25–250mm cho phim 35mm. Máy quay ngắm qua ống kính và ống zoom tỉ lệ 10× khiến tiêu cự dài trở nên dễ dùng.\n\nThập niên 1960–1970, hình ảnh tele gắn với cảm giác thời sự: các đạo diễn [[new-hollywood|New Hollywood]] và châu Âu như Mike Nichols, Robert Altman, Claude Lelouch quay diễn viên từ xa giữa phố thật, chịu ảnh hưởng của phim tài liệu [[cinema-verite|cinéma vérité]]. David Bordwell ghi nhận từ đó ống dài trở thành một trong hai cực quen thuộc của điện ảnh đại chúng, bên cạnh ống rất rộng. Ngày nay ống tele là lựa chọn mặc định cho cận cảnh phông nhoè, cho phim gián điệp, và cho các cảnh hành động cần cảm giác dày đặc.',
  milestones: [
    { year: '1930s', text: 'Hollywood chuẩn hoá ống 75–100mm cho cận cảnh ngôi sao; ống dài hơn chủ yếu dùng trong phim thời sự và thể thao.' },
    { year: '1954', text: 'Seven Samurai: Kurosawa kết hợp nhiều máy quay với ống tele cho cảnh trận đánh trong mưa.' },
    { year: '1962', text: 'Lawrence of Arabia: Freddie Young quay cảnh Sherif Ali hiện ra từ ảo ảnh bằng ống Panavision 482mm.' },
    { year: '1962', text: 'Angénieux giới thiệu ống zoom 25–250mm cho phim 35mm, đưa tiêu cự dài vào tầm tay mọi đoàn phim.' },
    { year: '1967', text: 'The Graduate: cảnh Benjamin chạy tại chỗ thành ví dụ giáo khoa về triệt tiêu chuyển động dọc trục.' },
    { year: '1974', text: 'The Conversation gắn hình ảnh tele với nỗi ám ảnh bị theo dõi của nước Mỹ thập niên 1970.' },
  ],
  artistry:
    'Ống tele thay đổi quan hệ giữa khán giả và nhân vật theo một cách nghịch lý: gương mặt rất lớn trong khung nhưng người xem biết mình đang đứng rất xa. Sự gần gũi không được phép ấy là chất liệu của phim gián điệp, phim về sự cô đơn nơi đô thị và các cảnh tình yêu nhìn từ bên kia đường. Kurosawa cho thấy mặt còn lại: tiêu cự dài biến chuyển động của đám đông thành hoạ tiết, gần với tranh cuộn hơn là sân khấu.\n\nGiới phê bình cũng chỉ ra cái giá. Phông nhoè mịn xoá bối cảnh, nên một bộ phim quay toàn ống dài có thể diễn ra ở bất cứ đâu, và diễn viên bị tách khỏi thế giới họ sống. Lối quay cận cảnh tele đơn lẻ nối nhau trong phim truyền hình và phim thương mại bị chê là lười dàn cảnh: không cần thiết kế không gian, chỉ cần một gương mặt và một mảng màu phía sau. Ống tele hay nhất khi khoảng cách của nó có nghĩa, khi câu hỏi "ai đang nhìn từ xa thế này" là một phần của câu chuyện.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 3 },
  moods: ['isolation', 'tension', 'objectivity', 'intimacy', 'mystery'],
  related: [
    { id: 'wide-angle-lens', note: 'Đối cực: ống rộng kéo máy lại gần và dãn không gian, ống tele đẩy máy ra xa và nén không gian.' },
    { id: 'shallow-focus', note: 'Tiêu cự dài là một trong bốn yếu tố làm mỏng vùng nét; cận cảnh tele gần như luôn có nền nhoè.' },
    { id: 'zoom', note: 'Zoom vào là đi về phía tele mà không dời máy: khung hẹp lại nhưng phối cảnh giữ nguyên.' },
    { id: 'dolly-zoom', note: 'Đầu tele của cú dolly zoom chính là hiệu ứng hậu cảnh áp sát do máy lùi xa.' },
    { id: 'rack-focus', note: 'Vùng nét mỏng của ống dài khiến chuyển nét giữa hai lớp cảnh trở nên rõ ràng và giàu kịch tính.' },
    { id: 'close-up', note: 'Cận cảnh quay bằng tele ngắn từ 2–4 m cho gương mặt cân đối hơn so với quay sát bằng ống rộng.' },
    { id: 'bokeh', note: 'Nền xa nhoè qua ống tele biến các điểm sáng thành những đĩa bokeh lớn.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'On the History of Film Style', author: 'David Bordwell', kind: 'book', note: 'Bàn về sự lên ngôi của ống dài từ thập niên 1960.' },
    { title: 'The Filmmaker\'s Eye: The Language of the Lens', author: 'Gustavo Mercado', year: 2019, kind: 'book' },
    { title: 'Telephoto lens', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Telephoto_lens' },
  ],
} satisfies Technique;
