import type { Technique } from '../../types';

export default {
  id: 'pedestal',
  category: 'movement',
  name: 'Pedestal',
  nameVi: 'Nâng hạ máy',
  aliases: ['Pedestal shot', 'Ped up / ped down', 'Boom up / boom down', 'Nâng máy', 'Hạ máy'],
  tagline: 'Cả thân máy đi lên hoặc đi xuống theo phương thẳng đứng như thang máy, ống kính vẫn nhìn thẳng phía trước.',
  definition:
    'Pedestal là chuyển động nâng (ped up) hoặc hạ (ped down) toàn bộ máy quay theo phương thẳng đứng trong khi ống kính giữ nguyên hướng nhìn, không ngửa không cúi. Trong khung, mọi thứ trượt lên hoặc xuống theo khối, và vì máy thật sự đổi vị trí nên có thị sai: vật ở gần trôi nhanh hơn vật ở xa. Tên gọi lấy từ chân máy pedestal của trường quay truyền hình, một cột nâng có bánh xe.\n\nPedestal khác [[tilt]] ở chỗ đường thẳng đứng trong khung vẫn giữ thẳng và góc nhìn không đổi; khán giả không ngước lên mà được đưa lên. So với [[crane-shot]], pedestal là chuyển động thuần dọc, thường ngắn (vài chục cm tới hơn một mét), không quét theo cung tròn. Trong phim điện ảnh, cùng chuyển động này thường được gọi là boom up, boom down vì thực hiện bằng cần nâng của dolly hoặc cần cẩu.',
  purpose: [
    'Giữ góc nhìn trung tính khi đổi độ cao: máy đi theo nhân vật đứng lên hoặc ngồi xuống mà không biến thành góc thấp hay góc cao.',
    'Phát lộ tầng không gian: hạ dưới sàn nhà, nâng qua bức tường, đi xuyên tầng lầu để cho thấy hai thế giới chồng lên nhau theo chiều dọc.',
    'Đo khoảng cách xã hội theo chiều dọc: người ở trên, người ở dưới, và máy là sợi dây nối hai tầng.',
    'Thêm chiều sâu cho cảnh tĩnh: một cú nâng nhẹ 20–30 cm qua tiền cảnh tạo thị sai, làm khung hình sống động mà không lộ chuyển động.',
  ],
  whenToUse: [
    'Nhân vật đứng dậy hoặc ngồi xuống và bạn muốn giữ đầu họ ở cùng vị trí trong khung.',
    'Câu chuyện có cấu trúc tầng bậc: tầng hầm và mặt đất, kẻ trốn dưới sàn và người đứng trên.',
    'Mở cảnh bằng cách nâng máy qua một vật cản tiền cảnh (bàn, hàng rào, bụi cây) để lộ ra không gian phía sau.',
    'Không nên dùng khi muốn khán giả cảm nhận chiều cao như một trải nghiệm choáng ngợp: khi đó tilt hoặc crane hiệu quả hơn.',
  ],
  howTo: [
    'Xác định biên độ: pedestal trong phim thường từ 30 cm tới 1,5 m. Biên độ lớn hơn cần cần cẩu hoặc jib.',
    'Chọn thiết bị: trường quay truyền hình dùng pedestal khí nén; phim điện ảnh dùng dolly có cần nâng thuỷ lực (loại Fisher, Chapman) để boom lên xuống êm và lặp lại được.',
    'Khoá trục tilt hoặc kiểm tra bọt thuỷ ở cả điểm đầu và điểm cuối để ống kính giữ phương ngang suốt cú máy.',
    'Nếu đi theo diễn viên đứng lên, tập để dolly grip bắt đầu nâng ngay khi vai diễn viên nhấc lên, không chờ đầu họ ra khỏi khung.',
    'Với cú hạ hoặc nâng xuyên sàn, xuyên tường, dựng set có phần tháo rời được hoặc ghép hai cú máy bằng một vật đen (dầm, sàn) che điểm nối.',
    'Ống 25–40mm làm thị sai rõ, chuyển động dễ cảm nhận; ống dài hơn làm pedestal gần như vô hình, chỉ còn cảm giác khung trượt.',
    'Ít tiền: chân máy có cột trung tâm quay tay, slider dựng đứng, hoặc gimbal cầm tay hạ người từ từ với khung giữ nguyên.',
  ],
  pitfalls: [
    'Ống kính ngửa hoặc cúi dần trong lúc nâng hạ: cú máy biến thành tilt lai và mất cảm giác thang máy. Khoá trục tilt.',
    'Chuyển động giật ở điểm bắt đầu do cần thuỷ lực bị kẹt: tập vài lần để dầu ấm, tăng tốc và giảm tốc mềm.',
    'Lộ đỉnh set hoặc trần không có: khi nâng cao, kiểm tra khung cuối trước khi dựng đèn treo.',
    'Lạm dụng để làm cảnh động khi không có lý do: pedestal nhỏ vô cớ trông như máy trôi, khán giả cảm thấy bất ổn mà không hiểu vì sao.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Pedestal trường quay, dolly có cần thuỷ lực, jib ngắn' },
    { label: 'Biên độ', value: 'Thường 30 cm – 1,5 m' },
    { label: 'Ống kính', value: '25–40mm cho thị sai rõ' },
    { label: 'Ê-kíp máy', value: 'Operator + dolly grip điều khiển cần nâng' },
  ],
  variants: [
    {
      name: 'Ped up / boom up',
      text: 'Nâng máy lên. Thường dùng để đi theo nhân vật đứng dậy, vượt qua vật cản tiền cảnh, hoặc mở rộng tầm nhìn qua một bức tường.',
    },
    {
      name: 'Ped down / boom down',
      text: 'Hạ máy xuống. Hay dùng để đi xuống một tầng thấp hơn của không gian: gầm bàn, dưới sàn, tầng hầm, nơi có thứ bị giấu.',
    },
    {
      name: 'Pedestal xuyên tầng',
      text: 'Máy đi thẳng qua sàn hoặc trần sang tầng khác, thực hiện bằng set tháo rời, mô hình, hoặc ghép kỹ thuật số. Biến chuyển động dọc thành phát lộ cấu trúc của cả bối cảnh.',
    },
  ],
  examples: [
    {
      film: 'The Crowd',
      year: 1928,
      director: 'King Vidor',
      scene:
        'Máy đi lên dọc mặt tiền một toà nhà văn phòng cao tầng, vào qua một ô cửa sổ, rồi lướt trên những dãy bàn giống hệt nhau cho tới anh nhân viên John ở bàn số 137.',
      why: 'Chuyển động dọc trên mặt tiền lặp lại vô tận những ô cửa giống nhau cho thấy cá nhân bị nuốt trong guồng máy đô thị trước khi phim kịp gọi tên nhân vật.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Đêm Susan ra mắt opera, máy rời cô trên sân khấu và đi thẳng lên qua giàn treo phông màn tới sàn thao tác cao, nơi hai người thợ sân khấu đứng nghe; một người bịt mũi.',
      why: 'Cú nâng máy đi từ ánh đèn sân khấu lên tới "giới phê bình" thật sự của buổi diễn. Chuyển động thuần dọc biến khoảng cách độ cao thành lời phán xét hài hước mà không cần lời thoại.',
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Đại tá Landa ngồi thẩm vấn người nông dân LaPadite trong căn nhà gỗ. Đến giữa cuộc nói chuyện, máy hạ xuống dưới sàn và lộ ra gia đình Do Thái đang nín thở trốn ngay dưới chân họ.',
      why: 'Cú hạ máy chuyển cảnh thoại từ một cuộc trò chuyện lịch sự thành một cuộc săn. Từ đó, mỗi câu Landa nói đều vang trên đầu những người khán giả đã biết đang nằm dưới sàn.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Quay phim: Hong Kyung-pyo',
      scene:
        'Phim mở bằng ô cửa sổ sát mặt đường của căn hộ bán hầm với những chiếc tất phơi lủng lẳng. Máy hạ dần xuống tới Ki-woo đang ngồi dò sóng wifi. Cảnh cuối lặp lại đúng chuyển động này.',
      why: 'Mỗi lần máy hạ xuống là một lần nhắc khán giả rằng gia đình Kim sống dưới mặt đất. Hai cú máy giống nhau ở đầu và cuối phim cho thấy sau mọi biến cố, họ vẫn ở đúng chỗ cũ.',
    },
  ],
  history:
    'Trong điện ảnh câm, nâng hạ máy theo chiều dọc là việc khó: máy quay nặng, chân gỗ cố định. Những cú đi lên mặt tiền toà nhà như trong The Crowd (1928) phải dựng bằng mô hình và bệ máy đặc biệt. Khi cần cẩu và dolly có bệ nâng xuất hiện ở các hãng phim lớn cuối thập niên 1920 và 1930, chuyển động dọc trở thành một phần của từ vựng, nhưng thường gắn với các cú crane lớn.\n\nTên gọi pedestal đến từ truyền hình. Từ thập niên 1950, các trường quay truyền hình trực tiếp dùng chân máy pedestal, một cột nâng cân bằng bằng đối trọng hoặc khí nén đặt trên bánh xe, cho phép một người đẩy máy và nâng hạ êm ngay khi đang phát sóng. "Ped up, ped down" trở thành khẩu lệnh của đạo diễn hình trong phòng điều khiển.\n\nỞ phim điện ảnh, các dolly có cần nâng thuỷ lực như Fisher và Chapman biến boom up và boom down thành thao tác thường ngày, đủ chính xác để lặp lại qua nhiều take. Từ thập niên 2000, ghép kỹ thuật số và set tháo rời cho phép những cú pedestal đi xuyên sàn, xuyên tầng, như trong Panic Room (2002) của [[david-fincher|David Fincher]], biến chuyển động dọc thành công cụ phát lộ kiến trúc của cả bối cảnh.',
  milestones: [
    { year: '1928', text: 'The Crowd đi lên mặt tiền toà nhà văn phòng rồi vào cửa sổ, một trong những chuyển động dọc nổi tiếng của phim câm.' },
    { year: '1941', text: 'Citizen Kane nâng máy từ sân khấu opera lên tới sàn thao tác của thợ sân khấu.' },
    { year: '1950s', text: 'Chân máy pedestal trở thành thiết bị chuẩn của trường quay truyền hình, tên gọi ped up / ped down ra đời.' },
    { year: '2002', text: 'Panic Room dùng ghép kỹ thuật số để máy đi xuyên các tầng của ngôi nhà trong một chuyển động liền.' },
    { year: '2009', text: 'Inglourious Basterds hạ máy xuống dưới sàn nhà, biến cảnh thoại thành cảnh hồi hộp.' },
  ],
  artistry:
    'Pedestal là chuyển động khiêm tốn nhất trong nhóm chuyển động dọc: nó không phô chiều cao như crane, không bóp méo phối cảnh như tilt. Giá trị của nó nằm ở chỗ giữ cái nhìn trung tính trong khi đổi tầng, nên rất hợp với những câu chuyện đặt các tầng xã hội chồng lên nhau, như cách Bong Joon-ho dùng nó trong Parasite.\n\nPhần lớn các cú pedestal trong phim là vô hình: máy nâng theo diễn viên đứng dậy, hạ theo người ngồi xuống, và không ai để ý. Khi được dùng làm điểm nhấn, nó mạnh nhất lúc phát lộ một tầng ẩn mà nhân vật trong khung không thấy. Giới hạn của nó là biên độ: quá một hai mét, chuyển động bắt đầu mang cảm giác bay và cần được nghĩ như một cú crane.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 3, cost: 2 },
  moods: ['revelation', 'objectivity', 'tension'],
  related: [
    { id: 'tilt', note: 'Dễ nhầm nhất: tilt chỉ ngửa cúi đầu máy, góc nhìn và đường dọc thay đổi; pedestal đưa cả máy lên xuống, góc nhìn giữ nguyên.' },
    { id: 'crane-shot', note: 'Crane là pedestal phóng lớn: biên độ nhiều mét, quỹ đạo cong và có thể kết hợp tịnh tiến, xoay.' },
    { id: 'dolly-in', note: 'Cùng là di chuyển cả thân máy, nhưng dolly theo trục trước sau, pedestal theo trục lên xuống; hai chuyển động hay kết hợp trên cùng một dolly.' },
    { id: 'reveal-shot', note: 'Pedestal qua vật cản tiền cảnh hoặc xuyên sàn là một cách phát lộ theo chiều dọc.' },
    { id: 'eye-level', note: 'Pedestal giúp giữ máy ngang tầm mắt nhân vật khi họ đổi tư thế.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Camera dolly', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_dolly' },
  ],
} satisfies Technique;
