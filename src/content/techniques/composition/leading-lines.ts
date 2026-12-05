import type { Technique } from '../../types';

export default {
  id: 'leading-lines',
  category: 'composition',
  name: 'Leading Lines',
  nameVi: 'Đường dẫn',
  aliases: ['Đường dẫn hướng', 'Đường dẫn mắt', 'Lead-in lines', 'Lignes directrices'],
  tagline: 'Con đường, đường ray, lan can, vệt sáng: bất cứ đường nét nào trong khung cũng có thể thành mũi tên chỉ về nhân vật.',
  definition:
    'Đường dẫn là những đường nét có thật hoặc ngầm hiểu trong khung hình mà mắt người xem có xu hướng lần theo: mép đường, đường ray, hàng cột, tay vịn cầu thang, mép bàn, vệt nắng trên sàn, thậm chí hướng nhìn hay cánh tay của một nhân vật. Người quay sắp xếp vị trí máy sao cho các đường ấy bắt đầu từ mép khung và kết thúc ở chủ thể, hoặc chạy xuyên qua chủ thể về phía chiều sâu.\n\nĐường dẫn không phải một kiểu bố cục riêng mà là lực kéo có mặt trong mọi bố cục. [[one-point-perspective]] là trường hợp mọi đường cùng hội tụ về một điểm; [[diagonal-composition]] dùng đường chéo để tạo động. Điểm chung là khán giả không ý thức mình đang bị dẫn: họ chỉ thấy ánh mắt tự tìm tới đúng chỗ.',
  purpose: [
    'Chỉ định điểm nhìn: trong một khung rộng nhiều chi tiết, đường dẫn giúp mắt tìm thấy chủ thể trong chưa đầy một giây mà không cần cận cảnh.',
    'Tạo chiều sâu trên mặt phẳng: các đường thu nhỏ dần về phía xa cho não tín hiệu rõ nhất về khoảng cách.',
    'Gợi hành trình và hướng đi: một con đường chạy tới chân trời kể trước rằng nhân vật còn phải đi rất xa, hoặc không có đường nào khác.',
    'Nối hoặc chia nhân vật: một đường thẳng có thể kéo hai người về phía nhau hoặc cắt khung làm hai phần không ai bước qua.',
    'Định tính cách cho không gian: đường thẳng đứng và ngang cho cảm giác ổn định, đường chéo cho cảm giác động, đường cong cho cảm giác mềm và chậm.',
  ],
  whenToUse: [
    'Toàn cảnh có nhân vật nhỏ: dùng đường dẫn để khán giả không phải dò tìm họ.',
    'Phim đường trường, cảnh lên đường hoặc trở về: con đường và đường ray là nhân vật thứ hai của khung.',
    'Cảnh cần thể hiện ranh giới giai cấp, phe phái: để một đường nét kiến trúc chạy giữa hai nhóm.',
    'Cảnh trong nhà nhiều đồ đạc: xoay máy để mép bàn, tay vịn, khe cửa cùng chỉ về gương mặt.',
    'Không nên để đường dẫn mạnh trong khung nếu nó không dẫn tới đâu: mắt sẽ theo nó ra khỏi khung và bỏ quên nhân vật.',
  ],
  howTo: [
    'Đi một vòng bối cảnh trước khi đặt máy, tìm mọi đường nét dài: vạch sơn đường, bờ tường, hàng đèn, bóng đổ. Nheo mắt hoặc xem qua khung ngắm đen trắng để đường nét nổi lên.',
    'Chọn vị trí máy sao cho đường dẫn bắt đầu từ một góc dưới hoặc mép dưới của khung và chạy vào trong. Dịch máy sang ngang 0,5–1 m thường đủ đổi một đường song song thành đường chéo.',
    'Hạ máy xuống 30–60 cm khi đường dẫn nằm trên mặt đất (đường ray, vạch kẻ, mép vỉa hè) để nó chiếm nhiều diện tích tiền cảnh hơn.',
    'Dùng ống góc rộng 18–28mm để kéo dài đường dẫn và phóng đại độ hội tụ. Dùng ống tele 85–135mm khi muốn nén nhiều đường song song thành một mẫu hoa văn dày.',
    'Đặt điểm đứng của diễn viên tại nơi các đường gặp nhau hoặc kết thúc. Nếu họ di chuyển, cho họ đi dọc theo đường dẫn chứ không cắt ngang nó.',
    'Dùng ánh sáng để vẽ thêm đường: một vệt nắng qua khe cửa, dãy đèn trần, vệt đèn xe trên đường ướt. Làm ướt mặt đường ban đêm là cách rẻ để có đường phản chiếu.',
    'Kiểm tra điểm cuối của mọi đường mạnh trong khung. Đường nào chỉ ra ngoài khung thì che bằng tiền cảnh, đổi góc hoặc đặt một vật chặn ở cuối.',
  ],
  pitfalls: [
    'Đường dẫn chỉ sai chỗ: một lan can sáng chạy thẳng ra góc khung kéo mắt đi mất. Luôn hỏi mỗi đường mạnh đang kết thúc ở đâu.',
    'Đường cắt qua đầu hoặc cổ nhân vật: đường chân trời, mép cửa, dây điện trùng với cổ hoặc xuyên qua tai tạo cảm giác khó chịu. Nâng hoặc hạ máy vài chục xăng-ti-mét.',
    'Quá nhiều đường tranh nhau: mỗi đường chỉ một hướng, khung thành rối. Giản lược bằng tiêu cự dài hơn hoặc độ sâu trường ảnh nông hơn.',
    'Phô trương hình học: đường dẫn đẹp mà nhân vật không có gì để làm ở cuối đường, khung hình thành ảnh kiến trúc chứ không còn là cảnh phim.',
  ],
  specs: [
    { label: 'Ống kính', value: '18–28mm để kéo dài đường; 85–135mm để nén thành hoa văn' },
    { label: 'Độ cao máy', value: '30–60 cm khi đường dẫn nằm trên mặt đất' },
    { label: 'Điểm vào', value: 'Từ góc dưới hoặc mép dưới khung, chạy vào trong' },
    { label: 'Điểm kết', value: 'Tại chủ thể hoặc ngay sau chủ thể' },
    { label: 'Nguồn đường nét', value: 'Kiến trúc, đường sá, bóng đổ, vệt sáng, hướng nhìn' },
  ],
  variants: [
    {
      name: 'Đường hội tụ',
      text: 'Các đường song song ngoài đời chụm lại về phía xa, như đường ray hay hành lang. Tạo chiều sâu mạnh nhất và hút mắt về điểm tụ.',
    },
    {
      name: 'Đường chéo',
      text: 'Một đường chạy xiên từ góc này sang góc kia của khung. Dẫn mắt nhanh và tạo cảm giác chuyển động, bất ổn.',
    },
    {
      name: 'Đường cong chữ S',
      text: 'Con đường uốn lượn, dòng sông, bờ biển. Dẫn mắt chậm hơn, đi qua nhiều vùng của khung, hợp với phong cảnh và nhịp thong thả.',
    },
    {
      name: 'Đường ngầm',
      text: 'Không có nét vẽ nào, chỉ có hướng nhìn, cánh tay chỉ, nòng súng hoặc hướng di chuyển. Khán giả tự nối đường từ người nhìn tới thứ được nhìn.',
    },
    {
      name: 'Đường chia',
      text: 'Một đường dọc hoặc ngang cắt khung thành hai vùng: khung cửa, mép kính, cột nhà. Dùng để tách hai nhân vật hoặc hai thế giới.',
    },
  ],
  examples: [
    {
      film: 'The Cabinet of Dr. Caligari',
      year: 1920,
      director: 'Robert Wiene',
      craft: 'Thiết kế: Hermann Warm, Walter Reimann, Walter Röhrig',
      scene:
        'Phố xá, mái nhà và lối đi được vẽ tay trên phông với những đường xiên nhọn hoắt. Vệt sáng và bóng đổ cũng được sơn thẳng lên sàn, chỉ về phía các nhân vật.',
      why: 'Đây là trường hợp hiếm khi đường dẫn được vẽ ra theo đúng nghĩa đen. Toàn bộ thị trấn uốn theo tâm trí người kể, mọi nét đều đẩy mắt tới chỗ bất an.',
    },
    {
      film: 'North by Northwest',
      year: 1959,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene:
        'Mở đầu cảnh máy bay rải thuốc: một toàn cảnh từ trên cao cho thấy con đường nhựa thẳng băng xuyên cánh đồng phẳng, chiếc xe buýt thả Thornhill xuống rồi chạy mất.',
      why: 'Con đường là thứ duy nhất có hướng trong một khung trống. Nó dẫn mắt tới chấm người nhỏ xíu và cho thấy anh ta không có chỗ nào để nấp.',
    },
    {
      film: 'Paris, Texas',
      year: 1984,
      director: 'Wim Wenders',
      craft: 'Quay phim: Robby Müller',
      scene:
        'Travis lầm lũi đi bộ dọc đường ray xuyên hoang mạc, mặc kệ người em trai lái xe bám theo gọi anh quay lại.',
      why: 'Đường ray chạy thẳng tới chân trời cho thấy một người đàn ông chỉ còn biết đi tiếp mà không rõ tới đâu. Đường dẫn ở đây là tâm trạng chứ không phải lối đi.',
    },
    {
      film: 'Stand by Me',
      year: 1986,
      director: 'Rob Reiner',
      craft: 'Quay phim: Thomas Del Ruth',
      scene:
        'Bốn cậu bé đi dọc đường ray xe lửa suốt hai ngày để tìm một cái xác. Đường ray kéo dài trước mặt các em, băng qua rừng và một cây cầu cao.',
      why: 'Đường ray vừa là bản đồ vừa là ẩn dụ tuổi lớn: chỉ có một hướng, không quay lui được, và thứ chờ ở cuối đường sẽ đổi các em mãi mãi.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Quay phim: Hong Kyung-pyo',
      scene:
        'Trong đêm mưa, gia đình Kim chạy từ biệt thự nhà Park về khu bán hầm: họ đi xuống hết bậc thang này tới con dốc khác, các đường cầu thang và tường kè luôn chúc xuống.',
      why: 'Mọi đường trong khung đều kéo mắt đi xuống, biến khoảng cách giai cấp thành quãng đường có thể đo bằng bậc thang. Không cần lời thoại nào nhắc tới thứ bậc.',
    },
  ],
  history:
    'Hội hoạ đã biết dẫn mắt bằng đường nét từ lâu trước khi có máy quay. Các hoạ sĩ Phục hưng dùng những đường hội tụ của sàn gạch và trần nhà để chỉ về nhân vật chính. Năm 1753, William Hogarth viết The Analysis of Beauty, đề cao đường cong chữ S mà ông gọi là đường của cái đẹp. Sách dạy nhiếp ảnh thế kỷ 19 và 20 gom những kinh nghiệm ấy thành lời khuyên quen thuộc: tìm một đường nét dẫn người xem vào bức ảnh.\n\nĐiện ảnh câm tiếp nhận bài học này rất sớm. [[german-expressionism|Chủ nghĩa Biểu hiện Đức]] đi xa nhất khi vẽ thẳng các đường xiên và vệt sáng lên phông trong The Cabinet of Dr. Caligari (1920). Sang thập niên 1940, ống kính góc rộng và [[deep-focus]] cho phép những đường trần, đường sàn chạy sắc nét từ sát máy tới hậu cảnh, như trong các phim của [[orson-welles|Orson Welles]] với nhà quay phim [[gregg-toland|Gregg Toland]].\n\nMàn ảnh rộng từ năm 1953 đưa đường chân trời và con đường thành chất liệu chính của phim viễn Tây và phim đường trường. Từ đó, đường sá, đường ray, dây điện trở thành hình ảnh quen thuộc của điện ảnh Mỹ và của những người châu Âu nhìn nước Mỹ như Wim Wenders. Ngày nay khái niệm này phổ biến đến mức mọi khoá học quay phim nhập môn đều dạy, và các đạo diễn như [[bong-joon-ho|Bong Joon-ho]] dùng nó một cách có hệ thống để kể chuyện về ranh giới xã hội.',
  milestones: [
    { year: '1753', text: 'William Hogarth xuất bản The Analysis of Beauty, bàn về đường cong chữ S dẫn mắt người xem.' },
    { year: '1920', text: 'The Cabinet of Dr. Caligari vẽ đường xiên và vệt sáng trực tiếp lên phông, biến đường dẫn thành tâm lý.' },
    { year: '1941', text: 'Citizen Kane dùng góc rộng và nét sâu, để đường trần và đường sàn dẫn mắt xuyên suốt ba lớp không gian.' },
    { year: '1953', text: 'Màn ảnh rộng CinemaScope đưa đường chân trời và con đường thành xương sống bố cục của phim ngoại cảnh.' },
    { year: '1984', text: 'Paris, Texas định hình hình ảnh đường ray và xa lộ hoang mạc của dòng phim đường trường.' },
    { year: '2019', text: 'Parasite dùng cầu thang, con dốc và các đường chia trong kiến trúc để kể chuyện giai cấp.' },
  ],
  artistry:
    'Đường dẫn là công cụ bố cục khiêm tốn nhất và hữu dụng nhất: nó hiếm khi được khán giả gọi tên nhưng gần như khung hình hay nào cũng có. Giá trị của nó nằm ở chỗ điều khiển sự chú ý mà không cần cắt, không cần cận cảnh, không cần chuyển động máy. Một nhà quay phim giỏi về đường nét có thể giữ khung rộng lâu hơn và tin rằng người xem vẫn nhìn đúng chỗ, điều làm nên chất điềm tĩnh trong hình ảnh của những người như [[roger-deakins|Roger Deakins]].\n\nGiới hạn xuất hiện khi đường dẫn trở thành mục đích. Con đường thẳng tắp tới chân trời, đường ray hội tụ, hành lang dài đã được chụp và quay nhiều đến mức tự thân chúng không còn nói gì. Chúng chỉ sống lại khi có nghĩa riêng trong câu chuyện: đường ray của Paris, Texas là sự câm lặng của Travis, cầu thang của Parasite là thứ bậc xã hội. Đường dẫn tốt trả lời câu hỏi dẫn tới đâu và để làm gì, không chỉ câu hỏi nhìn vào đâu.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['awe', 'isolation', 'tension', 'elegance', 'calm'],
  related: [
    { id: 'one-point-perspective', note: 'Trường hợp chặt nhất của đường dẫn: mọi đường cùng chụm về một điểm trên trục khung.' },
    { id: 'diagonal-composition', note: 'Đường dẫn chạy chéo khung, thêm cảm giác động và bất ổn.' },
    { id: 'depth-staging', note: 'Đường dẫn nối tiền cảnh với hậu cảnh, giúp mắt đi qua các lớp dàn cảnh theo chiều sâu.' },
    { id: 'frame-within-frame', note: 'Khung lồng khung giữ mắt ở lại, đường dẫn đưa mắt tới: hai công cụ thường dùng chung.' },
    { id: 'wide-angle-lens', note: 'Góc rộng kéo dài đường dẫn ở tiền cảnh và phóng đại độ hội tụ.' },
    { id: 'eyeline-match', note: 'Hướng nhìn của nhân vật là một đường dẫn ngầm, được dựng phim nối tiếp bằng cú cắt.' },
  ],
  references: [
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Chương về đường nét và hình khối phân loại tác động của đường ngang, dọc, chéo, cong.' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Phần ngôn ngữ thị giác bàn về đường nét, hướng và lực trong khung.' },
    { title: 'Composition (visual arts)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Composition_(visual_arts)' },
  ],
} satisfies Technique;
