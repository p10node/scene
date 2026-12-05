import type { Technique } from '../../types';

export default {
  id: 'non-diegetic-sound',
  category: 'sound',
  name: 'Non-diegetic Sound',
  nameVi: 'Âm thanh ngoài truyện',
  aliases: ['Nondiegetic sound', 'Extra-diegetic sound', 'Commentary sound', 'Score', 'Underscore', 'Nhạc nền'],
  tagline: 'Dàn dây nổi lên khi hai người hôn nhau, nhưng trong căn phòng ấy không có cây đàn nào: âm thanh chỉ khán giả nghe thấy.',
  definition:
    'Âm thanh ngoài truyện (non-diegetic sound) là âm thanh không có nguồn trong thế giới của câu chuyện và nhân vật không nghe thấy. Loại phổ biến nhất là nhạc nền (score), sau đó là lời người dẫn chuyện đứng ngoài câu chuyện, và các hiệu ứng mang tính bình luận như tiếng vút khi chuyển cảnh hay tiếng trầm rền báo hiệu nguy hiểm. Khán giả chấp nhận một dàn nhạc giao hưởng vang lên giữa sa mạc mà không hỏi nó từ đâu tới, vì đó là quy ước đã có từ thời phim câm có nhạc đệm.\n\nKhác với [[diegetic-sound|âm thanh nội cảnh]], âm thanh ngoài truyện là giọng của người kể: nó cho khán giả biết nên cảm thấy gì, nên chú ý vào đâu và cảnh phim thuộc thể loại nào. Ranh giới hai tầng không cố định. Một bài hát có thể bắt đầu từ radio rồi phình ra thành nhạc nền, còn [[voice-over|lời dẫn]] của một nhân vật kể lại chuyện mình nằm ở vùng giữa: giọng thuộc về người trong truyện nhưng lời kể vang lên từ một thời điểm khác.',
  purpose: [
    'Chỉ dẫn cảm xúc: nhạc nền báo cho khán giả biết một khoảnh khắc là bi, hài, lãng mạn hay đe doạ, nhiều khi trước cả khi hình ảnh nói ra.',
    'Tạo liền mạch: một đoạn nhạc chạy qua nhiều cú cắt biến các cú máy rời rạc thành một trường đoạn thống nhất, nhất là trong [[montage]].',
    'Dẫn dắt nhịp: tempo và cường độ của nhạc kéo nhanh hay làm chậm cảm nhận thời gian, dồn tới cao trào hoặc cho khán giả thở.',
    'Định hình thể loại và thời đại: dàn nhạc giao hưởng, jazz, synth hay nhạc dân gian lập tức đặt phim vào một truyền thống và một không khí.',
    'Nói điều nhân vật không nói: nhạc có thể tiết lộ nội tâm, báo trước bi kịch hoặc mỉa mai chính hành động trên màn ảnh.',
  ],
  whenToUse: [
    'Cảnh cần nâng cảm xúc vượt khỏi những gì diễn xuất và hình ảnh tự mang: chia ly, đoàn tụ, chiến thắng.',
    'Trường đoạn montage, hành trình dài hoặc hành động nhiều cú cắt cần một mạch xuyên suốt.',
    'Mở phim và kết phim: nhạc mở đầu đặt giọng điệu, nhạc kết khép cảm xúc và đưa khán giả ra khỏi phim.',
    'Khi cần báo trước hiểm hoạ mà nhân vật chưa biết, bằng một [[leitmotif]] hoặc tiếng trầm rền.',
    'Không nên trải nhạc dưới mọi cảnh: nhạc liên tục làm khán giả tê liệt, và cảnh thoại hay thường mạnh hơn khi để trống.',
  ],
  howTo: [
    'Đặt nhạc tạm (temp track) ở bàn dựng để thử nhịp, nhưng ghi rõ đó là tạm. Đạo diễn và người dựng dễ quen tai với temp đến mức nhạc gốc bị ép thành bản sao.',
    'Họp spotting với đạo diễn, nhà soạn nhạc và music editor sau khi khoá hình: xem lại phim, ghi timecode điểm vào, điểm ra của từng cue, ý định cảm xúc và những sync point cần khớp với hình.',
    'Nhà soạn nhạc viết theo hình với click track tính theo BPM và frame, dùng streamer và punch để đánh dấu điểm nhấn. Bản demo dựng bằng thư viện nhạc cụ ảo (sample library) được duyệt trước khi thu thật.',
    'Thu tại phòng thu nhạc phim (scoring stage) hoặc thu từng bè riêng. Giao nhạc dưới dạng stem: dây, kèn đồng, bộ gõ, synth, hợp xướng, để khâu mix chỉnh từng phần quanh thoại.',
    'Music editor ráp nhạc vào bản dựng cuối, xử lý những chỗ hình bị sửa sau khi thu và cắt nối cue khi cần.',
    'Ở phòng mix, thoại luôn ưu tiên: hạ nhạc 3–8 dB dưới câu thoại hoặc khoét EQ nhạc quanh dải 1–4 kHz nơi giọng nói chiếm chỗ. Cho nhạc vào dưới một tiếng động hay một cú cắt để khán giả không nghe thấy nó "bắt đầu".',
    'Ít tiền: dùng nhạc thư viện có giấy phép rõ ràng (trả phí một lần) hoặc làm việc với một nhà soạn nhạc dùng nhạc cụ ảo; vẫn nên họp spotting và yêu cầu giao stem.',
  ],
  pitfalls: [
    'Nhạc nói hộ cảnh: nhạc buồn dưới một cảnh vốn đã buồn khiến khán giả thấy bị ép khóc. Thử tắt nhạc; nếu cảnh vẫn đứng được, nhạc cần tiết chế hoặc làm việc khác.',
    'Nhạc lấn thoại: bè giai điệu nằm cùng dải tần với giọng nói làm thoại khó nghe. Viết thưa ở chỗ có thoại và khoét EQ khi mix.',
    'Mickey-mousing ngoài ý muốn: nhạc nhấn đúng từng cử động khiến cảnh nghiêm túc trở nên như phim hoạt hình.',
    'Nghiện temp track: nhạc gốc bị ép sao chép một bản nổi tiếng, đôi khi tới mức rủi ro bản quyền.',
    'Nhạc bắt đầu và kết thúc lộ liễu, cắt cụt giữa câu nhạc. Đặt điểm vào, điểm ra dưới một tiếng động, một cú cắt hoặc fade đủ dài.',
  ],
  specs: [
    { label: 'Đơn vị nhạc', value: 'Cue, đánh số theo cuộn: 1M1, 1M2, 2M1…' },
    { label: 'Đồng bộ', value: 'Click track theo BPM, sync point tính bằng timecode và frame' },
    { label: 'Stem giao cho mix', value: 'Dây, kèn đồng, bộ gõ, synth, hợp xướng tách riêng' },
    { label: 'Mức nhạc dưới thoại', value: 'Thường hạ 3–8 dB khi có câu thoại' },
    { label: 'Họp spotting', value: 'Đạo diễn, nhà soạn nhạc, music editor, sau khi khoá hình' },
  ],
  variants: [
    {
      name: 'Nhạc gốc (original score)',
      text: 'Nhạc sáng tác riêng cho phim, viết khớp từng cảnh: từ dàn nhạc giao hưởng của Max Steiner tới synth của Vangelis hay dàn dây của Jonny Greenwood.',
    },
    {
      name: 'Nhạc tuyển chọn (compiled score)',
      text: 'Dùng bản nhạc hoặc bài hát có sẵn làm nhạc nền, như nhạc cổ điển trong 2001: A Space Odyssey hay ca khúc của Simon & Garfunkel trong The Graduate.',
    },
    {
      name: 'Hiệu ứng ngoài truyện',
      text: 'Tiếng vút chuyển cảnh, tiếng trầm rền (drone), tiếng nhấn (stinger) khi hù doạ. Không có nguồn trong truyện, chỉ phục vụ nhịp và cảm xúc.',
    },
    {
      name: 'Lời người kể ngoài truyện',
      text: 'Giọng người kể toàn tri không thuộc thế giới phim, như người dẫn chuyện của Barry Lyndon hay Amélie, đứng trên câu chuyện và bình luận về nó.',
    },
  ],
  examples: [
    {
      film: 'King Kong',
      year: 1933,
      director: 'Merian C. Cooper, Ernest B. Schoedsack',
      craft: 'Nhạc: Max Steiner',
      scene:
        'Sau phần nhạc mở đầu, gần như cả đoạn ở New York diễn ra không có nhạc. Dàn nhạc của Steiner chỉ thật sự vang lên khi con tàu tiến vào màn sương quanh Đảo Đầu Lâu, và từ đó gần như không dừng.',
      why: 'Nhạc nền đánh dấu bước chuyển từ thế giới thực sang thế giới kỳ ảo. Thành công của phim thường được xem là cột mốc khiến các hãng Hollywood tin vào nhạc giao hưởng viết riêng cho phim có tiếng.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Nhạc: Bernard Herrmann',
      scene:
        'Marion bị tấn công trong phòng tắm. Tiếng vĩ cầm rít lên từng nhát, cao và chói, trùng với từng nhát dao.',
      why: 'Herrmann viết toàn bộ phần nhạc chỉ cho dàn dây, tạo màu âm lạnh và đơn sắc như hình đen trắng. Tiếng rít không có nguồn trong truyện nhưng hoạt động như tiếng hét thứ hai. Theo nhiều tài liệu, Hitchcock ban đầu muốn cảnh này không có nhạc.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      scene:
        'Tàu con thoi chậm rãi tiếp cận và ghép vào trạm vũ trụ đang quay tròn, trên nền điệu valse "The Blue Danube" của Johann Strauss II.',
      why: 'Ngoài không gian không có tiếng, nên âm nhạc ngoài truyện thay hoàn toàn cho âm thanh. Kubrick gạt bản nhạc đặt viết của Alex North để dùng nhạc cổ điển có sẵn, biến một cuộc ghép tàu kỹ thuật thành điệu múa.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Nhạc: Michael Galasso; Yumeji\'s Theme của Shigeru Umebayashi',
      scene:
        'Su Li-zhen xách cặp lồng đi mua mì trong bộ sườn xám, lướt qua Chow Mo-wan trên lối đi hẹp. Hình quay chậm và giai điệu dây của "Yumeji\'s Theme" vang lên, chủ đề được lặp lại nhiều lần suốt phim.',
      why: 'Nhạc không thuộc thế giới nhân vật nhưng biến những lần đi mua mì thường nhật thành nghi lễ. Mỗi lần chủ đề trở lại, khán giả cảm được khát khao mà hai người không bao giờ nói ra. Bản nhạc vốn được viết cho phim Yumeji (1991) của Seijun Suzuki.',
    },
    {
      film: 'There Will Be Blood',
      year: 2007,
      director: 'Paul Thomas Anderson',
      craft: 'Nhạc: Jonny Greenwood',
      scene:
        'Mở phim, Daniel Plainview một mình đào mỏ trong hố sâu giữa vùng đồi hoang, khoảng mười lăm phút gần như không lời thoại. Trên hình là những hợp âm dây chồng chất, nghịch tai, kéo dài.',
      why: 'Nhạc của Greenwood không đẩy cảm xúc theo lối quen thuộc mà gieo bất an từ đầu, như thể chính mặt đất đang rên rỉ. Khán giả cảm được nỗi ám ảnh của nhân vật trước khi hiểu anh ta là ai.',
    },
  ],
  history:
    'Phim câm chưa bao giờ câm: từ những buổi chiếu đầu tiên, phim đã đi kèm piano, đàn organ hoặc dàn nhạc trong rạp. Các hãng phát hành bảng gợi ý nhạc (cue sheet) để người đệm chọn bản phù hợp, và những phim lớn như The Birth of a Nation (1915) có phần nhạc biên soạn riêng cho dàn nhạc. Nhạc ngoài truyện vì thế là quy ước khán giả đã quen trước khi phim có tiếng ra đời.\n\nNhững năm đầu phim nói, thu âm trực tiếp và kỹ thuật trộn tiếng còn thô khiến nhạc nền thưa thớt. Từ đầu thập niên 1930, kỹ thuật thu lại (re-recording) cho phép trộn nhạc với thoại, và King Kong (1933) với phần nhạc của Max Steiner thường được coi là cột mốc của nhạc giao hưởng viết riêng cho phim. Thời kỳ [[classical-hollywood|Hollywood cổ điển]], Steiner, Erich Wolfgang Korngold, Alfred Newman và Franz Waxman định hình lối nhạc hậu lãng mạn phủ gần kín phim.\n\nTừ thập niên 1950, jazz, nhạc thể nghiệm và ca khúc pop mở rộng bảng màu: A Streetcar Named Desire (1951) dùng nhạc chất jazz của Alex North, The Graduate (1967) dùng ca khúc có sẵn. [[jean-luc-godard|Godard]] và nhiều nhà làm phim châu Âu cắt nhạc đột ngột để lộ sự hiện diện của người kể. John Williams hồi sinh dàn nhạc giao hưởng với Jaws (1975) và Star Wars (1977), trong khi synth của Vangelis mở ra âm thanh điện tử cho Chariots of Fire (1981) và Blade Runner (1982). Thế kỷ 21 chứng kiến lối nhạc lai giữa dàn nhạc, điện tử và thiết kế âm thanh, nơi ranh giới giữa nhạc và tiếng động mờ dần.',
  milestones: [
    { year: '1915', text: 'The Birth of a Nation được chiếu kèm phần nhạc biên soạn cho dàn nhạc, chuẩn mực cho các phim câm lớn.' },
    { year: '1933', text: 'King Kong với nhạc của Max Steiner khẳng định vai trò của nhạc giao hưởng viết riêng cho phim có tiếng.' },
    { year: '1951', text: 'A Streetcar Named Desire là một trong những phim Hollywood đầu tiên dùng nhạc nền chất jazz.' },
    { year: '1968', text: '2001: A Space Odyssey thay bản nhạc đặt viết bằng nhạc cổ điển có sẵn, phổ biến lối nhạc tuyển chọn.' },
    { year: '1977', text: 'Star Wars với nhạc của John Williams đưa dàn nhạc giao hưởng trở lại trung tâm phim thương mại.' },
    { year: '1982', text: 'Blade Runner với nhạc synth của Vangelis cho thấy nhạc điện tử có thể gánh không khí của cả bộ phim.' },
  ],
  artistry:
    'Nhạc nền là thứ quyền lực nhất và cũng bị nghi ngờ nhiều nhất trong âm thanh phim. Claudia Gorbman mô tả nhạc phim cổ điển là những giai điệu "không được nghe": khán giả hiếm khi ý thức về nó, và chính vì thế nó dẫn dắt cảm xúc hiệu quả. Những nhà soạn nhạc lớn như Bernard Herrmann, Nino Rota, Ennio Morricone hay Toru Takemitsu không chỉ tô điểm mà cấu trúc lại cách khán giả đọc hình ảnh.\n\nỞ phía ngược lại, nhiều đạo diễn coi nhạc nền là sự áp đặt. Robert Bresson về cuối sự nghiệp gần như loại bỏ nhạc ngoài truyện, anh em Dardenne hầu như không dùng nó, và tuyên ngôn [[dogme-95|Dogme 95]] cấm hẳn. Sáo mòn xuất hiện khi nhạc chỉ nhân đôi cảm xúc đã có, khi dàn dây trào lên đúng lúc nước mắt rơi. Nhạc nền tốt thường làm điều hình ảnh không làm được: báo trước, mỉa mai, hoặc giữ lại một cảm xúc mà nhân vật đang kìm nén.',
  ratings: { difficulty: 3, impact: 5, ubiquity: 5, cost: 3 },
  moods: ['romance', 'tension', 'awe', 'melancholy', 'energy'],
  related: [
    { id: 'diegetic-sound', note: 'Đối lập trực tiếp: âm thanh có nguồn trong thế giới truyện, nhân vật cũng nghe thấy.' },
    { id: 'leitmotif', note: 'Kỹ thuật sáng tác chủ lực của nhạc ngoài truyện: gắn một chủ đề với nhân vật, nơi chốn hay ý tưởng.' },
    { id: 'voice-over', note: 'Lời của người kể đứng ngoài câu chuyện là dạng âm thanh ngoài truyện bằng lời nói.' },
    { id: 'contrapuntal-sound', note: 'Khi nhạc nền đi ngược cảm xúc của hình thay vì nhân đôi nó.' },
    { id: 'montage', note: 'Nhạc ngoài truyện thường là chất keo giữ một trường đoạn montage lại với nhau.' },
    { id: 'silence', note: 'Rút nhạc nền đúng lúc là cách mạnh nhất để khán giả cảm thấy hụt hẫng.' },
  ],
  references: [
    { title: 'Unheard Melodies: Narrative Film Music', author: 'Claudia Gorbman', year: 1987, kind: 'book' },
    { title: 'Composing for the Films', author: 'Theodor W. Adorno, Hanns Eisler', year: 1947, kind: 'book', note: 'Phê phán các thói quen của nhạc phim Hollywood.' },
    { title: 'Audio-Vision: Sound on Screen', author: 'Michel Chion', kind: 'book' },
    { title: 'Film score', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Film_score' },
  ],
} satisfies Technique;
