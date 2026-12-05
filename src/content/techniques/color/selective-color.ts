import type { Technique } from '../../types';

export default {
  id: 'selective-color',
  category: 'color',
  name: 'Selective Color',
  nameVi: 'Màu chọn lọc',
  aliases: ['Color splash', 'Partial color', 'Spot color', 'Tô màu cục bộ'],
  tagline: 'Cả khung hình xám, chỉ một chiếc áo, một lá cờ hay một cột khói còn giữ màu, và mắt người xem không thể rời khỏi nó.',
  definition: `Selective color (màu chọn lọc) là khung hình gần như đen trắng hoặc rút gần hết màu, trong đó chỉ một vật, một nhân vật hay một chi tiết được giữ màu. Mắt người xem lập tức bị hút vào mảng màu duy nhất ấy, vì nó phá vỡ quy luật mà phần còn lại của hình ảnh đang tuân theo.\n\nKỹ thuật có hai dạng chính: một chi tiết màu xuất hiện trong khung đen trắng, như chiếc áo khoác đỏ trong Schindler's List, hoặc cả một đoạn phim màu chen vào một bộ phim đen trắng. Selective color khác [[color-symbolism]] ở chỗ nó không chỉ gán nghĩa cho một màu mà còn tước màu khỏi mọi thứ khác; nó cũng khác [[colored-lighting|ánh sáng màu]], vốn nhuộm cả không gian thay vì cô lập một vật.`,
  purpose: [
    'Chỉ định điều quan trọng nhất: khi chỉ một vật có màu, khán giả không thể nhìn đi đâu khác, và chi tiết đó trở thành trung tâm cảm xúc hay đạo đức của cảnh.',
    'Cho bi kịch tập thể một gương mặt: một con người cụ thể được tách khỏi đám đông vô danh, khiến nỗi đau chung trở nên riêng tư.',
    'Báo hiệu sự sống hoặc sự thức tỉnh: màu xuất hiện dần có thể đánh dấu cảm xúc, ham muốn hay nhận thức mới của nhân vật.',
    'Tạo phong cách đồ hoạ: kết hợp với đen trắng tương phản cao, vài mảng màu đậm biến khung hình thành trang truyện tranh hay áp phích.',
    'Gài một manh mối: màu duy nhất trong cảnh có thể là thông tin cốt truyện mà khán giả và nhân vật cùng phải nhận ra.',
  ],
  whenToUse: [
    'Khoảnh khắc nhân vật hoặc khán giả cần nhận ra một người, một vật giữa thế giới hỗn độn.',
    'Phim chuyển thể truyện tranh hoặc có phong cách đồ hoạ cao.',
    'Phim có mạch truyện về sự thay đổi, khi màu lan dần theo hành trình nhân vật.',
    'Phim đen trắng cần một manh mối hoặc biểu tượng tách hẳn khỏi phần còn lại.',
    'Không nên dùng nhiều lần trong một phim chỉ vì đẹp: mỗi lần lặp lại làm giảm sức nặng của lần trước.',
  ],
  howTo: [
    'Chọn đúng một chi tiết và trả lời được vì sao nó, chứ không phải thứ khác, được giữ màu. Ghi rõ trong kịch bản phân cảnh cú máy nào có màu, màu xuất hiện và biến mất ở đâu.',
    'Luôn quay màu, kể cả khi phần lớn phim là đen trắng: chuyển đổi và cô lập màu ở hậu kỳ cho nhiều kiểm soát hơn hẳn so với tô màu lên hình đen trắng.',
    'Thiết kế sắc màu đích tách hẳn khỏi phần còn lại của khung: một chiếc áo đỏ trước bối cảnh xanh xám dễ cô lập hơn nhiều so với áo đỏ giữa tường gạch và da người. Đỏ và cam rất gần tông da, nên bối cảnh và phục trang xung quanh cần trung tính.',
    'Ở khâu grading, dùng qualifier HSL chọn sắc màu đích, làm mềm biên vùng chọn, kết hợp power window có tracking cho vật chuyển động, rồi đảo vùng chọn để khử màu phần còn lại.',
    'Xử lý phần đen trắng như một phim đen trắng thật: chuyển đổi bằng channel mixer, dựng lại tương phản, rồi mới cân độ bão hoà và độ sáng của mảng màu để nó nổi bật mà không giả.',
    'Soát từng khung ở biên vật thể, nhất là chỗ có motion blur, tóc, khói: vùng chọn nhấp nháy hay viền màu là lỗi dễ thấy nhất. Với cảnh khó, rotoscope từng khung hoặc quay trên phông xanh.',
    'Phương án ít tiền: bản miễn phí của DaVinci Resolve có đủ qualifier và tracking; giữ cú máy tĩnh và cho vật đích một màu thuần để giảm công xử lý.',
  ],
  pitfalls: [
    'Vùng chọn ăn sang da người hoặc vật cùng tông, tạo những đốm màu lạc lõng. Kiểm soát bảng màu từ tiền kỳ thay vì cố sửa ở hậu kỳ.',
    'Biên vùng chọn rung và loé theo chuyển động. Dành thời gian rotoscope, hoặc giữ chuyển động máy đơn giản cho các cú máy có màu.',
    'Dùng như hiệu ứng "color splash" của ảnh cưới: nếu chi tiết có màu không mang nghĩa, kỹ thuật trông rẻ tiền ngay lập tức.',
    'Lặp lại quá nhiều: mảng màu thứ năm không còn gây chú ý như mảng đầu tiên.',
  ],
  specs: [
    { label: 'Công cụ grading', value: 'Qualifier HSL, power window có tracking, rotoscope' },
    { label: 'Ghi hình', value: 'Luôn quay màu (RAW hoặc log), khử màu ở hậu kỳ' },
    { label: 'Màu đích', value: 'Một sắc bão hoà, tách khỏi tông da và nền trung tính' },
    { label: 'Thời điểm thiết kế', value: 'Tiền kỳ: kịch bản phân cảnh, bối cảnh, phục trang' },
  ],
  variants: [
    {
      name: 'Một chi tiết màu',
      text: `Một vật duy nhất có màu trong khung đen trắng, như chiếc áo đỏ trong Schindler's List hay cột khói hồng trong High and Low.`,
    },
    {
      name: 'Nhiều điểm màu đồ hoạ',
      text: 'Vài mảng màu đậm trên nền đen trắng tương phản cực cao, như môi đỏ, váy đỏ, làn da vàng trong Sin City. Màu hoạt động như lớp mực in thứ hai.',
    },
    {
      name: 'Màu lan dần',
      text: 'Màu xuất hiện và lan rộng theo diễn biến câu chuyện, như thị trấn đen trắng dần có màu trong Pleasantville.',
    },
    {
      name: 'Đoạn màu trong phim đen trắng',
      text: 'Cả một phân đoạn chuyển sang màu, như đoạn phim gia đình trong Raging Bull hay phần kết với những bức tranh thánh của Andrei Rublev.',
    },
    {
      name: 'Tô màu thủ công',
      text: 'Thời phim câm, từng khung được tô bằng tay hoặc qua khuôn stencil, có khi chỉ ở một vật duy nhất như lá cờ trong Battleship Potemkin.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Quay phim: Eduard Tisse',
      scene:
        'Sau cuộc nổi dậy, thuỷ thủ kéo lên cột buồm một lá cờ. Trong các bản chiếu đầu tiên, lá cờ được tô đỏ bằng tay trên từng khung của phim đen trắng.',
      why: 'Màu đỏ duy nhất của cả phim biến lá cờ thành biểu tượng cách mạng, nổi bật giữa thế giới xám như một tiếng hô. Khán giả thời đó chưa từng thấy một vật tự bừng màu như vậy.',
    },
    {
      film: 'High and Low',
      year: 1963,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Asakazu Nakai, Takao Saitō',
      scene:
        'Cảnh sát chờ kẻ bắt cóc tiêu huỷ chiếc cặp đựng tiền chuộc đã được tẩm hoá chất. Từ một ống khói giữa thành phố đen trắng, cột khói hồng bốc lên.',
      why: 'Màu là manh mối: khán giả nhìn thấy nó cùng lúc với các thám tử. Khoảnh khắc màu duy nhất của phim vừa là bước ngoặt điều tra vừa là cú chấn động thị giác.',
    },
    {
      film: 'Rumble Fish',
      year: 1983,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Stephen H. Burum',
      scene:
        'Rusty James và người anh, Motorcycle Boy, đứng trước bể cá trong cửa hàng thú cưng. Giữa thế giới đen trắng, những con cá chọi Xiêm hiện lên màu đỏ và xanh.',
      why: 'Motorcycle Boy mù màu và nhìn đời như một bức ảnh đen trắng; những con cá chọi bị nhốt, hiếu chiến, là hình ảnh của chính anh. Màu đặt chúng vào trung tâm ý nghĩa của phim.',
    },
    {
      film: `Schindler's List`,
      year: 1993,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Janusz Kamiński',
      scene:
        'Trong cuộc thanh trừng khu Do Thái ở Kraków, Oskar Schindler từ trên đồi nhìn xuống và thấy một bé gái mặc áo khoác đỏ đi giữa đám đông hỗn loạn. Về sau, ông nhận ra chiếc áo đỏ ấy trên một xe chở xác.',
      why: 'Chiếc áo đỏ biến một con số vô danh thành một đứa trẻ cụ thể, và đánh dấu khoảnh khắc Schindler không thể quay mặt đi được nữa. Màu được dùng như lương tâm thức tỉnh.',
    },
    {
      film: 'Pleasantville',
      year: 1998,
      director: 'Gary Ross',
      craft: 'Quay phim: John Lindley',
      scene:
        'Hai anh em tuổi teen bị hút vào một sitcom đen trắng thập niên 1950. Khi cư dân thị trấn bắt đầu trải nghiệm ham muốn, giận dữ, tò mò, từng bông hồng, từng gương mặt, rồi cả thị trấn dần có màu.',
      why: 'Màu trở thành ẩn dụ cho tự do cá nhân, và chính sự lan dần của nó tạo ra xung đột với những người muốn giữ thị trấn mãi đen trắng.',
    },
    {
      film: 'Sin City',
      year: 2005,
      director: 'Robert Rodriguez, Frank Miller',
      craft: 'Quay phim: Robert Rodriguez',
      scene:
        'Thành phố đêm đen trắng tương phản cực cao, mưa trắng như vạch bút. Chỉ vài chi tiết có màu: đôi môi và chiếc váy đỏ, đôi mắt xanh, làn da vàng bệnh hoạn của tên Yellow Bastard.',
      why: 'Phim quay gần như toàn bộ trên phông xanh bằng máy số để tái tạo trang truyện của Frank Miller. Màu đánh dấu ham muốn, máu và cái ác như lớp mực in thứ hai.',
    },
  ],
  history: `Ý tưởng tô màu một phần hình ảnh có từ thời phim câm. Ngoài việc nhuộm cả đoạn phim một màu, nhiều xưởng còn tô màu từng vật bằng tay hoặc qua khuôn stencil, như hệ thống Pathécolor của Pathé. Bản chiếu đầu tiên của Battleship Potemkin (1925) của [[sergei-eisenstein|Sergei Eisenstein]] có lá cờ đỏ được tô tay, một trong những ví dụ nổi tiếng nhất về việc chỉ một vật mang màu.\n\nThời phim đen trắng, kỹ thuật này hiếm vì đòi hỏi in quang học phức tạp và tốn kém. [[akira-kurosawa|Akira Kurosawa]] dùng nó như một manh mối trong High and Low (1963), còn nhiều phim đen trắng chèn cả một phân đoạn màu, như phần kết của Andrei Rublev (1966). Francis Ford Coppola dựng Rumble Fish (1983) quanh những con cá màu giữa thế giới đen trắng.\n\nKỷ nguyên số biến selective color từ kỳ công thành công cụ. Schindler's List (1993) dùng chiếc áo đỏ làm trung tâm đạo đức; Pleasantville (1998) là một trong những phim đầu tiên dùng xử lý màu kỹ thuật số trên quy mô lớn, với hàng nghìn cú máy được quét và tách màu từng vùng; Sin City (2005) đẩy kỹ thuật thành ngôn ngữ đồ hoạ. Ngày nay, mọi phần mềm grading đều làm được trong vài phút, khiến kỹ thuật vừa dễ tiếp cận vừa dễ thành sáo, nhất là trong quảng cáo và ảnh cưới.`,
  milestones: [
    { year: 'Đầu thập niên 1900', text: 'Pathé và các xưởng phim châu Âu tô màu từng vật trên phim bằng tay và bằng khuôn stencil.' },
    { year: '1925', text: 'Lá cờ trong Battleship Potemkin được tô đỏ bằng tay trên nền phim đen trắng.' },
    { year: '1963', text: 'High and Low của Kurosawa dùng cột khói hồng làm manh mối duy nhất có màu.' },
    { year: '1993', text: `Chiếc áo khoác đỏ trong Schindler's List trở thành ví dụ nổi tiếng nhất của kỹ thuật.` },
    { year: '1998', text: 'Pleasantville dùng xử lý màu kỹ thuật số để màu lan dần qua cả một thị trấn đen trắng.' },
    { year: '2005', text: 'Sin City kết hợp phông xanh, đen trắng tương phản cao và vài điểm màu thành phong cách truyện tranh.' },
  ],
  artistry: `Selective color là kỹ thuật của sự khan hiếm: nó chỉ mạnh khi màu là ngoại lệ. Ở những phim hay nhất, mảng màu duy nhất mang một sức nặng tự sự hoặc đạo đức không gì thay được, như cột khói hồng của Kurosawa hay chiếc áo đỏ của [[steven-spielberg|Spielberg]]. Cảm giác luật chơi bị phá vỡ khiến khán giả nhớ mãi khoảnh khắc ấy, ngay cả khi đã quên gần hết phần còn lại của phim.\n\nVì thế giới hạn của nó cũng rõ ràng: kỹ thuật lộ diện ngay, không thể giấu. Một số nhà phê bình cho rằng chiếc áo đỏ trong Schindler's List quá trực diện, biến nỗi đau tập thể thành một biểu tượng dễ dãi; số khác coi đó là chính điểm mạnh của nó. Khi dùng chỉ để trang trí, như trào lưu "color splash" trong ảnh cưới và quảng cáo, selective color thành sáo nhanh hơn hầu hết các hiệu ứng màu khác.`,
  ratings: { difficulty: 3, impact: 4, ubiquity: 2, cost: 2 },
  moods: ['revelation', 'melancholy', 'dreamlike', 'mystery'],
  related: [
    { id: 'black-and-white', note: 'Nền bắt buộc của kỹ thuật: màu chỉ nổi bật khi phần còn lại đã mất màu.' },
    { id: 'color-symbolism', note: 'Mảng màu được giữ lại hầu như luôn mang một nghĩa biểu tượng.' },
    { id: 'color-grading', note: 'Khâu thực hiện chính trong thời số: qualifier, tracking và rotoscope.' },
    { id: 'monochromatic-color', note: 'Biến thể nhẹ hơn: nền được đưa về một sắc chủ đạo thay vì đen trắng để màu khác nổi lên.' },
    { id: 'colored-lighting', note: 'Nhuộm cả không gian bằng ánh sáng, trái ngược với việc cô lập một vật.' },
  ],
  references: [
    { title: `If It's Purple, Someone's Gonna Die`, author: 'Patti Bellantoni', year: 2005, kind: 'book', note: 'Phân tích tác động tâm lý của màu trong phim.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Film colorization', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Film_colorization', note: 'Lịch sử tô màu phim, từ tô tay, stencil tới xử lý số.' },
  ],
} satisfies Technique;
