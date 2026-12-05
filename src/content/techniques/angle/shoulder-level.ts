import type { Technique } from '../../types';

export default {
  id: 'shoulder-level',
  category: 'angle',
  name: 'Shoulder-Level Shot',
  nameVi: 'Góc ngang vai',
  aliases: ['Shoulder level', 'Shoulder height', 'Máy ngang vai'],
  tagline: 'Máy hạ thấp hơn mắt vài chục phân, ngang vai nhân vật: vẫn gần như ngang hàng, nhưng nhân vật đã vững hơn người xem một chút.',
  definition:
    'Shoulder-level shot đặt máy ngang tầm vai của nhân vật, tức thấp hơn mắt khoảng 20–25 cm, với trục ống kính gần như nằm ngang hoặc ngước lên rất nhẹ. Ở khoảng cách trung cảnh hay trung cận, độ chênh nhỏ đó đủ làm cằm và đường xương hàm hiện rõ hơn, nhân vật trông vững hơn một chút so với khi máy ngang mắt, nhưng chưa có cảm giác áp đảo của [[low-angle|góc thấp]].\n\nGóc ngang vai thường bị gộp vào [[eye-level|góc ngang mắt]], và trong thực hành, nhiều cảnh thoại được gọi là ngang mắt thực ra được quay ở tầm vai hoặc tầm cằm. Đây cũng là độ cao tự nhiên của những cú máy bám theo nhân vật từ phía sau và của khung [[over-the-shoulder|qua vai]], khi ống kính đặt ngay cạnh vai người đối diện.',
  purpose: [
    'Ngang hàng nhưng vững vàng: nhân vật lớn hơn người xem một chút, toát ra sự tự tin, đáng tin mà không thành áp đảo.',
    'Tự nhiên và kín đáo: độ lệch nhỏ đến mức khán giả không nhận ra góc máy, nên cảnh vẫn giữ được tính trung tính.',
    'Đặt khán giả cạnh nhân vật: khi máy bám sau vai, khán giả đi cùng và nhìn cùng hướng với họ thay vì quan sát từ xa.',
    'Đưa đường nhìn sát trục ống kính: máy đặt cạnh vai người đối diện khiến ánh mắt nhân vật gần như hướng vào khán giả.',
  ],
  whenToUse: [
    'Cảnh thoại thông thường, khi muốn nhân vật vững hơn một chút so với góc ngang mắt.',
    'Cú máy bám theo nhân vật từ phía sau hoặc bên cạnh, qua hành lang, đám đông, nơi làm việc.',
    'Khung qua vai trong cặp đối đáp hai chiều.',
    'Phỏng vấn, khi muốn người được phỏng vấn trông tự tin mà không bị tôn lên quá mức.',
    'Không nên chọn khi muốn khán giả nhìn xuống hoặc ngước lên rõ rệt: độ lệch quá nhỏ để mang nghĩa quyền lực.',
  ],
  howTo: [
    'Đo độ cao vai diễn viên (thường 1,3–1,5 m ở người lớn đứng) và nâng hạ cột chân máy hoặc pedestal về đúng tầm đó.',
    'Giữ trục ống kính gần như nằm ngang; ngước lên quá 5–10 độ là bắt đầu chuyển thành góc thấp.',
    'Ống 35–50mm (Super 35) cho trung cảnh, 50–85mm cho trung cận; ống rộng đặt gần làm độ chênh độ cao lộ rõ hơn.',
    'Với hai diễn viên cao chênh lệch, đặt máy ngang vai mỗi người trong khung riêng của họ để hai chiều đối đáp cân bằng.',
    'Máy vác vai: với người quay cao trung bình, ống kính thường gần ngang mắt diễn viên; muốn ngang vai thì hạ thấp người, dùng tay cầm thấp hoặc gimbal.',
    'Cú bám từ phía sau: giữ máy cách vai nhân vật 0,5–1,5 m, ống 25–40mm, để gáy và vai làm tiền cảnh còn hướng đi mở ra phía trước.',
    'Ít tiền: chân máy ảnh thông thường hạ một nấc chân; với gimbal, khoá trục nghiêng ở vị trí nằm ngang.',
  ],
  pitfalls: [
    'Nhầm góc ngang vai với góc thấp: ngước ống kính quá nhiều làm nhân vật áp đảo ngoài ý muốn.',
    'Độ cao máy đổi giữa hai chiều đối đáp: một người ngang vai, người kia ngang mắt, khán giả vô thức thấy chênh lệch quyền lực.',
    'Bám sau vai quá lâu mà không cho thấy mặt nhân vật, khán giả mất kết nối cảm xúc. Xen khung chính diện vào đúng lúc.',
    'Trần thấp hoặc đèn trần lọt vào mép trên khung khi máy hơi ngước. Kiểm tra trước mỗi vị trí máy.',
  ],
  specs: [
    { label: 'Độ cao máy', value: 'Ngang vai nhân vật, khoảng 1,3–1,5 m' },
    { label: 'Độ nghiêng', value: '0–5 độ ngước lên' },
    { label: 'Ống kính', value: '35–85mm (Super 35)' },
    { label: 'Thiết bị', value: 'Chân máy, pedestal, gimbal, máy vác vai' },
  ],
  variants: [
    {
      name: 'Ngang vai chính diện',
      text: 'Máy đối diện nhân vật, thấp hơn mắt một chút. Dùng cho cảnh thoại và phỏng vấn.',
    },
    {
      name: 'Bám sau vai',
      text: 'Máy theo sát sau lưng nhân vật ở tầm vai, gáy và vai làm tiền cảnh. Kiểu đặc trưng của anh em Dardenne và của Son of Saul.',
    },
    {
      name: 'Qua vai',
      text: 'Ống kính đặt cạnh vai người đối diện, một mảng vai lọt vào tiền cảnh. Biến thể phổ biến nhất trong cảnh thoại.',
    },
  ],
  examples: [
    {
      film: 'Rosetta',
      year: 1999,
      director: 'Jean-Pierre Dardenne, Luc Dardenne',
      craft: 'Quay phim: Alain Marcoen',
      scene:
        'Mở phim, Rosetta bị đuổi việc và lao qua nhà máy, hành lang, phòng thay đồ. Máy cầm tay bám sát sau lưng và vai cô, gần như chạy theo từng bước.',
      why: 'Máy ở tầm vai và sát tới mức khán giả không thể lùi ra đánh giá Rosetta từ xa. Ta bị cuốn theo nhịp thở và cơn giận của cô, nhìn thế giới gần như từ chính chỗ cô đứng.',
    },
    {
      film: 'The Son',
      year: 2002,
      director: 'Jean-Pierre Dardenne, Luc Dardenne',
      craft: 'Quay phim: Alain Marcoen',
      scene:
        'Olivier, thầy dạy nghề mộc ở trung tâm cho thiếu niên phạm tội, lặng lẽ quan sát cậu học viên mới. Phần lớn phim, máy bám ngay sau gáy và vai anh trong những khung rất chặt.',
      why: 'Khán giả thấy gáy Olivier nhiều hơn mặt anh và khá lâu không biết vì sao anh bị cậu bé ám ảnh. Góc ngang vai bó hẹp tầm nhìn đúng bằng tầm nhìn của nhân vật, giữ bí mật bằng chính vị trí máy.',
    },
    {
      film: 'Elephant',
      year: 2003,
      director: 'Gus Van Sant',
      craft: 'Quay phim: Harris Savides',
      scene:
        'Một ngày bình thường ở trường trung học trước vụ xả súng. Máy đi sau lưng từng học sinh qua các hành lang dài trong những cú máy liền, ở tầm vai các em.',
      why: 'Máy ngang vai, đi phía sau, biến khán giả thành người đi cùng chứ không phải người phán xét. Sự bình thường của những bước chân trong hành lang khiến bi kịch sắp tới càng nặng nề.',
    },
    {
      film: 'The Wrestler',
      year: 2008,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Maryse Alberti',
      scene:
        'Randy "The Ram" đi qua hành lang kho lạnh để bắt đầu ca làm ở quầy thịt nguội siêu thị. Máy cầm tay đi sau lưng anh ở tầm vai, như khi anh bước ra sàn đấu, và tiếng reo hò vang lên trong đầu anh.',
      why: 'Cùng một góc bám sau vai được dùng cho lối ra sàn đấu lẫn lối ra quầy thịt, nên khán giả cảm nhận sự sa sút của nhân vật bằng chính sự lặp lại của hình ảnh.',
    },
    {
      film: 'Son of Saul',
      year: 2015,
      director: 'László Nemes',
      craft: 'Quay phim: Mátyás Erdély',
      scene:
        'Saul, một tù nhân Sonderkommando ở Auschwitz, đi khắp trại tìm một giáo sĩ để chôn cất một cậu bé. Máy bám sát mặt hoặc sau vai anh suốt phim, khung gần vuông, mọi thứ xung quanh nhòe mờ.',
      why: 'Ở tầm vai và rất gần, máy chỉ cho thấy những gì lọt vào tầm mắt Saul; sự tàn bạo xung quanh hiện ra ở mép khung và qua âm thanh. Góc nhìn bị giới hạn trở thành lập trường đạo đức của phim.',
    },
  ],
  history:
    'Góc ngang vai không có một ngày ra đời. Nó hình thành từ thói quen chọn độ cao máy của nghề quay phim. Từ thời [[classical-hollywood|Hollywood cổ điển]], nhiều nhà quay phim đặt máy hơi thấp hơn mắt diễn viên, ngang cằm hoặc ngang vai, cho cảnh thoại, vì độ cao này làm nhân vật trông vững vàng mà vẫn kín đáo. Các sách giáo khoa như The Five C\'s of Cinematography của Joseph V. Mascelli (1965) có bàn về độ cao máy so với mắt diễn viên, dù không tách ngang vai thành một loại riêng.\n\nMáy quay vác vai thay đổi ý nghĩa của độ cao này. Từ thập niên 1960, máy 16mm nhẹ và chạy êm như Éclair NPR cho phép người quay đi theo nhân vật trong phim tài liệu trực tiếp. Thập niên 1970 và 1980, máy vác vai và máy quay truyền hình điện tử phổ biến, kéo theo thẩm mỹ bám theo nhân vật ở cự ly gần. [[steadicam|Steadicam]], xuất hiện năm 1976, cho phép những cú bám sau lưng mượt mà ở bất kỳ độ cao nào.\n\nTừ cuối thập niên 1990, anh em Dardenne biến cú máy bám ngay sau vai nhân vật thành một phong cách: Rosetta (1999) và The Son (2002) gần như không rời gáy nhân vật chính. Son of Saul (2015) đẩy cách làm đó tới cực điểm. Các bảng phân loại góc máy dành cho người làm phim ngày nay thường tách shoulder-level thành một mục riêng, phân biệt với góc ngang mắt.',
  milestones: [
    { year: '1960s', text: 'Máy 16mm nhẹ, chạy êm cho phép quay vác vai bám theo nhân vật trong phim tài liệu trực tiếp.' },
    { year: '1976', text: 'Steadicam ra mắt, cho phép bám sau lưng nhân vật mượt mà ở tầm vai.' },
    { year: '1999', text: 'Rosetta của anh em Dardenne bám sát sau vai nhân vật chính gần như suốt phim và đoạt Cành cọ vàng.' },
    { year: '2015', text: 'Son of Saul giữ máy ở tầm vai và mặt Saul suốt phim, đoạt Grand Prix Cannes và Oscar phim nói tiếng nước ngoài.' },
  ],
  artistry:
    'Giá trị của góc ngang vai nằm ở chỗ nó gần như vô hình. Khán giả hiếm khi nhận ra máy thấp hơn mắt nhân vật vài chục phân, nhưng tổng thể bộ phim sẽ mang cảm giác nhân vật vững vàng, đáng tin hơn. Đây là kiểu quyết định hình ảnh tác động mà không phô bày, thứ mà các nhà quay phim cổ điển coi trọng.\n\nỞ dạng bám sau vai, góc này trở thành một lập trường. Anh em Dardenne và László Nemes dùng nó để từ chối góc nhìn bao quát: khán giả chỉ biết những gì nhân vật biết, thấy những gì họ thấy, và phải chịu đựng sự giới hạn đó. Mặt trái là khi bị bắt chước như một công thức chân thực có sẵn, cú máy sau gáy dễ thành sáo, chỉ tạo ra rung lắc và hình ảnh khó đọc mà không có lý do kịch tính nào buộc khán giả phải dính chặt vào nhân vật.',
  ratings: { difficulty: 1, impact: 2, ubiquity: 4, cost: 1 },
  moods: ['realism', 'subjectivity', 'intimacy'],
  related: [
    { id: 'eye-level', note: 'Cao hơn một chút và hoàn toàn trung tính; ngang vai làm nhân vật vững hơn rất nhẹ.' },
    { id: 'low-angle', note: 'Khi ống kính ngước lên rõ rệt, ngang vai chuyển thành góc thấp và mang nghĩa quyền lực.' },
    { id: 'over-the-shoulder', note: 'Ống kính đặt cạnh vai người đối diện: độ cao tự nhiên của khung qua vai.' },
    { id: 'follow-shot', note: 'Cú máy bám sau lưng nhân vật thường đặt ở tầm vai.' },
    { id: 'handheld', note: 'Máy vác vai đưa độ cao này vào thẩm mỹ bám theo nhân vật.' },
    { id: 'hip-level', note: 'Thấp hơn một nấc: ngang hông, cảm giác ngước lên rõ hơn.' },
  ],
  references: [
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book', note: 'Phần bàn về góc máy và độ cao máy so với mắt diễn viên.' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
