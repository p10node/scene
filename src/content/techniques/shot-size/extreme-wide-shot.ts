import type { Technique } from '../../types';

export default {
  id: 'extreme-wide-shot',
  category: 'shot-size',
  name: 'Extreme Wide Shot',
  nameVi: 'Đại viễn cảnh',
  abbr: 'EWS',
  aliases: ['Extreme long shot (ELS)', 'XWS', 'Viễn cảnh cực rộng'],
  tagline: 'Con người chỉ còn là một chấm nhỏ, còn sa mạc, biển hay thành phố mới là nhân vật chính của khung hình.',
  definition:
    'Extreme wide shot là cỡ cảnh rộng nhất trên thang: khung hình lấy trọn một vùng không gian lớn, nhân vật nếu có mặt thì cao chưa tới một phần năm chiều cao khung, nhiều khi chỉ là một chấm hay một bóng đen. Ở cỡ này không có điểm cắt nào trên cơ thể người, ta không đọc được nét mặt, chỉ đọc được vị trí và hướng di chuyển của họ so với địa hình.\n\nKhác với [[wide-shot]], nơi nhân vật vẫn là trọng tâm và thấy rõ từ đầu đến chân, ở extreme wide shot cảnh quan mới là chủ thể. Nó cũng không đồng nghĩa với [[establishing-shot]]: một cú đại viễn cảnh có thể nằm giữa cảnh để nói về sự cô độc hay quy mô, không nhất thiết làm nhiệm vụ giới thiệu địa điểm.',
  purpose: [
    'Đặt con người trước quy mô: tỉ lệ một chấm nhỏ trên nền mênh mông khiến khán giả cảm nhận sức nặng của thiên nhiên, chiến tranh hay lịch sử đè lên nhân vật.',
    'Nói về cô độc mà không cần lời: nhân vật bị nuốt trong khoảng trống, mọi liên hệ với người khác biến mất khỏi khung.',
    'Cho thấy hình học của sự kiện: đội hình quân, lộ trình rượt đuổi, khoảng cách giữa hai bên chỉ rõ khi nhìn từ rất xa.',
    'Tạo quãng nghỉ: sau một trường đoạn cận và dồn dập, khung hình rộng và tĩnh cho mắt và tai người xem thở.',
  ],
  whenToUse: [
    'Mở phim hoặc mở một chương để xác lập thế giới: sa mạc, đại dương, đô thị tương lai.',
    'Hành trình dài: nhân vật băng qua địa hình, thời gian và quãng đường cần được cảm thấy bằng mắt.',
    'Khoảnh khắc nhân vật bị bỏ lại, thua cuộc hoặc buông xuôi, khi lùi máy thật xa nói nhiều hơn một cú cận.',
    'Chiến trận và cảnh đông người, nơi thế trận quan trọng hơn từng cá nhân.',
    'Không nên dùng khi cảm xúc của cảnh nằm trên gương mặt: ở cỡ này diễn xuất gần như vô hình.',
  ],
  howTo: [
    'Chọn điểm đặt máy trước khi chọn ống kính: lên cao (đồi, mái nhà, cần cẩu, drone) để tách các lớp địa hình, hoặc đặt thấp để đường chân trời chia khung rõ ràng.',
    'Ống kính: 14–24mm khi muốn không gian mở toang và có tiền cảnh; 100–400mm khi muốn nén các lớp núi, sóng nhiệt, bụi và giữ nhân vật nhỏ trên nền phẳng.',
    'Khoảng cách tới nhân vật thường từ 50 m đến vài kilômét. Dùng bộ đàm và mốc trên mặt đất để điều khiển diễn viên, vì họ không nghe được tiếng hô.',
    'Tạo điểm bám cho mắt: nhân vật mặc màu tương phản với nền, di chuyển trên một đường rõ (sống cồn cát, con đường, đường chân trời) hoặc là vật duy nhất chuyển động.',
    'Khép khẩu T5.6–T11 để nét sâu từ tiền cảnh tới vô cực; quay vào giờ vàng hoặc sáng sớm để bóng đổ dài nặn khối địa hình.',
    'Giữ cú máy đủ lâu, thường 5–15 giây, để người xem kịp tìm ra nhân vật rồi mới cảm được tỉ lệ.',
    'Ít tiền: drone cỡ nhỏ bay cao 60–120 m, hoặc đứng trên điểm cao tự nhiên với ống tele và chân máy nặng.',
  ],
  pitfalls: [
    'Khung rộng nhưng rỗng: không có tiền cảnh, đường dẫn hay tỉ lệ so sánh, hình trông như ảnh du lịch. Luôn cần một vật có kích thước quen thuộc (người, xe, ngựa) để mắt đo được quy mô.',
    'Nhân vật lẫn vào nền nên khán giả không tìm thấy. Tách bằng màu trang phục, bóng đổ hoặc chuyển động.',
    'Cắt quá nhanh: dưới 3 giây, cú máy chỉ kịp là hình minh hoạ chứ chưa thành cảm giác.',
    'Lạm dụng drone bay lượn ở mọi cảnh chuyển, khiến đại viễn cảnh mất sức nặng khi thật sự cần.',
  ],
  specs: [
    { label: 'Tỉ lệ nhân vật', value: 'Dưới 1/5 chiều cao khung, thường chỉ là một chấm' },
    { label: 'Ống kính', value: '14–24mm (mở không gian) hoặc 100–400mm (nén lớp)' },
    { label: 'Khoảng cách', value: 'Từ 50 m đến vài kilômét' },
    { label: 'Khẩu độ', value: 'T5.6–T11 để nét sâu' },
    { label: 'Thiết bị', value: 'Chân máy nặng, cần cẩu, trực thăng hoặc drone' },
  ],
  examples: [
    {
      film: 'The Searchers',
      year: 1956,
      director: 'John Ford',
      craft: 'Quay phim: Winton C. Hoch',
      scene:
        'Những kỵ sĩ băng qua Monument Valley, người và ngựa chỉ là dải chấm nhỏ dưới chân các khối đá sa thạch đỏ khổng lồ.',
      why: 'Phong cảnh lấn át con người cho thấy cuộc truy tìm kéo dài nhiều năm vô vọng đến mức nào, và biến thung lũng này thành hình ảnh định danh của phim miền Tây.',
    },
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Quay phim: Freddie Young',
      scene:
        'Bên giếng nước, Lawrence nhìn về đường chân trời rung rinh hơi nóng. Một chấm đen hiện ra trong ảo ảnh và lớn dần thành Sherif Ali cưỡi lạc đà.',
      why: 'Cú máy quay bằng ống tele rất dài trên phim 70mm buộc khán giả chờ cùng nhân vật. Khoảng cách và thời gian của sa mạc trở thành kịch tính.',
    },
    {
      film: 'Ran',
      year: 1985,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Takao Saito, Masaharu Ueda, Asakazu Nakai',
      scene:
        'Các đạo quân mang cờ vàng, đỏ, xanh dàn trận trên sườn đồi cỏ. Từ xa, từng khối màu di chuyển như quân cờ.',
      why: 'Nhìn từ khoảng cách này, chiến tranh hiện ra như một cơ chế lạnh lùng, đúng với cái nhìn từ trên cao mà Kurosawa muốn dành cho bi kịch của Hidetora.',
    },
    {
      film: 'Blade Runner 2049',
      year: 2017,
      director: 'Denis Villeneuve',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'K đi bộ vào Las Vegas bỏ hoang. Giữa màn bụi màu cam, bóng anh nhỏ xíu dưới chân những pho tượng khổng lồ đổ nát.',
      why: 'Một màu duy nhất và một hình người bé tí đủ nói về một thế giới đã chết và một nhân vật không biết mình là ai trong đó.',
    },
    {
      film: 'Nomadland',
      year: 2020,
      director: 'Chloé Zhao',
      craft: 'Quay phim: Joshua James Richards',
      scene:
        'Fern một mình đi giữa vùng đất hoang miền Tây nước Mỹ lúc chạng vạng, chiếc xe van đậu lẻ loi phía xa.',
      why: 'Khung hình vừa cho thấy sự trống trải của đời du mục, vừa cho thấy tự do mà nhân vật chọn. Hai nghĩa cùng tồn tại trong một cú máy.',
    },
  ],
  history:
    'Những thước phim đầu tiên của anh em Lumière năm 1895 đã là cảnh rộng, nhưng đại viễn cảnh như một lựa chọn biểu cảm chỉ thành hình khi điện ảnh rời phim trường. Phim miền Tây thập niên 1910–1920 quay ngoài trời ở California và Arizona, lấy địa hình làm sân khấu. Năm 1939, John Ford đưa đoàn Stagecoach tới Monument Valley và từ đó gắn thể loại này với hình ảnh con người nhỏ bé giữa đá và trời.\n\nBước nhảy lớn nhất đến từ công nghệ màn ảnh rộng. Trước sức ép của truyền hình, Hollywood tung ra Cinerama (1952), CinemaScope (The Robe, 1953), VistaVision và phim 65/70mm. Khung hình dài và âm bản lớn giữ được chi tiết của một hình người rất nhỏ, điều mà phim 35mm khung Academy làm kém hơn nhiều. Lawrence of Arabia (1962), quay Super Panavision 70, là đỉnh cao của giai đoạn này.\n\nTừ thập niên 1960, trực thăng cùng các giá chống rung cho phép đại viễn cảnh chuyển động. Sang thập niên 2010, drone dân dụng hạ chi phí một cú máy trên không xuống mức phim sinh viên cũng dùng được, còn máy quay số cảm biến lớn và IMAX tiếp tục truyền thống hình ảnh khổ lớn trong phim của [[denis-villeneuve|Denis Villeneuve]] hay Christopher Nolan.',
  milestones: [
    { year: '1895', text: 'Phim của anh em Lumière quay đời sống ngoài trời bằng khung rộng, máy cố định.' },
    { year: '1939', text: 'John Ford quay Stagecoach ở Monument Valley, mở đầu chuỗi phim miền Tây lấy thung lũng này làm phông.' },
    { year: '1952–1953', text: 'Cinerama và CinemaScope ra mắt, màn ảnh rộng trở thành vũ khí của rạp chiếu trước truyền hình.' },
    { year: '1962', text: 'Lawrence of Arabia dùng phim 70mm và ống tele rất dài cho cảnh Sherif Ali hiện ra từ ảo ảnh.' },
    { year: '2010s', text: 'Drone dân dụng phổ cập, đại viễn cảnh trên không xuất hiện ở mọi quy mô sản xuất.' },
  ],
  artistry:
    'Đại viễn cảnh mang vào điện ảnh một truyền thống của hội hoạ phong cảnh lãng mạn: con người đứng trước cái vô hạn. Giá trị của nó nằm ở tỉ lệ, thứ mà màn ảnh lớn truyền đạt tốt hơn mọi phương tiện khác. David Lean, John Ford, [[akira-kurosawa|Kurosawa]] và [[roger-deakins|Roger Deakins]] dùng nó như một câu văn hoàn chỉnh: mỗi cú máy nói một điều rõ ràng về quan hệ giữa nhân vật và thế giới.\n\nGiới hạn của nó cũng rõ. Trên màn hình điện thoại, một chấm người gần như biến mất và cú máy mất phần lớn tác động. Khi drone khiến hình ảnh từ trên cao trở nên rẻ, đại viễn cảnh dễ thành hình trang trí chèn giữa các cảnh, đẹp mà không mang nghĩa. Những lần dùng đáng nhớ đều có chung một điều: cú máy xuất hiện đúng lúc câu chuyện cần đo nhân vật bằng thước của thế giới.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 4 },
  moods: ['awe', 'isolation', 'calm', 'objectivity', 'melancholy'],
  related: [
    { id: 'wide-shot', note: 'Cỡ kề bên: nhân vật vẫn thấy rõ toàn thân và là trọng tâm, còn ở đại viễn cảnh cảnh quan mới là chủ thể.' },
    { id: 'establishing-shot', note: 'Thường quay ở cỡ đại viễn cảnh nhưng được định nghĩa theo chức năng giới thiệu địa điểm, không theo kích thước.' },
    { id: 'aerial-shot', note: 'Điểm nhìn từ trên không là cách phổ biến nhất để có đại viễn cảnh.' },
    { id: 'drone-shot', note: 'Công cụ rẻ nhất hiện nay để quay đại viễn cảnh chuyển động.' },
    { id: 'negative-space', note: 'Khoảng trống quanh hình người nhỏ bé là thứ tạo ra cảm giác cô độc.' },
    { id: 'telephoto-lens', note: 'Ống tele nén các lớp địa hình và giữ nhân vật nhỏ trên nền phẳng, như cảnh ảo ảnh trong Lawrence of Arabia.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Chương về extreme long shot phân tích bố cục và tỉ lệ.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Long shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Long_shot' },
  ],
} satisfies Technique;
