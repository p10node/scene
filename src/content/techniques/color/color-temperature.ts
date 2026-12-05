import type { Technique } from '../../types';

export default {
  id: 'color-temperature',
  category: 'color',
  name: 'Color Temperature',
  nameVi: 'Nhiệt độ màu',
  aliases: ['Kelvin', 'White balance', 'Cân bằng trắng', 'Correlated color temperature (CCT)'],
  tagline: 'Thang Kelvin đo ánh sáng ngả cam hay ngả lam: ngọn nến 1.900K ấm rực, bóng râm dưới trời xanh 8.000K lạnh buốt.',
  definition:
    'Nhiệt độ màu là con số đo sắc của một nguồn sáng trắng, tính bằng Kelvin (K). Số càng thấp ánh sáng càng ngả cam đỏ, số càng cao càng ngả lam: nến khoảng 1.900K, đèn tungsten trường quay 3.200K, nắng trưa và đèn HMI khoảng 5.600K, trời âm u 6.500K trở lên. Nghịch lý cần nhớ là thứ ta gọi là màu ấm lại có nhiệt độ màu thấp.\n\nMắt người tự thích nghi nên tờ giấy trắng trông vẫn trắng dưới mọi nguồn sáng. Phim nhựa và cảm biến thì không: phải khai báo cho chúng nguồn nào là trắng, tức cân bằng trắng. Nguồn nào lệch khỏi điểm đó sẽ hiện màu trên hình. Vì vậy nhiệt độ màu vừa là thông số phải khớp, vừa là công cụ biểu đạt. Chênh lệch ấm lạnh giữa đèn bàn và ánh trăng qua cửa sổ khác với [[colored-lighting|ánh sáng màu]] ở chỗ mắt vẫn chấp nhận nó là ánh sáng tự nhiên.',
  purpose: [
    'Báo giờ và nơi chốn: ánh cam thấp là bình minh, hoàng hôn, lửa, đèn dầu; ánh lam là chạng vạng, trăng, màn hình, trời âm u. Khán giả đọc được thời điểm mà không cần đồng hồ trong khung.',
    'Tách ấm lạnh để tạo chiều sâu: nhân vật ấm trên nền lạnh nổi khỏi hậu cảnh dù độ sáng hai lớp gần bằng nhau.',
    'Đặt nhiệt độ cảm xúc: ấm gợi an toàn, thân mật, hoài niệm; lạnh gợi xa cách, vô trùng, đe doạ. Cùng một căn phòng đổi 2.000K là đổi tâm trạng.',
    'Phân biệt hai thế giới: trong nhà và ngoài trời, quá khứ và hiện tại, hai tuyến truyện có thể tách nhau chỉ bằng độ Kelvin.',
    'Giữ da người đúng: cân bằng trắng sai làm da tái xanh hoặc vàng bệnh, khán giả mất lòng tin vào hình ảnh trước khi biết vì sao.',
  ],
  whenToUse: [
    'Cảnh đêm nội: giữ đèn bàn, nến, bếp lửa ấm và để ánh trăng hoặc đèn đường ngoài cửa sổ lạnh hơn, khung hình có ngay hai lớp không gian.',
    'Cảnh chuyển thời điểm trong ngày: sáng sớm lam nhạt, trưa trung tính, chiều muộn vàng cam, không cần chữ chú thích.',
    'Phim có hai tuyến địa lý hoặc thời gian cần nhận ra ngay sau cú cắt.',
    'Cảnh thực tế trong văn phòng, siêu thị, bệnh viện: giữ nguyên sắc lục nhạt của đèn huỳnh quang nếu muốn cảm giác lạnh lẽo, thiếu sức sống.',
    'Không nên trộn nguồn khi cần da người chuẩn xác và đồng nhất, như quảng cáo mỹ phẩm hay phỏng vấn: đưa mọi đèn về cùng một nhiệt độ.',
  ],
  howTo: [
    'Liệt kê mọi nguồn sáng trong bối cảnh và nhiệt độ của chúng: nến 1.900K, bóng sợi đốt gia dụng khoảng 2.700K, tungsten 3.200K, HMI và nắng 5.600K, trời âm u 6.500–7.500K, bóng râm dưới trời xanh 8.000K trở lên. Có máy đo màu thì đo, không thì chụp thẻ xám để so.',
    'Đặt cân bằng trắng bằng số Kelvin cố định, không để auto vì máy sẽ tự đổi giữa các shot. Nội cảnh đèn tungsten đặt 3.200K, ngoại ngày 5.600K. Muốn hình ấm hơn thực tế thì đặt số cao hơn nguồn, muốn lạnh hơn thì đặt thấp hơn.',
    'Đồng bộ nguồn bằng gel khi cần sạch: CTO (cam) dán cửa sổ hoặc gắn lên HMI để hạ ánh ngày về tungsten, CTB (lam) gắn lên đèn tungsten để nâng lên ánh ngày. Gel có các mức 1/8, 1/4, 1/2 và full; full CTB ăn khoảng 1,5 stop sáng.',
    'Trộn nguồn có chủ ý: để đèn bàn 3.200K làm key trong phòng, ánh ngoài cửa sổ 5.600K, đặt máy khoảng 4.300K. Cả hai màu cùng hiện, bên ấm bên lạnh, không bên nào quá gắt.',
    'Kiểm tra trục lục–tím: đèn huỳnh quang và LED rẻ thường ám lục. Dùng gel minus green, chỉnh tint trên máy, hoặc chọn đèn có CRI/TLCI từ 95 trở lên.',
    'Phối với mỹ thuật và phục trang: tường trắng và áo trắng nhận trọn màu của nguồn sáng, tường màu đậm thì nuốt bớt. Chọn bóng đèn practical đúng nhiệt độ thay vì để sẵn bóng của chủ nhà.',
    'Quay log hoặc RAW và quay thẻ xám đầu mỗi setup. Ở phòng màu, cân thẻ xám về trung tính trên RGB parade trước, rồi mới đẩy lệch ấm lạnh bằng temperature, tint hoặc offset.',
    'Ít tiền: mua bóng LED đổi được nhiệt độ 2.700–6.500K gắn vào đèn có sẵn, tắt hết đèn trần lẫn màu, quay sát giờ chạng vạng để có nền lam tự nhiên qua cửa sổ.',
  ],
  pitfalls: [
    'Để cân bằng trắng tự động: màu trôi giữa các shot và ngay trong một cú lia, hậu kỳ rất khó khớp lại.',
    'Trộn nguồn vô ý: một bóng huỳnh quang trần quên tắt phủ ám lục lên nửa mặt diễn viên. Tắt, che, hoặc bọc gel mọi nguồn không kiểm soát.',
    'Cân trắng triệt để mọi cảnh: đưa nến và hoàng hôn về trắng trung tính là xoá mất chính không khí cần giữ.',
    'Lạm dụng quy ước đêm bằng xanh lam đậm: ánh trăng thật gần trung tính và rất yếu. Xanh quá tay trông như sân khấu.',
    'Quên rằng gel ăn sáng: bọc full CTB lên đèn tungsten nhỏ rồi mới phát hiện không đủ sáng. Tính trước lượng sáng mất.',
  ],
  specs: [
    { label: 'Nến, đèn dầu', value: 'Khoảng 1.800–2.000K' },
    { label: 'Tungsten trường quay', value: '3.200K' },
    { label: 'Ánh ngày, HMI', value: 'Khoảng 5.600K' },
    { label: 'Trời âm u, bóng râm', value: '6.500K đến trên 8.000K' },
    { label: 'Gel chuyển đổi', value: 'CTO (hạ về ấm), CTB (nâng lên lạnh): 1/8, 1/4, 1/2, full' },
    { label: 'Đơn vị dịch chuyển', value: 'Mired = 1.000.000 / K; 3.200K ≈ 313, 5.600K ≈ 179' },
  ],
  variants: [
    {
      name: 'Cân bằng trung tính',
      text: 'Mọi nguồn được đưa về cùng nhiệt độ và máy đặt đúng số đó. Trắng ra trắng, da chuẩn. Là điểm xuất phát của quảng cáo, phỏng vấn, phim cần màu sắc chính xác.',
    },
    {
      name: 'Ấm và lạnh trong cùng khung',
      text: 'Hai nguồn khác nhiệt độ cùng có mặt, máy đặt ở khoảng giữa. Cách phổ biến nhất để cảnh đêm có chiều sâu: đèn trong nhà ấm, ánh ngoài cửa lạnh.',
    },
    {
      name: 'Lệch tông toàn cảnh',
      text: 'Cố ý đặt cân bằng trắng sai so với nguồn để cả khung ngả ấm hoặc ngả lạnh, ví dụ quay phim cân tungsten dưới ánh ngày mà không gắn kính lọc để lấy màu lam.',
    },
    {
      name: 'Nguồn trộn không sửa',
      text: 'Giữ nguyên hỗn hợp huỳnh quang, natri, neon, sợi đốt của bối cảnh thật. Từng bị coi là lỗi, nay là bản sắc của nhiều phim đô thị về đêm.',
    },
  ],
  examples: [
    {
      film: 'All That Heaven Allows',
      year: 1955,
      director: 'Douglas Sirk',
      craft: 'Quay phim: Russell Metty',
      scene:
        'Trong ngôi nhà cối xay của Ron, khung cửa kính lớn mở ra khu rừng phủ tuyết xanh lam lúc chạng vạng, còn bên trong lò sưởi và đèn hắt ánh cam lên mặt Cary.',
      why: 'Sirk và Metty đặt ấm và lạnh vào cùng một khung để kể về lựa chọn của nhân vật: hơi ấm của một cuộc đời mới đối lại cái lạnh của dư luận thị trấn. Màu ánh sáng làm việc của lời thoại.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Các ván bài và bữa tối ban đêm chỉ được chiếu sáng bằng nến thật, quay qua ống kính Zeiss 50mm f/0.7. Gương mặt, phấn trắng và lụa ngả vàng cam trên nền tối nâu.',
      why: 'Giữ nguyên nhiệt độ màu rất thấp của nến thay vì cân về trắng khiến thế kỷ 18 trông như chính tranh sơn dầu của nó, và tách hẳn khỏi các cảnh ngày lạnh, xám dịu qua cửa sổ.',
    },
    {
      film: 'Chungking Express',
      year: 1994,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle, Andrew Lau',
      scene:
        'Quầy đồ ăn đêm, hành lang toà Chungking Mansions và cửa hàng tiện lợi được quay bằng ánh sáng có sẵn: huỳnh quang ám lục, neon và đèn sợi đốt lẫn vào nhau, không nguồn nào được lọc về chuẩn.',
      why: 'Thứ mà sách giáo khoa gọi là lỗi cân màu trở thành chất liệu: Hồng Kông hiện ra đúng như cảm giác về nó lúc hai giờ sáng, chật, nóng và cô đơn giữa đám đông.',
    },
    {
      film: 'Eyes Wide Shut',
      year: 1999,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Larry Smith',
      scene:
        'Căn hộ nhà Harford và bữa tiệc của Ziegler sáng bằng đèn bàn và dây đèn Giáng sinh màu vàng ấm, phim được tráng đẩy để ánh đèn rực lên. Qua nhiều khung cửa sổ là một màu xanh lam đậm.',
      why: 'Chênh lệch ấm lạnh cực đoan khiến New York trong phim giống giấc mơ hơn là thành phố thật: trong nhà là vùng an toàn giả tạo, ngoài cửa là thứ gì đó lạnh và chưa biết.',
    },
    {
      film: 'Traffic',
      year: 2000,
      director: 'Steven Soderbergh',
      craft: 'Quay phim: Steven Soderbergh (ký tên Peter Andrews)',
      scene:
        'Tuyến truyện của thẩm phán Wakefield được quay bằng phim cân cho đèn tungsten nhưng không gắn kính lọc chuyển đổi, nên mọi cảnh ngả xanh lam lạnh. Tuyến Mexico quay qua kính lọc tobacco, ngả vàng nâu.',
      why: 'Đây là ứng dụng trực tiếp nhất của sai lệch cân bằng trắng: dùng phim 3.200K dưới ánh ngày để lấy màu lam, biến một lỗi kỹ thuật thành hệ thống định vị cho khán giả giữa ba tuyến truyện.',
    },
    {
      film: 'Collateral',
      year: 2004,
      director: 'Michael Mann',
      craft: 'Quay phim: Dion Beebe, Paul Cameron',
      scene:
        'Chiếc taxi chạy xuyên đêm Los Angeles. Máy quay kỹ thuật số ghi lại bầu trời ám cam của đèn natri hắt lên mây, đèn huỳnh quang lục trong xe và các toà nhà kính xanh lạnh.',
      why: 'Phim nhựa thời đó khó thấy thành phố về đêm như mắt thấy. Mann giữ nguyên hỗn hợp nguồn sáng thật của đô thị, và chính sự pha tạp đó thành bản sắc hình ảnh của phim.',
    },
  ],
  history:
    'Thang đo mang tên William Thomson, tức Lord Kelvin, người đề xuất thang nhiệt độ tuyệt đối năm 1848. Vật lý cuối thế kỷ 19 cho thấy một vật đen nung nóng phát sáng đổi màu theo nhiệt độ, từ đỏ qua trắng tới lam; nhiệt độ màu của một nguồn sáng là nhiệt độ mà vật đen lý tưởng phải đạt để cho ra cùng sắc đó.\n\nThời phim đen trắng, người quay chỉ cần biết phim nhạy với vùng phổ nào. Phim màu buộc họ tính tới Kelvin. Máy Technicolor ba dải cần lượng sáng khổng lồ từ đèn hồ quang carbon, loại đèn có sắc gần ánh ngày. Sau khi Eastmancolor ra đời năm 1950, phim âm bản dần được sản xuất theo hai chuẩn cân màu, ánh ngày và tungsten 3.200K, kèm kính lọc chuyển đổi (85 để quay phim tungsten ngoài trời, 80A cho chiều ngược lại) và gel CTO, CTB cho đèn. Cuối thập niên 1960, Osram phát triển đèn HMI theo đặt hàng của truyền hình Đức: nguồn sáng 5.600K hiệu suất gấp khoảng bốn lần đèn sợi đốt.\n\nSuốt thời studio, trộn nguồn bị xem là lỗi. Từ thập niên 1970, những nhà quay phim làm việc nhiều ở bối cảnh thật bắt đầu giữ lại chênh lệch ấm lạnh như một lựa chọn. Máy quay số biến cân bằng trắng thành một con số chỉnh được sau khi quay nếu ghi RAW, còn đèn LED hai màu và RGB cho phép vặn Kelvin trên từng cây đèn.',
  milestones: [
    { year: '1848', text: 'Lord Kelvin đề xuất thang nhiệt độ tuyệt đối, về sau được dùng để mô tả màu của nguồn sáng.' },
    { year: '1950', text: 'Eastman Color Negative ra mắt; trong vài năm phim âm bản màu có cả loại cân cho ánh ngày lẫn loại cân cho tungsten.' },
    { year: 'Cuối thập niên 1960', text: 'Osram phát triển đèn HMI, nguồn sáng cân ánh ngày hiệu suất cao, thay dần đèn hồ quang carbon.' },
    { year: '1975', text: 'Barry Lyndon quay các cảnh đêm hoàn toàn bằng ánh nến, giữ nguyên sắc cam vàng của nguồn sáng.' },
    { year: '2004', text: 'Collateral dùng máy quay kỹ thuật số để ghi ánh sáng trộn của Los Angeles về đêm.' },
    { year: '2007', text: 'Máy RED One ghi RAW, biến cân bằng trắng thành siêu dữ liệu chỉnh lại được ở hậu kỳ.' },
    { year: '2015', text: 'ARRI SkyPanel và thế hệ đèn LED đổi màu cho phép chỉnh nhiệt độ từ 2.800K tới 10.000K trên cùng một cây đèn.' },
  ],
  artistry:
    'Trục ấm lạnh là tương phản màu cơ bản nhất của điện ảnh vì nó có sẵn trong đời sống: lửa và bóng đêm, nắng và bóng râm. [[vittorio-storaro|Vittorio Storaro]] xây cả một hệ tư tưởng về xung đột giữa ánh sáng tự nhiên và ánh sáng nhân tạo; [[stanley-kubrick|Stanley Kubrick]] ở Barry Lyndon và Eyes Wide Shut cho thấy chỉ cần trung thành với nhiệt độ thật của nguồn sáng trong cảnh là đã có phong cách. Cách dùng tinh tế nhất thường gắn với [[practical-lighting|đèn practical]] và [[magic-hour|giờ vàng]], khi chênh lệch Kelvin xảy ra tự nhiên và người quay chỉ việc không phá nó.\n\nGiới hạn nằm ở quy ước. Đêm phủ xanh lam, hồi tưởng phủ vàng mật, sa mạc phủ cam đã thành tín hiệu khán giả đọc được quá nhanh và không còn cảm thấy gì. Thế hệ quay phim dùng nguồn trộn như [[christopher-doyle|Christopher Doyle]] hay các phim đêm của Michael Mann đi hướng ngược lại: để thành phố hiện đúng với mớ ánh sáng lộn xộn của nó. Bài học chung là cân bằng trắng đúng chưa chắc là cân bằng trắng hay.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['intimacy', 'isolation', 'nostalgia', 'realism', 'unease'],
  related: [
    { id: 'color-grading', note: 'Tinh chỉnh ấm lạnh ở hậu kỳ; quay RAW thì cân bằng trắng đổi lại được, nhưng nguồn trộn trong cùng khung thì không tách ra được nữa.' },
    { id: 'magic-hour', note: 'Thời điểm nhiệt độ màu tự nhiên đổi nhanh nhất, từ cam vàng lúc mặt trời thấp sang lam lúc chạng vạng.' },
    { id: 'practical-lighting', note: 'Đèn có mặt trong khung thường ấm hơn nguồn chính, là cớ tự nhiên nhất cho tương phản ấm lạnh.' },
    { id: 'colored-lighting', note: 'Đi xa hơn trục Kelvin: dùng gel hoặc LED màu bão hoà mà mắt không còn coi là ánh sáng trắng.' },
    { id: 'day-for-night', note: 'Dựa vào việc kéo cân bằng trắng về lam và hạ sáng để cảnh ngày đọc thành đêm.' },
    { id: 'teal-and-orange', note: 'Look chỉnh màu phóng đại chính cặp ấm lạnh của nhiệt độ màu.' },
    { id: 'natural-light', note: 'Quay ánh sáng tự nhiên nghĩa là chấp nhận và tận dụng nhiệt độ màu thay đổi suốt ngày.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Chương về màu và kiểm soát nhiệt độ màu trên trường quay.' },
    { title: 'Set Lighting Technician\'s Handbook', author: 'Harry C. Box', kind: 'book', note: 'Bảng gel, kính lọc chuyển đổi và các loại nguồn sáng.' },
    { title: 'Visions of Light', author: 'Arnold Glassman, Todd McCarthy, Stuart Samuels', year: 1992, kind: 'film' },
    { title: 'Color temperature', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Color_temperature' },
  ],
} satisfies Technique;
