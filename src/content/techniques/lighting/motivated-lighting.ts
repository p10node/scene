import type { Technique } from '../../types';

export default {
  id: 'motivated-lighting',
  category: 'lighting',
  name: 'Motivated Lighting',
  nameVi: 'Ánh sáng có động cơ',
  aliases: ['Source lighting', 'Motivated light', 'Ánh sáng có nguồn', 'Chiếu sáng theo nguồn'],
  tagline: 'Mỗi vệt sáng trên mặt nhân vật đều có một lý do trong thế giới phim: cửa sổ, ngọn đèn bàn, ánh lửa hay màn hình.',
  definition:
    'Ánh sáng có động cơ là nguyên tắc bố trí đèn sao cho mọi nguồn sáng trên trường quay mô phỏng một nguồn hợp lý trong thế giới của phim: cửa sổ, đèn trần, đèn bàn, ánh lửa, đèn xe, màn hình. Nguồn đó có thể xuất hiện trong khung hoặc chỉ được ngụ ý ở ngoài khung, nhưng hướng, độ cao, màu và chất sáng của đèn phim phải khớp với nó. Khán giả không thấy đèn, chỉ thấy một căn phòng có ánh sáng.\n\nKhác với [[practical-lighting]], vốn là chính những ngọn đèn thật nằm trong khung, động cơ là logic: đèn thật thường quá yếu nên phải được tăng cường bằng đèn phim đặt cùng hướng. Khác với [[natural-light]], ánh sáng có động cơ vẫn được tạo hoàn toàn bằng thiết bị. Nó cũng đối lập với kiểu chiếu sáng ngôi sao của Hollywood cổ điển, nơi key light được đặt ở vị trí đẹp nhất cho gương mặt, bất kể căn phòng có nguồn nào.',
  purpose: [
    'Tạo niềm tin: khi ánh sáng có nguồn gốc rõ ràng, khán giả quên đi trường quay và tin vào không gian như một nơi có thật.',
    'Giữ hướng sáng liên tục giữa các cú cắt: biết cửa sổ ở đâu thì mọi shot trong cảnh đều chiếu từ phía đó, không gian không bị nhảy khi chuyển từ góc rộng sang cận.',
    'Biến thay đổi ánh sáng thành sự kiện: đèn tắt, cửa mở, xe chạy qua, mặt trời lặn đều là hành động kể chuyện chứ không chỉ là kỹ thuật.',
    'Gợi thời đại, giờ giấc và tầng lớp: ánh nến thế kỷ 18, đèn huỳnh quang văn phòng, đèn natri đường phố đều nói về thế giới nhân vật đang sống.',
    'Cho phép cường điệu mà không lộ: cửa sổ có thể cháy sáng, ánh trăng có thể xanh hơn thật, miễn là hướng và logic của nguồn vẫn giữ.',
  ],
  whenToUse: [
    'Phim chính kịch, hiện thực, phim cổ trang muốn tái hiện cảm giác ánh sáng của một thời kỳ.',
    'Cảnh có thay đổi ánh sáng trong cảnh: bật hoặc tắt đèn, bình minh, cơn giông, xe chạy qua cửa sổ.',
    'Cảnh nội đêm, nơi mỗi vùng sáng cần một lý do để không gian không trông như sân khấu.',
    'Long take hoặc máy di chuyển 360 độ, khi đèn phim không thể đứng trên sàn và phải được giấu vào chính bối cảnh.',
    'Không bắt buộc với phim theo phong cách biểu hiện, nhạc kịch hay kinh dị siêu nhiên, nơi ánh sáng phi lý chính là chủ ý.',
  ],
  howTo: [
    'Đọc kịch bản và khảo sát bối cảnh để lập bản đồ nguồn: cửa sổ quay hướng nào, đèn nào có trong phòng, cảnh diễn ra lúc mấy giờ, thời tiết ra sao. Vẽ sơ đồ ánh sáng cho từng cảnh.',
    'Với mỗi nguồn, đặt đèn phim cùng hướng và độ cao: cửa sổ ban ngày dùng HMI hoặc LED công suất lớn đặt ngoài cửa, chiếu qua khung lụa 2,4–3,6 m; đèn bàn dùng LED nhỏ giấu trong chao hoặc bóng sáng hơn có dimmer.',
    'Giữ độ suy giảm hợp lý theo khoảng cách: vùng gần cửa sổ sáng, góc phòng xa tối dần. Đừng để bức tường cuối phòng sáng ngang gương mặt nhân vật đứng sát nguồn.',
    'Khớp nhiệt độ màu theo nguồn: nến khoảng 1.900K, đèn sợi đốt khoảng 2.700–3.200K, ánh ngày khoảng 5.600K, đèn natri ngả cam, huỳnh quang cũ ám lục. Quyết định mức nào giữ đúng, mức nào cường điệu.',
    'Fill cũng cần động cơ: ánh sáng dội từ tường sáng màu, mặt bàn, trang giấy, sàn nhà. Dùng tấm hắt và bounce thay vì một đèn fill đặt cạnh máy.',
    'Blocking theo nguồn: cho diễn viên quay mặt về phía cửa sổ ở khoảnh khắc quan trọng, quay lưng lại khi muốn họ khó đọc; di chuyển qua các vùng sáng khác nhau để tạo nhịp.',
    'Lập trình các sự kiện ánh sáng bằng dimmer và bàn điều khiển DMX: đèn bật đúng lúc diễn viên chạm công tắc, gobo quay tạo bóng xe chạy qua, flicker cho TV và lửa. Tập khớp với diễn viên trước khi quay.',
    'Phương án ít tiền: dùng chính cửa sổ thật làm key, hắt bằng tấm xốp trắng, thay bóng đèn practical bằng LED sáng hơn, và lên lịch quay theo giờ có hướng nắng đúng.',
  ],
  pitfalls: [
    'Đèn practical cháy trắng hoặc quá mờ so với cảnh: hạ bằng dimmer, bọc ND trong chao, hoặc thay bóng có công suất phù hợp.',
    'Hướng sáng nhảy giữa các shot vì mỗi góc máy được chiếu lại cho đẹp: giữ sơ đồ nguồn và kiểm tra lại trước mỗi setup.',
    'Nhiều bóng cho một nguồn duy nhất: một ngọn đèn bàn mà nhân vật có ba cái bóng thì logic sụp đổ. Một nguồn, một bóng chính.',
    'Biến động cơ thành nhà tù: quá cứng nhắc theo đúng thực tế khiến diễn viên chìm trong bóng hoặc hình phẳng lì. Động cơ là điểm xuất phát, quay phim vẫn được phép tăng giảm.',
    'Ánh trăng sáng như ban ngày và xanh như đèn sân khấu: hạ cường độ, giảm bão hoà và giữ phần lớn khung tối.',
  ],
  specs: [
    { label: 'Nguồn ngày qua cửa sổ', value: 'HMI hoặc LED công suất lớn ngoài cửa, qua khung lụa' },
    { label: 'Nhiệt độ màu nguồn', value: 'Khoảng 1.900K (nến) đến 5.600K (ánh ngày)' },
    { label: 'Điều khiển', value: 'Dimmer, bàn DMX, cờ, gobo, chế độ flicker' },
    { label: 'Tài liệu', value: 'Sơ đồ ánh sáng theo từng cảnh, ảnh khảo sát bối cảnh' },
  ],
  variants: [
    {
      name: 'Nguồn trong khung',
      text: 'Ngọn đèn, ngọn nến, màn hình xuất hiện trong hình và được tăng cường bằng đèn phim cùng hướng. Khán giả thấy cả nguồn lẫn hiệu quả của nó.',
    },
    {
      name: 'Nguồn ngoài khung',
      text: 'Cửa sổ, đèn đường, ánh trăng, biển hiệu nằm ngoài khung và chỉ được ngụ ý qua hướng, màu và hình dạng của ánh sáng trên tường, trên mặt.',
    },
    {
      name: 'Ánh sáng sự kiện',
      text: 'Thay đổi ánh sáng gắn với hành động: bật đèn, mở cửa, xe lướt qua, sét đánh. Ánh sáng tham gia trực tiếp vào câu chuyện.',
    },
    {
      name: 'Động cơ cường điệu',
      text: 'Giữ đúng hướng và logic của nguồn nhưng đẩy cường độ, màu hoặc tương phản vượt xa thực tế để phục vụ cảm xúc, như ánh trăng xanh hay cửa sổ cháy trắng.',
    },
  ],
  examples: [
    {
      film: 'Winter Light',
      year: 1963,
      director: 'Ingmar Bergman',
      craft: 'Quay phim: Sven Nykvist',
      scene:
        'Mục sư Tomas làm lễ trong một nhà thờ nông thôn trước vài giáo dân lạnh lẽo vào một trưa mùa đông. Ánh sáng xám, mềm, như đến từ những ô cửa sổ, gần như không đổ bóng lên gương mặt.',
      why: 'Nykvist kể rằng ông và Bergman đã ngồi trong một nhà thờ thật nhiều giờ để quan sát ánh sáng mùa đông thay đổi, rồi tái tạo nó thay vì dùng key light cứng kiểu cổ điển. Ánh sáng không nguồn gốc kịch tính ấy chính là không khí của một đức tin đang tắt.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      craft: 'Quay phim: Néstor Almendros; quay bổ sung: Haskell Wexler',
      scene:
        'Các nội cảnh trong căn nhà gỗ của chủ trang trại ở Texas: ánh sáng đi vào từ cửa sổ ở một phía, phủ lên gương mặt nhân vật và để phần sâu của căn phòng chìm dần vào bóng.',
      why: 'Almendros giữ nội cảnh theo logic cửa sổ, một phía, gần với cách hội hoạ cổ điển chiếu sáng nội thất. Hình ảnh trông như được chiếu bằng chính ngày hôm đó, và vẻ đẹp của nó đến từ sự giản dị của một nguồn duy nhất.',
    },
    {
      film: 'No Country for Old Men',
      year: 2007,
      director: 'Joel Coen & Ethan Coen',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'Llewelyn ngồi trong phòng khách sạn tối, súng chĩa ra cửa. Qua khe hở dưới cánh cửa, anh thấy bóng hai bàn chân đứng ngoài hành lang, rồi dải sáng ấy vụt tắt.',
      why: 'Toàn bộ sự căng thẳng được kể bằng một nguồn sáng có thật: ánh đèn hành lang. Khi dải sáng lặng lẽ tắt, khán giả hiểu kẻ sát nhân đang ở ngay bên kia cánh cửa, và sự biến mất của ánh sáng trở thành sự kiện đáng sợ nhất của cảnh.',
    },
    {
      film: 'Skyfall',
      year: 2012,
      director: 'Sam Mendes',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'Bond đuổi theo một sát thủ lên tầng cao một toà nhà kính ở Thượng Hải. Căn phòng tối, ánh sáng duy nhất đến từ những màn hình quảng cáo khổng lồ bên ngoài, biến hai người thành bóng đen đánh nhau trước ảnh động lấp lánh.',
      why: 'Thay vì chiếu sáng diễn viên, Deakins để màn hình bên ngoài làm toàn bộ việc chiếu sáng. Kết quả vừa hoàn toàn hợp lý vừa có tính trình diễn cao, chứng minh động cơ không đồng nghĩa với nhạt nhoà.',
    },
  ],
  history:
    'Hollywood cổ điển chiếu sáng theo ngôi sao trước, theo căn phòng sau. Sơ đồ [[three-point-lighting|ba điểm]] cho phép key light đứng ở vị trí làm gương mặt đẹp nhất, và khán giả chấp nhận những căn phòng sáng đều không rõ nguồn. Film noir và một số quay phim như John Alton đã dùng nguồn có thật như đèn đường, rèm cửa sổ làm điểm xuất phát, nhưng đó vẫn là ngoại lệ.\n\nSự thay đổi lớn đến từ châu Âu cuối thập niên 1950 và 1960. Các phim quay ở bối cảnh thật của [[french-new-wave|Làn sóng mới Pháp]] buộc quay phim như [[raoul-coutard|Raoul Coutard]] dội đèn lên trần và tường để giả lập ánh sáng tự nhiên. [[sven-nykvist|Sven Nykvist]] cùng Bergman từ bỏ đèn cứng kiểu cổ điển để tìm thứ ánh sáng mềm có nguồn gốc rõ ràng. [[nestor-almendros|Néstor Almendros]], quay phim cho Rohmer, Truffaut rồi Malick, biến logic nguồn sáng thành một nguyên tắc đạo đức nghề nghiệp và trình bày nó trong cuốn hồi ký nghề A Man with a Camera.\n\nThập niên 1970 đưa tư duy này vào Hollywood: Barry Lyndon (1975) quay các cảnh đêm trong nhà chỉ bằng ánh nến, Days of Heaven (1978) giữ ánh sáng theo cửa sổ. Phim nhựa nhạy hơn, rồi máy quay số, đèn LED nhỏ và bàn điều khiển không dây khiến việc giấu đèn vào bối cảnh ngày càng dễ. Ngày nay ánh sáng có động cơ là mặc định của đa số phim chính kịch, và câu hỏi đầu tiên của quay phim trước mỗi cảnh thường là: ánh sáng này đến từ đâu?',
  milestones: [
    { year: '1949', text: 'John Alton, quay phim của nhiều phim noir, xuất bản Painting with Light, một trong những cuốn sách sớm nhất về nghề chiếu sáng do chính một quay phim Hollywood viết.' },
    { year: '1960s', text: 'Raoul Coutard và các quay phim Làn sóng mới dội đèn lên trần, tường để tái tạo ánh sáng tự nhiên trong bối cảnh thật.' },
    { year: '1963', text: 'Winter Light: Nykvist và Bergman tái tạo ánh sáng mùa đông của một nhà thờ thay cho key light cứng.' },
    { year: '1975', text: 'Barry Lyndon quay các cảnh đêm trong nhà chỉ bằng ánh nến nhờ ống kính f/0.7, đẩy ánh sáng có động cơ tới cực hạn.' },
    { year: '1978', text: 'Days of Heaven của Almendros giữ nội cảnh theo logic cửa sổ, trở thành chuẩn mực cho thế hệ sau.' },
    { year: '2010s', text: 'Đèn LED nhỏ, pin rời và điều khiển không dây cho phép giấu nguồn sáng vào bối cảnh trong cả những long take phức tạp.' },
  ],
  artistry:
    'Ánh sáng có động cơ là nghệ thuật của sự vô hình. Ở mức tốt nhất, khán giả không nghĩ tới đèn mà chỉ cảm thấy trời đang xế chiều, căn phòng đang ngột ngạt, hay ánh lửa đang lụi dần. Những quay phim được kính trọng nhất của nửa sau thế kỷ 20, từ Nykvist, Almendros tới [[roger-deakins|Roger Deakins]], đều xây phong cách trên câu hỏi về nguồn sáng, và chứng minh rằng tuân thủ logic không có nghĩa là từ bỏ vẻ đẹp.\n\nGiới hạn của nguyên tắc này là nó có thể thành một thứ chủ nghĩa hiện thực máy móc. Một số nhà phê bình và quay phim chỉ ra rằng sự ám ảnh với "đúng nguồn" khiến nhiều phim đương đại tối, phẳng và giống nhau, trong khi ánh sáng phi lý của phim biểu hiện hay nhạc kịch vẫn có sức mạnh riêng. Cách dùng hay nhất là coi động cơ như ngữ pháp: biết rõ quy tắc để có thể bẻ cong nó có chủ đích, như khi ánh trăng xanh hơn thật hay một ô cửa sổ sáng gấp đôi để kể một khoảnh khắc.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 3 },
  moods: ['realism', 'intimacy', 'calm', 'tension'],
  related: [
    { id: 'practical-lighting', note: 'Đèn thật trong khung là động cơ trực quan nhất; ánh sáng có động cơ là toàn bộ hệ thống tăng cường quanh nó.' },
    { id: 'natural-light', note: 'Chỉ dùng ánh sáng sẵn có; ánh sáng có động cơ mô phỏng logic đó bằng thiết bị để kiểm soát được.' },
    { id: 'three-point-lighting', note: 'Tư duy đối lập: đặt đèn theo gương mặt trước, theo nguồn trong bối cảnh sau.' },
    { id: 'hard-vs-soft-light', note: 'Chất sáng phải khớp với nguồn: nắng trực tiếp thì cứng, cửa sổ trời mây thì mềm.' },
    { id: 'color-temperature', note: 'Mỗi nguồn có màu riêng; khớp nhiệt độ màu là một nửa công việc của chiếu sáng có động cơ.' },
    { id: 'low-key-lighting', note: 'Cảnh low-key thuyết phục nhất khi từng vùng sáng hiếm hoi đều có một nguồn rõ ràng.' },
  ],
  references: [
    { title: 'A Man with a Camera', author: 'Néstor Almendros', year: 1984, kind: 'book', note: 'Hồi ký nghề của Almendros, trình bày quan niệm chiếu sáng theo nguồn thật.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu về lịch sử nghệ thuật quay phim, nhiều quay phim nói về cách họ chiếu sáng.' },
    { title: 'Winter Light', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Winter_Light' },
  ],
} satisfies Technique;
