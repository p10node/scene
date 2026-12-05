import type { Technique } from '../../types';

export default {
  id: 'depth-staging',
  category: 'composition',
  name: 'Depth Staging',
  nameVi: 'Dàn cảnh chiều sâu',
  aliases: ['Staging in depth', 'Deep staging', 'Dàn dựng theo trục sâu'],
  tagline: 'Hành động được xếp lớp từ sát ống kính tới tận cuối phòng, và mỗi lớp đều kể một phần câu chuyện.',
  definition:
    'Depth staging (dàn cảnh chiều sâu) là cách sắp đặt diễn viên, đồ vật và hành động dọc theo trục sâu của khung hình, từ tiền cảnh sát ống kính tới trung cảnh và hậu cảnh xa. Thay vì dàn người thành một hàng ngang trước máy, đạo diễn đặt họ ở những khoảng cách khác nhau, cho họ đi vào và đi ra theo chiều sâu, để những gì diễn ra ở phía sau tương tác với những gì diễn ra ở phía trước. Khán giả có thể theo dõi hai, ba lớp sự kiện trong cùng một cú máy.\n\nDàn cảnh chiều sâu hay bị đồng nhất với [[deep-focus]], nhưng đó là hai thứ khác nhau: deep focus là kỹ thuật ống kính giữ mọi lớp cùng nét, còn depth staging là quyết định dàn cảnh. Có thể dàn cảnh chiều sâu với [[shallow-focus|độ sâu trường ảnh nông]] và chuyển nét giữa các lớp. Đối cực của nó là [[planimetric-composition|bố cục mặt phẳng]], nơi mọi thứ được xếp song song với mặt phẳng nền.',
  purpose: [
    'Kể nhiều tuyến trong một khung: một người nói ở tiền cảnh, người khác lắng nghe hoặc làm việc khác ở hậu cảnh, quan hệ giữa họ hiện ra mà không cần cắt.',
    'Dựng quan hệ quyền lực bằng kích thước: người ở tiền cảnh to lớn, áp đảo; người ở hậu cảnh nhỏ bé, bị lấn át hoặc bị bỏ rơi.',
    'Trao quyền chọn lựa cho khán giả: không có cú cắt chỉ định phải nhìn đâu, người xem tự dò khung hình, điều André Bazin từng đề cao.',
    'Tạo căng thẳng: thứ gì đó đang diễn ra ở hậu cảnh mà nhân vật ở tiền cảnh không biết, khán giả nín thở chờ hai lớp va vào nhau.',
    'Tạo không gian thật: căn phòng có tường, có cửa, có lối đi, thế giới phim trở nên đáng tin và có trọng lượng.',
  ],
  whenToUse: [
    'Cảnh nhiều nhân vật mà quan hệ không gian giữa họ chính là nội dung: gia đình, cuộc họp, bữa tiệc.',
    'Khi một nhân vật bị gạt ra ngoài trong lúc người khác quyết định số phận họ ở tiền cảnh.',
    'Cảnh hồi hộp: mối nguy tiến lại từ phía sau, khán giả thấy trước nhân vật.',
    'Cú máy dài cần nhịp nội tại: diễn viên di chuyển giữa các lớp thay cho cú cắt.',
    'Ít phù hợp khi bối cảnh chật, thiếu chiều sâu, hoặc khi cảnh cần dồn toàn bộ chú ý vào một gương mặt.',
  ],
  howTo: [
    'Chọn bối cảnh có chiều sâu thật: hành lang, phòng thông nhau, cửa sổ nhìn ra ngoài. Mở các cánh cửa giữa các phòng để tạo thêm lớp.',
    'Phân lớp khi blocking: xác định ai ở tiền cảnh (cách máy 1–2 m), ai ở trung cảnh (3–5 m), ai ở hậu cảnh (6 m trở lên), và ai di chuyển giữa các lớp vào lúc nào.',
    'Chọn ống kính: 18–32mm (Super 35) kéo dãn khoảng cách giữa các lớp, làm tiền cảnh to và hậu cảnh xa; ống tele nén các lớp lại sát nhau.',
    'Quyết định chiến lược nét: khép khẩu T5.6–T11 và tăng sáng để giữ nhiều lớp cùng nét; hoặc mở khẩu và lên kế hoạch kéo nét giữa các lớp; hoặc dùng split diopter cho hai lớp cách xa nhau.',
    'Dẫn mắt khán giả bằng ánh sáng, chuyển động và âm thanh: lớp quan trọng được chiếu sáng hơn, chuyển động nhiều hơn hoặc mang tiếng nói, dù không ở gần máy nhất.',
    'Tránh để các lớp che nhau: dịch diễn viên lệch nhau theo chiều ngang để từ ống kính nhìn vào, mỗi gương mặt đều có chỗ.',
    'Phương án ít tiền: cảm biến nhỏ hoặc ISO cao giúp khép khẩu sâu mà không cần nhiều đèn; đèn thực tế (practical) trong phòng tạo hậu cảnh có chiều sâu.',
  ],
  pitfalls: [
    'Lớp hậu cảnh quá tối hoặc quá mờ khiến hành động phía sau không ai nhận ra, chiều sâu chỉ còn là trang trí.',
    'Quá nhiều hành động cùng lúc, khán giả không biết nhìn đâu. Luôn xác định một lớp chủ đạo ở mỗi thời điểm.',
    'Diễn viên che nhau khi di chuyển giữa các lớp. Tập blocking với máy đặt đúng vị trí thật.',
    'Dùng ống rộng sát mặt người ở tiền cảnh làm méo gương mặt ngoài ý muốn.',
  ],
  specs: [
    { label: 'Ống kính', value: '18–32mm (Super 35) để kéo dãn các lớp' },
    { label: 'Khẩu độ', value: 'T5.6–T11 nếu muốn mọi lớp cùng nét' },
    { label: 'Số lớp hành động', value: '2–3 lớp: tiền cảnh, trung cảnh, hậu cảnh' },
    { label: 'Thiết bị hỗ trợ', value: 'Split diopter, follow focus, đèn đủ mạnh cho khẩu khép' },
  ],
  variants: [
    {
      name: 'Tiền cảnh lớn, hậu cảnh hành động',
      text: 'Một gương mặt hoặc vật thể lớn ở sát ống kính, sự kiện chính diễn ra nhỏ ở phía sau. Kiểu mẫu của Citizen Kane.',
    },
    {
      name: 'Di chuyển theo trục sâu',
      text: 'Nhân vật đi từ hậu cảnh lên tiền cảnh hoặc ngược lại, đổi cỡ cảnh ngay trong cú máy mà không cần cắt.',
    },
    {
      name: 'Chiều sâu qua khung cửa',
      text: 'Các lớp được ngăn bởi khung cửa, cửa sổ, vách ngăn; mỗi phòng là một lớp của câu chuyện.',
    },
    {
      name: 'Chiều sâu với nét nông',
      text: 'Nhiều lớp nhưng chỉ một lớp nét tại một thời điểm, chuyển nét để dẫn chú ý; phổ biến trong phim đương đại quay bằng cảm biến lớn.',
    },
  ],
  examples: [
    {
      film: 'The Rules of the Game',
      year: 1939,
      director: 'Jean Renoir',
      craft: 'Quay phim: Jean Bachelet',
      scene:
        'Buổi dạ tiệc ở lâu đài La Colinière: trong khi chủ nhà và khách khứa xem các tiết mục ở phòng chính, những cuộc rượt đuổi, tán tỉnh và ghen tuông diễn ra đồng thời ở các phòng phía sau và hành lang, nhìn thấy qua các khung cửa mở.',
      why: 'Renoir để nhiều tầng lớp và nhiều câu chuyện cùng tồn tại trong một khung, không ưu tiên ai. Chiều sâu biến cả lâu đài thành một xã hội thu nhỏ đang hỗn loạn mà không ai chịu nhìn thấy.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Trong căn nhà trọ, mẹ của Kane ký giấy giao con cho chủ ngân hàng Thatcher ở tiền cảnh, người cha phản đối yếu ớt ở trung cảnh, còn cậu bé Charles vô tư chơi đùa trên tuyết ngoài cửa sổ ở hậu cảnh.',
      why: 'Số phận đứa trẻ được quyết định trong cùng một khung với chính nó mà nó không hay biết. Ba lớp không gian là ba vị thế: người quyết định, người bất lực, người bị định đoạt.',
    },
    {
      film: 'The Best Years of Our Lives',
      year: 1946,
      director: 'William Wyler',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Trong quán bar, Homer và người chú chơi piano ở tiền cảnh, Al đứng xem, còn ở hậu cảnh xa, trong buồng điện thoại, Fred gọi cuộc điện thoại chấm dứt quan hệ với Peggy, con gái của Al.',
      why: 'André Bazin phân tích cảnh này như ví dụ cho sức mạnh của chiều sâu: khán giả, giống Al, bị kẹt giữa màn trình diễn vui vẻ phía trước và bi kịch thầm lặng phía sau, và phải tự chọn nhìn đâu.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Alfonso Cuarón',
      scene:
        'Cleo và bà chủ nhà lớn tuổi đi mua nôi trong một cửa hàng đồ gỗ. Qua ô cửa kính lớn ở hậu cảnh, cuộc đàn áp sinh viên ngày Corpus Christi năm 1971 nổ ra trên phố, rồi tràn vào chính cửa hàng.',
      why: 'Lịch sử chính trị và đời tư của Cleo nằm trên hai lớp của cùng một khung, cho tới khi lớp phía sau xâm nhập lớp phía trước. Chiều sâu biến biến cố lớn thành thứ ập đến với một người bình thường.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Quay phim: Hong Kyung-pyo',
      scene:
        'Ba cha con nhà Kim nằm nép dưới gầm chiếc bàn trà dài và thấp trong phòng khách, trong khi vợ chồng chủ nhà Park nằm trên sofa ngay cạnh, trò chuyện mà không hề hay biết.',
      why: 'Hai gia đình ở hai tầng của cùng một không gian, cách nhau vài mét mà như hai thế giới. Bong dùng vị trí thấp và cao, gần và xa để nói về giai cấp mà không cần một câu thoại nào về nó.',
    },
  ],
  history:
    'Dàn cảnh chiều sâu có mặt từ những thước phim đầu tiên: đoàn tàu trong phim của anh em Lumière (quay năm 1895, chiếu công khai đầu năm 1896) chạy chéo từ cuối sân ga tới sát ống kính. Theo nghiên cứu của David Bordwell, nhiều đạo diễn châu Âu thập niên 1910, như Louis Feuillade ở Pháp hay Yevgeni Bauer ở Nga, đã phát triển lối dàn cảnh nhiều lớp rất tinh vi trong những cú máy dài, trước khi lối dựng cắt cảnh của Mỹ chiếm ưu thế.\n\nThập niên 1930, [[poetic-realism|Hiện thực thi ca Pháp]] và đặc biệt Jean Renoir đưa chiều sâu trở lại, với những cú máy cho thấy các phòng nối nhau và đám đông chuyển động ở nhiều lớp. Năm 1941, Orson Welles và [[gregg-toland|Gregg Toland]] kết hợp dàn cảnh chiều sâu với deep focus trong Citizen Kane, nhờ phim âm bản nhạy hơn, ống kính tráng phủ và đèn mạnh. André Bazin coi đây là bước tiến về hiện thực: khán giả được tự do chọn nhìn đâu thay vì bị cú cắt chỉ định.\n\nMàn ảnh rộng thập niên 1950 kéo dàn cảnh sang chiều ngang, vì ống anamorphic đời đầu khó giữ nét sâu. Từ thập niên 1970, ống tele và zoom nén không gian, rồi lối dựng nhanh mà Bordwell gọi là "liên tục tăng cường" khiến cảnh thoại được kể bằng những cận cảnh rời. Dàn cảnh chiều sâu vẫn sống ở những đạo diễn đặt niềm tin vào cú máy dài và dàn cảnh, như Hầu Hiếu Hiền, Alfonso Cuarón hay [[bong-joon-ho|Bong Joon-ho]].',
  milestones: [
    { year: '1896', text: 'Phim đoàn tàu của anh em Lumière (quay năm 1895) ra mắt công chúng: đoàn tàu lao từ cuối khung tới sát ống kính, cho thấy sức mạnh của trục sâu.' },
    { year: '1910s', text: 'Feuillade, Bauer và nhiều đạo diễn châu Âu phát triển lối dàn cảnh nhiều lớp trong các cú máy dài.' },
    { year: '1939', text: 'The Rules of the Game dàn những câu chuyện song song qua các phòng thông nhau của một lâu đài.' },
    { year: '1941', text: 'Citizen Kane kết hợp dàn cảnh chiều sâu với deep focus, thành chuẩn mực được trích dẫn mãi về sau.' },
    { year: '1953', text: 'CinemaScope ra đời; ống anamorphic đời đầu đẩy dàn cảnh sang chiều ngang.' },
    { year: '2018', text: 'Roma dùng các lớp không gian để đặt biến cố chính trị và đời tư vào cùng một khung.' },
  ],
  artistry:
    'Dàn cảnh chiều sâu là phép thử năng lực đạo diễn đúng nghĩa: khi không cắt, mọi quan hệ giữa các nhân vật phải được diễn đạt bằng vị trí, khoảng cách và chuyển động. Bazin đề cao nó như một đạo đức của điện ảnh, vì nó tôn trọng sự thống nhất của không gian và để khán giả tự đọc ý nghĩa. Bordwell nhìn nó như một tay nghề đang mai một: nhiều phim đương đại kể cảnh thoại bằng chuỗi cận cảnh rời, đánh mất khả năng nói bằng bố cục mà các đạo diễn thập niên 1910 hay 1940 từng có.\n\nGiới hạn của nó là đòi hỏi cao: bối cảnh có chiều sâu, ánh sáng đủ cho khẩu khép, diễn viên và ê-kíp tập kỹ, và khán giả chịu tập trung. Dàn cảnh chiều sâu thành phô trương khi các lớp chỉ để khoe khung hình mà không có quan hệ kịch tính, hoặc khi tiền cảnh khổng lồ thành một chữ ký lặp lại. Ở đỉnh cao, như Renoir hay Bong Joon-ho, chiều sâu không phải hiệu ứng mà là cách nhìn: thế giới luôn có nhiều điều diễn ra cùng lúc, và vị trí của mỗi người trong đó đã là một câu chuyện.',
  ratings: { difficulty: 4, impact: 3, ubiquity: 3, cost: 3 },
  moods: ['tension', 'realism', 'objectivity', 'power', 'isolation'],
  related: [
    { id: 'deep-focus', note: 'Kỹ thuật ống kính giữ mọi lớp cùng nét; thường đi cặp nhưng không đồng nghĩa với dàn cảnh chiều sâu.' },
    { id: 'shallow-focus', note: 'Vẫn có thể dàn cảnh nhiều lớp với nét nông, chỉ một lớp rõ tại một thời điểm.' },
    { id: 'rack-focus', note: 'Cách chuyển chú ý giữa các lớp khi không giữ được nét sâu.' },
    { id: 'split-diopter', note: 'Giữ nét hai lớp cách xa nhau khi khẩu độ không đủ.' },
    { id: 'planimetric-composition', note: 'Đối cực: mọi thứ xếp song song với mặt phẳng nền, chiều sâu bị san phẳng.' },
    { id: 'long-take', note: 'Cú máy dài cần dàn cảnh chiều sâu để thay cú cắt bằng chuyển động giữa các lớp.' },
    { id: 'frame-within-frame', note: 'Khung cửa, cửa sổ chia các lớp không gian thành từng khung phụ.' },
  ],
  references: [
    { title: 'On the History of Film Style', author: 'David Bordwell', year: 1997, kind: 'book' },
    { title: 'Figures Traced in Light: On Cinematic Staging', author: 'David Bordwell', year: 2005, kind: 'book', note: 'Phân tích dàn cảnh của Feuillade, Mizoguchi, Angelopoulos, Hầu Hiếu Hiền.' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Bài "Sự tiến hoá của ngôn ngữ điện ảnh" bàn về chiều sâu và deep focus.' },
    { title: 'Deep focus', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Deep_focus' },
  ],
} satisfies Technique;
