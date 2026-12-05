import type { Technique } from '../../types';

export default {
  id: 'leitmotif',
  category: 'sound',
  name: 'Leitmotif',
  nameVi: 'Chủ đề âm nhạc',
  aliases: ['Leitmotiv', 'Musical theme', 'Character theme', 'Motif chủ đạo', 'Nhạc chủ đề'],
  tagline: 'Hai nốt trầm lặp lại báo con cá mập đang tới: một mẩu nhạc gắn với nhân vật, nơi chốn hay ý tưởng, trở lại mỗi khi chúng xuất hiện.',
  definition:
    'Leitmotif (tiếng Đức, nghĩa là "motif dẫn dắt") là một chủ đề âm nhạc ngắn, dễ nhận ra, được gắn với một nhân vật, một nơi chốn, một đồ vật hay một ý tưởng, và trở lại mỗi khi đối tượng đó xuất hiện hoặc được nhắc tới. Chủ đề có thể chỉ vài nốt như hai nốt nhạc của Jaws, hoặc là một giai điệu trọn vẹn như chủ đề Shire trong The Lord of the Rings. Qua phim, nó được biến tấu: đổi nhạc cụ, đổi điệu thức, đổi nhịp, để phản ánh tình trạng của đối tượng.\n\nKhác với một bài hát chủ đề chỉ vang lên ở đầu và cuối phim, leitmotif là một hệ thống ký hiệu chạy suốt câu chuyện. Nó thường thuộc [[non-diegetic-sound|nhạc ngoài truyện]], nhưng cũng có thể nằm trong truyện, như tiếng huýt sáo của kẻ sát nhân trong M hay tiếng harmonica trong Once Upon a Time in the West. Sức mạnh của nó đến từ trí nhớ: sau vài lần lặp, chỉ vài nốt là khán giả biết ai sắp xuất hiện, kể cả khi hình chưa cho thấy.',
  purpose: [
    'Định danh tức thì: khán giả nhận ra nhân vật hay mối nguy qua tai trước cả khi thấy, kể cả khi nó còn ở ngoài khung.',
    'Tạo mạch liên kết dài: chủ đề trở lại nối các cảnh cách nhau hàng giờ, biến bộ phim, thậm chí cả loạt phim, thành một kiến trúc thống nhất.',
    'Kể sự biến đổi: một chủ đề hùng tráng chơi lại chậm, ở giọng thứ, bằng một nhạc cụ đơn độc cho thấy nhân vật đã mất mát, sa ngã hay trưởng thành.',
    'Gieo dự cảm: chủ đề vang lên khi đối tượng vắng mặt báo hiệu nó đang đến gần; giữ chủ đề lại thì tạo được bất ngờ.',
    'Gắn ký ức cảm xúc: khi chủ đề trở lại ở cao trào, nó mang theo mọi cảm xúc tích tụ từ những lần trước và nhân lên tác động.',
  ],
  whenToUse: [
    'Phim sử thi, phiêu lưu, kỳ ảo có nhiều nhân vật, phe phái và hành trình dài cần sợi chỉ âm nhạc để khán giả bám theo.',
    'Phim có một mối đe doạ thường trực nhưng ít lộ diện: chủ đề thay cho sự hiện diện của nó.',
    'Loạt phim, thương hiệu cần bản sắc âm nhạc xuyên suốt nhiều phần.',
    'Câu chuyện xoay quanh một ký ức hay một bí mật, để chủ đề trở lại đúng lúc bí mật được hé lộ.',
    'Không nên gắn chủ đề cho mọi nhân vật trong một phim nhỏ, nhịp nhanh: quá nhiều motif biến nhạc thành tấm bản đồ khó đọc hoặc thành biển chỉ dẫn máy móc.',
  ],
  howTo: [
    'Ngay từ buổi spotting, đạo diễn và nhà soạn nhạc lập danh sách đối tượng cần chủ đề: nhân vật chính, phản diện, nơi chốn, ý tưởng trung tâm. Ít mà rõ tốt hơn nhiều mà lẫn.',
    'Viết chủ đề ngắn, có đường nét giai điệu hoặc tiết tấu dễ nhận (từ vài nốt đến vài ô nhịp), nhận ra được cả khi chỉ nghe nửa đầu hoặc khi chơi bằng một nhạc cụ duy nhất.',
    'Giới thiệu chủ đề rõ ràng ở lần đầu đối tượng xuất hiện, trong một khoảng ít thoại, để khán giả kịp ghi nhớ; những lần sau có thể chỉ trích một đoạn.',
    'Lập bản đồ biến tấu theo diễn biến kịch: đổi nhạc cụ (kèn đồng hùng tráng sang sáo đơn độc), đổi điệu thức trưởng sang thứ, đổi tempo, hoà âm lại, hoặc ghép hai chủ đề khi hai nhân vật gặp nhau.',
    'Music editor đánh dấu trên cue sheet những vị trí chủ đề trở lại theo timecode, để kiểm soát tần suất và tránh lặp quá dày.',
    'Ở phòng mix, cân mức sao cho chủ đề rõ ở lần giới thiệu và ở cao trào, chìm hơn ở những lần gợi nhắc dưới thoại; có thể để vài nốt của chủ đề lẩn trong nền âm thanh.',
    'Ít tiền: một chủ đề đơn giản chơi bằng piano, guitar hay một nhạc cụ đặc trưng, lặp lại có tính toán, đã đủ tạo bản sắc mà không cần dàn nhạc.',
  ],
  pitfalls: [
    'Chủ đề quá phức tạp hoặc quá giống nhau giữa các nhân vật khiến khán giả không phân biệt được. Giữ đường nét khác biệt về tiết tấu và quãng.',
    'Lặp nguyên văn quá nhiều lần làm chủ đề nhàm và máy móc. Biến tấu hoặc chỉ trích một đoạn.',
    'Dùng chủ đề như biển tên, vang lên mỗi lần nhân vật xuất hiện dù cảnh không cần: nhạc thành ký hiệu thay vì cảm xúc.',
    'Giới thiệu chủ đề trong cảnh quá ồn hoặc dưới thoại dày đặc nên khán giả không ghi nhớ được, khiến các lần trở lại mất tác dụng.',
  ],
  specs: [
    { label: 'Độ dài chủ đề', value: 'Từ 2 nốt tới vài ô nhịp' },
    { label: 'Biến tấu thường dùng', value: 'Đổi nhạc cụ, điệu thức, tempo, hoà âm' },
    { label: 'Số chủ đề', value: 'Phim thường 2–6; sử thi nhiều phần có thể hàng chục' },
    { label: 'Tài liệu theo dõi', value: 'Cue sheet ghi vị trí chủ đề theo timecode' },
  ],
  variants: [
    {
      name: 'Chủ đề nhân vật',
      text: 'Gắn với một người, như Imperial March của Darth Vader hay tiếng harmonica của nhân vật Harmonica trong Once Upon a Time in the West.',
    },
    {
      name: 'Chủ đề nơi chốn',
      text: 'Gắn với một không gian, như chủ đề Shire trong The Lord of the Rings hay Tara\'s Theme trong Gone with the Wind.',
    },
    {
      name: 'Chủ đề ý tưởng',
      text: 'Gắn với một khái niệm trừu tượng như Thần lực trong Star Wars hay quyền năng của chiếc nhẫn trong The Lord of the Rings.',
    },
    {
      name: 'Chủ đề trong truyện',
      text: 'Leitmotif có nguồn trong thế giới phim: nhân vật huýt sáo, hát, chơi nhạc cụ. Nhân vật khác cũng có thể nghe và nhận ra nó.',
    },
    {
      name: 'Âm hình lặp (ostinato)',
      text: 'Một motif tiết tấu lặp đi lặp lại thay vì một giai điệu, như hai nốt của Jaws; tạo áp lực tăng dần hơn là cảm xúc trữ tình.',
    },
  ],
  examples: [
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      scene:
        'Kẻ sát hại trẻ em Hans Beckert huýt sáo giai điệu "In the Hall of the Mountain King" của Edvard Grieg mỗi khi cơn thôi thúc nổi lên. Một người bán bóng bay mù nhận ra tiếng huýt sáo ấy và giúp truy ra hắn.',
      why: 'Giai điệu là leitmotif nằm trong truyện: khán giả nghe nó như dấu hiệu của hiểm hoạ, còn các nhân vật trong phim dùng nó để nhận diện kẻ giết người. Âm nhạc trở thành manh mối điều tra.',
    },
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Nhạc: Bernard Herrmann',
      scene:
        'Judy bước ra từ phòng tắm trong ánh đèn neon xanh, đã được Scottie biến thành hình ảnh của Madeleine. Chủ đề tình yêu gắn với Madeleine dâng lên trọn vẹn, đầy chất Wagner.',
      why: 'Chủ đề đã được gieo từ những lần Scottie theo dõi Madeleine, nên khi nó trở lại ở đây, khán giả cảm được nỗi ám ảnh của anh lên tới đỉnh. Herrmann mượn tinh thần Tristan und Isolde của Wagner, mẫu mực của leitmotif về tình yêu và cái chết.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      director: 'Sergio Leone',
      craft: 'Nhạc: Ennio Morricone',
      scene:
        'Người đàn ông bí ẩn được gọi là Harmonica luôn xuất hiện cùng tiếng harmonica rít lên chói tai. Chỉ đến trận đấu súng cuối cùng với Frank, hồi tưởng mới cho thấy nguồn gốc của âm thanh ấy.',
      why: 'Mỗi nhân vật chính có chủ đề riêng của Morricone, và chủ đề của Harmonica là một bí mật được giải mã dần. Khi hồi tưởng hé lộ, tiếng harmonica từ ám ảnh trở thành lời buộc tội, biến âm nhạc thành chìa khoá của cả câu chuyện.',
    },
    {
      film: 'Jaws',
      year: 1975,
      director: 'Steven Spielberg',
      craft: 'Nhạc: John Williams',
      scene:
        'Hai nốt trầm của dàn dây lặp lại, nhanh dần, trên những cú máy dưới nước từ góc nhìn của con cá mập đang tiến tới nạn nhân.',
      why: 'Mô hình cá mập máy thường xuyên hỏng nên con vật ít xuất hiện; âm nhạc thay nó hiện diện. Chủ đề gắn chặt với mối nguy đến mức chỉ hai nốt cũng đủ gây sợ, và nhịp nhanh dần cho khán giả biết con vật đang lại gần.',
    },
    {
      film: 'The Lord of the Rings: The Fellowship of the Ring',
      year: 2001,
      director: 'Peter Jackson',
      craft: 'Nhạc: Howard Shore',
      scene:
        'Chủ đề Shire với sáo và dàn dây mộc mạc gắn với quê hương của người Hobbit. Suốt ba phim, nó trở lại ở những khoảnh khắc Frodo và Sam nhớ nhà, có khi chỉ còn vài nốt mong manh giữa vùng đất hoang tàn.',
      why: 'Shore xây dựng một hệ thống chủ đề dày đặc cho các dân tộc, nơi chốn và chiếc nhẫn, biến tấu theo diễn biến. Chủ đề Shire mang theo ý niệm về điều các nhân vật chiến đấu để bảo vệ, nên mỗi lần trở lại lại nặng hơn.',
    },
  ],
  history:
    'Ý tưởng gắn một mẩu nhạc với một nhân vật đã có trong opera đầu thế kỷ 19, nhưng Richard Wagner là người biến nó thành nguyên lý kết cấu, đặc biệt trong bộ bốn vở Der Ring des Nibelungen, công diễn trọn vẹn lần đầu ở Bayreuth năm 1876. Bản thân Wagner ít dùng từ "Leitmotiv"; thuật ngữ được những người bình giải âm nhạc của ông, như Hans von Wolzogen, phổ biến.\n\nNhạc đệm phim câm vay mượn kỹ thuật này: các bảng gợi ý nhạc và phần nhạc biên soạn cho dàn nhạc gắn giai điệu với nhân vật để người xem dễ theo dõi. Khi phim có tiếng, những nhà soạn nhạc được đào tạo trong truyền thống hậu lãng mạn châu Âu như Max Steiner và Erich Wolfgang Korngold đưa leitmotif thành xương sống của nhạc phim [[classical-hollywood|Hollywood cổ điển]]: Steiner trong King Kong (1933) và Gone with the Wind (1939), Korngold trong The Adventures of Robin Hood (1938).\n\nThập niên 1950 và 1960, jazz và ca khúc pop khiến lối viết theo leitmotif thưa đi, dù Bernard Herrmann hay Ennio Morricone vẫn khai thác nó theo cách riêng, Morricone trong các phim viễn tây của [[sergio-leone|Sergio Leone]]. John Williams hồi sinh leitmotif kiểu Wagner với Jaws (1975) và đặc biệt là loạt Star Wars từ năm 1977. Đầu thế kỷ 21, Howard Shore xây dựng cho bộ ba The Lord of the Rings một trong những hệ thống chủ đề đồ sộ nhất của nhạc phim.',
  milestones: [
    { year: '1876', text: 'Bộ Der Ring des Nibelungen của Wagner công diễn trọn vẹn ở Bayreuth, mẫu mực của kỹ thuật leitmotif.' },
    { year: '1931', text: 'M của Fritz Lang dùng tiếng huýt sáo của kẻ sát nhân như một leitmotif nằm trong truyện.' },
    { year: '1939', text: 'Gone with the Wind với Tara\'s Theme của Max Steiner, chủ đề nơi chốn nổi tiếng nhất của Hollywood cổ điển.' },
    { year: '1968', text: 'Once Upon a Time in the West gắn mỗi nhân vật chính với một chủ đề riêng do Ennio Morricone viết.' },
    { year: '1977', text: 'Star Wars mở đầu hệ thống leitmotif của John Williams; Imperial March ra đời ba năm sau trong The Empire Strikes Back.' },
    { year: '2001–2003', text: 'Howard Shore viết hệ thống chủ đề dày đặc cho bộ ba The Lord of the Rings.' },
  ],
  artistry:
    'Leitmotif là cầu nối giữa nhạc phim và truyền thống opera, công cụ giúp nhạc phim kể chuyện chứ không chỉ tô điểm. Những chủ đề hay nhất, như hai nốt của Jaws, tiếng harmonica của Morricone hay Imperial March, sống lâu hơn cả bộ phim và trở thành ký hiệu văn hoá mà người chưa xem phim cũng nhận ra.\n\nNgay từ năm 1947, Theodor Adorno và Hanns Eisler trong Composing for the Films đã chê lối dùng leitmotif ở Hollywood: nhạc bị biến thành tấm biển tên dán lên nhân vật, lặp đi lặp lại mà không phát triển như trong opera. Lời phê bình vẫn đúng với nhiều phim thương mại hiện nay, nơi chủ đề vang lên máy móc mỗi lần nhân vật bước vào. Leitmotif chỉ đạt tầm nghệ thuật khi nó biến đổi cùng câu chuyện, khi lần trở lại cuối cùng mang một nghĩa khác hẳn lần đầu.',
  ratings: { difficulty: 4, impact: 5, ubiquity: 4, cost: 4 },
  moods: ['tension', 'awe', 'romance', 'nostalgia', 'dread'],
  related: [
    { id: 'non-diegetic-sound', note: 'Leitmotif thường là nhạc ngoài truyện, kỹ thuật sáng tác chủ lực của nhạc nền.' },
    { id: 'diegetic-sound', note: 'Khi chủ đề được nhân vật huýt sáo, hát hay chơi, nó trở thành leitmotif nằm trong truyện.' },
    { id: 'offscreen-sound', note: 'Chủ đề vang lên khi đối tượng chưa vào khung hoạt động như một âm thanh báo trước sự hiện diện.' },
    { id: 'contrapuntal-sound', note: 'Một chủ đề quen thuộc đặt vào hoàn cảnh trái ngược có thể tạo hiệu ứng mỉa mai.' },
    { id: 'sound-bridge', note: 'Chủ đề kéo dài qua cú cắt thường được dùng làm cầu nối giữa các cảnh.' },
  ],
  references: [
    { title: 'Composing for the Films', author: 'Theodor W. Adorno, Hanns Eisler', year: 1947, kind: 'book', note: 'Phê phán lối dùng leitmotif trong nhạc phim Hollywood.' },
    { title: 'Unheard Melodies: Narrative Film Music', author: 'Claudia Gorbman', year: 1987, kind: 'book' },
    { title: 'The Music of The Lord of the Rings Films', author: 'Doug Adams', year: 2010, kind: 'book', note: 'Phân tích hệ thống chủ đề của Howard Shore.' },
    { title: 'Leitmotif', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Leitmotif' },
  ],
} satisfies Technique;
