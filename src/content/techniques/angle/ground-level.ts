import type { Technique } from '../../types';

export default {
  id: 'ground-level',
  category: 'angle',
  name: 'Ground-Level Shot',
  nameVi: 'Góc sát đất',
  aliases: ['Ground shot', 'Floor-level shot', 'Máy đặt sát đất'],
  tagline: 'Ống kính nằm ngay trên mặt đất: sỏi đá, mặt nước, sàn nhà chiếm nửa khung, còn con người hiện ra như những khối khổng lồ.',
  definition:
    'Ground-level shot đặt máy trên hoặc sát mặt đất, ống kính chỉ cách mặt đất vài phân đến khoảng 20 cm. Mặt đất ở tiền cảnh trở thành một phần lớn của khung: sỏi, cỏ, vũng nước, nền gạch hiện ra rất to và thường nhòe, trong khi con người, xe cộ, toà nhà phía xa vươn lên như những khối khổng lồ. Ống kính có thể nhìn ngang dọc theo mặt đất hoặc ngước lên.\n\nGóc sát đất khác [[worms-eye-view]] ở hướng nhìn: góc nhìn con sâu ngước gần thẳng đứng lên trời, còn góc sát đất thường nhìn ngang, giữ đường chân trời trong khung. Nó thấp hơn [[knee-level|góc ngang gối]] và trở nên gần với [[low-angle|góc thấp]] khi ống kính ngước lên. Đây là tầm mắt của côn trùng, chuột, của người nằm bất động hoặc người đang bò.',
  purpose: [
    'Phóng đại quy mô: người và vật nhìn từ mặt đất trở nên cao lớn, uy nghi hoặc đe doạ.',
    'Biến mặt đất thành nhân vật: bùn, nước, máu, cát cho thấy địa hình mà nhân vật phải vượt qua.',
    'Đặt khán giả vào thân phận nhỏ bé: góc nhìn của con vật, của người bị đánh ngã, của người lính nằm rạp dưới làn đạn.',
    'Tăng cảm giác tốc độ: vật thể lướt qua sát ống kính ở tiền cảnh làm chuyển động trông nhanh hơn nhiều.',
    'Gây lạ và bất an: con người hiếm khi nhìn thế giới từ độ cao này, nên khung hình mang cảm giác khác thường.',
  ],
  whenToUse: [
    'Cảnh chiến trận, bò dưới làn đạn, ngã xuống.',
    'Phim hoặc đoạn phim kể từ góc nhìn của một con vật nhỏ.',
    'Cảnh xe cộ, ngựa, người chạy lướt qua ống kính để tăng tốc độ.',
    'Cảnh nhân vật ngã gục, nằm trên đất, bất tỉnh.',
    'Không nên dùng làm góc mặc định cho cảnh thoại: sự cường điệu sẽ lấn át diễn xuất.',
  ],
  howTo: [
    'Đặt máy trên đế hi-hat, túi cát hoặc tấm ván ngay trên mặt đất; với máy nhỏ, đặt thẳng xuống đất và kê nêm để chỉnh độ nghiêng.',
    'Ống góc rộng 14–24mm (Super 35) khai thác tiền cảnh mặt đất và kéo dài phối cảnh; ống tele đặt sát đất cho nền nén dày và mặt đất nhòe thành một lớp mờ.',
    'Khép khẩu T5.6–T8 nếu muốn mặt đất tiền cảnh và nhân vật phía xa cùng nét; mở T2 khi muốn tiền cảnh nhòe thành lớp kết cấu.',
    'Bảo vệ máy: áo mưa cho máy, kính lọc bảo vệ ống kính trước bùn, cát, nước; với cảnh nước, dùng hộp chống nước bắn (splash housing).',
    'Canh khung bằng màn hình ngoài hoặc kính ngắm góc vuông, vì người quay thường phải nằm.',
    'Cú di chuyển: dùng xe trượt thấp, cáp kéo sát đất, Steadicam hoặc gimbal ở tư thế thấp; cú lao nhanh có thể gắn máy lên tấm ván do hai người khiêng.',
    'Ít tiền: điện thoại hoặc máy quay hành động đặt thẳng trên mặt đất, bọc túi nilon trong cảnh ướt.',
  ],
  pitfalls: [
    'Mặt đất tiền cảnh chiếm quá nhiều, khung trống rỗng. Đưa chủ thể lại gần hoặc nâng máy lên vài phân.',
    'Bụi, nước bắn lên ống kính làm hỏng cú quay. Chuẩn bị kính bảo vệ và người lau ống kính giữa các lần quay.',
    'Lạm dụng cho mọi cú máy hành động, khán giả mất cảm giác về tầm người đứng. Để dành cho khoảnh khắc mạnh.',
    'Nguy hiểm khi xe, ngựa, người chạy sát máy: giữ khoảng cách an toàn và dùng máy quay chấp nhận hỏng (crash cam) thay vì đặt người quay ở đó.',
  ],
  specs: [
    { label: 'Độ cao máy', value: 'Vài phân đến khoảng 20 cm' },
    { label: 'Ống kính', value: '14–24mm, hoặc tele để nén nền' },
    { label: 'Khẩu độ', value: 'T5.6–T8 để nét cả tiền và hậu cảnh' },
    { label: 'Thiết bị', value: 'Hi-hat, túi cát, crash cam, splash housing' },
  ],
  variants: [
    {
      name: 'Sát đất nhìn ngang',
      text: 'Ống kính song song với mặt đất, đường chân trời thấp, mặt đất chiếm nửa dưới khung.',
    },
    {
      name: 'Sát đất ngước lên',
      text: 'Máy trên đất ngước về phía nhân vật đứng gần; nhân vật cao vút trên nền trời hoặc trần nhà.',
    },
    {
      name: 'Sát mặt nước',
      text: 'Ống kính ngang mặt nước, có lúc ngập một nửa, sóng vỗ thẳng vào ống kính.',
    },
    {
      name: 'Crash cam',
      text: 'Máy nhỏ đặt trên đường đi của xe hoặc vật thể, chấp nhận va chạm để có hình ảnh mạnh.',
    },
  ],
  examples: [
    {
      film: 'Man with a Movie Camera',
      year: 1929,
      director: 'Dziga Vertov',
      craft: 'Quay phim: Mikhail Kaufman',
      scene:
        'Người quay phim nằm ngửa giữa hai đường ray khi đoàn tàu lao tới, rồi được cho thấy nhấc chiếc máy lên từ một hố nông dưới đường ray. Mãi về sau phim mới cho xem kết quả: từ dưới mặt đất, bụng đoàn tàu gầm rú lướt qua ngay trên đầu khán giả.',
      why: 'Vertov muốn chứng minh "con mắt điện ảnh" (Kino-Eye) có thể tới những chỗ mắt người không thể tới. Phim cố ý cho thấy Kaufman thực hiện pha quay nguy hiểm, nên góc sát đất vừa là cú sốc thị giác vừa là lời tuyên ngôn về khả năng của máy quay.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Sau khi Kane thua cử, Leland say rượu đối mặt với ông trong trụ sở tranh cử vắng tanh. Để đặt máy thấp hơn mặt sàn, đoàn khoét một lỗ trên sàn, và hai nhân vật hiện ra cao lớn dưới trần nhà.',
      why: 'Góc thấp tới mức này buộc phải có trần thật, điều hiếm ở trường quay thời đó, và trần nhà như đè xuống hai con người. Kane vừa khổng lồ vừa bị giam trong chính tham vọng của mình.',
    },
    {
      film: 'Saving Private Ryan',
      year: 1998,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Janusz Kamiński',
      scene:
        'Cuộc đổ bộ bãi biển Omaha. Máy chao đảo ngang mặt nước, có lúc chìm xuống dưới, rồi bò sát bãi cát cùng những người lính dưới làn đạn, nước và máu bắn lên ống kính.',
      why: 'Không có cú toàn cảnh anh hùng nào; khán giả bị dìm xuống đúng độ cao của người lính phải nằm rạp để sống sót. Góc sát đất biến chiến tranh thành trải nghiệm cơ thể, hỗn loạn và mất phương hướng.',
    },
    {
      film: 'Ratatouille',
      year: 2007,
      director: 'Brad Bird',
      scene:
        'Remy, chú chuột muốn làm đầu bếp, chạy trên sàn bếp nhà hàng Gusteau giữa những đôi chân đầu bếp, bếp lò và xoong chảo. Máy hạ xuống ngang tầm chú, căn bếp trở thành một thế giới khổng lồ.',
      why: 'Đặt máy ở tầm con chuột vừa tạo hiểm nguy vừa tạo tiếng cười: mỗi bước chân con người là một mối đe doạ. Phim liên tục chuyển giữa tầm của Remy và tầm người để khán giả cảm nhận rõ tỉ lệ.',
    },
  ],
  history:
    'Góc sát đất xuất hiện khi các nhà làm phim bắt đầu tách máy khỏi chân máy cao ngang mắt. Thập niên 1920, các đạo diễn Xô viết và châu Âu tìm kiếm những góc máy lạ để tạo hình khối mạnh; máy đặt sát đất cho những hình ảnh người lao động, binh lính vươn cao trên nền trời. Ở Hollywood, góc này bị giới hạn bởi một yếu tố thực tế: phim trường thường không có trần vì đèn treo phía trên, nên máy đặt quá thấp và ngước lên sẽ lộ giàn đèn.\n\nCitizen Kane (1941) phá giới hạn đó. [[orson-welles|Orson Welles]] và [[gregg-toland|Gregg Toland]] cho dựng trần bằng vải muslin, vừa để giấu micro vừa cho phép máy ngước lên, và trong cảnh Kane đối mặt Leland sau thất bại tranh cử, đoàn khoét sàn để hạ máy xuống dưới mặt sàn. Từ đây, những góc cực thấp trở thành một phần của từ vựng thị giác hiện đại.\n\nThiết bị nhỏ và nhẹ dần mở rộng khả năng. Sam Raimi trong The Evil Dead (1981) cho máy lướt sát mặt đất bằng giải pháp thủ công, thường được mô tả là gắn máy lên một tấm ván do người chạy khiêng. Saving Private Ryan (1998) mang máy xuống ngang mặt nước và bãi cát. Hoạt hình máy tính như Ratatouille (2007) có thể đặt máy ở bất kỳ độ cao nào, còn máy quay hành động cỡ nhỏ ngày nay khiến góc sát đất phổ biến trong video thể thao, quảng cáo xe và nội dung trực tuyến.',
  milestones: [
    { year: '1941', text: 'Citizen Kane dựng trần vải muslin và khoét sàn để đặt máy thấp hơn mặt sàn.' },
    { year: '1981', text: 'The Evil Dead tạo góc nhìn của thế lực vô hình bằng máy lướt sát mặt đất với thiết bị tự chế.' },
    { year: '1998', text: 'Saving Private Ryan đưa máy xuống ngang mặt nước và bãi cát trong cảnh đổ bộ Omaha.' },
    { year: '2007', text: 'Ratatouille dựng cả bộ phim quanh tầm nhìn của một chú chuột.' },
    { year: '2010s', text: 'Máy quay hành động cỡ nhỏ làm góc sát đất trở nên thông dụng trong quảng cáo và video thể thao.' },
  ],
  artistry:
    'Góc sát đất là cách nhanh nhất để thay đổi quy mô của thế giới. Một tay đua, một con ngựa, một người lính, nhìn từ mặt đất, đều lớn hơn đời thực. Những lần dùng đáng nhớ thường gắn góc này với thân phận: người lính nằm rạp trên cát Omaha, chú chuột giữa căn bếp, hay hai con người trong Citizen Kane bị trần nhà đè xuống.\n\nNhưng khi trở thành công thức của video hành động và quảng cáo, nơi máy quay nhỏ được dán xuống đường cho mọi chiếc xe lướt qua, góc sát đất mất đi sự lạ lẫm. Nó cũng dễ khiến khán giả ý thức về máy quay, phá vỡ sự đắm chìm. Góc này có giá trị khi khán giả cảm nhận được ai hoặc cái gì đang nhìn từ dưới đất, và vì sao bộ phim cần đặt họ ở đó.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 2, cost: 2 },
  moods: ['awe', 'vulnerability', 'chaos', 'unease'],
  related: [
    { id: 'worms-eye-view', note: 'Dễ nhầm: góc nhìn con sâu ngước gần thẳng lên, góc sát đất thường nhìn ngang dọc mặt đất.' },
    { id: 'knee-level', note: 'Cao hơn một nấc: máy ngang đầu gối.' },
    { id: 'low-angle', note: 'Khi máy sát đất ngước lên, hiệu ứng áp đảo của góc thấp bị đẩy tới cực đoan.' },
    { id: 'wide-angle-lens', note: 'Ống góc rộng khai thác tiền cảnh mặt đất và kéo dài phối cảnh.' },
    { id: 'trunk-shot', note: 'Một góc thấp đặc biệt khác: máy đặt trong cốp xe nhìn lên nhân vật.' },
    { id: 'point-of-view', note: 'Góc sát đất thường là điểm nhìn của con vật, người bị ngã hoặc thế lực vô hình.' },
  ],
  references: [
    { title: 'The Making of Citizen Kane', author: 'Robert L. Carringer', year: 1985, kind: 'book', note: 'Chi tiết về trần vải muslin và các góc máy thấp.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Thiết bị và kỹ thuật đặt máy sát đất.' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
