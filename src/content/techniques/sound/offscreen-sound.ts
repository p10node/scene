import type { Technique } from '../../types';

export default {
  id: 'offscreen-sound',
  category: 'sound',
  name: 'Offscreen Sound',
  nameVi: 'Âm thanh ngoài khung hình',
  abbr: 'O.S.',
  aliases: ['Off-screen sound', 'Acousmatic sound', 'Hors-champ sonore', 'Âm thanh ngoài khung', 'Âm thanh ngoài hình'],
  tagline: 'Tiếng bước chân sau cánh cửa đóng, tiếng gọi vọng xuống cầu thang: nguồn âm có thật trong truyện nhưng khung hình không cho thấy.',
  definition:
    'Âm thanh ngoài khung hình (offscreen sound) là âm thanh nội cảnh có nguồn nằm ngoài khung hình hiện tại: một nhân vật chưa xuất hiện đang nói, tiếng xe ngoài cửa sổ, tiếng động ở phòng bên. Nguồn âm thuộc về thế giới truyện và nhân vật nghe thấy, chỉ là máy quay không cho ta thấy nó. Trên kịch bản, lời thoại kiểu này được đánh dấu O.S. (off-screen), phân biệt với V.O. của [[voice-over|lời dẫn]], vốn không phát ra từ không gian của cảnh.\n\nMichel Chion gọi âm thanh nghe thấy mà không thấy nguồn là âm thanh "acousmatic", mượn từ nhà soạn nhạc Pierre Schaeffer. Khi một giọng nói vô hình kéo dài và có quyền năng đối với câu chuyện, Chion gọi nó là acousmêtre. Âm thanh ngoài khung khác [[non-diegetic-sound|âm thanh ngoài truyện]] ở chỗ nó có nguồn thật trong truyện: máy chỉ cần lia sang là có thể thấy. Chính khả năng được nhìn thấy, mà chưa được nhìn thấy, tạo ra sức hút.',
  purpose: [
    'Mở rộng không gian: vài âm thanh ngoài khung khiến một bối cảnh nhỏ như nằm giữa cả một thành phố, một chiến trường, một khu rừng mà không phải quay chúng.',
    'Gây tò mò và hồi hộp: khán giả nghe thấy mối nguy trước khi thấy nó, trí tưởng tượng tự lấp chỗ trống và thường đáng sợ hơn bất cứ hình ảnh nào.',
    'Giữ khán giả ở điểm nghe của nhân vật: ta chỉ biết những gì nhân vật nghe được qua bức tường, qua cánh cửa, đúng như họ.',
    'Tạo quyền lực cho nhân vật vô hình: giọng nói không có thân thể dường như ở khắp nơi và biết mọi thứ, cho đến khi bị lộ diện.',
    'Tiết kiệm và tinh tế: thay vì dàn dựng một vụ nổ hay một vụ ẩu đả, phim để nó xảy ra ngoài hình và tập trung vào phản ứng của nhân vật.',
  ],
  whenToUse: [
    'Kinh dị, giật gân: tiếng động trong bóng tối, sau cánh cửa, trên gác mái trước khi hé lộ nguồn.',
    'Cảnh cần bối cảnh lớn nhưng ngân sách nhỏ: tiếng đám đông, xe cộ, máy bay, chiến sự đặt ngoài hình.',
    'Khi phản ứng của nhân vật quan trọng hơn sự kiện: giữ máy trên gương mặt người nghe trong lúc điều tồi tệ xảy ra ngoài khung.',
    'Báo trước một nhân vật sắp bước vào: giọng nói hoặc bước chân đi trước hình ảnh vài giây.',
    'Không nên giấu nguồn âm mãi khi câu chuyện cần khán giả hiểu rõ sự việc: bí ẩn kéo dài không có phần thưởng sẽ thành bực bội.',
  ],
  howTo: [
    'Ở khâu kịch bản và phân cảnh, đánh dấu O.S. cho thoại và ghi rõ các nguồn âm cần nghe mà không thấy. Quyết định sớm cái gì chỉ tồn tại bằng âm thanh giúp tiết kiệm cảnh quay.',
    'Trên trường quay, cho diễn viên một kích thích thật để phản ứng: trợ lý đạo diễn gọi cue, phát tiếng qua loa nhỏ, hoặc bạn diễn đọc thoại ngoài hình. Thu riêng thoại O.S. bằng boom ở cự ly hợp với khoảng cách trong truyện.',
    'Thu wild track hoặc lấy từ thư viện cho các nguồn ngoài khung, ưu tiên bản ghi có không gian thật (thu xa, thu qua tường) thay vì bản ghi sát micro.',
    'Ở phòng mix, đặt nguồn âm theo hướng: pan về loa trái, phải hoặc kênh vòm; với Dolby Atmos có thể đặt object trên trần hoặc sau lưng khán giả. Tránh đặt tiếng ngoài khung ở kênh giữa, nơi khán giả nghe như phát từ màn hình.',
    'Mô phỏng vật cản và khoảng cách: tiếng sau tường cắt bớt âm cao bằng low-pass khoảng 800 Hz–2 kHz, giảm mức và thêm reverb của phòng bên; tiếng ngoài trời xa thêm phản xạ dài và giảm độ rõ.',
    'Tính thời điểm hé lộ: để âm thanh đi trước hình 2–10 giây rồi mới lia máy hoặc cắt sang nguồn. Khi nguồn đã lộ, chuyển âm sang onscreen, tăng độ rõ và độ gần cho khớp cỡ cảnh.',
    'Ít tiền: chỉ với stereo, pan mạnh sang một bên và lọc âm cao đã đủ tạo cảm giác "ở phía bên kia"; vài tiếng chó sủa, xe chạy, còi xa lấp đầy thế giới ngoài khung với chi phí rất nhỏ.',
  ],
  pitfalls: [
    'Tiếng ngoài khung nghe quá sạch, như thu sát micro, phá ảo giác khoảng cách. Luôn xử lý vật cản và không gian.',
    'Nguồn âm sai hướng so với ánh nhìn của nhân vật: diễn viên quay sang trái mà tiếng phát bên phải. Kiểm tra pan với hướng nhìn và quy tắc trục.',
    'Dùng tiếng ngoài khung để giải thích lộ liễu, như chiếc radio đọc đúng bản tin cốt truyện cần. Khán giả nhận ra ngay bàn tay biên kịch.',
    'Hé lộ nguồn quá sớm, hoặc thứ được hé lộ kém hơn điều khán giả tưởng tượng: cân nhắc giữ bí ẩn lâu hơn hoặc chỉ hé lộ một phần.',
  ],
  specs: [
    { label: 'Ký hiệu kịch bản', value: 'O.S. (off-screen); truyền hình đôi khi ghi O.C.' },
    { label: 'Lọc vật cản', value: 'Low-pass khoảng 800 Hz–2 kHz cho tiếng sau tường' },
    { label: 'Vị trí trong mix', value: 'Loa trái, phải, kênh vòm hoặc object Atmos' },
    { label: 'Âm đi trước hình', value: 'Thường 2–10 giây trước khi hé lộ nguồn' },
  ],
  variants: [
    {
      name: 'Ngoài khung tạm thời',
      text: 'Nguồn âm sắp hoặc vừa xuất hiện trong hình, như người đang bước vào phòng. Âm thanh dẫn đường cho cú lia máy hoặc cú cắt tiếp theo.',
    },
    {
      name: 'Ngoài khung thường trực',
      text: 'Một thế giới không bao giờ được cho thấy: chiến sự ở xa, khu trại sau bức tường, thành phố ngoài cửa sổ. Âm thanh là cách duy nhất khán giả biết về nó.',
    },
    {
      name: 'Acousmêtre',
      text: 'Nhân vật chỉ tồn tại bằng giọng nói trong phần lớn phim, như kẻ chủ mưu trong The Testament of Dr. Mabuse (1933) hay bà mẹ trong Psycho. Quyền năng của họ sụp đổ khi giọng nói gắn vào một thân thể.',
    },
    {
      name: 'Âm thanh qua thiết bị',
      text: 'Giọng nói qua điện thoại, bộ đàm, máy ghi âm: người nói ở xa nhưng thiết bị phát hiện ngay trong cảnh, nằm giữa onscreen và offscreen.',
    },
  ],
  examples: [
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      scene:
        'Mẹ của bé Elsie gọi tên con qua cầu thang, qua cửa sổ. Tiếng gọi vọng lên trên những khung hình trống: lòng cầu thang, gác phơi đồ, chiếc ghế bỏ trống bên bàn ăn, quả bóng bay vướng vào dây điện.',
      why: 'Trong phim có tiếng đầu tiên của mình, Lang dùng âm thanh để nói điều hình ảnh không cho thấy. Tiếng gọi không lời đáp trên không gian trống cho khán giả hiểu Elsie đã bị sát hại mà không cần cảnh giết người.',
    },
    {
      film: 'A Man Escaped',
      year: 1956,
      director: 'Robert Bresson',
      scene:
        'Fontaine, một tù nhân kháng chiến, gần như suốt phim ở trong xà lim chật hẹp. Thế giới bên ngoài đến với anh qua âm thanh: tiếng tàu điện, còi tàu hoả, chìa khoá lính canh gõ vào lan can, bước chân trên hành lang, tiếng súng ngoài sân.',
      why: 'Bresson giữ khung hình chật và để âm thanh mở rộng không gian. Khán giả nghe như Fontaine nghe: mỗi tiếng động vừa là thông tin để tính toán cuộc vượt ngục, vừa là lời nhắc về tự do ngay bên kia bức tường.',
    },
    {
      film: 'The Conversation',
      year: 1974,
      director: 'Francis Ford Coppola',
      craft: 'Âm thanh: Walter Murch',
      scene:
        'Harry Caul, chuyên gia nghe lén, thuê phòng khách sạn sát vách căn phòng mà anh tin sẽ xảy ra án mạng và nghe ngóng qua bức tường. Những gì xảy ra bên kia chỉ đến với anh và khán giả qua âm thanh bị bóp nghẹt.',
      why: 'Cả phim xoay quanh việc nghe mà không thấy, và cảnh khách sạn đẩy điều đó tới cực điểm. Vì không thấy nguồn, Harry và khán giả đều phải tự diễn giải, và sự diễn giải sai lầm chính là bi kịch của phim.',
    },
    {
      film: 'Jurassic Park',
      year: 1993,
      director: 'Steven Spielberg',
      craft: 'Âm thanh: Gary Rydstrom',
      scene:
        'Hai chiếc xe dừng cạnh chuồng T. rex trong đêm mưa. Những tiếng thình thịch trầm vang lên đều đặn từ bóng tối, cốc nước trên bảng điều khiển gợn sóng theo từng nhịp, trước khi con khủng long xuất hiện.',
      why: 'Tiếng bước chân ngoài khung cho khán giả cảm nhận khối lượng khổng lồ trước khi thấy nó. Hình ảnh mặt nước gợn sóng biến âm thanh thành thứ nhìn thấy được và kéo dài chờ đợi đến nghẹt thở.',
    },
    {
      film: 'The Zone of Interest',
      year: 2023,
      director: 'Jonathan Glazer',
      craft: 'Âm thanh: Johnnie Burn',
      scene:
        'Gia đình chỉ huy trại Auschwitz Rudolf Höss sống đời thường trong ngôi nhà có vườn hoa sát tường trại. Trong lúc họ ăn uống, tắm sông, chăm vườn, từ bên kia bức tường vọng sang tiếng súng, tiếng la hét, tiếng lò đốt rền rĩ.',
      why: 'Phim gần như không bao giờ cho thấy bên trong trại; tội ác chỉ tồn tại bằng âm thanh ngoài khung, thường trực đến mức nhân vật không còn nghe thấy. Khoảng cách giữa hình yên bình và tiếng ghê rợn buộc khán giả tự hình dung, và tự chất vấn sự thờ ơ.',
    },
  ],
  history:
    'Âm thanh ngoài khung chỉ có thể tồn tại khi phim có tiếng đồng bộ. Các nhà làm phim đầu thập niên 1930 sớm nhận ra rằng tiếng nói không buộc phải gắn với gương mặt đang nói: René Clair, Fritz Lang và [[alfred-hitchcock|Hitchcock]] thử để âm thanh dẫn trước hoặc thay thế hình ảnh. M (1931) cho thấy một tiếng gọi ngoài khung có thể kể cả một vụ án mạng, và The Testament of Dr. Mabuse (1933) xây dựng kẻ chủ mưu chỉ hiện diện bằng giọng nói sau tấm rèm.\n\nVề lý thuyết, Noël Burch trong Theory of Film Practice chia không gian ngoài khung thành sáu vùng: bốn cạnh khung, phía sau máy quay và phía sau phông cảnh, đồng thời nhấn mạnh vai trò của âm thanh trong việc gợi ra chúng. Michel Chion, từ thập niên 1980, mượn khái niệm "acousmatic" của Pierre Schaeffer để phân tích những giọng nói vô hình và đặt ra thuật ngữ acousmêtre trong La Voix au cinéma (1982).\n\nCông nghệ thay đổi cách dùng kỹ thuật này. Âm thanh mono thời đầu chỉ phát từ loa sau màn hình, nên "ngoài khung" chủ yếu là ước lệ do mức âm và độ vang tạo ra. Âm thanh nhiều kênh của phim 70mm thập niên 1950, rồi Dolby Stereo với kênh vòm được Star Wars (1977) phổ biến, cho phép âm thanh thật sự đến từ hai bên và phía sau khán giả. Dolby Digital 5.1 (1992) và Dolby Atmos (2012) đưa nguồn âm lên trần và đặt chính xác quanh phòng chiếu, biến không gian ngoài khung thành một vùng mà người làm âm thanh có thể vẽ lên.',
  milestones: [
    { year: '1931', text: 'M của Fritz Lang dùng tiếng gọi ngoài khung trên những khung hình trống để kể một vụ án mạng không được cho thấy.' },
    { year: '1933', text: 'The Testament of Dr. Mabuse dựng kẻ chủ mưu chỉ hiện diện bằng giọng nói, ví dụ kinh điển về acousmêtre.' },
    { year: '1956', text: 'A Man Escaped của Robert Bresson dựng thế giới bên ngoài xà lim gần như hoàn toàn bằng âm thanh.' },
    { year: '1977', text: 'Star Wars phổ biến Dolby Stereo có kênh vòm, âm thanh ngoài khung bắt đầu thật sự phát ra từ bên cạnh và phía sau khán giả.' },
    { year: '1982', text: 'Michel Chion đặt ra khái niệm acousmêtre trong cuốn La Voix au cinéma.' },
    { year: '2012', text: 'Dolby Atmos cho phép đặt nguồn âm như các object tự do trong không gian, kể cả trên trần.' },
    { year: '2023', text: 'The Zone of Interest kể tội ác diệt chủng gần như chỉ bằng âm thanh vọng qua bức tường trại.' },
  ],
  artistry:
    'Âm thanh ngoài khung là nơi điện ảnh tận dụng tốt nhất trí tưởng tượng của khán giả. Robert Bresson ghi chép rằng mắt thường hời hợt còn tai sâu sắc và giàu sáng tạo, và ông sẵn sàng để một âm thanh thay cho hình ảnh. Các nhà làm phim kinh dị từ Val Lewton đến M. Night Shyamalan hiểu rằng thứ không được thấy luôn lớn hơn thứ được thấy, còn The Zone of Interest chứng minh nguyên lý ấy có thể gánh cả một đề tài đạo đức nặng nề nhất.\n\nGiới hạn của kỹ thuật là sự kiên nhẫn của khán giả và chất lượng nơi xem. Trên loa TV hay điện thoại, phần lớn thông tin về hướng bị mất, nên nhà làm phim không thể đặt cả câu chuyện vào kênh vòm. Kỹ thuật thành sáo khi tiếng động trong bóng tối chỉ để hù doạ rồi hoá ra là con mèo, mánh mà khán giả phim kinh dị đã thuộc lòng. Dùng hay nhất là khi âm thanh ngoài khung mang nghĩa chứ không chỉ mang cảm giác: nó cho biết điều nhân vật đang lờ đi, hoặc điều phim từ chối cho xem.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['mystery', 'tension', 'dread', 'unease', 'subjectivity'],
  related: [
    { id: 'diegetic-sound', note: 'Âm thanh ngoài khung là một nhánh của âm thanh nội cảnh: nguồn có trong truyện, chỉ không nằm trong hình.' },
    { id: 'non-diegetic-sound', note: 'Dễ nhầm: âm thanh ngoài truyện không có nguồn trong thế giới phim, còn âm thanh ngoài khung có, chỉ chưa được cho thấy.' },
    { id: 'voice-over', note: 'Trên kịch bản phân biệt O.S. (nói ngoài khung trong cảnh) với V.O. (lời dẫn không thuộc không gian cảnh).' },
    { id: 'reaction-shot', note: 'Hay đi cặp: giữ máy trên gương mặt người nghe trong khi sự kiện diễn ra ngoài khung.' },
    { id: 'reveal-shot', note: 'Âm thanh ngoài khung thường chuẩn bị cho cú máy hé lộ nguồn âm.' },
    { id: 'sound-bridge', note: 'Tiếng của cảnh sau vang lên trước cú cắt cũng là một dạng âm thanh ngoài khung tạm thời.' },
  ],
  references: [
    { title: 'The Voice in Cinema', author: 'Michel Chion', kind: 'book', note: 'Nơi Chion phát triển khái niệm acousmêtre.' },
    { title: 'Theory of Film Practice', author: 'Noël Burch', kind: 'book', note: 'Phân tích sáu vùng không gian ngoài khung.' },
    { title: 'Audio-Vision: Sound on Screen', author: 'Michel Chion', kind: 'book' },
    { title: 'Acousmatic sound', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Acousmatic_sound' },
  ],
} satisfies Technique;
