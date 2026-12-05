import type { Technique } from '../../types';

export default {
  id: 'reverse-motion',
  category: 'time',
  name: 'Reverse Motion',
  nameVi: 'Chuyển động ngược',
  aliases: ['Reverse action', 'Backwards motion', 'Rewind effect', 'Chiếu ngược', 'Quay ngược'],
  tagline: 'Khung cuối chiếu trước, khung đầu chiếu sau: bức tường đổ dựng lại, viên đạn bay về nòng, người chết đứng dậy.',
  definition:
    'Reverse motion (chuyển động ngược) là cho một cú máy chạy lùi: khung hình cuối phát trước, khung đầu phát sau. Bức tường đổ sập dựng lại, nước chảy ngược vào ly, người nhảy từ dưới đất lên mái nhà. Thời phim nhựa, hiệu ứng được làm bằng cách cho máy chạy ngược, quay với máy úp ngược hoặc in đảo thứ tự khung; nay chỉ cần một lệnh trong phần mềm dựng.\n\nCó hai cách dùng gần như đối lập. Dùng lộ liễu, reverse motion tạo ra những hình ảnh phi vật lý cho ma thuật, giấc mơ hay thời gian chạy lùi. Dùng kín đáo, nó là mánh an toàn: quay chiếc xe lùi ra xa diễn viên rồi chiếu ngược để nó lao tới và dừng sát người. Reverse motion khác lối kể chuyện ngược thời gian, khi các cảnh được sắp từ cuối về đầu, ở chỗ chính chuyển động trong khung chạy lùi.',
  purpose: [
    'Phá vỡ quy luật vật lý: khói, nước, mảnh vỡ chuyển động ngược khiến khán giả lập tức cảm thấy thế giới này không bình thường.',
    'Gợi ma thuật và giấc mơ: vật thể tự bay về tay, người đứng dậy theo cách không tự nhiên, hợp với thế giới siêu thực.',
    'Diễn tả ký ức và hối tiếc: thời gian chạy lùi như mong muốn hoàn tác điều đã xảy ra.',
    'Gây cười: hành động thường ngày đảo ngược, như ăn uống, mặc đồ, nhảy xuống nước, trở nên vô lý và hài hước.',
    'Đảm bảo an toàn và chính xác: hành động nguy hiểm được quay theo chiều rời xa rồi đảo lại để vật dừng đúng điểm.',
  ],
  whenToUse: [
    'Cảnh mơ, cảnh siêu nhiên, thế giới bên kia, nơi luật lệ thông thường không còn.',
    'Đoạn mở đầu hoặc chuyển cảnh muốn tua ngược một sự kiện về điểm khởi đầu.',
    'Pha nguy hiểm cần vật thể dừng chính xác sát diễn viên hoặc máy quay.',
    'Gag hài, video ca nhạc, cảnh cần một hình ảnh lạ mắt.',
    'Không nên dùng lộ liễu khi khán giả cần tin rằng cảnh là thật: chỉ một làn khói chạy ngược cũng phá vỡ ảo giác.',
  ],
  howTo: [
    'Xác định kiểu dùng: lộ liễu, khi khán giả phải nhận ra, hay kín đáo, khi không ai được nhận ra. Hai kiểu đòi hỏi cách dàn dựng ngược nhau.',
    'Liệt kê các dấu hiệu tố giác: khói, lửa, nước, bụi, tóc và vạt áo bay, người đi bộ phía sau, chim, xe cộ. Với kiểu kín đáo, loại bỏ hoặc che chúng; với kiểu lộ liễu, đặt chúng vào khung có chủ ý.',
    'Với cảnh an toàn, cho vật thể bắt đầu ở điểm dừng mong muốn (xe sát diễn viên, mũi giáo sát mặt) rồi rút ra xa; chiếu ngược sẽ thành chuyển động lao tới và dừng chính xác.',
    'Muốn nhân vật trông bình thường giữa một thế giới chạy ngược, tập cho diễn viên diễn ngược toàn bộ hành động: đi lùi, cử động ngược, thậm chí nói thoại đã được phiên âm ngược. Khi đảo lại, nhân vật đi xuôi còn môi trường chạy lùi.',
    'Lên chuyển động máy theo chiều ngược: cú dolly vào sẽ thành dolly ra sau khi đảo. Vẽ sơ đồ chiều chuyển động trước khi quay để kết quả khớp với kịch bản phân cảnh.',
    'Có thể quay ở fps hơi cao (30–48 fps) để có thêm độ mượt và tuỳ chỉnh tốc độ khi đảo chiều ở khâu dựng.',
    'Ở hậu kỳ, đảo clip trong phần mềm dựng rồi thiết kế âm thanh riêng: tiếng đảo ngược, như tiếng vang dội ngược, để tăng cảm giác lạ, hoặc tiếng động mới khớp với hình cho kiểu kín đáo.',
    'Thời phim nhựa: quay với máy úp ngược rồi lật đoạn phim đầu thành cuối khi dựng, dùng máy có chế độ chạy lùi, hoặc in đảo thứ tự khung trên máy in quang học.',
  ],
  pitfalls: [
    'Chi tiết tố giác ở hậu cảnh làm lộ cảnh an toàn: một người đi lùi hay chiếc lá bay ngược là đủ. Soát toàn bộ khung trước khi quay.',
    'Chuyển động của diễn viên trông sai khi đảo: bước chân, cách ngồi xuống, đứng dậy có trọng tâm ngược. Nếu nhân vật phải trông tự nhiên, cho họ đứng yên hoặc tập diễn ngược thật kỹ.',
    'Dùng tiếng gốc đảo ngược cho cảnh cần chân thực: âm thanh đảo luôn nghe lạ. Thay bằng âm thanh thu mới.',
    'Lạm dụng như mánh "tua lại" trong video: hiệu ứng mất sức gây ngạc nhiên rất nhanh.',
  ],
  specs: [
    { label: 'Công cụ', value: 'Lệnh reverse trong NLE; thời phim nhựa: máy úp ngược, máy chạy lùi, in quang học' },
    { label: 'Tốc độ quay', value: '24–48 fps; cao hơn nếu muốn vừa đảo chiều vừa làm chậm' },
    { label: 'Cảnh an toàn', value: 'Bắt đầu ở điểm dừng, rút ra xa, chiếu ngược' },
    { label: 'Âm thanh', value: 'Thiết kế lại; tiếng đảo ngược chỉ dùng cho hiệu ứng lộ liễu' },
  ],
  variants: [
    { name: 'Đảo chiều lộ liễu', text: 'Thế giới chạy ngược rõ ràng để tạo ma thuật, hài hước hoặc cảm giác siêu thực.' },
    { name: 'Đảo chiều kín đáo', text: 'Mánh an toàn hoặc mánh chính xác mà khán giả không được phép nhận ra, phổ biến trong đóng thế và quảng cáo.' },
    { name: 'Diễn ngược', text: 'Diễn viên diễn hành động theo chiều ngược khi quay, để sau khi đảo họ chuyển động xuôi giữa một môi trường chạy lùi.' },
    {
      name: 'Thoại đảo ngược',
      text: 'Diễn viên nói thoại đã được phiên âm ngược rồi đảo chiều, tạo ra giọng nói hiểu được nhưng méo mó, như trong Căn phòng Đỏ của Twin Peaks.',
    },
    {
      name: 'Đảo ngược làm cơ chế truyện',
      text: 'Vật thể và con người chuyển động ngược thời gian ngay trong thế giới phim, cùng tồn tại với chuyển động xuôi, như trong Tenet.',
    },
  ],
  examples: [
    {
      film: `Démolition d'un mur`,
      year: 1896,
      director: 'Louis Lumière',
      scene:
        'Một nhóm công nhân dùng búa và đòn bẩy đánh sập một bức tường giữa bụi mù. Trong các buổi chiếu, người chiếu phim cho cuộn phim chạy ngược, và bức tường tự dựng dậy từ đống gạch vụn.',
      why: 'Một trong những hiệu ứng đặc biệt sớm nhất của điện ảnh ra đời gần như tình cờ từ máy chiếu. Khán giả lần đầu thấy thời gian quay ngược, điều chỉ phim ảnh mới làm được.',
    },
    {
      film: 'Orpheus',
      year: 1950,
      director: 'Jean Cocteau',
      craft: 'Quay phim: Nicolas Hayer',
      scene:
        'Để đi xuyên qua tấm gương vào thế giới bên kia, nhân vật đeo vào đôi găng tay của Thần Chết; đôi găng như tự trườn vào tay, một chuyển động được quay theo chiều tháo găng rồi chiếu ngược.',
      why: 'Chuyển động ngược mang vẻ trơn tru, phi trọng lực mà khán giả cảm thấy nhưng khó gọi tên, đúng chất thơ siêu thực của Cocteau: thế giới sau tấm gương vận hành theo luật lệ khác.',
    },
    {
      film: 'Twin Peaks: Fire Walk with Me',
      year: 1992,
      director: 'David Lynch',
      craft: 'Quay phim: Ron Garcia',
      scene:
        'Trong Căn phòng Đỏ với rèm nhung và sàn kẻ zigzag, người đàn ông đến từ nơi khác nói bằng một giọng méo mó, cử động như chạy ngược. Diễn viên đã nói thoại phiên âm ngược và diễn ngược, rồi đoạn phim được đảo chiều.',
      why: 'Lời thoại và cử động gần đúng nhưng sai một cách khó chịu, biến không gian thành ác mộng: khán giả hiểu được lời nói nhưng mọi thứ đều lệch khỏi thực tại.',
    },
    {
      film: 'Memento',
      year: 2000,
      director: 'Christopher Nolan',
      craft: 'Quay phim: Wally Pfister',
      scene:
        'Cảnh mở đầu: một bàn tay cầm tấm ảnh Polaroid chụp một xác chết, hình trên ảnh nhạt dần thay vì hiện lên. Rồi vỏ đạn bay ngược vào súng, viên đạn trở về nòng, và người đàn ông bị bắn sống lại.',
      why: 'Chỉ trong vài chục giây, Nolan dạy khán giả cách đọc toàn bộ phim: câu chuyện chạy ngược, và mỗi cảnh phải được hiểu từ hậu quả về nguyên nhân.',
    },
    {
      film: 'Tenet',
      year: 2020,
      director: 'Christopher Nolan',
      craft: 'Quay phim: Hoyte van Hoytema',
      scene:
        'Trong phòng thí nghiệm, nhân vật chính lần đầu thấy một viên đạn bị đảo ngược bay từ bàn về tay mình. Về sau, những trận đấu và cuộc rượt xe diễn ra với người và vật chuyển động theo hai chiều thời gian trong cùng một khung.',
      why: 'Nolan biến reverse motion từ hiệu ứng thành luật vật lý của thế giới phim. Nhiều cảnh được diễn viên tập diễn ngược và quay thật thay vì chỉ đảo ở hậu kỳ, để chuyển động ngược có trọng lượng thật.',
    },
  ],
  history: `Reverse motion là một trong những hiệu ứng đầu tiên của điện ảnh. Anh em Lumière nhận ra rằng cho máy chiếu chạy ngược đoạn phim Démolition d'un mur (1896) sẽ khiến bức tường đổ dựng dậy, và các buổi chiếu thường trình diễn cả hai chiều. Những năm đầu thế kỷ 20, phim kỹ xảo ở Anh và Pháp khai thác nó cho các gag như người nhảy ngược lên cao hay đồ vật tự sắp xếp lại.\n\nCác nghệ sĩ tiên phong và siêu thực đưa reverse motion vào thơ ca. Jean Cocteau dùng nó nhiều lần, nổi tiếng nhất trong Orpheus (1950), để thế giới bên kia tấm gương có những chuyển động trơn tru phi thực. Trong phim chính thống, nó trở thành mánh an toàn quen thuộc của đóng thế: quay vật thể rời xa rồi chiếu ngược để chúng dừng chính xác cạnh diễn viên.\n\nTừ năm 1990, David Lynch dùng thoại và cử động đảo ngược cho Căn phòng Đỏ trong Twin Peaks, biến kỹ thuật thành chất liệu của ác mộng. Video ca nhạc The Scientist (2002) của Coldplay quay ca sĩ hát ngược bài hát rồi đảo lại. [[christopher-nolan|Christopher Nolan]] đặt reverse motion vào trung tâm hai bộ phim: Memento (2000) mở đầu bằng một cảnh chạy lùi báo trước cấu trúc ngược của câu chuyện, còn Tenet (2020), do [[hoyte-van-hoytema|Hoyte van Hoytema]] quay, biến sự đảo ngược thời gian thành luật vật lý của cả thế giới phim.`,
  milestones: [
    { year: '1896', text: `Démolition d'un mur của Lumière được chiếu ngược, bức tường đổ tự dựng lại trước mắt khán giả.` },
    { year: 'Đầu thế kỷ 20', text: 'Phim kỹ xảo ở Anh và Pháp dùng chiếu ngược cho các gag và trò ảo thuật.' },
    { year: '1950', text: 'Orpheus của Jean Cocteau dùng chuyển động ngược để tạo thế giới bên kia tấm gương.' },
    { year: '1990', text: 'Twin Peaks của David Lynch dùng thoại và cử động đảo ngược trong Căn phòng Đỏ.' },
    { year: '2000', text: 'Memento mở đầu bằng một cảnh chạy lùi, báo trước cấu trúc kể ngược của cả phim.' },
    { year: '2020', text: 'Tenet biến chuyển động ngược thành cơ chế vật lý của thế giới phim.' },
  ],
  artistry:
    'Reverse motion phơi bày một sự thật nền tảng của điện ảnh: thời gian trên phim chỉ là một dãy hình có thể đọc theo bất kỳ chiều nào. Khi khán giả của Lumière thấy bức tường dựng dậy, họ trải nghiệm điều mà không môn nghệ thuật nào trước đó làm được. Ở những đạo diễn như Cocteau và Lynch, cảm giác "gần đúng mà sai" của chuyển động ngược trở thành chất liệu của giấc mơ và ác mộng, vì cơ thể người xem nhận ra quy luật bị phá trước khi lý trí kịp hiểu.\n\nGiới hạn của kỹ thuật là sức gây ngạc nhiên cạn rất nhanh: một cú đảo ngược đơn thuần đã thành mánh quen của video ca nhạc và mạng xã hội. Tenet cho thấy cả mặt mạnh lẫn mặt yếu khi đẩy nó thành cơ chế của một bộ phim: những cảnh đấu hai chiều thời gian là kỳ công hiếm có, nhưng nhiều khán giả và nhà phê bình thấy logic đảo ngược khó theo dõi tới mức lấn át cảm xúc.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 1 },
  moods: ['dreamlike', 'unease', 'comedy', 'mystery'],
  related: [
    { id: 'slow-motion', note: 'Hay kết hợp: đảo chiều một cú máy quay chậm khiến chuyển động ngược trơn và kỳ lạ hơn.' },
    { id: 'fast-motion', note: 'Cùng họ hiệu ứng thời gian từ thời phim câm, thường dùng cho gag hài.' },
    { id: 'freeze-frame', note: 'Dừng thời gian thay vì đảo chiều; hay đặt cạnh nhau ở điểm thời gian đổi hướng.' },
    { id: 'speed-ramping', note: 'Có thể ramp từ chạy xuôi sang chạy ngược trong video ca nhạc và quảng cáo.' },
    { id: 'superimposition', note: 'Cùng là kỹ xảo trong máy và trên máy in quang học từ thời phim kỹ xảo đầu tiên.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Có phần về kỹ xảo thời kỳ đầu của điện ảnh.' },
    { title: 'Reverse motion', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Reverse_motion' },
  ],
} satisfies Technique;
