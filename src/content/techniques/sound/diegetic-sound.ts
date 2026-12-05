import type { Technique } from '../../types';

export default {
  id: 'diegetic-sound',
  category: 'sound',
  name: 'Diegetic Sound',
  nameVi: 'Âm thanh nội cảnh',
  aliases: ['Source sound', 'Source music', 'Actual sound', 'Âm thanh trong truyện', 'Âm thanh hiện thực'],
  tagline: 'Tiếng radio nhân vật đang nghe, tiếng giày trên sàn gỗ: mọi âm thanh có nguồn nằm trong thế giới của câu chuyện.',
  definition:
    'Âm thanh nội cảnh (diegetic sound) là mọi âm thanh có nguồn phát nằm trong thế giới của câu chuyện, thứ mà về nguyên tắc nhân vật cũng nghe thấy: lời thoại, tiếng bước chân, tiếng xe ngoài phố, bản nhạc phát ra từ radio hay ban nhạc đang chơi trong quán. Nguồn âm có thể hiện trong khung hình hoặc nằm ngoài khung, miễn là nó thuộc về không gian và thời gian của truyện. Chữ "diegesis" gốc Hy Lạp, được lý thuyết điện ảnh dùng để chỉ thế giới hư cấu mà bộ phim dựng nên.\n\nĐối lập với nó là [[non-diegetic-sound|âm thanh ngoài truyện]]: nhạc nền, lời người dẫn chuyện, hiệu ứng chỉ khán giả nghe. Ranh giới này quan trọng vì nó quyết định nhân vật biết gì. Khi bài hát phát từ máy hát trong phòng, nhân vật có thể phản ứng, tắt đi hay hát theo; khi cùng bài hát ấy là nhạc nền, nó là lời bình của người kể dành riêng cho khán giả. Phần lớn âm thanh nội cảnh trên màn ảnh không được thu tại chỗ mà được dựng lại ở hậu kỳ cho có vẻ như vậy.',
  purpose: [
    'Neo khán giả vào hiện thực: tiếng động đúng chất liệu, đúng khoảng cách khiến không gian trên màn ảnh có trọng lượng, nhiệt độ và kích thước.',
    'Cho nhân vật và khán giả cùng nghe: khi nhạc phát ra từ trong truyện, nhân vật có thể phản ứng với nó, biến âm thanh thành một phần của hành động chứ không chỉ là lời bình.',
    'Định danh nhân vật và môi trường: thứ nhạc ai đó bật, tiếng máy móc nơi họ làm việc, tạp âm của khu phố cho biết họ là ai mà không cần lời thoại.',
    'Tạo căng thẳng bằng tiết chế: khi phim bỏ nhạc nền và chỉ giữ âm thanh trong truyện, khán giả mất chiếc phao cảm xúc quen thuộc và phải tự đọc tình huống.',
    'Mở đường cho mỉa mai: một bài hát vui phát từ radio giữa cảnh bạo lực nghe như thế giới thờ ơ, tạo [[contrapuntal-sound|âm thanh đối vị]] mà nhạc nền khó đạt được.',
  ],
  whenToUse: [
    'Phim theo đuổi phong cách hiện thực hoặc tư liệu, muốn khán giả tin rằng mình đang nghe chính không gian ấy.',
    'Cảnh nhân vật nghe nhạc, hát, nhảy, chơi nhạc cụ: âm nhạc là hành động của họ.',
    'Cảnh hồi hộp cần khán giả lắng tai: tiếng cửa kẽo kẹt, bước chân, tiếng bộ đàm thay cho nhạc nền.',
    'Khi muốn xác lập thời đại hoặc địa điểm: bài hát trên radio, tiếng rao, loa phường, tiếng tàu điện.',
    'Không nên ép mọi âm thanh vào truyện chỉ để "thật": cao trào cảm xúc đôi khi cần nhạc nền dẫn dắt, và chiếc radio đặt gượng ép sẽ lộ ý đồ.',
  ],
  howTo: [
    'Trên trường quay, ưu tiên thu thoại sạch: boom gắn micro shotgun (ví dụ Sennheiser MKH 416 hoặc MKH 50) đặt ngoài mép khung, cách miệng 30–60 cm, thêm micro cài áo làm dự phòng, ghi 24-bit/48 kHz. Tắt tủ lạnh, điều hoà, đèn kêu trước mỗi take.',
    'Thu room tone 30–60 giây cho mỗi bối cảnh khi cả đoàn đứng im, cùng wild track các nguồn đặc trưng (cửa, xe, máy móc) để bàn dựng có chất liệu nối tiếng.',
    'Với nhạc nhân vật nghe hoặc nhảy theo: phát playback lúc quay để diễn viên bắt nhịp, rồi tắt nhạc khi họ nói thoại hoặc cho họ nghe qua tai nghe nhỏ, để track thoại không dính nhạc. Bản nhạc sạch được đặt lại ở khâu mix.',
    'Ở hậu kỳ, chia âm thanh nội cảnh thành các lớp: thoại (dialogue edit, ADR khi cần), Foley, hiệu ứng cứng (hard effects) và nền (backgrounds, ambience). Mỗi lớp là một stem riêng để mix và để làm bản M&E cho phát hành quốc tế.',
    'Đặt nguồn âm vào không gian: tiếng ở xa nhỏ hơn, ít âm cao hơn, nhiều tiếng vang hơn. Dùng convolution reverb với impulse response của không gian tương tự để mô phỏng kích thước phòng; thoại cận và thoại toàn không nên nghe giống hệt nhau.',
    'Nhạc phát từ thiết bị trong truyện phải nghe như phát từ thiết bị đó: lọc dải tần (ví dụ cắt dưới 300 Hz và trên 4 kHz cho radio cũ), thêm chút méo, hoặc worldizing: phát nhạc qua loa thật trong một căn phòng rồi thu lại bằng micro đặt xa.',
    'Pan theo vị trí nguồn: thoại ở kênh giữa, nguồn ngoài hình đặt về trái, phải hoặc kênh vòm. Mix trong phòng hiệu chuẩn 85 dB SPL cho rạp hoặc khoảng 79 dB cho TV, rồi kiểm tra lại trên loa nhỏ và tai nghe.',
    'Ít tiền: một boom với shotgun tầm trung, một máy ghi rời và thói quen thu room tone, wild track ở mỗi bối cảnh đã giải quyết phần lớn vấn đề; thư viện ambience trả phí một lần lấp phần còn lại.',
  ],
  pitfalls: [
    'Thoại dính nhạc phát tại trường quay: không thể cắt dựng vì nhạc nhảy cóc ở mỗi cú cắt. Luôn tắt playback khi diễn viên nói.',
    'Âm thanh "quá sạch": mọi tiếng động đều to và gần như nhau, không gian mất chiều sâu. Phân tầng gần xa bằng mức, EQ và reverb.',
    'Nguồn âm không khớp hình: radio đặt bên trái khung nhưng tiếng phát ở giữa, hoặc tiếng đóng cửa trễ vài frame. Kiểm tra sync và pan với hình ở từng cảnh.',
    'Nền tiếng đổi đột ngột giữa các cú máy trong cùng cảnh vì thu ở thời điểm khác nhau. Trải một lớp ambience liền dưới cả cảnh và dùng room tone lấp chỗ hở.',
    'Dùng bài hát có bản quyền làm nhạc trong truyện mà chưa xin phép: nhạc nội cảnh vẫn cần sync license và master license như nhạc nền.',
  ],
  specs: [
    { label: 'Định dạng ghi', value: 'WAV/BWF 24-bit, 48 kHz, timecode khớp máy quay' },
    { label: 'Room tone', value: '30–60 giây mỗi bối cảnh, cả đoàn im lặng' },
    { label: 'Vị trí boom', value: 'Ngoài mép khung, cách miệng 30–60 cm' },
    { label: 'Stem khi mix', value: 'Thoại, Foley, hiệu ứng, nền, nhạc trong truyện' },
    { label: 'Mức hiệu chuẩn phòng mix', value: '85 dB SPL cho rạp; khoảng 79 dB cho TV, streaming' },
  ],
  variants: [
    {
      name: 'Âm thanh trong khung (onscreen)',
      text: 'Nguồn âm hiện ngay trong hình: người đang nói, chiếc radio trên bàn, ban nhạc trên sân khấu. Đây là dạng cơ bản nhất, đòi sync chính xác từng frame.',
    },
    {
      name: 'Âm thanh ngoài khung (offscreen)',
      text: 'Nguồn âm thuộc thế giới truyện nhưng nằm ngoài khung hình: tiếng xe ngoài cửa sổ, bước chân phòng bên. Xem [[offscreen-sound]].',
    },
    {
      name: 'Nhạc nguồn (source music)',
      text: 'Âm nhạc có nguồn trong truyện: radio, máy hát, ban nhạc, nhân vật hát. Thường được xử lý để nghe như phát qua thiết bị hoặc vang trong không gian thật.',
    },
    {
      name: 'Âm thanh nội tâm',
      text: 'Bordwell và Thompson gọi là internal diegetic sound: giọng nghĩ, nhịp tim, ký ức vọng lại mà chỉ nhân vật nghe thấy. Vẫn thuộc thế giới truyện nhưng không ai khác trong cảnh nghe được.',
    },
    {
      name: 'Âm thanh chuyển tầng',
      text: 'Một bản nhạc khởi đầu từ radio rồi phình ra thành nhạc nền, hoặc nhạc nền bất ngờ hoá ra có nguồn trong cảnh. Ranh giới hai tầng bị xoá có chủ ý.',
    },
  ],
  examples: [
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      scene:
        'Jeff ngồi xe lăn nhìn sang dãy căn hộ đối diện. Gần như mọi âm nhạc trong phim vọng sang từ khoảng sân chung: radio và máy hát của hàng xóm, tiếng tiệc trong căn hộ của anh nhạc sĩ, và bản nhạc anh này sáng tác dần qua các cảnh.',
      why: 'Âm thanh trùng với điểm nghe của Jeff, nên khán giả bị giam cùng anh trong căn phòng và chỉ biết thế giới bên kia qua những gì vọng sang. Bản nhạc hoàn thiện dần theo câu chuyện như một tầng tự sự chạy song song.',
    },
    {
      film: 'American Graffiti',
      year: 1973,
      director: 'George Lucas',
      craft: 'Âm thanh: Walter Murch',
      scene:
        'Một đêm của đám thanh niên ở thị trấn California năm 1962. Gần như suốt phim, nhạc rock and roll phát từ radio trên các xe hơi, dẫn bởi giọng DJ Wolfman Jack.',
      why: 'Murch và Lucas phát lại các bài hát qua loa trong không gian thật rồi thu lại (worldizing), nên nhạc nghe như vọng từ xe này sang xe khác. Âm nhạc vừa là bối cảnh thời đại vừa là sợi chỉ nối các tuyến nhân vật.',
    },
    {
      film: 'Do the Right Thing',
      year: 1989,
      director: 'Spike Lee',
      scene:
        'Radio Raheem mang chiếc boombox đi khắp khu phố Brooklyn, lúc nào cũng mở "Fight the Power" của Public Enemy. Cao trào nổ ra khi Sal đập nát chiếc máy trong tiệm pizza.',
      why: 'Bài hát là tiếng nói của nhân vật và của cộng đồng. Vì có nguồn rõ ràng trong truyện, nó có thể bị tấn công; khi chiếc boombox im bặt, khán giả nghe sự im lặng ấy như khởi đầu của bạo lực.',
    },
    {
      film: 'No Country for Old Men',
      year: 2007,
      director: 'Joel Coen, Ethan Coen',
      craft: 'Âm thanh: Skip Lievsay',
      scene:
        'Llewelyn Moss ngồi trong phòng khách sạn tối, cầm súng chờ. Tiếng bíp của máy định vị giấu trong vali tiền, bước chân ngoài hành lang dừng lại, bóng chân dưới khe cửa, rồi ánh đèn hành lang tắt.',
      why: 'Phim gần như không dùng nhạc nền nên khán giả mất chỗ dựa quen thuộc. Mọi thông tin về mối nguy đến từ những âm thanh nhỏ trong truyện, buộc người xem căng tai như chính Moss.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      scene:
        'Cleo, người giúp việc ở Mexico City đầu thập niên 1970, đi qua những con phố đầy tiếng rao, tiếng ban nhạc diễu hành, máy bay trên đầu và radio trong nhà chủ. Phim không có nhạc nền gốc.',
      why: 'Mọi âm nhạc đều phát ra từ thế giới của Cleo và được trải rộng trong không gian vòm, nên khán giả như đứng giữa thành phố. Không có nhạc nền, cảm xúc không bị chỉ dẫn, đúng với lối quan sát điềm tĩnh của phim.',
    },
  ],
  history:
    'Từ "diegesis" có gốc từ triết học Hy Lạp, nơi Platon dùng để chỉ lối kể chuyện bằng lời người kể. Khoảng năm 1950, nhóm nghiên cứu điện ảnh quanh Étienne Souriau ở Pháp dùng "diégèse" để gọi thế giới hư cấu của bộ phim; Gérard Genette sau đó đưa khái niệm vào tự sự học. Đến thập niên 1980, Claudia Gorbman với Unheard Melodies (1987) cùng giáo trình Film Art của Bordwell và Thompson phổ biến cặp khái niệm nội cảnh và ngoài truyện cho âm thanh phim.\n\nVề thực hành, sự phân biệt này xuất hiện cùng phim có tiếng. Những năm đầu sau The Jazz Singer (1927), nhạc trong phim thường được biện minh bằng ban nhạc, máy hát hay nhân vật đang hát trong cảnh; người ta hay kể rằng các nhà sản xuất sợ khán giả thắc mắc tiếng nhạc từ đâu ra. Micro thời đó còn cồng kềnh và mọi tiếng phải thu cùng lúc trên trường quay. Khi kỹ thuật thu lại (re-recording) và trộn nhiều băng tiếng phát triển đầu thập niên 1930, nhạc nền ngoài truyện trở nên phổ biến, còn âm thanh nội cảnh bắt đầu được dựng lại ở hậu kỳ.\n\nCuối thập niên 1950, máy ghi xách tay Nagra và micro định hướng giúp thu tiếng đồng bộ tại hiện trường linh hoạt hơn, mở đường cho [[cinema-verite]] và phim độc lập. Thập niên 1970, [[walter-murch|Walter Murch]] cùng thế hệ [[new-hollywood]] coi âm thanh trong truyện là chất liệu sáng tạo, ví dụ kỹ thuật worldizing trong American Graffiti (1973). Ngày nay, định dạng như Dolby Atmos cho phép đặt từng nguồn âm nội cảnh vào vị trí chính xác trong không gian rạp.',
  milestones: [
    { year: '1927', text: 'The Jazz Singer mở kỷ nguyên phim có tiếng; những năm đầu, nhạc trong phim thường được biện minh bằng nguồn phát nằm trong cảnh.' },
    { year: 'khoảng 1950', text: 'Étienne Souriau và giới nghiên cứu điện ảnh Pháp dùng từ "diégèse" để chỉ thế giới hư cấu của phim.' },
    { year: '1954', text: 'Rear Window dựng gần như toàn bộ phần nhạc từ những âm thanh vọng sang khoảng sân chung cư.' },
    { year: 'cuối thập niên 1950', text: 'Máy ghi xách tay Nagra giúp thu tiếng đồng bộ ngoài hiện trường, mở đường cho phim tư liệu và phim độc lập.' },
    { year: '1973', text: 'Walter Murch thu lại nhạc phát qua loa trong không gian thật (worldizing) cho American Graffiti.' },
    { year: '1987', text: 'Claudia Gorbman xuất bản Unheard Melodies, hệ thống hoá phân biệt nhạc nội cảnh và nhạc ngoài truyện.' },
    { year: '2018', text: 'Roma của Alfonso Cuarón không dùng nhạc nền gốc, toàn bộ âm nhạc phát ra từ thế giới của nhân vật.' },
  ],
  artistry:
    'Âm thanh nội cảnh là nền móng vô hình của phim: khán giả hiếm khi để ý tiếng bước chân hay tiếng xe, nhưng thiếu chúng, hình ảnh lập tức trông giả. Giá trị nghệ thuật của nó lộ ra khi người làm phim chọn lọc. Robert Bresson, Jacques Tati, anh em Coen hay Lucrecia Martel cho thấy vài âm thanh trong truyện được giữ lại và phóng đại có thể nói nhiều hơn cả dàn nhạc. Michel Chion gọi hiện tượng này là "giá trị gia tăng" (added value): âm thanh thay đổi cách ta nhìn hình, dù ta tin rằng mình chỉ đang nhìn.\n\nGiới hạn của nó nằm ở chính sự hợp lý. Muốn có nhạc trong truyện, kịch bản phải tạo cớ cho radio, quán bar hay đám cưới, và cái cớ lặp lại sẽ lộ. Nhiều phim khai thác vùng mờ giữa hai tầng, để một bài hát khởi đầu từ radio rồi phình ra thành nhạc nền, hoặc như Blazing Saddles (1974) đùa bằng cách cho nhạc nền hoá ra là ban nhạc Count Basie đang chơi giữa sa mạc. Những trò chuyển tầng đó chỉ hiệu quả vì khán giả đã ngầm hiểu ranh giới giữa nội cảnh và ngoài truyện.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['realism', 'objectivity', 'tension', 'intimacy'],
  related: [
    { id: 'non-diegetic-sound', note: 'Đối lập trực tiếp: âm thanh không có nguồn trong truyện, chỉ khán giả nghe thấy.' },
    { id: 'offscreen-sound', note: 'Một nhánh của âm thanh nội cảnh: nguồn có trong truyện nhưng nằm ngoài khung hình, kích thích trí tưởng tượng về không gian.' },
    { id: 'foley', note: 'Cách phần lớn tiếng động nội cảnh được tạo ra: diễn lại trong phòng thu, khớp với hình.' },
    { id: 'contrapuntal-sound', note: 'Nhạc trong truyện tương phản với hành động thường tạo đối vị mạnh hơn nhạc nền vì nghe như thế giới thờ ơ.' },
    { id: 'silence', note: 'Bỏ nhạc nền và rút bớt âm thanh nội cảnh là con đường dẫn tới khoảng lặng.' },
    { id: 'sound-bridge', note: 'Âm thanh nội cảnh của cảnh sau thường được kéo lên trước cú cắt để nối hai cảnh.' },
  ],
  references: [
    { title: 'Audio-Vision: Sound on Screen', author: 'Michel Chion', year: 1994, kind: 'book', note: 'Bản tiếng Anh; khái niệm giá trị gia tăng và các tầng âm thanh.' },
    { title: 'Unheard Melodies: Narrative Film Music', author: 'Claudia Gorbman', year: 1987, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Phân biệt âm thanh nội cảnh, ngoài truyện, nội tâm.' },
    { title: 'Diegesis', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Diegesis' },
  ],
} satisfies Technique;
