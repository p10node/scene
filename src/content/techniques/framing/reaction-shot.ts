import type { Technique } from '../../types';

export default {
  id: 'reaction-shot',
  category: 'framing',
  name: 'Reaction Shot',
  nameVi: 'Cảnh phản ứng',
  aliases: ['Reaction', 'Reaction cut', 'Noddy (phỏng vấn truyền hình)'],
  tagline: 'Máy rời khỏi người đang nói hay sự việc đang diễn ra để nhìn vào gương mặt người chứng kiến nó.',
  definition:
    'Reaction shot (cảnh phản ứng) là khung hình cho thấy một nhân vật đáp lại điều vừa xảy ra: một câu thoại, một tin dữ, một cảnh tượng nằm ngoài khung hoặc ở cú máy trước. Thường đó là cận cảnh hoặc trung cận gương mặt người nghe, người nhìn, đặt ngay sau hành động gây ra phản ứng, có khi chen giữa câu thoại của người khác. Cảnh này có thể chỉ dài nửa giây, một cái chớp mắt, hoặc kéo dài hàng chục giây khi phản ứng chính là nội dung của cảnh.\n\nCảnh phản ứng khác [[point-of-view]]: POV cho thấy điều nhân vật nhìn, còn cảnh phản ứng cho thấy chính nhân vật đang nhìn. Nó là một dạng đặc biệt của [[cutaway]], nhưng không rời khỏi sự việc mà quay về phía người bị sự việc tác động. Trong cấu trúc [[shot-reverse-shot]], mọi khung của người nghe đều là cảnh phản ứng, và nhiều khi phần hay nhất của một câu thoại nằm trên gương mặt người nghe nó.',
  purpose: [
    'Cho khán giả biết phải cảm thấy gì: gương mặt người chứng kiến là thước đo cảm xúc; cùng một sự việc, phản ứng kinh hãi hay thích thú quyết định cách ta đọc nó.',
    'Tạo nghĩa bằng ghép nối: theo [[kuleshov-effect|hiệu ứng Kuleshov]], một gương mặt trung tính đặt cạnh những hình ảnh khác nhau sẽ được đọc thành những cảm xúc khác nhau; phản ứng là nửa còn lại của câu.',
    'Trì hoãn và gây tò mò: cho thấy phản ứng trước rồi mới cho thấy nguyên nhân khiến khán giả nóng lòng muốn nhìn điều nhân vật đang nhìn.',
    'Gây cười: rất nhiều tiếng cười đến từ người đứng cạnh trò hề, từ cái nhìn sững sờ hay cú quay lại nhìn lần hai, hơn là từ chính trò hề.',
    'Dồn trọng tâm sang người chịu tác động: khi người nói ít quan trọng hơn người nghe, cảnh phản ứng chuyển câu chuyện sang nhân vật đang thay đổi.',
  ],
  whenToUse: [
    'Khi một câu thoại là tin dữ, lời thú nhận hay lời buộc tội: thứ khán giả cần thấy là gương mặt người nhận nó.',
    'Trước một cảnh tượng lớn như quái vật, kỳ quan, thảm hoạ, để dựng kỳ vọng rồi mới phát lộ.',
    'Cảnh hài: giữ máy trên người chứng kiến sự lố bịch thay vì trên kẻ gây ra nó.',
    'Cảnh thoại dài cần nhịp: chen phản ứng để rút gọn câu, nối hai lượt diễn hoặc giấu lỗi liên tục.',
    'Không nên dùng khi muốn khán giả tự phán xét: phản ứng của nhân vật áp sẵn một cách hiểu và có thể làm sự kiện mất sức nặng.',
  ],
  howTo: [
    'Quay phản ứng như một phần diễn thật: cho diễn viên đối diện đọc thoại ngoài khung với đầy đủ giọng và nhịp, không để trợ lý đọc khô; phản ứng thật cần kích thích thật.',
    'Cỡ cảnh cận hoặc trung cận, ống 50–100mm (Super 35), máy ngang tầm mắt, cách diễn viên khoảng 1–2 m. Hướng nhìn phải khớp vị trí nguồn kích thích ngoài khung theo nguyên tắc [[eyeline-match]].',
    'Để máy chạy lâu: bấm máy trước khi kích thích tới và giữ thêm vài giây sau đó, để phòng dựng có cả lúc phản ứng chớm lên lẫn lúc nó lắng xuống.',
    'Quay thêm một bộ phản ứng trung tính như gật đầu, chớp mắt, nhìn xuống, để nhà dựng dùng làm chỗ nối khi cần rút gọn câu thoại.',
    'Có hai máy thì quay chéo đồng thời người nói và người nghe để giữ phản ứng tự phát; phim tài liệu và talk show thường dành riêng một máy để săn phản ứng.',
    'Ở bàn dựng, chọn thời điểm cắt: sang người nghe ngay giữa câu khi ý câu đã rõ; giữ trên người nghe qua cả câu kế tiếp nếu phản ứng quan trọng hơn lời.',
    'Phương án ít tiền: quay hết phía người nói rồi dời máy sang phía người nghe với cùng sơ đồ ánh sáng; quay bổ sung phản ứng cuối buổi khi diễn viên đã thấm nhịp cảnh.',
  ],
  pitfalls: [
    'Phản ứng diễn quá: gương mặt nhăn nhó giải thích điều khán giả đã hiểu. Phản ứng tốt thường là thay đổi nhỏ như nhịp thở, ánh mắt, một cái nuốt khan.',
    'Lệch hướng nhìn: nhân vật nhìn sai phía hoặc sai độ cao so với vật được nhìn, phá vỡ ảo giác hai cú máy chung một không gian.',
    'Lạm dụng để vá dựng: chen phản ứng sau mỗi câu làm cảnh vụn và chậm, khán giả nhận ra khi phản ứng không khớp nhịp cảm xúc.',
    'Phản ứng lấy từ lượt quay khác mà ánh sáng, tóc, trang phục không khớp. Ghi chép script supervisor kỹ cho mọi đoạn phản ứng quay rời.',
    'Phản ứng làm giảm cú sốc: cho thấy gương mặt kinh hoàng trước khi khán giả kịp tự kinh hoàng có thể biến sự kiện thành minh hoạ.',
  ],
  specs: [
    { label: 'Cỡ cảnh', value: 'Cận cảnh hoặc trung cận gương mặt' },
    { label: 'Ống kính', value: '50–100mm (Super 35), máy ngang tầm mắt' },
    { label: 'Thời lượng', value: 'Nửa giây đến 3 giây; hàng chục giây khi phản ứng là trọng tâm' },
    { label: 'Vị trí trong chuỗi', value: 'Ngay sau, hoặc ngay trước, cú máy chứa nguyên nhân' },
  ],
  variants: [
    {
      name: 'Phản ứng chen',
      text: 'Một nhịp ngắn chèn giữa câu thoại của người khác. Đây là kiểu phổ biến nhất, vừa cho khán giả thông tin vừa cho nhà dựng chỗ cắt.',
    },
    {
      name: 'Phản ứng kéo dài',
      text: 'Máy ở lại trên một gương mặt suốt nhiều giây, có khi cả phút, để khán giả theo dõi cảm xúc biến đổi. Cảnh kết của Portrait of a Lady on Fire là ví dụ tiêu biểu.',
    },
    {
      name: 'Phản ứng trước cảnh tượng',
      text: 'Gương mặt sững sờ ngước nhìn trước khi phim cho thấy thứ khiến họ sững sờ. Nhà làm video essay Kevin B. Lee gọi kiểu khung này trong phim Spielberg là "Spielberg face".',
    },
    {
      name: 'Double take',
      text: 'Nhân vật nhìn qua, quay đi, rồi giật mình nhìn lại. Mô thức hài kinh điển từ thời phim câm và phim nói sơ kỳ.',
    },
    {
      name: 'Noddy',
      text: 'Trong phỏng vấn truyền hình một máy, phóng viên được quay riêng cảnh gật đầu, lắng nghe sau buổi phỏng vấn để chèn vào che chỗ cắt câu trả lời.',
    },
    {
      name: 'Phản ứng tập thể',
      text: 'Đám đông, khán giả, bồi thẩm đoàn cùng đáp lại một sự kiện; dùng để đo quy mô tác động của nó lên cả một cộng đồng.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Quay phim: Rudolph Maté',
      scene:
        'Phiên toà xét xử Jeanne: các thẩm phán tra hỏi dồn dập, phim cắt liên tục giữa những gương mặt chất vấn và gương mặt Jeanne (Renée Falconetti) ở cận cảnh, mắt ngước lên, gần như không trang điểm.',
      why: 'Phim câm và được xây gần như hoàn toàn bằng cận cảnh, nên mỗi câu hỏi chỉ thành sự kiện khi ta thấy nó chạm vào Jeanne. Phản ứng của cô là nơi bộ phim thực sự diễn ra.',
    },
    {
      film: 'Late Spring',
      year: 1949,
      director: 'Yasujirō Ozu',
      craft: 'Quay phim: Yūharu Atsuta',
      scene:
        'Noriko cùng cha đi xem kịch Noh. Cô nhận ra cha khẽ cúi chào bà Miwa ngồi ở hàng ghế khác; phim cắt qua lại giữa sân khấu, bà Miwa, người cha và gương mặt Noriko đang trĩu xuống.',
      why: 'Không một lời thoại, chuỗi phản ứng cho thấy trọn nỗi sợ mất cha và cơn ghen của Noriko. Ozu để gương mặt Hara Setsuko gánh toàn bộ phần kịch tính của cảnh.',
    },
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene:
        'Jeff ngồi xe lăn bên cửa sổ, nhìn sang các căn hộ đối diện. Phim lặp đi lặp lại một mô thức: gương mặt Jeff, điều anh thấy, rồi gương mặt Jeff đáp lại, lúc thích thú, lúc nghi ngờ, rồi hoảng sợ.',
      why: 'Hitchcock giải thích với Truffaut rằng cấu trúc này chính là bài học Kuleshov: ý nghĩa của những gì diễn ra bên kia sân do phản ứng của Jeff quyết định. Khán giả thành đồng phạm nhìn trộm cùng anh.',
    },
    {
      film: 'Jurassic Park',
      year: 1993,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Dean Cundey',
      scene:
        'Trên xe jeep, Alan Grant chợt thấy gì đó, chậm rãi tháo kính râm rồi đứng bật dậy. Phim giữ trên gương mặt anh và Ellie Sattler một lúc rồi mới cho thấy con khủng long cổ dài đang vươn lên ăn lá.',
      why: 'Sự kinh ngạc của hai nhà cổ sinh vật học được trao cho khán giả trước khi hình ảnh kỹ xảo xuất hiện, nên con khủng long đến như lời đáp cho một kỳ vọng đã được dựng sẵn.',
    },
    {
      film: 'Portrait of a Lady on Fire',
      year: 2019,
      director: 'Céline Sciamma',
      craft: 'Quay phim: Claire Mathon',
      scene:
        'Cảnh kết: Marianne nhìn thấy Héloïse ở phía bên kia khán phòng trong một buổi hoà nhạc. Máy giữ một cận cảnh dài trên gương mặt Héloïse khi chương "Mùa hạ" của Vivaldi vang lên, cô khóc rồi như mỉm cười.',
      why: 'Héloïse không biết mình đang bị nhìn, và toàn bộ mối tình được kể lại trên một gương mặt đáp lại âm nhạc. Phim khép lại bằng một cảnh phản ứng mà không cần cắt ngược về nguyên nhân.',
    },
  ],
  history:
    'Nền tảng lý thuyết của cảnh phản ứng thường được truy về thí nghiệm của Lev Kuleshov ở Moskva khoảng 1918–1921: cùng một cận cảnh gương mặt không biểu cảm của diễn viên Ivan Mosjoukine được ghép với một bát súp, một đứa trẻ trong quan tài và một người phụ nữ, và khán giả được kể là đã khen diễn xuất tinh tế ở cả ba. Thí nghiệm chủ yếu được biết qua lời thuật của Kuleshov và Pudovkin, phim gốc không còn, nhưng bài học của nó thành nền móng của [[soviet-montage|trường phái montage Xô viết]]: nghĩa của gương mặt do cú cắt quyết định.\n\nTrong phim Mỹ, việc cắt sang người nghe đã có từ thập niên 1910 và trở thành chuẩn mực khi phim có tiếng làm cảnh thoại dài ra. Hệ thống coverage của Hollywood cổ điển luôn quay riêng phía người nghe, và nhà dựng dùng phản ứng vừa để kể vừa để điều khiển nhịp. Phim hài từ thời câm đã biến phản ứng thành tiết mục, từ cái nhìn sững sờ tới cú quay lại nhìn lần hai.\n\nTruyền hình nhân rộng kỹ thuật này. Hệ thống ba máy phim mà Karl Freund dựng cho I Love Lucy (1951) thu được phản ứng trong cùng một lượt diễn; phỏng vấn tin tức một máy sinh ra "noddy". Từ thập niên 1970, [[steven-spielberg|Spielberg]] biến gương mặt ngước nhìn kinh ngạc thành chữ ký, còn truyền hình thực tế và trào lưu video "reaction" trên mạng cho thấy khán giả có thể xem phản ứng như một nội dung độc lập.',
  milestones: [
    { year: 'khoảng 1918–1921', text: 'Lev Kuleshov ghép cùng một gương mặt với những hình ảnh khác nhau, cho thấy phản ứng được đọc theo cú cắt.' },
    { year: '1928', text: 'The Passion of Joan of Arc kể một phiên toà gần như hoàn toàn bằng cận cảnh phản ứng của bị cáo và quan toà.' },
    { year: '1951', text: 'I Love Lucy quay bằng ba máy phim đồng thời trước khán giả, thu phản ứng của diễn viên trong cùng một lượt diễn.' },
    { year: '1954', text: 'Rear Window dựng cả bộ phim trên mô thức nhìn, thấy, phản ứng.' },
    { year: '1993', text: 'Jurassic Park đặt sự kinh ngạc của nhân vật trước hình ảnh kỹ xảo, kiểu khung về sau được gọi là "Spielberg face".' },
    { year: '2019', text: 'Portrait of a Lady on Fire kết phim bằng một cảnh phản ứng dài, không cắt ngược về nguyên nhân.' },
  ],
  artistry:
    'Cảnh phản ứng là nơi điện ảnh chứng minh nó không phải sân khấu được quay lại: trên sân khấu khán giả tự chọn nhìn ai, còn trong phim, người làm phim quyết định ta thấy lời nói hay thấy vết thương nó để lại. Những đạo diễn mạnh về diễn xuất, từ Dreyer tới [[yasujiro-ozu|Ozu]], hiểu rằng gương mặt đang lắng nghe thường giàu thông tin hơn gương mặt đang nói. [[alfred-hitchcock|Hitchcock]] coi chuỗi nhìn và phản ứng là đơn vị cơ bản của thứ ông gọi là điện ảnh thuần tuý.\n\nGiới hạn của nó nằm ở chỗ nó chỉ đường quá rõ. Phản ứng gắn sẵn cảm xúc cho khán giả, nên dùng dày đặc thì giống tiếng cười thu sẵn của sitcom: người xem được bảo phải cảm thấy gì thay vì tự cảm thấy. Kiểu "Spielberg face" từng bị phê bình là công thức cảm xúc dễ dãi khi bị bắt chước máy móc. Những cảnh phản ứng được nhớ lâu thường làm ngược lại: giữ gương mặt đủ lâu để cảm xúc tự biến đổi trước mắt ta, và tin rằng khán giả đọc được một thay đổi rất nhỏ.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 1 },
  moods: ['revelation', 'intimacy', 'subjectivity', 'comedy', 'tension'],
  related: [
    { id: 'kuleshov-effect', note: 'Cơ chế tâm lý phía sau: gương mặt được đọc theo hình ảnh đặt cạnh nó.' },
    { id: 'shot-reverse-shot', note: 'Cấu trúc dựng cảnh thoại; mọi khung của người nghe trong đó là một cảnh phản ứng.' },
    { id: 'point-of-view', note: 'Đi cặp: POV cho thấy điều nhân vật nhìn, cảnh phản ứng cho thấy họ đáp lại nó ra sao.' },
    { id: 'cutaway', note: 'Cảnh phản ứng là kiểu cutaway phổ biến nhất, nhưng luôn gắn với người chịu tác động của sự việc.' },
    { id: 'eyeline-match', note: 'Hướng nhìn của người phản ứng phải khớp vị trí nguồn kích thích để cú cắt liền mạch.' },
    { id: 'close-up', note: 'Cỡ cảnh thường dùng nhất cho phản ứng, đủ gần để đọc thay đổi nhỏ trên gương mặt.' },
  ],
  references: [
    { title: 'Film Technique and Film Acting', author: 'V. I. Pudovkin', kind: 'book', note: 'Pudovkin thuật lại thí nghiệm Kuleshov.' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock giải thích chuỗi nhìn và phản ứng qua Rear Window.' },
    { title: 'In the Blink of an Eye', author: 'Walter Murch', kind: 'book' },
    { title: 'Kuleshov effect', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Kuleshov_effect' },
  ],
} satisfies Technique;
