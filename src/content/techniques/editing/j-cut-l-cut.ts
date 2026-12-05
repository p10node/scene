import type { Technique } from '../../types';

export default {
  id: 'j-cut-l-cut',
  category: 'editing',
  name: 'J-Cut and L-Cut',
  nameVi: 'Cắt lệch tiếng (J-cut, L-cut)',
  aliases: ['Split edit', 'J-cut', 'L-cut', 'Audio lead', 'Audio lag', 'Cắt lệch tiếng'],
  tagline: 'Ta nghe tiếng còi tàu trước khi thấy đoàn tàu, hoặc vẫn nghe câu nói khi hình đã chuyển sang gương mặt người nghe.',
  definition:
    'J-cut và L-cut là hai dạng split edit (cắt lệch): điểm cắt tiếng và điểm cắt hình không trùng nhau. Ở J-cut, âm thanh của cú máy sau bắt đầu trước khi hình của nó xuất hiện: ta nghe tiếng còi tàu khi hình vẫn ở cảnh cũ. Ở L-cut, âm thanh của cú máy trước tiếp tục sau khi hình đã chuyển: giọng nhân vật A vẫn nói trong khi ta nhìn gương mặt nhân vật B. Tên gọi gợi từ hình dạng mối nối trên timeline, khi rãnh tiếng lệch sang trái thành chữ J, lệch sang phải thành chữ L.\n\nTrong đối thoại, đây là cách dựng mặc định của phim chuyên nghiệp, đến mức khán giả gần như không nhận ra. Khi phần lệch nối hai cảnh khác nhau, kỹ thuật này trùng với [[sound-bridge|cầu âm thanh]]. Khác [[standard-cut|cắt thẳng]], nơi hình và tiếng đổi cùng lúc như một bức tường, cắt lệch làm mối nối mềm đi vì tai và mắt không chuyển cảnh ở cùng một khoảnh khắc.',
  purpose: [
    'Làm mềm mối nối: tai đi trước hoặc đi sau mắt nên cú cắt không còn là một cú đổi đột ngột, cảnh trôi liền hơn.',
    'Dẫn khán giả sang cảnh mới: J-cut gieo âm thanh của nơi sắp tới, khiến khán giả tò mò và sẵn sàng cho hình ảnh tiếp theo.',
    'Giữ phản ứng trên màn ảnh: L-cut cho phép ở lại trên gương mặt người nghe trong khi câu nói vẫn tiếp diễn, và phản ứng thường kể nhiều hơn lời thoại.',
    'Mô phỏng cách ta cảm nhận thật: ngoài đời ta nghe một tiếng động rồi mới quay đầu nhìn, J-cut tái tạo phản xạ ấy.',
    'Nối ý giữa hai cảnh: câu nói, tiếng động hay bản nhạc tràn qua mối nối biến hai cảnh rời thành một mạch.',
  ],
  whenToUse: [
    'Mọi cảnh đối thoại, để cắt sang người nghe trước khi người nói dứt câu, hoặc nghe câu trả lời trước khi thấy người trả lời.',
    'Chuyển cảnh cần mượt mà không muốn dùng dissolve: cho tiếng của cảnh sau vào sớm 0,5–2 giây.',
    'Khi một âm thanh ngoài khung là động cơ để cắt: tiếng gõ cửa, chuông điện thoại, tiếng gọi tên.',
    'Phỏng vấn và phim tài liệu: để giọng người nói phủ lên hình minh hoạ, rồi mới cắt về gương mặt họ.',
    'Không nên dùng khi cần một cú đổi dứt khoát, như cú sốc hay mở một phần mới: lúc đó cắt thẳng cả hình lẫn tiếng mạnh hơn.',
  ],
  howTo: [
    'Khi quay, ghi tiếng thoại sạch cho mọi góc, kể cả khi máy quay người nghe (diễn viên kia vẫn đọc thoại thật), và ghi room tone 30–60 giây cho mỗi bối cảnh để có chất liệu nối.',
    'Ở bàn dựng, ráp thẳng trước, hình và tiếng cắt cùng chỗ, để xác định nhịp cảnh; sau đó mới tạo các split edit.',
    'Tạo L-cut: tách liên kết hình và tiếng, kéo điểm cắt hình của cú trước sớm hơn vào lúc người nói đang nói, giữ nguyên tiếng. Dùng roll edit chỉ trên rãnh hình.',
    'Tạo J-cut: kéo đầu rãnh tiếng của cú sau sớm hơn, chồng lên phần cuối cú trước. Mức lệch trong thoại thường từ vài frame đến khoảng 1–2 giây, ở chuyển cảnh có thể dài hơn.',
    'Chọn điểm cắt hình theo phản ứng: cắt sang người nghe khi gương mặt họ bắt đầu thay đổi, không nhất thiết đúng ở cuối câu của người nói.',
    'Xử lý tiếng ở vùng chồng: crossfade vài frame giữa hai nguồn, giữ room tone liên tục, hạ nhẹ tiếng nền của cảnh sau trong phần lệch để không bị dày tiếng.',
    'Xem lại cả cảnh ở tốc độ thật, cả bằng tai nghe lẫn loa: nhịp tốt là khi khán giả không nhận ra điểm cắt nào, chỉ thấy cuộc trò chuyện trôi.',
  ],
  pitfalls: [
    'Lệch quá dài khiến khán giả bối rối: nghe giọng mà không biết ai nói, hoặc tiếng cảnh mới vào quá sớm làm hỏng cao trào cảnh cũ.',
    'Quên room tone: vùng chồng có hai nền tiếng khác nhau hoặc một khoảng lặng chết, làm lộ mối nối còn rõ hơn cắt thẳng.',
    'Lệch máy móc ở mọi cú cắt, không có lý do: cảnh mất nhịp và các cú cắt trở nên nhão.',
    'Lệch khẩu hình: cắt hình về người nói trong lúc tiếng đang lệch khiến môi không khớp lời. Kiểm tra đồng bộ ở mọi chỗ có người nói trong hình.',
  ],
  specs: [
    { label: 'Độ lệch trong thoại', value: 'Vài frame đến khoảng 1–2 giây' },
    { label: 'Độ lệch chuyển cảnh', value: 'Khoảng 0,5–3 giây tiếng của cảnh sau hoặc cảnh trước' },
    { label: 'Crossfade tiếng', value: 'Vài frame tại điểm nối tiếng' },
    { label: 'Room tone', value: '30–60 giây cho mỗi bối cảnh' },
    { label: 'Công cụ', value: 'Tách liên kết hình và tiếng, roll edit trên một rãnh' },
  ],
  variants: [
    {
      name: 'J-cut',
      text: 'Tiếng của cú sau vào trước hình của nó. Dẫn khán giả sang không gian hoặc nhân vật mới, mô phỏng việc nghe trước rồi mới nhìn.',
    },
    {
      name: 'L-cut',
      text: 'Tiếng của cú trước kéo dài sang hình của cú sau. Hay dùng để giữ câu thoại trên gương mặt người nghe, hoặc để dư âm một cảnh tràn sang cảnh kế.',
    },
    {
      name: 'Cầu âm thanh giữa hai cảnh',
      text: 'Khi phần lệch nối hai cảnh khác thời gian hay địa điểm, kỹ thuật này thường được gọi là sound bridge, như tiếng hét hoá thành tiếng còi tàu trong The 39 Steps.',
    },
    {
      name: 'Lệch tiếng trong phim tài liệu',
      text: 'Lời người được phỏng vấn phủ lên hình minh hoạ rồi mới cắt về gương mặt họ, hoặc ngược lại, giúp phần phỏng vấn và phần hình hoà làm một.',
    },
  ],
  examples: [
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      scene:
        'Bà Beckmann chờ con gái Elsie đi học về và gọi tên con qua lòng cầu thang. Tiếng gọi "Elsie!" tiếp tục vang trên những cú máy không người: cầu thang trống, gác xép phơi đồ, chỗ ngồi còn trống bên bàn ăn, quả bóng lăn ra khỏi bụi cây, chiếc bóng bay vướng vào dây điện.',
      why: 'Giọng người mẹ ở lại trong khi hình đã đi xa, nối căn hộ với nơi Elsie bị giết mà không cần cho thấy vụ án. Khán giả hiểu điều tồi tệ nhất trước khi người mẹ biết.',
    },
    {
      film: 'The 39 Steps',
      year: 1935,
      director: 'Alfred Hitchcock',
      scene:
        'Bà giúp việc bước vào căn hộ, phát hiện xác người phụ nữ và há miệng hét. Thay cho tiếng hét là tiếng còi tàu rít lên, và hình cắt sang đoàn tàu lao ra khỏi đường hầm, nơi Hannay đang chạy trốn.',
      why: 'Âm thanh của cảnh sau chen vào hình của cảnh trước, biến tiếng hét thành tiếng còi và nối thẳng việc phát hiện vụ án với kẻ bị tình nghi đang trốn chạy. Một cú cắt lệch vừa tiết kiệm thời gian, vừa gây sốc, vừa mang chất hài đen của Hitchcock.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Thiết kế âm thanh: Walter Murch',
      scene:
        'Mở đầu phim, rừng cọ bùng cháy trong bom napalm giữa tiếng cánh quạt trực thăng. Qua những lần hoà tan chậm và chồng hình kéo dài, gương mặt Willard trong phòng khách sạn ở Sài Gòn hiện lên trên nền rừng lửa, cánh quạt trực thăng nhập vào chiếc quạt trần trên đầu anh, còn tiếng trực thăng vẫn tiếp diễn và gắn vào hình chiếc quạt khi anh dần tỉnh.',
      why: 'Đây không phải L-cut trên một cú cắt thẳng mà là hoà tan hình kèm âm thanh kéo dài, nhưng cùng nguyên lý: tiếng chiến trường vẫn ở lại khi hình đã về căn phòng, cho thấy Willard dù nằm trong khách sạn vẫn mắc kẹt trong chiến tranh. Cách Murch kéo dài và biến đổi âm thanh qua chuyển cảnh biến một kỹ thuật dựng thông thường thành cánh cửa vào tâm trí nhân vật.',
    },
    {
      film: 'The Social Network',
      year: 2010,
      director: 'David Fincher',
      craft: 'Dựng phim: Kirk Baxter, Angus Wall',
      scene:
        'Phim chuyển qua lại giữa hai phòng lấy lời khai và những sự kiện ở Harvard vài năm trước. Nhiều chuyển cảnh giữa hai mốc thời gian được nối bằng lời thoại lệch khỏi hình: tiếng của mốc sau vào trước, hoặc câu nói của mốc trước còn vang khi hình đã chuyển.',
      why: 'Lời thoại dày đặc của Aaron Sorkin chảy liên tục qua các mối nối, nên khán giả theo được hai dòng thời gian mà không cần chú thích. Lời khai và ký ức như đang đối chất với nhau ngay tại điểm cắt.',
    },
  ],
  history:
    'Cắt lệch tiếng chỉ trở nên khả thi khi phim có âm thanh đồng bộ cuối thập niên 1920 và người dựng có thể xử lý hình và tiếng như hai dải riêng. Ngay những năm đầu phim nói, các đạo diễn như Fritz Lang và [[alfred-hitchcock|Alfred Hitchcock]] đã khai thác việc âm thanh đi trước hoặc ở lại sau hình: tiếng gọi "Elsie!" trong M (1931), tiếng hét thành tiếng còi tàu trong The 39 Steps (1935). Trong [[classical-hollywood|Hollywood cổ điển]], người dựng thoại thường xuyên chồng lời lên hình người nghe, dù kỹ thuật chưa có tên riêng; nghề gọi chung là overlap hay split edit.\n\nTrên bàn dựng phim nhựa, tạo một split edit nghĩa là cắt và dán riêng dải tiếng từ tính, căn lại theo vạch đồng bộ, khá tốn công. Từ thập niên 1970, những người như [[walter-murch|Walter Murch]] coi âm thanh là nửa còn lại của dựng phim, và Apocalypse Now (1979) cho thấy âm thanh có thể trượt qua và biến hình qua các mối nối.\n\nKhi dựng phi tuyến phổ biến từ thập niên 1990, việc tách hình và tiếng chỉ còn là một thao tác chuột, và cái tên J-cut, L-cut, gợi từ hình dạng mối nối trên timeline, trở thành cách gọi thông dụng. Ngày nay, đây là thứ người học dựng tiếp cận ngay sau cắt thẳng, có mặt trong phim truyện, phim tài liệu, truyền hình và cả video trên mạng.',
  milestones: [
    { year: '1927', text: 'The Jazz Singer mở đầu kỷ nguyên phim nói; hình và tiếng trở thành hai chất liệu mà người dựng có thể lệch khỏi nhau.' },
    { year: '1931', text: 'M của Fritz Lang để tiếng gọi của người mẹ vang trên những không gian trống, một L-cut kinh điển.' },
    { year: '1935', text: 'The 39 Steps thay tiếng hét bằng tiếng còi tàu, một trong những cú cắt lệch nổi tiếng nhất của Hitchcock thời làm phim ở Anh.' },
    { year: '1979', text: 'Apocalypse Now, với Walter Murch phụ trách âm thanh, cho thấy âm thanh có thể trượt và biến hình qua mối nối.' },
    { year: '1990s', text: 'Dựng phi tuyến biến split edit thành thao tác đơn giản; cái tên J-cut, L-cut trở nên thông dụng.' },
  ],
  artistry:
    'J-cut và L-cut là ví dụ điển hình của nghệ thuật vô hình: làm đúng thì không ai nhận ra, nhưng thiếu chúng, một cảnh thoại lập tức trông như phim nghiệp dư, mỗi câu nói bị chặt gọn ở hai đầu như những khối gạch xếp cạnh nhau. Giá trị của chúng nằm ở chỗ tách tai và mắt khán giả, để mỗi giác quan dẫn đường cho giác quan kia. Âm thanh thường được cảm nhận ở tầng ít ý thức hơn hình ảnh, và cắt lệch là cách khai thác chính tầng đó.\n\nỞ mức cao nhất, cắt lệch không chỉ làm mềm mối nối mà tạo nghĩa: tiếng gọi của người mẹ trong M biến những không gian trống thành lời báo tử, tiếng trực thăng trong Apocalypse Now biến căn phòng khách sạn thành chiến trường. Giới hạn của kỹ thuật nằm ở chính sự phổ biến: dùng theo phản xạ ở mọi điểm cắt, nó làm cảnh nhão đi và xoá mất những cú ngắt dứt khoát mà đôi khi một cảnh rất cần.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['realism', 'intimacy', 'calm', 'subjectivity'],
  related: [
    { id: 'sound-bridge', note: 'Gần như trùng khi phần lệch nối hai cảnh khác nhau; J-cut, L-cut là cách gọi của người dựng, sound bridge là cách gọi theo âm thanh.' },
    { id: 'standard-cut', note: 'Điểm xuất phát: cắt thẳng hình và tiếng cùng chỗ, rồi lệch tiếng để mềm hoá.' },
    { id: 'reaction-shot', note: 'L-cut là cách tự nhiên nhất để đưa cú máy phản ứng vào giữa một câu thoại.' },
    { id: 'shot-reverse-shot', note: 'Cảnh đối đáp gần như luôn dùng cắt lệch để tránh nhịp bóng bàn.' },
    { id: 'offscreen-sound', note: 'J-cut thường bắt đầu bằng một âm thanh ngoài khung, rồi hình mới bắt kịp.' },
    { id: 'dissolve', note: 'Cùng làm mềm chuyển cảnh, nhưng cắt lệch làm việc đó bằng tai trong khi hình vẫn cắt thẳng.' },
  ],
  references: [
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book' },
    { title: 'Audio-Vision', author: 'Michel Chion', kind: 'book', note: 'Lý thuyết về quan hệ giữa âm thanh và hình ảnh trên màn ảnh.' },
    { title: 'J cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/J_cut' },
    { title: 'L cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/L_cut' },
  ],
} satisfies Technique;
