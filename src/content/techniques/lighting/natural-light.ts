import type { Technique } from '../../types';

export default {
  id: 'natural-light',
  category: 'lighting',
  name: 'Natural Light',
  nameVi: 'Ánh sáng tự nhiên',
  aliases: ['Available light', 'Ambient light', 'Existing light', 'Ánh sáng có sẵn', 'Ánh sáng trời'],
  tagline: 'Không bật thêm đèn: mặt trời, bầu trời, cửa sổ và ngọn lửa là toàn bộ nguồn sáng, người quay chỉ chọn giờ và chỗ đứng.',
  definition:
    'Quay bằng ánh sáng tự nhiên nghĩa là chỉ dùng những nguồn không do đoàn phim mang tới: mặt trời, ánh trời khuếch tán, mặt trăng, lửa. Người quay phim không thêm đèn mà làm việc bằng cách chọn thời điểm, hướng máy, vị trí diễn viên, và nắn ánh sáng có sẵn bằng tấm hắt, vải tản sáng, vải đen. Hình ảnh có độ tương phản và màu sắc đổi theo giờ trong ngày, bóng đổ nhất quán một hướng, đôi khi có những vùng cháy sáng hay chìm tối mà phim trường sẽ không cho phép.\n\nKhái niệm rộng hơn là available light: dùng mọi nguồn đã có sẵn ở bối cảnh, kể cả đèn đường, đèn nhà, biển hiệu. Cả hai khác [[motivated-lighting]], nơi đèn điện ảnh giả làm cửa sổ hay mặt trời, và khác practical lighting, nơi nguồn sáng trong khung được chọn và điều chỉnh có chủ đích.',
  purpose: [
    'Chân thực: ánh sáng mang đúng logic của nơi chốn và giờ giấc, khán giả cảm thấy mình đang ở một địa điểm có thật chứ không phải một bối cảnh.',
    'Tự do cho diễn viên và máy quay: không chân đèn, không dây cáp, không điểm đứng bắt buộc. Diễn viên đi đâu máy theo đó, hợp với ứng tác và máy cầm tay.',
    'Gắn nhân vật với thiên nhiên và thời gian: ánh sáng đổi theo mây, theo mùa, theo giờ, khiến thế giới trong phim như đang sống độc lập với câu chuyện.',
    'Tạo vẻ đẹp không lặp lại: nắng xuyên sương, ánh trời sau cơn mưa, lửa trại trong gió là những thứ không đèn nào giả trọn được.',
    'Tiết kiệm và gọn nhẹ: đoàn nhỏ, di chuyển nhanh, vào được những bối cảnh không thể kéo điện.',
  ],
  whenToUse: [
    'Phim quay ngoại cảnh thiên nhiên rộng lớn, nơi không giàn đèn nào chiếu nổi cả thung lũng.',
    'Phim theo lối hiện thực, tài liệu, hoặc có diễn viên không chuyên cần được tự do di chuyển.',
    'Nội cảnh ban ngày có cửa sổ lớn, hướng sáng đẹp và lịch quay xếp được theo giờ nắng.',
    'Dự án kinh phí thấp, đoàn 3–5 người, quay nhanh nhiều bối cảnh.',
    'Không nên dùng khi cảnh dài nhiều trang thoại phải quay suốt cả ngày ở một hướng sáng, hoặc lịch quay không thể chờ thời tiết.',
  ],
  howTo: [
    'Khảo sát theo mặt trời: đến bối cảnh đúng giờ định quay, dùng ứng dụng theo dõi quỹ đạo mặt trời (Sun Seeker, PhotoPills) để biết nắng vào từ hướng nào, lúc nào. Xếp lịch quay theo ánh sáng chứ không theo thứ tự kịch bản.',
    'Xoay cảnh theo nắng: đặt mặt trời sau lưng hoặc chếch sau diễn viên, để gương mặt nằm trong vùng bóng râm mềm. Quay cảnh rộng trước, khi ánh sáng đẹp nhất; cận cảnh quay sau vì dễ nắn.',
    'Bù sáng bằng bounce: tấm xốp trắng hoặc bead board 1,2 × 1,2 m đặt cách mặt 1–2 m hắt nắng trở lại; reflector bạc cho ánh mạnh hơn nhưng gắt. Vải muslin trắng trải dưới đất cũng đủ nâng vùng mắt.',
    'Tạo tương phản bằng negative fill: ngày nhiều mây ánh sáng đến từ mọi phía, mặt phẳng lì. Dựng vải đen 1,2 × 1,2 m hoặc 2,4 × 2,4 m sát một bên mặt để lấy lại bóng đổ.',
    'Làm mềm nắng gắt: căng khung silk hoặc grid cloth 2,4 × 2,4 m phía trên diễn viên cho cận cảnh giữa trưa, hoặc dời cảnh vào bóng râm của toà nhà, tán cây.',
    'Nội cảnh: đưa diễn viên tới cách cửa sổ 1–2 m, tắt hết đèn trong phòng để tránh lẫn màu. Rèm voan mỏng làm diffusion, ga trải giường trắng làm bounce, vải đen phía trong phòng giữ tương phản.',
    'Phơi sáng: giữ vùng sáng không cháy, dùng kính ND để quay ở T2.8–T4 ngoài nắng. Khi trời tối dần, mở về T1.4–T2 và nâng EI từ 800 lên 1600–3200. Khoá cân bằng trắng ở 5600K để giữ sắc ấm lạnh thật của từng giờ.',
    'Giữ liên tục: ghi giờ quay và tình trạng mây của từng cú máy. Cảnh dài nên chia ra quay cùng khung giờ trong nhiều ngày, như cách đoàn The Revenant làm.',
  ],
  pitfalls: [
    'Nắng đứng bóng: giữa trưa ánh sáng rọi từ đỉnh đầu, hốc mắt đen, mũi đổ bóng xuống môi. Tránh khung giờ này cho cảnh có mặt người hoặc căng silk phía trên.',
    'Lệch sáng trong cùng một cảnh: mây che rồi tan, mặt trời dịch chuyển, cú máy quay lúc 9 giờ không khớp cú quay lúc 11 giờ. Quay nhanh, quay cảnh rộng trước và chấp nhận chờ.',
    'Nhầm "tự nhiên" với "không làm gì": bỏ mặc ánh sáng thì hình phẳng và bẩn. Ánh sáng tự nhiên đẹp trên phim hầu như luôn đã được chọn giờ, chọn hướng và nắn bằng bounce, vải đen.',
    'Quay cố khi đã hết sáng: hình thiếu sáng nặng, nâng lên ở hậu kỳ chỉ thấy nhiễu và mất màu.',
    'Lẫn nhiệt độ màu trong nhà: ánh trời 5600K qua cửa sổ trộn với đèn sợi đốt 3200K cho da mặt nửa xanh nửa cam. Tắt đèn nhà hoặc chủ động chọn một nguồn làm chính.',
  ],
  specs: [
    { label: 'Nhiệt độ màu', value: 'Nắng trưa khoảng 5600K; bóng râm 7000–10000K; nắng chiều thấp 2500–3500K' },
    { label: 'Khung giờ đẹp', value: 'Khoảng 2 giờ sau bình minh và 2 giờ trước hoàng hôn' },
    { label: 'Dụng cụ nắn sáng', value: 'Bounce trắng, reflector, silk 2,4 × 2,4 m, vải đen, kính ND' },
    { label: 'Máy và ống kính', value: 'EI 800–3200, ống prime T1.4–T2 cho lúc sáng yếu' },
  ],
  variants: [
    {
      name: 'Ánh sáng tự nhiên thuần',
      text: 'Chỉ mặt trời, ánh trời, trăng và lửa; không bounce, không che chắn. Hiếm gặp trên thực tế, gần với lối quay tài liệu.',
    },
    {
      name: 'Tự nhiên có nắn',
      text: 'Không thêm đèn nhưng dùng bounce, diffusion và negative fill để điều khiển tỉ lệ sáng tối. Phần lớn phim được gọi là quay ánh sáng tự nhiên thuộc loại này.',
    },
    {
      name: 'Available light',
      text: 'Dùng mọi nguồn sẵn có ở bối cảnh, kể cả đèn đường, đèn tuýp, biển hiệu. Phổ biến trong phim đường phố và phim kỹ thuật số quay đêm.',
    },
    {
      name: 'Ánh sáng cửa sổ',
      text: 'Nội cảnh chỉ nhận sáng từ một cửa sổ, mềm và có hướng như tranh Vermeer. Dễ làm, dễ đẹp, nhưng phụ thuộc giờ trong ngày.',
    },
    {
      name: 'Ánh lửa',
      text: 'Lửa trại, đuốc, lò sưởi làm nguồn duy nhất cho cảnh đêm. Cần máy rất nhạy sáng và chấp nhận ánh sáng lập loè.',
    },
  ],
  examples: [
    {
      film: 'Pather Panchali',
      year: 1955,
      director: 'Satyajit Ray',
      craft: 'Quay phim: Subrata Mitra',
      scene:
        'Hai chị em Durga và Apu chạy qua cánh đồng cỏ lau để lần đầu nhìn thấy đoàn tàu hoả. Ánh trời Bengal làm bông lau sáng trắng nổi lên trước làn khói đen của đầu máy.',
      why: 'Bộ phim được quay ngoài trời với kinh phí rất thấp và một quay phim mới vào nghề. Ánh sáng thật của làng quê cho cảnh phim sự trong trẻo mà phim trường khó có, và mở đường cho một nền điện ảnh hiện thực ở Ấn Độ.',
    },
    {
      film: 'Breathless',
      year: 1960,
      director: 'Jean-Luc Godard',
      craft: 'Quay phim: Raoul Coutard',
      scene:
        'Michel và Patricia đi dọc đại lộ Champs-Élysées giữa dòng người thật, cô rao bán tờ New York Herald Tribune. Máy quay đi cùng họ dưới ánh trời Paris, không đèn, không chặn đường.',
      why: 'Coutard dùng phim ảnh Ilford HPS độ nhạy cao nối thành cuộn để quay được trong ánh sáng có sẵn. Hình ảnh thô, hạt to, sáng tối thất thường trở thành tuyên ngôn của Làn sóng mới: điện ảnh có thể bước ra phố với một chiếc máy trên vai.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      craft: 'Quay phim: Néstor Almendros; quay bổ sung: Haskell Wexler',
      scene:
        'Trong ngôi nhà của chủ trại giữa cánh đồng lúa mì, các nhân vật ngồi gần cửa sổ, một bên mặt sáng, bên kia chìm dần vào bóng tối. Không có ngọn đèn nào bù cho phía tối.',
      why: 'Almendros lấy tranh Vermeer và phim câm làm mẫu, để cửa sổ làm nguồn chính cho nội cảnh ngày. Hình ảnh có độ sâu sáng tối của hội hoạ và khiến câu chuyện mang vẻ một ký ức xa.',
    },
    {
      film: 'The Celebration',
      year: 1998,
      director: 'Thomas Vinterberg',
      craft: 'Quay phim: Anthony Dod Mantle',
      scene:
        'Bữa tiệc mừng thọ 60 tuổi của người cha trong khách sạn gia đình. Khi đêm xuống, các căn phòng chỉ còn ánh nến và đèn nhà, hình ảnh từ chiếc máy quay mini DV cầm tay nổi đầy nhiễu.',
      why: 'Đây là phim Dogme 95 đầu tiên, tuân thủ lời thề không dùng ánh sáng chuyên dụng. Ánh sáng xấu đi cùng lúc bí mật gia đình vỡ ra, khiến khán giả có cảm giác đang xem một cuốn băng gia đình lẽ ra không ai được xem.',
    },
    {
      film: 'The Revenant',
      year: 2015,
      director: 'Alejandro G. Iñárritu',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Trận tập kích mở đầu: người Arikara tấn công trại thợ săn bên bờ sông trong ánh sáng xám lạnh của khu rừng. Máy quay góc rộng luồn giữa những người đang ngã xuống trong các cú máy dài.',
      why: 'Lubezki quay bằng ánh sáng tự nhiên, chủ yếu với ống góc rộng 12–21mm. Mỗi ngày chỉ có vài giờ ánh sáng phù hợp nên cả đoàn tập kỹ rồi quay trong một khung giờ ngắn. Ánh trời thật trên tuyết, mặt nước và hơi thở khiến cái lạnh thành thứ khán giả cảm được trên da.',
    },
  ],
  history:
    'Điện ảnh khởi đầu hoàn toàn bằng ánh sáng tự nhiên vì không có lựa chọn khác. Xưởng phim Black Maria của Edison (1893) có mái mở được và cả toà nhà xoay trên đường ray tròn để đón nắng; các xưởng phim đầu thế kỷ 20 là những nhà kính che vải muslin. Đến thập niên 1920, trường quay kín với đèn điện cho phép kiểm soát tuyệt đối, và ánh sáng tự nhiên bị coi là thứ của phim thời sự, phim rẻ tiền.\n\nNó trở lại như một lựa chọn thẩm mỹ sau Thế chiến II. [[italian-neorealism|Tân hiện thực Ý]] mang máy ra đường phố đổ nát vì phim trường không còn dùng được. [[french-new-wave|Làn sóng mới Pháp]], với Raoul Coutard, dùng phim nhạy sáng của nhiếp ảnh báo chí để quay không đèn. Thập niên 1970, [[nestor-almendros|Néstor Almendros]] đưa lối này vào phim Mỹ: Days of Heaven (1978) quay nội cảnh bằng ánh cửa sổ và ngoại cảnh lúc chạng vạng, mang về cho ông giải Oscar.\n\nNăm 1995, tuyên ngôn [[dogme-95|Dogme 95]] biến việc không dùng đèn thành điều luật. Máy quay kỹ thuật số nhạy sáng sau đó xoá gần hết rào cản kỹ thuật: [[emmanuel-lubezki|Emmanuel Lubezki]] quay The New World (2005) cùng Terrence Malick gần như không dùng đèn điện ảnh, rồi The Revenant (2015) giữa rừng núi Canada và Argentina, có dùng máy khổ lớn Alexa 65.',
  milestones: [
    { year: '1893', text: 'Edison dựng Black Maria, xưởng phim có mái mở và xoay được theo mặt trời.' },
    { year: '1945', text: 'Rome, Open City quay trên đường phố Roma thật, mở đầu Tân hiện thực Ý.' },
    { year: '1960', text: 'Breathless dùng phim ảnh Ilford HPS để quay Paris bằng ánh sáng có sẵn.' },
    { year: '1978', text: 'Days of Heaven cho thấy ánh sáng tự nhiên có thể đẹp ngang hội hoạ; Néstor Almendros đoạt Oscar quay phim.' },
    { year: '1995', text: 'Tuyên ngôn Dogme 95 của Lars von Trier và Thomas Vinterberg cấm dùng ánh sáng chuyên dụng.' },
    { year: '2015', text: 'The Revenant được quay bằng ánh sáng tự nhiên trên máy kỹ thuật số; Emmanuel Lubezki đoạt Oscar thứ ba liên tiếp.' },
  ],
  artistry:
    'Ánh sáng tự nhiên thường được nói đến như một đức hạnh: trung thực, khiêm nhường, không can thiệp. Thực tế nó là một kỷ luật khắt khe hơn chiếu sáng bằng đèn. Người quay không tạo ra ánh sáng thì phải chờ nó, và cả đoàn phim phải sắp xếp quanh vài chục phút mỗi ngày. Hồi ký A Man with a Camera của Almendros cho thấy ông coi việc quan sát ánh sáng thật là điểm xuất phát của mọi quyết định; những khung hình của ông chứng minh "tự nhiên" là kết quả của lựa chọn chứ không phải của sự buông xuôi.\n\nGiới hạn cũng rõ. Ánh sáng tự nhiên không lặp lại được, khó giữ liên tục, và lệ thuộc thời tiết tới mức đội kinh phí; The Revenant nổi tiếng một phần vì lịch quay kéo dài và điều kiện làm việc khắc nghiệt. Lối này cũng dễ thành một nhãn tiếp thị: nhiều phim tự nhận quay ánh sáng tự nhiên trong khi vẫn dùng bounce cỡ lớn, vải đen và chỉnh màu sâu. Điều đó không sai, miễn là hiểu rằng giá trị nằm ở kết quả trên màn ảnh, cảm giác về một thế giới có thật, chứ không ở việc giữ một lời thề.',
  ratings: { difficulty: 4, impact: 3, ubiquity: 4, cost: 2 },
  moods: ['realism', 'calm', 'awe', 'objectivity', 'intimacy'],
  related: [
    { id: 'magic-hour', note: 'Khung giờ đẹp nhất của ánh sáng tự nhiên, ngắn và đòi lịch quay xoay quanh nó.' },
    { id: 'motivated-lighting', note: 'Bước kế tiếp khi ánh sáng tự nhiên không đủ hoặc không ổn định: dùng đèn giả đúng nguồn tự nhiên ấy.' },
    { id: 'practical-lighting', note: 'Available light ban đêm phần lớn là practical: đèn nhà, đèn đường, biển hiệu.' },
    { id: 'backlight', note: 'Đặt mặt trời sau lưng diễn viên là cách sắp xếp cơ bản khi quay ngoại cảnh không đèn.' },
    { id: 'hard-vs-soft-light', note: 'Nắng trực tiếp là nguồn cứng, trời mây và bóng râm là nguồn mềm; chọn giờ quay cũng là chọn chất sáng.' },
    { id: 'color-temperature', note: 'Ánh sáng tự nhiên đổi nhiệt độ màu suốt ngày, từ cam lúc bình minh tới xanh trong bóng râm.' },
    { id: 'handheld', note: 'Thường đi cặp: không đèn, không chân máy, đoàn nhỏ bám theo diễn viên.' },
  ],
  references: [
    { title: 'A Man with a Camera', author: 'Néstor Almendros', year: 1984, kind: 'book', note: 'Hồi ký nghề của quay phim Days of Heaven, kể cách ông làm việc với ánh sáng có sẵn.' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu về nghệ thuật quay phim, có phần về Days of Heaven.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Available light', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Available_light' },
    { title: 'Dogme 95', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Dogme_95' },
  ],
} satisfies Technique;
