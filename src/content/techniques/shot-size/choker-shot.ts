import type { Technique } from '../../types';

export default {
  id: 'choker-shot',
  category: 'shot-size',
  name: 'Choker Shot',
  nameVi: 'Cận chặt (choker)',
  aliases: ['Choker', 'Choker close-up', 'Big close-up', 'Cận sát mặt'],
  tagline: 'Khung cắt ngang trán và cằm: chỉ còn đôi mắt, sống mũi và khuôn miệng, không chỗ nào để nhân vật lẩn tránh.',
  definition:
    'Choker shot là cận cảnh chặt tới mức cắt mất phần trán và phần cằm, giữ lại vùng trung tâm của gương mặt: mắt, mũi, miệng. Cái tên đến từ cảm giác khung hình như siết lấy nhân vật. Các tài liệu không thống nhất tuyệt đối về mốc cắt: có nơi lấy từ ngay trên lông mày xuống ngay dưới miệng, có nơi từ giữa trán xuống chân cằm. Ở Anh, cỡ gần tương đương thường được gọi là big close-up.\n\nChoker nằm giữa [[close-up]], vốn còn trọn đầu và cằm, và [[extreme-close-up]], vốn chỉ giữ một chi tiết như con mắt. Khác biệt không chỉ là vài phân: khi đường viền gương mặt bị cắt, khán giả mất cảm giác về hình dáng cái đầu và chỉ còn đọc biểu cảm. Gương mặt thôi là chân dung một con người, trở thành bề mặt của cảm xúc.',
  purpose: [
    'Dồn áp lực: khung hình siết lại khiến khán giả bị ép sát nhân vật, hợp với thẩm vấn, đối đầu, hoảng loạn.',
    'Tập trung vào ánh mắt: bỏ trán và cằm, đôi mắt chiếm vị trí lớn nhất trong khung, mọi chuyển động của con ngươi đều đọc được.',
    'Tạo nhịp leo thang: chuỗi cận, rồi choker, rồi đặc tả mắt là cách quen thuộc để căng dần một khoảnh khắc trước khi nó nổ ra.',
    'Xoá thế giới bên ngoài: hậu cảnh gần như không còn, nhân vật bị bỏ lại một mình với cảm xúc của họ.',
  ],
  whenToUse: [
    'Đỉnh điểm của một cuộc đối đầu, khi hai bên nhìn nhau và chưa ai ra tay.',
    'Cảnh thẩm vấn, lời thú tội, khoảnh khắc nhân vật bị dồn tới giới hạn.',
    'Màn độc thoại hoặc bài hát hát trực tiếp mà toàn bộ sức nặng nằm ở gương mặt diễn viên.',
    'Cảnh chủ quan về hoảng loạn, đau đớn thể xác, kiệt sức.',
    'Không nên dùng cho cảnh thoại thông thường: khán giả thấy ngột ngạt mà không hiểu vì sao.',
  ],
  howTo: [
    'Cắt mép trên ngang trán hoặc ngay trên lông mày, mép dưới ngay dưới miệng hoặc ở cằm. Mắt nằm quanh đường một phần ba trên hoặc gần giữa khung.',
    'Ống 100–135mm (Super 35) cách chừng 1,5–2 m giữ gương mặt không méo và cho diễn viên khoảng thở. Muốn cảm giác bị xâm phạm thì dùng ống góc rộng 18–25mm đặt sát mặt.',
    'Kiểm tra khoảng lấy nét tối thiểu của ống trước ngày quay; nếu phải đặt máy gần, dùng ống macro hoặc kính cận (diopter).',
    'Khép khẩu T2.8–T4: ở cự ly này, khẩu T2 chỉ còn vài phân độ sâu trường ảnh, mắt nét mà chóp mũi đã mờ.',
    'Đánh dấu vị trí đầu diễn viên và yêu cầu họ giữ tương đối yên; ở cỡ này một cái nghiêng đầu cũng đủ làm lệch khung.',
    'Chiếu sáng mềm, đều và kiểm tra kỹ trang điểm: lỗ chân lông, mồ hôi, nước mắt đều thấy rõ. Đặt catchlight để mắt có sức sống.',
    'Tính trước nhịp dựng: đặt choker sau các cỡ rộng hơn để khán giả cảm nhận được sự siết lại.',
  ],
  pitfalls: [
    'Cắt mất mắt hoặc để mắt quá sát mép trên khiến khung trông như lỗi căn chỉnh. Giữ mắt quanh một phần ba trên.',
    'Dùng khi chưa có cỡ rộng hơn dẫn vào: thiếu nấc chuyển, choker trông như một cận cảnh bị căn sai.',
    'Ống góc rộng quá sát mặt mà không có ý đồ, khiến diễn viên trông kệch cỡm. Lùi máy và dùng ống dài.',
    'Diễn viên đảo đầu, mất nét liên tục. Tập trước vùng di chuyển, hoặc nới khung một chút.',
  ],
  specs: [
    { label: 'Điểm cắt', value: 'Giữa trán hoặc trên lông mày tới dưới miệng hoặc cằm' },
    { label: 'Ống kính', value: '100–135mm, hoặc 18–25mm đặt sát mặt' },
    { label: 'Khoảng cách', value: '1,5–2 m với ống dài' },
    { label: 'Khẩu độ', value: 'T2.8–T4' },
  ],
  variants: [
    {
      name: 'Choker chính diện',
      text: 'Gương mặt nhìn gần trục ống kính, cân đối trong khung. Khán giả bị đối diện trực tiếp, như đang bị nhìn thẳng vào mắt.',
    },
    {
      name: 'Choker lệch trục',
      text: 'Nhân vật nhìn ra ngoài khung về phía đối thủ; thường dùng thành cặp trong cảnh đối đầu, cắt qua lại ngày càng nhanh.',
    },
    {
      name: 'Choker góc rộng',
      text: 'Ống ngắn đặt sát mặt, gương mặt phình ở giữa, hậu cảnh vẫn còn rộng. Gây bất an hoặc hài hước, tuỳ cách diễn.',
    },
  ],
  examples: [
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      director: 'Sergio Leone',
      craft: 'Quay phim: Tonino Delli Colli',
      scene:
        'Trận đấu súng tay ba ở nghĩa trang Sad Hill. Leone cắt qua lại giữa ba gương mặt, khung hình mỗi lúc một chặt, cắt mất trán và cằm, rồi chỉ còn đôi mắt.',
      why: 'Màn ảnh rộng Techniscope cho phép một gương mặt bị cắt trán và cằm vẫn trải ngang khung. Nhịp dựng siết dần cùng âm nhạc của Ennio Morricone kéo dài sự chờ đợi tới mức khán giả gần như nín thở.',
    },
    {
      film: 'Les Misérables',
      year: 2012,
      director: 'Tom Hooper',
      craft: 'Quay phim: Danny Cohen',
      scene:
        'Fantine hát I Dreamed a Dream sau khi rơi xuống đáy xã hội. Anne Hathaway hát trực tiếp trong một cú máy gần như liền, khung hình bám sát gương mặt chị suốt bài hát.',
      why: 'Không có cảnh vật hay cú cắt nào làm khán giả xao nhãng: chỉ còn gương mặt và giọng hát vỡ ra. Khung chặt biến bài hát quen thuộc thành một lời độc thoại riêng tư.',
    },
    {
      film: 'The Revenant',
      year: 2015,
      director: 'Alejandro G. Iñárritu',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Sau khi bị gấu vồ, Hugh Glass lết qua rừng tuyết. Máy với ống góc rộng tiến sát tới mức gương mặt anh chiếm gần trọn khung, có lúc hơi thở làm mờ cả ống kính.',
      why: 'Ống rất rộng đặt sát mặt cho khung chặt mà vẫn thấy rừng phía sau. Khán giả không được đứng ở khoảng cách an toàn: hơi thở trên ống kính xác nhận máy quay ở ngay đó, trong cơn đau của nhân vật.',
    },
    {
      film: 'The Lighthouse',
      year: 2019,
      director: 'Robert Eggers',
      craft: 'Quay phim: Jarin Blaschke',
      scene:
        'Trong một bữa ăn, Thomas Wake nổi giận với Winslow và tuôn ra lời nguyền dài nhân danh thần biển Triton. Máy từ từ đẩy vào cho tới khi gương mặt Willem Dafoe lấp đầy khung hình gần vuông.',
      why: 'Khung 1,19:1 vốn đã hẹp; khi gương mặt bị cắt sát, Dafoe như choán hết màn ảnh và khán giả bị đặt vào chỗ của Winslow, ngồi đối diện mà không có lối thoát.',
    },
  ],
  history:
    'Choker không có một khoảnh khắc ra đời rõ ràng. Nó là kết quả của quá trình cận cảnh tiến dần vào gương mặt từ thời phim câm. Dreyer trong The Passion of Joan of Arc (1928) đã dùng nhiều khung gương mặt chặt tới mức mép khung cắt qua đỉnh đầu, trong khi [[classical-hollywood|Hollywood cổ điển]] thường giữ trọn đầu các ngôi sao trong khung, với một khoảng trên tóc theo quy ước.\n\nThuật ngữ choker xuất hiện trong ngôn ngữ trường quay tiếng Anh, được các sách hướng dẫn xếp như một nấc giữa cận cảnh và đặc tả. Phim màn ảnh rộng thập niên 1960 cho choker một hình dạng mới: trong khung Techniscope hay Panavision, gương mặt bị cắt trán và cằm thành một dải ngang trải dài. [[sergio-leone|Sergio Leone]] biến kiểu khung này thành chữ ký trong các phim viễn Tây Ý, xen kẽ với đặc tả đôi mắt.\n\nTừ thập niên 1990, máy quay nhẹ và ống kính góc rộng lấy nét gần cho phép đặt máy sát mặt diễn viên. Choker không còn chỉ là cận cảnh bằng ống tele từ xa: các nhà quay phim như [[emmanuel-lubezki|Emmanuel Lubezki]] dùng ống rất rộng ở cự ly gần để vừa siết gương mặt vừa giữ cảnh vật phía sau. Màn hình nhỏ của truyền hình và điện thoại cũng góp phần biến khung cắt trán thành hình ảnh quen mắt.',
  milestones: [
    { year: '1928', text: 'The Passion of Joan of Arc dùng nhiều khung gương mặt chặt tới mức mép khung cắt qua đỉnh đầu.' },
    { year: '1966', text: 'The Good, the Bad and the Ugly kết thúc bằng màn đấu súng dựng từ chuỗi gương mặt siết dần tới đặc tả mắt.' },
    { year: '2012', text: 'Les Misérables quay các bài hát hát trực tiếp với khung hình bám sát gương mặt diễn viên.' },
    { year: '2015', text: 'The Revenant dùng ống góc rộng đặt sát mặt diễn viên, đưa choker ra khỏi quy ước ống tele.' },
  ],
  artistry:
    'Choker là cỡ cảnh của sự cực đoan có kiểm soát. Nó mạnh vì phá quy ước khoảng trên đầu mà khán giả đã quen từ cận cảnh, nên mỗi lần xuất hiện, người xem cảm thấy có gì đó vừa bị siết lại. Trong tay Leone, choker là một nhịp trong bản nhạc dựng: không phải từng khung riêng lẻ, mà sự leo thang từ cận sang choker rồi sang đặc tả mới tạo ra căng thẳng.\n\nGiới hạn của nó cũng rõ: dùng nhiều, khán giả mệt và mất định hướng, vì không còn biết nhân vật đang ở đâu, nhìn ai. Les Misérables bị một số nhà phê bình chê chính vì giữ khung quá chặt quá lâu, khiến các bài hát đơn điệu về hình ảnh. Choker hay nhất khi được để dành cho một hai khoảnh khắc cao trào và được dẫn vào bằng những cỡ rộng hơn.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 2, cost: 1 },
  moods: ['tension', 'intimacy', 'vulnerability'],
  related: [
    { id: 'close-up', note: 'Rộng hơn một nấc: còn trọn đầu và cằm, đường viền gương mặt còn nguyên.' },
    { id: 'extreme-close-up', note: 'Chặt hơn: chỉ còn một chi tiết như đôi mắt hoặc khuôn miệng.' },
    { id: 'medium-close-up', note: 'Thường đứng trước choker trong chuỗi siết dần cỡ cảnh.' },
    { id: 'wide-angle-lens', note: 'Ống góc rộng đặt sát mặt tạo biến thể choker méo, ngột ngạt.' },
    { id: 'telephoto-lens', note: 'Cách làm truyền thống: ống dài từ xa giữ gương mặt không méo.' },
    { id: 'headroom-lead-room', note: 'Choker cố ý phá quy ước khoảng trên đầu.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Các chương về cận cảnh, đặc tả và quy ước bố cục gương mặt.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Close-up', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Close-up' },
  ],
} satisfies Technique;
