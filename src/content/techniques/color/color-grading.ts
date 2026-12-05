import type { Technique } from '../../types';

export default {
  id: 'color-grading',
  category: 'color',
  name: 'Color Grading',
  nameVi: 'Chỉnh màu',
  aliases: ['Color correction', 'Color timing', 'Digital intermediate (DI)', 'Hậu kỳ màu'],
  tagline: 'Khâu cuối cùng quyết định bộ phim trông ra sao: cân từng cảnh cho khớp nhau rồi phủ lên toàn phim một bản sắc màu.',
  definition:
    'Color grading là công đoạn hậu kỳ điều chỉnh độ sáng, tương phản, cân bằng màu và độ bão hoà của từng cảnh quay. Việc này gồm hai tầng. Tầng sửa (color correction) đưa mọi cảnh về trạng thái trung tính và khớp nhau, để một cảnh thoại quay suốt sáu tiếng dưới nắng đổi liên tục vẫn trông như diễn ra trong năm phút. Tầng tạo (look) đẩy hình ảnh lệch khỏi trung tính một cách có chủ ý: ngả vàng bụi, lạnh xanh thép, hay rực như tranh.\n\nKhác với [[color-temperature|nhiệt độ màu]] hay kính lọc được quyết định ngay lúc bấm máy, chỉnh màu diễn ra sau khi phim đã dựng xong, trong phòng tối có màn hình tham chiếu, dưới tay colorist và mắt của quay phim. Nó không cứu được ánh sáng tồi, nhưng có thể đổi hẳn mùa, giờ trong ngày và tâm trạng của một cảnh.',
  purpose: [
    'Giữ tính liên tục: các cảnh quay cách nhau nhiều giờ, nhiều ngày, bằng nhiều máy và ống kính khác nhau được cân lại để khán giả không nhận ra chỗ nối.',
    'Tạo bản sắc thị giác: một bảng màu nhất quán khiến chỉ cần một khung hình là nhận ra bộ phim, như sắc vàng úa của O Brother, Where Art Thou? hay cam và xanh ngọc của Mad Max: Fury Road.',
    'Dẫn mắt người xem: làm tối và giảm bão hoà vùng phụ, giữ sáng và ấm ở gương mặt, mắt khán giả tự tìm tới nơi câu chuyện diễn ra.',
    'Phân biệt không gian và thời gian: mỗi tuyến truyện, mỗi dòng thời gian hay mỗi thế giới mang một tông riêng, khán giả định vị được ngay sau cú cắt.',
    'Điều khiển cảm xúc: ấm lên hay lạnh đi, trong hay đục, tương phản gắt hay mềm đều đổi cách ta cảm một cảnh trước khi kịp hiểu nó.',
  ],
  whenToUse: [
    'Mọi bộ phim đều cần tầng sửa màu; câu hỏi chỉ là tầng look đi xa tới đâu.',
    'Phim có nhiều tuyến truyện, hồi tưởng hoặc thế giới song song cần phân biệt bằng mắt thay vì bằng chữ.',
    'Bối cảnh thật không đúng mùa, đúng giờ hay đúng thời tiết mà kịch bản đòi: cỏ quá xanh, trời quá gắt, đêm phải quay ban ngày.',
    'Phim quay bằng nhiều loại máy (máy chính, drone, action cam, tư liệu) cần đưa về cùng một chất hình.',
    'Không nên trông vào chỉnh màu để sửa ánh sáng phẳng, phơi sáng cháy hoặc phục trang sai màu: những thứ đó phải đúng từ trường quay.',
  ],
  howTo: [
    'Chốt look trước khi quay: gom ảnh tham khảo, quay thử da diễn viên, phục trang và màu tường dưới ánh sáng dự kiến, rồi cùng colorist dựng một show LUT để cả đoàn xem monitor theo đúng hướng đó.',
    'Phối hợp từ gốc: thiết kế mỹ thuật và phục trang quyết định màu nào có mặt trong khung, ánh sáng quyết định màu nào được tách khỏi nhau. Chỉnh màu chỉ khuếch đại hoặc tiết chế những gì đã có, không thêm được màu chưa từng nằm trong cảnh.',
    'Quay log hoặc RAW 10 bit trở lên, phơi sáng theo waveform, quay bảng màu và thẻ xám ở đầu mỗi setup. Trên trường quay, DIT ghi lại chỉnh sửa tạm bằng CDL để phòng màu có điểm xuất phát.',
    'Thiết lập quản lý màu khi nhận phim đã khoá dựng: chọn không gian làm việc (ACES hoặc DaVinci Wide Gamut trong DaVinci Resolve) và đầu ra đúng nơi chiếu, Rec.709 gamma 2.4 cho TV và web, DCI-P3 cho rạp.',
    'Primary: cân từng cảnh bằng lift, gamma, gain hoặc offset. Nhìn waveform để đặt điểm đen và điểm trắng, nhìn RGB parade để khử ám màu, nhìn vectorscope để da người nằm trên skin tone line.',
    'Khớp cảnh: đặt các shot trong cùng một cảnh cạnh nhau, chọn một shot làm chuẩn (thường là cỡ cảnh rộng nhất) rồi kéo các shot còn lại về theo.',
    'Secondary: dùng qualifier (khoá theo sắc độ, độ bão hoà, độ sáng) và power window có tracking để xử lý riêng da, bầu trời, một bộ phục trang; làm tối mép khung để dồn mắt vào nhân vật.',
    'Phủ look toàn phim ở tầng cuối (curve, tách tông sáng tối, LUT giả lập phim in, hạt), xem lại liền mạch cả phim trên màn hình tham chiếu đã cân chỉnh rồi xuất từng bản: rạp, HDR, SDR.',
  ],
  pitfalls: [
    'Phủ look trước khi cân: úp LUT lên cảnh chưa cân bằng khiến mỗi shot lệch một kiểu. Luôn sửa trước, tạo sau.',
    'Da người hỏng: đẩy tông toàn khung làm da ngả xanh, tím hoặc cam cháy. Tách da bằng qualifier và kiểm tra trên vectorscope.',
    'Chỉnh trên màn hình không cân chỉnh hoặc trong phòng sáng: bản xuất sẽ trông khác hẳn ở nơi khác. Tối thiểu cần màn hình đã calibrate và ánh sáng phòng ổn định.',
    'Kéo quá tay trên chất liệu 8 bit nén mạnh: trời vỡ thành dải (banding), vùng tối nổi nhiễu. Chất liệu yếu thì look phải nhẹ.',
    'Chạy theo mốt: một look sao chép từ phim khác mà không xuất phát từ câu chuyện sẽ khiến phim cũ đi rất nhanh.',
  ],
  specs: [
    { label: 'Không gian màu đầu ra', value: 'Rec.709 (TV, web), DCI-P3 (rạp), Rec.2020 (HDR)' },
    { label: 'Độ sáng tham chiếu', value: '100 nit cho SDR; 48 nit cho màn chiếu rạp chuẩn DCI' },
    { label: 'Chất liệu nên quay', value: 'Log hoặc RAW, 10–16 bit' },
    { label: 'LUT', value: '3D LUT 33 hoặc 65 điểm mỗi trục, định dạng .cube' },
    { label: 'Máy đo', value: 'Waveform, RGB parade, vectorscope, histogram' },
    { label: 'Phần mềm', value: 'DaVinci Resolve, Baselight' },
  ],
  variants: [
    {
      name: 'Color timing quang hoá',
      text: 'Cách làm của thời phim nhựa. Color timer chỉnh cường độ ba đèn in đỏ, lục, lam cho từng cảnh khi in bản dương, theo thang khoảng 50 nấc mỗi kênh. Chỉ đổi được độ sáng và cân bằng màu của toàn khung, không khoanh vùng được.',
    },
    {
      name: 'Telecine',
      text: 'Chỉnh màu điện tử khi chuyển phim nhựa sang băng video, phổ biến với quảng cáo, MV và truyền hình từ thập niên 1980. Đây là nơi các công cụ secondary và power window ra đời.',
    },
    {
      name: 'Digital intermediate (DI)',
      text: 'Quét toàn bộ âm bản thành file, chỉnh màu trên máy tính rồi ghi ngược ra phim hoặc xuất bản chiếu số. Từ giữa thập niên 2000 là quy trình mặc định, kể cả với phim quay bằng máy số.',
    },
    {
      name: 'Chỉnh màu HDR',
      text: 'Bản chủ cho màn hình có dải sáng rộng như Dolby Vision hay HDR10, vùng sáng có thể lên tới 1.000 nit hoặc hơn. Thường làm bản HDR trước rồi suy ra bản SDR.',
    },
  ],
  examples: [
    {
      film: 'Nosferatu',
      year: 1922,
      director: 'F. W. Murnau',
      craft: 'Quay phim: Fritz Arno Wagner',
      scene:
        'Các cảnh đêm khi Bá tước Orlok rời lâu đài và đi trên phố được quay giữa ban ngày, sau đó bản phim được nhuộm xanh lam. Cảnh nội thắp nến nhuộm hổ phách.',
      why: 'Màu nhuộm là thông tin kể chuyện chứ không phải trang trí: xem bản đen trắng không nhuộm, con ma cà rồng sợ ánh sáng lại đi dạo giữa trưa. Đây là dạng chỉnh màu sớm nhất của điện ảnh.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Mở đầu phim, Don Corleone tiếp khách trong văn phòng tối, đèn rọi từ trên xuống, hốc mắt chìm trong bóng. Ngoài vườn, đám cưới con gái ông diễn ra dưới nắng gắt gần cháy sáng.',
      why: 'Willis phơi thiếu âm bản rồi cho in ngả vàng hổ phách ở phòng lab, tạo cảm giác ảnh cũ của một thời đã qua. Chỉ bằng color timing quang hoá, bộ phim có một tông màu mà cả thập niên sau bắt chước.',
    },
    {
      film: 'O Brother, Where Art Thou?',
      year: 2000,
      director: 'Joel Coen & Ethan Coen',
      craft: 'Quay phim: Roger Deakins; chỉnh màu kỹ thuật số tại Cinesite',
      scene:
        'Ba tù nhân vượt ngục băng qua đồng quê Mississippi. Phim quay giữa mùa hè, cây cỏ xanh mướt, nhưng trên màn ảnh mọi tán lá và cánh đồng đều ngả vàng úa như bưu thiếp cũ tô màu tay.',
      why: 'Các phương pháp quang hoá không đổi được riêng màu lục mà giữ nguyên da người. Deakins cho quét toàn bộ phim ở 2K và dành 11 tuần kéo sắc lục về vàng cháy, mở ra kỷ nguyên DI.',
    },
    {
      film: 'The Lord of the Rings: The Fellowship of the Ring',
      year: 2001,
      director: 'Peter Jackson',
      craft: 'Quay phim: Andrew Lesnie; chỉnh màu: Peter Doyle',
      scene:
        'Hobbiton hiện ra với cỏ xanh vàng óng và nắng ấm. Khi đoàn hộ nhẫn vào hầm mỏ Moria, hình ảnh lạnh đi, bạc màu, da các nhân vật tái lại.',
      why: 'Mỗi vùng đất của Trung Địa có một bản chỉnh màu riêng, giúp khán giả định vị trong một hành trình rất dài. Đây là một trong những phim lớn đầu tiên đưa phần lớn thời lượng qua digital intermediate.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Quay phim: John Seale; chỉnh màu: Eric Whipp',
      scene:
        'Đoàn xe lao qua sa mạc Namibia: cát cam rực dưới trời xanh ngọc. Các cảnh đêm được quay giữa ban ngày, phơi dư sáng rồi kéo về xanh lam ở phòng màu.',
      why: 'Thay vì xám xịt như thông lệ của phim hậu tận thế, Miller chọn bão hoà cực độ để từng khung hình rõ ràng dù nhịp dựng rất nhanh. Look này không thể đạt được nếu thiếu DI.',
    },
  ],
  history:
    'Màu đến với điện ảnh trước cả phim màu. Từ thập niên 1890, các xưởng thuê thợ tô tay từng khung hình; sau đó là nhuộm (tinting, ngâm cả bản phim vào thuốc màu) và toning (thay bạc bằng hợp chất có màu ở vùng tối). Hội Kỹ sư Điện ảnh Mỹ ước tính đến năm 1920 có 80–90% phim được nhuộm, với quy ước quen thuộc: xanh lam cho đêm, hổ phách cho nội cảnh, đỏ cho lửa.\n\nKhi phim màu âm bản thành chuẩn, việc cân màu chuyển vào phòng lab. Color timer chỉnh ba đèn in đỏ, lục, lam cho từng cảnh lúc in bản dương; muốn đi xa hơn phải can thiệp hoá học như [[bleach-bypass]] hay flashing. Song song, truyền hình phát triển telecine: hệ thống da Vinci (1984) cho phép khoanh vùng và chỉnh riêng từng dải màu, trước hết cho quảng cáo và MV.\n\nBước ngoặt là digital intermediate. Pleasantville (1998) quét phần lớn phim để xử lý màu. O Brother, Where Art Thou? (2000) của anh em Coen, do [[roger-deakins|Roger Deakins]] quay, là phim Hollywood đầu tiên được chỉnh màu kỹ thuật số toàn bộ. Chỉ vài năm sau DI thành mặc định. Khi máy quay số ghi log và RAW, rồi DaVinci Resolve có bản miễn phí từ đầu thập niên 2010, chỉnh màu rời phòng lab triệu đô để lên máy tính cá nhân.',
  milestones: [
    { year: '1895', text: 'Annabelle Serpentine Dance của hãng Edison được tô màu tay từng khung, một trong những phim tô màu sớm nhất.' },
    { year: '1920', text: 'Theo ước tính của Hội Kỹ sư Điện ảnh Mỹ, 80–90% phim phát hành được nhuộm màu ít nhất một phần.' },
    { year: '1984', text: 'Da Vinci Systems ra mắt hệ thống chỉnh màu cho telecine, nền móng của các công cụ secondary ngày nay.' },
    { year: '1998', text: 'Pleasantville quét khoảng 163.000 khung hình 35mm để khử màu chọn lọc, chứng minh xử lý màu số ở quy mô phim truyện là khả thi.' },
    { year: '2000', text: 'O Brother, Where Art Thou? trở thành phim Hollywood đầu tiên được chỉnh màu kỹ thuật số toàn bộ.' },
    { year: '2011', text: 'Blackmagic Design phát hành bản DaVinci Resolve miễn phí, đưa công cụ chỉnh màu chuyên nghiệp tới người làm phim độc lập.' },
  ],
  artistry:
    'Giới quay phim thường nói chỉnh màu là lần chiếu sáng thứ hai. Ở mức tốt nhất, nó kín đáo: khán giả không nghĩ tới màu mà chỉ thấy cảnh phim lạnh hơn, ngột hơn, hoặc gương mặt nhân vật bỗng là thứ duy nhất còn ấm trong khung. Những look được nhớ lâu đều mọc ra từ câu chuyện và được chuẩn bị từ khâu mỹ thuật, phục trang, ánh sáng, chứ không phải được úp lên ở phút chót.\n\nCũng vì công cụ quá mạnh và quá rẻ, chỉnh màu dễ thành nơi đồng phục hoá hình ảnh. Giai đoạn sau 2005, hàng loạt phim thương mại cùng mang một tông [[teal-and-orange]]; phim chiếu mạng thì bị chê tối và đục như nhau. Một tranh luận khác là quyền tác giả: quay phim, đạo diễn hay colorist quyết định hình ảnh cuối cùng, nhất là khi các bản phát hành lại bị chỉnh khác bản chiếu rạp gốc. Thước đo vẫn không đổi: bỏ look đi mà cảnh phim sụp thì look đang gánh thay phần việc của ánh sáng và thiết kế.',
  ratings: { difficulty: 4, impact: 4, ubiquity: 5, cost: 3 },
  moods: ['elegance', 'nostalgia', 'dreamlike', 'realism', 'melancholy'],
  related: [
    { id: 'color-temperature', note: 'Quyết định ấm lạnh ngay lúc quay; chỉnh màu tinh chỉnh tiếp nhưng không đảo ngược hoàn toàn được nguồn sáng trộn.' },
    { id: 'teal-and-orange', note: 'Look phổ biến nhất của thời DI, sản phẩm trực tiếp của công cụ tách tông sáng tối.' },
    { id: 'bleach-bypass', note: 'Cách tạo look bằng hoá chất của thời phim nhựa, nay thường được mô phỏng lại ở phòng màu.' },
    { id: 'technicolor', note: 'Hệ màu mà phần lớn quyết định về sắc độ nằm ở khâu in dye-transfer, tiền thân của tư duy kiểm soát màu sau khi quay.' },
    { id: 'black-and-white', note: 'Phim đen trắng hiện nay hầu hết quay màu rồi chuyển ở phòng màu, nơi trộn kênh quyết định sắc xám.' },
    { id: 'selective-color', note: 'Kỹ thuật thuần secondary: khoá một sắc độ, khử màu phần còn lại.' },
    { id: 'day-for-night', note: 'Quay ngày giả đêm phụ thuộc gần như hoàn toàn vào chỉnh màu để hạ sáng và kéo về xanh lam.' },
  ],
  references: [
    {
      title: 'Color Correction Handbook: Professional Techniques for Video and Cinema',
      author: 'Alexis Van Hurkman',
      year: 2013,
      kind: 'book',
      note: 'Giáo trình chuẩn về primary, secondary, đọc scope và khớp cảnh.',
    },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    {
      title: 'Side by Side',
      author: 'Christopher Kenneally',
      year: 2012,
      kind: 'film',
      note: 'Phim tài liệu về chuyển đổi từ phim nhựa sang kỹ thuật số, có phần riêng về DI và vai trò của colorist.',
    },
    { title: 'Color grading', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Color_grading' },
    { title: 'Film tinting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Film_tinting', note: 'Nhuộm và toning thời phim câm.' },
  ],
} satisfies Technique;
