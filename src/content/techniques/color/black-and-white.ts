import type { Technique } from '../../types';

export default {
  id: 'black-and-white',
  category: 'color',
  name: 'Black and White',
  nameVi: 'Phim đen trắng',
  abbr: 'B&W',
  aliases: ['Monochrome', 'Noir et blanc', 'Đen trắng', 'Black-and-white cinematography'],
  tagline: 'Bỏ hết sắc màu, chỉ giữ lại ánh sáng: thế giới được viết lại bằng một thang xám từ đen sâu tới trắng.',
  definition:
    'Black and white (đen trắng) là hình ảnh chỉ ghi độ sáng, không ghi sắc màu: mọi thứ trong khung được dịch thành một thang xám liên tục từ đen sâu tới trắng. Một chiếc váy đỏ và một bức tường xanh lá có cùng độ sáng sẽ hoà thành cùng một sắc xám, nên người quay phim phải nghĩ bằng sáng tối, tương phản và chất bề mặt thay vì bằng màu.\n\nCho tới giữa thập niên 1960, phần lớn phim truyện vẫn quay đen trắng vì phim màu đắt và đòi nhiều ánh sáng. Ngày nay nó là một lựa chọn thẩm mỹ: quay trên phim âm bản đen trắng, dùng cảm biến đơn sắc, hoặc quay màu rồi chuyển đổi ở khâu [[color-grading]]. Đen trắng khác [[monochromatic-color|phối màu đơn sắc]], vốn vẫn giữ một sắc màu chủ đạo, và khác [[selective-color]], nơi một mảng màu được giữ lại trên nền xám.',
  purpose: [
    'Dồn chú ý vào hình khối và gương mặt: không có màu làm phân tán, mắt người xem đọc đường nét, ánh sáng và biểu cảm rõ hơn.',
    'Đẩy hình ảnh khỏi đời thực: một thế giới không màu tự nó đã là sự trừu tượng, đặt câu chuyện vào vùng ký ức, giấc mơ hay ngụ ngôn.',
    'Gợi một thời đã qua: khán giả gắn đen trắng với ảnh tư liệu, phim thời sự và điện ảnh cổ điển, nên nó mặc nhiên mang sắc thái lịch sử hoặc hoài niệm.',
    'Biến tương phản sáng tối thành chất liệu kể chuyện chính: bóng đổ, ánh sáng ngược và vùng tối sâu gánh phần việc mà màu sắc thường đảm nhiệm.',
    'Giảm tính giật gân của bạo lực: máu thành đen, cảnh tàn khốc mang dáng dấp tư liệu hơn là cảnh tượng.',
  ],
  whenToUse: [
    'Phim lấy bối cảnh lịch sử muốn gợi chất liệu ảnh tư liệu của thời đó.',
    'Phim tâm lý hoặc phim tác giả cần dồn sự chú ý vào gương mặt, cử chỉ và bố cục.',
    'Đoạn hồi tưởng, giấc mơ hoặc một thế giới khác hẳn phần còn lại khi phim chính là phim màu.',
    'Dự án kinh phí thấp có bối cảnh, phục trang lộn xộn về màu: đen trắng hợp nhất tất cả về một bảng tông.',
    'Không nên chọn chỉ để trông "nghệ thuật": nếu câu chuyện cần màu để phân biệt nhân vật, thời gian hay cảm xúc, đen trắng sẽ lấy đi công cụ đó.',
  ],
  howTo: [
    'Quyết định từ tiền kỳ và thử sớm: chụp ảnh đen trắng bối cảnh, phục trang, tông da diễn viên. Hai màu khác sắc nhưng cùng độ sáng (đỏ và xanh lá là cặp kinh điển) sẽ thành cùng một mảng xám, nên phải tách chủ thể khỏi nền bằng độ sáng chứ không bằng màu.',
    'Thiết kế bối cảnh theo giá trị sáng tối: đánh dấu từng bề mặt trên một thang xám khoảng 10 bậc, cho nhân vật chính mặc tông tương phản với tường phía sau, tăng chất liệu bề mặt như gỗ, đá, vải thô vì kết cấu thay vai trò của màu.',
    'Chiếu sáng để tách lớp: dùng backlight hoặc rim light tách tóc và vai khỏi nền, chủ động tạo vùng tối, tỉ lệ key/fill 4:1 tới 8:1 cho không khí kịch tính. Cho monitor trên trường quay hiển thị LUT đen trắng để cả ê-kíp nhìn đúng thứ khán giả sẽ thấy.',
    'Điều khiển tông bằng kính lọc màu khi quay phim đen trắng: kính vàng (#8) làm trời xanh tối nhẹ, cam (#21) và đỏ (#25) làm trời gần đen và mây nổi bật, xanh lá (#11) làm da và môi sẫm hơn. Khi quay số, làm việc tương đương bằng channel mixer ở hậu kỳ.',
    'Chọn cách ghi hình: quay màu dạng RAW hoặc log rồi chuyển đổi ở khâu grading cho nhiều quyền kiểm soát nhất; máy chỉ ghi đen trắng như các phiên bản Monochrome của RED không có lớp lọc Bayer nên nét và nhạy sáng hơn; phim nhựa Kodak Double-X 5222 cho hạt và tông đặc trưng.',
    'Grading: đặt điểm đen và điểm trắng trước, rồi dùng đường cong nặn vùng trung gian. Pha trộn các kênh R, G, B trước khi khử màu thay vì chỉ kéo saturation về 0, và thêm hạt nhẹ để các mảng xám mịn không trông như video.',
    'Phương án ít tiền: bật picture profile đen trắng trên máy mirrorless hoặc điện thoại chỉ để ngắm, vẫn ghi màu để chuyển đổi ở hậu kỳ; channel mixer trong bản miễn phí của DaVinci Resolve đủ thay cho cả bộ kính lọc màu.',
  ],
  pitfalls: [
    'Chỉ kéo saturation về 0: hình xám đục, thiếu điểm đen và điểm trắng. Chuyển đổi bằng channel mixer hoặc công cụ đen trắng chuyên dụng rồi dựng lại tương phản.',
    'Chủ thể chìm vào nền vì cùng độ sáng dù khác màu. Kiểm tra trên monitor đen trắng ngay tại hiện trường, không đợi tới phòng grading.',
    'Chiếu sáng phẳng theo thói quen phim màu: không còn màu để tạo chiều sâu, hình trở nên dẹt. Cần backlight, vùng tối và tương phản rõ hơn mức quen dùng.',
    'Coi đen trắng như bộ lọc hoài cổ phủ lên mọi thứ: khán giả nhận ra ngay khi lựa chọn không gắn với chủ đề. Phải trả lời được câu "mất màu thì câu chuyện được gì".',
  ],
  specs: [
    { label: 'Phim nhựa', value: 'Kodak Eastman Double-X 5222, EI 250 ánh sáng ngày' },
    { label: 'Kính lọc tông', value: 'Vàng #8, cam #21, đỏ #25, xanh lá #11' },
    { label: 'Giám sát', value: 'LUT đen trắng trên monitor và kính ngắm' },
    { label: 'Tỉ lệ sáng', value: 'Key/fill 4:1 đến 8:1 cho không khí kịch tính' },
    { label: 'Hậu kỳ', value: 'Channel mixer trước khi khử màu, dựng lại tương phản, thêm hạt nhẹ' },
  ],
  variants: [
    {
      name: 'Đen trắng tương phản cao',
      text: 'Đen sâu, trắng gắt, ít vùng xám trung gian, thường đi cùng low-key lighting. Dấu hiệu của film noir và các phim cần không khí đe doạ.',
    },
    {
      name: 'Đen trắng xám mềm',
      text: 'Thang xám rộng, tương phản thấp, ánh sáng dịu, gần với ảnh tư liệu. Hợp với phim hiện thực và phim muốn sự điềm tĩnh, quan sát.',
    },
    {
      name: 'Nhuộm và đổi tông (tinting, toning)',
      text: 'Thời phim câm, nhiều bản chiếu được nhuộm màu từng đoạn: xanh lam cho cảnh đêm, hổ phách cho nội cảnh, đỏ cho lửa. Toning thay bạc bằng hợp chất có màu, như sắc nâu sepia.',
    },
    {
      name: 'Mô phỏng phim orthochromatic',
      text: 'Phim thời kỳ đầu không nhạy với đỏ nên da và môi sẫm, trời trắng bệch. The Lighthouse (2019) dùng kính lọc chế riêng trên phim đen trắng để tái tạo vẻ ngoài này.',
    },
    {
      name: 'Cảm biến đơn sắc',
      text: 'Máy quay số bỏ lớp lọc màu Bayer, mỗi điểm ảnh chỉ ghi độ sáng. Hình nét hơn và nhạy sáng hơn, nhưng không thể chuyển ngược sang màu hay pha kênh ở hậu kỳ.',
    },
  ],
  examples: [
    {
      film: 'Rashomon',
      year: 1950,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Kazuo Miyagawa',
      scene:
        'Người tiều phu vác rìu đi sâu vào rừng. Máy quay theo ông dưới tán cây, nắng xuyên lá đổ những mảng sáng tối chạy trên người và lưỡi rìu; Miyagawa chĩa máy thẳng vào mặt trời qua tán lá.',
      why: 'Không có màu, khu rừng trở thành một tấm bản đồ sáng tối luôn chuyển động, khớp với câu chuyện mà sự thật lay động theo từng lời kể. Ánh sáng tự nó trở thành nhân vật.',
    },
    {
      film: 'The Third Man',
      year: 1949,
      director: 'Carol Reed',
      craft: 'Quay phim: Robert Krasker',
      scene:
        'Đêm ở Vienna, Holly Martins đứng dưới phố thì một ô cửa sổ bật đèn, ánh sáng hắt vào khung cửa tối và để lộ gương mặt Harry Lime đang mỉm cười, con mèo nằm bên chân hắn.',
      why: 'Mặt đường ướt, bóng đổ dài và tương phản gắt biến thành phố hậu chiến thành một mê cung đạo đức. Krasker đoạt giải Oscar quay phim đen trắng cho phim này.',
    },
    {
      film: 'Raging Bull',
      year: 1980,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Michael Chapman',
      scene:
        'Đề mục mở đầu: Jake LaMotta trong áo choàng có mũ khởi động một mình trên võ đài, quay chậm qua hàng dây đài, trên nền đoạn intermezzo của Cavalleria rusticana. Giữa phim, những thước phim gia đình quay màu chen vào rồi lại trả về đen trắng.',
      why: 'Đen trắng tách bộ phim khỏi các phim quyền anh màu mè cùng thời và đặt nó vào chất liệu ảnh báo chí thể thao thập niên 1940–1950. Đoạn phim gia đình màu duy nhất càng làm phần còn lại thêm khắc nghiệt.',
    },
    {
      film: 'Ida',
      year: 2013,
      director: 'Paweł Pawlikowski',
      craft: 'Quay phim: Łukasz Żal, Ryszard Lenczewski',
      scene:
        'Anna, một nữ tu tập sự, cùng người dì đi tìm mộ cha mẹ ở vùng quê Ba Lan thập niên 1960. Khung 4:3 bất động, nhân vật thường bị đẩy xuống mép dưới, phía trên là bầu trời xám hoặc bức tường trống chiếm gần hết khung.',
      why: 'Đen trắng và khoảng trống lớn trên đầu nhân vật gợi sức nặng của lịch sử đè lên những con người nhỏ bé. Phim đoạt Oscar phim nói tiếng nước ngoài, lần đầu tiên cho điện ảnh Ba Lan.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Alfonso Cuarón',
      scene:
        'Cảnh mở đầu: máy nhìn xuống nền gạch lối đi trong nhà, từng đợt nước xà phòng tràn qua, phản chiếu ô trời và một chiếc máy bay bay ngang. Cleo, người giúp việc, đang lau sàn.',
      why: 'Quay bằng máy số khổ lớn ARRI Alexa 65, đen trắng của Cuarón sắc nét và trong trẻo, không giả hạt phim cũ. Đó là ký ức được nhìn bằng con mắt hiện đại, vừa gần gũi vừa có khoảng cách.',
    },
  ],
  history:
    'Trong nửa thế kỷ đầu, đen trắng không phải lựa chọn mà là giới hạn kỹ thuật. Phim orthochromatic thời kỳ đầu không nhạy với màu đỏ: môi và má hồng in thành tối, trời xanh thành trắng bệch, nên diễn viên phải trang điểm bằng những tông đặc biệt. Phim panchromatic nhạy với toàn dải màu xuất hiện từ đầu thập niên 1920 và tới cuối thập niên đó đã thành tiêu chuẩn, cho thang xám tự nhiên hơn. Nhiều bản chiếu phim câm còn được nhuộm màu từng đoạn để báo ngày, đêm hay lửa cháy.\n\nThời hoàng kim của đen trắng kéo dài từ thập niên 1930 tới 1950: [[gregg-toland|Gregg Toland]] với deep focus trong Citizen Kane (1941), [[film-noir]] với bóng đổ gắt, [[italian-neorealism|Tân hiện thực Ý]] với phố xá thật, [[kazuo-miyagawa|Kazuo Miyagawa]] với ánh nắng xuyên rừng trong Rashomon (1950). Từ 1939 đến 1966, Viện Hàn lâm Mỹ gần như năm nào cũng trao giải quay phim riêng cho phim đen trắng và phim màu. Khi phim màu rẻ dần và truyền hình màu phổ biến, đen trắng hiếm đi nhanh chóng từ cuối thập niên 1960, và năm 1967 hai hạng mục được gộp làm một.\n\nTừ đó, chọn đen trắng là một tuyên bố. The Last Picture Show (1971), Raging Bull (1980), Schindler\'s List (1993), Ida (2013), Roma (2018) và The Lighthouse (2019) dùng nó để gợi lịch sử, ký ức hoặc một thế giới khắc nghiệt. Máy quay số khiến lựa chọn này rẻ hơn, và một số phim còn phát hành thêm bản đen trắng sau bản màu, như bản "Black & Chrome" của Mad Max: Fury Road hay bản đen trắng của Parasite.',
  milestones: [
    { year: '1920s', text: 'Phim panchromatic dần thay thế phim orthochromatic, cho thang xám tự nhiên hơn với da người và bầu trời.' },
    { year: '1939', text: 'Viện Hàn lâm Mỹ bắt đầu trao giải quay phim riêng cho phim đen trắng và phim màu.' },
    { year: '1941', text: 'Citizen Kane của Orson Welles và Gregg Toland đẩy tương phản sáng tối và deep focus lên mức chưa từng có.' },
    { year: '1967', text: 'Hai hạng mục giải quay phim được gộp làm một, ghi nhận việc phim màu đã thành tiêu chuẩn.' },
    { year: '1993', text: 'Schindler\'s List chứng minh phim đen trắng vẫn có thể là bom tấn và đoạt Oscar quay phim.' },
    { year: '2018', text: 'Roma, quay đen trắng bằng máy số khổ lớn, mang về cho Alfonso Cuarón giải Oscar quay phim.' },
  ],
  artistry:
    'Đen trắng buộc người làm phim nói bằng những thứ cơ bản nhất của hình ảnh: ánh sáng, bóng tối, đường nét, chất liệu. Không còn màu để che đi một bố cục yếu hay một khung hình chiếu sáng phẳng, nên đây thường được xem là trường học khắc nghiệt nhất của nghề quay phim. Ở những phim hay nhất, sự trừu tượng ấy tạo ra khoảng cách có chủ đích: Ida và Roma không tái hiện quá khứ như nó từng có màu, mà như cách ta nhớ về nó qua ảnh cũ.\n\nGiới hạn của đen trắng là nó dễ bị đọc như một nhãn dán "phim nghệ thuật" hay "phim lịch sử". Nhà phát hành thường e ngại vì khán giả đại chúng coi đen trắng là cũ, và dùng nó chỉ để tạo vẻ sang dễ thành kiểu cách. Những lựa chọn thuyết phục, từ [[akira-kurosawa|Kurosawa]] tới [[alfonso-cuaron|Cuarón]], đều coi thang xám là một bảng màu đầy đủ, được thiết kế từ phục trang, bối cảnh tới ánh sáng, chứ không phải màu bị lấy đi ở phút cuối.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 2, cost: 2 },
  moods: ['nostalgia', 'realism', 'melancholy', 'elegance'],
  related: [
    { id: 'monochromatic-color', note: 'Vẫn giữ một sắc màu chủ đạo; đen trắng bỏ hẳn sắc màu, chỉ còn độ sáng.' },
    { id: 'selective-color', note: 'Giữ lại một mảng màu trên nền đen trắng để nhấn mạnh một chi tiết.' },
    { id: 'technicolor', note: 'Thái cực đối lập của thời cổ điển: màu bão hoà, rực rỡ, cạnh tranh với đen trắng từ thập niên 1930.' },
    { id: 'low-key-lighting', note: 'Cặp đôi kinh điển của đen trắng tương phản cao trong film noir.' },
    { id: 'chiaroscuro', note: 'Tương phản sáng tối mạnh trở thành công cụ tạo khối chính khi không còn màu.' },
    { id: 'color-grading', note: 'Khâu chuyển đổi và tạo tông đen trắng khi quay bằng máy số.' },
  ],
  references: [
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book', note: 'Cẩm nang chiếu sáng của một bậc thầy film noir, viết cho thời đen trắng.' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu về lịch sử nghề quay phim, nhiều phần dành cho thời đen trắng.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Black and white', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Black_and_white' },
  ],
} satisfies Technique;
