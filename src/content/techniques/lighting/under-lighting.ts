import type { Technique } from '../../types';

export default {
  id: 'under-lighting',
  category: 'lighting',
  name: 'Under Lighting',
  nameVi: 'Ánh sáng từ dưới lên',
  aliases: ['Underlighting', 'Uplighting', 'Horror lighting', 'Monster lighting', 'Đèn hắt dưới'],
  tagline: 'Ánh sáng hắt ngược từ dưới cằm lên: bóng mũi vọt lên trán, gương mặt quen thuộc bỗng trở nên xa lạ.',
  definition:
    'Under lighting là cách đặt nguồn sáng thấp hơn gương mặt và chiếu ngược lên. Mọi bóng đổ bị đảo chiều so với thói quen: vùng dưới cằm, cánh mũi, gò má sáng lên, còn bóng của mũi, lông mày và má hắt ngược lên trán, mi mắt trên và đỉnh đầu. Hốc mắt vẫn sáng nhưng phần trên khuôn mặt tối dần, như một chiếc mặt nạ.\n\nTrong tự nhiên, con người hầu như chỉ thấy ánh sáng từ trên xuống: mặt trời, bầu trời, đèn trần. Ánh sáng từ dưới lên chỉ đến từ lửa trại, ngọn nến, mặt nước hay một màn hình đặt trên đùi. Vì trái với kinh nghiệm thị giác ấy, under lighting tạo cảm giác bất thường ngay lập tức. Nó là đối cực của [[top-lighting]], và khác với ánh sáng hắt dưới cằm trong chụp chân dung (fill phản xạ nhẹ) ở chỗ nguồn từ dưới đóng vai trò chính.',
  purpose: [
    'Biến người thành quái vật: đảo chiều bóng đổ phá vỡ cách não nhận diện gương mặt, nên ngay cả một diễn viên hiền lành cũng trông dữ tợn, mưu mô hoặc ma quái.',
    'Gợi nỗi sợ nguyên thuỷ: ánh lửa trại hắt lên mặt người kể chuyện ma là ký ức chung của rất nhiều nền văn hoá, và khán giả nhận ra ngay quy ước đó.',
    'Tạo sự thân mật bên nguồn sáng nhỏ: khi mềm và có động cơ như ngọn nến trên bàn, ánh sáng từ dưới gom các nhân vật lại quanh một điểm ấm giữa bóng tối.',
    'Cho thấy một vật thể có sức hút: ánh sáng toả ra từ chiếc hộp, chiếc vali hay màn hình chiếu ngược lên mặt người nhìn, biến vật thể thành trung tâm quyền lực của cảnh.',
    'Đánh dấu khoảnh khắc phi thực: khi không có động cơ, đèn từ dưới báo hiệu nhân vật đang bước sang một trạng thái khác, mất kiểm soát hoặc bị chiếm hữu.',
  ],
  whenToUse: [
    'Cảnh có nguồn sáng thấp thật: lửa trại, nến trên bàn, đèn pin, màn hình điện thoại, laptop, bể cá, hồ bơi.',
    'Cảnh kể chuyện ma, nghi lễ, cầu hồn, hoặc lần đầu lộ diện của một thế lực đáng sợ.',
    'Khi một vật phát sáng là trung tâm của cảnh và ta muốn khán giả nhìn nó qua phản ứng trên mặt nhân vật.',
    'Phim nhại, phim hài kinh dị, nơi sự lộ liễu của quy ước có thể được dùng để gây cười có chủ ý.',
    'Không nên dùng không có động cơ trong một phim chính kịch hiện thực: khán giả sẽ thấy ngay bàn tay người làm phim.',
  ],
  howTo: [
    'Chọn động cơ và quyết định độ lộ liễu: có nguồn trong khung (nến, lửa, màn hình) thì có thể làm mềm và tự nhiên; không có nguồn thì hiệu ứng sẽ đọc như một lựa chọn phong cách.',
    'Đặt nguồn thấp hơn cằm, chiếu ngược lên 20–60 độ, cách mặt 0,3–1,5 m. Với nguồn nhỏ giấu trong khung, dùng LED cỡ bàn tay, đèn tube mỏng hoặc dải LED dán trong hộp, sau ly nước, dưới mép bàn.',
    'Chọn chất sáng theo ý đồ: nguồn trần, nhỏ như đèn pin cho bóng sắc kiểu kinh dị; nguồn qua giấy can hoặc một tấm hắt trắng đặt trên bàn cho kiểu ánh nến, ánh màn hình mềm và tin được hơn.',
    'Khớp màu với động cơ: lửa và nến khoảng 1.800–2.000K (gel CTO đầy hoặc LED đặt nhiệt độ thấp), màn hình điện thoại khoảng 6.500K, mặt nước hồ bơi ngả lục lam.',
    'Cho nguồn sống: lửa và nến cần dao động bằng chế độ flicker của LED, dimmer hoặc vẫy tay, vẫy cờ trước đèn; màn hình cần thay đổi độ sáng theo nội dung đang hiện.',
    'Kiểm soát bóng phía sau: đèn thấp hắt bóng nhân vật lớn lên tường và trần. Dùng cờ để cắt, hoặc chủ động biến cái bóng khổng lồ ấy thành một phần của hình ảnh.',
    'Phương án ít tiền: đèn pin LED bọc giấy nến, điện thoại bật màn hình trắng, hoặc một cụm nến thật; với cảnh rộng, thêm một tấm xốp trắng trên sàn để dội lại ánh sáng từ dưới.',
  ],
  pitfalls: [
    'Vô tình gây cười: đèn từ dưới quá cứng và quá lộ trong một cảnh nghiêm túc sẽ gợi trò kể chuyện ma bên lửa trại. Làm mềm và cho nguồn một lý do.',
    'Lửa hoặc nến đứng im như bóng đèn: ánh lửa không dao động bị lộ là giả ngay. Luôn thêm flicker và chút biến thiên màu.',
    'Cường độ phi lý: lửa trại thật chỉ chiếu sáng được vài mét, nhân vật ngồi xa vẫn sáng rõ là sai. Giữ độ suy giảm theo khoảng cách.',
    'Lộ đèn hoặc phản chiếu trong khung vì nguồn đặt quá thấp, sát mép: kiểm tra mép khung, kính đeo mắt, mặt bàn bóng.',
  ],
  specs: [
    { label: 'Vị trí nguồn', value: 'Thấp hơn cằm, chiếu ngược lên 20–60°' },
    { label: 'Khoảng cách', value: '0,3–1,5 m tới gương mặt' },
    { label: 'Nhiệt độ màu động cơ', value: 'Khoảng 1.900K (nến, lửa) đến 6.500K (màn hình)' },
    { label: 'Thiết bị', value: 'LED nhỏ, tube LED, đèn pin, tấm hắt trắng, chế độ flicker' },
  ],
  variants: [
    {
      name: 'Horror lighting',
      text: 'Nguồn cứng, không có động cơ hoặc động cơ mơ hồ, chiếu thẳng từ dưới lên. Bóng sắc, gương mặt biến dạng: cách lộ liễu nhất để báo hiệu quái vật.',
    },
    {
      name: 'Ánh sáng thấp có động cơ',
      text: 'Lửa trại, ngọn nến, đèn pin, màn hình. Ánh sáng mềm hơn, có dao động, thường ấm. Hiệu ứng bất an nhẹ hơn và có thể chuyển sang thân mật.',
    },
    {
      name: 'Fill từ dưới',
      text: 'Một tấm hắt trắng hoặc đèn rất yếu dưới cằm chỉ để mở bóng hốc mắt khi key light ở trên cao, như kiểu clamshell trong chụp chân dung. Người xem không nhận ra hướng sáng từ dưới.',
    },
    {
      name: 'Phản chiếu mặt nước',
      text: 'Ánh sáng dội lên từ hồ bơi, bể cá hay vũng nước tạo những vệt sáng gợn sóng di chuyển trên mặt, gợi cảm giác mộng mị hoặc bất ổn.',
    },
  ],
  examples: [
    {
      film: 'Kiss Me Deadly',
      year: 1955,
      director: 'Robert Aldrich',
      craft: 'Quay phim: Ernest Laszlo',
      scene:
        'Cảnh cuối trong căn nhà bên bờ biển: người phụ nữ tự xưng Lily Carver cúi xuống mở nắp chiếc hộp bí ẩn mà mọi phe tranh giành. Một luồng sáng trắng chói cùng tiếng rít ghê rợn phụt lên mặt cô, cô gào thét rồi bốc cháy.',
      why: 'Ánh sáng từ dưới cho thấy sức mạnh của chiếc hộp qua phản ứng của người nhìn mà không cần cho thấy bên trong có gì. Chiếc hộp này thường được xem là một nguồn cảm hứng cho chiếc vali phát sáng của Pulp Fiction.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Barry gặp Lady Lyndon bên bàn đánh bạc trong một phòng khách thế kỷ 18. Ánh sáng duy nhất đến từ những cây nến đặt trên mặt bàn, hắt từ dưới lên những gương mặt đánh phấn.',
      why: 'Kubrick dùng ống kính Zeiss 50mm f/0.7 để quay chỉ bằng ánh nến, nên ánh sáng từ dưới ở đây mềm, ấm và hoàn toàn có động cơ. Nó gom các nhân vật vào một vùng sáng thân mật, đầy toan tính.',
    },
    {
      film: 'Pulp Fiction',
      year: 1994,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Andrzej Sekula',
      scene:
        'Vincent mở chiếc vali của Marsellus Wallace. Một quầng sáng vàng cam từ bên trong hắt lên mặt anh, anh lặng người nhìn mà không nói gì; khán giả không bao giờ được thấy thứ bên trong.',
      why: 'Ánh sáng từ dưới biến chiếc vali thành một vật thiêng, một MacGuffin thuần tuý. Thay vì gây sợ, nó tạo sự mê hoặc và bí ẩn, chứng minh under lighting có thể phục vụ nhiều cảm xúc hơn kinh dị.',
    },
    {
      film: 'The Lighthouse',
      year: 2019,
      director: 'Robert Eggers',
      craft: 'Quay phim: Jarin Blaschke',
      scene:
        'Bị Winslow chê món ăn, lão gác hải đăng Wake bật dậy bên bàn ăn và tuôn ra một lời nguyền gọi thần biển Triton. Máy quay tiến dần vào gương mặt râu ria của lão, lúc này được một ngọn đèn bão đặt thấp hắt sáng ngược từ dưới lên.',
      why: 'Blaschke gọi đây là khoảnh khắc "đèn pin rọi dưới cằm" của truyện ma cổ điển: chiếc đèn bão lắp bóng halogen được đặt trên một chân C-stand và chỉnh lại theo từng chặng máy tiến vào. Trên phim đen trắng khổ gần vuông, quy ước cũ của phim kinh dị biến một ông già say xỉn thành hình bóng của chính vị thần biển mà lão viện tới.',
    },
  ],
  history:
    'Trước điện ảnh, sân khấu đã quen với ánh sáng từ dưới lên. Đèn chân sân khấu (footlights), từ nến, đèn dầu đến đèn khí đốt thế kỷ 19, chiếu diễn viên từ mép sàn diễn. Khán giả thời đó coi đó là ánh sáng sân khấu bình thường, nhưng nó cũng để lại một kho hình ảnh về gương mặt bị chiếu ngược trong ánh lửa.\n\nKhi điện ảnh phát triển ngôn ngữ chiếu sáng riêng, đặc biệt là [[three-point-lighting|chiếu sáng ba điểm]] của Hollywood, ánh sáng từ trên xuống trở thành chuẩn mực của sự "tự nhiên". Ánh sáng từ dưới lên vì thế trở thành dấu hiệu của điều bất thường, và các phim kinh dị, phim biểu hiện tận dụng nó cho quái vật, phù thuỷ, kẻ điên. Cái tên lóng "horror lighting" phản ánh vai trò ấy.\n\nTừ thập niên 1970, các quay phim tìm cách dùng ánh sáng từ dưới lên một cách có động cơ thay vì quy ước. Barry Lyndon (1975) quay cảnh đánh bạc chỉ bằng ánh nến nhờ ống kính f/0.7 vốn được chế tạo cho NASA. Tarantino dùng quầng sáng của chiếc vali trong Pulp Fiction (1994) như một trò chơi với kỳ vọng của khán giả. Thời của điện thoại thông minh mang tới một nguồn sáng từ dưới phổ biến nhất lịch sử: màn hình trong tay nhân vật, khiến under lighting mềm và lạnh trở thành hình ảnh quen thuộc của đời sống đương đại trên màn ảnh.',
  milestones: [
    { year: 'Thế kỷ 19', text: 'Đèn chân sân khấu chạy bằng khí đốt chiếu diễn viên từ mép sàn diễn, hình ảnh gương mặt bị chiếu ngược trở nên quen thuộc với khán giả kịch.' },
    { year: '1955', text: 'Kiss Me Deadly dùng ánh sáng toả ra từ chiếc hộp bí ẩn hắt lên mặt nhân vật, một hình ảnh mà nhiều phim sau còn nhắc lại.' },
    { year: '1975', text: 'Barry Lyndon quay cảnh trong nhà chỉ bằng ánh nến, biến ánh sáng thấp thành nguồn chính có động cơ hoàn toàn.' },
    { year: '1980', text: 'The Fog mở đầu bằng cảnh kể chuyện ma bên lửa trại, tái hiện trực tiếp quy ước dân gian của ánh sáng từ dưới.' },
    { year: '1994', text: 'Pulp Fiction dùng quầng sáng từ chiếc vali để tạo sự mê hoặc thay vì sợ hãi.' },
    { year: '2010s', text: 'Màn hình điện thoại và laptop thành nguồn sáng từ dưới phổ biến nhất trên màn ảnh.' },
  ],
  artistry:
    'Under lighting chạm vào một cơ chế sâu trong nhận thức: não người đọc khối của gương mặt dựa trên giả định ánh sáng đến từ trên. Đảo ngược giả định ấy, ta không cần hoá trang hay hiệu ứng mà gương mặt vẫn biến dạng. Đó là lý do một ngọn đèn pin đặt dưới cằm đủ khiến trẻ con sợ hãi, và cũng là lý do kỹ thuật này sống lâu trong phim kinh dị.\n\nNhưng sức mạnh đó cũng khiến nó nhanh chóng thành sáo và dễ bị nhại. Đèn từ dưới không động cơ ngày nay thường đọc như trò đùa hơn là nỗi sợ. Những người dùng hay nhất chuyển nó sang vùng cảm xúc khác: Kubrick biến ánh nến thành không gian thân mật đầy toan tính, Tarantino biến quầng sáng thành sự mê hoặc. Thước đo đơn giản: nếu khán giả nhận ra hướng đèn trước khi nhận ra cảm xúc của cảnh, kỹ thuật đã lấn át câu chuyện.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 2, cost: 1 },
  moods: ['dread', 'unease', 'mystery', 'intimacy'],
  related: [
    { id: 'top-lighting', note: 'Đối cực trực tiếp: đèn trên đỉnh đầu giấu mắt, đèn từ dưới đảo bóng lên trán.' },
    { id: 'practical-lighting', note: 'Nến, lửa, màn hình trong khung là cách hợp thức hoá ánh sáng từ dưới tự nhiên nhất.' },
    { id: 'low-key-lighting', note: 'Under lighting thường là nguồn duy nhất trong một sơ đồ low-key, giữa không gian chìm trong bóng.' },
    { id: 'motivated-lighting', note: 'Có động cơ hay không quyết định ánh sáng từ dưới được đọc là hiện thực hay phong cách.' },
    { id: 'chiaroscuro', note: 'Cùng dùng tương phản mạnh để nặn khối, nhưng chiaroscuro cổ điển thường lấy sáng xiên từ trên.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Phần về hướng sáng và tác động tâm lý của vị trí đèn.' },
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book', note: 'Sách kinh điển về chiếu sáng của một quay phim film noir.' },
    { title: 'Stage lighting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Stage_lighting', note: 'Lịch sử chiếu sáng sân khấu, gồm đèn chân sân khấu.' },
  ],
} satisfies Technique;
