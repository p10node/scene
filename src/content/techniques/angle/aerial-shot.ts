import type { Technique } from '../../types';

export default {
  id: 'aerial-shot',
  category: 'angle',
  name: 'Aerial Shot',
  nameVi: 'Cảnh quay trên không',
  aliases: ['Helicopter shot', 'Air-to-air shot', 'Flycam', 'Cảnh quay từ trên cao'],
  tagline: 'Máy quay rời mặt đất trên máy bay, trực thăng hay drone: thành phố thu nhỏ thành bản đồ, con người thành những chấm di động.',
  definition:
    'Aerial shot là cú máy quay từ một phương tiện bay: khinh khí cầu, máy bay, trực thăng, ngày nay phổ biến nhất là drone. Máy thường ở độ cao từ vài chục đến vài trăm mét, nhìn chếch xuống hoặc thẳng xuống, cho thấy địa hình, thành phố, con đường, đoàn người ở quy mô mà không vị trí nào trên mặt đất có được. Nó hầu như luôn đi kèm chuyển động: bay theo, bay vòng, bay tới, nên nằm ở giao điểm giữa góc máy và chuyển động máy.\n\nAerial khác [[crane-shot|cảnh cẩu]], vốn bị giới hạn ở tầm với của cánh tay cẩu, và khác [[overhead-shot|góc nhìn từ trên xuống]], vốn chỉ định hướng ống kính thẳng đứng chứ không nói máy đặt ở đâu. [[drone-shot|Drone]] là một cách thực hiện aerial shot với ngôn ngữ riêng: bay thấp, sát vật thể, chuyển từ mặt đất lên trời trong một cú máy.',
  purpose: [
    'Thiết lập quy mô và địa lý: khán giả hiểu ngay con đường dài bao nhiêu, thành phố rộng thế nào, nhân vật cách xa mọi thứ đến đâu.',
    'Tạo cảm giác choáng ngợp: thiên nhiên và đô thị nhìn từ trên cao gợi vẻ hùng vĩ mà mắt người hiếm khi thấy.',
    'Đặt nhân vật vào thân phận nhỏ bé: từ trên không, con người chỉ là một chấm giữa địa hình, gợi cô độc hoặc vô nghĩa.',
    'Tạo góc nhìn quyền năng hoặc giám sát: cái nhìn của thần linh, thiên thần, hay của kẻ đang theo dõi.',
    'Ghi lại hành động trên không: không chiến, máy bay, nhảy dù chỉ có thể quay từ một phương tiện bay khác.',
  ],
  whenToUse: [
    'Mở phim hoặc mở một chương, để giới thiệu thế giới câu chuyện.',
    'Cảnh hành trình: xe chạy trên đường núi, đoàn người vượt sa mạc.',
    'Cảnh chiến tranh, rượt đuổi, không chiến.',
    'Khoảnh khắc cần nhấn sự cô độc hay nhỏ bé của nhân vật giữa thiên nhiên.',
    'Không nên chèn cảnh drone chỉ vì đẹp: cảnh trên không không gắn với câu chuyện làm phim giống video du lịch.',
  ],
  howTo: [
    'Chọn phương tiện theo cú máy: drone cho độ cao thấp và cú bay sát vật thể; trực thăng gắn gimbal ngoài thân cho độ cao lớn, tốc độ cao, máy và ống kính nặng; máy bay cho cảnh không chiến.',
    'Xin phép bay sớm: hầu hết các nước quản lý chặt không phận, có vùng cấm bay quanh sân bay, khu quân sự, khu đông dân. Đưa thời gian xin phép vào lịch sản xuất.',
    'Lên kế hoạch đường bay với phi công và người điều khiển máy quay: điểm bắt đầu, độ cao, tốc độ, hướng mặt trời.',
    'Ống kính: góc rộng 18–35mm (Super 35) cho địa hình bao quát; ống zoom tele trên gimbal trực thăng để bám theo xe hoặc người từ xa mà không làm phiền chủ thể.',
    'Quay vào giờ có bóng đổ dài, sáng sớm hoặc chiều muộn, để địa hình có khối; ánh sáng giữa trưa làm mặt đất phẳng lì.',
    'Giữ chuyển động chậm, đều và có mục đích: bay tới chủ thể, bay vòng quanh, hoặc nâng lên để lộ không gian.',
    'Ít tiền: drone dân dụng quay 4K ở chế độ màu log; quay dư khung để ổn định và cắt cúp ở hậu kỳ.',
  ],
  pitfalls: [
    'Cảnh trên không đẹp nhưng không nối với nhân vật, làm phim mất nhịp. Gắn cú bay với một hành động hoặc một ý nghĩa.',
    'Chuyển động quá nhanh hoặc rung, phá vỡ cảm giác bay lượn. Bay chậm hơn bạn nghĩ.',
    'Bóng của trực thăng hoặc drone lọt vào khung khi bay với mặt trời sau lưng. Kiểm tra hướng nắng trước khi cất cánh.',
    'Vi phạm quy định bay hoặc bay trên đám đông: rủi ro pháp lý và an toàn lớn hơn mọi giá trị hình ảnh.',
  ],
  specs: [
    { label: 'Độ cao', value: 'Vài chục đến vài trăm mét' },
    { label: 'Ống kính', value: '18–35mm, hoặc zoom tele trên gimbal' },
    { label: 'Thiết bị', value: 'Drone, trực thăng gắn gimbal, máy bay' },
    { label: 'Ê-kíp', value: 'Phi công, người điều khiển máy quay, người giám sát an toàn' },
  ],
  variants: [
    {
      name: 'Trực thăng',
      text: 'Cách làm chủ đạo trong nhiều thập kỷ: bay cao, nhanh, mang được máy lớn, nhưng tốn kém, ồn và cần phi công chuyên nghiệp.',
    },
    {
      name: 'Air-to-air',
      text: 'Máy quay trên một máy bay ghi hình một máy bay khác, dùng cho cảnh không chiến và phim hàng không.',
    },
    {
      name: 'Drone',
      text: 'Rẻ, linh hoạt, bay thấp và sát vật thể; trở nên phổ biến ở mọi cấp sản xuất từ thập niên 2010.',
    },
    {
      name: 'Cảnh nhìn thẳng xuống',
      text: 'Máy nhìn thẳng đứng xuống mặt đất từ trên cao, biến cảnh vật thành bản đồ hoặc hoa văn.',
    },
  ],
  examples: [
    {
      film: 'Wings',
      year: 1927,
      director: 'William A. Wellman',
      craft: 'Quay phim: Harry Perry',
      scene:
        'Những trận không chiến trên chiến trường Pháp thời Thế chiến thứ nhất. Máy quay gắn trên máy bay ghi lại các phi cơ thật lượn, bắn, lao xuống giữa những đám mây.',
      why: 'Wellman, từng là phi công thời chiến, đòi quay trên không thật thay vì dùng mô hình. Cảm giác tốc độ và độ cao chân thực làm nên sức hút của phim, tác phẩm đoạt giải phim hay nhất tại lễ Oscar đầu tiên.',
    },
    {
      film: 'The Sound of Music',
      year: 1965,
      director: 'Robert Wise',
      craft: 'Quay phim: Ted D. McCord',
      scene:
        'Mở phim, máy bay từ trên những đỉnh núi phủ tuyết của dãy Alps, qua hồ, rừng, đồng cỏ, rồi hạ dần xuống ngọn đồi nơi Maria đang xoay tròn và cất tiếng hát.',
      why: 'Cú bay dài nối thiên nhiên hùng vĩ với một con người nhỏ bé đang hát, biến cảnh thiết lập thành lời tuyên bố về tinh thần tự do của nhân vật.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Vittorio Storaro',
      scene:
        'Đoàn trực thăng của Kilgore bay qua biển, mở loa phát bản Ride of the Valkyries của Wagner, rồi tấn công một ngôi làng ven biển. Máy quay từ trên không và từ những trực thăng bay cùng đội hình.',
      why: 'Góc nhìn trên không khiến cuộc tấn công vừa hùng tráng vừa đáng sợ: khán giả bị cuốn vào sự phấn khích của đội hình bay, rồi chứng kiến sức tàn phá của nó dưới mặt đất.',
    },
    {
      film: 'Wings of Desire',
      year: 1987,
      director: 'Wim Wenders',
      craft: 'Quay phim: Henri Alekan',
      scene:
        'Hai thiên thần Damiel và Cassiel dõi theo Tây Berlin. Máy bay lượn trên mái nhà, đường phố, sân trong, rồi hạ xuống để nghe ý nghĩ của những người dân bình thường.',
      why: 'Cảnh trên không ở đây không để thiết lập địa điểm mà là góc nhìn của thiên thần: quan sát, thấu hiểu nhưng không thể chạm vào. Phim giữ đen trắng cho cái nhìn ấy và chỉ chuyển sang màu khi Damiel trở thành người.',
    },
    {
      film: 'Dunkirk',
      year: 2017,
      director: 'Christopher Nolan',
      craft: 'Quay phim: Hoyte van Hoytema',
      scene:
        'Phi công Farrier lái chiếc Spitfire đuổi theo máy bay Đức trên eo biển Manche. Máy quay IMAX gắn trên máy bay thật và trên máy bay quay song hành ghi lại cuộc không chiến.',
      why: 'Bầu trời và mặt biển rộng mở ở định dạng IMAX tương phản với sự chật chội trên bãi biển. Tuyến trên không là một trong ba tuyến thời gian của phim, nên độ cao của nó cũng là một nhịp kể riêng.',
    },
  ],
  history:
    'Ảnh chụp từ trên không có trước điện ảnh: năm 1858, nhiếp ảnh gia Nadar chụp Paris từ một khinh khí cầu. Khi máy quay phim ra đời, các nhà làm phim sớm mang nó lên khinh khí cầu và máy bay. Thế chiến thứ nhất thúc đẩy kỹ thuật quay chụp từ máy bay cho mục đích trinh sát, và sau chiến tranh Hollywood tận dụng cả phi công lẫn kinh nghiệm đó. Wings (1927) của William A. Wellman và Hell\'s Angels (1930) của Howard Hughes dựng những cảnh không chiến với máy bay thật, với cái giá có cả những tai nạn chết người khi quay Hell\'s Angels.\n\nTrực thăng thay đổi cảnh quay trên không từ thập niên 1950 và 1960: nó có thể bay chậm, lơ lửng, hạ thấp. Các giá đỡ chống rung gắn ngoài thân trực thăng cho phép dùng máy và ống kính lớn mà hình vẫn ổn định. Những cú mở phim như The Sound of Music (1965) hay The Shining (1980) trở thành mẫu mực của cảnh thiết lập từ trên không.\n\nTừ thập niên 2000, gimbal con quay hồi chuyển điều khiển từ xa như Cineflex cho hình ảnh ổn định hơn nữa; loạt phim tài liệu Planet Earth (2006) của BBC dùng nó để quay động vật hoang dã từ trực thăng ở khoảng cách đủ xa để không làm chúng hoảng sợ. Thập niên 2010, drone mang máy quay chất lượng cao làm cảnh trên không rẻ hơn rất nhiều, đưa nó tới phim độc lập, video ca nhạc và truyền hình. Vì quá dễ có, cảnh drone giờ dễ thành sáo, trong khi những đạo diễn như [[christopher-nolan|Christopher Nolan]] vẫn trở lại với máy bay thật để có cảm giác vật lý chân thực.',
  milestones: [
    { year: '1858', text: 'Nadar chụp Paris từ khinh khí cầu, thường được ghi nhận là bức ảnh chụp từ trên không đầu tiên.' },
    { year: '1927', text: 'Wings dựng cảnh không chiến bằng máy quay gắn trên máy bay thật và đoạt giải phim hay nhất tại lễ Oscar đầu tiên.' },
    { year: '1930', text: 'Hell\'s Angels của Howard Hughes dàn dựng không chiến ở quy mô lớn, kèm những tai nạn chết người trong quá trình quay.' },
    { year: '1965', text: 'The Sound of Music mở bằng cú bay trực thăng qua dãy Alps tới ngọn đồi của Maria.' },
    { year: '2006', text: 'Planet Earth của BBC dùng gimbal Cineflex trên trực thăng để quay động vật hoang dã từ xa.' },
    { year: '2010s', text: 'Drone mang máy quay chất lượng cao làm cảnh trên không trở nên phổ biến ở mọi cấp sản xuất.' },
  ],
  artistry:
    'Cảnh quay trên không mang theo một quan điểm: nhìn từ trên cao là nhìn với khoảng cách, đôi khi với quyền năng. Wenders dùng nó cho ánh mắt của thiên thần, Kubrick cho ánh mắt rình rập phía sau chiếc xe nhỏ trong The Shining, Coppola cho sự phấn khích nguy hiểm của sức mạnh quân sự. Khi gắn với một góc nhìn như vậy, cảnh trên không không chỉ đẹp mà còn có nghĩa.\n\nDrone đã dân chủ hoá kỹ thuật này và đồng thời làm nó mất giá. Cảnh bay qua thành phố hay bãi biển vào giờ vàng có mặt trong vô số video, và khán giả bắt đầu đọc nó như dấu hiệu của quảng cáo du lịch hơn là của điện ảnh. Cảnh drone chèn vào chỉ để phim trông hoành tráng thường bị xem là dấu hiệu của sự lười biếng hình ảnh. Cảnh trên không vẫn mạnh khi nó trả lời được câu hỏi ai đang nhìn từ trên đó, và khi phim biết dành nó cho khoảnh khắc mà chỉ độ cao mới nói được.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 4 },
  moods: ['awe', 'isolation', 'objectivity', 'power'],
  related: [
    { id: 'drone-shot', note: 'Cách thực hiện phổ biến nhất ngày nay, với ngôn ngữ riêng: bay thấp, sát vật thể, chuyển từ đất lên trời.' },
    { id: 'crane-shot', note: 'Cùng đưa máy lên cao nhưng bị giới hạn ở tầm với cánh tay cẩu, đổi lại chính xác và lặp lại được.' },
    { id: 'overhead-shot', note: 'Cảnh trên không nhìn thẳng xuống là góc từ trên xuống ở quy mô lớn.' },
    { id: 'establishing-shot', note: 'Cảnh trên không là cách quen thuộc để thiết lập thành phố, núi non hay một hành trình.' },
    { id: 'extreme-wide-shot', note: 'Phần lớn cảnh trên không ở cỡ đại cảnh, con người chỉ là chấm nhỏ.' },
    { id: 'high-angle', note: 'Ở quy mô nhỏ hơn, góc cao cũng đặt khán giả nhìn xuống nhân vật.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Wings (1927 film)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Wings_(1927_film)' },
    { title: 'Aerial photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Aerial_photography' },
  ],
} satisfies Technique;
