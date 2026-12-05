import type { Technique } from '../../types';

export default {
  id: 'over-the-hip',
  category: 'framing',
  name: 'Over-the-Hip Shot',
  nameVi: 'Cảnh qua hông',
  abbr: 'OTH',
  aliases: ['OTH', 'Over the hip', 'Holster shot', 'Cảnh qua bao súng', 'Góc máy qua hông'],
  tagline: 'Máy hạ xuống ngang thắt lưng, lấy hông và bàn tay một người làm tiền cảnh để nhìn người phía xa.',
  definition:
    'Over-the-hip (cảnh qua hông) là họ hàng thấp của [[over-the-shoulder]]: máy đặt sau hoặc cạnh một nhân vật ở độ cao ngang hông, để phần thân giữa của họ, gồm hông, thắt lưng, cánh tay buông hoặc bàn tay, chiếm một bên tiền cảnh, còn chủ thể thật sự nằm ở trung cảnh hoặc hậu cảnh. Người tiền cảnh mất đầu và mặt, chỉ còn là một khối thân người.\n\nKhung này khác [[hip-level]] ở chỗ nó cần hai lớp: một thân người làm khung và một đối tượng được nhìn qua đó. Nó thường xuất hiện khi hai nhân vật chênh nhau về độ cao, một người đứng và một người ngồi, quỳ hoặc nằm, hoặc khi thứ quan trọng nằm ngay ở hông: khẩu súng trong bao, thanh kiếm, chùm chìa khoá, bàn tay siết lại. Hình ảnh quen thuộc nhất là cuộc đấu súng miền Tây, bàn tay lơ lửng cạnh bao súng ở tiền cảnh và đối thủ nhỏ xíu cuối phố.',
  purpose: [
    'Chỉ vào mối đe doạ: đưa vũ khí hoặc bàn tay sắp hành động lên tiền cảnh, to hơn cả con người ở phía xa, để khán giả chờ đúng khoảnh khắc nó chuyển động.',
    'Thể hiện chênh lệch quyền lực: người đứng chỉ còn là một khối thân không mặt chắn nửa khung, người ngồi hoặc quỳ nhỏ lại bên dưới.',
    'Tước nhân tính của người tiền cảnh: không có mặt, họ thành một chức năng, một quyền uy, một mối nguy, không phải một cá nhân.',
    'Đặt khán giả vào tầm nhìn của trẻ nhỏ hoặc người đang ngồi: thế giới người lớn hiện ra từ thắt lưng trở xuống.',
    'Giữ quan hệ không gian khi OTS bất khả thi: hai người chênh độ cao quá nhiều thì hông người đứng là mốc tự nhiên thay cho vai.',
  ],
  whenToUse: [
    'Đối đầu có vũ khí ở hông: đấu súng, rút kiếm, tay với lấy dùi cui hay còng số tám.',
    'Một người đứng trước một người ngồi, quỳ, nằm: thẩm vấn, trách phạt, cầu xin, cảnh bác sĩ bên giường bệnh.',
    'Cảnh kể từ thế giới của trẻ con hoặc con vật, nơi người lớn không cần có gương mặt.',
    'Khi chi tiết ở tay quan trọng hơn nét mặt người cầm nó: bàn tay run, nắm đấm, vật giấu sau lưng.',
    'Không hợp với thoại thân mật ngang hàng; khung này luôn mang sắc thái bất cân xứng hoặc đe doạ.',
  ],
  howTo: [
    'Xác định thứ sẽ nằm ở tiền cảnh và lý do: bao súng, bàn tay, khối thân chắn lối. Nếu không có gì ở hông đáng nhìn, hãy quay qua vai.',
    'Hạ máy xuống 0,8–1,1 m so với mặt đất với người đứng, dùng chân máy thấp (baby legs), hi-hat trên bục kê, hoặc slider đặt trên thùng. Giữ máy cân ngang, không chúc ngước nhiều để tránh thành góc thấp.',
    'Đặt máy sau và lệch sang một bên hông khoảng 0,5–1 m. Phần hông và tay chiếm 1/4 đến 1/3 khung ở một bên, chủ thể phía xa nằm ở phần còn lại.',
    'Chọn tiêu cự theo ý đồ: ống rộng 24–35mm, khép khẩu T5.6–T8 để cả bàn tay lẫn đối thủ cùng nét theo kiểu Leone; hoặc ống 50–85mm mở khẩu để tiền cảnh nhòe thành một khối tối.',
    'Biên đạo bàn tay: ngón tay co duỗi, tay dịch dần về báng súng, nắm lại. Trong khung này bàn tay chính là diễn viên, cần tập riêng.',
    'Chiếu sáng tách lớp: giữ tiền cảnh tối hơn chủ thể một đến hai stop, hoặc cho viền sáng ngược để hình khối hông và tay rõ nét.',
    'Quay thêm chiều ngược lại để dựng: một khung qua hông đối xứng trong cảnh đấu tay đôi, hoặc góc thấp từ phía người ngồi nhìn lên người đứng.',
    'Ít tiền: đặt máy lên bao cát trên ghế đẩu là đủ độ cao; người tiền cảnh có thể là bất kỳ ai trong đoàn mặc đúng trang phục vì không lộ mặt.',
  ],
  pitfalls: [
    'Tiền cảnh là một mảng vải vô nghĩa: hông không có gì đáng xem, khung chỉ trông như máy đặt nhầm chỗ. Luôn có một chi tiết dẫn mắt: tay, vũ khí, thắt lưng.',
    'Vô tình thành khung gợi dục hoặc gây cười vì máy chĩa vào vùng hông. Kiểm tra bố cục, trang phục và góc lệch trước khi quay.',
    'Tiền cảnh che mất chủ thể khi diễn viên dịch chân; đánh dấu vị trí và giữ khoảng hở cố định giữa cánh tay và thân.',
    'Lẫn với góc thấp: ngước máy quá nhiều làm người ở xa trông bề thế, ngược với ý đồ dồn sức nặng vào tiền cảnh.',
  ],
  specs: [
    { label: 'Độ cao máy', value: '0,8–1,1 m (ngang hông người đứng)' },
    { label: 'Ống kính', value: '24–35mm nét sâu, hoặc 50–85mm tiền cảnh nhòe' },
    { label: 'Khẩu độ', value: 'T5.6–T8 nếu muốn cả tay lẫn đối thủ cùng nét' },
    { label: 'Phần tiền cảnh', value: 'Hông và tay chiếm khoảng 1/4–1/3 khung' },
    { label: 'Thiết bị', value: 'Baby legs, hi-hat, slider thấp hoặc bao cát' },
  ],
  variants: [
    {
      name: 'Qua bao súng',
      text: 'Kiểu của phim miền Tây: bao súng và bàn tay ở tiền cảnh, đối thủ ở cuối phố. Thường quay ống rộng, nét sâu, và cắt xen với đặc tả mắt.',
    },
    {
      name: 'Đứng và ngồi',
      text: 'Qua hông người đứng nhìn xuống người ngồi hoặc quỳ. Người đứng thành khối thân không mặt, áp đảo; đây là dạng dùng nhiều nhất trong cảnh thoại.',
    },
    {
      name: 'Tầm mắt trẻ nhỏ',
      text: 'Máy ở độ cao của một đứa trẻ, người lớn chỉ hiện từ thắt lưng trở xuống ở tiền cảnh. Thế giới người lớn trở nên xa lạ, khó đoán.',
    },
    {
      name: 'Qua chân',
      text: 'Tiền cảnh là đôi chân: chủ thể được nhìn qua khoảng giữa hai chân đang đứng hoặc dưới một cái chân co lên. Hay dùng cho đe doạ hoặc quyến rũ.',
    },
  ],
  examples: [
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      director: 'Sergio Leone',
      craft: 'Quay phim: Tonino Delli Colli',
      scene:
        'Cuộc đấu tay ba ở nghĩa trang Sad Hill. Xen giữa các toàn cảnh và đặc tả mắt là những khung đặt ngang thắt lưng: bao súng và bàn tay nhích dần về báng súng ở tiền cảnh, đối thủ đứng phía xa.',
      why: 'Khán giả được chỉ cho thấy chính xác nơi cái chết sẽ xuất phát. Bàn tay ở tiền cảnh trở thành kim đồng hồ đếm ngược của cả trường đoạn.',
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: 'Quay phim: Robert Surtees',
      scene:
        'Bà Robinson gác một chân lên ghế quầy bar. Máy đặt thấp sau chân bà, và Benjamin đứng lúng túng ở cửa, lọt thỏm trong khoảng tam giác dưới đầu gối cong.',
      why: 'Biến thể qua chân nổi tiếng nhất. Cơ thể người phụ nữ vừa là khung vừa là cái bẫy; Benjamin bị đóng khung theo đúng nghĩa đen trước khi kịp nói ra điều anh nghi ngờ.',
    },
    {
      film: 'E.T. the Extra-Terrestrial',
      year: 1982,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Allen Daviau',
      scene:
        'Suốt phần lớn phim, người lớn ngoài bà mẹ chỉ xuất hiện từ thắt lưng trở xuống: thầy giáo đi giữa các dãy bàn trong giờ mổ ếch, toán đặc vụ với chùm chìa khoá leng keng bên hông.',
      why: 'Spielberg giữ máy ở tầm mắt trẻ con, nên thân người lớn thành những khối vô danh chắn ngang khung. Khán giả đứng hẳn về phía bọn trẻ và E.T., và người lớn chỉ có gương mặt khi họ được tin cậy.',
    },
    {
      film: 'The Quick and the Dead',
      year: 1995,
      director: 'Sam Raimi',
      craft: 'Quay phim: Dante Spinotti',
      scene:
        'Giải đấu súng ở thị trấn Redemption: trước mỗi tiếng chuông đồng hồ, máy áp sát bao súng, những ngón tay co duỗi, rồi nhìn qua đó về phía đối thủ bên kia đường.',
      why: 'Raimi đẩy ngôn ngữ đấu súng của Leone lên mức cường điệu gần như hoạt hình. Phim cho thấy khung qua bao súng đã thành một quy ước mà khán giả hiểu ngay, đủ để đem ra chơi đùa.',
    },
  ],
  history:
    'Cảnh qua hông không có một khoảnh khắc ra đời được ghi nhận rõ; nó tách dần ra từ cảnh qua vai khi các nhà làm phim cần giữ quan hệ không gian giữa hai người chênh nhau về độ cao. Dòng phim miền Tây Mỹ, nơi khẩu súng đeo ở hông là trung tâm của mọi xung đột, đã quen đặt máy thấp để lấy cả bao súng, và [[cowboy-shot]] ra đời từ đúng nhu cầu ấy.\n\nNgười biến khung qua bao súng thành một dấu ấn là [[sergio-leone|Sergio Leone]]. Trong các phim miền Tây quay ở Ý và Tây Ban Nha giữa thập niên 1960, ông tận dụng khung Techniscope rộng và độ nét sâu để đặt bàn tay, khẩu súng thật to ở tiền cảnh đối lại một bóng người nhỏ ở xa, rồi dựng xen với đặc tả đôi mắt. Công thức đó được sao chép và nhại lại trong vô số phim hành động, hoạt hình, quảng cáo về sau.\n\nNhánh thứ hai đến từ những câu chuyện kể ở tầm mắt trẻ nhỏ. Loạt hoạt hình Tom and Jerry thời kỳ đầu hầu như chỉ cho thấy bà chủ nhà từ thắt lưng trở xuống, và Spielberg áp dụng nguyên tắc tương tự cho người lớn trong E.T. (1982). Thuật ngữ over-the-hip phổ biến muộn hơn chính hình ảnh, chủ yếu qua các tài liệu dạy làm phim trực tuyến.',
  milestones: [
    { year: '1930s–1950s', text: 'Phim miền Tây Mỹ định hình thói quen hạ khung để lấy bao súng, mở đường cho các khung đặt ngang hông.' },
    { year: '1940s', text: 'Hoạt hình Tom and Jerry cho thấy người lớn chủ yếu từ thắt lưng trở xuống, một nguyên mẫu của tầm nhìn ngang hông.' },
    { year: '1966', text: 'The Good, the Bad and the Ugly đưa khung qua bao súng vào trường đoạn đấu súng nổi tiếng nhất của thể loại.' },
    { year: '1967', text: 'The Graduate tạo ra khung qua chân kinh điển với Benjamin đứng dưới đầu gối bà Robinson.' },
    { year: '1982', text: 'E.T. giữ máy ở tầm trẻ con, biến người lớn thành những thân người không mặt suốt phần lớn phim.' },
  ],
  artistry:
    'Sức mạnh của cảnh qua hông nằm ở phép hoán dụ: một phần cơ thể đứng thay cho cả con người và ý định của họ. Bàn tay cạnh bao súng nói về cái chết sắp tới rõ hơn bất kỳ gương mặt nào; khối thân không đầu của người lớn nói về quyền uy mà đứa trẻ không hiểu nổi. Leone hiểu rằng tiền cảnh khổng lồ đặt cạnh hậu cảnh tí hon tạo ra sức căng ngay trong một khung tĩnh, trước cả khi có cú cắt nào.\n\nGiới hạn của nó cũng rõ. Đây là khung hình mang tính trình diễn, gắn chặt với một thể loại, nên rất dễ thành nhại: dùng nghiêm túc trong bối cảnh hiện đại, nó có thể gợi tiếng cười ngoài ý muốn. Nó cũng là khung hẹp nghĩa, gần như chỉ nói được hai điều là đe doạ và bất cân xứng. Vì vậy nó hợp làm điểm nhấn một hai lần trong phim hơn là một phần của coverage thường ngày, và hiệu quả nhất khi thứ ở tiền cảnh sắp thật sự làm một việc gì đó.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 1 },
  moods: ['tension', 'power', 'vulnerability', 'dread'],
  related: [
    { id: 'over-the-shoulder', note: 'Cùng nguyên lý tiền cảnh là cơ thể người, nhưng ở tầm vai và dùng cho đối thoại ngang hàng.' },
    { id: 'hip-level', note: 'Chỉ nói về độ cao máy; cảnh qua hông thêm yêu cầu có thân người làm tiền cảnh và một chủ thể nhìn qua đó.' },
    { id: 'cowboy-shot', note: 'Cỡ cảnh cắt ở giữa đùi để lấy bao súng; thường là khung đối diện của cảnh qua hông trong cảnh đấu súng.' },
    { id: 'low-angle', note: 'Dễ lẫn khi máy thấp. Góc thấp ngước lên để tôn chủ thể; qua hông giữ máy gần cân ngang và dồn sức nặng vào tiền cảnh.' },
    { id: 'frame-within-frame', note: 'Cánh tay, hông hay đôi chân tiền cảnh đóng vai trò khung phụ bao lấy chủ thể.' },
    { id: 'extreme-close-up', note: 'Leone cắt từ khung qua bao súng sang đặc tả mắt, tạo cặp tương phản rộng và chặt kinh điển.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Phân tích bố cục tiền cảnh và quan hệ quyền lực trong khung.' },
    { title: 'Something to Do with Death', author: 'Christopher Frayling', year: 2000, kind: 'book', note: 'Tiểu sử Sergio Leone, có phân tích phong cách hình ảnh các trường đoạn đấu súng.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
