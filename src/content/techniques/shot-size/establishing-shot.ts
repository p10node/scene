import type { Technique } from '../../types';

export default {
  id: 'establishing-shot',
  category: 'shot-size',
  name: 'Establishing Shot',
  nameVi: 'Cảnh thiết lập',
  aliases: ['Cảnh giới thiệu bối cảnh', 'Toàn cảnh mở cảnh', 'Exterior establishing shot'],
  tagline: 'Toà nhà, thành phố hay con đường trước khi vào cảnh: khung hình trả lời câu hỏi đầu tiên của khán giả, ta đang ở đâu.',
  definition:
    'Establishing shot là cú máy đặt ở đầu một cảnh hoặc một đoạn phim để cho khán giả biết hành động sắp diễn ra ở đâu, khi nào, và đôi khi trong không khí nào. Nó thường là [[wide-shot|toàn cảnh]] hoặc [[extreme-wide-shot|đại cảnh]] bên ngoài một toà nhà, một con phố, đường chân trời của thành phố, nhưng cũng có thể là một chi tiết đủ nói lên địa điểm: tấm biển hiệu, chiếc đồng hồ trên tường, ánh đèn đêm của một ô cửa sổ.\n\nĐịnh nghĩa của nó nằm ở chức năng chứ không ở cỡ cảnh. Khác với [[master-shot]], vốn ghi lại toàn bộ diễn xuất của một cảnh từ một vị trí bao quát, cảnh thiết lập thường không chứa hành động chính và chỉ dài vài giây. Khi phim quay lại cùng địa điểm sau một đoạn ở cỡ gần, cú máy nhắc lại bối cảnh được gọi là re-establishing shot.',
  purpose: [
    'Định hướng không gian: khán giả biết nhân vật đang ở toà nhà nào, thành phố nào, trước khi cảnh thoại bắt đầu.',
    'Báo thời gian và nhịp chuyển: ngày hay đêm, mùa nào, bao lâu sau cảnh trước. Một cảnh thiết lập là dấu chấm câu giữa hai cảnh.',
    'Dựng không khí: cùng một ngôi nhà, quay lúc bình minh trong sương hay lúc nửa đêm dưới mưa sẽ báo trước hai câu chuyện khác nhau.',
    'Tạo quy mô và ý nghĩa: đặt nhân vật giữa thành phố khổng lồ hay vùng hoang mạc cho thấy vị trí nhỏ bé của họ.',
    'Cho nhịp phim thở: sau một đoạn dồn dập, cú máy tĩnh và rộng giúp khán giả nghỉ trước cảnh tiếp theo.',
  ],
  whenToUse: [
    'Đầu phim, để giới thiệu thế giới câu chuyện.',
    'Khi chuyển sang một địa điểm mới hoặc một khoảng thời gian mới.',
    'Khi quay lại địa điểm cũ sau nhiều cảnh, để nhắc khán giả.',
    'Khi chính địa điểm mang ý nghĩa: ngôi nhà ma, nhà tù, khách sạn biệt lập.',
    'Không nên dùng theo phản xạ trước mọi cảnh: nếu khán giả đã biết nhân vật ở đâu, cảnh thiết lập chỉ kéo chậm nhịp.',
  ],
  howTo: [
    'Xác định điều cảnh thiết lập phải trả lời: địa điểm, thời gian, không khí. Một cú máy tốt trả lời cả ba mà không cần chữ.',
    'Chọn ống: 18–35mm (Super 35) cho toàn cảnh bao quát toà nhà hay con phố; ống tele 135–300mm từ xa để nén đường chân trời thành phố thành một mảng dày đặc.',
    'Quay vào giờ mang thông tin: magic hour, lúc đèn đường vừa bật, sương sớm. Cảnh đêm thành phố thường quay lúc chạng vạng (blue hour) để vẫn thấy hình khối toà nhà.',
    'Dẫn mắt về nơi cảnh sẽ diễn ra: một ô cửa sổ sáng đèn, chiếc xe dừng trước cổng, hoặc máy lia, cẩu, đẩy về phía đó.',
    'Giữ thời lượng ngắn, 2–5 giây cho cú tĩnh, trừ khi chính cú máy là màn mở đầu có chủ đích.',
    'Đưa âm thanh của cảnh sau vào sớm (J-cut) để cảnh thiết lập nối liền với nội cảnh.',
    'Ít tiền: quay mặt ngoài một địa điểm thật rồi dựng nội cảnh ở chỗ khác; dùng drone hoặc tư liệu có bản quyền cho cảnh thành phố từ trên cao.',
  ],
  pitfalls: [
    'Cảnh thiết lập không khớp với nội cảnh: toà nhà năm tầng nhưng nhân vật nhìn ra từ tầng hai mươi, ngoài trời là ban ngày mà trong phòng là đêm.',
    'Dùng tư liệu quá quen mắt: tháp Eiffel hay cầu Cổng Vàng xuất hiện trong vô số phim, khán giả mất cảm giác về một địa điểm cụ thể.',
    'Lặp lại một cú máy y hệt mỗi lần quay về địa điểm, theo kiểu sitcom, khiến phim máy móc. Đổi giờ, đổi góc, đổi thời tiết.',
    'Kéo quá dài vì cảnh đẹp: cảnh thiết lập phục vụ câu chuyện, không phải phim du lịch.',
  ],
  specs: [
    { label: 'Cỡ cảnh', value: 'Toàn cảnh hoặc đại cảnh, đôi khi là một chi tiết' },
    { label: 'Ống kính', value: '18–35mm, hoặc tele 135–300mm để nén' },
    { label: 'Thời lượng', value: '2–5 giây cho cú tĩnh' },
    { label: 'Thiết bị', value: 'Chân máy, cẩu, drone hoặc trực thăng' },
  ],
  variants: [
    {
      name: 'Cảnh thiết lập ngoại cảnh',
      text: 'Mặt tiền toà nhà hay con phố trước khi cắt vào nội cảnh. Kiểu phổ biến nhất, đặc biệt trên truyền hình.',
    },
    {
      name: 'Cảnh thiết lập từ trên cao',
      text: 'Trực thăng hoặc drone bay qua thành phố, vùng núi, con đường. Thường dùng để mở phim.',
    },
    {
      name: 'Re-establishing shot',
      text: 'Nhắc lại bối cảnh giữa cảnh hoặc khi quay lại địa điểm cũ, thường rộng hơn hẳn các cỡ trước đó.',
    },
    {
      name: 'Cảnh thiết lập trì hoãn',
      text: 'Cố ý giấu bối cảnh, mở bằng cận cảnh hay chi tiết và chỉ cho thấy toàn cảnh sau đó, để tạo tò mò hoặc bất ngờ.',
    },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujirō Ozu',
      craft: 'Quay phim: Yūharu Atsuta',
      scene:
        'Phim mở ở Onomichi bằng một loạt cú máy tĩnh: bến cảng, con thuyền chạy ngang, trẻ em đi học, đoàn tàu hoả. Chỉ sau đó máy mới vào trong nhà, nơi hai ông bà đang chuẩn bị lên Tokyo.',
      why: 'Những cú máy mà giới phê bình gọi là pillow shot không chỉ cho biết địa điểm mà đặt câu chuyện của một gia đình vào nhịp sống bình thản của cả thị trấn. Cảnh thiết lập trở thành khoảng lặng chiêm nghiệm.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: John L. Russell',
      scene:
        'Máy bay ngang thành phố Phoenix, chữ trên màn ảnh ghi tên thành phố, ngày và giờ chính xác. Máy tiến dần tới một toà nhà, lách qua ô cửa sổ khép hờ vào căn phòng khách sạn nơi Marion và Sam đang ở bên nhau.',
      why: 'Cảnh thiết lập đi từ toàn thành phố tới một ô cửa sổ, như con mắt tò mò chọn ngẫu nhiên một căn phòng. Dòng chữ ghi ngày giờ mang giọng phóng sự, khiến điều sắp xảy ra trông như chuyện có thật.',
    },
    {
      film: 'Manhattan',
      year: 1979,
      director: 'Woody Allen',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Phim mở bằng chuỗi cảnh New York đen trắng: đường chân trời, phố xá, cầu, mái nhà, trên nền Rhapsody in Blue của Gershwin, khép lại bằng pháo hoa trên bầu trời thành phố.',
      why: 'Cả chuỗi là một cảnh thiết lập kéo dài, giới thiệu không chỉ địa điểm mà cả nhân vật chính thứ hai của phim: thành phố như Isaac lãng mạn hoá nó trong lời dẫn.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      scene:
        'Máy bay từ trên cao theo chiếc xe nhỏ của gia đình Torrance đang leo con đường núi giữa rừng thông, kèm nhạc điện tử nặng nề, rồi cắt tới khách sạn Overlook lọt thỏm giữa núi.',
      why: 'Trước khi một lời thoại vang lên, khán giả đã biết khách sạn biệt lập đến mức nào. Máy lượn theo chiếc xe như một kẻ rình rập, nên cảnh thiết lập vừa cho thông tin vừa báo trước tai hoạ.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Alfonso Cuarón',
      scene:
        'Phim mở bằng một cú máy dài nhìn xuống nền gạch: nước xà phòng tràn qua từng đợt, phản chiếu một chiếc máy bay bay ngang. Chỉ khi máy ngẩng lên, khán giả mới thấy Cleo đang lau lối đi dẫn vào ngôi nhà.',
      why: 'Một cảnh thiết lập bị trì hoãn: thay vì toàn cảnh thành phố Mexico, khán giả nhận ra nơi chốn qua công việc lặp lại của người giúp việc, từ đúng mặt sàn mà Cleo lau mỗi ngày.',
    },
  ],
  history:
    'Thời phim câm đầu tiên, gần như mọi cảnh là một khung rộng duy nhất, nên không cần cảnh thiết lập riêng. Khi các nhà làm phim Mỹ thập niên 1910 bắt đầu chia cảnh thành nhiều cỡ, họ cần một cú máy rộng ở đầu để khán giả nắm không gian trước khi bị đưa vào cận cảnh. Mô hình toàn cảnh thiết lập, rồi trung cảnh, rồi cận cảnh trở thành nền tảng của [[continuity-editing|dựng liên tục]] và của [[classical-hollywood|Hollywood cổ điển]].\n\nTrong hệ thống xưởng phim, cảnh thiết lập ngoại cảnh thường được quay riêng, có khi bởi đội hai, hoặc lấy từ kho tư liệu, rồi ghép với nội cảnh dựng trong trường quay. [[yasujiro-ozu|Ozu]] đi theo hướng khác: những cú máy tĩnh về ống khói, dây phơi, bến cảng của ông vừa thiết lập địa điểm vừa tạo khoảng nghỉ giữa các cảnh, được nhà phê bình Noël Burch gọi là pillow shot.\n\nTừ thập niên 1950 và 1960, trực thăng cho phép những cảnh thiết lập bay ngang thành phố và núi non, như mở đầu của Psycho (1960) hay The Sound of Music (1965). Truyền hình biến cảnh thiết lập ngoại cảnh thành công thức, nhất là sitcom với một mặt tiền toà nhà lặp lại mỗi tập. Các đạo diễn hiện đại thường chơi với quy ước này: trì hoãn hoặc bỏ hẳn cảnh thiết lập để khán giả mất phương hướng, hoặc biến nó thành một màn mở đầu dài. Drone từ thập niên 2010 khiến cảnh thiết lập từ trên cao rẻ và phổ biến tới mức dễ thành sáo.',
  milestones: [
    { year: '1910s', text: 'Dựng phân tích hình thành ở Mỹ; toàn cảnh mở đầu cảnh trở thành quy ước.' },
    { year: '1953', text: 'Tokyo Story: Ozu dùng các cú máy tĩnh về thị trấn như cảnh thiết lập và khoảng nghỉ giữa các cảnh.' },
    { year: '1960', text: 'Psycho mở bằng cảnh bay qua Phoenix kèm chữ ghi ngày giờ, rồi lách vào một ô cửa sổ.' },
    { year: '1965', text: 'The Sound of Music mở bằng cảnh trực thăng bay qua dãy Alps tới chỗ Maria đang hát trên đồi.' },
    { year: '1980', text: 'The Shining mở bằng cảnh bay theo chiếc xe lên núi, biến cảnh thiết lập thành điềm báo.' },
    { year: '2010s', text: 'Drone làm cảnh thiết lập từ trên cao trở nên rẻ và phổ biến trong phim, truyền hình và video trực tuyến.' },
  ],
  artistry:
    'Cảnh thiết lập thường bị coi là phần việc hành chính của phim: một cú máy cần có để khán giả khỏi lạc. Nhưng những đạo diễn giỏi biến nó thành nơi đặt giọng điệu. Mở đầu The Shining hay Manhattan không chỉ cho biết địa điểm mà còn cho biết bộ phim nhìn địa điểm đó thế nào: một khách sạn biệt lập như cái bẫy, một thành phố được tô hồng qua con mắt người kể.\n\nSáo ngữ xuất hiện khi cảnh thiết lập chỉ là phản xạ: mặt tiền toà nhà, đường chân trời quen thuộc, cú drone bay qua thành phố trước mỗi cảnh, đúng công thức truyền hình. Một số đạo diễn coi việc bỏ qua cảnh thiết lập là lựa chọn nghệ thuật, đẩy khán giả thẳng vào giữa hành động và chỉ cho thấy không gian khi nó trở nên có nghĩa. Ozu và Cuarón đại diện cho hai cách làm có giá trị: một bên biến cảnh thiết lập thành nhịp thở của phim, bên kia gắn nó với góc nhìn của nhân vật.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 2 },
  moods: ['objectivity', 'calm', 'awe', 'mystery'],
  related: [
    { id: 'wide-shot', note: 'Cỡ cảnh thường dùng nhất cho cảnh thiết lập.' },
    { id: 'extreme-wide-shot', note: 'Cảnh thiết lập thành phố hoặc thiên nhiên thường ở cỡ đại cảnh.' },
    { id: 'master-shot', note: 'Dễ nhầm: master ghi trọn diễn xuất của cảnh, cảnh thiết lập chỉ giới thiệu nơi chốn trong vài giây.' },
    { id: 'aerial-shot', note: 'Cách quen thuộc để thiết lập thành phố, núi non hay một hành trình dài.' },
    { id: 'continuity-editing', note: 'Cảnh thiết lập là bước đầu của mô hình dựng liên tục: rộng trước, gần sau.' },
    { id: 'reveal-shot', note: 'Cảnh thiết lập trì hoãn biến việc cho thấy không gian thành một khoảnh khắc phát lộ.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Vai trò của cảnh thiết lập trong hệ thống dựng liên tục.' },
    { title: 'To the Distant Observer: Form and Meaning in the Japanese Cinema', author: 'Noël Burch', year: 1979, kind: 'book', note: 'Nơi khái niệm pillow shot được dùng để mô tả các cú máy chuyển cảnh của Ozu.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Establishing shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Establishing_shot' },
  ],
} satisfies Technique;
