import type { Technique } from '../../types';

export default {
  id: 'camera-roll',
  category: 'movement',
  name: 'Camera Roll',
  nameVi: 'Xoay máy quanh trục ống kính',
  aliases: ['Roll', 'Barrel roll', 'Rotating camera', 'Lộn máy', 'Xoay trục roll'],
  tagline: 'Đường chân trời tự xoay như kim đồng hồ: trần thành sàn, sàn thành trần, trọng lực không còn đáng tin.',
  definition:
    'Camera roll là chuyển động xoay máy quanh trục quang học, tức cái trục chạy dọc ống kính từ cảm biến tới chủ thể. Máy không đổi hướng nhìn, không rời chỗ; chỉ có khung hình quay như vô lăng. Trên màn ảnh, đường chân trời nghiêng dần, có thể lật ngược 180° hoặc quay trọn 360° (barrel roll), còn điểm nằm giữa khung thì đứng yên.\n\nRoll là trục thứ ba của đầu máy, bên cạnh [[pan]] (xoay ngang) và [[tilt]] (ngước, chúc). [[dutch-angle]] là kết quả tĩnh của nó: máy bị khoá ở một góc nghiêng cố định. Cú roll thì diễn ra theo thời gian, nên khán giả cảm nhận chính quá trình thế giới mất thăng bằng. Một nhánh riêng là khoá cứng máy vào một bối cảnh xoay: khung hình trông đứng yên, còn diễn viên đi lên tường.',
  purpose: [
    'Đánh sập cảm giác thăng bằng: tai trong của người xem tin vào đường chân trời, nên khi nó xoay, họ thấy chao đảo thật sự.',
    'Báo hiệu trật tự bị đảo lộn: cú lật 180° nói rằng kẻ ở dưới đã lên trên, luật cũ không còn hiệu lực.',
    'Diễn tả không trọng lực và giấc mơ: khi trên dưới chỉ là quy ước, người xem hiểu mình đã rời thế giới vật lý quen thuộc.',
    'Mô phỏng thân thể đang lộn nhào: máy bay bổ nhào, xe lật, người rơi, người say hoặc trúng thuốc.',
    'Chuyển cảnh: một vòng xoay che được chỗ nối giữa hai không gian hoặc hai mốc thời gian.',
  ],
  whenToUse: [
    'Điểm ngoặt quyền lực hoặc đạo đức, khi bạn muốn nói bằng hình rằng thế giới của phim vừa lộn ngược.',
    'Cảnh không gian, dưới nước, trong mơ, nơi không có trên và dưới cố định.',
    'Cảnh chủ quan của nhân vật say, choáng, bị đánh ngã, hoặc ngồi trong phương tiện đang lật.',
    'Giới thiệu một nhân vật treo ngược hoặc nằm ngửa, rồi xoay cho gương mặt họ thẳng lại để thấy họ vẫn làm chủ tình thế.',
    'Tránh dùng trong cảnh thoại bình thường: cú roll gây khó chịu sinh lý, lạm dụng sẽ khiến khán giả mệt và thoát khỏi phim.',
  ],
  howTo: [
    'Xác định roll chạy bao nhiêu độ và dừng ở đâu: nghiêng 15–45° rồi trả về, lật 180°, hay quay trọn 360°. Ghi rõ chiều quay (thuận hay ngược kim đồng hồ) trong shot list.',
    'Chọn thiết bị có trục thứ ba: đầu remote ba trục trên cần cẩu, gimbal có chế độ roll 360°, đầu Dutch gắn thêm lên đầu dầu, hoặc drone FPV. Chân máy thông thường chỉ pan và tilt.',
    'Đặt chủ thể chính đúng tâm khung, vì tâm là điểm duy nhất không dịch chuyển khi roll. Chủ thể lệch tâm sẽ văng theo vòng tròn ra mép.',
    'Dùng ống rộng 14–24mm nếu muốn cả không gian cùng lật và thấy rõ đường chân trời; ống dài hơn làm cú xoay khó đọc.',
    'Quyết định tốc độ theo ý nghĩa: 6–10 giây cho cú lật 180° mang tính tuyên bố, dưới 1 giây cho cú lộn hành động. Tăng tốc và hãm tốc mềm ở hai đầu.',
    'Muốn diễn viên đi trên tường: dựng bối cảnh trong một lồng xoay, bắt chặt máy và đèn vào bối cảnh, cố định mọi đạo cụ. Máy quay cùng phòng nên khung hình đứng yên, chỉ trọng lực đổi hướng.',
    'Phương án ít tiền: quay rộng hơn khung cần dùng ở độ phân giải cao (6K–8K hoặc open gate) rồi xoay ở hậu kỳ, chấp nhận mất phần góc khung khi crop.',
  ],
  pitfalls: [
    'Roll không có lý do tự sự chỉ gây buồn nôn. Mỗi cú roll cần trả lời được: cái gì trong truyện vừa bị lật?',
    'Chủ thể lệch tâm nên bị quăng ra ngoài khung giữa chừng. Diễn tập với khung ngắm và giữ mắt nhân vật gần tâm.',
    'Xoay ở hậu kỳ mà không quay dư khung: bốn góc lộ viền đen hoặc phải phóng to đến vỡ hình.',
    'Với bối cảnh xoay: quên cố định đạo cụ, dây cáp và đèn, mọi thứ rơi về phía diễn viên. Đây là vấn đề an toàn, phải có người phụ trách kỹ xảo cơ khí.',
    'Dừng roll ở góc lưng chừng rồi cắt sang khung thẳng khiến cú cắt giật. Hoặc trả về thăng bằng, hoặc cắt sang một khung nghiêng tương ứng.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Đầu remote ba trục, gimbal roll 360°, đầu Dutch, drone FPV, bối cảnh xoay' },
    { label: 'Góc xoay', value: '15–45° (chao), 180° (lật), 360° (barrel roll)' },
    { label: 'Ống kính', value: '14–24mm để thấy trọn không gian lật' },
    { label: 'Thời lượng', value: '6–10 giây cho cú lật chậm; dưới 1 giây cho hành động' },
    { label: 'Hậu kỳ', value: 'Quay dư khung 6K–8K nếu xoay bằng phần mềm' },
  ],
  variants: [
    {
      name: 'Lật 180°',
      text: 'Bắt đầu bằng khung lộn ngược rồi xoay về thẳng, hoặc ngược lại. Thường dùng khi giới thiệu nhân vật hay đánh dấu một cuộc lật đổ.',
    },
    {
      name: 'Barrel roll 360°',
      text: 'Máy quay trọn một hay nhiều vòng trong lúc tiến tới, kiểu máy bay lộn vòng. Phổ biến trong phim hành động, quay bằng FPV và gimbal.',
    },
    {
      name: 'Bối cảnh xoay, máy khoá cứng',
      text: 'Cả căn phòng dựng trong lồng quay, máy bắt chặt vào phòng. Khung hình đứng yên còn diễn viên bước lên tường và trần, như Royal Wedding, 2001 và Inception.',
    },
    {
      name: 'Roll liên tục, trôi nổi',
      text: 'Máy không bao giờ giữ thăng bằng, xoay và lượn suốt cảnh để gây mất phương hướng, kiểu Gaspar Noé.',
    },
    {
      name: 'Roll chuyển cảnh',
      text: 'Xoay 90–180° ở cuối cú máy này và đầu cú máy sau, nối hai nửa vòng lại để che chỗ cắt.',
    },
  ],
  examples: [
    {
      film: 'Royal Wedding',
      year: 1951,
      director: 'Stanley Donen',
      craft: 'Quay phim: Robert Planck',
      scene:
        'Fred Astaire nhảy trong phòng khách sạn, bước từ sàn lên tường, lên trần rồi vòng xuống, trong một cú máy gần như liền mạch.',
      why: 'Căn phòng dựng trong một lồng thép xoay, máy và người bấm máy bị buộc chặt vào đó và quay theo. Khung hình không hề nghiêng nên trọng lực như vừa bị tình yêu vô hiệu hoá.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Geoffrey Unsworth',
      scene:
        'Nữ tiếp viên trên tàu con thoi bưng khay thức ăn, đi theo vách cong cho tới khi lộn ngược hẳn rồi bước qua cửa ở phía "trần".',
      why: 'Bối cảnh xoay còn máy bắt cứng vào bối cảnh. Không cần một lời giải thích, khán giả hiểu rằng ngoài không gian không có trên và dưới.',
    },
    {
      film: 'Irréversible',
      year: 2002,
      director: 'Gaspar Noé',
      craft: 'Quay phim: Benoît Debie và Gaspar Noé',
      scene:
        'Phần mở đầu: máy trôi qua khu nhà, con hẻm và hộp đêm, liên tục xoay quanh trục, lật ngược, không lúc nào đứng thăng bằng.',
      why: 'Phim kể ngược thời gian và bắt đầu ở điểm hỗn loạn nhất. Cú roll không dứt khiến người xem mất phương hướng và buồn nôn đúng như ý đồ của Noé.',
    },
    {
      film: 'The Dark Knight',
      year: 2008,
      director: 'Christopher Nolan',
      craft: 'Quay phim: Wally Pfister',
      scene:
        'Joker bị treo ngược bên ngoài toà nhà, đối diện Batman. Máy chậm rãi xoay 180° cho tới khi gương mặt hắn thẳng đứng trong khung.',
      why: 'Kẻ đang bị treo ngược lại là người trông bình thường, còn cả thành phố sau lưng hắn bị lật. Hình ảnh khớp với lời hắn nói về việc đẩy Gotham vào điên loạn.',
    },
    {
      film: 'Inception',
      year: 2010,
      director: 'Christopher Nolan',
      craft: 'Quay phim: Wally Pfister',
      scene:
        'Arthur đánh nhau với các tay súng trong hành lang khách sạn đang quay tròn, cả hai bên chạy lên tường và rơi lên trần.',
      why: 'Hành lang dài khoảng 30 m được dựng thật trong lồng xoay. Khi máy khoá theo bối cảnh thì người lăn quanh khung; khi máy đứng ngoài thì cả hành lang lộn vòng.',
    },
    {
      film: 'Black Panther',
      year: 2018,
      director: 'Ryan Coogler',
      craft: 'Quay phim: Rachel Morrison',
      scene:
        'Killmonger bước vào phòng ngai sau khi đoạt ngôi. Khung hình bắt đầu lộn ngược, xoay 180° theo bước chân hắn cho tới khi thẳng lại lúc hắn ngồi lên ngai.',
      why: 'Wakanda vừa bị lật úp đúng nghĩa đen. Khi khung hình trở lại thăng bằng, trật tự mới đã an vị và đó là trật tự của kẻ soán ngôi.',
    },
  ],
  history:
    'Chân máy và đầu máy cổ điển chỉ có hai trục, nên trong mấy chục năm đầu của điện ảnh, khung hình chỉ xoay khi chính vật mang máy xoay. Các phim không chiến cuối thập niên 1920 như Wings (1927) gắn máy lên thân máy bay, để đường chân trời nghiêng lật theo từng cú nhào. Phong trào [[german-expressionism|Biểu hiện Đức]] thì ưa khung nghiêng cố định, thứ về sau gọi là Dutch angle.\n\nHướng thứ hai là xoay cả bối cảnh. Năm 1951, Stanley Donen cho dựng căn phòng của Fred Astaire trong một lồng thép quay, máy bắt chặt vào phòng. [[stanley-kubrick|Stanley Kubrick]] đẩy ý tưởng lên quy mô công nghiệp trong 2001: A Space Odyssey (1968) với bộ ly tâm đường kính khoảng 11,6 m do hãng Vickers-Armstrongs chế tạo. Phim kinh dị thập niên 1980 như A Nightmare on Elm Street (1984) dùng phòng xoay để máu chảy ngược lên trần, và [[christopher-nolan|Christopher Nolan]] trở lại đúng kỹ thuật cơ khí đó cho hành lang của Inception (2010).\n\nTừ thập niên 1990, đầu remote ba trục gắn trên cần cẩu cho phép roll chính xác giữa một cú máy đang bay. Sau 2013, gimbal điện tử và drone FPV khiến barrel roll thành việc ai cũng làm được, còn cảm biến độ phân giải cao cho phép xoay khung ở hậu kỳ. Cú roll chậm 180° trở thành một tín hiệu quen thuộc của phim bom tấn những năm 2010 để nói "thế giới đã đảo lộn".',
  milestones: [
    { year: '1927', text: 'Wings gắn máy quay lên máy bay, đường chân trời lộn theo thân máy bay.' },
    { year: '1951', text: 'Royal Wedding: Fred Astaire nhảy trên tường và trần trong căn phòng xoay, máy khoá cứng vào phòng.' },
    { year: '1968', text: '2001: A Space Odyssey dùng bối cảnh xoay và bộ ly tâm khổng lồ để dựng thế giới không trọng lực.' },
    { year: '1984', text: 'A Nightmare on Elm Street dùng phòng xoay cho các cảnh giết người trái trọng lực.' },
    { year: '2002', text: 'Irréversible lấy cú roll liên tục làm ngôn ngữ chính cho phần mở đầu.' },
    { year: '2010', text: 'Inception dựng hành lang khách sạn xoay thật thay vì dùng CGI.' },
    { year: '2010s', text: 'Gimbal có chế độ roll 360° và drone FPV phổ cập barrel roll cho mọi cỡ đoàn phim.' },
  ],
  artistry:
    'Pan và tilt bắt chước cử động của cổ; roll thì không, vì con người hầu như không bao giờ nghiêng đầu quá vài chục độ. Chính vì nằm ngoài kinh nghiệm thị giác thường ngày, cú roll tác động thẳng vào cảm giác thăng bằng, vào cơ thể trước khi vào lý trí. Kubrick dùng nó với sự điềm tĩnh lạnh lùng để mô tả một môi trường mà con người chưa thuộc về; Noé dùng nó như một đòn tấn công người xem.\n\nGiới hạn của kỹ thuật cũng nằm ở đó: nó quá mạnh để dùng nhiều. Cú lật 180° kiểu "thế giới đảo ngược" giờ xuất hiện dày trong phim siêu anh hùng và phim truyền hình đến mức thành ẩn dụ viết sẵn, khán giả đọc ra ý nghĩa trước khi kịp cảm thấy gì. Phiên bản được giới làm nghề nể nhất vẫn là bối cảnh xoay với máy khoá cứng, nơi khung hình không hề cử động và phép màu nằm hoàn toàn ở vũ đạo và cơ khí.',
  ratings: { difficulty: 4, impact: 4, ubiquity: 2, cost: 4 },
  moods: ['unease', 'chaos', 'dreamlike', 'subjectivity', 'power'],
  related: [
    { id: 'dutch-angle', note: 'Kết quả tĩnh của roll: khung bị khoá ở một góc nghiêng cố định thay vì xoay theo thời gian.' },
    { id: 'pan', note: 'Trục thứ nhất của đầu máy: xoay ngang quanh trục đứng.' },
    { id: 'tilt', note: 'Trục thứ hai: ngước và chúc quanh trục ngang. Roll là trục thứ ba, hiếm dùng nhất.' },
    { id: 'drone-shot', note: 'Drone FPV không tự cân bằng đường chân trời nên lộn vòng là động tác tự nhiên của nó.' },
    { id: 'point-of-view', note: 'Roll thường gắn với góc nhìn chủ quan của người đang ngã, say hoặc ngồi trong phương tiện lật.' },
    { id: 'invisible-cut', note: 'Nửa vòng xoay cuối cú máy này nối với nửa vòng đầu cú máy sau che được chỗ cắt.' },
  ],
  references: [
    { title: 'The Making of Kubrick\'s 2001', author: 'Jerome Agel (biên tập)', year: 1970, kind: 'book', note: 'Tư liệu về bộ ly tâm và các bối cảnh xoay.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Dutch angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Dutch_angle', note: 'Về khung nghiêng cố định, trạng thái tĩnh của trục roll.' },
  ],
} satisfies Technique;
