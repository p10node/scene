import type { Technique } from '../../types';

export default {
  id: 'match-cut',
  category: 'editing',
  name: 'Match Cut',
  nameVi: 'Cắt khớp',
  aliases: ['Graphic match', 'Cắt khớp hình', 'Cắt tương đồng'],
  tagline: 'Khúc xương tung lên trời trở thành con tàu vũ trụ: hai cảnh cách nhau hàng triệu năm nối liền nhờ một hình dạng chung.',
  definition:
    'Match cut là cú cắt nối hai cú máy khác nhau về không gian, thời gian hoặc chủ thể, nhưng giống nhau ở một yếu tố: hình dạng, vị trí trong khung, hướng chuyển động, màu sắc, hoặc một câu thoại, một tiếng động. Mắt khán giả bám theo yếu tố chung ấy qua mối nối, nên cú cắt vừa trơn tru vừa gây chú ý: que diêm vừa tắt thành mặt trời mọc trên sa mạc, đường mây cắt ngang mặt trăng thành lưỡi dao.\n\nMatch cut khác [[cutting-on-action|cắt theo hành động]] ở chỗ cắt theo hành động nối hai góc nhìn của cùng một hành động trong cùng cảnh, còn match cut nhảy sang một nơi, một thời điểm khác hẳn. Nó khác match dissolve ở chỗ không có lúc hai hình chồng lên nhau như [[dissolve]]: sự tương đồng phải tự đứng vững trong một phần hai mươi tư giây. Vì hình thức giống nhau buộc khán giả so sánh nội dung, match cut thường mang theo một ý: tiếp nối, tương phản hoặc nhân quả.',
  purpose: [
    'Nối hai thời điểm xa nhau trong một nhịp: bỏ qua nhiều năm hay hàng triệu năm mà khán giả vẫn thấy một sợi dây liên tục.',
    'Tạo liên tưởng và ẩn dụ: đặt hai thứ giống hình cạnh nhau buộc người xem so sánh chúng, và nghĩa nảy ra từ sự so sánh đó.',
    'Chuyển cảnh mượt mà có chủ ý: mắt khán giả không phải dò lại khung hình vì điểm chú ý nằm ở cùng một chỗ.',
    'Gây bất ngờ hoặc gây cười: sự giống nhau ngoài dự đoán giữa hai cảnh tương phản tạo một cú nháy mắt với khán giả.',
    'Nhấn mạnh chủ đề: lặp lại hình dạng hay động tác qua nhiều cảnh nối các nhân vật, các thời đại thành một cấu trúc.',
  ],
  whenToUse: [
    'Chuyển giữa hai thời kỳ, hai tuyến truyện hoặc hai nhân vật mà bạn muốn khán giả thấy có liên hệ.',
    'Khi muốn bình luận bằng hình ảnh: so sánh công cụ thô sơ với công nghệ, đời người này với đời người kia.',
    'Mở hoặc khép một hồi phim lớn, nơi cú chuyển cần đủ mạnh để khán giả nhớ.',
    'Khoảnh khắc hài: một động tác ở cảnh trước được nối thẳng vào một kết quả trớ trêu ở cảnh sau.',
    'Không nên dùng khi hai cảnh không có quan hệ ý nghĩa: sự giống nhau chỉ còn là trò khéo tay và khán giả thấy bị lên lớp.',
  ],
  howTo: [
    'Lên kế hoạch từ kịch bản phân cảnh: match cut hiếm khi tự xuất hiện ở bàn dựng nếu không quay chủ động. Vẽ hai khung cạnh nhau và đánh dấu yếu tố cần khớp (hình tròn, đường chéo, động tác giơ tay).',
    'Khi quay cú thứ nhất, ghi lại vị trí chủ thể trong khung, tiêu cự, độ cao máy. Dùng lưới hoặc đánh dấu trên monitor để khi quay cú thứ hai ở nơi khác, đặt chủ thể đúng chỗ đó.',
    'Nếu khớp chuyển động, giữ hướng và tốc độ: vật bay lên từ trái sang phải ở cú trước thì cú sau phải tiếp tục theo hướng ấy. Quay dư để có thể chọn frame khớp nhất.',
    'Ở bàn dựng, chồng hai cú máy ở chế độ overlay để kiểm tra vị trí, rồi chọn điểm cắt ở frame mà yếu tố chung rõ nhất, thường là giữa chuyển động.',
    'Khi cần, chỉnh nhẹ vị trí và cỡ hình (reposition, scale vài phần trăm) ở hậu kỳ để hai khung trùng nhau tại điểm cắt; độ phân giải dư khi quay giúp việc này không làm giảm chất lượng.',
    'Với match cut âm thanh hoặc lời thoại, cho câu nói hay tiếng động bắt đầu ở cảnh trước và kết thúc ở cảnh sau; giữ cùng cao độ, cùng âm lượng để tai nghe thành một.',
    'Xem lại ở tốc độ thật: một match cut tốt được cảm nhận ngay lần xem đầu. Nếu phải tua lại mới thấy, độ khớp chưa đủ hoặc nhịp chưa đúng.',
  ],
  pitfalls: [
    'Khớp không chính xác: lệch vị trí hoặc cỡ hình khiến cú cắt trông như nhầm lẫn. Kiểm tra bằng overlay ngay trên trường quay, không trông chờ hoàn toàn vào hậu kỳ.',
    'Dùng quá nhiều: khi mỗi chuyển cảnh đều là một match cut khéo léo, phim thành chuỗi mánh và khán giả chú ý vào người dựng hơn câu chuyện.',
    'Ẩn dụ quá lộ: phép so sánh quá rõ, như cắt từ đám đông sang đàn cừu, khiến khán giả thấy bị áp đặt.',
    'Giữ cú máy trước quá lâu sau khi yếu tố khớp đã xuất hiện, làm mất độ bất ngờ. Cắt ngay khi hình dạng hoặc động tác đạt điểm rõ nhất.',
  ],
  specs: [
    { label: 'Yếu tố khớp', value: 'Hình dạng, vị trí trong khung, hướng chuyển động, màu, âm thanh, lời thoại' },
    { label: 'Độ dài chuyển cảnh', value: '0 frame khi cắt thẳng; match dissolve thường 12–48 frame' },
    { label: 'Kiểm tra khi quay', value: 'Lưới hoặc đánh dấu vị trí chủ thể trên monitor' },
    { label: 'Kiểm tra khi dựng', value: 'Chồng hai hình ở chế độ overlay tại điểm cắt' },
  ],
  variants: [
    {
      name: 'Khớp đồ hoạ (graphic match)',
      text: 'Khớp hình dạng, đường nét hoặc vị trí trong khung: khúc xương thành vệ tinh, mặt trăng thành con mắt. Bordwell và Thompson gọi quan hệ này là graphic match.',
    },
    {
      name: 'Khớp chuyển động',
      text: 'Hướng và đà của một động tác nối liền qua hai cảnh khác nhau, như cú nhảy lên phao bơi kết thúc trên giường khách sạn trong The Graduate.',
    },
    {
      name: 'Khớp âm thanh và lời thoại',
      text: 'Một câu nói hay tiếng động bắt đầu ở cảnh này và hoàn tất ở cảnh khác, như lời chúc Giáng sinh trong Citizen Kane được nói nốt sau nhiều năm.',
    },
    {
      name: 'Match dissolve',
      text: 'Hai hình khớp nhau được nối bằng dissolve thay vì cắt thẳng. Mềm hơn, thường dùng cho ký ức hoặc thời gian trôi chậm.',
    },
  ],
  examples: [
    {
      film: 'Un Chien Andalou',
      year: 1929,
      director: 'Luis Buñuel',
      scene:
        'Mở đầu phim, một người đàn ông mài dao cạo rồi ra ban công ngước nhìn mặt trăng; một vệt mây mỏng trôi cắt ngang mặt trăng. Phim cắt sang lưỡi dao rạch ngang con mắt của một người phụ nữ.',
      why: 'Đường mây cắt mặt trăng và lưỡi dao cắt con mắt trùng nhau về hình học, nên khán giả gần như cảm thấy nhát cắt trước khi kịp hiểu. Buñuel và Salvador Dalí dùng logic hình ảnh của giấc mơ để tấn công thẳng vào người xem.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Dựng phim: Robert Wise',
      scene:
        'Ông Thatcher tặng cậu bé Charles Kane một chiếc xe trượt tuyết mới và chúc "Merry Christmas". Câu chúc được hoàn tất ở cú máy sau, khi Thatcher đã già đi nhiều năm, nói nốt "and a Happy New Year".',
      why: 'Câu thoại liền mạch nối hai thời điểm cách nhau nhiều năm. Tuổi thơ của Kane biến mất trong một cú cắt, đúng như cách nó bị tước khỏi cậu khi bị đưa khỏi nhà.',
    },
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Dựng phim: Anne V. Coates',
      scene:
        'Trong văn phòng ở Cairo, Lawrence cầm que diêm đang cháy trước mặt rồi thổi tắt. Phim cắt thẳng sang đường chân trời sa mạc rực đỏ lúc mặt trời mọc.',
      why: 'Ngọn lửa nhỏ trong tay và mặt trời khổng lồ nối nhau qua màu sắc và hơi thở, báo hiệu Lawrence sắp bước vào thế giới sẽ nuốt lấy anh. Cú chuyển được làm bằng cắt thẳng chứ không dissolve, và thường được xếp vào hàng match cut nổi tiếng nhất lịch sử điện ảnh.',
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: 'Dựng phim: Sam O\'Steen',
      scene:
        'Benjamin nhảy lên chiếc phao giữa bể bơi nhà bố mẹ. Cú cắt đưa anh đáp xuống người bà Robinson trên giường khách sạn, động tác liền mạch qua hai không gian.',
      why: 'Chuyển động khớp nối hai nơi mà Benjamin trôi dạt trong một mùa hè vô định, cho thấy với anh bể bơi và căn phòng khách sạn đã thành một vòng lặp vô nghĩa như nhau.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Dựng phim: Ray Lovejoy',
      scene:
        'Sau khi phát hiện khúc xương có thể làm vũ khí, một người vượn tung nó lên trời. Khi khúc xương quay lộn trên không, phim cắt sang một vệ tinh thuôn dài trôi trên quỹ đạo Trái Đất.',
      why: 'Một cú cắt bỏ qua hàng triệu năm, nối công cụ đầu tiên với công nghệ đỉnh cao. Hình dạng và hướng chuyển động khớp nhau khiến bước nhảy liền mạch, còn ý nghĩa thì để khán giả tự rút ra.',
    },
    {
      film: 'The Hours',
      year: 2002,
      director: 'Stephen Daldry',
      craft: 'Dựng phim: Peter Boyle',
      scene:
        'Đoạn mở đầu xen kẽ buổi sáng của ba người phụ nữ ở ba thời kỳ: Virginia Woolf năm 1923, Laura Brown năm 1951 và Clarissa Vaughan năm 2001. Những việc thường ngày tương tự nhau, từ lúc thức dậy chuẩn bị cho một ngày tới những bó hoa được mua về hay mang vào nhà, được cắt nối từ người này sang người kia.',
      why: 'Các match cut biến ba câu chuyện cách nhau gần 80 năm thành một câu chuyện về cùng một ngày. Khán giả nhận ra mối liên hệ giữa ba người phụ nữ bằng mắt trước khi cốt truyện giải thích nó.',
    },
  ],
  history:
    'Ý tưởng nối hai cảnh bằng một hình dạng chung có từ phim câm. Các nhà làm phim [[soviet-montage|Xô viết]] thập niên 1920 lý thuyết hoá quan hệ đồ hoạ giữa các cú máy: [[sergei-eisenstein|Eisenstein]] coi xung đột và tương đồng của đường nét, khối, hướng chuyển động là chất liệu của montage. Năm 1929, Un Chien Andalou của Buñuel và Dalí dùng match cut theo logic giấc mơ, nối những hình ảnh không liên quan nhờ hình dạng giống nhau.\n\n[[classical-hollywood|Hollywood cổ điển]] dùng match cut chủ yếu như một cách chuyển cảnh thanh lịch, thường đi cùng dissolve, và Citizen Kane (1941) cho thấy lời thoại cũng có thể làm sợi dây nối. Thập niên 1960 mang lại hai match cut được trích dẫn nhiều nhất: que diêm thành mặt trời trong Lawrence of Arabia (1962) và khúc xương thành vệ tinh trong 2001: A Space Odyssey (1968) của [[stanley-kubrick|Kubrick]], cú cắt thường được gọi là bước nhảy thời gian dài nhất lịch sử điện ảnh.\n\nTừ đó, match cut thành dấu ấn của những đạo diễn có lối dựng hình thức chặt như [[edgar-wright|Edgar Wright]], và của phim nhiều tuyến thời gian như The Hours (2002). Dựng phi tuyến và kỹ xảo số giúp khớp hình chính xác hơn bao giờ hết, nhưng cũng khiến match cut dễ thành mánh: trong quảng cáo và video ca nhạc, nó thường chỉ còn là một chuyển cảnh đẹp mà không mang nghĩa.',
  milestones: [
    { year: '1929', text: 'Un Chien Andalou nối đường mây cắt mặt trăng với lưỡi dao cắt con mắt, match cut theo logic giấc mơ.' },
    { year: '1941', text: 'Citizen Kane nối hai thời điểm cách nhau nhiều năm bằng một câu chúc được nói dở rồi nói nốt.' },
    { year: '1962', text: 'Lawrence of Arabia cắt từ que diêm vừa tắt sang mặt trời mọc trên sa mạc.' },
    { year: '1967', text: 'The Graduate dùng khớp chuyển động để nối bể bơi với phòng khách sạn.' },
    { year: '1968', text: '2001: A Space Odyssey cắt từ khúc xương sang vệ tinh, match cut được trích dẫn nhiều nhất mọi thời.' },
    { year: '2002', text: 'The Hours dùng chuỗi match cut để đan ba câu chuyện ở ba thời kỳ thành một.' },
  ],
  artistry:
    'Match cut là nơi dựng phim gần với thơ nhất: như phép ẩn dụ, nó đặt hai thứ khác nhau cạnh nhau qua một điểm chung và để nghĩa nảy ra từ đó. Cú cắt trong 2001 vẫn được bàn luận sau hơn nửa thế kỷ chính vì nó không giải thích gì; khán giả tự hiểu rằng từ khúc xương đến vệ tinh, lịch sử loài người là lịch sử của công cụ. Một match cut hay vì thế vừa là chuyển cảnh, vừa là luận điểm.\n\nĐiểm yếu của nó là sự khéo léo quá dễ thấy. Khán giả nhận ra match cut ngay, và khi sự tương đồng chỉ là trò chơi hình dạng không mang nghĩa, cú cắt trở thành phô diễn. Truyền hình và quảng cáo hiện đại dùng nó dày đặc đến mức nhiều người coi là sáo. Những người dùng hay nhất, từ Buñuel, Lean đến Kubrick, chỉ dùng một hoặc vài lần trong một phim và đặt nó vào bước ngoặt lớn nhất, nơi cú cắt mang theo cả chủ đề của tác phẩm.',
  ratings: { difficulty: 4, impact: 4, ubiquity: 3, cost: 2 },
  moods: ['revelation', 'elegance', 'awe', 'dreamlike'],
  related: [
    { id: 'standard-cut', note: 'Match cut là cắt thẳng có thêm điều kiện: hai khung giống nhau ở một yếu tố.' },
    { id: 'cutting-on-action', note: 'Dễ nhầm: cắt theo hành động nối hai góc của cùng một động tác trong một cảnh, match cut khớp động tác qua hai cảnh khác nhau.' },
    { id: 'dissolve', note: 'Match dissolve là phiên bản mềm: hai hình khớp chồng lên nhau một lúc thay vì đổi tức thì.' },
    { id: 'smash-cut', note: 'Đối lập về tinh thần: smash cut khai thác sự tương phản đột ngột, match cut khai thác sự giống nhau.' },
    { id: 'jump-cut', note: 'Ngược chiều: jump cut nối hai khoảnh khắc của cùng một cảnh và phô sự đứt quãng, match cut nối hai cảnh khác nhau bằng sự liền mạch.' },
    { id: 'montage', note: 'Quan hệ đồ hoạ giữa các cú máy là một trong những chất liệu mà lý thuyết montage Xô viết khai thác.' },
    { id: 'sound-bridge', note: 'Khi yếu tố khớp là âm thanh hay lời thoại, match cut gần với cầu âm thanh nối hai cảnh.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Khái niệm graphic match và các quan hệ đồ hoạ giữa hai cú máy.' },
    { title: 'Film Form', author: 'Sergei Eisenstein', kind: 'book' },
    { title: 'Cinematic Storytelling', author: 'Jennifer Van Sijll', year: 2005, kind: 'book' },
    { title: 'Match cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Match_cut' },
  ],
} satisfies Technique;
