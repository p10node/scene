import type { Technique } from '../../types';

export default {
  id: 'hip-level',
  category: 'angle',
  name: 'Hip-Level Shot',
  nameVi: 'Góc ngang hông',
  aliases: ['Hip level', 'Waist-level shot', 'Máy ngang thắt lưng'],
  tagline: 'Máy ngang hông người đứng, khoảng một mét: tầm mắt của một đứa trẻ, của người ngồi trên chiếu, của bàn tay đặt trên bao súng.',
  definition:
    'Hip-level shot đặt máy ngang hông nhân vật đang đứng, khoảng 0,9–1 m so với mặt đất. Nếu ống kính để ngang, máy nhìn thẳng vào thắt lưng và đôi tay; nếu ngước lên để lấy gương mặt, nhân vật trông cao, lớn hơn rõ rệt, gần với [[low-angle|góc thấp]]. Với nhân vật ngồi, độ cao này lại gần tầm mắt của họ, nên trong cảnh quanh bàn thấp hay trên chiếu tatami, máy ngang hông người đứng chính là máy ngang mắt người ngồi.\n\nGóc ngang hông cũng gần tầm mắt của trẻ năm, sáu tuổi. Khi cả bộ phim giữ máy ở độ cao này, người lớn bị cắt ngang thân hoặc phải ngước lên mới thấy mặt, và khán giả nhìn thế giới theo tỉ lệ của một đứa trẻ. Nó thấp hơn [[shoulder-level|góc ngang vai]] và cao hơn [[knee-level|góc ngang gối]].',
  purpose: [
    'Nhìn từ tầm thấp mà không cực đoan: nhân vật hơi áp đảo, thế giới hơi lớn hơn, nhưng chưa thành biếm hoạ như góc sát đất.',
    'Nhập vào thế giới trẻ con: khán giả đứng ngang tầm một đứa trẻ, người lớn thành những thân hình cao lớn, có khi không thấy mặt.',
    'Ngồi cùng nhân vật: ngang mắt người ngồi trên sàn hay bên bàn thấp, máy không nhìn xuống họ từ tầm người đứng.',
    'Nhấn đôi tay và vũ khí: máy ngang hông đưa bao súng, bàn tay, đồ vật mang theo người vào trung tâm khung.',
  ],
  whenToUse: [
    'Phim về trẻ em, khi muốn khán giả nhìn thế giới theo tỉ lệ của chúng.',
    'Cảnh ngồi trên sàn, trên chiếu, quanh bàn thấp.',
    'Cảnh đấu súng hoặc đối đầu, khi đôi tay quyết định mọi thứ.',
    'Cú máy bám theo bàn tay, túi xách, đồ vật mang theo người.',
    'Không nên dùng cho cảnh thoại thông thường giữa người lớn đứng: góc ngước lên làm nhân vật trội hẳn mà không có lý do.',
  ],
  howTo: [
    'Đặt máy trên chân máy hạ thấp, tâm ống kính ở khoảng 0,9–1 m, hoặc trên dolly với cột hạ thấp.',
    'Quyết định ống kính để ngang hay ngước: để ngang khi muốn nhìn thế giới như một đứa trẻ, chấp nhận người lớn bị cắt ngang thân; ngước 10–15 độ khi cần lấy mặt người đứng.',
    'Ống 25–35mm (Super 35) giữ nhiều bối cảnh và tăng nhẹ vẻ cao lớn của người lớn; ống 50mm cho phối cảnh trung tính hơn.',
    'Với phim về trẻ em: giữ độ cao máy nhất quán quanh tầm mắt diễn viên nhí, chỉ nâng hay hạ máy khi muốn đổi góc nhìn có chủ đích.',
    'Với cảnh ngồi trên sàn: đặt máy ngang mắt người ngồi và giữ cùng độ cao cho mọi cú máy trong cảnh để không gian liền mạch.',
    'Kiểm tra trần nhà và đèn khi máy ngước: ở góc này trần dễ lọt vào khung, cần trần thật hoặc dời đèn đi chỗ khác.',
    'Ít tiền: gimbal ở chế độ cầm thấp, hoặc máy ảnh đặt trên túi cát (bean bag) kê trên bàn, ghế.',
  ],
  pitfalls: [
    'Ngước máy vô cớ làm mọi nhân vật trông áp đảo; khán giả đọc sai quan hệ quyền lực.',
    'Thay đổi độ cao liên tục trong phim lấy góc nhìn trẻ con, làm vỡ tỉ lệ thế giới đã thiết lập.',
    'Trần, đèn, micro boom lọt vào khung khi máy ngước. Kiểm tra mép trên trước khi quay.',
    'Cắt người lớn ngang thân mà không có lý do kể chuyện, khiến khung trông như lỗi căn chỉnh.',
  ],
  specs: [
    { label: 'Độ cao máy', value: 'Ngang hông người đứng, khoảng 0,9–1 m' },
    { label: 'Độ nghiêng', value: 'Ngang, hoặc ngước 10–15 độ để lấy mặt' },
    { label: 'Ống kính', value: '25–50mm (Super 35)' },
    { label: 'Thiết bị', value: 'Chân máy hạ thấp, dolly cột thấp, gimbal' },
  ],
  variants: [
    {
      name: 'Tầm mắt trẻ em',
      text: 'Cả phim hoặc cả đoạn giữ máy ngang mắt diễn viên nhí; người lớn bị cắt thân hoặc phải ngước lên mới thấy mặt.',
    },
    {
      name: 'Tầm người ngồi trên chiếu',
      text: 'Máy ngang mắt người ngồi trên sàn, luôn thấp hơn người đứng. Kiểu đặt máy gắn liền với tên tuổi Ozu.',
    },
    {
      name: 'Ngang hông ngước lên',
      text: 'Máy ở tầm hông ngước lấy gương mặt người đứng; nhân vật trội nhẹ, gần với góc thấp.',
    },
    {
      name: 'Ngang hông nhìn thẳng',
      text: 'Ống kính để ngang, nhấn đôi tay, thắt lưng, bao súng và đồ vật mang theo người.',
    },
  ],
  examples: [
    {
      film: 'Late Spring',
      year: 1949,
      director: 'Yasujirō Ozu',
      craft: 'Quay phim: Yūharu Atsuta',
      scene:
        'Sau đám cưới của con gái, ông Somiya trở về ngôi nhà vắng, ngồi một mình gọt quả táo rồi gục đầu xuống. Máy đặt thấp, ngang tầm người ngồi trên chiếu.',
      why: 'Ozu giữ máy thấp như vậy suốt sự nghiệp, nên ở cảnh cuối máy không nhìn xuống người cha mà như ngồi cùng ông. Nỗi cô đơn hiện ra qua sự im lặng của cử chỉ chứ không qua một góc máy gây xúc động.',
    },
    {
      film: 'E.T. the Extra-Terrestrial',
      year: 1982,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Allen Daviau',
      scene:
        'Phần lớn phim nhìn từ tầm cao của Elliott và lũ trẻ. Người lớn, như người đàn ông săn lùng E.T. với chùm chìa khoá đeo bên hông, thường chỉ hiện ra từ thắt lưng trở xuống cho tới gần cuối phim.',
      why: 'Máy ở tầm trẻ con biến người lớn thành những thế lực không mặt, đáng sợ, đúng như cách một đứa trẻ cảm nhận họ. Khi cuối cùng thấy mặt người đeo chìa khoá, khán giả cùng Elliott nhận ra ông không phải kẻ thù như đã tưởng.',
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      director: 'Terrence Malick',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Trong những đoạn tuổi thơ ở Texas thập niên 1950, máy lượn quanh Jack và hai em trai ở tầm thấp, thường ngước lên nhìn người cha cao lớn, nghiêm khắc.',
      why: 'Độ cao máy gần tầm mắt cậu bé làm người cha luôn trội hơn trong khung, đúng với cách đứa con trải nghiệm quyền uy của ông. Ký ức được kể theo tỉ lệ của người từng là đứa trẻ.',
    },
    {
      film: 'The Florida Project',
      year: 2017,
      director: 'Sean Baker',
      craft: 'Quay phim: Alexis Zabé',
      scene:
        'Moonee, sáu tuổi, cùng bạn bè chạy nhảy quanh khu nhà nghỉ Magic Castle sơn màu tím gần Disney World. Máy thường đặt ngang tầm các em, quan sát thế giới quanh nhà nghỉ từ độ cao của trẻ con.',
      why: 'Ở tầm mắt trẻ con, khu nhà nghỉ nghèo là một vương quốc phiêu lưu. Khán giả thấy niềm vui của Moonee trước khi kịp thấy hoàn cảnh của mẹ em, và khoảng cách giữa hai cách nhìn ấy là trái tim của phim.',
    },
  ],
  history:
    'Góc ngang hông gắn với hai truyền thống. Truyền thống thứ nhất đến từ Nhật Bản: [[yasujiro-ozu|Yasujirō Ozu]] đặt máy thấp trong hầu hết các phim của ông, thường được mô tả là ngang tầm người ngồi trên chiếu tatami. Các nghiên cứu như của David Bordwell chỉ ra rằng độ cao này không cố định mà chỉ luôn thấp hơn nhân vật, nên khi họ đứng dậy, máy ở quanh hông và nhìn hơi lên. Cách đặt máy ấy trở thành dấu hiệu nhận diện của Ozu từ thập niên 1930 tới phim cuối cùng năm 1962.\n\nTruyền thống thứ hai là phim viễn Tây, nơi khoảnh khắc rút súng đòi hỏi khung hình giữ được tay và bao súng. Cỡ [[cowboy-shot]] và những cú máy hạ thấp quanh tầm hông trong các màn đấu súng trở thành ngôn ngữ quen thuộc của thể loại, từ Hollywood tới phim viễn Tây Ý thập niên 1960.\n\nTrong phim thương mại, [[steven-spielberg|Steven Spielberg]] phổ biến cách đặt máy ở tầm trẻ con, rõ nhất ở E.T. (1982). Máy nhẹ, gimbal và cảm biến kỹ thuật số nhỏ về sau giúp giữ độ cao này suốt những cú máy dài, và nhiều phim về tuổi thơ như The Florida Project (2017) dùng nó làm nền tảng hình ảnh.',
  milestones: [
    { year: '1930s', text: 'Ozu định hình lối đặt máy thấp ngang tầm người ngồi trên chiếu, giữ suốt phần còn lại của sự nghiệp.' },
    { year: '1949', text: 'Late Spring: máy thấp của Ozu làm nền cho những cảnh gia đình tĩnh lặng nhất của ông.' },
    { year: '1982', text: 'E.T. kể gần như cả phim từ tầm cao trẻ con, người lớn thường chỉ hiện từ thắt lưng trở xuống.' },
    { year: '2017', text: 'The Florida Project giữ máy ngang tầm những nhân vật nhí sống trong một nhà nghỉ ở Florida.' },
  ],
  artistry:
    'Góc ngang hông cho thấy độ cao máy có thể là một thế giới quan. Với Ozu, máy thấp là cách ngồi xuống cùng nhân vật trong ngôi nhà Nhật thay vì đứng trên nhìn xuống họ; sự điềm tĩnh và tôn trọng trong phim ông một phần đến từ đó. Với Spielberg hay Sean Baker, độ cao của đứa trẻ là cách để khán giả trưởng thành tạm quên điều mình biết và nhìn lại thế giới bằng sự háo hức hay sợ hãi của tuổi thơ.\n\nĐiểm yếu là góc này dễ bị dùng nửa vời: máy hạ xuống vài cảnh để nhìn như trẻ con rồi lại trở về tầm người lớn, làm tỉ lệ thế giới trong phim chênh vênh. Nó cũng dễ bị đọc nhầm thành góc thấp tôn vinh khi máy ngước lên người lớn. Những phim dùng hay nhất đều kiên định: đã chọn độ cao nào, họ giữ nó như một quy tắc của thế giới phim.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 1 },
  moods: ['subjectivity', 'vulnerability', 'calm', 'nostalgia'],
  related: [
    { id: 'shoulder-level', note: 'Cao hơn một nấc: gần như ngang hàng, ít cảm giác ngước lên.' },
    { id: 'knee-level', note: 'Thấp hơn một nấc: thế giới lớn hơn nữa, người lớn thành những đôi chân.' },
    { id: 'low-angle', note: 'Khi máy ngang hông ngước lên lấy mặt người đứng, nó gần với góc thấp.' },
    { id: 'cowboy-shot', note: 'Cỡ cảnh cắt giữa đùi gắn với phim viễn Tây, thường đi cùng máy đặt quanh tầm hông.' },
    { id: 'over-the-hip', note: 'Khung qua hông người đứng gần thường đặt máy ở độ cao này.' },
    { id: 'point-of-view', note: 'Ở tầm trẻ con, góc ngang hông thường đóng vai điểm nhìn của nhân vật nhí.' },
  ],
  references: [
    { title: 'Ozu and the Poetics of Cinema', author: 'David Bordwell', year: 1988, kind: 'book', note: 'Phân tích độ cao máy và cách đặt máy thấp của Ozu.' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
