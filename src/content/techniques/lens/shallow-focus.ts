import type { Technique } from '../../types';

export default {
  id: 'shallow-focus',
  category: 'lens',
  name: 'Shallow Focus',
  nameVi: 'Lấy nét nông',
  aliases: ['Shallow depth of field', 'Selective focus', 'Nét nông', 'DOF mỏng', 'Xoá phông'],
  tagline: 'Chỉ một lát mỏng của không gian được nét, thường là đôi mắt, còn mọi thứ trước và sau nó tan thành mảng màu.',
  definition:
    'Lấy nét nông là lối quay với độ sâu trường ảnh nhỏ: chỉ một mặt phẳng hẹp, có khi dày vài centimet, hiện rõ nét, còn tiền cảnh và hậu cảnh nhoè. Mức độ nhoè do bốn yếu tố cùng quyết định: khẩu độ càng mở lớn, tiêu cự càng dài, điểm lấy nét càng gần máy và cảm biến càng lớn (ở cùng cỡ cảnh và cùng khẩu) thì vùng nét càng mỏng. Một ống 85mm ở f/1.4 trên full-frame, lấy nét cách 2 m, cho vùng nét dày chưa tới 5 cm: nét ở mắt thì tai đã mềm.\n\nNét nông tách chủ thể khỏi nền và chỉ cho khán giả chỗ cần nhìn, ngược với [[deep-focus|lấy nét sâu]]. Khác với [[soft-focus|nét mềm]] vốn làm dịu cả khung, ở đây phần được nét vẫn sắc hoàn toàn. Chất lượng thẩm mỹ của vùng nhoè được gọi riêng là [[bokeh]].',
  purpose: [
    'Dẫn mắt tuyệt đối: mắt người tự tìm tới vùng sắc nét nhất, nên người quay quyết định khán giả nhìn gì ở từng khoảnh khắc.',
    'Tạo thân mật: nền tan đi, chỉ còn một gương mặt, khán giả ở riêng với nhân vật và đọc được từng thay đổi nhỏ.',
    'Cô lập nhân vật: thế giới xung quanh có đó nhưng không chạm tới họ, hợp với cô đơn, chấn động, tự kỷ ám thị.',
    'Giấu và gợi: thứ nằm trong vùng nhoè được biết là có mặt nhưng không được nhìn rõ, tạo đe doạ hoặc bí ẩn.',
    'Dọn sạch khung hình: nền lộn xộn, bối cảnh nghèo hoặc không kiểm soát được biến thành một lớp màu dễ chịu.',
  ],
  whenToUse: [
    'Cận cảnh và cận vừa cho khoảnh khắc cảm xúc then chốt của nhân vật.',
    'Cảnh điểm nhìn chủ quan của người đang choáng, say, đau, chỉ còn thấy rõ một thứ.',
    'Quay ở bối cảnh thật không dọn được nền: đường phố, quán xá, nhà dân.',
    'Cảnh đêm thiếu sáng buộc phải mở khẩu lớn, tận dụng luôn vùng nhoè như một lựa chọn thẩm mỹ.',
    'Không nên dùng khi bối cảnh, quan hệ không gian giữa các nhân vật hoặc một hành động ở hậu cảnh là thông tin khán giả cần.',
  ],
  howTo: [
    'Mở khẩu: T1.3–T2.8 là vùng làm việc thường gặp. Ngoài trời nắng, gắn filter ND (ND 0.9 đến 1.8, tức giảm 3–6 stop) để giữ khẩu lớn mà không cháy sáng.',
    'Chọn tiêu cự dài hơn và lùi máy: 50–135mm trên full-frame, 35–85mm trên Super 35. Cùng cỡ cảnh và cùng khẩu, ống dài cho nền nhoè và to hơn.',
    'Kéo dãn khoảng cách: đặt diễn viên cách nền ít nhất 3–5 m. Nền càng xa mặt phẳng nét càng nhoè; diễn viên đứng sát tường thì mở khẩu mấy cũng không tách được.',
    'Thêm tiền cảnh nhoè: quay qua vai người, cành lá, khung cửa, ly cốc cách ống kính 20–50 cm để vùng nét bị kẹp giữa hai lớp mềm.',
    'Lấy nét vào mắt, là mắt gần máy nếu mặt quay nghiêng. Ở f/1.4, sai 3–4 cm là hỏng, nên cần focus puller với follow focus không dây và monitor riêng có peaking, phóng to.',
    'Blocking cho giữ được nét: hạn chế diễn viên đổ người tới lui, đánh dấu vị trí trên sàn, tập đường di chuyển. Cảnh nhiều chuyển động nên khép về T2.8–T4.',
    'Cảnh hai người: xếp cả hai trên cùng một mặt phẳng song song với cảm biến nếu muốn cùng nét, hoặc chủ động chọn một người và để người kia nhoè.',
    'Ít tiền: ống fix 50mm f/1.8 hoặc 85mm f/1.8 trên máy full-frame; với cảm biến nhỏ, dùng ống dài hơn, vào gần chủ thể hơn và đẩy nền ra xa.',
  ],
  pitfalls: [
    'Nét rơi vào tai, mũi hoặc trôi theo hơi thở diễn viên; kiểm tra bằng chế độ phóng to sau mỗi đúp thay vì tin vào màn hình nhỏ.',
    'Xoá phông mọi cảnh: phim mất hẳn cảm giác nơi chốn, cảnh nào cũng là một gương mặt trước mảng màu. Giữ nét nông cho lúc cần.',
    'Cảnh hai người mà chỉ một người nét không vì lý do kịch tính, do hai người đứng lệch mặt phẳng nét.',
    'Mở hết khẩu ở ống rẻ làm hình mềm, viền tím quanh vùng sáng, tối góc; khép lại nửa stop đến một stop thường sắc hơn hẳn.',
    'Quên ND ngoài trời rồi phải tăng tốc màn trập để bù, làm chuyển động giật cục.',
  ],
  specs: [
    { label: 'Khẩu độ', value: 'T1.3–T2.8' },
    { label: 'Tiêu cự (full-frame)', value: '50–135mm; trên Super 35 khoảng 35–85mm' },
    { label: 'Ví dụ vùng nét', value: '85mm, f/1.4, cách 2 m: dày khoảng 4–5 cm (full-frame)' },
    { label: 'Khoảng cách tới nền', value: 'Tối thiểu 3–5 m sau chủ thể' },
    { label: 'Phụ kiện', value: 'Filter ND, follow focus không dây, monitor có peaking' },
    { label: 'Nhân sự then chốt', value: 'Focus puller (phụ quay thứ nhất)' },
  ],
  variants: [
    {
      name: 'Nét nông chân dung',
      text: 'Cận cảnh bằng ống 75–135mm khẩu lớn, nền tan thành màu. Dạng phổ biến nhất, có từ các cận cảnh ngôi sao của Hollywood thập niên 1930.',
    },
    {
      name: 'Nét nông ống dài từ xa',
      text: 'Máy đứng xa với ống tele, nhân vật nét giữa tiền cảnh và hậu cảnh đều nhoè. Mang cảm giác quan sát, theo dõi, gắn với thập niên 1960–1970.',
    },
    {
      name: 'Nét nông ống rộng sát mặt',
      text: 'Ống 25–40mm khẩu rất lớn đặt cách diễn viên dưới 1 m: nhân vật nét, môi trường vẫn nhận ra hình dạng nhưng mềm đi. Cách Son of Saul giam khán giả vào một người.',
    },
    {
      name: 'Nét nông khổ lớn',
      text: 'Cảm biến large format và phim 65mm cho vùng nét mỏng ngay cả ở cỡ cảnh rộng, tạo cảm giác nổi khối đặc trưng của nhiều phim sau 2015.',
    },
    {
      name: 'Nét nông tính toán',
      text: 'Điện thoại dựng bản đồ chiều sâu rồi làm nhoè nền bằng phần mềm, cho phép chỉnh điểm nét sau khi quay. Dễ lộ ở viền tóc và vật trong suốt.',
    },
  ],
  examples: [
    {
      film: 'Red Desert',
      year: 1964,
      director: 'Michelangelo Antonioni',
      craft: 'Quay phim: Carlo Di Palma',
      scene:
        'Giuliana trong chiếc áo khoác xanh dắt con đi qua khu nhà máy ở Ravenna. Cô sắc nét ở tiền cảnh, còn ống khói, bồn chứa và những người thợ đình công phía sau nhoè thành các khối màu.',
      why: 'Antonioni dùng ống dài và vùng nét mỏng để cho thấy thế giới qua tâm trạng của Giuliana: cảnh vật công nghiệp có đó nhưng không thành hình, như thể cô không bám được vào thực tại.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Barry và Lady Lyndon ngồi bên bàn đánh bài dưới ánh nến. Các nhân vật gần như bất động, gương mặt vàng ấm nổi trên nền tối mềm.',
      why: 'Ống Zeiss 50mm f/0.7 cho phép quay chỉ bằng nến nhưng vùng nét mỏng đến mức diễn viên phải hạn chế cử động. Chính sự tĩnh tại bắt buộc ấy tạo nên vẻ tranh sơn dầu của cảnh.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle và Mark Lee Ping-bing',
      scene:
        'Chow và Su lướt qua nhau ở hành lang, cầu thang hẹp của khu nhà trọ. Máy nhìn qua khung cửa, rèm, vai người; tiền cảnh nhoè, chỉ một lớp mỏng quanh hai người được nét.',
      why: 'Vùng nét hẹp và các lớp che chắn phía trước khiến khán giả như đang nhìn lén một mối tình không được phép. Sự riêng tư của hai nhân vật được dựng bằng độ nhoè.',
    },
    {
      film: 'Son of Saul',
      year: 2015,
      director: 'László Nemes',
      craft: 'Quay phim: Mátyás Erdély',
      scene:
        'Máy bám sát Saul khi anh lùa người vào phòng hơi ngạt rồi dọn xác. Gương mặt anh nét, còn những cơ thể và ngọn lửa xung quanh chỉ là các mảng mờ ở rìa khung.',
      why: 'Nét nông ở đây là một lựa chọn đạo đức: phim từ chối trưng bày cái không thể trưng bày. Khán giả nghe thấy tất cả, hiểu tất cả, nhưng chỉ được nhìn rõ một con người.',
    },
    {
      film: 'Joker',
      year: 2019,
      director: 'Todd Phillips',
      craft: 'Quay phim: Lawrence Sher',
      scene:
        'Arthur Fleck ngồi trước gương hoá trang, ngồi trên xe buýt, đứng trong thang máy. Trong các cận cảnh, chỉ gương mặt gầy của anh nét, Gotham phía sau tan thành ánh đèn bẩn.',
      why: 'Máy quay khổ lớn cho vùng nét mỏng ngay cả khi khung không quá chặt. Arthur bị tách khỏi thành phố trong mọi khung hình, đúng với câu chuyện về một người không ai nhìn thấy.',
    },
  ],
  history:
    'Nét nông trở thành chuẩn của Hollywood từ cuối thập niên 1920. Phim panchromatic và đèn sợi đốt cho mức sáng thấp hơn đèn hồ quang, các nhà quay phim mở khẩu lớn, và thẩm mỹ hình ảnh mềm khi đó ưa một gương mặt ngôi sao nổi lên trên nền mờ. Cận cảnh quay bằng ống 75–100mm với hậu cảnh nhoè là hình ảnh quen thuộc của thập niên 1930. Đầu thập niên 1940, [[gregg-toland|Gregg Toland]] và trào lưu nét sâu thách thức chuẩn này, và trong khoảng hai mươi năm hai lối quay cùng tồn tại.\n\nThập niên 1960 đưa nét nông trở lại bằng một con đường khác: ống zoom và ống tele quay từ xa. Antonioni, Lelouch và các đạo diễn [[new-hollywood|New Hollywood]] dùng vùng nét mỏng của ống dài như dấu hiệu của sự xa cách hoặc của cái nhìn tài liệu. Thập niên 1970, ống fix siêu sáng cỡ T1.4 và phim nhạy hơn cho phép quay đêm bằng ánh sáng có sẵn; Kubrick đi tới cực điểm với ống f/0.7 trong Barry Lyndon (1975).\n\nVideo kỹ thuật số đời đầu dùng cảm biến nhỏ nên mọi thứ đều nét, và "nét nông" trở thành thứ phân biệt phim với video. Năm 2008, máy ảnh Canon 5D Mark II quay được video trên cảm biến full-frame với giá của một máy ảnh, mở ra thời kỳ xoá phông đại trà. Giữa thập niên 2010, máy quay large format đẩy xu hướng lên phim lớn, còn điện thoại giả lập nó bằng phần mềm. Phản ứng ngược cũng xuất hiện: nhiều nhà quay phim chủ động khép khẩu để giành lại bối cảnh.',
  milestones: [
    { year: 'cuối thập niên 1920', text: 'Phim panchromatic, đèn sợi đốt và thẩm mỹ hình ảnh mềm đưa lối quay khẩu lớn, nền mờ thành chuẩn Hollywood.' },
    { year: '1964', text: 'Red Desert: Antonioni dùng ống dài và nét nông để biến cảnh quan công nghiệp thành trạng thái tâm lý.' },
    { year: '1975', text: 'Barry Lyndon quay cảnh ánh nến bằng ống Zeiss f/0.7 vốn làm cho NASA, vùng nét mỏng chưa từng có.' },
    { year: '2008', text: 'Canon 5D Mark II đưa video full-frame nét nông tới người làm phim kinh phí thấp.' },
    { year: 'giữa thập niên 2010', text: 'Máy quay kỹ thuật số large format xuất hiện, đẩy nét nông lên cả các cảnh rộng của phim lớn.' },
    { year: '2016', text: 'Điện thoại có chế độ chân dung làm nhoè nền bằng phần mềm, nét nông thành thứ ai cũng có trong túi.' },
  ],
  artistry:
    'Nét nông là công cụ của sự chú ý. Nó làm với không gian điều mà cận cảnh làm với cơ thể: cắt bỏ mọi thứ trừ thứ đang quan trọng. Trong tay Antonioni hay [[wong-kar-wai|Vương Gia Vệ]], vùng nhoè không phải phần bị bỏ đi mà là một nửa của hình ảnh, mang cảm xúc ngang với phần nét. Son of Saul đẩy điều đó thành nguyên tắc cho cả phim và cho thấy việc không cho nhìn rõ có thể mạnh hơn mọi hình ảnh trực diện.\n\nNhưng từ khi nét nông trở nên rẻ, nó cũng thành lối tắt. "Trông điện ảnh" bị đồng nhất với nền mờ, và rất nhiều phim quay gần như mọi cảnh ở khẩu lớn nhất, bị giới phê bình chê là phẳng, vô địa điểm, diễn viên như đứng trước phông xanh. Lập luận của André Bazin về nét sâu vẫn là lời phản biện tốt nhất: khi máy quay luôn chọn thay khán giả, người xem không còn gì để khám phá. Nét nông có giá trị khi nó là một quyết định cho từng cảnh, không phải cài đặt mặc định của máy.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 5, cost: 2 },
  moods: ['intimacy', 'isolation', 'subjectivity', 'romance', 'melancholy'],
  related: [
    { id: 'deep-focus', note: 'Đối lập trực tiếp: mọi lớp cùng nét, khán giả tự chọn chỗ nhìn.' },
    { id: 'rack-focus', note: 'Chỉ có nghĩa khi vùng nét mỏng: chuyển nét giữa hai lớp là cách kể chuyện bằng chính độ nông này.' },
    { id: 'bokeh', note: 'Tên gọi cho chất lượng thẩm mỹ của vùng nhoè mà nét nông tạo ra.' },
    { id: 'soft-focus', note: 'Dễ nhầm: nét mềm làm dịu cả khung, còn nét nông giữ một mặt phẳng sắc hoàn toàn.' },
    { id: 'telephoto-lens', note: 'Tiêu cự dài là một trong bốn yếu tố làm mỏng vùng nét, bên cạnh khẩu độ, khoảng cách và cỡ cảm biến.' },
    { id: 'close-up', note: 'Cận cảnh nền mờ là cách dùng nét nông phổ biến nhất.' },
    { id: 'split-diopter', note: 'Mẹo để hai lớp cùng nét khi điều kiện quay buộc phải dùng vùng nét mỏng.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Giải thích các yếu tố quyết định độ sâu trường ảnh.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Lập luận kinh điển bênh vực nét sâu, hữu ích để hiểu giới hạn của nét nông.' },
    { title: 'Shallow focus', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shallow_focus' },
    { title: 'Depth of field', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Depth_of_field' },
  ],
} satisfies Technique;
