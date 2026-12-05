import type { Technique } from '../../types';

export default {
  id: 'invisible-cut',
  category: 'editing',
  name: 'Invisible Cut',
  nameVi: 'Cắt giấu',
  aliases: ['Hidden cut', 'Stealth cut', 'Cú cắt ẩn', 'Digital stitch'],
  tagline: 'Máy lướt qua một lưng áo tối, một cột trụ hay một cú lia nhanh, và hai cú máy được hàn thành một như chưa từng tắt máy.',
  definition:
    'Invisible cut (cắt giấu) là cú cắt được nguỵ trang để khán giả không nhận ra rằng có hai cú máy. Người làm phim đặt điểm nối vào một khoảnh khắc khung hình gần như mất hết thông tin: máy lướt sát một mảng tối như lưng áo hay bức tường, một vật đi ngang che kín ống kính, một cú lia nhanh làm nhoè toàn khung. Hai cú máy được quay khớp chuyển động để khi ghép lại, ống kính dường như chưa từng dừng.\n\nKhái niệm này hẹp hơn [[continuity-editing|dựng liên tục]], đôi khi cũng được gọi là "dựng vô hình": dựng liên tục để khán giả thấy cú cắt nhưng không bận tâm tới nó, còn cắt giấu muốn khán giả tin rằng không hề có cú cắt. Đây là công cụ chính để tạo ảo giác [[long-take|cú máy dài]] hoặc cả một bộ phim một cú máy, khác với cú máy dài thật như Russian Ark (2002), quay liền một lần không có điểm nối nào.',
  purpose: [
    'Giữ ảo giác thời gian thực: khán giả cảm thấy họ đang sống cùng nhân vật từng giây, không có quãng nào bị bỏ qua.',
    'Vượt giới hạn vật lý: cuộn phim, dung lượng thẻ nhớ, bối cảnh nằm ở nhiều nơi, cảnh nguy hiểm không thể quay liền, tất cả được nối thành một dòng chảy.',
    'Tạo cảm giác nhập cuộc và căng thẳng: không có cú cắt để thở, khán giả bị giữ trong hành động như bị nhốt cùng nhân vật.',
    'Phô diễn tay nghề có chủ đích: một cảnh trông như một hơi duy nhất gây ấn tượng mạnh, thường được dành cho đoạn mở đầu hoặc cao trào.',
  ],
  whenToUse: [
    'Cú máy dài mà diễn xuất, thời tiết hay độ phức tạp không cho phép quay trọn vẹn trong một lần.',
    'Phim được thiết kế như một cú máy liên tục, cần nối nhiều đoạn quay ở các ngày và địa điểm khác nhau.',
    'Chuyển máy từ ngoài vào trong, từ bối cảnh thật vào phim trường, hoặc từ cảnh quay thật sang cảnh CGI.',
    'Cảnh hành động muốn khán giả tin rằng diễn viên tự thực hiện mọi thứ liền một mạch.',
    'Không nên dùng khi một cú cắt thông thường kể tốt hơn: giữ ảo giác một cú máy rất tốn kém và có thể kéo chú ý về kỹ thuật thay vì câu chuyện.',
  ],
  howTo: [
    'Lên kế hoạch điểm giấu ngay từ phân cảnh: đánh dấu những khoảnh khắc khung hình sẽ đi qua mảng tối, vật che hay cú lia nhanh. Mỗi điểm giấu phải được thiết kế trong blocking, không thể đợi tìm ra ở bàn dựng.',
    'Quay cú trước kết thúc ở vật che và cú sau bắt đầu từ chính vật che đó, cùng ống kính, cùng độ cao máy, cùng tốc độ di chuyển. Ghi lại tiêu cự, khẩu độ, khoảng cách lấy nét, vị trí dolly hoặc gimbal để khớp giữa hai ngày quay.',
    'Kiểu giấu đơn giản nhất: máy lướt sát lưng diễn viên mặc đồ tối hoặc một cột trụ, che kín khung khoảng 4–8 frame. Kiểu thứ hai: một cú whip pan 6–12 frame mà nửa đầu và nửa sau thuộc về hai cú máy khác nhau.',
    'Ở hậu kỳ, đặt điểm cắt vào frame bị che kín nhất; nếu không có frame tối hoàn toàn, dùng mask chạy theo mép vật che hoặc morph vài frame để nối.',
    'Với hai cú máy không có vật che, dùng ghép kỹ thuật số (digital stitch): chồng hai đoạn, khớp chuyển động bằng tracking, rồi thay dần từng vùng hình của cú này bằng cú kia.',
    'Khớp màu và ánh sáng hai bên điểm nối thật kỹ khi color grading; chênh lệch nhỏ về nhiệt độ màu hay độ phơi sáng là thứ làm lộ cú cắt dễ nhất.',
    'Trải âm thanh liền mạch qua điểm nối: cùng một nền tiếng, một đoạn nhạc hay một câu thoại kéo qua, để tai không phát hiện ra điều mắt đã bỏ qua.',
  ],
  pitfalls: [
    'Vật che không phủ kín khung hoặc che quá ngắn, khán giả kịp thấy mép nối; diễn tập và đếm số frame che kín trên monitor.',
    'Lệch chuyển động máy giữa hai cú: tốc độ hay độ cao khác nhau tạo cú giật dù hình đã bị che. Dùng dấu trên sàn, đầu điều khiển từ xa hoặc motion control khi có thể.',
    'Diễn viên đổi vị trí, đạo cụ, hơi thở hay nhịp nói giữa hai cú; người giám sát kịch bản phải ghi chép như với cảnh liên tục khó nhất.',
    'Lặp lại mãi một kiểu giấu, khán giả bắt đầu đoán được điểm nối; thay đổi giữa vật che, lia nhanh và ghép kỹ thuật số.',
    'Hy sinh câu chuyện cho kỹ xảo: nhịp phim bị ép theo yêu cầu không cắt, cảnh kéo dài lê thê ở những chỗ lẽ ra nên cắt.',
  ],
  specs: [
    { label: 'Vùng che kín', value: 'Khoảng 4–8 frame che kín hoặc gần kín toàn khung' },
    { label: 'Whip pan nối', value: '6–12 frame nhoè chuyển động' },
    { label: 'Kiểu giấu', value: 'Mảng tối, vật đi ngang, lia nhanh, ghép kỹ thuật số' },
    { label: 'Thông số cần khớp', value: 'Tiêu cự, độ cao máy, tốc độ di chuyển, khẩu độ, màu' },
  ],
  variants: [
    {
      name: 'Cắt qua mảng tối',
      text: 'Máy lướt sát lưng áo, bức tường hoặc vật tối màu cho tới khi khung gần như đen, cú sau bắt đầu từ chính mảng tối đó. Kiểu của Rope (1948).',
    },
    {
      name: 'Cắt trong cú lia nhanh',
      text: 'Nửa đầu cú whip pan thuộc cú máy trước, nửa sau thuộc cú máy sau; vệt nhoè chuyển động che mối nối. Hay dùng để nối hai địa điểm.',
    },
    {
      name: 'Cắt sau vật đi ngang',
      text: 'Một người, chiếc xe hay cột trụ đi ngang sát ống kính che kín khung trong vài frame, giống một wipe tự nhiên.',
    },
    {
      name: 'Ghép kỹ thuật số',
      text: 'Hai cú máy có chuyển động tương đồng được tracking và hoà dần vào nhau từng vùng, không cần khung đen. Nền tảng của Birdman và 1917.',
    },
  ],
  examples: [
    {
      film: 'Rope',
      year: 1948,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Joseph Valentine, William V. Skall',
      scene:
        'Cả phim diễn ra trong một căn hộ, được quay thành khoảng mười cú máy dài, mỗi cú tối đa gần mười phút, bằng chiều dài một cuộn phim. Khoảng một nửa số điểm nối được giấu bằng cách cho máy lướt sát lưng áo vest tối màu của một nhân vật hoặc nắp chiếc rương; số còn lại là cắt thẳng.',
      why: 'Hitchcock muốn phim trông như diễn ra liên tục theo thời gian thực, đúng với gốc kịch sân khấu. Những cú cắt giấu thô sơ vẫn lộ với người tinh mắt, nhưng chúng là bản thiết kế cho mọi phim "một cú máy" về sau.',
    },
    {
      film: 'Birdman',
      year: 2014,
      director: 'Alejandro González Iñárritu',
      craft: 'Quay phim: Emmanuel Lubezki; dựng phim: Douglas Crise, Stephen Mirrione',
      scene:
        'Gần như cả phim trông như một cú máy liền theo chân Riggan qua hành lang, phòng thay đồ, sân khấu và đường phố quanh nhà hát trong nhiều ngày. Các đoạn quay riêng được nối ở những khoảnh khắc máy đi qua bóng tối, tường, lia nhanh, kết hợp ghép kỹ thuật số.',
      why: 'Không có cú cắt, khán giả bị khoá vào nhịp lo âu của nhân vật, không có chỗ trốn. Ngay cả những quãng thời gian kéo dài nhiều ngày cũng được nối liền trong một dòng chảy, như thể tâm trí Riggan chưa từng được nghỉ.',
    },
    {
      film: 'Irréversible',
      year: 2002,
      director: 'Gaspar Noé',
      craft: 'Quay phim: Benoît Debie, Gaspar Noé; dựng phim: Gaspar Noé',
      scene:
        'Phim Pháp kể một đêm ở Paris theo thứ tự thời gian đảo ngược, qua hơn chục đoạn mà mỗi đoạn trông như một cú máy liền: máy quay xoay lộn, trôi qua hành lang, lướt giữa các nhân vật mà không dừng. Thực tế nhiều đoạn được ghép từ nhiều cú máy; phim quay trên Super 16, chuyển sang dữ liệu số 2K để nối các mối ghép rồi in lại ra 35mm.',
      why: 'Noé cho biết ông chọn lối mỗi cảnh một cú máy vì phải quay xong phim trong sáu tuần. Nhờ cắt giấu bằng xử lý số, các đoạn quay rời vẫn hiện ra như một dòng chảy không lối thoát, và khán giả không có cú cắt nào để né tránh những cảnh khó xem nhất.',
    },
    {
      film: '1917',
      year: 2019,
      director: 'Sam Mendes',
      craft: 'Quay phim: Roger Deakins; dựng phim: Lee Smith',
      scene:
        'Hai hạ sĩ Anh băng qua chiến tuyến để đưa một mệnh lệnh khẩn. Phim được trình bày như hai cú máy liên tục, chỉ ngắt một lần lộ rõ khi Schofield bị ngất. Bên trong mỗi phần, các đoạn quay được nối ở những chỗ máy đi qua hầm tối, sau vật che hay lướt sát cơ thể nhân vật.',
      why: 'Cắt giấu biến cuộc hành trình thành trải nghiệm thời gian thực: khán giả đi từng bước cùng nhân vật, không cú cắt nào cho phép nhảy qua hiểm nguy. Cú ngắt duy nhất lộ ra lại có nghĩa: nó trùng với lúc nhân vật mất ý thức.',
    },
  ],
  history:
    'Nhu cầu giấu cú cắt sinh ra từ giới hạn vật liệu. Một cuộn phim 35mm dài 1.000 feet chỉ chạy khoảng mười phút ở 24 fps, nên khi [[alfred-hitchcock|Alfred Hitchcock]] quyết định quay Rope (1948) như một hành động liên tục, ông buộc phải nối các cuộn với nhau. Giải pháp là cho máy lướt vào một mảng tối trên lưng nhân vật ở cuối cuộn và bắt đầu cuộn mới từ chính mảng tối đó. Kỹ thuật còn thô nhưng là bản thiết kế cho mọi cú cắt giấu về sau.\n\nTrong nhiều thập niên tiếp theo, cắt giấu chủ yếu là mẹo cục bộ trong từng cảnh: một cú lia nhanh nối hai địa điểm, một người đi ngang ống kính, một bức tường tối khi máy chuyển phòng. Người xem hiếm khi biết đến nó, và người làm phim cũng ít khi xây cả bộ phim quanh nó.\n\nKỹ thuật số thay đổi quy mô. Từ thập niên 2000, phần mềm tracking và compositing cho phép ghép hai cú máy không cần mảng đen, chỉ cần chuyển động máy tương đồng. Birdman (2014), do [[emmanuel-lubezki|Emmanuel Lubezki]] quay, đẩy nó tới mức gần như cả bộ phim trông như một cú máy. Spectre (2015) và 1917 (2019) của Sam Mendes, cuốn sau do [[roger-deakins|Roger Deakins]] quay, mang cách làm ấy vào phim hành động và phim chiến tranh quy mô lớn.\n\nSong song là trào lưu ngược lại: phim quay một cú máy thật, không giấu cú cắt nào, như Russian Ark (2002) của Aleksandr Sokurov hay Victoria (2015) của Sebastian Schipper. Sự tồn tại của chúng làm rõ cắt giấu là gì: một ảo giác về sự liên tục, không phải liên tục thật.',
  milestones: [
    { year: '1948', text: 'Rope của Hitchcock giấu điểm nối các cuộn phim sau lưng áo tối của nhân vật.' },
    { year: '2002', text: 'Russian Ark quay một cú máy thật không cắt, thành mốc đối chiếu cho phim một cú máy giả.' },
    { year: '2014', text: 'Birdman dùng cắt giấu và ghép kỹ thuật số để gần như cả phim trông như một cú máy.' },
    { year: '2015', text: 'Đoạn mở đầu Spectre nối phố Mexico City với phim trường Pinewood thành một cú máy liền.' },
    { year: '2019', text: '1917 trình bày cuộc hành quân như hai cú máy liên tục với một điểm ngắt lộ duy nhất.' },
  ],
  artistry:
    'Cắt giấu là nghịch lý của nghề dựng: tay nghề cao nhất thể hiện ở chỗ không ai thấy nó. Giá trị nghệ thuật của nó nằm ở trải nghiệm mà nó cho phép: thời gian liền mạch, không gian được khám phá như người thật bước qua, căng thẳng không có van xả. Trong 1917, việc không có cú cắt khớp với chủ đề: chiến tranh không cho người lính nhảy cóc qua hiểm nguy.\n\nTuy vậy, giới phê bình ngày càng dè dặt với mốt "phim một cú máy". Khi khán giả biết mình đang xem một màn ảo thuật, họ có xu hướng săn điểm nối thay vì theo dõi câu chuyện, và sự liền mạch biến thành phô diễn. Chính Hitchcock, khi trò chuyện với Truffaut, cũng nhìn lại Rope như một thử nghiệm kỹ thuật hơn là một lựa chọn kể chuyện. Cắt giấu tốt nhất khi nó phục vụ cảm giác chứ không phục vụ kỷ lục: khán giả rời rạp nhớ cảm giác bị cuốn đi, không phải con số phút không cắt.',
  ratings: { difficulty: 4, impact: 4, ubiquity: 2, cost: 4 },
  moods: ['tension', 'realism', 'subjectivity', 'energy'],
  related: [
    { id: 'long-take', note: 'Cắt giấu là cách tạo ảo giác cú máy dài; cú máy dài thật không cần giấu gì cả.' },
    { id: 'continuity-editing', note: 'Dựng liên tục làm cú cắt trơn tru nhưng vẫn hiện diện; cắt giấu xoá hẳn sự hiện diện ấy.' },
    { id: 'whip-pan', note: 'Vệt nhoè của cú lia nhanh là một trong những chỗ giấu điểm nối phổ biến nhất.' },
    { id: 'wipe', note: 'Wipe tự nhiên, khi người hay vật đi ngang ống kính, là một dạng cắt giấu.' },
    { id: 'steadicam', note: 'Phần lớn các cú máy dài được nối giấu hiện nay được quay bằng Steadicam hoặc gimbal.' },
    { id: 'cutting-on-action', note: 'Cùng mục tiêu che mối nối, nhưng cắt theo hành động vẫn để khán giả thấy đổi góc máy.' },
  ],
  references: [
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock bàn về cách quay và giới hạn của Rope.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Long take', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Long_take' },
  ],
} satisfies Technique;
