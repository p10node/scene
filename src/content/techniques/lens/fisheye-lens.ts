import type { Technique } from '../../types';

export default {
  id: 'fisheye-lens',
  category: 'lens',
  name: 'Fisheye Lens',
  nameVi: 'Ống kính mắt cá',
  aliases: ['Fish-eye lens', 'Ống fisheye', 'Ống mắt cá', 'Ống kính siêu rộng cong'],
  tagline: 'Thu gần trọn nửa quả cầu trước mặt vào một khung, đổi lại mọi đường thẳng cong vồng như nhìn qua mắt thần gắn trên cửa.',
  definition:
    'Ống kính mắt cá là ống siêu rộng có góc nhìn khoảng 180 độ, đạt được nhờ chấp nhận méo thùng (barrel distortion): mọi đường thẳng không đi qua tâm khung đều bị uốn cong ra ngoài, càng gần mép càng cong. Trên full-frame, ống mắt cá tròn có tiêu cự khoảng 8mm và cho một hình tròn nằm giữa nền đen; ống mắt cá phủ kín khung có tiêu cự khoảng 15–16mm. Trên Super 35 hoặc 16mm, con số tương ứng ngắn hơn, vào khoảng 4–10mm.\n\nĐiểm phân biệt với [[wide-angle-lens|ống góc rộng]] thông thường nằm ở phép chiếu chứ không ở tiêu cự. Ống rộng rectilinear giữ đường thẳng thẳng và kéo dãn vật ở mép; ống mắt cá giữ kích thước vật ở mép gần đúng nhưng bẻ cong đường thẳng. Vật ở sát tâm ống phình to như quả bóng, đường chân trời võng xuống hoặc vồng lên tuỳ máy ngước hay chúc.',
  purpose: [
    'Mô phỏng cái nhìn phi nhân: camera an ninh, mắt thần trên cửa, cỗ máy, con vật. Khán giả hiểu ngay đây không phải mắt người.',
    'Ngoại hiện trạng thái méo mó: say thuốc, hoảng loạn, hoang tưởng được dịch thành một thế giới cong vênh theo đúng nghĩa đen.',
    'Biếm hoạ và hài: gương mặt dí sát ống phình mũi, thu nhỏ thân, biến nhân vật thành hình nộm.',
    'Giam nhân vật trong không gian: tường, trần và sàn cùng uốn quanh họ như thành một cái bể kính.',
    'Phóng đại năng lượng: chuyển động sát máy trở nên cực nhanh và dữ, lý do video trượt ván và hip-hop thập niên 1990 chuộng ống này.',
  ],
  whenToUse: [
    'Cảnh nhìn qua lỗ cửa, camera giám sát, màn hình của một trí tuệ nhân tạo hay thiết bị theo dõi.',
    'Vài khung hình cao trào của một cơn ảo giác, cơn hoảng loạn hoặc cơn say.',
    'Phim có chủ đề giam hãm và soi mói, nơi kiến trúc cần trông như một cái lồng.',
    'Video ca nhạc, thể thao mạo hiểm, cảnh hành động cần cảm giác máy dính vào cơ thể.',
    'Không nên dùng cho cảnh cần khán giả tin vào không gian thật: độ cong lập tức kéo sự chú ý về phía ống kính.',
  ],
  howTo: [
    'Chọn loại hình ảnh trước: mắt cá tròn (hình tròn giữa nền đen, ví dụ 8mm trên full-frame) cho cảm giác lỗ nhìn; mắt cá phủ khung (15–16mm full-frame, 8–10mm Super 35) cho hình chữ nhật cong.',
    'Kiểm tra vòng phủ ảnh của ống với cảm biến: gắn ống thiết kế cho khổ 16mm lên máy Super 35 sẽ cho viền đen hình tròn, có thể là lỗi hoặc là chủ ý.',
    'Đưa máy vào thật gần: chủ thể chính cách kính trước 20–60 cm. Ở xa hơn, mọi thứ thu nhỏ và hiệu ứng chỉ còn là một khung cong trống.',
    'Đặt thứ cần giữ thẳng vào tâm khung và trên các trục đi qua tâm; đặt đường chân trời đúng giữa khung nếu không muốn nó võng.',
    'Dọn bối cảnh 180 độ: chân máy, đèn, ê-kíp và cả chân người cầm máy đều dễ lọt vào. Chiếu sáng bằng đèn có sẵn trong cảnh hoặc treo đèn phía trên, sau máy.',
    'Bảo vệ kính trước: thấu kính lồi không gắn được filter phía trước và rất dễ xước khi quay sát; dùng filter gel gài phía sau nếu ống có khe.',
    'Ít tiền: ống mắt cá lấy nét tay 8mm hoặc 7,5mm của các hãng phụ, hoặc camera hành động; có thể nắn thẳng hoặc tăng độ cong ở hậu kỳ.',
  ],
  pitfalls: [
    'Dùng như ống rộng thông thường để "lấy cho đủ cảnh": kiến trúc cong vênh vô cớ làm khán giả phân tâm.',
    'Dùng quá lâu: hiệu ứng mạnh nên nhàm rất nhanh, sau vài phút chỉ còn là sự khó chịu.',
    'Đặt gương mặt ở mép khung khiến đầu bị uốn cong và kéo dài, khó coi ngay cả khi muốn gây bất an.',
    'Lọt bóng máy, chân máy và thiết bị vào khung vì góc nhìn quá rộng; kiểm tra toàn bộ rìa hình trên monitor trước mỗi đúp.',
    'Loé sáng và quầng mờ khi nguồn sáng mạnh nằm trong khung, vì kính trước lồi không che được bằng loa che nắng.',
  ],
  specs: [
    { label: 'Góc nhìn', value: 'Khoảng 180° (theo đường chéo với loại phủ khung)' },
    { label: 'Tiêu cự (full-frame)', value: '8mm loại tròn; 15–16mm loại phủ khung' },
    { label: 'Tiêu cự (Super 35)', value: 'Khoảng 4–6mm loại tròn; 8–10mm loại phủ khung' },
    { label: 'Khoảng cách tới chủ thể', value: '20–60 cm cho hiệu ứng mạnh nhất' },
    { label: 'Độ sâu trường ảnh', value: 'Gần như toàn bộ khung nét từ vài chục cm tới vô cực' },
  ],
  variants: [
    {
      name: 'Mắt cá tròn (circular)',
      text: 'Vòng ảnh nhỏ hơn cảm biến nên hình là một đĩa tròn giữa nền đen, bao trọn 180 độ theo mọi hướng. Gợi lỗ nhìn, kính tiềm vọng, mắt thần.',
    },
    {
      name: 'Mắt cá phủ khung (full-frame fisheye)',
      text: 'Vòng ảnh trùm kín cảm biến, chỉ đạt 180 độ theo đường chéo. Hình chữ nhật đầy đủ nhưng cong, là loại phổ biến nhất trong phim và video ca nhạc.',
    },
    {
      name: 'Mắt cá cho màn vòm',
      text: 'Hệ thống chiếu vòm như OMNIMAX (1973) quay và chiếu bằng ống mắt cá để phủ kín mái vòm bán cầu; ở đây độ cong được triệt tiêu bởi chính hình dạng màn chiếu.',
    },
  ],
  examples: [
    {
      film: 'Seconds',
      year: 1966,
      director: 'John Frankenheimer',
      craft: 'Quay phim: James Wong Howe',
      scene:
        'Cảnh cuối: nhân vật của Rock Hudson bị trói trên băng ca, vùng vẫy khi bị đẩy dọc hành lang về phòng mổ. Ống cực rộng dí sát mặt, tường và trần cong lại quanh anh.',
      why: 'James Wong Howe dùng ống cực rộng kiểu mắt cá để bóp méo gương mặt và không gian, biến nỗi kinh hoàng của một người hiểu ra mình sắp bị thủ tiêu thành hình ảnh.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Geoffrey Unsworth',
      scene:
        'Các cảnh nhìn từ điểm nhìn của máy tính HAL 9000, chẳng hạn khi Bowman giơ những bức ký hoạ cho HAL xem: phi hành gia và khoang tàu hiện ra trong một khung tròn cong.',
      why: 'Độ cong mắt cá đánh dấu một cái nhìn không phải của người, nhìn thấy tất cả và không chớp. Khán giả chia sẻ điểm nhìn với cỗ máy đúng lúc nó quyết định giết người.',
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Matthew Libatique',
      scene:
        'Sara Goldfarb, lúc này đã lệ thuộc thuốc giảm cân, ngồi trong phòng khám. Ống mắt cá làm căn phòng phình ra quanh bà trong khi mọi người xung quanh chuyển động nhanh bất thường.',
      why: 'Hình ảnh cong cùng nhịp thời gian lệch cho thấy Sara đã trượt khỏi thực tại chung. Người xem thấy thế giới như bà thấy: méo, gấp gáp và thờ ơ.',
    },
    {
      film: 'The Favourite',
      year: 2018,
      director: 'Yorgos Lanthimos',
      craft: 'Quay phim: Robbie Ryan',
      scene:
        'Abigail và Sarah đi dọc các hành lang, phòng ngủ của cung điện. Ống 6mm thu cả căn phòng từ sàn tới trần, tường cong lại như thành một quả cầu thuỷ tinh.',
      why: 'Triều đình hiện ra như một bể cá: rộng thênh thang mà không có lối ra. Độ cong lố bịch của hình ảnh hợp với giọng hài đen và cái nhìn giễu cợt quyền lực của phim.',
    },
    {
      film: 'Poor Things',
      year: 2023,
      director: 'Yorgos Lanthimos',
      craft: 'Quay phim: Robbie Ryan',
      scene:
        'Nhiều cảnh trong nhà Godwin Baxter và trên đường phiêu lưu của Bella hiện ra trong một khung tròn viền đen, như nhìn qua lỗ khoá hay ô cửa tàu.',
      why: 'Ống 4mm vốn làm cho khổ phim nhỏ hơn tạo ra hình tròn có viền tối. Cái nhìn ô cửa ấy biến Bella thành đối tượng bị quan sát, đồng thời gợi sự tò mò trẻ thơ của chính cô.',
    },
  ],
  history:
    'Tên gọi "mắt cá" đến từ nhà vật lý Robert W. Wood. Năm 1906, ông chế một máy ảnh lỗ kim chứa đầy nước để tìm hiểu xem một con cá nhìn thế giới phía trên mặt nước ra sao. Năm 1924, Robin Hill cùng hãng Beck ở London làm ra "Hill Sky Lens", ống mắt cá bằng thuỷ tinh đầu tiên được sản xuất, dùng để chụp toàn bộ bầu trời cho ngành khí tượng. Suốt nửa đầu thế kỷ 20, đây là dụng cụ khoa học chứ chưa phải công cụ nghệ thuật.\n\nĐầu thập niên 1960, Nikon đưa ống mắt cá 8mm tháo lắp được vào hệ máy ảnh phản xạ 35mm, và hình ảnh cong nhanh chóng xuất hiện trên báo ảnh, bìa đĩa nhạc rock. Điện ảnh tiếp nhận nó cùng lúc với làn sóng thể nghiệm hình ảnh giữa thập niên 1960: James Wong Howe dùng ống cực rộng cho cơn ác mộng hoang tưởng Seconds (1966), [[stanley-kubrick|Kubrick]] dùng nó cho con mắt của HAL trong 2001: A Space Odyssey (1968). Năm 1973, hệ thống chiếu vòm OMNIMAX ra đời, dựa hoàn toàn vào ống mắt cá.\n\nThập niên 1990, ống mắt cá thành biểu tượng của văn hoá đường phố: video trượt ván quay bằng máy cầm tay gắn ống mắt cá dí sát ván, và các video hip-hop của đạo diễn Hype Williams. Sau một thời gian bị coi là lỗi mốt, nó trở lại trong phim nghệ thuật cuối thập niên 2010 qua The Favourite và Poor Things của Yorgos Lanthimos, lần này để tả những không gian quyền lực ngột ngạt.',
  milestones: [
    { year: '1906', text: 'Robert W. Wood làm máy ảnh chứa nước mô phỏng cái nhìn của cá và đặt ra tên gọi "fish-eye".' },
    { year: '1924', text: 'Robin Hill và hãng Beck (London) chế tạo Hill Sky Lens để chụp toàn cảnh bầu trời cho khí tượng học.' },
    { year: 'đầu thập niên 1960', text: 'Nikon ra ống mắt cá 8mm tháo lắp được cho máy ảnh 35mm, đưa hình ảnh mắt cá vào báo chí và văn hoá đại chúng.' },
    { year: '1966', text: 'Seconds: James Wong Howe dùng ống cực rộng kiểu mắt cá cho các cảnh hoang tưởng.' },
    { year: '1968', text: '2001: A Space Odyssey gắn hình ảnh mắt cá với điểm nhìn của cỗ máy HAL 9000.' },
    { year: '1990s', text: 'Video trượt ván và video hip-hop biến ống mắt cá thành dấu hiệu của văn hoá đường phố.' },
    { year: '2018', text: 'The Favourite đưa ống 6mm vào phim cổ trang, mở lại cuộc tranh luận về ống mắt cá trong phim nghệ thuật.' },
  ],
  artistry:
    'Ống mắt cá là ống kính ít trung tính nhất. Nó không bao giờ để khán giả quên rằng có một thiết bị quang học đứng giữa họ và nhân vật, nên giá trị của nó nằm ở những lúc chính sự hiện diện ấy là điều cần nói: cái nhìn của một cỗ máy, của kẻ canh gác, của một tâm trí không còn thấy thế giới thẳng thớm. Con mắt HAL của Kubrick vẫn là cách dùng mẫu mực vì độ cong có lý do tự sự tuyệt đối.\n\nCách Lanthimos dùng nó chia rẽ giới phê bình. Người khen cho rằng hình ảnh cong làm lộ sự lố bịch và tù túng của cung đình mà lời thoại không cần nói ra; người chê coi đó là kiểu cách gây chú ý, lặp lại đến mức mất tác dụng. Cả hai phía đều đồng ý ở một điểm: ống mắt cá không chịu được sự vô cớ. Trong video ca nhạc và thể thao, nơi năng lượng quan trọng hơn sự tin cậy của không gian, nó có đất sống lâu dài; trong phim truyện, nó nên được dùng như gia vị nặng mùi.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 1, cost: 2 },
  moods: ['unease', 'chaos', 'subjectivity', 'comedy', 'dreamlike'],
  related: [
    { id: 'wide-angle-lens', note: 'Cùng họ tiêu cự ngắn nhưng giữ đường thẳng thẳng; mắt cá đổi sự thẳng lấy góc nhìn 180 độ.' },
    { id: 'point-of-view', note: 'Mắt cá thường đánh dấu điểm nhìn của máy móc, camera giám sát hoặc người nhìn qua mắt thần.' },
    { id: 'dutch-angle', note: 'Một cách khác để làm thế giới chênh vênh; hai kỹ thuật hay được chồng lên nhau trong cảnh ảo giác.' },
    { id: 'snorricam', note: 'Máy gắn vào người diễn viên thường dùng ống rất rộng hoặc mắt cá để giữ mặt lẫn bối cảnh trong khung.' },
    { id: 'deep-focus', note: 'Tiêu cự cực ngắn khiến gần như mọi thứ trong khung đều nét, dù muốn hay không.' },
    { id: 'handheld', note: 'Mắt cá che rung rất tốt nên là bạn đồng hành của máy cầm tay chạy sát chủ thể.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye: The Language of the Lens', author: 'Gustavo Mercado', year: 2019, kind: 'book', note: 'Phần về biến dạng quang học như một công cụ biểu đạt.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Fisheye lens', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Fisheye_lens' },
  ],
} satisfies Technique;
