import type { Technique } from '../../types';

export default {
  id: 'tilt-shift',
  category: 'lens',
  name: 'Tilt-Shift',
  nameVi: 'Ống kính tilt-shift',
  aliases: ['Swing-shift lens', 'Shift & tilt', 'Perspective control lens', 'Miniature faking', 'Hiệu ứng mô hình thu nhỏ'],
  tagline: 'Bẻ nghiêng thấu kính để mặt phẳng nét nằm chéo qua khung: một dải mỏng sắc nét giữa hai vùng nhoè, thành phố thật trông như mô hình đồ chơi.',
  definition:
    'Tilt-shift là nhóm ống kính có thể dịch chuyển khối thấu kính so với cảm biến theo hai kiểu. Tilt (nghiêng) làm mặt phẳng nét không còn song song với cảm biến mà nằm chéo, theo nguyên lý Scheimpflug. Shift (trượt) đẩy ống kính song song với cảm biến để dời khung mà không phải ngước máy, giữ các đường thẳng đứng của kiến trúc không đổ vào nhau.\n\nTrong phim, tilt được dùng nhiều hơn. Nghiêng theo một hướng, mặt phẳng nét nằm dọc theo mặt bàn hay hàng người, cho nét sâu mà không cần khép khẩu. Nghiêng ngược lại, vùng nét co thành một dải hẹp cắt ngang khung, trên dưới nhoè mạnh. Khác với [[shallow-focus|lấy nét nông]], độ nhoè ở đây không theo khoảng cách: hai vật cách máy bằng nhau có thể một nét một nhoè. Sự phi lý đó tạo cảm giác mộng mị hoặc khiến cảnh thật trông như mô hình.',
  purpose: [
    'Tạo hiệu ứng mô hình thu nhỏ: dải nét hẹp trên một cảnh rộng quay từ trên cao bắt chước vùng nét cực mỏng của ảnh chụp cận mô hình, khiến người và xe trông như đồ chơi.',
    'Ngoại hiện một ý thức trục trặc: vùng nét trượt, nghiêng, không theo quy luật hợp với nhân vật say, bệnh, vừa tỉnh dậy hoặc đang nhớ lại.',
    'Hướng mắt chính xác hơn lấy nét nông: chỉ một dải, một gương mặt hay một đôi mắt được nét dù các vật khác cùng khoảng cách.',
    'Mở rộng vùng nét mà không khép khẩu: đặt mặt phẳng nét dọc theo vật nằm chéo, hữu ích khi quay sản phẩm, bàn ăn, hàng người.',
    'Giữ kiến trúc đứng thẳng: shift cho phép lấy trọn toà nhà cao từ dưới đất mà các cạnh dọc vẫn song song.',
  ],
  whenToUse: [
    'Cảnh thiết lập thành phố, sân vận động, bến cảng nhìn từ trên cao, khi muốn thế giới trông nhỏ bé, ngộ nghĩnh hoặc như bị ai đó quan sát từ trên.',
    'Cảnh chủ quan của nhân vật say thuốc, chấn thương, mê sảng, hoặc cảnh hồi ức, giấc mơ.',
    'Quay sản phẩm, đồ ăn, kiến trúc cần kiểm soát chính xác mặt phẳng nét và đường thẳng.',
    'Một vài khung hình nhấn trong phim, không phải cả bộ phim: mắt người nhanh chóng mệt với vùng nhoè phi tự nhiên.',
    'Không nên dùng hiệu ứng mô hình cho cảnh bi kịch nếu không chủ đích tạo khoảng cách: nó làm mọi thứ trông vô hại và đáng yêu.',
  ],
  howTo: [
    'Chọn công cụ: ống tilt-shift của máy ảnh (17, 24, 45, 90mm), bộ ống swing-shift hoặc shift & tilt dùng ống thổi của các nhà cho thuê thiết bị điện ảnh, hoặc ống kiểu Lensbaby cho hiệu ứng tự do, kém chính xác.',
    'Với hiệu ứng mô hình thu nhỏ: đặt máy trên cao, chúc xuống 30–45 độ, tiêu cự 45–90mm full-frame, nghiêng ống kính ngược chiều chúc của máy vài độ cho đến khi chỉ còn một dải ngang được nét.',
    'Đặt dải nét vào nơi có hành động và tăng độ bão hoà màu, độ tương phản; quay time-lapse hoặc tăng tốc nhẹ để chuyển động giật như đồ chơi lên dây cót.',
    'Với cảnh chủ quan: mở khẩu lớn, tháo khoá tilt và nghiêng ống trong lúc quay để vùng nét trượt qua gương mặt; kết hợp máy cầm tay và thay đổi tốc độ khung hình nếu hợp.',
    'Với mục đích mở rộng vùng nét: nghiêng ống về phía mặt phẳng cần nét (mặt bàn, hàng ghế), kiểm tra hai đầu gần và xa bằng chế độ phóng to trên monitor, rồi mới chỉnh khẩu.',
    'Với shift: cân máy thật phẳng, giữ cảm biến song song với mặt đứng toà nhà, rồi trượt ống kính lên để lấy phần đỉnh thay vì ngước máy.',
    'Lấy nét tay và kiểm tra trên monitor lớn: thang khoảng cách trên ống không còn đúng khi đã nghiêng, và các hệ lấy nét tự động thường không hoạt động.',
    'Ít tiền: làm ở hậu kỳ bằng mặt nạ nhoè chuyển dần phía trên và dưới khung. Cách này chỉ giả được hiệu ứng mô hình trên cảnh rộng, vì độ nhoè không tính theo chiều sâu thật.',
  ],
  pitfalls: [
    'Dải nét đặt sai chỗ: hành động chính rơi vào vùng nhoè, khán giả không biết nhìn vào đâu.',
    'Giả tilt-shift ở hậu kỳ trên cảnh có vật cao đứng gần máy: cột đèn hay toà nhà bị nhoè phần ngọn, nét phần chân, lộ ngay là hiệu ứng.',
    'Dùng hiệu ứng mô hình khi máy đặt thấp ngang tầm mắt: không có góc nhìn từ trên xuống thì não không đọc ra "mô hình", chỉ thấy hình hỏng.',
    'Nghiêng quá tay làm tối góc và giảm độ sắc vì đã chạm mép vòng phủ ảnh của ống.',
    'Lạm dụng theo trào lưu: sau làn sóng video time-lapse cuối thập niên 2000, hiệu ứng mô hình rất dễ gợi cảm giác lỗi thời.',
  ],
  specs: [
    { label: 'Góc nghiêng (tilt)', value: 'Thường tới khoảng ±8–10° với ống máy ảnh; lớn hơn với hệ ống thổi' },
    { label: 'Độ trượt (shift)', value: 'Thường tới khoảng ±11–12 mm trên full-frame' },
    { label: 'Tiêu cự hay dùng', value: '24mm cho kiến trúc; 45–90mm cho hiệu ứng mô hình và chân dung' },
    { label: 'Vị trí máy (mô hình)', value: 'Trên cao, chúc xuống 30–45°' },
    { label: 'Lấy nét', value: 'Bằng tay, kiểm tra trên monitor phóng to' },
  ],
  variants: [
    {
      name: 'Tilt tạo dải nét hẹp',
      text: 'Nghiêng ống ngược với mặt phẳng chủ thể để vùng nét co lại thành một lát mỏng. Dùng cho hiệu ứng mô hình thu nhỏ và cảnh chủ quan.',
    },
    {
      name: 'Tilt theo nguyên lý Scheimpflug',
      text: 'Nghiêng ống về phía mặt phẳng chủ thể để mặt phẳng nét trùng với nó, cho nét từ gần tới xa ở khẩu lớn. Phổ biến trong quay sản phẩm và phong cảnh.',
    },
    {
      name: 'Shift chỉnh phối cảnh',
      text: 'Trượt ống song song với cảm biến để dời khung mà không nghiêng máy, giữ đường dọc thẳng đứng. Di sản của máy ảnh khổ lớn trong nhiếp ảnh kiến trúc.',
    },
    {
      name: 'Ống nét tự do (Lensbaby)',
      text: 'Thấu kính gắn trên khớp mềm, bẻ bằng tay trong lúc quay. Một điểm nét nhỏ trôi trong khung, phần còn lại nhoè và kéo vệt. Rẻ, khó lặp lại chính xác.',
    },
    {
      name: 'Giả lập hậu kỳ',
      text: 'Phủ lớp nhoè chuyển dần lên trên và dưới khung của cảnh quay thường. Đủ thuyết phục với cảnh rộng nhìn từ trên cao, kém với cảnh có nhiều lớp chiều sâu.',
    },
  ],
  examples: [
    {
      film: 'The Diving Bell and the Butterfly',
      year: 2007,
      director: 'Julian Schnabel',
      craft: 'Quay phim: Janusz Kamiński',
      scene:
        'Mở đầu phim, Jean-Dominique Bauby tỉnh dậy sau cơn đột quỵ. Qua mắt ông, phòng bệnh và các bác sĩ cúi xuống hiện ra chập chờn, vùng nét trượt qua lại, mép hình nhoè và méo.',
      why: 'Kamiński dùng ống swing & tilt và thao tác ngay trong lúc quay để mô phỏng thị giác của một người bị liệt toàn thân chỉ còn điều khiển được một mắt. Khán giả bị nhốt vào cơ thể đó cùng nhân vật.',
    },
    {
      film: 'The Assassination of Jesse James by the Coward Robert Ford',
      year: 2007,
      director: 'Andrew Dominik',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'Nhiều cảnh chuyển tiếp giữa các trường đoạn, như phong cảnh đồng quê và những căn nhà gỗ miền Tây: chỉ vùng giữa khung rõ nét, còn rìa hình nhoè, méo và tối dần.',
      why: 'Deakins dùng những ống kính chế, về sau được gọi là "Deakinizer", và đôi khi cả ống shift & tilt để gợi ảnh chụp bằng máy cổ. Câu chuyện về huyền thoại Jesse James vì thế mang dáng dấp một tấm ảnh cũ đã phai.',
    },
    {
      film: 'A Serious Man',
      year: 2009,
      director: 'Joel & Ethan Coen',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'Danny bước lên bục đọc kinh trong lễ bar mitzvah của mình khi còn phê cần sa. Giáo đường, cuộn kinh và các gương mặt trôi vào rồi trôi ra khỏi vùng nét.',
      why: 'Deakins dùng ống swing & tilt cho điểm nhìn của Danny, nhưng để làm mất nét chứ không phải giữ nét: mặt phẳng nét hẹp và lệch biến một nghi lễ trang nghiêm thành trải nghiệm chếnh choáng, vừa hài vừa hoảng.',
    },
    {
      film: 'The Social Network',
      year: 2010,
      director: 'David Fincher',
      craft: 'Quay phim: Jeff Cronenweth',
      scene:
        'Cuộc đua thuyền Henley Royal Regatta: anh em Winklevoss chèo trên sông Thames giữa các khán đài, chỉ một dải hẹp của khung được nét, mặt nước và đám đông nhoè hẳn.',
      why: 'Dải nét kiểu tilt-shift, được xưởng kỹ xảo a52 hoàn thiện thêm ở hậu kỳ trên từng cú máy, biến một sự kiện danh giá thành mô hình đồ chơi tinh xảo, đúng lúc hai anh em nhận ra thế giới quý tộc của họ đã thua một trang web.',
    },
  ],
  history:
    'Khả năng nghiêng và trượt thấu kính có từ máy ảnh khổ lớn dùng ống thổi của thế kỷ 19. Năm 1904, sĩ quan người Áo Theodor Scheimpflug đăng ký bằng sáng chế mô tả quy tắc hình học của mặt phẳng nét khi thấu kính nghiêng, quy tắc về sau mang tên ông. Trên máy ảnh nhỏ, Nikon ra ống shift đầu tiên năm 1962 và Canon ra ống vừa tilt vừa shift năm 1973.\n\nĐiện ảnh cổ điển gần như không dùng đến các chuyển động này: máy quay phim không có ống thổi và hệ thống studio coi trọng hình ảnh sắc nét đều. Tilt-shift chỉ thật sự vào phim từ thập niên 1990, khi các nhà cho thuê thiết bị đưa ra bộ ống swing-shift và shift & tilt cho máy quay 35mm. Quảng cáo và video ca nhạc dùng trước, rồi các nhà quay phim như Janusz Kamiński và [[roger-deakins|Roger Deakins]] mang chúng vào phim truyện cho các cảnh chủ quan.\n\nHiệu ứng mô hình thu nhỏ đi theo một đường khác. Giữa thập niên 2000, loạt ảnh chụp thành phố từ trực thăng của nhiếp ảnh gia Olivo Barbieri khiến giới làm hình chú ý, tiếp đó là làn sóng video time-lapse tilt-shift lan truyền trên mạng cuối thập niên 2000. Năm 2010, The Social Network đưa hiệu ứng này vào một phim tranh giải Oscar. Ngay sau đó, bộ lọc "tilt-shift" có mặt trong các ứng dụng điện thoại, và hiệu ứng nhanh chóng bị coi là lỗi mốt, chỉ còn bền trong các cảnh chủ quan.',
  milestones: [
    { year: '1904', text: 'Theodor Scheimpflug đăng ký bằng sáng chế về quan hệ hình học giữa mặt phẳng thấu kính, mặt phẳng phim và mặt phẳng nét.' },
    { year: '1962', text: 'Nikon giới thiệu ống PC-Nikkor 35mm, ống shift đầu tiên cho máy ảnh 35mm.' },
    { year: '1973', text: 'Canon ra ống TS 35mm, ống đầu tiên cho máy 35mm kết hợp cả tilt và shift.' },
    { year: '1990s', text: 'Các bộ ống swing-shift và shift & tilt cho máy quay phim xuất hiện, được quảng cáo và video ca nhạc dùng rộng rãi.' },
    { year: '2007', text: 'The Diving Bell and the Butterfly dùng ống swing & tilt cho cả một trường đoạn điểm nhìn chủ quan.' },
    { year: '2010', text: 'The Social Network đưa hiệu ứng mô hình thu nhỏ vào phim truyện Hollywood với cảnh đua thuyền Henley.' },
  ],
  artistry:
    'Tilt-shift thú vị vì nó tách hai thứ mắt ta vẫn coi là một: khoảng cách và độ nét. Trong cảnh chủ quan, sự tách rời ấy rất gần với trải nghiệm thật của một tâm trí mệt mỏi hay một con mắt bệnh, nơi sự chú ý không phủ đều mà rơi từng mảng. Cách Kamiński dùng nó trong The Diving Bell and the Butterfly được đánh giá cao vì hiệu ứng không trang trí cho câu chuyện mà chính là câu chuyện: bộ phim kể về một người chỉ còn lại cái nhìn.\n\nHiệu ứng mô hình thu nhỏ thì hai mặt. Nó có sức quyến rũ tức thì và một hàm ý đáng giá: thế giới con người, nhìn từ đủ xa, chỉ là trò chơi. Fincher khai thác đúng hàm ý ấy cho cảnh đua thuyền. Nhưng hiệu ứng cũng xoá đi sức nặng của mọi thứ nó chạm vào, và vì quá dễ nhận ra, nó gắn chặt với một thời điểm. Bài học chung của các kỹ thuật gây chú ý mạnh áp dụng ở đây: dùng một lần, đúng chỗ, với lý do mà khán giả cảm được dù không gọi tên.',
  ratings: { difficulty: 4, impact: 3, ubiquity: 1, cost: 3 },
  moods: ['dreamlike', 'subjectivity', 'unease', 'nostalgia', 'comedy'],
  related: [
    { id: 'shallow-focus', note: 'Cùng tạo vùng nhoè lớn, nhưng lấy nét nông nhoè theo khoảng cách, còn tilt nhoè theo một mặt phẳng nghiêng.' },
    { id: 'deep-focus', note: 'Tilt theo nguyên lý Scheimpflug là một cách khác để có nét từ gần tới xa mà không cần khép khẩu.' },
    { id: 'time-lapse', note: 'Bạn đồng hành quen thuộc của hiệu ứng mô hình thu nhỏ: chuyển động nhanh, giật làm người và xe giống đồ chơi.' },
    { id: 'high-angle', note: 'Hiệu ứng mô hình cần góc nhìn từ trên xuống thì mới thuyết phục.' },
    { id: 'point-of-view', note: 'Tilt thao tác trong lúc quay thường dùng cho điểm nhìn chủ quan của nhân vật không tỉnh táo.' },
    { id: 'soft-focus', note: 'Cùng làm mềm hình ảnh nhưng theo cách khác: soft focus phủ đều cả khung, tilt-shift chọn vùng.' },
    { id: 'establishing-shot', note: 'Cảnh thiết lập thành phố là nơi hiệu ứng mô hình xuất hiện nhiều nhất.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'The Filmmaker\'s Eye: The Language of the Lens', author: 'Gustavo Mercado', year: 2019, kind: 'book' },
    { title: 'Tilt–shift photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Tilt%E2%80%93shift_photography' },
    { title: 'Scheimpflug principle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Scheimpflug_principle' },
    { title: 'Miniature faking', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Miniature_faking' },
  ],
} satisfies Technique;
