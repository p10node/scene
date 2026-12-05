import type { Technique } from '../../types';

export default {
  id: 'extreme-close-up',
  category: 'shot-size',
  name: 'Extreme Close-Up',
  nameVi: 'Đặc tả',
  abbr: 'ECU',
  aliases: ['XCU', 'Cực cận', 'Detail shot', 'Très gros plan'],
  tagline: 'Một con mắt, đôi môi, ngón tay trên cò súng: một chi tiết phóng to tới mức chiếm trọn màn ảnh.',
  definition:
    'Extreme close-up là cỡ cảnh chặt nhất: khung hình chỉ chứa một phần của gương mặt hoặc một chi tiết rất nhỏ của đồ vật, như con mắt, đôi môi, con ngươi giãn ra, ngón tay đặt trên cò súng, kim đồng hồ. Chi tiết ấy được phóng to gấp nhiều lần kích thước thật, đến mức bề mặt và kết cấu, như lông mi, vân da, giọt mồ hôi, trở thành một phần nội dung.\n\nĐặc tả chặt hơn [[choker-shot]], vốn còn mắt, mũi và miệng cùng lúc. Nó khác [[insert-shot]] ở chức năng hơn là ở cỡ: insert là cú chèn đưa thông tin trong mạch cảnh, còn đặc tả có thể đứng một mình như một hình ảnh. Khi chi tiết nhỏ hơn mức ống kính thông thường lấy nét được, đặc tả chuyển sang địa hạt của [[macro-shot|quay macro]].',
  purpose: [
    'Phóng đại một chi tiết then chốt: thứ khán giả có thể bỏ qua ở cỡ rộng trở thành điều không thể không thấy.',
    'Tách khỏi thực tại: cắt chi tiết khỏi toàn thể khiến nó trở nên lạ, gần như trừu tượng, đôi khi đáng sợ.',
    'Kéo giãn thời gian và căng thẳng: chuỗi đặc tả mắt, tay, súng làm một khoảnh khắc ngắn kéo dài ra.',
    'Chạm vào cảm giác cơ thể: đặc tả mồ hôi, hơi thở, con ngươi khiến khán giả cảm nhận bằng da thịt chứ không chỉ quan sát.',
    'Gợi bí ẩn: chỉ cho thấy một mảnh, giấu phần còn lại, buộc khán giả tự ráp nên toàn cảnh.',
  ],
  whenToUse: [
    'Đỉnh điểm một cuộc đối đầu, khi ánh mắt quyết định ai sẽ ra tay trước.',
    'Chi tiết then chốt của cốt truyện: mã số, vết máu, chiếc nhẫn, viên thuốc.',
    'Cảnh chủ quan về say thuốc, ám ảnh, thói quen lặp lại.',
    'Mở đầu phim hoặc cảnh bằng một hình ảnh bí ẩn trước khi lùi ra cho thấy toàn cảnh.',
    'Không nên dùng cho thông tin khán giả đã thấy rõ ở cỡ rộng: đặc tả vô cớ làm phim trở nên phô trương.',
  ],
  howTo: [
    'Tính kích thước thật của chi tiết: một con mắt người rộng khoảng 3 cm; muốn nó chiếm phần lớn khung Super 35, cần tỉ lệ phóng đại khoảng 1:3 đến 1:2.',
    'Dùng ống macro 50–100mm, hoặc ống thường gắn ống nối (extension tube) hay kính cận (diopter) để lấy nét gần. Ống macro 100mm cho khoảng cách làm việc xa hơn, đỡ che sáng và đỡ làm diễn viên khó chịu.',
    'Khép khẩu T5.6–T11: ở tỉ lệ phóng đại cao, độ sâu trường ảnh chỉ còn vài milimét. Bù lại bằng nhiều ánh sáng hơn.',
    'Chiếu sáng bằng nguồn nhỏ, mềm, đặt sát nhưng không chắn ống kính; với mắt, tạo một catchlight rõ để con mắt không chết.',
    'Gắn máy trên chân máy chắc hoặc ray trượt macro; rung vài milimét ở cỡ này đã thành lắc lớn trên màn ảnh. Diễn viên tựa đầu vào giá đỡ ngoài khung nếu cần.',
    'Thường quay riêng sau khi xong các cỡ khác; nhiều đoàn giao việc này cho đội hai hoặc tổ quay insert.',
    'Ít tiền: kính cận +2 đến +4 vặn trước ống 50mm, đèn LED nhỏ có tản sáng, máy trên chân máy và bấm từ xa.',
  ],
  pitfalls: [
    'Mất nét vì độ sâu trường ảnh quá mỏng. Khép khẩu, đo nét bằng thước và giữ chủ thể cố định.',
    'Đặc tả không có ngữ cảnh: khán giả không biết chi tiết thuộc về ai, ở đâu. Đặt nó cạnh một cỡ rộng hơn ngay trước hoặc sau.',
    'Lệch khớp nối: vị trí ngón tay, độ đầy cốc nước trong đặc tả khác với cỡ rộng. Ghi chép khớp nối kỹ khi quay riêng.',
    'Lạm dụng như hiệu ứng phong cách: chuỗi đặc tả dày đặc biến cảnh phim thành quảng cáo.',
  ],
  specs: [
    { label: 'Điểm cắt', value: 'Một phần gương mặt hoặc chi tiết đồ vật' },
    { label: 'Ống kính', value: 'Macro 50–100mm hoặc ống thường + diopter' },
    { label: 'Khoảng cách', value: '15–50 cm tới chủ thể' },
    { label: 'Khẩu độ', value: 'T5.6–T11' },
    { label: 'Thiết bị', value: 'Ray trượt macro, chân máy chắc, đèn nhỏ' },
  ],
  variants: [
    {
      name: 'Đặc tả mắt',
      text: 'Một hoặc hai con mắt trải ngang khung. Kiểu kinh điển của phim viễn Tây Ý và phim kinh dị.',
    },
    {
      name: 'Đặc tả miệng',
      text: 'Đôi môi đang nói, la hét hoặc ăn. Dùng để nhấn lời nói, cơn hoảng loạn hoặc sự nhục cảm.',
    },
    {
      name: 'Đặc tả đồ vật',
      text: 'Kim đồng hồ, chốt súng, viên thuốc. Gần với insert nhưng nhấn kết cấu bề mặt hơn là thông tin.',
    },
    {
      name: 'Chuỗi đặc tả nhanh',
      text: 'Hàng loạt đặc tả dài vài khung hình nối tiếp, như hip-hop montage của Darren Aronofsky, để nén một hành vi lặp lại.',
    },
  ],
  examples: [
    {
      film: 'Un Chien Andalou',
      year: 1929,
      director: 'Luis Buñuel',
      scene:
        'Ngay đầu phim, một người đàn ông mài dao cạo rồi rạch ngang con mắt của một phụ nữ. Cú rạch được cho thấy trong đặc tả; con mắt thật bị rạch thường được cho là mắt của một con bê chết.',
      why: 'Đặc tả không cho khán giả lùi ra hay nhìn đi chỗ khác. Hình ảnh gây sốc đến mức vẫn được nhắc như tuyên ngôn của điện ảnh siêu thực: tấn công thẳng vào chính con mắt đang xem phim.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: John L. Russell',
      scene:
        'Sau cảnh tắm, nước và máu chảy vào lỗ thoát nước. Hình ảnh hoà vào đặc tả con mắt mở trừng của Marion, rồi máy xoay tròn lùi ra khỏi gương mặt cô nằm trên sàn.',
      why: 'Phép nối lỗ thoát nước với con mắt biến cái chết thành một hình học lạnh lùng. Đặc tả giữ khán giả sát nhân vật chính đúng lúc phim tước cô khỏi câu chuyện, khi chưa tới nửa thời lượng.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      director: 'Sergio Leone',
      craft: 'Quay phim: Tonino Delli Colli',
      scene:
        'Trận đấu súng cuối giữa Harmonica và Frank. Leone cắt giữa toàn cảnh hai người đứng đối mặt và những đặc tả đôi mắt trải ngang màn ảnh rộng, trước khi hồi tưởng hé lộ nguồn gốc mối thù.',
      why: 'Màn ảnh rộng biến một con mắt thành cả một phong cảnh. Sự tương phản giữa cỡ rộng nhất và đặc tả hẹp nhất là cấu trúc nhịp dựng Leone dùng để kéo một giây ra thành vài phút.',
    },
    {
      film: 'Blade Runner',
      year: 1982,
      director: 'Ridley Scott',
      craft: 'Quay phim: Jordan Cronenweth',
      scene:
        'Cảnh mở phim: sau những toàn cảnh Los Angeles năm 2019 với các cột lửa phun lên trời, phim cắt vào đặc tả một con mắt phản chiếu chính khung cảnh đó.',
      why: 'Con mắt mở ra chủ đề của cả phim: nhìn và được nhìn, và câu hỏi liệu ánh mắt có chứng minh được nhân tính, điều mà bài kiểm tra Voight-Kampff đo bằng đặc tả con ngươi.',
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Matthew Libatique',
      scene:
        'Mỗi lần nhân vật dùng ma tuý, phim lặp lại một chuỗi đặc tả rất nhanh: tờ tiền cuộn lại, ống tiêm, con ngươi giãn ra, kèm âm thanh phóng đại.',
      why: 'Nhịp cắt vài khung hình biến việc dùng thuốc thành một nghi thức máy móc. Lặp lại gần như y hệt suốt phim, chuỗi đặc tả cho khán giả cảm nhận vòng lặp của cơn nghiện.',
    },
  ],
  history:
    'Đặc tả có mặt từ thuở đầu của điện ảnh như một trò phóng to kỳ lạ. Các nhà làm phim nhóm Brighton ở Anh như George Albert Smith đã dùng khung tròn mô phỏng kính lúp để phóng to chiếc đồng hồ hay con mắt của một bà cụ trong Grandma\'s Reading Glass (1900). Những hình ảnh này được giới thiệu như góc nhìn qua một dụng cụ quang học, chưa phải một nấc trong ngôn ngữ dựng phim.\n\nThập niên 1920, các nhà làm phim tiên phong biến đặc tả thành công cụ biểu đạt. Trường phái [[soviet-montage|dựng phim Xô viết]] dùng những hình ảnh rất chặt của đồ vật và gương mặt như những đơn vị ghép thành câu; trong Battleship Potemkin (1925), [[sergei-eisenstein|Eisenstein]] chèn chúng vào nhịp dựng cảnh bậc thang Odessa. Các nghệ sĩ siêu thực đẩy đặc tả tới cú sốc trong Un Chien Andalou (1929).\n\nHollywood cổ điển dùng đặc tả dè dặt hơn, chủ yếu cho đồ vật và những khoảnh khắc kinh dị; con mắt của Marion trong Psycho (1960) là một ngoại lệ nổi tiếng. Phim viễn Tây Ý của [[sergio-leone|Sergio Leone]] những năm 1960 đưa đặc tả mắt lên màn ảnh rộng và biến nó thành biểu tượng. Từ thập niên 1990, ống macro tốt hơn, máy quay nhỏ và nhịp dựng nhanh của video ca nhạc, quảng cáo làm đặc tả phổ biến hơn bao giờ hết; Darren Aronofsky gọi chuỗi đặc tả cực nhanh của mình là hip-hop montage.',
  milestones: [
    { year: '1900', text: 'Grandma\'s Reading Glass phóng to chiếc đồng hồ và con mắt qua khung kính lúp.' },
    { year: '1925', text: 'Battleship Potemkin chèn những hình ảnh rất chặt vào nhịp dựng của cảnh bậc thang Odessa.' },
    { year: '1929', text: 'Un Chien Andalou mở đầu bằng đặc tả con mắt bị rạch, cú sốc kinh điển của điện ảnh siêu thực.' },
    { year: '1960', text: 'Psycho nối lỗ thoát nước với đặc tả con mắt Marion.' },
    { year: '1960s', text: 'Sergio Leone biến đặc tả đôi mắt trên màn ảnh rộng thành chữ ký của phim viễn Tây Ý.' },
    { year: '2000', text: 'Requiem for a Dream lặp lại chuỗi đặc tả vài khung hình cho mỗi lần nhân vật dùng thuốc.' },
  ],
  artistry:
    'Đặc tả là nơi điện ảnh gần với hội hoạ trừu tượng nhất. Tách khỏi toàn thể, một con mắt hay một mảng da không còn là chi tiết của ai đó mà thành hình khối, kết cấu, ánh sáng. Các nhà làm phim siêu thực và Xô viết hiểu điều đó từ rất sớm, và Leone chứng minh rằng một chuỗi đặc tả mắt trên màn ảnh rộng có thể gây căng thẳng hơn cả tiếng súng.\n\nNhưng đặc tả cũng là cỡ cảnh dễ thành mánh nhất. Quảng cáo và video ca nhạc dùng nó để làm sản phẩm hấp dẫn, rồi phim truyện mượn lại thói quen đó, cắt vào đặc tả ly cà phê hay đôi giày chỉ để tạo nhịp. Đặc tả có giá trị khi chi tiết thật sự mang nghĩa và khi bộ phim cho khán giả đủ ngữ cảnh để hiểu mình đang nhìn gì. Hitchcock, Leone hay Aronofsky đều dùng nó như điểm cực của một thang cỡ cảnh, không như đơn vị mặc định.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 3, cost: 2 },
  moods: ['tension', 'mystery', 'subjectivity', 'dread'],
  related: [
    { id: 'choker-shot', note: 'Rộng hơn một nấc: còn trọn vùng mắt, mũi, miệng.' },
    { id: 'close-up', note: 'Cận cảnh giữ cả gương mặt; đặc tả chỉ giữ một phần.' },
    { id: 'insert-shot', note: 'Insert đưa thông tin trong mạch cảnh, đặc tả nhấn hình ảnh và kết cấu, dù nhiều insert ở cỡ đặc tả.' },
    { id: 'macro-shot', note: 'Khi chi tiết quá nhỏ, đặc tả cần ống macro và kỹ thuật lấy nét gần.' },
    { id: 'montage', note: 'Chuỗi đặc tả nhanh là chất liệu quen thuộc của các đoạn montage nén thời gian.' },
    { id: 'extreme-wide-shot', note: 'Đối cực trên thang cỡ cảnh; Leone thường cắt thẳng từ cỡ này sang đặc tả.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Phân tích đặc tả và cách dùng trong bố cục.' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock bàn về cách dựng cảnh tắm trong Psycho.' },
    { title: 'Close-up', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Close-up' },
  ],
} satisfies Technique;
