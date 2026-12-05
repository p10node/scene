import type { Technique } from '../../types';

export default {
  id: 'knee-level',
  category: 'angle',
  name: 'Knee-Level Shot',
  nameVi: 'Góc ngang gối',
  aliases: ['Knee level', 'Knee height', 'Máy ngang đầu gối'],
  tagline: 'Máy chỉ cao nửa mét, ngang đầu gối: người đứng thành những đôi chân, gương mặt ở tít trên cao, mặt đất lấn vào khung hình.',
  definition:
    'Knee-level shot đặt máy ngang đầu gối nhân vật đang đứng, khoảng 40–60 cm so với mặt đất. Nếu ống kính để ngang, khung hình chứa cẳng chân, bàn chân và mặt đất phía trước; nếu ngước lên để lấy cả người, nhân vật trông cao lớn và áp đảo rõ rệt, với bầu trời hoặc trần nhà làm nền. Đó cũng là tầm mắt của trẻ mới biết đi, của chó, mèo và của người ngồi bệt trên sàn.\n\nGóc ngang gối thấp hơn [[hip-level|góc ngang hông]] và cao hơn [[ground-level|góc sát đất]], nơi máy nằm ngay trên mặt đất. Khác với [[low-angle|góc thấp]], vốn được định nghĩa bằng việc ống kính ngước lên, góc ngang gối được định nghĩa bằng độ cao của máy: nó có thể nhìn thẳng, ngước lên, thậm chí chúc xuống bàn chân.',
  purpose: [
    'Nhấn bước chân và chuyển động: khung ngang gối biến dáng đi, nhịp chân thành nội dung chính, giới thiệu nhân vật qua cách họ bước.',
    'Tạo cảm giác áp đảo khi ngước lên: nhân vật đứng sừng sững trên nền trời, hợp với cảnh người hùng xuất hiện hoặc kẻ đe doạ tiến tới.',
    'Nhìn bằng mắt kẻ nhỏ bé: trẻ nhỏ, con vật, người bị ngã xuống đất thấy người khác như những khối khổng lồ.',
    'Giấu danh tính: chỉ cho thấy đôi chân, đôi giày, khán giả biết có người ở đó mà chưa biết là ai.',
  ],
  whenToUse: [
    'Giới thiệu nhân vật qua dáng đi, đôi giày, nhịp bước.',
    'Cú máy bám theo một đứa trẻ, con vật hoặc người đi xe nhỏ ở tầm thấp.',
    'Cảnh đe doạ hoặc phô trương sức mạnh, khi ngước lên một nhân vật đang tiến tới.',
    'Cảnh giấu mặt: kẻ lạ bước vào, khán giả chỉ thấy giày và ống quần.',
    'Không nên dùng cho cảnh thoại thông thường: khung ngước nhiều làm khó đọc nét mặt và dễ thành cường điệu.',
  ],
  howTo: [
    'Đặt máy trên chân máy ngắn (baby legs) hoặc đế hi-hat bắt lên hộp gỗ (apple box), tâm ống kính cách đất 40–60 cm.',
    'Chọn hướng ống kính: nhìn ngang để lấy bước chân và mặt đất; ngước 15–30 độ để lấy trọn người đứng trên nền trời hoặc trần.',
    'Ống góc rộng 18–28mm (Super 35) đặt gần làm nhân vật cao vút và kéo dài phối cảnh mặt đất; ống từ 50mm trở lên cho hình ảnh ít cường điệu hơn.',
    'Cú bám theo: dùng dolly cột thấp, Steadicam ở tư thế thấp (low mode), gimbal cầm ngược, hoặc cho người quay ngồi trên xe đẩy thấp.',
    'Kiểm tra trần và đèn khi máy ngước; trong trường quay cần dựng trần thật hoặc che bằng vải đen.',
    'Kiểm soát các đường thẳng đứng: ở góc rộng và thấp, chúng hội tụ mạnh, dễ thành méo hình ngoài ý muốn.',
    'Ít tiền: đặt máy trên túi cát hoặc tấm ván có bánh xe, canh khung bằng màn hình lật hoặc màn hình ngoài.',
  ],
  pitfalls: [
    'Ngước máy quá mức làm mọi thứ thành biếm hoạ; chỉ dùng góc cực đoan khi thật sự muốn cường điệu.',
    'Trần, đèn, micro boom lọt khung khi máy ngước. Kiểm tra mép trên ở mọi vị trí của diễn viên.',
    'Người quay khó canh khung khi máy quá thấp. Dùng màn hình ngoài hoặc kính ngắm góc vuông.',
    'Không giữ độ cao nhất quán trong một đoạn lấy góc nhìn trẻ nhỏ hay con vật, làm vỡ quy ước góc nhìn.',
  ],
  specs: [
    { label: 'Độ cao máy', value: 'Ngang đầu gối, khoảng 40–60 cm' },
    { label: 'Độ nghiêng', value: 'Ngang, hoặc ngước 15–30 độ' },
    { label: 'Ống kính', value: '18–50mm (Super 35)' },
    { label: 'Thiết bị', value: 'Baby legs, hi-hat, dolly thấp, Steadicam low mode' },
  ],
  variants: [
    {
      name: 'Ngang gối nhìn chân',
      text: 'Ống kính để ngang, khung chỉ chứa cẳng chân và bàn chân. Dùng để giới thiệu nhân vật qua dáng đi hoặc giấu danh tính.',
    },
    {
      name: 'Ngang gối ngước lên',
      text: 'Máy thấp ngước lên trọn người. Nhân vật cao vút, áp đảo trên nền trời hoặc trần nhà.',
    },
    {
      name: 'Tầm mắt con vật hay trẻ nhỏ',
      text: 'Cả đoạn phim giữ máy ở độ cao này để kể từ góc nhìn của một sinh vật nhỏ.',
    },
    {
      name: 'Bám theo tầm thấp',
      text: 'Máy di chuyển sát sau một đứa trẻ, con vật hoặc chiếc xe nhỏ, giữ nguyên độ cao suốt cú máy.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Quay phim: Eduard Tisse',
      scene:
        'Trên bậc thang Odessa, hàng lính đi đều bước xuống, súng chĩa về phía đám đông. Nhiều khung hình chỉ cho thấy những đôi ủng và bóng của chúng in trên bậc đá.',
      why: 'Bị cắt khỏi khung từ đầu gối trở lên, những người lính mất gương mặt và trở thành một cỗ máy đều nhịp. Khung hình hạ xuống ngang chân họ biến bạo lực nhà nước thành một chuyển động vô danh.',
    },
    {
      film: 'Lady and the Tramp',
      year: 1955,
      director: 'Clyde Geronimi, Wilfred Jackson, Hamilton Luske',
      scene:
        'Thế giới trong phim được dựng từ tầm thấp của cô chó Lady: người lớn thường bị cắt ngang chân hoặc thân, căn nhà và con phố hiện ra rộng lớn như trong mắt một con chó nhỏ.',
      why: 'Đặt góc nhìn, ở đây là góc vẽ, ngang tầm con vật khiến khán giả chấp nhận Lady là nhân vật chính chứ không phải thú cưng của nhân vật chính. Thế giới con người lùi lại thành phông nền xa lạ.',
    },
    {
      film: 'Saturday Night Fever',
      year: 1977,
      director: 'John Badham',
      craft: 'Quay phim: Ralf D. Bode',
      scene:
        'Đoạn mở đầu: máy đi theo đôi giày của Tony Manero bước trên vỉa hè Brooklyn theo nhịp bài Stayin\' Alive, trước khi ngẩng lên cho thấy toàn thân anh.',
      why: 'Nhân vật được giới thiệu bằng nhịp bước trước cả gương mặt: dáng đi tự tin, khớp với nhạc, nói lên mọi điều về một chàng trai chỉ thật sự sống khi lên sàn nhảy.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott; Steadicam: Garrett Brown',
      scene:
        'Danny đạp chiếc xe ba bánh nhựa qua những hành lang dài của khách sạn Overlook. Máy hạ thấp, bám sát ngay sau cậu bé; tiếng bánh xe ồn ào trên sàn gỗ rồi im bặt khi lăn lên thảm.',
      why: 'Máy ở tầm của Danny biến hành lang khách sạn thành một mê cung khổng lồ. Chuyển động mượt mà, liên tục ở độ thấp khác thường tạo cảm giác có thứ gì đó đang theo sát cậu bé.',
    },
    {
      film: 'White God',
      year: 2014,
      director: 'Kornél Mundruczó',
      craft: 'Quay phim: Marcell Rév',
      scene:
        'Bị cha của cô bé Lili bỏ lại bên đường ngoài Budapest, chú chó lai Hagen lang thang qua thành phố, trốn đội bắt chó, bị bán vào lò chọi chó rồi trốn thoát. Phần của Hagen được quay bằng máy cầm tay ở tầm thấp ngang con chó, có lúc chạy lùi trước mặt nó dọc một con phố tối.',
      why: 'Variety nhấn mạnh phim kể cùng một thế giới từ hai điểm nhìn xen kẽ, và tuyến của Hagen được quay ở tầm mắt chó thay vì tầm mắt người. Độ cao ấy biến thành phố quen thuộc thành một nơi xa lạ, thù địch, và khiến khán giả đứng hẳn về phía con vật khi bầy chó nổi dậy chống lại con người.',
    },
  ],
  history:
    'Đặt máy thấp đòi hỏi thiết bị riêng. Chân máy thời phim câm thường đưa ống kính lên quanh tầm mắt người quay, và để hạ máy xuống ngang gối hay thấp hơn, các đoàn dùng chân máy ngắn (baby legs) hoặc đế hi-hat bắt thẳng lên sàn hay hộp gỗ. Các nhà làm phim [[soviet-montage|dựng phim Xô viết]] thập niên 1920 ưa những góc máy thấp tạo hình khối mạnh, và những khung hình cắt ngang chân người như trên bậc thang Odessa trong Battleship Potemkin (1925) trở thành hình ảnh kinh điển.\n\nHoạt hình mở ra một khả năng khác: không cần thiết bị, chỉ cần quyết định góc vẽ. Lady and the Tramp (1955) của Disney thường được nhắc như ví dụ dựng cả thế giới từ tầm mắt một con chó. Trong phim người đóng, cú máy theo đôi giày ở tầm thấp trở thành cách quen thuộc để giới thiệu nhân vật, như đoạn mở đầu Saturday Night Fever (1977).\n\n[[steadicam|Steadicam]], ra đời năm 1976, thay đổi hẳn những gì góc ngang gối có thể làm. Khi quay The Shining (1980), [[garrett-brown|Garrett Brown]], người phát minh thiết bị, vận hành máy ở tư thế thấp để bám theo chiếc xe ba bánh của Danny qua hành lang; ông thường được kể là đã ngồi trên một chiếc xe lăn để theo kịp. Ngày nay gimbal cầm tay ở chế độ cầm ngược cho phép hầu như ai cũng làm được cú máy bám theo ở tầm gối, và nó trở thành ngôn ngữ phổ biến của video thể thao, quảng cáo giày và phim về động vật.',
  milestones: [
    { year: '1925', text: 'Battleship Potemkin cắt khung ngang chân hàng lính trên bậc thang Odessa.' },
    { year: '1955', text: 'Lady and the Tramp của Disney dựng bối cảnh từ tầm mắt một con chó.' },
    { year: '1976', text: 'Steadicam ra mắt, mở đường cho những cú bám theo mượt mà ở tầm thấp.' },
    { year: '1977', text: 'Saturday Night Fever mở đầu bằng cú máy bám theo đôi giày của Tony Manero.' },
    { year: '1980', text: 'The Shining: Garrett Brown vận hành Steadicam ở tư thế thấp, bám theo xe ba bánh của Danny.' },
  ],
  artistry:
    'Góc ngang gối là một trong những cách đơn giản nhất để làm thế giới quen thuộc trở nên lạ. Chỉ hạ máy xuống nửa mét, căn phòng rộng ra, người lớn cao hơn, và những thứ ta không bao giờ để ý như sàn nhà, bậc thang, đôi giày bỗng chiếm trọn khung hình. Eisenstein và Kubrick dùng độ thấp này để tạo đe doạ và bất an; Saturday Night Fever dùng nó để giới thiệu một con người qua nhịp bước.\n\nVì quá dễ gây ấn tượng, góc thấp nói chung và ngang gối nói riêng dễ bị lạm dụng, nhất là trong video ca nhạc và quảng cáo, nơi mọi nhân vật đều được ngước nhìn như người hùng. Khi mọi cú máy đều thấp, không cú nào còn mang nghĩa. Góc ngang gối có giá trị nhất khi gắn với một góc nhìn cụ thể, của đứa trẻ, con vật hay người vừa ngã xuống, hoặc khi nó cố ý che đi điều khán giả muốn thấy.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['power', 'unease', 'subjectivity', 'mystery'],
  related: [
    { id: 'hip-level', note: 'Cao hơn một nấc: ngang hông, tầm mắt trẻ lớn hơn và người ngồi.' },
    { id: 'ground-level', note: 'Thấp hơn một nấc: máy nằm sát mặt đất.' },
    { id: 'low-angle', note: 'Khi máy ngang gối ngước lên, hiệu ứng áp đảo của góc thấp càng mạnh.' },
    { id: 'worms-eye-view', note: 'Biến thể cực đoan hơn: máy gần mặt đất ngước gần thẳng lên trời.' },
    { id: 'steadicam', note: 'Tư thế thấp của Steadicam cho phép bám theo nhân vật ở tầm gối.' },
    { id: 'follow-shot', note: 'Cú bám theo trẻ nhỏ, con vật, xe nhỏ thường đặt ở độ cao này.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Thiết bị đặt máy thấp như baby legs, hi-hat và các tư thế máy thấp.' },
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
