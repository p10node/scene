import type { Technique } from '../../types';

export default {
  id: 'low-key-lighting',
  category: 'lighting',
  name: 'Low-Key Lighting',
  nameVi: 'Ánh sáng tông tối',
  aliases: ['Low key', 'Ánh sáng low-key', 'Tông tối', 'Noir lighting'],
  tagline: 'Bóng tối chiếm phần lớn khung hình, chỉ vài mảng sáng cứng cho thấy đúng thứ cần thấy.',
  definition:
    'Low-key lighting là lối chiếu sáng có tỉ lệ tương phản cao: đèn key thường cứng và có hướng rõ, fill rất yếu hoặc bỏ hẳn, nền để chìm trong tối. Phần lớn khung hình nằm ở vùng tối, những mảng sáng nhỏ rơi trên gương mặt, bàn tay, đồ vật quan trọng. Tỉ lệ key/fill thường từ 4:1 đến 8:1 hoặc hơn, tức chênh 2–3 stop trở lên.\n\nNó đối lập với [[high-key-lighting]], nơi tông sáng chiếm ưu thế. Low-key không chỉ là thiếu sáng: vùng tối được thiết kế có chủ đích và vùng sáng được đặt chính xác. Khi bóng tối và ánh sáng va chạm gay gắt, đường ranh rõ rệt, người ta thường gọi đó là [[chiaroscuro]], dạng mỹ học hoá của low-key.',
  purpose: [
    'Tạo bí ẩn: những gì nằm trong bóng tối buộc khán giả tự tưởng tượng, và trí tưởng tượng luôn đáng sợ hơn hình ảnh.',
    'Gieo căng thẳng và nguy hiểm: thế giới đầy góc khuất là thế giới không an toàn, mối đe doạ có thể bước ra từ bất cứ đâu.',
    'Diễn tả nội tâm đạo đức mập mờ: gương mặt nửa sáng nửa tối gợi nhân vật có điều che giấu hoặc đang giằng co.',
    'Dẫn mắt tuyệt đối: khi gần hết khung tối, mắt người xem chỉ có thể nhìn vào vùng sáng mà quay phim đã chọn.',
  ],
  whenToUse: [
    'Phim noir, tội phạm, kinh dị, giật gân, cảnh thẩm vấn và âm mưu.',
    'Cảnh đêm có nguồn sáng hợp lý: đèn đường, đèn bàn, ánh lửa, màn hình.',
    'Khoảnh khắc nhân vật đối diện phần tối của chính mình, hoặc phải ra một quyết định đạo đức.',
    'Khi muốn giấu bớt bối cảnh do kinh phí thấp: bóng tối che đi những gì không có tiền dựng.',
    'Không nên dùng khi khán giả cần đọc rõ hành động phức tạp hoặc khi phim sẽ được xem chủ yếu trên màn hình nhỏ ngoài trời mà vùng tối không được kiểm soát.',
  ],
  howTo: [
    'Bắt đầu từ bóng tối: tắt hết đèn, rồi chỉ thêm từng nguồn khi thật cần. Hỏi mỗi mảng sáng đang kể điều gì.',
    'Chọn một key có hướng rõ, thường từ bên hoặc từ trên, đặt lệch 60–90° so với trục máy. Fresnel 650 W–2 kW trần hoặc LED gom tia cho bóng cứng; nguồn mềm nhỏ đặt gần cho kiểu tối hiện đại hơn.',
    'Bỏ fill hoặc dùng negative fill: dựng tấm vải đen (floppy, solid 4×4 ft) ở phía bóng để hút ánh sáng phản xạ, đẩy tỉ lệ lên 8:1 hoặc hơn.',
    'Kiểm soát tràn sáng bằng barn door, snoot, grid, flag. Ánh sáng phải dừng đúng chỗ, không loang lên tường và trần.',
    'Thêm backlight hoặc kicker yếu để nhân vật không tan vào nền đen, nhất là với tóc và quần áo sẫm.',
    'Đo vùng sáng bằng spot meter và quyết định vùng tối nằm ở đâu: giữ một chút chi tiết trong bóng (khoảng 3–4 stop dưới mức trung tính) để hậu kỳ còn đường lùi.',
    'Kiểm tra trên monitor đã hiệu chỉnh, trong phòng tối, kèm waveform. Đừng tin màn hình máy quay ngoài trời sáng.',
    'Ít tiền: một bóng đèn trần có chao, một đèn bàn hoặc đèn LED nhỏ có flag tự chế bằng bìa đen, rèm đen che cửa sổ. Low-key là kiểu ánh sáng rẻ nhất về số đèn.',
  ],
  pitfalls: [
    'Tối mà không có thiết kế: hình đục, nhiễu, không nhìn rõ gì. Vùng tối phải sạch và có ranh giới, vùng sáng phải đặt có chủ đích.',
    'Mất chi tiết hoàn toàn trong bóng ở khâu quay, hậu kỳ nâng lên thì nhiễu và vỡ màu. Phơi sáng đủ rồi mới làm tối ở khâu color grading.',
    'Mắt nhân vật chìm trong bóng khi khán giả cần đọc cảm xúc. Thêm một chút eye light hoặc hạ key xuống thấp hơn một chút.',
    'Cảnh quá tối khi phát trên truyền hình và streaming nén, vùng tối bị vỡ khối. Kiểm tra bản xem thử trên nhiều loại màn hình.',
    'Lạm dụng đến mức thành phong cách mặc định cho mọi phim nghiêm túc, cảnh nào cũng tối như nhau và mất nhịp tương phản.',
  ],
  specs: [
    { label: 'Tỉ lệ key/fill', value: '4:1 đến 8:1 trở lên (chênh 2–3 stop trở lên)' },
    { label: 'Hướng key', value: 'Lệch 60–90° so với trục máy, hoặc từ trên xuống' },
    { label: 'Dụng cụ', value: 'Fresnel, snoot, grid, flag, negative fill bằng vải đen' },
    { label: 'Vùng tối', value: 'Giữ chi tiết khoảng 3–4 stop dưới mức trung tính' },
  ],
  variants: [
    {
      name: 'Low-key noir',
      text: 'Nguồn cứng, bóng sắc cạnh, bóng rèm sáo và khung cửa đổ lên tường, đèn đường đêm mưa. Gắn với phim noir Mỹ thập niên 1940–1950.',
    },
    {
      name: 'Low-key mềm hiện đại',
      text: 'Nguồn mềm nhỏ đặt gần, rơi nhanh vào bóng tối, chuyển sáng tối mượt thay vì gay gắt. Phổ biến từ khi cảm biến số nhạy sáng cho phép quay ở mức sáng rất thấp.',
    },
    {
      name: 'Top-light noir',
      text: 'Key đặt ngay trên đầu, hốc mắt chìm trong bóng, gương mặt khó đọc. Lối chiếu sáng gắn với Gordon Willis trong The Godfather.',
    },
  ],
  examples: [
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      craft: 'Quay phim: Fritz Arno Wagner',
      scene:
        'Bóng của kẻ sát nhân đổ lên tấm áp phích truy nã khi hắn bắt chuyện với một bé gái, rồi những con phố đêm và nhà kho tối nơi đám tội phạm săn lùng hắn.',
      why: 'Bóng tối cho thấy mối đe doạ trước khi cho thấy con người. Kế thừa [[german-expressionism|chủ nghĩa biểu hiện Đức]], phim đặt nền cho ngữ pháp tông tối của phim tội phạm sau này.',
    },
    {
      film: 'Double Indemnity',
      year: 1944,
      director: 'Billy Wilder',
      craft: 'Quay phim: John F. Seitz',
      scene:
        'Ngôi nhà Dietrichson buổi chiều: ánh sáng xuyên qua rèm sáo vạch những sọc sáng tối lên phòng khách, bụi lơ lửng trong luồng sáng.',
      why: 'Một trong những bộ phim định hình diện mạo [[film-noir|phim noir]]: căn nhà đẹp đẽ bị cắt thành từng mảng sáng tối, báo trước âm mưu giết người bên trong.',
    },
    {
      film: 'The Third Man',
      year: 1949,
      director: 'Carol Reed',
      craft: 'Quay phim: Robert Krasker',
      scene:
        'Harry Lime đứng trong ô cửa tối giữa phố Vienna về đêm. Một ngọn đèn từ cửa sổ bên kia đường bật sáng, gương mặt anh hiện ra từ bóng tối.',
      why: 'Cú lộ diện chỉ dựa vào một nguồn sáng duy nhất. Bóng tối giữ bí mật suốt nửa phim, và ánh sáng cho thấy sự thật trong một khoảnh khắc.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Vittorio Storaro',
      scene:
        'Đại tá Kurtz trong căn phòng tối ở đền thờ. Chỉ phần đầu ông hiện ra trong một vệt sáng, rồi lại chìm vào bóng tối khi ông nói.',
      why: '[[vittorio-storaro|Vittorio Storaro]] biến cuộc đấu giữa ánh sáng và bóng tối thành hình ảnh của tâm trí Kurtz: khán giả không bao giờ thấy trọn vẹn con người này.',
    },
    {
      film: 'Se7en',
      year: 1995,
      director: 'David Fincher',
      craft: 'Quay phim: Darius Khondji',
      scene:
        'Các thám tử soi đèn pin vào những căn hộ tối, nơi hiện trường án mạng chỉ lộ ra từng mảng dưới chùm sáng.',
      why: 'Thành phố không tên luôn tối và mưa; đèn pin trở thành key light duy nhất, khán giả chỉ thấy những gì nhân vật chiếu tới, và sợ những gì nằm ngoài vệt sáng.',
    },
    {
      film: 'The Batman',
      year: 2022,
      director: 'Matt Reeves',
      craft: 'Quay phim: Greig Fraser',
      scene:
        'Gotham gần như luôn chìm trong đêm và mưa; Batman thường bước ra từ bóng tối, chỉ lộ đường viền trong ánh đèn đường hoặc ánh lửa.',
      why: 'Low-key kiểu hiện đại, tận dụng cảm biến số nhạy sáng: nhân vật thuộc về bóng tối nhiều hơn ánh sáng, và thế giới phim không có chỗ cho sự rõ ràng.',
    },
  ],
  history:
    'Low-key có nguồn gốc từ hội hoạ và sân khấu, nhưng trong điện ảnh nó bắt đầu thật sự với [[german-expressionism|chủ nghĩa biểu hiện Đức]] thập niên 1920. Các quay phim như Karl Freund và Fritz Arno Wagner dùng những nguồn cứng có hướng và bóng đổ lớn để biến không gian thành trạng thái tâm lý. Khi nhiều người trong số họ sang Mỹ, lối chiếu sáng này đi vào phim kinh dị của Universal đầu thập niên 1930.\n\nThập niên 1940, [[film-noir|phim noir]] đưa low-key thành phong cách nhận diện cả một dòng phim. Phim nhạy hơn và đèn nhỏ gọn hơn cho phép quay đêm ngoài đường, còn ngân sách hạn chế thời chiến khiến bóng tối trở thành cách che bối cảnh rẻ tiền. John Alton, quay phim của nhiều phim noir hạng B, hệ thống hoá cách làm trong cuốn Painting with Light (1949).\n\nPhim màu và màn ảnh rộng thập niên 1950–1960 khiến low-key tạm lùi lại, cho đến khi thế hệ quay phim thập niên 1970 trả bóng tối về trung tâm. [[gordon-willis|Gordon Willis]] với The Godfather được gọi là "hoàng tử bóng tối" vì dám để hốc mắt diễn viên chìm hẳn. Cảm biến số từ thập niên 2010 cho phép quay ở mức sáng cực thấp mà vẫn sạch, khiến low-key phổ biến hơn bao giờ hết, đồng thời gây tranh cãi khi nhiều phim và phim truyền hình bị khán giả phàn nàn là quá tối để xem.',
  milestones: [
    { year: '1920s', text: 'Chủ nghĩa biểu hiện Đức dùng nguồn sáng cứng, bóng đổ lớn để diễn tả tâm lý.' },
    { year: '1931', text: 'M của Fritz Lang và các phim kinh dị Universal đưa lối tông tối vào phim nói.' },
    { year: '1940s', text: 'Phim noir biến low-key thành phong cách đặc trưng của cả một dòng phim.' },
    { year: '1949', text: 'John Alton xuất bản Painting with Light, hệ thống hoá kỹ thuật chiếu sáng tông tối.' },
    { year: '1972', text: 'Gordon Willis quay The Godfather, đưa bóng tối vào phim chính kịch lớn của Hollywood.' },
    { year: '2010s', text: 'Cảm biến số nhạy sáng cho phép quay ở mức sáng rất thấp; low-key phổ biến nhưng cũng bị chê quá tối.' },
  ],
  artistry:
    'Low-key là một trong những lối chiếu sáng được giới phê bình đánh giá cao nhất vì nó làm điều điện ảnh làm giỏi nhất: điều khiển những gì khán giả được phép thấy. Bóng tối không phải khoảng trống mà là một chất liệu, chứa nỗi sợ, bí mật và sự mập mờ đạo đức. Từ John Alton đến Gordon Willis và Roger Deakins, những quay phim lớn đều được nhớ đến qua cách họ dám để tối.\n\nGiới hạn của nó là dễ thành sáo. Khi mọi phim tội phạm và siêu anh hùng đều tối và mưa, bóng tối mất ý nghĩa, chỉ còn là dấu hiệu "phim nghiêm túc". Low-key cũng dễ bị phản bội ở khâu phát hành: bản nén streaming và màn hình chưa hiệu chỉnh nuốt mất vùng tối mà quay phim đã thiết kế. Dùng tốt nhất là khi bóng tối có nhịp, đối lập với những khoảnh khắc sáng, và luôn để lại đủ thông tin cho khán giả đọc được gương mặt.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['mystery', 'tension', 'dread', 'unease'],
  related: [
    { id: 'high-key-lighting', note: 'Đối lập trực tiếp: tỉ lệ tương phản thấp, tông sáng chiếm ưu thế.' },
    { id: 'chiaroscuro', note: 'Dạng mỹ học hoá của low-key, với ranh giới sáng tối gay gắt và bố cục như hội hoạ.' },
    { id: 'silhouette', note: 'Điểm cực của low-key: chủ thể hoàn toàn tối trước nền sáng.' },
    { id: 'top-lighting', note: 'Biến thể hay gặp: key ngay trên đầu, hốc mắt chìm trong bóng.' },
    { id: 'hard-vs-soft-light', note: 'Low-key cổ điển dùng nguồn cứng; bản hiện đại dùng nguồn mềm nhỏ rơi nhanh vào tối.' },
    { id: 'backlight', note: 'Cần thiết để nhân vật không tan vào nền đen.' },
    { id: 'practical-lighting', note: 'Đèn bàn, đèn trần trong cảnh thường là nguồn chính hợp lý cho cảnh tông tối.' },
  ],
  references: [
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book' },
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu về nghệ thuật quay phim, có phần về phim noir và Gordon Willis.' },
    { title: 'Low-key lighting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Low-key_lighting' },
  ],
} satisfies Technique;
