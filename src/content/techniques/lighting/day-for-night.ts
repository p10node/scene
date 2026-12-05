import type { Technique } from '../../types';

export default {
  id: 'day-for-night',
  category: 'lighting',
  name: 'Day for Night',
  nameVi: 'Quay ngày giả đêm',
  abbr: 'DFN',
  aliases: ['Nuit américaine', 'American night', 'Ngày giả đêm'],
  tagline: 'Quay dưới nắng ban ngày, phơi thiếu sáng và kéo về xanh lam: cánh đồng giữa trưa hoá thành đêm trăng.',
  definition:
    'Day for night là kỹ thuật quay cảnh đêm giữa ban ngày rồi biến nó thành đêm bằng phơi thiếu sáng, kính lọc và ngày nay chủ yếu bằng chỉnh màu. Người quay thường chọn lúc nắng thấp, để mặt trời phía sau hoặc chếch sau chủ thể cho viền sáng như ánh trăng, giấu hoặc làm tối bầu trời, hạ phơi sáng khoảng 1,5–2,5 stop và cân màu ngả xanh lam. Kết quả là một thứ đêm mà ta vẫn nhìn thấy núi đồi tới tận chân trời.\n\nKỹ thuật này khác với quay đêm thật (night for night), nơi chỉ những vùng được chiếu đèn mới hiện ra, và khác với dusk for night, quay trong mười mấy phút chạng vạng khi trời còn chút ánh xanh. Tên Pháp "nuit américaine", tức đêm kiểu Mỹ, cho thấy nó từng phổ biến ở Hollywood tới mức nào.',
  purpose: [
    'Cho thấy không gian rộng trong đêm: đêm thật chỉ hiện những gì đèn với tới, còn ngày giả đêm giữ được cả sa mạc, bờ biển, dãy núi phía xa.',
    'Tiết kiệm và an toàn: không cần máy phát lớn, đèn công suất khổng lồ hay ca đêm, nhất là với cảnh có xe, ngựa, cháy nổ, mặt nước.',
    'Tạo thứ đêm "điện ảnh" mà khán giả chấp nhận: đêm trong, xanh, có bóng đổ, đẹp và dễ đọc hơn đêm thật.',
    'Gợi chất huyền thoại, hơi phi thực: một đêm mà mọi thứ vẫn rõ ràng mang cảm giác của giấc mơ hoặc truyền thuyết.',
  ],
  whenToUse: [
    'Ngoại cảnh rộng ở nơi không có điện hay không thể chiếu sáng: sa mạc, biển, đồng cỏ, rừng núi.',
    'Cảnh hành động ngoài trời với xe cộ, ngựa, cháy nổ, khó và nguy hiểm nếu quay đêm thật.',
    'Khi lịch quay, ngân sách hay quy định lao động không cho phép quay đêm.',
    'Khi muốn đêm có chất huyền thoại, nơi khán giả nhìn thấy nhiều hơn mắt người thật sự thấy.',
    'Không nên dùng cho cảnh đô thị có đèn đường, cửa sổ sáng, hay cảnh cận cần ánh sáng từ đèn đóm: máy quay số hiện nay đủ nhạy để quay đêm thật.',
  ],
  howTo: [
    'Chọn giờ và hướng: quay buổi sáng sớm hoặc chiều muộn khi nắng thấp, mặt trời phía sau hoặc chếch sau chủ thể. Ngược sáng cho viền sáng như trăng và giấu mặt trước của diễn viên trong bóng; tránh nắng trưa trực diện.',
    'Loại bỏ hoặc làm tối bầu trời: bố cục chúc xuống, lấy đồi, cây, vách đá làm nền; dùng kính phân cực và kính ND chuyển độ 0.9–1.2. Với phim đen trắng, kính lọc đỏ làm trời xanh gần như đen.',
    'Phơi sáng: trên phim nhựa truyền thống, phơi thiếu khoảng 1,5–2,5 stop ngay khi quay. Trên máy số, nhiều quay phim phơi đúng hoặc dư sáng để giữ dữ liệu vùng tối rồi hạ ở hậu kỳ.',
    'Cân màu lạnh: trên phim tungsten bỏ kính 85 để hình ngả xanh; trên máy số đặt cân bằng trắng khoảng 3.200K dưới nắng hoặc để lại cho phòng màu.',
    'Diệt dấu hiệu ban ngày: tránh bóng đổ ngắn kiểu giữa trưa, bụi bay ánh sáng, chim chóc, khói bếp. Đèn xe, đuốc, cửa sổ trong khung phải được bật và đủ mạnh để vẫn đọc được khi toàn cảnh bị hạ sáng.',
    'Hậu kỳ: hạ gamma, giảm bão hoà vì mắt người nhìn đêm gần như mất màu, kéo trời về xanh đậm bằng power window, tối mép khung, giữ lại vài điểm sáng như ánh trăng trên mặt nước hay trên vai.',
    'Phương án ít tiền: quay chiều muộn ngược sáng, đặt cân bằng trắng tungsten, phơi thiếu khoảng 2 stop, rồi hoàn thiện trong DaVinci Resolve; hoặc tranh thủ quay lúc chạng vạng.',
  ],
  pitfalls: [
    'Bầu trời sáng rực trong cảnh "đêm": lỗi lộ nhất. Bố cục tránh trời, dùng ND chuyển độ hoặc thay trời ở hậu kỳ.',
    'Bóng đổ sắc và ngắn như giữa trưa: ánh trăng thật cũng đổ bóng, nhưng bóng cứng ngắn dưới chân là dấu hiệu ban ngày. Quay khi nắng thấp và ngược sáng.',
    'Hạ sáng quá tay trên chất liệu yếu: vùng tối nổi nhiễu và mất chi tiết. Ghi log hoặc RAW, phơi đủ, hạ ở phòng màu.',
    'Màu xanh quá bão hoà như đèn sân khấu: đêm trông như hồ bơi. Giảm bão hoà và giữ màu da hơi lạnh nhưng còn sống.',
    'Nguồn sáng trong khung yếu: đèn pha xe, đèn lồng trông tắt ngấm sau khi hạ sáng. Tăng cường độ chúng ngay từ trường quay.',
  ],
  specs: [
    { label: 'Phơi sáng', value: 'Thiếu 1,5–2,5 stop khi quay, hoặc hạ ở hậu kỳ' },
    { label: 'Cân bằng trắng', value: 'Khoảng 3.200K dưới nắng ngày để hình ngả lam' },
    { label: 'Kính lọc', value: 'Phân cực, ND chuyển độ; kính đỏ cho phim đen trắng' },
    { label: 'Hướng nắng', value: 'Nắng thấp, ngược sáng hoặc chếch sau chủ thể' },
  ],
  variants: [
    {
      name: 'Phim đen trắng',
      text: 'Dùng kính lọc đỏ hoặc phim hồng ngoại để bầu trời xanh gần như đen, kết hợp phơi thiếu sáng. Cách phổ biến của Hollywood thập niên 1930–1950.',
    },
    {
      name: 'Phim màu quang hoá',
      text: 'Phơi thiếu, bỏ kính chuyển màu để hình ngả lam, rồi tiếp tục kéo màu ở phòng lab. Khó thuyết phục hơn vì bầu trời và màu da khó kiểm soát.',
    },
    {
      name: 'Kỹ thuật số và DI',
      text: 'Quay đủ sáng, giữ tối đa dữ liệu, rồi tạo đêm hoàn toàn ở phòng màu với power window, khoá trời và giảm bão hoà chọn lọc. Đây là cách của Mad Max: Fury Road.',
    },
    {
      name: 'Hồng ngoại kết hợp',
      text: 'Ghép máy quay hồng ngoại với máy quay màu trên cùng một giàn. Ảnh hồng ngoại làm trời tối và cảnh vật sáng rõ, ảnh màu bổ sung sắc độ ở hậu kỳ, như trong Nope.',
    },
  ],
  examples: [
    {
      film: 'Nosferatu',
      year: 1922,
      director: 'F. W. Murnau',
      craft: 'Quay phim: Fritz Arno Wagner',
      scene:
        'Hutter tới lâu đài của bá tước Orlok khi đêm xuống, và nhiều cảnh ngoại cảnh ban đêm khác của phim được quay ngoài trời dưới ánh sáng ngày. Bản chiếu gốc được nhuộm xanh lam để báo hiệu đêm.',
      why: 'Phim nhựa thời phim câm quá chậm để quay đêm thật, nên ngày giả đêm cộng với nhuộm màu là lời giải duy nhất. Xem bản đen trắng không nhuộm, con ma cà rồng sợ ánh sáng lại như đi dạo giữa trưa.',
    },
    {
      film: 'Day for Night',
      year: 1973,
      director: 'François Truffaut',
      craft: 'Quay phim: Pierre-William Glenn',
      scene:
        'Đạo diễn Ferrand, do chính Truffaut đóng, điều hành đoàn làm phim "Je vous présente Paméla" ở xưởng Victorine tại Nice: những cảnh quay lặp đi lặp lại, con mèo không chịu diễn, những mặt tiền dựng giả.',
      why: 'Tên gốc La Nuit américaine lấy từ chính kỹ thuật này và biến nó thành ẩn dụ cho toàn bộ điện ảnh: một sự giả tạo được tạo ra công phu để khán giả tin là thật.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Quay phim: John Seale; chỉnh màu: Eric Whipp',
      scene:
        'Đoàn xe đi xuyên đêm qua sa mạc và vùng đầm lầy. Cảnh vật có màu xanh lam đậm, bầu trời gần như đen, nhưng xe, người và đường chân trời vẫn hiện rõ.',
      why: 'Các cảnh đêm được quay giữa ban ngày, phơi dư sáng để giữ dữ liệu rồi kéo về đêm ở phòng màu. Ngày giả đêm kỹ thuật số cho phép hành động vẫn dễ đọc ở nhịp dựng rất nhanh.',
    },
    {
      film: 'Nope',
      year: 2022,
      director: 'Jordan Peele',
      craft: 'Quay phim: Hoyte van Hoytema',
      scene:
        'Các cảnh đêm ở trang trại ngựa nhà Haywood giữa thung lũng sa mạc California: OJ đứng giữa đồng cỏ tối, nhưng đồi núi và bầu trời phía xa vẫn hiện rõ đường nét.',
      why: 'Van Hoytema ghép một máy quay hồng ngoại với một máy quay màu để quay ban ngày rồi tạo đêm ở hậu kỳ. Khán giả cần nhìn thấy bầu trời rộng, nơi mối đe doạ ẩn nấp, điều mà đêm thật không cho phép.',
    },
  ],
  history:
    'Ngày giả đêm ra đời từ một giới hạn kỹ thuật. Phim nhựa orthochromatic thời phim câm có độ nhạy rất thấp và đèn điện đủ mạnh để chiếu sáng cả một ngoại cảnh rộng gần như không tồn tại. Người làm phim quay ban ngày, rồi nhuộm bản chiếu màu xanh lam theo quy ước mà khán giả hiểu ngay là đêm.\n\nKhi phim panchromatic trở thành chuẩn từ cuối thập niên 1920, kính lọc đỏ cho phép làm tối bầu trời xanh trên phim đen trắng một cách thuyết phục. Các phim viễn Tây, phim chiến tranh và phim phiêu lưu của Hollywood dùng kỹ thuật này dày đặc, tới mức người Pháp gọi nó là "nuit américaine". Với phim màu, mọi thứ khó hơn: bầu trời không thể làm đen bằng kính lọc đỏ mà không làm hỏng màu da, nên ngày giả đêm phim màu thường bị chê là xanh và giả.\n\nNăm 1973, Truffaut, một gương mặt chủ chốt của [[french-new-wave|Làn sóng mới Pháp]], đặt tên phim về nghề làm phim của mình theo kỹ thuật này. Từ thập niên 1980, phim nhựa nhạy hơn rồi máy quay số khiến quay đêm thật rẻ hơn; Collateral (2004) của Michael Mann quay đêm Los Angeles bằng máy số và cho thấy một thứ đêm mà phim nhựa không thể ghi. Nhưng digital intermediate lại cho ngày giả đêm một đời sống mới: [[color-grading|chỉnh màu]] với khoá trời và power window giúp Mad Max: Fury Road (2015) tạo những đêm sa mạc thuyết phục, và Nope (2022) dùng hồng ngoại để làm điều chưa phương pháp nào làm được.',
  milestones: [
    { year: '1922', text: 'Nosferatu quay cảnh đêm giữa ban ngày rồi nhuộm xanh lam, cách làm phổ biến của thời phim câm.' },
    { year: '1930s–1950s', text: 'Kính lọc trên phim panchromatic đen trắng giúp phim viễn Tây Hollywood dùng ngày giả đêm dày đặc; người Pháp gọi đó là "nuit américaine".' },
    { year: '1973', text: 'Truffaut đặt tên phim La Nuit américaine theo kỹ thuật này; phim đoạt giải Oscar phim nói tiếng nước ngoài.' },
    { year: '2004', text: 'Collateral quay đêm Los Angeles bằng máy quay số, cho thấy đêm thật đã không còn quá tốn kém.' },
    { year: '2015', text: 'Mad Max: Fury Road tạo đêm sa mạc hoàn toàn ở phòng màu từ cảnh quay ban ngày dư sáng.' },
    { year: '2022', text: 'Nope ghép máy quay hồng ngoại và máy quay màu để tạo đêm có bầu trời rộng và cảnh vật rõ ràng.' },
  ],
  artistry:
    'Ngày giả đêm là một trong những quy ước được khán giả chấp nhận lâu nhất trong điện ảnh. Không ai nhìn thấy đêm như vậy ngoài đời, nhưng hàng thế hệ người xem phim viễn Tây vẫn tin vào những đêm trăng xanh trong vắt ấy. Chính quy ước này để lại di sản lâu dài: ngay cả khi quay đêm thật, nhiều quay phim vẫn nhuộm ánh trăng xanh lam vì đó là màu đêm mà điện ảnh đã dạy khán giả.\n\nỞ mức tồi, kỹ thuật này rất dễ lộ: trời quá sáng, bóng quá ngắn, nước xanh như hồ bơi, và phim viễn Tây hạng B từng biến nó thành trò cười. Truffaut biến chính sự giả tạo ấy thành chủ đề, còn các phim gần đây như Fury Road hay Nope cho thấy nó vẫn có giá trị khi người làm phim muốn khán giả nhìn thấy nhiều hơn mắt thường. Câu hỏi đáng đặt ra không phải "có thật không", mà là "đêm này có cần rõ ràng tới vậy không".',
  ratings: { difficulty: 4, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['mystery', 'dreamlike', 'tension', 'isolation'],
  related: [
    { id: 'color-grading', note: 'Ngày giả đêm hiện đại phụ thuộc gần như hoàn toàn vào phòng màu để hạ sáng, khoá trời và kéo về lam.' },
    { id: 'color-temperature', note: 'Cân bằng trắng lệch về tungsten dưới nắng ngày là cách cổ điển để hình ngả xanh lam như đêm trăng.' },
    { id: 'magic-hour', note: 'Quay lúc chạng vạng (dusk for night) là phương án trung gian, có ánh xanh thật của bầu trời.' },
    { id: 'low-key-lighting', note: 'Mục tiêu cuối cùng của ngày giả đêm là một hình ảnh low-key, nhưng đạt được bằng cách hạ sáng thay vì chiếu sáng.' },
    { id: 'backlight', note: 'Nắng ngược là chìa khoá: tạo viền sáng như trăng và giấu phần lớn chủ thể trong bóng.' },
    { id: 'black-and-white', note: 'Phim đen trắng với kính lọc đỏ là thời kỳ ngày giả đêm thuyết phục nhất của Hollywood.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Có phần hướng dẫn kỹ thuật quay ngày giả đêm.' },
    { title: 'Day for Night', author: 'François Truffaut', year: 1973, kind: 'film', note: 'Phim về hậu trường làm phim, lấy tên từ kỹ thuật.' },
    { title: 'Day for night', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Day_for_night' },
  ],
} satisfies Technique;
