import type { Technique } from '../../types';

export default {
  id: 'kuleshov-effect',
  category: 'editing',
  name: 'Kuleshov Effect',
  nameVi: 'Hiệu ứng Kuleshov',
  aliases: ['Kuleshov experiment', 'Thí nghiệm Kuleshov'],
  tagline: 'Cùng một gương mặt vô cảm, đặt cạnh bát súp thì thành đói, cạnh quan tài thì thành đau: nghĩa nằm ở cú cắt, không ở diễn viên.',
  definition:
    'Hiệu ứng Kuleshov là hiện tượng khán giả gán cảm xúc và ý nghĩa cho một cú máy dựa vào những cú máy đứng cạnh nó. Thí nghiệm gốc thường được kể như sau: một cận cảnh gương mặt không biểu cảm của diễn viên Ivan Mozzhukhin được nối lần lượt với một bát súp, một bé gái nằm trong quan tài và một người phụ nữ nằm trên trường kỷ. Khán giả khen diễn xuất tinh tế: anh đói, anh đau buồn, anh thèm muốn, dù cả ba lần gương mặt là một. Các lời kể về sau không hoàn toàn khớp nhau về chi tiết.\n\nĐây không phải một cú máy hay một kiểu chuyển cảnh mà là nguyên lý đứng sau mọi cú cắt: hai hình đặt cạnh nhau sinh ra ý thứ ba. Nó là nền móng của [[eyeline-match|khớp hướng nhìn]] và [[reaction-shot|cú máy phản ứng]], và là lý do người dựng có thể đổi hẳn nghĩa một màn diễn chỉ bằng cách đổi cú máy đặt trước hay sau nó.',
  purpose: [
    'Tạo diễn xuất bằng dựng: một gương mặt trung tính đặt đúng chỗ được khán giả tự điền cảm xúc, thường mạnh hơn biểu cảm phô ra.',
    'Dẫn dắt suy luận: thay vì nói nhân vật nghĩ gì, phim cho thấy họ nhìn gì và để người xem tự kết luận.',
    'Đổi nghĩa một cảnh ở bàn dựng: cùng một cảnh quay có thể thành hài, thành đáng ngờ hay thành cảm động tuỳ cú máy đặt cạnh.',
    'Tạo đồng cảm: khán giả đặt chính cảm xúc của mình vào gương mặt nhân vật, nên gắn bó với họ hơn.',
    'Gieo nghi ngờ và hồi hộp: một ánh nhìn bình thường đặt cạnh một chi tiết khả nghi lập tức thành dấu hiệu đáng sợ.',
  ],
  whenToUse: [
    'Cảnh nhân vật phát hiện, quan sát hay phản ứng, khi bạn muốn khán giả tự đọc cảm xúc thay vì diễn viên phải biểu lộ quá mức.',
    'Cảnh giữ nhân vật bí ẩn: gương mặt kín, nghĩa đến từ những gì họ nhìn và những gì xảy ra quanh họ.',
    'Ở bàn dựng, khi một màn diễn quá lộ hoặc chưa đúng ý: thử thay cú phản ứng bằng một khoảnh khắc trung tính hơn và để ngữ cảnh làm việc.',
    'Phim tài liệu và phóng sự, với ý thức rằng cùng nguyên lý này có thể bóp méo ý nghĩa của người được quay.',
    'Không nên dựa hoàn toàn vào nó khi cảnh đòi hỏi một chuyển biến cảm xúc phức tạp ngay trên gương mặt: hiệu ứng chỉ gợi được những cảm xúc khá đơn giản.',
  ],
  howTo: [
    'Khi quay, xin diễn viên những đoạn phản ứng trung tính, thả lỏng, nhìn về hướng của người hoặc vật họ sẽ "thấy", giữ 5–10 giây không biểu cảm rõ. Đây là chất liệu linh hoạt nhất cho bàn dựng.',
    'Khớp hướng và độ cao ánh mắt với cú máy đối tượng: vật nằm thấp bên trái thì mắt diễn viên nhìn thấp về bên trái, để khán giả nối hai cú thành quan hệ nhìn và được nhìn.',
    'Dùng cận hoặc trung cận cho gương mặt, ống kính khoảng 50–85mm, để khán giả đọc được ánh mắt mà không thấy một biểu cảm cụ thể quá rõ.',
    'Ở bàn dựng, sắp theo trật tự nhìn, thấy, phản ứng: gương mặt, đối tượng, rồi trở lại gương mặt. Đối tượng ở giữa quyết định nghĩa của lần gương mặt xuất hiện thứ hai.',
    'Thử nhiều phiên bản: cùng gương mặt với các đối tượng khác nhau, hoặc cùng đối tượng với các take phản ứng khác nhau. Chiếu cho người chưa xem cảnh để kiểm tra họ đọc ra điều gì.',
    'Dùng âm thanh và nhạc như một cú máy thứ ba: cùng một cặp hình, nhạc khác nhau sẽ cho cảm xúc khác nhau.',
  ],
  pitfalls: [
    'Diễn viên biểu cảm quá rõ, mâu thuẫn với ngữ cảnh: hiệu ứng mạnh nhất khi biểu cảm vừa đủ mơ hồ để khán giả điền vào.',
    'Hướng nhìn không khớp: mắt nhìn sang phải mà vật xuất hiện ở bên trái, khán giả không nối được hai cú thành một quan hệ.',
    'Tin tuyệt đối vào hiệu ứng: các thí nghiệm hiện đại cho thấy nó có thật nhưng yếu hơn huyền thoại. Đừng mong bàn dựng cứu được một màn diễn hỏng hoàn toàn.',
    'Lạm dụng trong phim tài liệu: đặt phản ứng của một người cạnh sự việc họ không hề nhìn thấy là thao túng cả khán giả lẫn người được quay.',
  ],
  specs: [
    { label: 'Cấu trúc', value: 'Gương mặt, đối tượng, gương mặt (nhìn, thấy, phản ứng)' },
    { label: 'Cỡ cảnh gương mặt', value: 'Cận hoặc trung cận, ống kính khoảng 50–85mm' },
    { label: 'Biểu cảm', value: 'Trung tính, thả lỏng, hướng nhìn khớp với đối tượng' },
    { label: 'Độ dài cú phản ứng', value: 'Thường 2–5 giây, đủ để khán giả đọc vào' },
  ],
  variants: [
    {
      name: 'Hiệu ứng cảm xúc',
      text: 'Dạng kinh điển: gương mặt trung tính nhận cảm xúc từ đối tượng đặt cạnh, như đói, buồn hay thèm muốn.',
    },
    {
      name: 'Địa lý sáng tạo',
      text: 'Một thí nghiệm khác của xưởng Kuleshov: ghép các cú máy quay ở những địa điểm xa nhau để khán giả tin chúng thuộc cùng một không gian liền mạch. Đây là nền của việc dựng không gian bằng cắt ghép trong phim hiện đại.',
    },
    {
      name: 'Hiệu ứng âm thanh',
      text: 'Thay cú máy đối tượng bằng nhạc hoặc âm thanh: cùng một hình ảnh, nhạc khác nhau khiến khán giả đọc ra cảm xúc khác nhau.',
    },
  ],
  examples: [
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Dựng phim: George Tomasini',
      scene:
        'Jeff, nhiếp ảnh gia bị gãy chân nên phải ngồi xe lăn, quan sát hàng xóm qua cửa sổ căn hộ. Phần lớn phim được dựng theo một khuôn: gương mặt Jeff, điều anh thấy bên kia sân, rồi phản ứng của anh.',
      why: 'Hitchcock từng giải thích bộ phim bằng chính nguyên lý này: khán giả đọc ra tò mò, nghi ngờ hay thèm muốn trên gương mặt James Stewart chủ yếu nhờ những gì được đặt cạnh nó. Dần dần, khán giả cũng thành kẻ nhìn trộm cùng nhân vật.',
    },
    {
      film: 'Pickpocket',
      year: 1959,
      director: 'Robert Bresson',
      scene:
        'Michel, gã móc túi, gần như không đổi nét mặt suốt phim. Những vụ trộm ở trường đua, trên tàu và ở nhà ga được kể qua cận cảnh bàn tay, ví tiền, túi áo, xen với gương mặt bình thản của anh.',
      why: 'Bresson yêu cầu các diễn viên không chuyên của mình, những người ông gọi là "người mẫu", không diễn. Cảm xúc của Michel, từ hồi hộp đến khoái cảm tội lỗi, nảy ra gần như hoàn toàn từ trật tự các cú máy, đúng tinh thần Kuleshov đẩy tới tận cùng.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Dựng phim: Ray Lovejoy',
      scene:
        'Bowman và Poole chui vào khoang tàu con để bàn cách ngắt HAL, tin rằng máy không nghe được. Phim cắt sang điểm nhìn của con mắt đỏ của HAL qua ô kính, lia qua lại giữa môi hai người: HAL đang đọc khẩu hình.',
      why: 'HAL chỉ là một ống kính đỏ không bao giờ đổi, nhưng nhờ vị trí trong chuỗi cắt, khán giả cảm thấy nó đang nghi ngờ, rồi quyết định giết người. Một vật vô tri trở thành nhân vật đáng sợ nhất phim gần như chỉ nhờ dựng.',
    },
    {
      film: 'Drive',
      year: 2011,
      director: 'Nicolas Winding Refn',
      scene:
        'Gã lái xe không tên giữ gương mặt lạnh, ít lời trong hầu hết mọi tình huống. Trong các cảnh bên Irene, phim để những cú máy lặng lẽ trên gương mặt gần như bất động của gã xen với ánh nhìn của cô, phủ nhạc synth.',
      why: 'Đây là một cách đọc phê bình hơn là ý đồ được nhà làm phim tuyên bố: nhiều bài phân tích cho rằng khán giả đọc ra sự dịu dàng, cô đơn hay đe doạ trên cùng một gương mặt tuỳ điều được đặt cạnh nó và bản nhạc đi kèm. Theo cách đọc ấy, lối diễn tối giản của Ryan Gosling đứng được vì dựng và âm nhạc gánh phần lớn việc biểu cảm.',
    },
  ],
  history:
    'Lev Kuleshov là một trong những người thầy đầu tiên gắn với trường điện ảnh quốc gia ở Moskva (nay là VGIK), thành lập năm 1919. Những năm nội chiến, phim nhựa mới khan hiếm, nên xưởng thực nghiệm của ông học dựng bằng cách cắt ghép lại phim có sẵn, trong đó có phim của D. W. Griffith. Khoảng 1918–1921 (các nguồn ghi khác nhau), Kuleshov thực hiện thí nghiệm nổi tiếng với cận cảnh Ivan Mozzhukhin, ngôi sao điện ảnh Nga trước cách mạng. Cùng thời kỳ, ông làm thí nghiệm "địa lý sáng tạo", ghép những cú máy quay ở nhiều nơi thành một không gian tưởng tượng liền mạch.\n\nĐoạn phim gốc đã thất lạc. Những gì ta biết chủ yếu đến từ lời kể của Kuleshov và học trò ông là Vsevolod Pudovkin, và các lời kể không khớp nhau hoàn toàn. Dù vậy, ý tưởng trở thành nền móng cho lý thuyết [[soviet-montage|montage Xô viết]]: nếu nghĩa sinh ra từ việc nối các cú máy, thì dựng là hành vi sáng tạo trung tâm của điện ảnh.\n\nỞ phương Tây, [[alfred-hitchcock|Hitchcock]] là người phổ biến hiệu ứng rộng rãi nhất: ông giải thích nó trong các cuộc trò chuyện với Truffaut và trong một cuộc phỏng vấn truyền hình năm 1964, với ví dụ chính ông mỉm cười sau khi nhìn một người mẹ bế con, rồi sau khi nhìn một cô gái mặc bikini. Từ thập niên 1990, các nhà tâm lý học thử tái hiện thí nghiệm: một số nghiên cứu không thấy hiệu ứng rõ, một số khác, trong đó có một nghiên cứu chụp não năm 2006, xác nhận hiệu ứng có thật nhưng khiêm tốn hơn huyền thoại.',
  milestones: [
    { year: 'khoảng 1918–1921', text: 'Kuleshov nối cận cảnh Ivan Mozzhukhin với các hình ảnh khác nhau; khán giả đọc ra những cảm xúc khác nhau trên cùng một gương mặt.' },
    { year: '1920s', text: 'Pudovkin mô tả thí nghiệm trong các bài viết về kỹ thuật phim, đưa nó tới độc giả quốc tế qua các bản dịch.' },
    { year: '1954', text: 'Rear Window của Hitchcock xây cả bộ phim trên chuỗi nhìn, thấy, phản ứng.' },
    { year: '1964', text: 'Hitchcock giải thích hiệu ứng trên truyền hình bằng ví dụ người mẹ bế con và cô gái mặc bikini.' },
    { year: '1992', text: 'Một nghiên cứu tái hiện thí nghiệm không tìm thấy hiệu ứng rõ ràng, khơi lại tranh luận về giai thoại gốc.' },
    { year: '2006', text: 'Một nghiên cứu chụp cộng hưởng từ chức năng cho thấy ngữ cảnh hình ảnh thực sự làm lệch cách người xem đánh giá cảm xúc trên gương mặt.' },
  ],
  artistry:
    'Hiệu ứng Kuleshov là một trong những ý tưởng có sức ảnh hưởng lớn nhất trong lịch sử điện ảnh, dù bằng chứng gốc đã mất. Nó giải thích vì sao cú cắt có quyền năng: khán giả không thụ động nhận hình ảnh mà chủ động nối chúng thành câu chuyện, và dựng phim là nghệ thuật điều khiển sự chủ động ấy. Nó cũng thay đổi cách nghĩ về diễn xuất điện ảnh: những đạo diễn khác nhau như Bresson và Hitchcock đều coi sự tiết chế trên gương mặt là thế mạnh, vì nó chừa chỗ cho dựng và cho khán giả.\n\nGiới hạn của nó nằm ở việc bị phóng đại. Nghiên cứu hiện đại cho thấy ngữ cảnh làm lệch cách ta đọc cảm xúc, nhưng không biến một gương mặt rỗng thành màn diễn hoàn hảo. Một mặt ít được nói tới là tính thao túng: cùng nguyên lý ấy cho phép bản tin và phim tuyên truyền gán cho người được quay những cảm xúc họ không có. Hiểu hiệu ứng Kuleshov vì thế là hiểu cả sức mạnh lẫn trách nhiệm của người dựng.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 1 },
  moods: ['subjectivity', 'mystery', 'tension', 'intimacy'],
  related: [
    { id: 'eyeline-match', note: 'Ứng dụng trực tiếp: cú máy nhìn và cú máy thấy nối nhau để khán giả hiểu quan hệ và cảm xúc.' },
    { id: 'reaction-shot', note: 'Chất liệu chính của hiệu ứng: gương mặt phản ứng nhận nghĩa từ điều nó đang phản ứng.' },
    { id: 'montage', note: 'Hiệu ứng là nền móng thực nghiệm cho lý thuyết montage Xô viết.' },
    { id: 'point-of-view', note: 'Chuỗi gương mặt, điểm nhìn, gương mặt là dạng phổ biến nhất của hiệu ứng.' },
    { id: 'shot-reverse-shot', note: 'Trong đối thoại, phản ứng của người nghe được đọc qua câu nói vừa đặt trước nó.' },
    { id: 'standard-cut', note: 'Mọi cú cắt thẳng đều chịu hiệu ứng này: cú trước và cú sau quyết định nghĩa của nhau.' },
  ],
  references: [
    { title: 'Kuleshov on Film', author: 'Lev Kuleshov, Ronald Levaco biên tập', year: 1974, kind: 'book', note: 'Tuyển tập bài viết của Kuleshov bằng tiếng Anh.' },
    { title: 'Film Technique and Film Acting', author: 'Vsevolod Pudovkin', kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book' },
    { title: 'Kuleshov effect', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Kuleshov_effect' },
  ],
} satisfies Technique;
