import type { Technique } from '../../types';

export default {
  id: 'sound-bridge',
  category: 'sound',
  name: 'Sound Bridge',
  nameVi: 'Cầu nối âm thanh',
  aliases: ['Sound advance', 'Pre-lap', 'Sound lag', 'Audio bridge', 'Sound match', 'Cầu âm thanh'],
  tagline: 'Tiếng còi tàu rít lên khi người phụ nữ còn đang há miệng hét: âm thanh vượt qua cú cắt trước hình, nối hai cảnh làm một.',
  definition:
    'Cầu nối âm thanh (sound bridge) là khi âm thanh của một cảnh tràn qua điểm cắt hình sang cảnh kế bên. Có hai hướng: âm thanh của cảnh sau bắt đầu trước khi hình đổi (sound advance, trên kịch bản thường ghi PRE-LAP), hoặc âm thanh của cảnh trước còn kéo dài sang hình của cảnh mới (sound lag). Ở cấp độ từng cú cắt trong một cảnh, người dựng gọi kỹ thuật tương tự là [[j-cut-l-cut|J-cut và L-cut]]; cầu nối âm thanh thường chỉ mối nối giữa hai cảnh khác thời gian hoặc địa điểm.\n\nMột dạng đặc biệt là khớp âm thanh (sound match): một âm thanh ở cuối cảnh trước biến thành một âm thanh tương tự ở đầu cảnh sau, như tiếng hét hoá tiếng còi tàu hay tiếng cánh quạt trực thăng hoá tiếng quạt trần. Đó là phiên bản bằng tai của [[match-cut]]. Khác với chuyển cảnh bằng hình như [[dissolve]], cầu nối âm thanh vẫn giữ cú cắt hình sắc gọn nhưng khán giả không bị hẫng.',
  purpose: [
    'Giữ mạch liền: âm thanh vắt qua cú cắt làm hai cảnh như một dòng chảy, khán giả không có khoảng trống để mất tập trung.',
    'Kéo khán giả về phía trước: nghe thấy cảnh sau trước khi thấy nó tạo tò mò và đà, như một lời hứa sắp được thực hiện.',
    'Tạo liên tưởng và tương phản: một câu thoại bắt đầu ở cảnh này được hoàn tất ở cảnh khác, hoặc một âm thanh giống nhau ở hai thế giới khác nhau, sinh ra nghĩa mới.',
    'Nén thời gian: một câu nói nối liền qua nhiều năm hay nhiều nơi khiến bước nhảy thời gian trở nên mượt và đầy ý vị.',
    'Kéo dài dư âm cảm xúc: để âm thanh của một cảnh nặng nề còn vang sang cảnh sau giúp cảm xúc lắng lại thay vì bị cắt cụt.',
  ],
  whenToUse: [
    'Chuyển cảnh khi muốn giữ nhịp kể nhanh, tránh cảm giác dừng lại ở đầu mỗi cảnh mới.',
    'Nối hai tuyến hành động trong [[cross-cutting|dựng song song]], hoặc nối hiện tại với hồi tưởng, ký ức.',
    'Nhảy cóc thời gian lớn: một câu thoại, một bài hát vắt ngang nhiều năm.',
    'Mở đầu hoặc khép lại một trường đoạn lớn bằng một âm thanh mang tính biểu tượng.',
    'Không nên dùng ở mọi lần chuyển cảnh: khi cầu nối thành thói quen, phim mất những điểm ngắt cần thiết và cú cắt hình hết sức nặng.',
  ],
  howTo: [
    'Ở bàn dựng, dựng hình trước với tiếng đồng bộ, rồi tách liên kết hình và tiếng (unlink) tại những điểm chuyển cảnh định làm cầu nối.',
    'Sound advance: kéo điểm vào của tiếng cảnh sau lên sớm 6–48 frame (khoảng 1/4 giây đến 2 giây) so với điểm cắt hình. Với thoại pre-lap, có khi cả câu nói được nghe trên hình cũ.',
    'Sound lag: kéo dài tiếng cảnh trước qua điểm cắt rồi fade ra trong 12–48 frame dưới tiếng của cảnh mới, hoặc cắt dứt ở một nhịp ngắt tự nhiên.',
    'Khớp âm thanh: tìm hai âm thanh có cao độ, nhịp hoặc chất âm gần nhau (tiếng hét và còi tàu, cánh quạt và trực thăng). Crossfade 2–10 frame tại điểm giao, chỉnh EQ và cao độ để hai tiếng gặp nhau.',
    'Ở phòng mix, xử lý không gian của cầu nối: tiếng cảnh sau khi xuất hiện trên hình cũ thường được làm xa hơn hoặc vang khác đi, rồi mở rõ đúng lúc hình đổi.',
    'Kiểm tra nền tiếng hai bên: ambience của cảnh trước và cảnh sau cần crossfade riêng, dài ngắn khác với thoại, để không có lỗ hổng hay tiếng nền nhảy cụt.',
    'Xem lại ở tốc độ thật trên loa lớn. Cầu nối dài quá vài giây dễ gây rối; nếu khán giả không biết câu thoại đang nghe thuộc về ai, hãy rút ngắn.',
  ],
  pitfalls: [
    'Thoại pre-lap đè lên thoại của cảnh cũ khiến cả hai câu khó nghe; chọn điểm có khoảng trống hoặc hạ mức tiếng cảnh cũ.',
    'Dùng cầu nối cho mọi chuyển cảnh: phim mất điểm ngắt, khán giả không còn cảm nhận được nhịp của từng cảnh.',
    'Khớp âm thanh gượng ép: hai tiếng không thật sự giống nhau nên mối nối nghe như lỗi. Thử nhiều phương án, chỉnh cao độ và EQ trước khi quyết định.',
    'Quên room tone và ambience: tiếng nền nhảy cụt ngay tại điểm cắt hình làm lộ mối nối dù thoại đã vắt qua.',
  ],
  specs: [
    { label: 'Độ lệch tiếng thường gặp', value: '6–48 frame (khoảng 0,25–2 giây ở 24 fps)' },
    { label: 'Crossfade khớp âm thanh', value: '2–10 frame tại điểm giao hai tiếng' },
    { label: 'Ký hiệu kịch bản', value: 'PRE-LAP cho thoại hoặc tiếng đi trước hình' },
    { label: 'Công cụ', value: 'Unlink hình/tiếng trên NLE: Avid, Premiere, Resolve' },
  ],
  variants: [
    {
      name: 'Sound advance (pre-lap)',
      text: 'Tiếng của cảnh sau vào trước hình. Tạo đà và tò mò; thường dùng thoại, chuông điện thoại hay tiếng nhạc của cảnh tiếp theo.',
    },
    {
      name: 'Sound lag',
      text: 'Tiếng của cảnh trước kéo dài sang hình cảnh sau. Tạo dư âm, giữ cảm xúc lại thêm một nhịp, hay dùng cho nhạc và lời dẫn.',
    },
    {
      name: 'Khớp âm thanh (sound match)',
      text: 'Hai âm thanh giống nhau ở hai cảnh nối thành một. Mang tính trình diễn, dễ nhớ, nhưng cũng dễ thành mánh.',
    },
    {
      name: 'Câu thoại vắt cảnh',
      text: 'Một câu bắt đầu ở cảnh này và được nói tiếp ở cảnh khác, bởi người khác hoặc bởi chính người ấy ở một thời điểm khác.',
    },
    {
      name: 'Cầu nối bằng nhạc',
      text: 'Một bài hát hoặc một cue nhạc chạy liền qua nhiều cảnh, thường gặp trong montage và các đoạn chuyển hồi.',
    },
  ],
  examples: [
    {
      film: 'The 39 Steps',
      year: 1935,
      director: 'Alfred Hitchcock',
      scene:
        'Người phụ nữ dọn phòng mở cửa, phát hiện xác chết trong căn hộ của Hannay và há miệng hét. Cú cắt đưa ta sang đoàn tàu lao ra khỏi đường hầm, và thay cho tiếng hét là tiếng còi tàu rít lên.',
      why: 'Một trong những khớp âm thanh sớm và nổi tiếng nhất. Tiếng còi vừa là tiếng hét, vừa là chuyến tàu chở Hannay chạy trốn, nén cú sốc và cuộc đào tẩu vào một âm thanh duy nhất.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Dựng phim: Robert Wise',
      scene:
        'Ông Thatcher chúc cậu bé Charles Kane "Merry Christmas", cậu đáp lại cộc lốc. Hình cắt sang hơn mười lăm năm sau: Thatcher, nay đã già, đang soạn thư gửi Kane vừa trưởng thành, và nói nốt vế còn lại "...and a Happy New Year".',
      why: 'Một câu chúc vắt qua hơn chục năm, nén cả tuổi niên thiếu của Kane vào một cú cắt. Welles mang kinh nghiệm phát thanh vào điện ảnh, nơi âm thanh phải tự gánh việc chuyển cảnh.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Âm thanh: Walter Murch',
      scene:
        'Mở phim, rừng cọ bốc cháy trong tiếng trực thăng xoáy qua lại. Hình chồng sang gương mặt Willard nằm trong phòng khách sạn ở Sài Gòn, và tiếng cánh quạt trực thăng dần hoá thành tiếng quạt trần trên đầu anh.',
      why: 'Khớp âm thanh cho thấy chiến tranh vẫn quay cuồng trong đầu Willard dù anh đang ở hậu phương. Cầu nối không chỉ chuyển cảnh mà chuyển từ thế giới bên ngoài vào nội tâm, đặt giọng điệu ảo giác cho cả phim.',
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Dựng phim: Craig McKay',
      scene:
        'Đội đặc nhiệm FBI bao vây một ngôi nhà, một đặc vụ cải trang bấm chuông cửa. Phim cắt sang Buffalo Bill trong nhà hắn nghe tiếng chuông và ra mở, nhưng người đứng ngoài là Clarice Starling, một mình.',
      why: 'Dựng song song cùng tiếng chuông làm cầu nối khiến khán giả tin hai không gian là một. Khi cánh cửa mở, cú lừa đảo ngược tình thế: đội FBI đang ở nhầm nhà, còn Clarice đối mặt kẻ sát nhân mà không ai yểm trợ.',
    },
    {
      film: 'Atonement',
      year: 2007,
      director: 'Joe Wright',
      craft: 'Nhạc: Dario Marianelli',
      scene:
        'Mở phim, cô bé Briony gõ máy chữ hoàn tất vở kịch của mình. Tiếng gõ phím lách cách hoà vào nhạc nền như một bè gõ, rồi tiếp tục vang lên ở nhiều chuyển cảnh về sau.',
      why: 'Âm thanh trong truyện chuyển thành nhạc ngoài truyện, nối các cảnh bằng chính hành động viết, hạt nhân của một câu chuyện về cô gái dùng câu chữ định đoạt số phận người khác. Phần nhạc của Marianelli thắng giải Oscar nhạc phim gốc.',
    },
  ],
  history:
    'Cầu nối âm thanh ra đời gần như cùng lúc với phim có tiếng. Khi tiếng được ghi trên một dải riêng và nhiều băng tiếng được trộn lại ở khâu re-recording đầu thập niên 1930, người dựng có thể cắt tiếng ở chỗ khác với hình. M (1931) của Fritz Lang dựng song song cuộc họp của cảnh sát và cuộc họp của giới tội phạm, để lời bàn bạc bên này như được nối tiếp ở bên kia; The 39 Steps (1935) của [[alfred-hitchcock|Hitchcock]] biến tiếng hét thành tiếng còi tàu.\n\n[[orson-welles|Orson Welles]], vốn đến từ sân khấu và phát thanh, khai thác cầu nối thoại có hệ thống trong Citizen Kane (1941), dùng âm thanh để nhảy qua nhiều năm chỉ trong một câu. Thập niên 1960, các nhà làm phim châu Âu như Alain Resnais để giọng nói và hình ảnh thuộc về những thời điểm khác nhau, trộn hiện tại với ký ức. Thế hệ [[new-hollywood]], đặc biệt [[walter-murch|Walter Murch]] trong The Conversation (1974) và Apocalypse Now (1979), nâng cầu nối âm thanh thành một phần của thiết kế âm thanh tổng thể; Murch cũng thường được xem là người đầu tiên nhận danh nghĩa sound designer trong phần ghi danh, với Apocalypse Now.\n\nDựng phi tuyến từ thập niên 1990 khiến việc tách tiếng khỏi hình chỉ còn là một thao tác kéo chuột, nên cầu nối âm thanh trở thành mặc định trong phim truyện, truyền hình và quảng cáo. Ngày nay khó tìm một phim truyện mà phần lớn chuyển cảnh không có một lớp âm thanh vắt qua.',
  milestones: [
    { year: '1931', text: 'M của Fritz Lang nối các cảnh họp của cảnh sát và giới tội phạm bằng lời bàn bạc vắt qua cú cắt.' },
    { year: '1935', text: 'The 39 Steps biến tiếng hét của người phát hiện xác chết thành tiếng còi tàu, khớp âm thanh kinh điển.' },
    { year: '1941', text: 'Citizen Kane dùng một câu chúc vắt qua hơn chục năm để nhảy cóc thời gian.' },
    { year: '1979', text: 'Apocalypse Now mở đầu bằng tiếng cánh quạt trực thăng hoá thành quạt trần; Walter Murch được ghi danh sound designer.' },
    { year: 'thập niên 1990', text: 'Dựng phi tuyến khiến J-cut, L-cut và cầu nối âm thanh trở thành thao tác mặc định trên bàn dựng.' },
  ],
  artistry:
    'Cầu nối âm thanh minh hoạ một nguyên lý mà Walter Murch nhiều lần bàn tới: hình và tiếng không cần đi cùng nhau, và chính khoảng hở giữa chúng tạo ra sinh khí. Khi tai đi trước mắt, khán giả được kéo vào cảnh sau bằng tò mò thay vì bị đẩy vào bằng cú cắt. Những khớp âm thanh hay nhất, như còi tàu của Hitchcock hay quạt trần của Coppola, còn làm được điều hình ảnh khó làm: nối hai thế giới bằng một cảm giác thể xác.\n\nTuy vậy, ở dạng mặc định, cầu nối âm thanh đã vô hình đến mức khó coi là lựa chọn nghệ thuật; nó là ngữ pháp. Lối pre-lap thoại liên tục trong phim truyền hình đôi khi khiến mọi cảnh dính vào nhau, không còn nhịp thở. Khớp âm thanh thì dễ thành trò khoe khéo nếu hai cảnh không có quan hệ về nghĩa. Người dựng giỏi giữ lại những cú cắt khô, không cầu nối, cho những khoảnh khắc cần sự đứt gãy.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['energy', 'revelation', 'nostalgia', 'subjectivity'],
  related: [
    { id: 'j-cut-l-cut', note: 'Cùng nguyên lý ở cấp độ cú cắt: J-cut là tiếng đi trước, L-cut là tiếng kéo dài; cầu nối âm thanh thường chỉ chuyển cảnh.' },
    { id: 'match-cut', note: 'Khớp âm thanh là phiên bản bằng tai của match cut, đôi khi hai thứ được dùng cùng lúc.' },
    { id: 'cross-cutting', note: 'Cầu nối âm thanh giúp các tuyến dựng song song liền mạch, hoặc đánh lừa khán giả như trong The Silence of the Lambs.' },
    { id: 'dissolve', note: 'Chuyển cảnh mềm bằng hình; cầu nối âm thanh đạt hiệu quả tương tự mà vẫn giữ cú cắt hình sắc gọn.' },
    { id: 'offscreen-sound', note: 'Tiếng của cảnh sau nghe trên hình cũ là âm thanh mà nguồn chưa xuất hiện trong khung.' },
    { id: 'standard-cut', note: 'Cầu nối âm thanh thường đi kèm cắt thẳng, làm mềm cú cắt mà không cần hiệu ứng hình.' },
  ],
  references: [
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book' },
    { title: 'The Conversations: Walter Murch and the Art of Editing Film', author: 'Michael Ondaatje', year: 2002, kind: 'book', note: 'Murch bàn về quan hệ giữa hình và tiếng trong dựng phim.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'J cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/J_cut', note: 'Dạng cầu nối âm thanh đi trước hình.' },
  ],
} satisfies Technique;
