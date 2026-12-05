import type { Technique } from '../../types';

export default {
  id: 'drone-shot',
  category: 'movement',
  name: 'Drone Shot',
  nameVi: 'Cảnh quay flycam',
  aliases: ['Flycam', 'Aerial drone shot', 'UAV shot', 'FPV shot', 'Quay drone'],
  tagline: 'Máy rời mặt đất bay lên, lướt qua mái nhà, rặng núi hay đám đông, từ những độ cao trước đây chỉ trực thăng mới chạm tới.',
  definition:
    'Drone shot là cảnh quay bằng máy bay không người lái (UAV), thường là loại nhiều cánh quạt mang máy quay trên gimbal ổn định ba trục, điều khiển từ mặt đất. Drone bay được từ sát mặt đất tới hàng trăm mét, tiến, lùi, nâng, hạ, xoay quanh chủ thể một cách liền mạch, tạo ra những chuyển động trước đây cần trực thăng, cần cẩu dài hoặc hệ cáp treo.\n\nKhác với [[aerial-shot]], vốn là khái niệm về góc nhìn từ trên cao bất kể phương tiện, drone shot là một cách thực hiện cụ thể với dấu ấn riêng: bay thấp hơn và gần chủ thể hơn trực thăng, chui được qua khe cửa, tán cây, hẻm núi, và đi từ toàn cảnh cực rộng xuống ngang tầm người trong một cú máy. Drone FPV (first-person view), do phi công đeo kính điều khiển, còn lao, lượn, lộn vòng với tốc độ cao như một con chim săn mồi.',
  purpose: [
    'Thiết lập quy mô: bay lên từ nhân vật ra toàn cảnh cho thấy họ nhỏ bé thế nào giữa thành phố, sa mạc hay rừng núi.',
    'Tạo cảm giác choáng ngợp và tự do: chuyển động bay không trọng lượng gợi thị giác của chim, của thần linh, của giấc mơ.',
    'Làm rõ hành động trên diện rộng: rượt đuổi, đoàn người, cuộc săn được nhìn thấy trọn đội hình lẫn địa lý.',
    'Nối không gian liền mạch: một cú bay có thể đi từ ngoài trời vào qua cửa sổ, hoặc từ ngang tầm người lên toàn cảnh mà không cắt.',
    'Tạo năng lượng thuần cảm giác: drone FPV lao xuống, lượn sát xe, mang lại tốc độ và chóng mặt như trò chơi điện tử.',
  ],
  whenToUse: [
    'Cảnh thiết lập cần đặt câu chuyện vào một địa danh, một thành phố, một vùng đất.',
    'Rượt đuổi bằng xe, môtô hay chạy trên mái nhà, muốn bám theo từ trên cao với chi phí thấp hơn trực thăng.',
    'Cảnh đám đông hoặc nghi lễ cần thấy cả đội hình, những hoa văn mà từ mặt đất không thấy được.',
    'Chuyển đoạn giữa các phần phim, tạo nhịp thở cho khán giả sau những cảnh căng thẳng.',
    'Không nên dùng làm cảnh lấp mặc định ở đầu mọi cảnh: flycam đẹp nhưng vô hồn khi không gắn với điểm nhìn hay ý nghĩa nào.',
  ],
  howTo: [
    'Xử lý pháp lý trước tiên: giấy phép bay của cơ quan hàng không, vùng cấm bay gần sân bay, khu quân sự, khu dân cư; xin phép chính quyền địa phương và mua bảo hiểm cho cảnh bay gần người.',
    'Chọn thiết bị theo cảnh: drone tích hợp máy quay (dòng Mavic, Inspire của DJI) cho đoàn nhỏ; drone hạng nặng mang máy cine cỡ nhỏ như ARRI Alexa Mini hay RED cho phim truyện; drone FPV cho cú lao, lượn tốc độ cao.',
    'Phân vai: phi công điều khiển bay, người thứ hai điều khiển gimbal và máy (chế độ hai người điều khiển), cùng một quan sát viên theo dõi bầu trời và an toàn.',
    'Khảo sát và tập bay: đánh dấu điểm cất cánh, độ cao, chướng ngại như dây điện, cây, cột ăng-ten; bay thử đường bay trước khi có diễn viên.',
    'Chọn ống và thông số: ống 16–24mm (quy đổi full-frame) cho toàn cảnh; bay chậm và đều 2–5 m/s cho cú máy điện ảnh; giữ màn trập 180° bằng kính ND để chuyển động mượt.',
    'Thiết kế chuyển động có điểm đầu và điểm cuối: nâng kết hợp chúc máy, bay tiến kết hợp vòng quanh, hoặc lùi xa dần để lộ bối cảnh. Tránh bay vô định.',
    'Phương án ít tiền: drone dân dụng quay 4K ở chế độ log, bay vào giờ vàng sáng sớm hoặc chiều muộn, giữ mỗi cú máy 5–15 giây cho dễ dựng.',
  ],
  pitfalls: [
    'Flycam vô hồn: cú bay lên toàn cảnh đặt ở đầu mỗi cảnh như bưu thiếp du lịch, không nói gì về nhân vật.',
    'Chuyển động giật, đổi hướng gấp vì điều khiển thiếu mượt; dùng chế độ cine giảm độ nhạy cần điều khiển và tập trước.',
    'Bỏ qua an toàn: bay sát đám đông, diễn viên mà không có phương án hạ khẩn cấp; cánh quạt có thể gây thương tích nặng.',
    'Lộ cánh quạt, chân drone hoặc bóng drone trong khung khi ngược sáng hay nâng máy quá cao; kiểm tra khung trước mỗi lượt bay.',
    'Màu và chất hình lệch so với máy chính khi drone mang cảm biến nhỏ; quay log và chỉnh màu khớp ở hậu kỳ.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Drone nhiều cánh quạt có gimbal ba trục; drone FPV cho cú tốc độ cao' },
    { label: 'Ê-kíp bay', value: 'Phi công, người điều khiển gimbal, quan sát viên an toàn' },
    { label: 'Ống kính', value: '16–35mm (quy đổi full-frame)' },
    { label: 'Tốc độ bay điện ảnh', value: '2–5 m/s cho cú máy chậm; FPV có thể vượt 100 km/h' },
    { label: 'Thời lượng pin', value: 'Khoảng 15–30 phút mỗi lượt bay tuỳ tải' },
  ],
  variants: [
    {
      name: 'Nâng lộ cảnh',
      text: 'Drone nâng từ sau một vật cản hoặc từ nhân vật lên cao, lộ ra toàn cảnh phía sau. Kiểu mở đầu phổ biến nhất của flycam.',
    },
    {
      name: 'Top-down',
      text: 'Máy chúc thẳng 90° xuống đất, biến cảnh vật thành hoa văn phẳng; hay dùng cho đường sá, bãi biển, đám đông, xe chạy.',
    },
    {
      name: 'Orbit',
      text: 'Drone bay vòng quanh chủ thể trong khi máy luôn hướng vào họ, như một cú máy vòng cung ở quy mô lớn.',
    },
    {
      name: 'Bám theo',
      text: 'Drone bay song song hoặc phía sau xe, người chạy, tàu thuyền, thay thế xe quay và trực thăng trong cảnh rượt đuổi.',
    },
    {
      name: 'FPV',
      text: 'Drone nhỏ, nhanh, do phi công đeo kính điều khiển, lao xuống từ nóc nhà, chui qua khe hẹp, lượn sát vật thể. Năng lượng rất mạnh nhưng khó kiểm soát bố cục.',
    },
  ],
  examples: [
    {
      film: 'Skyfall',
      year: 2012,
      director: 'Sam Mendes',
      scene:
        'Cuộc rượt đuổi bằng môtô trên mái Grand Bazaar ở Istanbul trong phần mở đầu. Những cú máy sát, vội xen kẽ với góc nhìn từ một trực thăng không người lái Flying-Cam bay phía trên Bond và kẻ anh truy đuổi.',
      why: 'Một trong những cảnh quay bằng máy bay không người lái được nhắc nhiều nhất của phim lớn đầu thập niên 2010. Góc nhìn từ trên cao biến mạng mái nhà thành mê cung và làm rõ địa lý cuộc rượt đuổi, điều các cú máy gần không làm được.',
    },
    {
      film: 'The Wolf of Wall Street',
      year: 2013,
      director: 'Martin Scorsese',
      scene:
        'Máy bay từ ngoài biển vào bờ Long Island, lướt qua bãi cát và dừng trên một bữa tiệc bể bơi tưng bừng tại dinh thự ven biển của Jordan Belfort.',
      why: 'Cú bay liền mạch khoe trọn sự xa hoa mà Jordan vừa đạt được, như một quảng cáo bất động sản trơ trẽn. Chuyển động phô trương của drone khớp với tính phô trương của nhân vật.',
    },
    {
      film: 'Jallikattu',
      year: 2019,
      director: 'Lijo Jose Pellissery',
      craft: 'Quay phim: Girish Gangadharan',
      scene:
        'Đêm xuống, cả làng cầm đuốc lùng con trâu vừa sổng khỏi lò mổ trong rừng. Drone nhìn từ trên cao thấy những ngọn đuốc tụ thành vòng tròn rồi tách thành nhiều nhánh như một đội hình.',
      why: 'Góc nhìn trên cao biến đám đông thành một cơ thể tập thể, một bầy thú đi săn, đúng với ý đồ của phim về bản năng nguyên thuỷ trong con người. Gangadharan đoạt giải Quay phim xuất sắc của National Film Awards Ấn Độ cho phim này.',
    },
    {
      film: 'Ambulance',
      year: 2022,
      director: 'Michael Bay',
      scene:
        'Drone FPV lao thẳng xuống dọc mặt tiền các toà nhà cao tầng ở Los Angeles, rồi lượn sát, luồn quanh chiếc xe cứu thương và những xe cảnh sát đang rượt đuổi trên đường.',
      why: 'Thay vì quan sát từ xa như trực thăng, drone FPV lao vào giữa hành động với tốc độ chóng mặt. Phim là một trong những ví dụ đầu tiên đưa FPV vào trung tâm ngôn ngữ hình ảnh của một phim hành động lớn, và cũng gây tranh cãi vì chuyển động gần như không ngừng.',
    },
  ],
  history:
    'Nhìn xuống từ trên cao là tham vọng có từ rất sớm: phim câm dùng máy bay và tháp cao, và từ thập niên 1960 trực thăng thành phương tiện quay trên không tiêu chuẩn, với các giá giảm rung như Tyler mount rồi các đầu quay ổn định bằng con quay hồi chuyển. Nhưng trực thăng đắt, ồn, gió cánh quạt mạnh và không thể bay thấp sát người. Từ thập niên 1990, một số đoàn phim thử dùng trực thăng điều khiển từ xa cỡ nhỏ, như hệ Flying-Cam của Bỉ, nhưng thiết bị khó điều khiển và cần phi công rất lành nghề.\n\nBước ngoặt đến quanh 2010–2013, khi ba công nghệ hội tụ: máy bay nhiều cánh quạt tự cân bằng bằng cảm biến điện tử, gimbal mô-tơ không chổi than và máy quay nhỏ cho hình chất lượng cao. Skyfall (2012), với trực thăng không người lái một cánh quạt chính của Flying-Cam, và The Wolf of Wall Street (2013) là những phim lớn hay được nhắc khi nói về drone thời kỳ này, lúc luật hàng không Mỹ còn hạn chế. Năm 2013, DJI tung ra dòng Phantom, đưa drone quay phim tới người dùng phổ thông. Tháng 9 năm 2014, Cục Hàng không Liên bang Mỹ (FAA) chấp thuận cho các công ty quay phim dùng drone trên phim trường, mở đường cho việc sử dụng đại trà.\n\nTrong thập niên 2010, flycam lan khắp quảng cáo, phim tài liệu, video ca nhạc, du lịch và phim truyện, tới mức trở thành cảnh mở đầu mặc định. Cuối thập niên, drone FPV vốn đến từ giới đua drone bước vào điện ảnh, cho những cú lao lượn tốc độ cao như trong Ambulance (2022). Máy quay không còn đóng vai người quan sát từ trên cao mà như một vật thể bay xuyên qua hành động.',
  milestones: [
    { year: '1990s', text: 'Trực thăng điều khiển từ xa cỡ nhỏ như Flying-Cam bắt đầu được thử nghiệm cho cảnh trên không trong phim.' },
    { year: '2012', text: 'Skyfall quay cuộc rượt đuổi trên mái Grand Bazaar bằng trực thăng không người lái Flying-Cam, một trong những cảnh drone được nhắc nhiều nhất của phim lớn thời kỳ này.' },
    { year: '2013', text: 'DJI ra mắt dòng Phantom, drone quay phim bắt đầu phổ cập tới người dùng phổ thông.' },
    { year: '2014', text: 'FAA chấp thuận cho các công ty quay phim dùng drone trên phim trường ở Mỹ.' },
    { year: '2019', text: 'Jallikattu dùng drone ban đêm biến cuộc săn của cả làng thành đội hình ánh đuốc.' },
    { year: '2022', text: 'Ambulance đưa drone FPV vào trung tâm ngôn ngữ hình ảnh của một phim hành động lớn.' },
  ],
  artistry:
    'Drone dân chủ hoá góc nhìn từ trên cao: thứ từng là đặc quyền của phim kinh phí lớn giờ nằm gọn trong ba lô của một người quay đám cưới. Ở mặt tích cực, nó cho phép những cú máy trước đây không tồn tại, bay sát mặt nước, xuyên qua tán rừng, nối liền toàn cảnh với tầm mắt người. Những người dùng drone hay nhất biến độ cao thành ý nghĩa: đám đông thành một cơ thể, con người thành chấm nhỏ giữa cảnh quan, mái nhà thành mê cung.\n\nMặt trái là sự rẻ tiền hoá. Cú flycam bay lên toàn cảnh ở đầu mỗi cảnh đã thành sáo ngữ thị giác của quảng cáo bất động sản và vlog du lịch, đẹp nhưng không có điểm nhìn. Vì drone có thể bay đi bất cứ đâu, câu hỏi quan trọng không còn là "có bay được không" mà là "ai đang nhìn từ trên đó, và vì sao". Một cú drone có lý do, như góc nhìn của một kẻ săn mồi hay của sự thờ ơ vũ trụ, mạnh hơn hàng chục cú bay lướt minh hoạ.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['awe', 'energy', 'isolation', 'objectivity'],
  related: [
    { id: 'aerial-shot', note: 'Khái niệm góc nhìn từ trên không; drone là phương tiện thực hiện phổ biến nhất hiện nay, bên cạnh trực thăng.' },
    { id: 'crane-shot', note: 'Drone thay cẩu ở những cú nâng vượt tầm cần cẩu, nhưng kém chính xác và khó lặp lại hơn.' },
    { id: 'overhead-shot', note: 'Góc chúc thẳng xuống, drone thực hiện dễ dàng ở mọi độ cao.' },
    { id: 'establishing-shot', note: 'Cú flycam là cách thiết lập bối cảnh phổ biến nhất của thời đại số.' },
    { id: 'reveal-shot', note: 'Drone nâng lên từ sau vật cản là kiểu reveal ngoài trời kinh điển.' },
    { id: 'tracking-shot', note: 'Drone bay bám theo xe hay người chạy là phiên bản trên không của tracking.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Aerial photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Aerial_photography' },
    { title: 'Unmanned aerial vehicle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Unmanned_aerial_vehicle' },
  ],
} satisfies Technique;
