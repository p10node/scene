import type { Technique } from '../../types';

export default {
  id: 'silence',
  category: 'sound',
  name: 'Silence',
  nameVi: 'Khoảng lặng',
  aliases: ['Dead silence', 'Sound dropout', 'Im lặng', 'Lặng tiếng'],
  tagline: 'Cả rạp chợt câm bặt giữa trận chiến: rút âm thanh đi để khán giả nghe thấy chính sự trống rỗng.',
  definition:
    'Khoảng lặng (silence) trong âm thanh phim là việc rút bớt hoặc rút hẳn âm thanh ở một thời điểm có chủ ý: nhạc nền dừng, tiếng động biến mất, thoại ngưng. Hiếm khi đó là sự im lặng tuyệt đối về kỹ thuật. Phần lớn khoảng lặng trên màn ảnh vẫn giữ một lớp room tone, tiếng gió hay tiếng thở rất nhỏ, vì một đoạn âm thanh số hoàn toàn trống nghe như lỗi kỹ thuật hoặc như loa vừa hỏng.\n\nKhoảng lặng chỉ có nghĩa khi đặt cạnh âm thanh: nó được cảm nhận như một sự vắng mặt, một hố trống sau tiếng ồn. Có thể phân biệt khoảng lặng khách quan (không gian truyện thật sự im ắng, như ngoài vũ trụ), khoảng lặng chủ quan (nhân vật điếc tạm thời, bị sốc, mất thính lực) và việc rút nhạc nền đúng lúc khán giả chờ nó dâng lên. Khoảng lặng khác với cảnh không thoại: một cảnh không lời vẫn có thể đầy âm thanh.',
  purpose: [
    'Tạo căng thẳng tột độ: khi mọi âm thanh rút đi, khán giả nín thở theo, nghe từng tiếng động nhỏ nhất và chờ điều sắp xảy ra.',
    'Đặt khán giả vào cơ thể nhân vật: âm thanh nghẹt đi rồi tắt hẳn mô phỏng cú sốc, chấn thương hay sự mất thính lực.',
    'Nhấn mạnh tầm vóc: một vụ nổ, một cái chết, một khoảnh khắc lớn trở nên choáng ngợp hơn khi đi kèm im lặng thay vì tiếng ồn.',
    'Tạo tương phản: vài giây lặng làm tiếng động tiếp theo mạnh gấp bội, nền tảng của cú hù trong phim kinh dị.',
    'Cho khán giả chiêm nghiệm: rút nhạc nền trong cảnh cảm xúc để khán giả tự cảm thay vì bị nhạc dẫn dắt.',
  ],
  whenToUse: [
    'Ngay trước một cú sốc hoặc một cú hù, để tiếng động tiếp theo đánh mạnh nhất.',
    'Cảnh nhân vật bị sốc, chấn thương do nổ, hoặc mất thính lực: âm thanh chủ quan rút đi theo họ.',
    'Cảnh ngoài vũ trụ hoặc môi trường không có không khí, khi phim theo đuổi tính chân thực.',
    'Khoảnh khắc mất mát lớn, nơi mọi bản nhạc đều sẽ thành thừa.',
    'Không nên kéo dài khi phim chủ yếu được xem trên điện thoại hay truyền hình phát sóng: khoảng lặng dài dễ bị tưởng là mất tiếng nếu hình ảnh không cho thấy đó là chủ ý.',
  ],
  howTo: [
    'Lập kế hoạch từ kịch bản và bản dựng: đánh dấu khoảng lặng nằm ở đâu, kéo dài bao lâu, âm thanh nào đứng trước và sau nó. Khoảng lặng cần một đoạn dày âm thanh dẫn trước để có tương phản.',
    'Trên trường quay, thu room tone 30–60 giây cho mọi bối cảnh. Đây là chất liệu của "im lặng" trong phim, không phải sự trống trơn kỹ thuật số.',
    'Ở hậu kỳ, chọn kiểu rút: cắt đột ngột sang im lặng để gây sốc, hoặc rút dần trong 1–3 giây bằng fade kết hợp low-pass kéo từ khoảng 20 kHz xuống vài trăm Hz để mô phỏng âm thanh nghẹt dần trong đầu nhân vật.',
    'Giữ một lớp tối thiểu tuỳ điểm nghe: room tone, tiếng thở, nhịp tim, hoặc tiếng ù tai (một tông cao rất nhỏ quanh 4–8 kHz). Chỉ dùng im lặng số tuyệt đối khi thật sự muốn cả rạp chết lặng.',
    'Ở phòng mix, nghe khoảng lặng ở mức hiệu chuẩn rạp và trên loa nhỏ; mọi tiếng xì, tiếng ù của bản ghi hay của bản dựng tạm phải được làm sạch hoàn toàn.',
    'Quyết định cách thoát khỏi im lặng: trả âm thanh về từ từ để đưa nhân vật trở lại thực tại, hoặc trả về đột ngột bằng một tiếng động lớn. Đây thường là điểm nhấn của cả trường đoạn.',
    'Ghi chú rõ trong tài liệu giao bản và báo cho bên phát hành nếu có khoảng lặng hoàn toàn kéo dài, để kỹ thuật viên rạp hay đài không tưởng là lỗi.',
  ],
  pitfalls: [
    'Im lặng số tuyệt đối ngoài ý muốn: chỗ hở trong track nền nghe như mất tiếng. Luôn lót room tone dưới cả cảnh.',
    'Khoảng lặng quá dài mà hình ảnh không đủ sức giữ: khán giả mất tập trung, xì xào, hoặc tưởng phim lỗi.',
    'Rút âm thanh chủ quan nhưng không cho khán giả biết của ai: cần một cận cảnh hay một dấu hiệu gắn khoảng lặng với nhân vật.',
    'Đặt khoảng lặng trước mọi cú hù: khán giả học được quy luật và đoán trước, cú hù mất tác dụng.',
  ],
  specs: [
    { label: 'Lớp nền tối thiểu', value: 'Room tone, tiếng thở hoặc tiếng ù tai rất nhỏ' },
    { label: 'Rút âm chủ quan', value: 'Fade + low-pass trong 1–3 giây' },
    { label: 'Room tone hiện trường', value: '30–60 giây mỗi bối cảnh' },
    { label: 'Định dạng', value: 'Âm thanh số có nền nhiễu thấp hơn nhiều so với dải âm quang học' },
  ],
  variants: [
    {
      name: 'Im lặng khách quan',
      text: 'Thế giới truyện thật sự không có âm thanh, như ngoài vũ trụ, hoặc khi mọi nhân vật cùng nín thở trốn kẻ thù.',
    },
    {
      name: 'Im lặng chủ quan',
      text: 'Âm thanh rút đi theo trạng thái nhân vật: điếc tạm thời sau vụ nổ, sốc, mất thính lực. Khán giả nghe bằng tai nhân vật.',
    },
    {
      name: 'Rút nhạc nền',
      text: 'Nhạc ngoài truyện dừng đúng lúc khán giả chờ nó dâng lên, để cảnh tự đứng bằng âm thanh nội cảnh hoặc im lặng.',
    },
    {
      name: 'Phim không nhạc nền',
      text: 'Cả bộ phim từ chối nhạc nền, như No Country for Old Men; mọi khoảng lặng trở nên nặng hơn vì không có gì đỡ.',
    },
    {
      name: 'Im lặng trong lời thoại',
      text: 'Những khoảng ngừng giữa các câu nói, hay nhân vật từ chối nói, như nữ diễn viên Elisabet thôi không nói trong Persona của Bergman.',
    },
  ],
  examples: [
    {
      film: 'Rififi',
      year: 1955,
      director: 'Jules Dassin',
      scene:
        'Bốn tên trộm đục trần một cửa hàng trang sức từ căn hộ tầng trên rồi phá két. Trường đoạn kéo dài khoảng nửa giờ, gần như không thoại và không nhạc; chỉ có tiếng thở, tiếng dụng cụ và những tiếng động nhỏ chúng cố kìm lại.',
      why: 'Vì nhân vật phải giữ im lặng tuyệt đối, khán giả cũng nín thở theo. Mỗi tiếng động nhỏ, như một mẩu vữa rơi, trở nên nguy hiểm như tiếng súng. Trường đoạn trở thành khuôn mẫu cho phim trộm két về sau.',
    },
    {
      film: 'Bande à part',
      year: 1964,
      director: 'Jean-Luc Godard',
      scene:
        'Ba nhân vật ngồi trong quán cà phê và quyết định giữ im lặng một phút. Godard cắt hoàn toàn âm thanh của phim, kể cả tiếng nền, trong khi ba người nhìn nhau và nhìn quanh quán; khoảng lặng thật trên màn ảnh chỉ kéo dài khoảng 36 giây.',
      why: 'Khoảng lặng phá vỡ quy ước âm thanh phim, khiến khán giả ý thức rằng mọi âm thanh trước đó đều là lựa chọn của người làm phim. Nó vừa là trò chơi của nhân vật vừa là trò chơi với chính ngôn ngữ điện ảnh, đúng tinh thần [[french-new-wave|Làn sóng mới]].',
    },
    {
      film: 'Saving Private Ryan',
      year: 1998,
      director: 'Steven Spielberg',
      craft: 'Âm thanh: Gary Rydstrom',
      scene:
        'Giữa cuộc đổ bộ bãi Omaha, đại uý Miller choáng váng sau một vụ nổ. Tiếng súng đạn đột ngột nghẹt lại, chỉ còn tiếng ù và những âm thanh xa xăm, trong khi quanh anh binh lính vẫn ngã xuống.',
      why: 'Khoảng lặng chủ quan đặt khán giả vào cơ thể Miller đang bị sốc. Sau những phút âm thanh dữ dội, sự hụt hẫng khiến cảnh tàn sát trở nên phi thực và kinh hoàng hơn, trước khi tiếng ồn ập trở lại.',
    },
    {
      film: 'A Quiet Place',
      year: 2018,
      director: 'John Krasinski',
      craft: 'Âm thanh: Erik Aadahl, Ethan Van der Ryn',
      scene:
        'Một gia đình sống sót trong thế giới bị lũ quái vật săn mồi bằng âm thanh. Khi phim chuyển sang điểm nghe của cô con gái khiếm thính Regan, âm thanh gần như biến mất hoàn toàn.',
      why: 'Khoảng lặng vừa là điều kiện sống còn của câu chuyện vừa là trải nghiệm chủ quan của Regan. Khán giả trong rạp cũng tự giữ im lặng, biến cả phòng chiếu thành một phần của trò chơi căng thẳng.',
    },
    {
      film: 'Sound of Metal',
      year: 2019,
      director: 'Darius Marder',
      craft: 'Âm thanh: Nicolas Becker',
      scene:
        'Ruben, tay trống của một ban nhạc metal, đột ngột mất thính lực. Phim liên tục chuyển giữa âm thanh bình thường và thứ âm thanh nghẹt, méo, gần như im lặng mà Ruben đang nghe.',
      why: 'Khán giả trải nghiệm sự mất mát bằng chính tai mình. Ở cuối phim, khi Ruben tháo thiết bị hỗ trợ thính giác và ngồi trong yên tĩnh, khoảng lặng đổi nghĩa từ mất mát thành bình an.',
    },
  ],
  history:
    'Phim câm hiếm khi im lặng: rạp chiếu có piano, organ, dàn nhạc và đôi khi cả người tạo tiếng động. Nghịch lý là sự im lặng có chủ ý chỉ xuất hiện khi phim đã có tiếng; Robert Bresson ghi nhận rằng chính phim có tiếng đã phát minh ra sự im lặng. Những năm đầu, dải âm quang học có tiếng ồn nền rõ rệt nên một khoảng lặng thực ra vẫn là tiếng xì, và nhiều nhà sản xuất ngại khoảng trống đến mức lấp kín bằng nhạc.\n\nCác nhà làm phim châu Âu thời hậu chiến khai thác im lặng như một chất liệu: Rififi (1955) với trường đoạn trộm két không lời, [[ingmar-bergman|Ingmar Bergman]] với những phim về sự câm lặng như The Silence (1963) và Persona (1966), [[jean-luc-godard|Godard]] với màn "một phút im lặng" thực chất chỉ dài khoảng 36 giây trong Bande à part (1964). [[stanley-kubrick|Stanley Kubrick]] trong 2001: A Space Odyssey (1968) để các cảnh bên ngoài tàu vũ trụ hoàn toàn câm lặng, hoặc chỉ còn tiếng thở trong mũ phi hành gia.\n\nHệ thống giảm nhiễu Dolby từ thập niên 1970 và âm thanh số từ đầu thập niên 1990 hạ thấp tiếng ồn nền và mở rộng dải động, nên khoảng lặng trong rạp có thể sâu hơn bao giờ hết. Phim đương đại dùng khoảng lặng chủ quan để mô phỏng chấn thương và mất thính lực, từ Saving Private Ryan (1998) tới Sound of Metal (2019), và có cả những phim lấy im lặng làm luật chơi như A Quiet Place (2018).',
  milestones: [
    { year: '1955', text: 'Rififi dựng trường đoạn trộm két khoảng nửa giờ không thoại, không nhạc.' },
    { year: '1964', text: 'Bande à part của Godard cắt toàn bộ âm thanh cho trò chơi "một phút im lặng" của nhân vật, kéo dài khoảng 36 giây.' },
    { year: '1968', text: '2001: A Space Odyssey để không gian vũ trụ câm lặng, đi ngược thói quen gắn tiếng động cơ và tiếng nổ cho tàu vũ trụ.' },
    { year: 'thập niên 1970', text: 'Hệ thống giảm nhiễu Dolby hạ tiếng xì của dải âm quang học, cho phép khoảng lặng sạch hơn.' },
    { year: '1998', text: 'Saving Private Ryan dùng âm thanh nghẹt và tiếng ù tai để mô phỏng cú sốc của người lính.' },
    { year: '2018', text: 'A Quiet Place biến im lặng thành luật sống còn của câu chuyện và của cả phòng chiếu.' },
    { year: '2019', text: 'Sound of Metal đưa khán giả vào thế giới của người mất thính lực qua thiết kế âm thanh chủ quan.' },
  ],
  artistry:
    'Khoảng lặng là công cụ rẻ nhất mà cũng khó dùng nhất của âm thanh phim. Nó không tốn thiết bị, nhưng đòi người làm phim đủ tự tin để rút đi mọi chỗ dựa và tin vào hình ảnh. Năm 1951, nhà soạn nhạc John Cage bước vào một phòng cách âm và vẫn nghe thấy âm thanh của chính cơ thể mình; điện ảnh cũng vậy, không có im lặng tuyệt đối, chỉ có những mức vắng mặt khác nhau. Những khoảnh khắc được nhớ lâu, như cú lặng giữa bãi Omaha hay "một phút im lặng" của Godard, cho thấy sự vắng mặt có thể vang hơn tiếng nổ.\n\nGiới hạn của khoảng lặng nằm ở môi trường xem. Trên TV, điện thoại hay trong rạp ồn, nó dễ bị nuốt mất hoặc bị tưởng là lỗi, và nhiều thiết bị gia đình bật sẵn chế độ nén dải động. Khoảng lặng thành sáo khi chỉ là đoạn chờ trước cú hù, công thức phim kinh dị đã dùng tới mòn. Những người dùng hay nhất, như Bresson, Bergman hay anh em Coen, coi im lặng là một phần của nhịp kể chứ không phải một hiệu ứng.',
  ratings: { difficulty: 3, impact: 5, ubiquity: 3, cost: 1 },
  moods: ['tension', 'dread', 'isolation', 'subjectivity', 'awe'],
  related: [
    { id: 'non-diegetic-sound', note: 'Rút nhạc nền đúng lúc khán giả chờ nó dâng lên là dạng khoảng lặng phổ biến nhất.' },
    { id: 'diegetic-sound', note: 'Khoảng lặng có nghĩa nhờ tương phản với âm thanh nội cảnh đứng trước và sau nó.' },
    { id: 'contrapuntal-sound', note: 'Cả hai đều phá vỡ kỳ vọng âm thanh; cảnh đối vị thường kết bằng một khoảng lặng đột ngột.' },
    { id: 'slow-motion', note: 'Hay đi cặp: hình quay chậm cùng âm thanh rút đi tạo cảm giác thời gian ngưng đọng, như trong cú sốc chiến trận.' },
    { id: 'point-of-view', note: 'Khoảng lặng chủ quan là phiên bản bằng tai của cú máy chủ quan.' },
    { id: 'smash-cut', note: 'Cắt đột ngột từ ồn ào sang im lặng, hoặc ngược lại, là một dạng smash cut của âm thanh.' },
  ],
  references: [
    { title: 'Notes on the Cinematographer', author: 'Robert Bresson', kind: 'book', note: 'Những ghi chép của Bresson về âm thanh và im lặng.' },
    { title: 'Audio-Vision: Sound on Screen', author: 'Michel Chion', kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Silence', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Silence' },
  ],
} satisfies Technique;
