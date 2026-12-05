import type { Technique } from '../../types';

export default {
  id: 'elliptical-editing',
  category: 'editing',
  name: 'Elliptical Editing',
  nameVi: 'Dựng tỉnh lược',
  aliases: ['Ellipsis', 'Temporal ellipsis', 'Tỉnh lược', 'Tỉnh lược thời gian'],
  tagline: 'Một cú cắt và cả năm tháng biến mất: phim bỏ qua những gì khán giả tự điền được để giữ lại những gì đáng xem.',
  definition:
    'Elliptical editing (dựng tỉnh lược) là cách dựng lược bỏ một phần thời gian của câu chuyện, khiến thời lượng trên màn ảnh ngắn hơn thời gian sự việc diễn ra. Phần bị bỏ có thể chỉ là vài giây nhân vật đi qua phòng, có thể là một đêm, nhiều năm, hay hàng triệu năm. Khán giả tự lấp khoảng trống dựa trên những gì họ thấy ở hai bên cú cắt: nhân vật bước ra khỏi khung ở phòng khách, cú máy sau họ đã ngồi trong xe.\n\nGần như mọi bộ phim đều tỉnh lược; điều phân biệt các phong cách là cách đánh dấu chỗ bỏ. Phim cổ điển báo hiệu bằng [[dissolve]], [[fade]], trang lịch rơi hoặc chuỗi [[montage]]; phim hiện đại thường cắt thẳng và tin khán giả tự hiểu. Tỉnh lược khác với [[jump-cut]] ở chỗ jump cut để lộ khoảng hụt ngay giữa một cú máy, còn tỉnh lược thường giấu khoảng hụt sau một cú cắt có vẻ tự nhiên.',
  purpose: [
    'Giữ nhịp kể chuyện: bỏ đi những đoạn đi lại, chờ đợi, thủ tục để mỗi phút phim đều có thông tin hoặc cảm xúc.',
    'Tạo khoảng trống cho khán giả tham gia: người xem phải suy luận điều đã xảy ra, và chính sự suy luận khiến họ chú tâm hơn.',
    'Nhấn mạnh bằng sự vắng mặt: bỏ qua một sự kiện lớn như đám cưới hay cái chết khiến khán giả cảm nhận nó qua hậu quả, đôi khi mạnh hơn khi nhìn thấy.',
    'Nén những quãng đời dài: một cú cắt hay một chuỗi ngắn có thể bao quát hàng chục năm, cho phép kể cả một đời người trong hai giờ.',
    'Sinh nghĩa qua bước nhảy: một cú cắt vượt qua khoảng thời gian khổng lồ đặt hai hình ảnh cạnh nhau và buộc khán giả so sánh chúng.',
  ],
  whenToUse: [
    'Mọi chỗ chuyển cảnh mà quãng giữa không chứa gì mới về nhân vật hay câu chuyện.',
    'Phim trải dài nhiều năm, cần những bước nhảy lớn mà không làm khán giả mất phương hướng.',
    'Khi muốn sự kiện quan trọng nhất diễn ra ngoài màn ảnh để khán giả cảm nhận nó qua hậu quả.',
    'Chuỗi montage nén một quá trình: tập luyện, yêu đương, một cuộc hôn nhân.',
    'Không nên tỉnh lược thông tin nhân quả cần thiết: khán giả bối rối vì không hiểu chuyện gì đã xảy ra sẽ thôi tham gia và chỉ còn khó chịu.',
  ],
  howTo: [
    'Ở khâu kịch bản và phân cảnh, xác định quãng thời gian giữa các cảnh và những gì khán giả cần biết đã xảy ra trong quãng đó. Lên danh sách dấu vết cho thấy thời gian trôi: tóc dài ra, mùa đổi, vết thương đã lành, đồ đạc thay đổi.',
    'Trên trường quay, quay sẵn các điểm vào và ra rõ ràng: nhân vật ra khỏi khung để lại khung trống vài giây, hoặc bước vào một khung đang trống. Những khung trống này là chỗ cắt tỉnh lược tự nhiên nhất.',
    'Ở bàn dựng, thử cắt bỏ phần đầu và phần cuối của mỗi cảnh: vào cảnh muộn nhất có thể, ra cảnh sớm nhất có thể. Nếu khán giả vẫn hiểu, phần bị bỏ là thừa.',
    'Chọn dấu chấm câu theo độ dài quãng bỏ: cắt thẳng cho vài phút tới vài giờ; dissolve hoặc fade khi muốn nhấn thời gian trôi; match cut khi muốn nối hai thời điểm xa nhau bằng hình dạng.',
    'Dùng âm thanh bắc cầu: một câu thoại, đoạn nhạc hay tiếng động bắt đầu trước cú cắt 0,5–2 giây giúp khán giả chấp nhận bước nhảy thời gian dễ hơn.',
    'Kiểm tra với người xem mới: hỏi họ quãng thời gian giữa hai cảnh dài bao lâu và chuyện gì đã xảy ra; nếu câu trả lời lệch ý định, thêm một dấu vết hình ảnh hoặc một dòng thoại.',
  ],
  pitfalls: [
    'Tỉnh lược quá tay khiến khán giả mất mạch nhân quả; giữ lại ít nhất một dấu hiệu cho thấy điều gì đã thay đổi.',
    'Bước nhảy thời gian lớn mà không có dấu vết nào về trang phục, ánh sáng, mùa, khán giả tưởng cảnh sau tiếp diễn ngay sau cảnh trước.',
    'Lạm dụng dòng chữ "Ba năm sau" thay cho việc kể bằng hình; thử để hình ảnh tự nói trước khi thêm chữ.',
    'Giữ quá nhiều đoạn đi lại vì tiếc cảnh quay đẹp; mỗi giây không có thông tin mới đều làm chậm phim.',
  ],
  specs: [
    { label: 'Quãng bỏ ngắn', value: 'Cắt thẳng, nhân vật ra hoặc vào khung trống' },
    { label: 'Quãng bỏ dài', value: 'Dissolve, fade, match cut, chuỗi montage' },
    { label: 'Quy tắc vào/ra cảnh', value: 'Vào muộn nhất, ra sớm nhất có thể' },
    { label: 'Bắc cầu âm thanh', value: 'Tiếng cảnh sau vào sớm 0,5–2 giây' },
  ],
  variants: [
    {
      name: 'Tỉnh lược trong cảnh',
      text: 'Cắt bỏ những đoạn đi lại, chờ đợi ngay trong một cảnh, thường giấu sau một cutaway hoặc khung trống. Khán giả hầu như không nhận ra.',
    },
    {
      name: 'Tỉnh lược giữa các cảnh',
      text: 'Bỏ qua vài giờ, vài ngày giữa hai cảnh. Phim hiện đại thường làm bằng cắt thẳng, phim cổ điển bằng dissolve hoặc fade.',
    },
    {
      name: 'Bước nhảy bằng match cut',
      text: 'Hai hình có hình dạng tương đồng nối hai thời điểm rất xa nhau, như khúc xương và vệ tinh trong 2001: A Space Odyssey.',
    },
    {
      name: 'Tỉnh lược sự kiện chính',
      text: 'Sự kiện then chốt xảy ra ngoài màn ảnh và chỉ được cảm nhận qua hậu quả, như lễ cưới vắng bóng trong Late Spring.',
    },
    {
      name: 'Montage nén thời gian',
      text: 'Một chuỗi cú máy ngắn, thường kèm nhạc, tóm tắt một quá trình dài như cuộc hôn nhân trong đoạn mở đầu của Up.',
    },
  ],
  examples: [
    {
      film: 'Late Spring',
      year: 1949,
      director: 'Yasujiro Ozu',
      craft: 'Dựng phim: Yoshiyasu Hamamura',
      scene:
        'Noriko cuối cùng đồng ý lấy chồng. Phim cho thấy cô trong bộ trang phục cưới chào cha trước khi rời nhà, rồi chuyển sang cảnh người cha ngồi trong quán rượu sau tiệc cưới. Lễ cưới và cả chú rể không bao giờ xuất hiện.',
      why: 'Bỏ qua sự kiện mà phim khác coi là cao trào, Ozu chuyển trọng tâm sang điều thật sự quan trọng với ông: sự trống vắng của người cha. Khoảng trống trong câu chuyện trở thành khoảng trống trong ngôi nhà.',
    },
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Dựng phim: Anne V. Coates',
      scene:
        'Ở Cairo, Lawrence thổi tắt que diêm đang cháy trên tay. Cú cắt đưa thẳng sang đường chân trời sa mạc lúc mặt trời mọc, bỏ qua toàn bộ hành trình từ văn phòng tới bán đảo Ả Rập.',
      why: 'Cú cắt nối ngọn lửa nhỏ với mặt trời rực lửa, vừa là match cut vừa là tỉnh lược: không cần cảnh lên tàu hay cưỡi lạc đà, khán giả hiểu ngay Lawrence đã bước vào thế giới mà anh khao khát.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Dựng phim: Ray Lovejoy',
      scene:
        'Một người vượn tung khúc xương vừa được dùng làm vũ khí lên trời. Khúc xương xoay tròn, rồi cú cắt chuyển sang một vệ tinh trôi trong không gian.',
      why: 'Bước nhảy hàng triệu năm, thường được coi là lớn nhất lịch sử điện ảnh, được thực hiện bằng một cú cắt duy nhất. Hình dạng tương đồng biến tỉnh lược thành luận đề: từ công cụ đầu tiên tới công nghệ vũ trụ là cùng một mạch.',
    },
    {
      film: 'Up',
      year: 2009,
      director: 'Pete Docter',
      scene:
        'Đoạn "Married Life": cuộc hôn nhân của Carl và Ellie, từ đám cưới, những năm làm việc, nỗi đau không thể có con, tới tuổi già và cái chết của Ellie, được kể trong khoảng bốn phút gần như không lời thoại.',
      why: 'Mỗi cú cắt nhảy qua nhiều năm, nhưng vài vật lặp lại như hũ tiền dành dụm cho chuyến đi Thác Paradise giữ mạch liền. Khán giả tự lấp đầy cả một đời người, và vì tự lấp đầy nên họ đau như với chính kỷ niệm của mình.',
    },
    {
      film: 'Boyhood',
      year: 2014,
      director: 'Richard Linklater',
      craft: 'Dựng phim: Sandra Adair',
      scene:
        'Phim được quay trong mười hai năm với cùng dàn diễn viên. Các bước nhảy năm tháng được thực hiện bằng cắt thẳng, không dòng chữ báo năm; khán giả nhận ra thời gian đã trôi qua kiểu tóc, chiều cao của Mason, chiếc điện thoại hay bài hát đang phát.',
      why: 'Không có dấu chấm câu nào báo hiệu, tỉnh lược trong Boyhood giống cách ký ức vận hành: năm tháng trôi qua mà ta không nhận ra từ lúc nào. Khán giả trở thành người quan sát sự lớn lên, phải tự phát hiện từng thay đổi.',
    },
  ],
  history:
    'Tỉnh lược có từ khi phim có nhiều hơn một cảnh, nhưng những nhà làm phim đầu tiên chưa tin khán giả hiểu được bước nhảy thời gian. Theo phần lớn sử gia, bản gốc Life of an American Fireman (1903) của Edwin S. Porter chiếu cùng một cuộc giải cứu hai lần, từ trong nhà rồi từ ngoài nhà, thay vì cắt bỏ phần trùng. Trong thập niên 1910, khi quy ước [[continuity-editing|dựng liên tục]] hình thành, người làm phim học cách bỏ những đoạn đi lại nhàm chán bằng cách cho nhân vật rời khung rồi cắt sang nơi họ đến.\n\n[[classical-hollywood|Hollywood cổ điển]] xây một hệ dấu hiệu rõ ràng cho từng độ dài thời gian: cắt thẳng cho vài phút, dissolve cho vài giờ tới vài ngày, fade cho bước chuyển lớn, và các chuỗi montage với chồng hình, trang lịch, tít báo cho những quãng dài. Citizen Kane (1941) nén cả cuộc hôn nhân đầu của Kane vào một chuỗi bữa sáng ngắn nối nhau bằng những cú lia nhanh, một mẫu mực tỉnh lược được nhắc mãi.\n\nĐiện ảnh hiện đại đẩy tỉnh lược đi xa hơn. [[yasujiro-ozu|Yasujiro Ozu]] thường bỏ qua những sự kiện then chốt; Robert Bresson hay cắt bỏ chính khoảnh khắc hành động và chỉ cho thấy hậu quả; [[french-new-wave|Làn sóng mới Pháp]] với jump cut trong Breathless (1960) đưa tỉnh lược vào ngay trong một cảnh. Từ thập niên 1960, phim Mỹ dần bỏ dissolve và fade, cắt thẳng qua các bước nhảy thời gian và để khán giả tự định vị. Ngày nay, những tỉnh lược mạnh bạo, như các chương cách nhau nhiều năm trong Moonlight (2016) hay mười hai năm trong Boyhood (2014), được xem là dấu hiệu của sự tin tưởng vào khán giả.',
  milestones: [
    { year: '1903', text: 'Life of an American Fireman lặp lại cùng một hành động từ hai phía thay vì tỉnh lược, cho thấy ngữ pháp thời gian còn non trẻ.' },
    { year: '1910s', text: 'Dựng liên tục hình thành; người làm phim học cách cắt bỏ đoạn đi lại bằng cảnh nhân vật rời khung.' },
    { year: '1941', text: 'Citizen Kane nén cả một cuộc hôn nhân vào chuỗi bữa sáng ngắn nối bằng cú lia nhanh.' },
    { year: '1949', text: 'Late Spring của Ozu bỏ qua hoàn toàn lễ cưới, sự kiện trung tâm của câu chuyện.' },
    { year: '1968', text: '2001: A Space Odyssey nhảy qua hàng triệu năm bằng một cú cắt từ khúc xương sang vệ tinh.' },
    { year: '2014', text: 'Boyhood dùng cắt thẳng, không chữ báo năm, cho mười hai năm trưởng thành của nhân vật.' },
  ],
  artistry:
    'Tỉnh lược là nghệ thuật của những gì không có trên màn ảnh. Người dựng nào cũng biết phần lớn công việc là cắt bỏ, nhưng tỉnh lược ở mức nghệ thuật không chỉ bỏ cái thừa mà chọn bỏ đúng điều khán giả sẽ cảm nhận mạnh nhất khi nó vắng mặt. Đám cưới vắng bóng trong Late Spring, những năm tháng của Carl và Ellie trôi qua trong vài phút: khoảng trống ấy được khán giả lấp bằng chính trải nghiệm của họ, và vì thế ở lại lâu hơn mọi cảnh được trình bày đầy đủ.\n\nGiới hạn của tỉnh lược nằm ở sự tin cậy. Quá nhiều khoảng trống, phim thành mơ hồ và khó theo; quá ít, phim thành nặng nề, giải thích. Bước nhảy kiểu "nhiều năm sau" kèm dòng chữ đã thành sự tiện lợi hơn là nghệ thuật. Những bậc thầy như Ozu, Bresson hay [[stanley-kubrick|Stanley Kubrick]] cho thấy tỉnh lược mạnh nhất khi đi kèm những hình ảnh chính xác ở hai bên cú cắt: khán giả chỉ tự điền được khoảng trống khi hai mép của nó được đặt thật đúng chỗ.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 5, cost: 1 },
  moods: ['melancholy', 'nostalgia', 'revelation', 'calm'],
  related: [
    { id: 'jump-cut', note: 'Jump cut là tỉnh lược bị phô ra ngay trong một cú máy; dựng tỉnh lược thường giấu khoảng hụt sau cú cắt tự nhiên.' },
    { id: 'match-cut', note: 'Công cụ cho những bước nhảy thời gian lớn: hai hình tương đồng nối hai thời điểm xa nhau.' },
    { id: 'montage', note: 'Chuỗi montage là cách tỉnh lược cổ điển, nén một quá trình dài vào vài chục giây.' },
    { id: 'dissolve', note: 'Dấu hiệu truyền thống báo cho khán giả rằng một quãng thời gian đã bị lược bỏ.' },
    { id: 'fade', note: 'Dấu ngắt mạnh hơn dissolve, thường dành cho bước nhảy thời gian lớn hoặc hết một hồi.' },
    { id: 'standard-cut', note: 'Phim hiện đại tỉnh lược chủ yếu bằng cắt thẳng, không dấu hiệu nào khác.' },
    { id: 'continuity-editing', note: 'Hệ thống quy ước cho phép tỉnh lược trong cảnh mà không làm khán giả mất mạch.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Phân biệt thời lượng truyện, thời lượng cốt truyện và thời lượng chiếu.' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Ellipsis (narrative device)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Ellipsis_(narrative_device)' },
  ],
} satisfies Technique;
