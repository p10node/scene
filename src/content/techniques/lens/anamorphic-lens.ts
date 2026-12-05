import type { Technique } from '../../types';

export default {
  id: 'anamorphic-lens',
  category: 'lens',
  name: 'Anamorphic Lens',
  nameVi: 'Ống kính anamorphic',
  aliases: ['Scope', 'CinemaScope', 'Anamorphic widescreen', 'Ống scope', 'Ống kính nén hình'],
  tagline: 'Bóp hình ảnh rộng gấp đôi vào khung phim thường rồi bung ra khi chiếu, để lại vệt loé ngang và những đốm sáng hình ô-van.',
  definition:
    'Ống kính anamorphic chứa các thấu kính hình trụ nén hình ảnh theo chiều ngang, thường với hệ số 2×, trong khi giữ nguyên chiều dọc. Nhờ đó một khung phim 35mm bốn lỗ gần vuông ghi được góc nhìn ngang rộng gấp đôi; khi chiếu, hình được dãn trở lại thành khung 2,39:1. Cách này dùng trọn diện tích phim thay vì cắt bỏ trên dưới như khi quay ống cầu (spherical).\n\nVì hai chiều có tiêu cự khác nhau, hình ảnh anamorphic mang những dấu vết riêng: điểm sáng ngoài vùng nét thành hình ô-van đứng, nguồn sáng mạnh loé thành vệt ngang, thường màu xanh lam, đường thẳng gần mép hơi cong. Một ống anamorphic 50mm cho góc nhìn ngang của ống 25mm nhưng độ sâu trường ảnh của ống 50mm, nên khung rộng mà nền vẫn nhoè. So với [[aspect-ratio|khung 2,39:1]] crop từ ống cầu, khác biệt nằm ở chất hình chứ không ở tỉ lệ.',
  purpose: [
    'Mở khung theo chiều ngang: phong cảnh, đám đông và hai gương mặt đối diện nhau cùng nằm trong một khung mà không cần lùi máy.',
    'Tách nhân vật khỏi nền ngay cả trong cảnh rộng: tiêu cự dài hơn cho cùng góc nhìn nên vùng nét mỏng hơn, hình có chiều sâu kiểu điện ảnh.',
    'Tạo chất hình không hoàn hảo: flare ngang, bokeh ô-van, viền mềm làm hình ảnh kỹ thuật số bớt sắc lạnh và gợi ký ức về phim nhựa.',
    'Báo hiệu quy mô: từ năm 1953 khung scope gắn với sử thi, viễn Tây, khoa học viễn tưởng, nên chỉ riêng hình dạng khung đã hứa hẹn một bộ phim lớn.',
    'Dàn cảnh theo chiều ngang: khoảng trống giữa các nhân vật thành một phần của nghĩa, sự xa cách đo được bằng chiều rộng màn ảnh.',
  ],
  whenToUse: [
    'Phim có không gian là nhân vật: sa mạc, thảo nguyên, xa lộ, đô thị về đêm đầy nguồn sáng điểm.',
    'Cảnh nhiều nhân vật cần cùng lúc có mặt trong khung để khán giả tự chọn người mình theo dõi.',
    'Khi muốn chất hình cổ điển trên máy quay kỹ thuật số quá sắc nét.',
    'Phim tâm lý cần nhấn khoảng cách giữa hai người trong cùng một căn phòng.',
    'Không nên dùng khi phim cần nhiều cận cảnh rất sát, quay trong phòng chật hoặc thiếu sáng: ống anamorphic lấy nét gần kém, nặng và thường tối hơn ống cầu.',
  ],
  howTo: [
    'Chọn hệ số nén theo cảm biến: 2× cho phim 35mm bốn lỗ hoặc cảm biến 4:3 và open gate để ra 2,39:1; 1,3×–1,5× cho cảm biến 16:9; 1,8× cho cảm biến full-frame.',
    'Tính tiêu cự theo chiều ngang: chia cho hệ số nén. Bộ ống 2× gồm 40, 50, 75, 100mm tương ứng góc ngang của 20, 25, 37,5, 50mm ống cầu.',
    'Bật chế độ de-squeeze trên monitor và kính ngắm để cả đoàn nhìn hình đúng tỉ lệ; ghi rõ hệ số nén trong metadata và báo cáo máy cho hậu kỳ.',
    'Khép khẩu về T2.8–T4 nếu có thể: mở hết khẩu, nhiều ống anamorphic mềm và méo rõ ở hai mép khung. Bù lại bằng ánh sáng hoặc ISO.',
    'Kiểm tra cự ly lấy nét gần nhất, thường 0,9–1,5 m với ống đời cũ. Chuẩn bị kính cận (diopter) +1/2, +1, +2 cho cận cảnh.',
    'Bố cục cho khung rộng: đặt nhân vật ở một phần ba khung và dùng phần còn lại cho bối cảnh, hoặc đặt hai người ở hai đầu. Tránh để giữa khung trống mà không có chủ đích.',
    'Thiết kế flare: đặt đèn thực tế, đèn pin, đèn pha chĩa về máy ở góc mong muốn, và che chắn các nguồn sáng không muốn loé.',
    'Ít tiền: adapter anamorphic 1,33× gắn trước ống cầu, ống anamorphic giá mềm của các hãng mới, hoặc filter tạo vệt loé kèm miếng che khẩu hình ô-van, chấp nhận đây chỉ là mô phỏng.',
  ],
  pitfalls: [
    'Quên hoặc nhầm hệ số de-squeeze ở hậu kỳ khiến mọi người gầy đi hoặc béo ra; kiểm tra bằng cách quay một vật hình tròn ở đầu mỗi thẻ.',
    'Lạm dụng flare xanh đến mức che mặt diễn viên và thành trò phô trương; flare cần có nguồn sáng hợp lý trong cảnh.',
    'Cận cảnh bị mềm hoặc không lấy nét được vì đứng gần hơn cự ly tối thiểu của ống.',
    'Bố cục như khung 16:9 rồi để hai bên trống vô nghĩa, hoặc dồn mọi thứ vào giữa vì sợ mép khung méo.',
    'Chọn anamorphic chỉ vì "trông điện ảnh" cho một phim quay toàn trong phòng nhỏ, nơi khung dọc hơn sẽ kể chuyện tốt hơn.',
  ],
  specs: [
    { label: 'Hệ số nén', value: '2× (chuẩn 35mm); 1,25×, 1,3×, 1,5×, 1,8× cho các định dạng khác' },
    { label: 'Tỉ lệ khung thành phẩm', value: '2,39:1 (trước 1970 là 2,35:1; CinemaScope đầu tiên 2,55:1)' },
    { label: 'Bộ tiêu cự phổ biến', value: '40, 50, 75, 100mm (hệ số 2×)' },
    { label: 'Khẩu độ làm việc', value: 'T2.8–T4 để hình sắc đều tới mép' },
    { label: 'Dấu hiệu nhận biết', value: 'Bokeh ô-van đứng, flare vệt ngang, méo thùng nhẹ' },
  ],
  variants: [
    {
      name: 'Anamorphic 2× trên phim 35mm',
      text: 'Chuẩn kinh điển từ CinemaScope và Panavision: khung phim bốn lỗ, nén 2×, chiếu 2,39:1. Cho bokeh ô-van và flare rõ nhất.',
    },
    {
      name: 'Anamorphic 1,25× trên phim 65mm',
      text: 'Hệ Ultra Panavision 70 và MGM Camera 65 nén nhẹ trên phim khổ lớn để ra khung cực rộng 2,76:1, dùng cho Ben-Hur (1959) và được The Hateful Eight (2015) hồi sinh.',
    },
    {
      name: 'Anamorphic cho cảm biến số (1,3×–1,8×)',
      text: 'Hệ số nén thấp hơn để khớp cảm biến 16:9 hoặc full-frame. Đặc tính ô-van và flare nhẹ hơn so với 2×.',
    },
    {
      name: 'Khung scope không anamorphic',
      text: 'Techniscope (hai lỗ) và Super 35 quay bằng ống cầu rồi cắt thành 2,39:1. Tỉ lệ khung giống hệt nhưng bokeh tròn, không có flare vệt ngang, nét sâu hơn.',
    },
  ],
  examples: [
    {
      film: 'The Robe',
      year: 1953,
      director: 'Henry Koster',
      craft: 'Quay phim: Leon Shamroy',
      scene:
        'Các cảnh đông người ở La Mã và trên đồi Golgotha được dàn ngang khung như trên một sân khấu rộng, máy đứng xa và ít cắt.',
      why: 'Đây là phim CinemaScope đầu tiên ra rạp. Ống đời đầu làm méo mặt khi quay gần nên đạo diễn buộc phải kể chuyện bằng cảnh rộng và dàn cảnh ngang, tạo ra ngữ pháp sơ khai của màn ảnh rộng.',
    },
    {
      film: 'Yojimbo',
      year: 1961,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Kazuo Miyagawa',
      scene:
        'Sanjuro đứng giữa con phố chính đầy bụi của thị trấn, hai băng đảng dàn hàng ở hai đầu phố. Khung TohoScope ôm trọn cả ba nhóm.',
      why: 'Kurosawa dùng chiều ngang của khung scope như một bàn cờ: vị trí của từng nhóm trong khung cho thấy cán cân quyền lực, và kẻ đứng giữa là người điều khiển cuộc chơi.',
    },
    {
      film: 'Contempt',
      year: 1963,
      director: 'Jean-Luc Godard',
      craft: 'Quay phim: Raoul Coutard',
      scene:
        'Trong căn hộ đang sửa dở, Paul và Camille cãi nhau suốt một trường đoạn dài. Hai người ở hai phía khung hình, giữa họ là tường, cửa và một chiếc đèn bàn.',
      why: 'Khung Franscope rộng đo đúng khoảng cách đang lớn dần giữa hai vợ chồng. Godard còn để nhân vật Fritz Lang giễu rằng định dạng này chỉ hợp quay rắn và đám tang, rồi chứng minh điều ngược lại.',
    },
    {
      film: 'Manhattan',
      year: 1979,
      director: 'Woody Allen',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Isaac và Mary ngồi trên ghế băng lúc rạng sáng, nhỏ bé ở góc khung, phía trên họ là cây cầu Queensboro vắt ngang màn ảnh rộng đen trắng.',
      why: 'Willis dùng anamorphic cho một phim hài lãng mạn thay vì sử thi. Khung rộng biến thành phố thành nhân vật ngang hàng với con người và để hai người lọt thỏm trong nó.',
    },
    {
      film: 'Punch-Drunk Love',
      year: 2002,
      director: 'Paul Thomas Anderson',
      craft: 'Quay phim: Robert Elswit',
      scene:
        'Barry Egan trong bộ vest xanh đi lại trong nhà kho và trên phố lúc sáng sớm. Đèn xe, nắng và đèn trần liên tục loé thành những vệt xanh nằm ngang cắt qua khung.',
      why: 'Flare anamorphic vốn bị coi là lỗi được giữ lại và nhấn mạnh, thành hình ảnh cho cơn lo âu và niềm phấn khích tình yêu đang chạy qua đầu nhân vật.',
    },
    {
      film: 'The Hateful Eight',
      year: 2015,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Gần như cả phim diễn ra trong một quán trọ giữa bão tuyết. Khung 2,76:1 giữ nhiều nhân vật cùng lúc: người nói ở tiền cảnh, những người khác lặng lẽ làm việc riêng phía sau.',
      why: 'Tarantino dùng lại bộ ống Ultra Panavision 70 từ thập niên 1960 cho một vở kịch phòng kín. Khung cực rộng buộc khán giả canh chừng mọi góc phòng như trong truyện trinh thám.',
    },
  ],
  history:
    'Nguyên lý nén hình bằng thấu kính trụ được nhà thiên văn Pháp Henri Chrétien phát triển từ thời Thế chiến thứ nhất và hoàn thiện thành hệ thống Hypergonar vào khoảng 1926–1927. Đạo diễn Claude Autant-Lara thử nghiệm nó trong một phim ngắn cuối thập niên 1920, nhưng ngành phim khi đó đang bận chuyển sang phim có tiếng và bỏ qua phát minh này.\n\nĐầu thập niên 1950, truyền hình kéo khán giả khỏi rạp, Hollywood cần một thứ màn hình nhỏ không có. Hãng 20th Century-Fox mua quyền dùng hệ thống của Chrétien, đặt tên CinemaScope và ra mắt với The Robe năm 1953, khung 2,55:1. Ống CinemaScope đời đầu làm mặt người bè ra khi quay gần, hiện tượng dân trong nghề gọi là "anamorphic mumps". Panavision, thành lập năm 1954, giải quyết lỗi này bằng ống Auto Panatar cuối thập niên 1950 và dần thay thế CinemaScope trên toàn ngành. Các hãng ngoài Mỹ lập tức làm hệ tương tự: TohoScope ở Nhật, Dyaliscope và Franscope ở Pháp, nhờ đó [[akira-kurosawa|Kurosawa]] và các đạo diễn [[french-new-wave|Làn sóng mới Pháp]] có màn ảnh rộng của riêng mình.\n\nTừ thập niên 1980, Super 35 cho phép quay ống cầu rồi cắt thành khung scope, nên nhiều đạo diễn rời bỏ anamorphic. Khi máy quay kỹ thuật số thay phim nhựa, xu hướng đảo chiều: chính những khuyết tật của ống anamorphic, tức flare, bokeh ô-van và viền mềm, trở thành thứ người ta tìm kiếm để hình ảnh số bớt vô trùng. Ngày nay ống anamorphic có đủ loại hệ số nén và mức giá, kể cả cho người làm phim độc lập.',
  milestones: [
    { year: 'khoảng 1926–1927', text: 'Henri Chrétien hoàn thiện hệ thống thấu kính nén hình Hypergonar.' },
    { year: '1953', text: '20th Century-Fox ra mắt CinemaScope với The Robe, khung 2,55:1, mở đầu thời đại màn ảnh rộng anamorphic.' },
    { year: '1954', text: 'Panavision được thành lập, ban đầu làm thấu kính cho máy chiếu CinemaScope.' },
    { year: 'cuối thập niên 1950', text: 'Ống Auto Panatar của Panavision khắc phục hiện tượng méo mặt khi quay cận và dần thành chuẩn của Hollywood.' },
    { year: '1970', text: 'Chuẩn chiếu anamorphic được điều chỉnh, tỉ lệ khung từ 2,35:1 thành 2,39:1.' },
    { year: '2009', text: 'Star Trek của J.J. Abrams biến flare anamorphic thành chữ ký hình ảnh, châm ngòi cho làn sóng bắt chước và tranh cãi.' },
    { year: '2015', text: 'The Hateful Eight hồi sinh hệ Ultra Panavision 70 với khung 2,76:1.' },
  ],
  artistry:
    'Khi CinemaScope ra đời, nhiều đạo diễn nghi ngờ. Câu giễu của Fritz Lang trong Contempt, rằng định dạng này chỉ hợp với rắn và đám tang, tóm gọn nỗi lo chung: khung quá dài để quay một gương mặt. Nhưng chính giới hạn đó sinh ra một lối dàn cảnh mới. Các nhà phê bình của Cahiers du cinéma ca ngợi màn ảnh rộng vì nó khuyến khích cảnh dài và dàn dựng theo chiều ngang. Kurosawa, Nicholas Ray, Otto Preminger và sau này là [[paul-thomas-anderson|Paul Thomas Anderson]] đều biến chiều rộng thành chất liệu kịch.\n\nTrong thời kỹ thuật số, giá trị của anamorphic dịch từ hình dạng khung sang kết cấu hình ảnh. Bokeh ô-van và flare ngang được coi là dấu hiệu của "chất điện ảnh", đến mức có filter và phần mềm giả lập chúng. Đây cũng là chỗ dễ sa vào sáo: flare gắn vào mọi cảnh, khung scope cho những câu chuyện không cần chiều ngang. Anamorphic đáng giá nhất khi cả hai cùng làm việc: bố cục thật sự cần khung rộng, và sự không hoàn hảo của thấu kính thật sự phục vụ cảm xúc của cảnh.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 4, cost: 4 },
  moods: ['awe', 'elegance', 'nostalgia', 'isolation', 'romance'],
  related: [
    { id: 'aspect-ratio', note: 'Anamorphic là một cách kỹ thuật để đạt khung 2,39:1; tỉ lệ khung là kết quả, ống kính là phương tiện.' },
    { id: 'lens-flare', note: 'Flare vệt ngang màu xanh là dấu hiệu dễ nhận nhất của ống anamorphic.' },
    { id: 'bokeh', note: 'Ống anamorphic kéo các đĩa sáng ngoài vùng nét thành hình ô-van đứng.' },
    { id: 'shallow-focus', note: 'Cùng góc nhìn ngang, anamorphic dùng tiêu cự dài gấp đôi nên vùng nét mỏng hơn ống cầu.' },
    { id: 'wide-shot', note: 'Khung scope tự nhiên hợp với cảnh rộng, nơi bối cảnh và nhiều nhân vật cùng hiện diện.' },
    { id: 'negative-space', note: 'Chiều ngang dư dả cho phép dùng khoảng trống lớn để nói về sự cô độc hay xa cách.' },
    { id: 'split-diopter', note: 'Giải pháp thập niên 1970 để có hai lớp nét trên ống anamorphic vốn có vùng nét mỏng.' },
  ],
  references: [
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Lịch sử kỹ thuật của CinemaScope và các hệ màn ảnh rộng.' },
    { title: 'On the History of Film Style', author: 'David Bordwell', kind: 'book', note: 'Bàn về dàn cảnh trong màn ảnh rộng thời kỳ đầu.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Anamorphic format', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Anamorphic_format' },
    { title: 'CinemaScope', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/CinemaScope' },
  ],
} satisfies Technique;
