import type { Technique } from '../../types';

export default {
  id: 'cutting-on-action',
  category: 'editing',
  name: 'Cutting on Action',
  nameVi: 'Cắt theo hành động',
  aliases: ['Match on action', 'Cut on action', 'Cắt khớp động tác', 'Cắt trên chuyển động'],
  tagline: 'Bàn tay xoay nắm cửa trong cú toàn, cánh cửa bật mở trong cú cận: chuyển động bắc cầu qua mối nối để mắt không kịp thấy cú cắt.',
  definition:
    'Cắt theo hành động là cách đặt điểm cắt vào giữa một chuyển động: động tác bắt đầu ở cú máy thứ nhất và hoàn tất ở cú máy thứ hai, quay từ một góc hay cỡ cảnh khác. Nhân vật đứng dậy trong cú trung, đã thẳng người trong cú toàn; quả bóng rời chân trong cú cận, bay vào lưới trong cú rộng. Vì mắt khán giả đang bám theo chuyển động, họ hầu như không nhận ra khung hình vừa thay đổi.\n\nĐây là một trụ cột của [[continuity-editing|dựng liên tục]] và là cách hiệu quả nhất để giấu mối nối. Khác [[match-cut]], vốn khớp động tác hay hình dạng giữa hai cảnh khác nhau để tạo liên tưởng, cắt theo hành động nối hai góc nhìn của cùng một hành động trong cùng thời gian và không gian. Thuật ngữ match on action thường được dùng như từ đồng nghĩa, nhấn mạnh rằng vị trí và tốc độ động tác phải khớp ở hai bên mối nối.',
  purpose: [
    'Giấu mối nối: chuyển động thu hút sự chú ý nên cú cắt diễn ra lúc mắt đang bận, và khán giả cảm nhận một hành động liền mạch.',
    'Giữ đà và năng lượng: hành động không bị ngắt, cảnh liên tục tiến về phía trước, đặc biệt quan trọng trong cảnh hành động.',
    'Đổi góc nhìn mà không đổi trải nghiệm: người dựng chuyển từ toàn sang cận đúng lúc động tác đạt điểm quan trọng nhất.',
    'Nhấn mạnh tác động: cắt đúng khoảnh khắc va chạm sang một góc khác khiến cú đấm, cú ngã, cú đóng sập cửa mạnh hơn.',
    'Định hướng không gian: hướng chuyển động liên tục qua hai cú máy giúp khán giả hiểu nhân vật đi từ đâu tới đâu.',
  ],
  whenToUse: [
    'Mỗi khi nhân vật đứng dậy, ngồi xuống, quay người, mở cửa, bước vào hay rời khung và bạn cần đổi cỡ cảnh.',
    'Cảnh hành động, đánh nhau, thể thao, rượt đuổi, nơi mỗi cú cắt cần giữ quán tính.',
    'Chuyển từ master toàn cảnh vào cận cảnh mà không muốn khán giả cảm thấy người dựng đang can thiệp.',
    'Khi cần nối hai take khác nhau: chuyển động che đi những sai lệch nhỏ về vị trí hay đạo cụ.',
    'Không nên dùng khi muốn khán giả cảm nhận sự đứt gãy, như cảnh mất phương hướng hay giấc mơ: lúc đó jump cut hoặc smash cut hợp hơn.',
  ],
  howTo: [
    'Trên trường quay, diễn lại trọn động tác ở mọi góc máy chứ không chỉ phần định dùng. Diễn viên lặp động tác với cùng tay, cùng tốc độ, cùng thời điểm trong câu thoại; script supervisor ghi lại chi tiết.',
    'Cho mỗi góc máy chồng ít nhất vài giây hành động lên góc kia (overlapping action) để người dựng có thể chọn điểm cắt ở bất kỳ đâu trong động tác.',
    'Đổi góc hoặc cỡ cảnh đủ mạnh: chênh ít nhất 30 độ hoặc một bậc cỡ cảnh, nếu không cú cắt sẽ thành jump cut.',
    'Ở bàn dựng, đặt điểm cắt trong khoảng từ một phần ba đến giữa động tác, khi chuyển động đã rõ hướng. Cắt lúc động tác vừa nhú hoặc đã dừng hẳn dễ lộ mối nối.',
    'Tinh chỉnh từng frame: nhiều người dựng để động tác lặp lại 1–3 frame ở cú sau vì mắt cần một khoảnh khắc để định vị lại. Lặp nhiều quá sẽ thấy giật lùi, thiếu frame sẽ thấy hụt.',
    'Giữ hướng chuyển động theo quy tắc 180 độ: nhân vật đi từ trái sang phải ở cú trước thì cú sau vẫn phải đi theo hướng đó.',
    'Dùng âm thanh để khoá mối nối: tiếng bước chân, tiếng cửa, tiếng va chạm đặt đúng điểm cắt khiến hai cú máy được cảm nhận là một.',
  ],
  pitfalls: [
    'Lệch tư thế hoặc tay giữa các take: nhân vật cầm cốc tay phải ở cú toàn, tay trái ở cú cận. Tránh bằng script supervisor và ảnh chụp tham chiếu.',
    'Cắt khi động tác đã kết thúc: không còn chuyển động để giấu mối nối, khán giả thấy rõ khung hình vừa đổi.',
    'Động tác lặp hoặc hụt ngoài ý muốn: cánh tay nâng lên hai lần, hoặc nhảy cóc qua khúc giữa của chuyển động. Kiểm tra ở tốc độ thật, không tua.',
    'Cắt quá dày trong cảnh hành động mà không khớp hướng và vị trí: khán giả mất định hướng, chỉ còn thấy một mớ chuyển động không rõ ai đánh ai.',
  ],
  specs: [
    { label: 'Điểm cắt', value: 'Khoảng từ 1/3 đến giữa động tác' },
    { label: 'Lặp động tác', value: '0–3 frame ở cú sau, tuỳ tốc độ chuyển động' },
    { label: 'Chênh góc tối thiểu', value: '30 độ hoặc một bậc cỡ cảnh' },
    { label: 'Overlap khi quay', value: 'Diễn trọn động tác ở mọi góc máy' },
  ],
  variants: [
    {
      name: 'Cắt liền mạch',
      text: 'Dạng chuẩn của dựng liên tục: động tác nối khít, thời gian không thừa không thiếu, khán giả không nhận ra mối nối.',
    },
    {
      name: 'Hành động mở rộng',
      text: 'Cố ý lặp lại một phần động tác qua nhiều cú máy để kéo dài khoảnh khắc, như cảnh người thuỷ thủ đập vỡ chiếc đĩa trong Battleship Potemkin.',
    },
    {
      name: 'Lặp cú va chạm',
      text: 'Một cú đánh hay cú ngã được cho thấy hai ba lần từ các góc khác nhau, cách làm quen thuộc của phim hành động Hồng Kông, nổi bật trong phim của Thành Long.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Dựng phim: Sergei Eisenstein',
      scene:
        'Một thuỷ thủ đang rửa bát đọc dòng chữ khắc trên chiếc đĩa, lời cầu xin bánh ăn hằng ngày, rồi giận dữ đập vỡ nó. Eisenstein chia cú vung tay thành nhiều cú máy ngắn từ các góc khác nhau, lặp lại một phần chuyển động.',
      why: 'Cắt trên động tác nhưng cố ý không liền mạch: động tác bị kéo dài và nhân lên, biến một cơn giận nhỏ thành tia lửa của cả cuộc nổi dậy. Đây là ví dụ kinh điển cho việc dựng có thể kéo giãn thời gian thực.',
    },
    {
      film: 'Raging Bull',
      year: 1980,
      director: 'Martin Scorsese',
      craft: 'Dựng phim: Thelma Schoonmaker',
      scene:
        'Các trận đấu của Jake LaMotta được quay từ bên trong võ đài và dựng từ rất nhiều cú máy ngắn: găng lao tới, đầu bật ngược, máu văng, đèn flash nổ. Điểm cắt thường rơi giữa cú đấm.',
      why: 'Cắt giữa động tác giữ quán tính của từng cú đấm qua mối nối, khiến khán giả cảm được lực va chạm như người đứng trong võ đài. Schoonmaker ưu tiên cảm giác của đòn đánh hơn sự chính xác của không gian, và thắng Oscar dựng phim với bộ phim này.',
    },
    {
      film: 'The Bourne Ultimatum',
      year: 2007,
      director: 'Paul Greengrass',
      craft: 'Dựng phim: Christopher Rouse',
      scene:
        'Ở Tangier, Bourne và sát thủ Desh đánh nhau tay đôi trong một căn hộ chật, dùng cả cuốn sách và chiếc khăn tắm làm vũ khí. Cảnh quay máy cầm tay và được dựng thành chuỗi cú máy rất ngắn, mỗi cú cắt bám vào một động tác ra đòn hay đỡ đòn.',
      why: 'Dù cú máy rất ngắn, việc cắt trên động tác giữ cho khán giả cảm được dòng chảy của trận đánh. Christopher Rouse thắng Oscar dựng phim với bộ phim này, và lối dựng ấy ảnh hưởng mạnh tới phim hành động thập niên 2000.',
    },
    {
      film: 'The Raid',
      year: 2011,
      director: 'Gareth Evans',
      scene:
        'Một đội cảnh sát đặc nhiệm Indonesia bị kẹt trong toà chung cư của một trùm ma tuý, phải đánh qua từng tầng. Các trận đấu võ pencak silat được quay ở cỡ đủ rộng để thấy cả cơ thể, và cú cắt thường rơi đúng lúc một đòn đánh hay cú ngã đang diễn ra.',
      why: 'Khác lối dựng dồn dập kiểu Bourne, phim giữ cú máy lâu hơn và chỉ cắt khi động tác cần một góc mới để mạnh hơn. Hành động vì thế vừa dễ đọc vừa có lực, cho thấy cắt theo hành động không đồng nghĩa với cắt dày.',
    },
  ],
  history:
    'Cắt theo hành động xuất hiện cùng nhu cầu nối nhiều cú máy trong một cảnh. Quanh năm 1900, các nhà làm phim Anh như George Albert Smith và James Williamson đã thử cắt vào giữa một hành động để đổi cỡ cảnh. Trong thập niên 1910, khi Hollywood chuẩn hoá lối dựng liên tục, việc nối động tác qua mối nối trở thành quy tắc nghề: cắt khi nhân vật đang đứng dậy, đang mở cửa, đang quay người, để mắt khán giả theo chuyển động chứ không thấy cú cắt.\n\nCác nhà làm phim [[soviet-montage|Xô viết]] thập niên 1920 dùng cùng nguyên lý theo hướng ngược lại: [[sergei-eisenstein|Eisenstein]] cố ý lặp động tác qua nhiều cú máy để kéo dài và nhấn mạnh, như chiếc đĩa bị đập vỡ trong Battleship Potemkin (1925). Ở Nhật, [[akira-kurosawa|Kurosawa]] nổi tiếng với cách cắt trên chuyển động và từ Seven Samurai (1954) đã quay nhiều máy cùng lúc, nhờ vậy các góc máy khớp động tác tuyệt đối.\n\nEdward Dmytryk, đạo diễn từng làm dựng phim, đúc kết trong cuốn On Film Editing (1984) lời khuyên nên cắt trong chuyển động bất cứ khi nào có thể. Phim hành động Hồng Kông thập niên 1980 phát triển lối cắt và lặp cú va chạm, ảnh hưởng tới Hollywood từ thập niên 1990. Thập niên 2000 chứng kiến lối dựng hành động cực nhanh của The Bourne Ultimatum, rồi phản ứng ngược trong những phim như The Raid (2011) hay John Wick (2014), giữ cú máy lâu hơn và chỉ cắt khi động tác thật sự cần.',
  milestones: [
    { year: 'khoảng 1900', text: 'Các nhà làm phim Anh như George Albert Smith thử cắt vào giữa một hành động để đổi cỡ cảnh.' },
    { year: '1910s', text: 'Hollywood chuẩn hoá việc cắt trong chuyển động như một quy tắc của dựng liên tục.' },
    { year: '1925', text: 'Battleship Potemkin lặp lại động tác đập đĩa qua nhiều cú máy, biến cắt theo hành động thành công cụ kéo giãn thời gian.' },
    { year: '1954', text: 'Seven Samurai của Kurosawa quay nhiều máy cùng lúc, cho các góc cắt khớp động tác tuyệt đối.' },
    { year: '1984', text: 'Edward Dmytryk xuất bản On Film Editing, khuyên cắt trong chuyển động bất cứ khi nào có thể.' },
    { year: '2007', text: 'The Bourne Ultimatum thắng Oscar dựng phim với lối cắt hành động dồn dập trên từng động tác.' },
  ],
  artistry:
    'Cắt theo hành động là đỉnh cao của nghệ thuật dựng vô hình: thành công được đo bằng việc không ai nhận ra nó. Nó khai thác một đặc điểm của thị giác: khi mắt đang bám theo chuyển động, não ít để ý tới sự thay đổi của khung cảnh xung quanh. Nhờ vậy điện ảnh cổ điển chia được một hành động thành nhiều cú máy mà khán giả vẫn cảm thấy mình đang xem một dòng thời gian liền mạch.\n\nCuộc tranh luận hiện nay xoay quanh cảnh hành động. Lối dựng cực nhanh từ thập niên 2000, cắt trên mọi động tác, bị nhiều nhà phê bình gọi là hỗn loạn: khán giả cảm được năng lượng nhưng không còn hiểu ai đang làm gì. Phim của Thành Long hay The Raid chứng minh điều ngược lại: cắt ít hơn, đúng động tác hơn, để diễn viên thực sự thực hiện hành động trong khung, thì cảm giác mạnh hơn. Cắt theo hành động hay nhất khi người dựng tôn trọng chuyển động thay vì dùng cú cắt để tạo ra nó.',
  ratings: { difficulty: 3, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['energy', 'realism', 'elegance', 'tension'],
  related: [
    { id: 'continuity-editing', note: 'Cắt theo hành động là một trong những trụ cột của hệ thống dựng liên tục.' },
    { id: 'match-cut', note: 'Dễ nhầm: match cut khớp động tác qua hai cảnh khác nhau để tạo liên tưởng, cắt theo hành động nối hai góc của cùng một hành động.' },
    { id: 'invisible-cut', note: 'Cùng mục tiêu giấu mối nối, nhưng cắt ẩn thường dựa vào vật che hay chuyển động máy thay vì động tác của nhân vật.' },
    { id: '30-degree-rule', note: 'Hai góc nối nhau phải đủ khác biệt, nếu không cắt theo hành động sẽ thành jump cut.' },
    { id: '180-degree-rule', note: 'Giữ hướng chuyển động nhất quán qua mối nối để không gian không bị lật.' },
    { id: 'jump-cut', note: 'Ngược lại: jump cut phô ra sự đứt quãng mà cắt theo hành động cố giấu.' },
  ],
  references: [
    { title: 'On Film Editing', author: 'Edward Dmytryk', year: 1984, kind: 'book', note: 'Các nguyên tắc chọn điểm cắt, trong đó có lời khuyên cắt trong chuyển động.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Jackie Chan - How to Do Action Comedy', author: 'Every Frame a Painting', kind: 'video', note: 'Phân tích cách Thành Long lặp cú va chạm và cắt trên động tác.' },
    { title: 'Cutting on action', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cutting_on_action' },
  ],
} satisfies Technique;
