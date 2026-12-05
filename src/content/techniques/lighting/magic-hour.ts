import type { Technique } from '../../types';

export default {
  id: 'magic-hour',
  category: 'lighting',
  name: 'Magic Hour',
  nameVi: 'Giờ vàng',
  aliases: ['Golden hour', 'Blue hour', 'Giờ xanh', 'Giờ ma thuật', 'Heure bleue'],
  tagline: 'Vài chục phút quanh lúc mặt trời mọc và lặn, khi ánh sáng thấp, mềm, ngả vàng rồi chuyển xanh.',
  definition:
    'Magic hour là khoảng thời gian ngắn quanh bình minh và hoàng hôn, khi mặt trời nằm sát hoặc vừa khuất dưới đường chân trời. Người làm phim thường tách nó thành hai pha. Giờ vàng (golden hour) là lúc mặt trời còn thấp trên chân trời: ánh sáng đi qua lớp khí quyển dày nên yếu, ấm, bóng đổ dài và mềm. Giờ xanh (blue hour) là lúc mặt trời đã lặn nhưng bầu trời còn sáng: không còn tia nắng trực tiếp, cả vòm trời thành một nguồn sáng khổng lồ, dịu, gần như không bóng, ngả xanh lam.\n\nTheo nghĩa chặt mà [[nestor-almendros|Néstor Almendros]] dùng, magic hour chỉ pha thứ hai, và ông lưu ý chữ "giờ" là nói quá: thực tế chỉ được khoảng 20–25 phút. Kỹ thuật này là một nhánh của [[natural-light|ánh sáng tự nhiên]], khác ở chỗ cả lịch quay phải xoay quanh một khung giờ rất hẹp.',
  purpose: [
    'Làm đẹp mọi thứ: ánh sáng thấp và mềm xoá khuyết điểm trên da, viền sáng quanh tóc, nhuộm phong cảnh một màu thống nhất. Đây là thứ ánh sáng nịnh mắt nhất mà không tốn một ngọn đèn.',
    'Gợi hoài niệm và sự chóng tàn: khán giả biết thứ ánh sáng này chỉ kéo dài vài phút, nên cảnh phim tự mang nỗi tiếc nuối về một điều sắp mất.',
    'Đánh dấu ngưỡng chuyển: ngày sang đêm là hình ảnh sẵn có cho mọi bước ngoặt, kết thúc một giai đoạn, một cuộc tình, một đời người.',
    'Cân bằng trời và đất: lúc chạng vạng, độ sáng bầu trời hạ xuống gần bằng đèn nhà, đèn xe, biển hiệu. Máy quay ghi được cả hai mà không vùng nào cháy hay mất.',
    'Tạo vẻ siêu thực: ánh sáng không bóng của giờ xanh khiến cảnh vật như lơ lửng, không rõ giờ giấc, hợp với mộng mị và ký ức.',
  ],
  whenToUse: [
    'Cảnh tình yêu, chia tay, đoàn tụ, những khoảnh khắc nhân vật dừng lại giữa hành trình.',
    'Toàn cảnh thiên nhiên hoặc thành phố cần vẻ đẹp tối đa: cảnh mở phim, cảnh thiết lập bối cảnh.',
    'Cảnh đêm ngoại cảnh rộng không thể chiếu sáng: quay lúc chạng vạng để vừa thấy trời vừa thấy đèn (dusk-for-night).',
    'Hồi tưởng, ký ức tuổi thơ, những đoạn phim cần cảm giác đã qua.',
    'Không nên dùng cho cảnh thoại dài nhiều góc máy nếu không có nhiều buổi chiều để quay; ánh sáng đổi từng phút sẽ phá liên tục.',
  ],
  howTo: [
    'Tra giờ và hướng: dùng ứng dụng quỹ đạo mặt trời để biết giờ lặn, hướng lặn và độ dài chạng vạng tại bối cảnh. Ở Việt Nam, giờ vàng dùng được khoảng 30–45 phút trước khi mặt trời lặn, giờ xanh chỉ chừng 20–25 phút sau đó.',
    'Tập cả buổi chiều: dựng máy, đặt ray, đánh dấu nét, tập blocking và thoại xong xuôi trước khi ánh sáng tới. Khi mặt trời chạm ngưỡng, cả đoàn chỉ còn việc bấm máy.',
    'Xếp thứ tự cú máy: quay cảnh rộng thấy bầu trời trước, cận cảnh sau. Cận cảnh có thể bồi bằng một nguồn mềm hoặc quay tiếp vào chiều hôm sau.',
    'Giờ vàng: đặt mặt trời sau lưng hoặc chếch sau diễn viên làm backlight, hắt sáng lên mặt bằng bounce trắng cách 1–2 m. Nắng thấp chiếu thẳng mặt thì đẹp nhưng diễn viên dễ nheo mắt.',
    'Giờ xanh: quay diễn viên hướng mặt về phía trời còn sáng, tức phía tây sau khi mặt trời lặn. Cả vòm trời khi đó là một hộp sáng mềm khổng lồ.',
    'Đuổi theo ánh sáng: sau khi mặt trời lặn, cứ 3–5 phút ánh sáng lại mất khoảng 1 stop. Bắt đầu ở T4, mở dần tới T1.4; tháo kính ND; nâng EI từ 800 lên 1600 rồi 3200. Cử một người đo sáng liên tục.',
    'Khoá cân bằng trắng ở 5600K. Để chế độ tự động, máy sẽ trung hoà hết sắc vàng và sắc xanh mà bạn đang chờ.',
    'Kéo dài và chữa cháy: cận cảnh quay không kịp có thể giả bằng một nguồn mềm lớn dán gel CTO 1/2 đến full làm nắng thấp. Bình minh là cơ hội thứ hai trong ngày, vắng người hơn và không khí trong hơn.',
  ],
  pitfalls: [
    'Đợi ánh sáng tới mới chuẩn bị: 20 phút trôi qua trong lúc còn chỉnh ray và sửa thoại. Mọi thứ phải sẵn sàng trước giờ vàng ít nhất 30 phút.',
    'Lệch sáng giữa các cú máy: cú đầu vàng rực, cú cuối xanh xám, dựng cạnh nhau như hai cảnh khác nhau. Quay theo thứ tự dựng hoặc chia cảnh ra nhiều buổi chiều cùng khung giờ.',
    'Cân bằng trắng tự động và phơi sáng tự động xoá sạch màu và không khí. Khoá cả hai bằng tay.',
    'Cố quay khi đã hết sáng: hình nhiễu, màu bệt, mất nét vì khẩu mở hết cỡ. Biết lúc nào phải dừng và hẹn hôm sau.',
    'Đẹp vô cớ: phim nào cũng có một cảnh hoàng hôn ngược nắng. Nếu khoảnh khắc trong truyện không liên quan gì tới sự chóng tàn hay bước chuyển, giờ vàng chỉ là giấy gói.',
  ],
  specs: [
    { label: 'Thời lượng', value: 'Giờ vàng 30–60 phút; giờ xanh 20–30 phút, ngắn hơn ở vùng gần xích đạo' },
    { label: 'Nhiệt độ màu', value: 'Giờ vàng khoảng 2500–3500K; giờ xanh 9000K trở lên' },
    { label: 'Tốc độ mất sáng', value: 'Khoảng 1 stop mỗi 3–5 phút sau khi mặt trời lặn' },
    { label: 'Ống kính', value: 'Prime khẩu lớn T1.3–T2' },
    { label: 'Cân bằng trắng', value: 'Khoá 5600K, không để tự động' },
  ],
  variants: [
    {
      name: 'Giờ vàng',
      text: 'Mặt trời còn trên chân trời, thấp dưới khoảng 6°. Ánh sáng ấm, có hướng, bóng dài; hợp backlight và flare.',
    },
    {
      name: 'Giờ xanh',
      text: 'Mặt trời đã khuất, trời còn sáng. Ánh sáng mềm, lạnh, không bóng; đèn nhân tạo trong khung nổi lên màu cam trên nền trời xanh thẫm.',
    },
    {
      name: 'Bình minh',
      text: 'Cùng hai pha theo thứ tự ngược lại. Không khí trong và lạnh hơn, hay có sương, đường phố vắng; đổi lại đoàn phải có mặt từ đêm.',
    },
    {
      name: 'Dusk-for-night',
      text: 'Quay cảnh đêm vào lúc chạng vạng để giữ được chi tiết bầu trời và phong cảnh. Chỉ có khoảng 10–15 phút khi trời và đèn cân bằng.',
    },
    {
      name: 'Giờ vàng giả',
      text: 'Dùng nguồn mạnh đặt thấp và xa, dán gel CTO, thêm khói mỏng để giả nắng chiều. Cho phép quay cả ngày, mất đi phần ánh trời bao quanh.',
    },
  ],
  examples: [
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Quay phim: Freddie Young',
      scene:
        'Lawrence thổi tắt que diêm, phim cắt thẳng sang sa mạc lúc rạng đông. Trong một cú máy rộng giữ rất lâu, mép mặt trời đỏ nhô dần lên khỏi đường chân trời phẳng.',
      why: 'Ánh sáng đầu ngày biến sa mạc thành một không gian gần như trừu tượng chỉ gồm hai dải màu. Khán giả hiểu ngay sức hút của nơi này với Lawrence trước khi có bất kỳ lời thoại nào.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      craft: 'Quay phim: Néstor Almendros; quay bổ sung: Haskell Wexler',
      scene:
        'Những người làm thuê gặt lúa mì trên cánh đồng mênh mông khi mặt trời đã lặn. Bầu trời còn sáng, dáng người và máy gặt in lên đó, không ai có bóng đổ.',
      why: 'Phần lớn ngoại cảnh của phim được quay trong khoảng 20 phút sau hoàng hôn mỗi ngày. Ánh sáng không nguồn, không bóng ấy phủ lên câu chuyện vẻ của một thiên đường sắp mất, đúng như tựa phim.',
    },
    {
      film: 'Sicario',
      year: 2015,
      director: 'Denis Villeneuve',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'Đội đặc nhiệm đi bộ về phía cửa đường hầm biên giới lúc chạng vạng. Từng người là một hình bóng đen trên nền trời cam chuyển xanh thẫm, rồi lần lượt chìm xuống dưới đường chân trời.',
      why: 'Giờ xanh ở đây không lãng mạn mà là ngưỡng cửa: ánh sáng cuối ngày tắt cùng lúc các nhân vật bước xuống một thế giới không còn luật lệ.',
    },
    {
      film: 'La La Land',
      year: 2016,
      director: 'Damien Chazelle',
      craft: 'Quay phim: Linus Sandgren',
      scene:
        'Mia và Sebastian nhảy điệu "A Lovely Night" trên con đường đồi ở công viên Griffith, nhìn xuống thành phố Los Angeles đang lên đèn. Bầu trời sau lưng họ ngả hồng tím trong một cú máy dài.',
      why: 'Cả màn nhảy được quay thật trong khung giờ chạng vạng, mỗi buổi chiều chỉ đủ cho vài lần bấm máy. Bầu trời thật cho màn ca vũ vẻ kỳ ảo của nhạc kịch phim trường xưa mà vẫn đặt hai nhân vật trong một thành phố có thật.',
    },
    {
      film: 'Burning',
      year: 2018,
      director: 'Lee Chang-dong',
      craft: 'Quay phim: Hong Kyung-pyo',
      scene:
        'Trước sân nhà Jong-su ở vùng quê sát biên giới, Hae-mi cởi áo và nhảy một mình trước bầu trời hoàng hôn đang tắt, trên nền nhạc kèn của Miles Davis. Dáng cô sẫm dần thành hình bóng.',
      why: 'Ánh sáng tàn dần theo thời gian thật ngay trong cú máy, nên vẻ tự do của Hae-mi mang sẵn điềm biến mất. Sau buổi chiều đó, cô không còn xuất hiện trong phim.',
    },
    {
      film: 'Nomadland',
      year: 2020,
      director: 'Chloé Zhao',
      craft: 'Quay phim: Joshua James Richards',
      scene:
        'Fern đi bộ qua khu trại xe của những người du mục lúc chạng vạng, chào hỏi hàng xóm. Máy quay đi theo cô trong một cú dài dưới bầu trời sa mạc đang tắt nắng.',
      why: 'Zhao và Richards xếp phần lớn ngoại cảnh vào giờ vàng và giờ xanh với một đoàn phim rất nhỏ. Ánh sáng cuối ngày đặt vẻ đẹp của miền Tây nước Mỹ cạnh tuổi xế chiều của các nhân vật mà không cần lời bình.',
    },
  ],
  history:
    'Hoạ sĩ và nhiếp ảnh gia biết giá trị của ánh sáng cuối ngày từ lâu, nhưng điện ảnh trong nhiều thập niên không tận dụng được: phim nhựa kém nhạy cần rất nhiều ánh sáng, mà lúc chạng vạng thì ánh sáng yếu và tắt nhanh. Các hãng phim thường chỉ dùng khung giờ này cho vài cú toàn cảnh hoặc để giả cảnh đêm. Những cảnh bình minh thật trên sa mạc của Lawrence of Arabia (1962), quay trên phim 65mm, là ngoại lệ đắt giá.\n\nPhim âm bản màu nhạy hơn cuối thập niên 1960 và ống kính khẩu lớn mở đường cho bước tiếp theo. Néstor Almendros đã quen quay bằng ánh sáng có sẵn trong các phim của Éric Rohmer và François Truffaut; khi làm Days of Heaven (1978) cùng [[terrence-malick|Terrence Malick]], hai người quyết định quay phần lớn ngoại cảnh sau lúc mặt trời lặn. Theo hồi ký của Almendros, đoàn chuẩn bị cả ngày để quay chừng 20 phút; ông tháo kính lọc 85, dùng ống kính nhanh nhất và tráng đẩy phim để giành thêm từng stop. Bộ phim đoạt Oscar quay phim và đưa "magic hour" thành từ vựng phổ thông.\n\nMáy quay kỹ thuật số nhạy sáng nới khung giờ thêm vài phút quý giá và cho xem ngay kết quả. [[emmanuel-lubezki|Emmanuel Lubezki]] và Malick lấy ánh sáng thấp làm nguyên tắc cho The New World (2005) và The Tree of Life (2011); thế hệ sau như Chloé Zhao dựng cả phim quanh nó. Cũng từ đó, ánh hoàng hôn ngược nắng tràn sang quảng cáo và phim ca nhạc tới mức thành khuôn sáo.',
  milestones: [
    { year: '1962', text: 'Lawrence of Arabia đưa những cảnh bình minh sa mạc thật lên phim 65mm.' },
    { year: '1968', text: 'Kodak ra phim âm bản màu Eastman 5254 độ nhạy 100 ASA, giúp quay màu trong ánh sáng yếu dễ hơn.' },
    { year: '1978', text: 'Days of Heaven quay phần lớn ngoại cảnh trong khoảng 20 phút sau hoàng hôn mỗi ngày; thuật ngữ "magic hour" trở nên quen thuộc.' },
    { year: '2005', text: 'The New World: Lubezki và Malick đặt nguyên tắc quay bằng ánh sáng tự nhiên, ưu tiên mặt trời thấp.' },
    { year: '2016', text: 'La La Land quay màn nhảy "A Lovely Night" thật trong giờ chạng vạng ở công viên Griffith.' },
    { year: '2020', text: 'Nomadland dựng gần như toàn bộ ngoại cảnh quanh giờ vàng và giờ xanh với một đoàn phim tối giản.' },
  ],
  artistry:
    'Magic hour là món quà miễn phí lớn nhất của tự nhiên cho người làm phim, và cũng là thứ đòi kỷ luật cao nhất. Days of Heaven vẫn là chuẩn mực: khi ra mắt, phim từng bị chê là đẹp lấn át câu chuyện, nhưng chính thứ ánh sáng sắp tắt ấy mang chủ đề của phim, một thiên đường chỉ tồn tại trong chốc lát. Ở đó cái đẹp không trang trí cho nội dung, nó là nội dung.\n\nCũng vì quá dễ đẹp, giờ vàng là kỹ thuật bị lạm dụng nhiều nhất trong ánh sáng. Một cánh đồng ngược nắng, vài vệt flare, một bàn tay lướt trên ngọn cỏ đã thành công thức của quảng cáo và phim nhái Malick. Những lần dùng đáng nhớ gắn ánh sáng với thời gian trong truyện: bước xuống đường hầm của Sicario, điệu nhảy của Hae-mi trong Burning, cuộc dạo quanh trại của Fern. Trong các cảnh ấy khán giả cảm được ngày đang hết, và điều đó có nghĩa với nhân vật.',
  ratings: { difficulty: 4, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['nostalgia', 'romance', 'melancholy', 'awe', 'dreamlike'],
  related: [
    { id: 'natural-light', note: 'Magic hour là khung giờ đắt giá nhất của lối quay ánh sáng tự nhiên.' },
    { id: 'backlight', note: 'Mặt trời thấp đặt sau lưng diễn viên là cách dùng giờ vàng phổ biến nhất.' },
    { id: 'silhouette', note: 'Bầu trời sau hoàng hôn là nền sáng lý tưởng cho hình bóng, như trong Sicario và Burning.' },
    { id: 'day-for-night', note: 'Dusk-for-night dùng giờ xanh để quay cảnh đêm, thay cho việc giả đêm giữa ban ngày.' },
    { id: 'color-temperature', note: 'Giờ vàng và giờ xanh là hai cực ấm lạnh của ánh sáng ban ngày; phải khoá cân bằng trắng để giữ chúng.' },
    { id: 'lens-flare', note: 'Mặt trời thấp chiếu thẳng vào ống kính sinh flare, thường được giữ lại như một phần của vẻ hoài niệm.' },
  ],
  references: [
    { title: 'A Man with a Camera', author: 'Néstor Almendros', year: 1984, kind: 'book', note: 'Almendros kể cách quay Days of Heaven và vì sao "giờ" ma thuật chỉ dài chừng 20–25 phút.' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu về nghệ thuật quay phim, có phần về Days of Heaven.' },
    { title: 'Golden hour (photography)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Golden_hour_(photography)' },
    { title: 'Blue hour', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Blue_hour' },
    { title: 'Days of Heaven', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Days_of_Heaven' },
  ],
} satisfies Technique;
