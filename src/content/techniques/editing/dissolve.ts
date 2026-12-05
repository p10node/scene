import type { Technique } from '../../types';

export default {
  id: 'dissolve',
  category: 'editing',
  name: 'Dissolve',
  nameVi: 'Chồng mờ',
  aliases: ['Cross-dissolve', 'Lap dissolve', 'Mix', 'Hoà cảnh', 'Mờ chồng', 'Fondu enchaîné'],
  tagline: 'Hình cũ mờ dần trong lúc hình mới hiện lên, và trong khoảnh khắc chồng lấn ấy hai thời điểm cùng tồn tại trên một khung.',
  definition:
    'Dissolve (chồng mờ) là kiểu chuyển cảnh trong đó cú máy trước mờ dần đi trong khi cú máy sau rõ dần lên, hai hình chồng lấn nhau trong một quãng ngắn. Ở điểm giữa chuyển cảnh, mỗi hình chỉ còn khoảng một nửa độ đậm, mảng sáng của hình này lộ qua mảng tối của hình kia. Độ dài phổ biến từ 12 đến 48 frame, tức nửa giây tới hai giây ở 24 fps; dissolve chậm có thể kéo dài năm, sáu giây.\n\nKhác với [[standard-cut|cắt thẳng]] tức thì và trung tính, dissolve tự mang nghĩa: trong ngữ pháp cổ điển nó báo rằng thời gian đã trôi hoặc không gian đã đổi, đồng thời gợi một quan hệ mềm, liên tưởng giữa hai hình. Khác với [[fade]], dissolve không đi qua màn đen nên không tạo cảm giác dấu chấm hết. Khác với [[superimposition|chồng hình]], sự chồng lấn ở đây chỉ là quá độ: ở cuối chuyển cảnh, hình cũ luôn biến mất hẳn.',
  purpose: [
    'Báo hiệu thời gian trôi: khán giả quen đọc dissolve như "một lúc sau" hoặc "nhiều năm sau", nên người dựng không cần thêm dòng chữ hay câu thoại giải thích.',
    'Nối hai hình bằng liên tưởng: trong vài giây chồng lấn, hai hình được đọc cùng nhau, một gương mặt và một phong cảnh, một đồ vật và một ký ức, sinh ra phép so sánh mà cú cắt không tạo được.',
    'Làm mềm nhịp: dissolve hạ tốc độ cảm nhận của đoạn phim, cho khán giả thở sau một cảnh nặng hoặc dẫn họ vào trạng thái mơ màng.',
    'Dẫn vào hồi tưởng hay giấc mơ: trong phim cổ điển, dissolve kèm nhạc chuyển là tín hiệu quen thuộc rằng câu chuyện đang rời hiện tại.',
    'Nén một quá trình dài: chuỗi dissolve liên tiếp gói một hành trình, một mùa vụ, một sự nghiệp vào vài chục giây mà vẫn giữ cảm giác liền mạch.',
  ],
  whenToUse: [
    'Chuyển giữa hai cảnh cách nhau một quãng thời gian đáng kể mà bạn muốn khán giả cảm nhận được quãng đó.',
    'Chuỗi montage nén thời gian: tập luyện, du hành, xây dựng, mùa thay đổi.',
    'Lối vào và lối ra của hồi tưởng, giấc mơ, ảo giác.',
    'Khi hai hình có quan hệ về hình dạng hoặc ý nghĩa và bạn muốn chúng cùng hiện diện trong chốc lát (match dissolve).',
    'Không nên dùng để vá một cú cắt hỏng giữa hai cú máy cùng cảnh: dissolve trong một cảnh liên tục sẽ bị đọc thành "thời gian trôi" và làm rối mạch.',
  ],
  howTo: [
    'Lên kế hoạch từ trường quay: nếu định dissolve, cho máy chạy dư ít nhất 2–3 giây ở cuối cú trước và đầu cú sau, vì phần hình chồng lấn được lấy từ chính những giây dư này.',
    'Chọn hai hình hợp nhau về bố cục: đặt vùng tối của hình này trùng với chủ thể sáng của hình kia để điểm giữa chuyển cảnh không thành mảng xám đục. Với match dissolve, khớp vị trí, hình dạng và hướng chuyển động của chủ thể giữa hai khung.',
    'Trên phần mềm dựng (Avid, Premiere, Resolve), đặt Cross Dissolve tại điểm cắt; căn giữa điểm cắt, hoặc lệch hẳn về một phía tuỳ muốn hình nào xuất hiện sớm hơn.',
    'Chọn độ dài theo ý nghĩa: 8–12 frame cho một chuyển êm gần như cắt; 24–48 frame cho chuyển cảnh kiểu cổ điển; 3–6 giây cho hồi tưởng hay đoạn trữ tình.',
    'Chỉnh đường cong độ mờ: dissolve tuyến tính đôi khi làm độ sáng trũng xuống ở giữa; thử kiểu additive hoặc film dissolve, hoặc keyframe độ mờ từng lớp để độ sáng giữ đều.',
    'Chuyển âm thanh cùng hình: crossfade tiếng và nhạc cùng độ dài, hoặc cho tiếng của cảnh sau vào sớm vài frame để dẫn khán giả qua chuyển cảnh.',
    'Xem lại ở tốc độ thật trên màn hình lớn: dissolve trông ổn trên timeline có thể lộ banding, nhiễu hạt, hoặc hai gương mặt chồng lên nhau một cách vô tình buồn cười.',
  ],
  pitfalls: [
    'Dissolve giữa mọi cảnh khiến phim lề mề và cũ kỹ; giữ nó cho những chỗ mà thời gian trôi thật sự có nghĩa.',
    'Chồng hai hình cùng nhiều chi tiết sáng, điểm giữa thành một mảng nhoè khó đọc. Thử đảo thứ tự cú máy hoặc chọn khung có vùng tối lớn.',
    'Dùng dissolve để giấu lỗi diễn hay lỗi liên tục trong cùng một cảnh: khán giả sẽ hiểu nhầm rằng thời gian vừa trôi.',
    'Thiếu phần hình dư (handles) nên phần mềm phải lặp frame tĩnh ở mép, tạo cú khựng giữa chuyển cảnh. Luôn quay dư và giữ phần dư khi xuất EDL.',
  ],
  specs: [
    { label: 'Độ dài chuyển cảnh', value: '8–12 frame (êm), 24–48 frame (cổ điển), 3–6 giây (trữ tình)' },
    { label: 'Phần hình dư cần có', value: 'Ít nhất bằng nửa độ dài dissolve ở mỗi phía điểm cắt' },
    { label: 'Kiểu căn', value: 'Giữa điểm cắt, bắt đầu tại điểm cắt, hoặc kết thúc tại điểm cắt' },
    { label: 'Âm thanh', value: 'Crossfade cùng độ dài, hoặc dẫn tiếng cảnh sau sớm vài frame' },
    { label: 'Thời phim nhựa', value: 'Làm trong máy quay hoặc ở máy in quang học, phải định trước độ dài' },
  ],
  variants: [
    {
      name: 'Cross-dissolve chuẩn',
      text: 'Hai hình đổi độ mờ ngược chiều nhau trong cùng một quãng. Dạng mặc định trên mọi phần mềm dựng, dùng cho chuyển cảnh thời gian.',
    },
    {
      name: 'Match dissolve',
      text: 'Hai hình có hình dạng hoặc vị trí trùng nhau, như lỗ thoát nước và con mắt trong Psycho. Sự tương đồng biến chuyển cảnh thành một phép ẩn dụ.',
    },
    {
      name: 'Chuỗi dissolve',
      text: 'Nhiều dissolve liên tiếp nối các cú máy ngắn thành một đoạn montage, thường để nén một hành trình hay một quá trình dài vào vài chục giây.',
    },
    {
      name: 'Dissolve chậm',
      text: 'Kéo dài vài giây tới mức hai hình cùng tồn tại như một khung chồng hình tạm thời. Hợp với hồi tưởng, đoạn trữ tình, hoặc khi muốn khán giả so sánh hai thời điểm.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Dựng phim: Robert Wise',
      scene:
        'Đoạn mở đầu: máy tiến dần qua hàng rào sắt, tấm biển cấm vào và khu đất hoang tàn của dinh thự Xanadu bằng một chuỗi dissolve. Qua mỗi lần chuyển, ô cửa sổ sáng đèn duy nhất của toà lâu đài gần như giữ nguyên vị trí trong khung.',
      why: 'Chuỗi dissolve vừa đưa khán giả đi một quãng đường dài vừa giữ một điểm neo thị giác cố định, tạo cảm giác bị hút dần về phía bí mật của Kane trước khi phim bước vào căn phòng nơi ông chết.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Dựng phim: George Tomasini',
      scene:
        'Sau cảnh Marion bị giết, máy dí vào lỗ thoát nước nơi dòng nước lẫn máu xoáy xuống, rồi dissolve chậm sang đặc tả con mắt mở trừng bất động của cô, máy xoay và lùi dần ra.',
      why: 'Vòng xoáy của lỗ thoát nước và tròng mắt khớp nhau trong lúc chồng lấn, như thể sự sống của Marion vừa trôi tuột xuống cống. Match dissolve nối hai hình bằng hình dạng và biến liên tưởng thành cảm giác lạnh gáy.',
    },
    {
      film: 'La Jetée',
      year: 1962,
      director: 'Chris Marker',
      scene:
        'Phim gần như chỉ gồm ảnh tĩnh. Ở đoạn người phụ nữ nằm ngủ, các bức ảnh cận gương mặt cô dissolve vào nhau, khác biệt giữa hai ảnh ngày càng nhỏ, cho tới khi hình chuyển thành cảnh động duy nhất của phim: cô mở mắt và chớp.',
      why: 'Dissolve ở đây làm thay việc của chính chuyển động: nó lấp khoảng trống giữa các khoảnh khắc đông cứng. Khi chuỗi chồng mờ chạm tới chuyển động thật, khán giả cảm nhận sự sống trở lại như một phép màu.',
    },
    {
      film: 'The Godfather Part II',
      year: 1974,
      director: 'Francis Ford Coppola',
      craft: 'Dựng phim: Peter Zinner, Barry Malkin, Richard Marks',
      scene:
        'Phim đan hai tuyến cách nhau bốn mươi năm: Michael những năm 1950 và Vito thời trẻ ở New York. Một lần chuyển tiêu biểu: Michael hỏi đứa con vừa mất là trai hay gái, rồi hình dissolve chậm sang Vito trẻ đang lo lắng bên bé Fredo bị viêm phổi.',
      why: 'Dissolve chậm giữ hai người cha trên màn ảnh trong cùng một khoảnh khắc, buộc khán giả so sánh. Nhiều nhà phê bình để ý rằng về sau, khi Michael đã đánh mất gia đình, các lần chuyển về quá khứ không còn là dissolve mà thành cú cắt.',
    },
    {
      film: 'The Holdovers',
      year: 2023,
      director: 'Alexander Payne',
      craft: 'Dựng phim: Kevin Tent',
      scene:
        'Kỳ nghỉ Giáng sinh năm 1970 ở một trường nội trú, thầy Paul Hunham quát một cậu học trò ngay tại bàn ăn vì câu cậu nói về Mary, người bếp trưởng vừa mất con trai ở Việt Nam. Gương mặt giận dữ của ông còn lưu trên màn ảnh rất lâu trong khi hình dissolve sang cảnh ông ở ngoài hành lang.',
      why: 'Người dựng Kevin Tent kể rằng ban đầu có người tưởng cú chuyển dài bất thường ấy là lỗi; ông cố ý giữ nó vì không muốn rời gương mặt Paul Giamatti quá sớm. Cơn giận và nỗi ngượng của nhân vật chưa kịp tan đã tràn sang cảnh sau. Tent nói ê-kíp vốn luôn dùng dissolve, nhưng vài lần chuyển rất dài trong phim được gợi ý từ The Last Detail (1973) của Hal Ashby, góp phần tạo dáng dấp phim Mỹ thập niên 1970.',
    },
  ],
  history:
    'Trước khi có điện ảnh, hiệu ứng này đã sống trong các buổi chiếu đèn chiếu ma thuật thế kỷ 19 dưới tên "dissolving views": hai đèn chiếu chĩa vào cùng một màn, người điều khiển che dần đèn này và mở dần đèn kia để phong cảnh ngày chuyển thành đêm, mùa hè thành mùa đông. Điện ảnh kế thừa cả hiệu ứng lẫn cách đọc ấy. Georges Méliès là một trong những người đầu tiên dùng dissolve để nối các cảnh, như trong Cendrillon (1899) và A Trip to the Moon (1902).\n\nThời phim câm, dissolve được làm ngay trong máy quay: người quay khép dần màn chập ở cuối cú máy, quay ngược cuộn phim lại đúng số khung, rồi mở dần khi quay cú máy kế tiếp. Lệch vài vòng quay tay là hỏng cả hai cảnh. Khi máy in quang học (optical printer) trở thành thiết bị chuẩn của phòng lab vào thập niên 1930, dissolve được tạo từ hai cuộn phim riêng; người dựng chỉ cần đánh dấu điểm bắt đầu và độ dài.\n\nTrong hệ thống [[classical-hollywood|Hollywood cổ điển]], dissolve trở thành dấu câu chuẩn: cắt cho liên tục trong cảnh, dissolve cho "một lúc sau", fade cho hết một hồi. Các chuỗi montage thập niên 1930–1940 gần như được dệt bằng dissolve. Từ thập niên 1960, [[french-new-wave|Làn sóng mới Pháp]] và phim Mỹ hiện đại nghiêng về cắt thẳng, tin rằng khán giả tự hiểu thời gian trôi; dissolve dần mang sắc thái cổ điển, trữ tình hoặc hoài niệm.\n\nDựng phi tuyến biến dissolve thành hiệu ứng có sẵn chỉ cần một cú nhấp chuột, dẫn tới lạm dụng trong video nghiệp dư. Trong phim truyện, nó được dùng ít đi nhưng có chủ ý hơn: cho hồi tưởng, cho đoạn trữ tình, hoặc như một lựa chọn phong cách xuyên suốt.',
  milestones: [
    { year: 'Thế kỷ 19', text: 'Các buổi chiếu đèn chiếu ma thuật phổ biến "dissolving views", chuyển cảnh bằng hai đèn chiếu chồng lên nhau.' },
    { year: '1899', text: 'Méliès dùng dissolve nối các cảnh trong Cendrillon, một trong những ví dụ sớm của dissolve như chuyển cảnh.' },
    { year: '1930s', text: 'Máy in quang học đưa dissolve từ máy quay vào phòng lab; Hollywood chuẩn hoá nó thành dấu hiệu thời gian trôi.' },
    { year: '1941', text: 'Citizen Kane mở đầu bằng chuỗi dissolve tiến dần về ô cửa sổ sáng đèn của Xanadu.' },
    { year: '1960s', text: 'Làn sóng mới và phim Mỹ hiện đại chuyển sang cắt thẳng giữa các cảnh; dissolve thưa dần.' },
    { year: '1990s', text: 'Dựng phi tuyến biến dissolve thành hiệu ứng mặc định trên mọi phần mềm dựng.' },
  ],
  artistry:
    'Dissolve là cách điện ảnh nói "rồi thì" bằng hình. Sức mạnh của nó không nằm ở hai đầu chuyển cảnh mà ở quãng giữa, khi hai hình cùng tồn tại và khán giả buộc phải đọc chúng như một. Những dissolve được nhớ lâu đều khai thác quãng giữa ấy: lỗ thoát nước hoá thành con mắt trong Psycho, hai người cha chạm nhau qua bốn mươi năm trong The Godfather Part II, những bức ảnh tĩnh sống dậy trong La Jetée.\n\nNhược điểm của dissolve là nó dễ thành thói quen và dễ lộ tuổi. Một phim hiện đại dissolve giữa mọi cảnh sẽ có vẻ chậm, mềm, thậm chí sến; dissolve dài kèm nhạc piano đã thành sáo của phim truyền hình tình cảm và video cưới. Vì cắt thẳng là mặc định ngày nay, mỗi dissolve trở thành một dấu nhấn mà khán giả cảm thấy được, nên nó cần có lý do. Những người dùng dissolve hay nhất coi nó là một quyết định về ý nghĩa, không phải một cách làm mềm mối nối.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['nostalgia', 'dreamlike', 'melancholy', 'calm'],
  related: [
    { id: 'standard-cut', note: 'Đối lập: cắt thẳng đổi hình tức thì và trung tính, dissolve kéo dài sự chuyển và tự mang nghĩa thời gian trôi.' },
    { id: 'fade', note: 'Cùng họ chuyển cảnh quang học nhưng fade đi qua màn đen, tạo dấu ngắt mạnh hơn; dissolve nối thẳng hai hình.' },
    { id: 'superimposition', note: 'Dissolve là chồng hình thoáng qua; chồng hình là dissolve bị giữ lại để hai hình cùng tồn tại lâu.' },
    { id: 'match-cut', note: 'Match dissolve là anh em của match cut: cùng nối hai hình bằng hình dạng, nhưng cho chúng chồng lên nhau trong chốc lát.' },
    { id: 'montage', note: 'Chuỗi montage nén thời gian kiểu cổ điển thường được nối bằng các dissolve liên tiếp.' },
    { id: 'elliptical-editing', note: 'Dissolve là một trong những dấu hiệu truyền thống báo cho khán giả rằng một quãng thời gian đã bị lược bỏ.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Định nghĩa và vai trò của dissolve trong hệ chuyển cảnh.' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Dissolve (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Dissolve_(filmmaking)' },
  ],
} satisfies Technique;
