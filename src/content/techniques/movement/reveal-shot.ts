import type { Technique } from '../../types';

export default {
  id: 'reveal-shot',
  category: 'movement',
  name: 'Reveal Shot',
  nameVi: 'Cú máy phát lộ',
  aliases: ['Reveal', 'Camera reveal', 'Pull-back reveal', 'Lộ cảnh'],
  tagline: 'Máy dịch chuyển, và một thứ trước đó nằm ngoài khung hay sau vật cản bỗng hiện ra, làm đổi nghĩa toàn bộ cảnh.',
  definition:
    'Reveal shot là cú máy được thiết kế để giấu rồi tung ra một thông tin ngay trong cùng một cú máy. Máy bắt đầu bằng một khung giới hạn, một chi tiết, một gương mặt, một vật che, rồi lia, nâng, lùi, vòng hoặc tiến qua vật cản để lộ ra thứ khán giả chưa biết: quy mô thật của bối cảnh, một người đứng ngay đó, một vật thể làm đổi nghĩa tình huống. Sức mạnh của nó nằm ở quãng thời gian giữa lúc khán giả cảm thấy có gì đó sắp lộ ra và lúc họ thực sự thấy.\n\nKhác với việc cắt thẳng sang một cú máy mới, reveal giữ khán giả trong một không gian liên tục, nên thông tin đến như một phát hiện chứ không phải một sự trình bày. Kỹ thuật này dùng nhiều kiểu chuyển động: cẩu lên hoặc lùi ra ([[crane-shot]]) để lộ quy mô, lia ([[pan]]) để lộ người đứng cạnh, đẩy qua tiền cảnh để lộ hậu cảnh. Một số reveal không cần dịch máy mà dùng ánh sáng, đổi nét ([[rack-focus]]) hoặc diễn viên bước ra khỏi khung.',
  purpose: [
    'Gây bất ngờ có kiểm soát: thông tin xuất hiện đúng lúc đạo diễn muốn, trong một chuyển động liền, nên khán giả cảm thấy chính họ vừa phát hiện ra.',
    'Phô bày quy mô: lùi xa hoặc nâng cao từ một nhân vật ra toàn cảnh khiến khán giả choáng ngợp trước tầm cỡ của sự kiện hay thảm hoạ.',
    'Tạo trớ trêu: máy cho khán giả thấy điều nhân vật chưa biết, như một mối nguy đang ở ngay bên cạnh họ.',
    'Đổi nghĩa tình huống: một chi tiết vừa lộ ra buộc khán giả đọc lại tất cả những gì vừa thấy.',
    'Dẫn dắt sự chú ý: từ toàn cảnh tiến vào một chi tiết nhỏ, như chiếc chìa khoá trong tay nhân vật, để báo đó mới là trọng tâm.',
  ],
  whenToUse: [
    'Cảnh mở đầu hoặc kết thúc muốn đặt nhân vật vào một hoàn cảnh lớn hơn họ.',
    'Khoảnh khắc twist, khi một thông tin làm đảo ngược hiểu biết của khán giả.',
    'Phim kinh dị, hồi hộp: lộ ra mối đe doạ trong cùng khung với nhân vật.',
    'Hài kịch: lộ ra hoàn cảnh trớ trêu mà nhân vật không hề hay biết.',
    'Không nên báo trước quá lộ liễu; nếu khán giả đoán được điều sắp lộ ra, cú máy mất sức.',
  ],
  howTo: [
    'Xác định thông tin cần giấu và lý do phải lộ ra trong cùng một cú máy thay vì cắt. Reveal phải trả lời một câu hỏi khán giả đang có, hoặc đặt ra một câu hỏi mới.',
    'Thiết kế khung mở đầu: giới hạn bằng cỡ cảnh hẹp, góc máy, vật cản tiền cảnh (cột, cửa, lưng người) hoặc hướng nhìn của nhân vật dẫn ra ngoài khung.',
    'Chọn chuyển động: cẩu lên hoặc lùi xa cho quy mô; lia hoặc vòng cho người, vật đứng cạnh; dolly qua vật cản cho hậu cảnh; drone nâng cao cho cảnh ngoài trời rộng.',
    'Định tốc độ: reveal chậm tạo hồi hộp và choáng ngợp, reveal nhanh tạo giật mình. Tăng tốc mềm ở đầu và hãm ở cuối để khung cuối có bố cục rõ.',
    'Dàn cảnh khung cuối kỹ như một cú máy riêng, vì đó là hình ảnh khán giả mang theo. Kiểm tra không gian ngoài khung suốt đường đi để không lộ ê-kíp hay đèn.',
    'Dùng âm thanh hỗ trợ: tiếng động ngoài khung hoặc một khoảng lặng ngay trước khi lộ làm tăng kỳ vọng.',
    'Phương án ít tiền: lia trên chân máy, lùi bằng slider, hoặc đặt vật cản sát ống kính rồi đẩy máy qua bằng tay.',
  ],
  pitfalls: [
    'Báo trước quá rõ: nhạc, cách diễn hay bố cục gợi ý điều sắp lộ khiến khán giả đoán trước.',
    'Lộ quá chậm trong cảnh cần nhịp nhanh, khiến khán giả sốt ruột thay vì hồi hộp.',
    'Khung cuối thiếu bố cục: máy dừng ở vị trí lấp lửng, thông tin lộ ra không đọc được rõ.',
    'Lạm dụng: cảnh nào cũng có reveal khiến khán giả mệt mỏi và mất cảm giác với những lần tiết lộ thật sự quan trọng.',
  ],
  specs: [
    { label: 'Chuyển động', value: 'Cẩu, lùi, lia, vòng, đẩy qua vật cản, drone nâng' },
    { label: 'Thời lượng', value: '3–20 giây tuỳ nhịp mong muốn' },
    { label: 'Thiết bị', value: 'Cẩu, dolly, slider, chân máy đầu dầu hoặc drone' },
    { label: 'Cách giấu thông tin', value: 'Cỡ cảnh hẹp, vật cản tiền cảnh, hướng nhìn ra ngoài khung' },
  ],
  variants: [
    {
      name: 'Pull-back reveal',
      text: 'Lùi hoặc nâng máy từ một chi tiết ra toàn cảnh để lộ quy mô hay hoàn cảnh, như cú cẩu ở sân ga Atlanta trong Gone with the Wind.',
    },
    {
      name: 'Push-in reveal',
      text: 'Đưa máy từ toàn cảnh vào một chi tiết then chốt, như cú cẩu hạ xuống bàn tay cầm chìa khoá trong Notorious.',
    },
    {
      name: 'Lia lộ diện',
      text: 'Lia sang để lộ một người hay vật đứng cạnh nhân vật; thủ pháp quen thuộc của phim kinh dị và hài.',
    },
    {
      name: 'Reveal qua vật cản',
      text: 'Máy trượt ngang hoặc tiến qua cột, cửa, tường để lộ không gian phía sau; drone nâng qua rặng cây, đỉnh đồi để lộ toàn cảnh.',
    },
    {
      name: 'Reveal không dịch máy',
      text: 'Thông tin lộ ra nhờ ánh sáng, đổi nét hay diễn viên di chuyển, như gương mặt Harry Lime hiện ra dưới vệt sáng trong The Third Man.',
    },
  ],
  examples: [
    {
      film: 'Gone with the Wind',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Quay phim: Ernest Haller',
      scene:
        'Scarlett đi tìm bác sĩ giữa sân ga Atlanta. Máy cẩu lên cao và lùi dần, lộ ra hàng trăm thương binh miền Nam nằm la liệt dưới nắng, kết thúc ở lá cờ Liên minh rách tả tơi.',
      why: 'Cảnh bắt đầu từ một cô gái và kết thúc ở cả một cuộc chiến bại trận. Cú cẩu cho khán giả cảm nhận quy mô thảm hoạ mà không cần một lời thoại, và trở thành một trong những cú cẩu nổi tiếng nhất thời Hollywood cổ điển.',
    },
    {
      film: 'Notorious',
      year: 1946,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Ted Tetzlaff',
      scene:
        'Từ trên cao nhìn xuống buổi tiệc đông khách trong dinh thự, máy cẩu hạ dần qua sảnh, tiến tới bàn tay Alicia, nơi cô đang nắm chặt chiếc chìa khoá hầm rượu.',
      why: 'Từ toàn cảnh xã giao tới chi tiết nhỏ nhất, Hitchcock báo cho khán giả điều thật sự quan trọng trong cảnh. Từ đó, mỗi chai champagne vơi đi trong bữa tiệc đều như một quả bom hẹn giờ.',
    },
    {
      film: 'The Third Man',
      year: 1949,
      director: 'Carol Reed',
      craft: 'Quay phim: Robert Krasker',
      scene:
        'Trên con phố tối ở Vienna, một con mèo cọ vào đôi giày của người đứng khuất trong ngưỡng cửa. Ánh đèn từ một ô cửa sổ bất chợt hắt xuống, lộ ra gương mặt Harry Lime, người mà ai cũng tưởng đã chết.',
      why: 'Reveal không cần dịch máy: ánh sáng làm thay việc của chuyển động. Nụ cười của Lime hiện ra khi khán giả đã chấp nhận cái chết của hắn, đảo ngược toàn bộ câu chuyện.',
    },
    {
      film: 'Planet of the Apes',
      year: 1968,
      director: 'Franklin J. Schaffner',
      craft: 'Quay phim: Leon Shamroy',
      scene:
        'Cảnh cuối: Taylor cưỡi ngựa dọc bãi biển hoang vắng rồi khựng lại. Những cú máy cuối dần để lộ phần còn lại của tượng Nữ thần Tự do vùi nửa trong cát, và anh quỵ xuống.',
      why: 'Một hình ảnh duy nhất đổi nghĩa cả bộ phim: hành tinh xa lạ chính là Trái Đất sau thảm hoạ. Cú reveal hiệu quả vì phim đã giấu suốt hai tiếng điều khán giả lẽ ra có thể đoán.',
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Hans Landa thẩm vấn người nông dân LaPadite bên bàn ăn. Máy hạ dần xuống dưới sàn gỗ, lộ ra gia đình Dreyfus đang nín thở trốn ngay bên dưới chân hai người.',
      why: 'Khi khán giả biết những người trốn đang ở đâu, cuộc trò chuyện lịch sự biến thành cực hình hồi hộp. Nguyên lý quả bom dưới gầm bàn của Hitchcock hiện ra gần như theo nghĩa đen.',
    },
  ],
  history:
    'Reveal không có người phát minh; nó ra đời cùng lúc với khả năng di chuyển máy. Thời phim câm, các đạo diễn đã dùng cú lùi máy để lộ quy mô bối cảnh, nhưng phải tới khi dolly và cẩu trở thành thiết bị tiêu chuẩn của Hollywood thập niên 1930, reveal mới được dàn dựng như một màn trình diễn. Cú cẩu ở sân ga Atlanta trong Gone with the Wind (1939) cho thấy chỉ một chuyển động có thể kể cả một cuộc chiến.\n\n[[alfred-hitchcock|Alfred Hitchcock]] là người hệ thống hoá reveal như công cụ hồi hộp. Ông dùng cú cẩu trong Notorious (1946) để trao cho khán giả thông tin mà nhân vật phản diện chưa biết, đúng với lý thuyết của ông rằng hồi hộp sinh ra khi khán giả biết nhiều hơn nhân vật. Phim noir và kinh dị khai thác reveal bằng ánh sáng và bóng tối, như cảnh Harry Lime xuất hiện trong The Third Man (1949) của Anh.\n\nThế hệ [[new-hollywood]], nhất là [[steven-spielberg|Spielberg]], biến reveal thành ngữ pháp của phim bom tấn: máy thường cho thấy gương mặt kinh ngạc của nhân vật trước, rồi mới lia hoặc nâng lên để lộ thứ họ đang nhìn. Ngày nay drone khiến reveal ngoài trời trở nên dễ dàng và phổ biến, từ phim truyện tới quảng cáo, trong khi những đạo diễn như Quentin Tarantino vẫn dùng reveal cổ điển để dựng hồi hộp theo kiểu Hitchcock.',
  milestones: [
    { year: '1939', text: 'Gone with the Wind dùng cú cẩu lùi ở sân ga Atlanta để lộ quy mô thảm hoạ chiến tranh.' },
    { year: '1946', text: 'Notorious: cú cẩu từ toàn cảnh buổi tiệc xuống chiếc chìa khoá trong tay Alicia.' },
    { year: '1949', text: 'The Third Man lộ diện Harry Lime chỉ bằng một vệt sáng hắt vào ngưỡng cửa.' },
    { year: '1968', text: 'Cảnh kết Planet of the Apes trở thành một trong những cú reveal nổi tiếng nhất lịch sử điện ảnh.' },
    { year: '2009', text: 'Inglourious Basterds hạ máy xuống dưới sàn nhà để lộ những người đang trốn.' },
    { year: '2010s', text: 'Drone phổ cập reveal ngoài trời: nâng qua đỉnh đồi, rặng cây để lộ toàn cảnh.' },
  ],
  artistry:
    'Reveal là nơi điện ảnh tận dụng đặc quyền lớn nhất của nó: quyền quyết định khán giả được thấy gì và khi nào. Khác với tiểu thuyết phải mô tả tuần tự, khung hình có thể giấu một thông tin ngay trước mắt người xem rồi tung ra bằng một chuyển động duy nhất. Reveal hay nhất không chỉ gây bất ngờ mà còn đổi nghĩa những gì đã xảy ra, buộc khán giả đọc lại cảnh phim trong đầu.\n\nGiới hạn của reveal là nó dựa vào một sự thao túng mà khán giả có thể cảm thấy. Khi máy rõ ràng đang giấu một thứ gì đó, người xem bắt đầu đoán và chờ, và nếu điều lộ ra không xứng với sự chờ đợi, họ thấy bị lừa. Kiểu reveal gương mặt kinh ngạc trước, vật thể sau đã thành công thức của phim bom tấn đến mức dễ bị nhại. Những reveal được nhớ lâu, như cảnh kết Planet of the Apes, có chung một điểm: điều lộ ra lớn hơn một hình ảnh, nó là một ý tưởng.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 3 },
  moods: ['revelation', 'mystery', 'awe', 'tension'],
  related: [
    { id: 'crane-shot', note: 'Cẩu lên hoặc lùi ra là cách lộ quy mô phổ biến nhất.' },
    { id: 'pan', note: 'Lia sang để lộ người hay vật đứng cạnh nhân vật.' },
    { id: 'dolly-out', note: 'Lùi máy từ chi tiết ra toàn cảnh là dạng pull-back reveal cơ bản.' },
    { id: 'rack-focus', note: 'Reveal không cần chuyển động: đổi nét để lộ thứ nằm ở một lớp không gian khác.' },
    { id: 'establishing-shot', note: 'Reveal thường đóng vai cảnh thiết lập có kịch tính, lộ bối cảnh từng chút một.' },
    { id: 'drone-shot', note: 'Drone nâng qua vật cản là kiểu reveal ngoài trời phổ biến nhất hiện nay.' },
  ],
  references: [
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock phân biệt bất ngờ và hồi hộp, nền tảng cho cách dùng reveal.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Crane shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Crane_shot' },
  ],
} satisfies Technique;
