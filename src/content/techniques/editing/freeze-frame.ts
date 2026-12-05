import type { Technique } from '../../types';

export default {
  id: 'freeze-frame',
  category: 'editing',
  name: 'Freeze Frame',
  nameVi: 'Dừng hình',
  aliases: ['Freeze-frame shot', 'Hold frame', 'Stop frame', 'Arrêt sur image'],
  tagline: 'Chuyển động đột ngột dừng lại, nhân vật đông cứng giữa bước chạy, và phim biến khoảnh khắc ấy thành một bức ảnh không ai quên.',
  definition:
    'Freeze frame (dừng hình) là hiệu ứng làm chuyển động trên màn ảnh dừng hẳn: một khung hình được lặp lại liên tục trong nhiều giây, trong khi phim vẫn chạy và âm thanh, nhạc hay lời dẫn có thể tiếp tục. Thời phim nhựa, phòng lab in đi in lại cùng một khung trên máy in quang học; ngày nay phần mềm dựng chỉ cần giữ một frame (hold frame).\n\nKhác với [[slow-motion|quay chậm]], vốn kéo giãn chuyển động nhưng vẫn để nó diễn ra, dừng hình cắt đứt dòng thời gian của thế giới trong phim. Khác với việc chèn một bức ảnh tĩnh, dừng hình xuất phát từ chính cú máy đang chạy nên khán giả cảm nhận rõ sự ngắt quãng. Nó có thể kết thúc một bộ phim, giới thiệu nhân vật kèm tên chữ, hoặc nhấn một khoảnh khắc giữa chừng rồi cho hình chạy tiếp.',
  purpose: [
    'Bất tử hoá một khoảnh khắc: hình đông cứng trở thành bức chân dung cuối cùng của nhân vật, ở lại trong trí nhớ khán giả lâu hơn mọi cảnh động.',
    'Kết mà không kết: dừng hình cuối phim treo số phận nhân vật lơ lửng, khán giả biết điều gì sắp tới nhưng không phải chứng kiến nó.',
    'Trao quyền dừng thời gian cho người kể chuyện: trong phim có lời dẫn, dừng hình như một ngón tay chỉ "đây, người này, khoảnh khắc này" để giới thiệu hay bình luận.',
    'Tạo khoảng suy ngẫm: khi chuyển động dừng, khán giả rời khỏi dòng sự kiện và nhìn khoảnh khắc như một hình ảnh có nghĩa.',
    'Gây hài hoặc nhấn nhịp: dừng hình đúng lúc một biểu cảm lố hay một cú ngã biến nó thành điểm nhịp hài.',
  ],
  whenToUse: [
    'Kết phim khi số phận nhân vật đã rõ nhưng bạn không muốn trình diễn nó.',
    'Giới thiệu dàn nhân vật bằng lời dẫn và tên chữ trong phim có giọng kể mạnh.',
    'Khoảnh khắc ngoặt mà lời dẫn cần bình luận trước khi câu chuyện tiếp tục.',
    'Phim mang chất hồi ký, ký ức, nơi một khoảnh khắc được nhìn lại như một tấm ảnh cũ.',
    'Không nên dùng làm kết phim chỉ vì không biết kết thế nào: dừng hình cuối phim thành sáo khi thiếu một hình ảnh thật sự đắt.',
  ],
  howTo: [
    'Nghĩ tới khung dừng ngay khi quay: nếu định dừng, cho cú máy có một khoảnh khắc biểu cảm rõ và bố cục tự đứng được như một bức ảnh tĩnh.',
    'Với khoảnh khắc chuyển động mạnh, quay với góc màn trập hẹp (90–180 độ, hoặc hẹp hơn) để frame dừng không bị nhoè.',
    'Ở bàn dựng, duyệt từng frame quanh khoảnh khắc và chọn frame có biểu cảm và độ nét tốt nhất; lệch 1–2 frame có thể đổi hẳn nghĩa của một gương mặt.',
    'Tạo hold frame (Frame Hold trong Premiere, Freeze Frame trong Resolve) và quyết định độ dài: 1–2 giây cho nhấn nhịp, 3–6 giây cho giới thiệu nhân vật có tên chữ, kéo tới hết phần chữ chạy nếu là kết phim.',
    'Xử lý chuyển tiếp: dừng cứng tức thì cho cú sốc; hoặc giảm tốc vài frame trước khi dừng (speed ramp) cho cảm giác mềm hơn.',
    'Gia công hình dừng nếu cần: phóng to chậm vào chủ thể, đổi màu sang sepia hay đen trắng, thêm hạt phim để hình đọc như ảnh chụp.',
    'Thiết kế âm thanh: để tiếng của thế giới phim tiếp diễn dưới hình dừng tạo cảm giác bất an; cắt hết tiếng chỉ giữ nhạc hay lời dẫn để tạo khoảng lặng.',
  ],
  pitfalls: [
    'Frame dừng bị nhoè chuyển động hoặc mắt nhân vật nhắm dở; chọn lại frame hoặc quay lại với màn trập hẹp hơn.',
    'Hình dừng trông đột nhiên phẳng và chết vì mất hạt nhiễu chuyển động; phủ một lớp hạt động lên trên để hình vẫn thở.',
    'Dùng dừng hình giới thiệu nhân vật quá nhiều lần, nhịp phim bị ngắt liên tục; giới hạn cho nhân vật chính hoặc gói vào một đoạn mở đầu.',
    'Kết phim bằng dừng hình mà khoảnh khắc không đủ sức nặng: khán giả cảm thấy phim bị cắt cụt thay vì treo lơ lửng.',
  ],
  specs: [
    { label: 'Thời lượng giữ hình', value: '1–2 giây (nhấn), 3–6 giây (giới thiệu), dài hơn khi kết phim' },
    { label: 'Màn trập khi quay', value: '90–180 độ để frame dừng đủ nét' },
    { label: 'Thao tác hậu kỳ', value: 'Frame Hold (Premiere), Freeze Frame (Resolve)' },
    { label: 'Thời phim nhựa', value: 'In lặp một khung bằng máy in quang học, 24 lần cho mỗi giây' },
  ],
  variants: [
    {
      name: 'Dừng hình kết phim',
      text: 'Hình cuối cùng đông cứng và giữ nguyên tới khi chữ chạy hoặc màn hình tắt. Treo số phận nhân vật, kiểu của The 400 Blows và Butch Cassidy and the Sundance Kid.',
    },
    {
      name: 'Dừng hình giới thiệu',
      text: 'Hình dừng trên một nhân vật kèm tên chữ hoặc lời dẫn, rồi chạy tiếp. Phổ biến trong phim tội phạm và hài có giọng kể mạnh như Trainspotting.',
    },
    {
      name: 'Dừng giữa chừng',
      text: 'Hình dừng một nhịp để lời dẫn bình luận rồi tiếp tục, như trong Goodfellas. Biến người kể thành người điều khiển cuộn phim.',
    },
    {
      name: 'Dừng hình kèm biến đổi',
      text: 'Hình dừng rồi được phóng to, đổi màu sepia hay chuyển sang trắng, làm rõ rằng khoảnh khắc đã thành ký ức hay huyền thoại.',
    },
  ],
  examples: [
    {
      film: 'It\'s a Wonderful Life',
      year: 1946,
      director: 'Frank Capra',
      scene:
        'Các thiên thần xem lại cuộc đời George Bailey để chuẩn bị cho Clarence xuống trần. Lần đầu George trưởng thành xuất hiện, hình dừng lại trên gương mặt anh để Clarence nhìn kỹ người mình sắp phải cứu.',
      why: 'Dừng hình được giải thích ngay trong truyện: các thiên thần là người xem và có quyền dừng phim. Thủ pháp biến khán giả thành đồng loã với họ, cùng chăm chú nhìn một con người trước khi câu chuyện chính bắt đầu.',
    },
    {
      film: 'The 400 Blows',
      year: 1959,
      director: 'François Truffaut',
      craft: 'Dựng phim: Marie-Josèphe Yoyotte',
      scene:
        'Antoine trốn khỏi trại giáo dưỡng, chạy một mạch qua đồng quê tới bờ biển mà cậu chưa từng thấy. Cậu lội xuống mép nước, quay lại nhìn thẳng vào máy, và hình dừng lại, phóng to dần vào gương mặt.',
      why: 'Một trong những cú dừng hình nổi tiếng nhất lịch sử điện ảnh không trả lời câu hỏi Antoine sẽ đi đâu. Nó giữ cậu mãi ở ngưỡng giữa tự do và bế tắc, và ánh nhìn thẳng vào máy biến câu hỏi ấy thành của khán giả.',
    },
    {
      film: 'Charulata',
      year: 1964,
      director: 'Satyajit Ray',
      scene:
        'Cảnh kết: sau khi cuộc hôn nhân rạn vỡ, Bhupati trở về nhà; anh và Charu đưa tay về phía nhau. Ngay trước khi hai bàn tay chạm nhau, hình dừng lại thành một chuỗi khung tĩnh.',
      why: 'Ray không cho hai bàn tay chạm nhau: cuộc hôn nhân bị treo ở khoảnh khắc có thể hàn gắn mà cũng có thể không bao giờ. Dừng hình biến cái kết thành một câu hỏi để khán giả mang về.',
    },
    {
      film: 'Butch Cassidy and the Sundance Kid',
      year: 1969,
      director: 'George Roy Hill',
      scene:
        'Bị quân đội bao vây ở Bolivia, hai tên cướp bị thương lao ra khỏi chỗ nấp, súng trong tay. Hình dừng lại khi họ vừa xông ra, ngả dần sang tông nâu sepia, trong khi tiếng súng vẫn vang lên.',
      why: 'Khán giả biết họ sẽ chết nhưng không phải nhìn họ ngã xuống. Dừng hình giữ hai nhân vật trong tư thế huyền thoại, và màu sepia gói họ vào một tấm ảnh cũ của miền Tây đã khép lại.',
    },
    {
      film: 'Gallipoli',
      year: 1981,
      director: 'Peter Weir',
      scene:
        'Archy, chàng chạy nước rút trẻ tuổi, nhận lệnh xung phong ra khỏi chiến hào. Anh lao về phía súng máy, và hình dừng lại đúng lúc thân người anh bật ngửa vì trúng đạn.',
      why: 'Phim kết trên một hình ảnh vừa là cái chết vừa như một bước chạy không bao giờ chạm đích, nối với giấc mơ điền kinh của nhân vật. Nhiều người xem liên tưởng tới bức ảnh người lính ngã xuống nổi tiếng của Robert Capa.',
    },
    {
      film: 'Goodfellas',
      year: 1990,
      director: 'Martin Scorsese',
      craft: 'Dựng phim: Thelma Schoonmaker',
      scene:
        'Mở phim: Henry đứng nhìn cốp xe nơi Tommy và Jimmy vừa kết liễu một gã rồi đóng nắp cốp lại. Hình dừng trên gương mặt anh khi lời dẫn vang lên: từ khi còn nhớ được, anh đã luôn muốn làm gangster.',
      why: 'Dừng hình trao quyền kể cho Henry: anh dừng câu chuyện như dừng một cuộn băng để giải thích với khán giả. Suốt phim, dừng hình là dấu nhấn của giọng kể, biến bạo lực thành một hồi ức được bình luận.',
    },
    {
      film: 'City of God',
      year: 2002,
      director: 'Fernando Meirelles, Kátia Lund',
      craft: 'Quay phim: César Charlone; dựng phim: Daniel Rezende',
      scene:
        'Rocket, cậu bé lớn lên trong khu ổ chuột Cidade de Deus ở Rio de Janeiro, mơ trở thành nhiếp ảnh gia. Nhiều khoảnh khắc được dừng hình kèm tiếng màn trập máy ảnh, như khi Rocket chụp băng nhóm của Li\'l Zé, và trong đoạn kết, khi cậu chụp lại đám cảnh sát nhận tiền của Li\'l Zé, rồi thi thể của chính hắn.',
      why: 'Mỗi lần dừng hình là một tấm ảnh Rocket vừa bấm: hình đông cứng trùng với điểm nhìn qua ống kính của người kể chuyện. Thủ pháp nối giọng kể với chiếc máy ảnh, thứ duy nhất cho Rocket một lối thoát khỏi vòng bạo lực mà bạn bè cậu không thoát được.',
    },
  ],
  history:
    'Dừng hình là kỹ thuật của phòng lab trước khi là kỹ thuật kể chuyện. Để màn ảnh đứng yên trong khi máy chiếu vẫn chạy, máy in quang học phải in lặp cùng một khung hai mươi bốn lần cho mỗi giây hình dừng. Champagne (1928) của Hitchcock thường được nhắc là một trong những ví dụ sớm nhất được biết đến; It\'s a Wonderful Life (1946) của Frank Capra là một ví dụ nổi tiếng thời cổ điển, khi chính các thiên thần trong truyện "dừng phim" để nhìn George Bailey.\n\nKhoảnh khắc biến dừng hình thành ngôn ngữ là cảnh kết của The 400 Blows (1959). Truffaut dừng trên gương mặt Antoine và phóng to dần, để lại một kết thúc mở mà điện ảnh cổ điển hiếm khi dám làm. [[french-new-wave|Làn sóng mới Pháp]] tiếp tục dùng nó như một dấu câu tự do: trong Jules and Jim (1962), Truffaut nhiều lần dừng hình trên gương mặt Catherine như chụp lại các biểu cảm của cô. Ở Ấn Độ, Satyajit Ray kết Charulata (1964) bằng chuỗi hình dừng trên hai bàn tay sắp chạm nhau.\n\nCuối thập niên 1960 tới đầu thập niên 1980, dừng hình kết phim trở thành mốt: Butch Cassidy and the Sundance Kid (1969), Gallipoli (1981) và nhiều phim khác khép lại trên một hình đông cứng. Thập niên 1990, [[martin-scorsese|Martin Scorsese]] và [[thelma-schoonmaker|Thelma Schoonmaker]] trong Goodfellas (1990), rồi Danny Boyle trong Trainspotting (1996), biến dừng hình thành công cụ của giọng kể: dừng để giới thiệu, để bình luận, để lời dẫn chen vào. Truyền hình và quảng cáo nhanh chóng sao chép, tới mức dừng hình kèm câu "chắc bạn đang thắc mắc sao tôi lại ở đây" đã thành một câu đùa quen thuộc trên mạng.',
  milestones: [
    { year: '1928', text: 'Champagne của Hitchcock thường được nhắc là một trong những phim sớm nhất được biết đến có dừng hình.' },
    { year: '1946', text: 'It\'s a Wonderful Life dừng hình trên gương mặt George Bailey, thủ pháp được giải thích ngay trong truyện.' },
    { year: '1959', text: 'The 400 Blows kết bằng dừng hình trên gương mặt Antoine, mở ra kiểu kết lửng của điện ảnh hiện đại.' },
    { year: '1964', text: 'Charulata của Satyajit Ray kết bằng chuỗi hình dừng trên hai bàn tay sắp chạm nhau.' },
    { year: '1969', text: 'Butch Cassidy and the Sundance Kid kết bằng hình dừng ngả sang sepia.' },
    { year: '1990', text: 'Goodfellas biến dừng hình thành dấu nhấn của giọng kể, gắn với lời dẫn của nhân vật.' },
    { year: '1996', text: 'Trainspotting giới thiệu nhân vật bằng dừng hình kèm tên chữ, một phong cách bị sao chép rộng rãi.' },
  ],
  artistry:
    'Dừng hình chạm vào bản chất của điện ảnh: phim là chuỗi ảnh tĩnh tạo ảo giác chuyển động, và dừng hình lật ngược ảo giác ấy, trả hình về lại thành ảnh chụp. Vì thế nó mang sức nặng gần như siêu hình: nó nói về thời gian, sự sống và cái chết. Cảnh kết The 400 Blows được nhắc tới nhiều nhất chính vì nó không giải quyết gì, chỉ giữ lại một câu hỏi trong ánh mắt.\n\nNhưng hiếm kỹ thuật nào thành sáo nhanh như dừng hình kết phim. Tới thập niên 1980, nó đã thành công thức kết của phim truyền hình và phim hài tuổi teen, kèm nhạc vui và chữ chạy. Dừng hình giới thiệu nhân vật kiểu Trainspotting cũng nhanh chóng thành công thức của phim tội phạm hài. Giá trị của dừng hình nằm ở việc chọn frame: khi khoảnh khắc được giữ lại đủ sức tự đứng như một bức ảnh, như Archy trong Gallipoli hay chiếc xe giữa trời trong Thelma & Louise, nó vượt khỏi công thức.',
  ratings: { difficulty: 1, impact: 4, ubiquity: 3, cost: 1 },
  moods: ['revelation', 'nostalgia', 'melancholy', 'comedy'],
  related: [
    { id: 'slow-motion', note: 'Quay chậm kéo giãn chuyển động; dừng hình là điểm tận cùng của quay chậm, khi chuyển động dừng hẳn.' },
    { id: 'step-printing', note: 'Cùng là thao tác in lặp khung trên máy in quang học, nhưng step printing lặp từng khung để tạo chuyển động giật.' },
    { id: 'voice-over', note: 'Dừng hình hiện đại thường đi kèm lời dẫn: người kể dừng câu chuyện để bình luận.' },
    { id: 'speed-ramping', note: 'Giảm tốc dần trước khi dừng là một cách vào dừng hình mềm hơn.' },
    { id: 'direct-address', note: 'Nhiều cú dừng hình kinh điển rơi đúng lúc nhân vật nhìn thẳng vào máy, như kết The 400 Blows.' },
    { id: 'fade', note: 'Dừng hình kết phim thường được nối với fade về đen hoặc về trắng để khép hẳn câu chuyện.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Freeze-frame shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Freeze-frame_shot' },
  ],
} satisfies Technique;
