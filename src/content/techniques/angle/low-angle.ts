import type { Technique } from '../../types';

export default {
  id: 'low-angle',
  category: 'angle',
  name: 'Low-Angle Shot',
  nameVi: 'Góc máy thấp',
  aliases: ['Low angle', 'Góc ngước', 'Contre-plongée', 'Hero angle'],
  tagline: 'Máy đặt dưới tầm mắt và ngước lên: nhân vật cao vượt khung, sau lưng họ là trần nhà hoặc bầu trời.',
  definition:
    'Low-angle là góc máy đặt thấp hơn tầm mắt chủ thể rồi ngước ống kính lên. Độ cao máy điển hình từ 0,3 đến 1,2 m, góc ngước từ 10° đến 45°. Trong khung, thân người dài ra, cằm và quai hàm nổi lên, các đường thẳng đứng hội tụ về phía trên, còn hậu cảnh đổi từ tường và đồ đạc sang trần nhà, tán cây hoặc bầu trời.\n\nCần tách nó khỏi các khái niệm gần kề. [[worms-eye-view]] là dạng cực đoan, máy nằm sát đất và ngước gần thẳng đứng. [[ground-level]] và [[knee-level]] chỉ nói về độ cao đặt máy, trục máy có thể vẫn nằm ngang. Low-angle được định nghĩa bằng hướng ngước: một cú máy cao 1,2 m ngước 15° lên gương mặt người đang đứng đã là low-angle.',
  purpose: [
    'Quyền lực và đe doạ: nhân vật choán khung, nhìn xuống ống kính, khán giả ở vào vị trí kẻ dưới. Đây là quy ước gốc: thấp nghĩa là mạnh.',
    'Tôn vinh, anh hùng hoá: ngước 10–15° đủ để một người bình thường có dáng tượng đài, vì vậy nó là công cụ ưa thích của cả phim siêu anh hùng lẫn phim tuyên truyền.',
    'Điểm nhìn của kẻ yếu: đứa trẻ, người vừa ngã, nạn nhân. Góc thấp lúc này nói về người nhìn chứ không nói về người được nhìn.',
    'Dọn nền: bầu trời hoặc trần nhà thay cho hậu cảnh lộn xộn, tách nhân vật thành một khối rõ ràng.',
    'Đảo ngược quy ước: khi trần nhà thấp đè xuống đầu, nhân vật to lớn mà bị nhốt; khi nhân vật là kẻ hợm hĩnh, góc thấp phóng đại họ thành lố bịch. Thấp cũng có thể là thất bại hoặc mỉa mai.',
  ],
  whenToUse: [
    'Lần đầu giới thiệu một nhân vật mà phần còn lại của phim phải dè chừng: phản diện, thủ lĩnh, người cha nghiêm khắc.',
    'Khoảnh khắc nhân vật giành lại thế chủ động; cắt từ góc ngang sang góc thấp nhẹ để khán giả cảm được sự đổi vai mà không cần lời thoại.',
    'Cú máy chủ quan của người nằm dưới đất, bị trói, bị nhốt trong cốp xe hoặc của một đứa trẻ nhìn người lớn.',
    'Khi hậu cảnh ngang tầm mắt xấu hoặc lộ bối cảnh hiện đại; ngước lên để lấy trời hay kiến trúc phía trên.',
    'Không nên dùng cho cận cảnh cảm xúc tinh tế: góc ngước làm lộ lỗ mũi, che mất ánh mắt và đẩy khán giả ra xa nhân vật.',
  ],
  howTo: [
    'Quyết định liều lượng trước: ngước 5–15° là góc thấp kín đáo, khán giả chỉ cảm thấy nhân vật vững; 30–45° là tuyên bố lộ liễu, hợp cho điểm nhấn.',
    'Hạ máy bằng baby legs (cao 40–90 cm) hoặc hi-hat (15–30 cm); thấp hơn nữa thì đặt máy trên bao cát ngay mặt sàn. Cần thấp hơn cả sàn thì dựng bục cho diễn viên đứng cao lên, hoặc như đoàn Citizen Kane, cắt một rãnh trên sàn trường quay.',
    'Ống 18–35mm kéo dài thân người và giữ được trần hay bầu trời trong khung, khoảng cách máy tới diễn viên 1–2,5 m. Muốn góc thấp mà mặt không méo, lùi ra 3–4 m và dùng ống 50–85mm.',
    'Kiểm tra thứ nằm phía trên: trường quay phải có trần, giàn đèn và cần boom không được lọt khung. Khi trần nằm trong khung, đánh sáng từ chân đèn dưới sàn, qua cửa sổ hoặc bằng đèn practical.',
    'Ngoài trời, bầu trời sáng hơn mặt 3–4 stop. Đo sáng theo da, dùng tấm hắt hoặc đèn bù cho mặt, thêm kính ND hay polarizer nếu muốn giữ mây.',
    'Chỉ diễn viên hơi cúi cằm về phía máy để giữ ánh mắt và tránh lộ lỗ mũi. Cho họ bước tới gần máy khi cần tăng áp lực.',
    'Phương án ít tiền: đặt máy lên túi đậu hoặc cuộn áo trên sàn, lật màn hình xoay để ngắm. Điện thoại dựng vào chân tường với ống góc rộng cho kết quả dùng được.',
  ],
  pitfalls: [
    'Lỗ mũi và cằm đôi chiếm khung khi máy quá gần, ống quá rộng. Lùi máy, tăng tiêu cự hoặc giảm góc ngước xuống dưới 20°.',
    'Lộ giàn đèn, mép phông hoặc phần bối cảnh không có trần. Luôn duyệt khung ở góc ngước tối đa trước khi diễn viên vào vị trí.',
    'Dùng cho mọi nhân vật trong mọi cảnh: khi ai cũng được ngước nhìn thì không ai còn uy thế, và phim mất luôn thang đo quyền lực.',
    'Quay góc thấp ở một phía của cảnh thoại nhưng phía kia vẫn ngang mắt, khiến hướng nhìn hai người không gặp nhau. Người bị ngước nhìn phải nhìn xuống, người kia phải nhìn lên.',
    'Tưởng góc thấp tự động sinh ra quyền lực. Diễn xuất, ánh sáng và bối cảnh có thể đổi nghĩa hoàn toàn: một người gục dưới trần nhà thấp trông bị đè nén, không oai vệ.',
  ],
  specs: [
    { label: 'Độ cao máy', value: '0,3–1,2 m, luôn dưới tầm mắt chủ thể' },
    { label: 'Góc ngước', value: '5–15° (kín đáo), 30–45° (nhấn mạnh)' },
    { label: 'Ống kính', value: '18–35mm ở 1–2,5 m; 50–85mm ở 3–4 m nếu muốn mặt không méo' },
    { label: 'Thiết bị', value: 'Baby legs, hi-hat, bao cát, apple box hoặc bục cho diễn viên' },
    { label: 'Hậu cảnh', value: 'Trần nhà (phải dựng trần), tán cây, bầu trời' },
  ],
  variants: [
    {
      name: 'Hero angle',
      text: 'Máy ngang ngực hoặc thắt lưng, ngước 5–15°. Nhân vật có dáng vững chãi mà khán giả không ý thức về góc máy. Kiểu phổ biến nhất trong phim hành động và quảng cáo.',
    },
    {
      name: 'Low-angle cực đoan',
      text: 'Máy sát sàn, ngước 40–60° với ống góc rộng. Trần nhà và phối cảnh hội tụ trở thành một phần của bố cục, kiểu Welles trong Citizen Kane và Touch of Evil.',
    },
    {
      name: 'Low-angle chủ quan',
      text: 'Máy là mắt của người nằm dưới: nạn nhân trên sàn, người trong cốp xe, đứa trẻ. Các nhân vật khác cúi xuống nhìn thẳng vào ống kính.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Quay phim: Rudolph Maté',
      scene:
        'Phiên toà xử Jeanne. Gương mặt các giáo sĩ thẩm vấn được quay cận từ dưới lên, chồm ra trên nền tường trắng trống trơn.',
      why: 'Góc ngước biến những gương mặt già nua thành một khối quyền lực vây lấy cô gái. Khán giả chịu áp lực của phiên toà từ đúng vị trí người bị xét xử.',
    },
    {
      film: 'Triumph of the Will',
      year: 1935,
      director: 'Leni Riefenstahl',
      craft: 'Quay phim chính: Sepp Allgeier',
      scene:
        'Đại hội đảng Quốc xã ở Nuremberg. Hitler trên bục diễn thuyết được quay từ dưới lên, tách khỏi đám đông và in trên nền trời.',
      why: 'Đây là ví dụ giáo khoa về việc góc thấp chế tạo ra uy quyền. Nó cũng nhắc người làm phim rằng lựa chọn góc máy không bao giờ vô can về chính trị.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Sau thất bại bầu cử, Kane và Leland nói chuyện trong trụ sở tranh cử vắng người. Máy nằm thấp hơn mặt sàn nhờ một rãnh cắt trên sàn trường quay, ngước lên hai người và trần nhà.',
      why: 'Quy ước bị lật ngược: Kane to lớn hơn bao giờ hết đúng lúc ông thua trắng. Trần nhà đè xuống cho thấy một người khổng lồ bị nhốt trong chính quy mô của mình.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      director: 'Orson Welles',
      craft: 'Quay phim: Russell Metty',
      scene:
        'Đại uý Quinlan xuất hiện lần đầu khi bước ra khỏi xe tại hiện trường vụ nổ. Máy đặt thấp, ống góc rộng, thân hình đồ sộ của ông ta lấp kín khung.',
      why: 'Góc thấp cộng ống rộng không tôn vinh mà làm nhân vật phì đại, nặng nề, mục ruỗng. Quyền lực hiện ra cùng lúc với sự thối nát của nó.',
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Cảnh cuối: Aldo Raine và Utivich cúi xuống ngắm dấu khắc trên trán Hans Landa. Máy nằm ở vị trí Landa dưới đất, ngước lên hai gương mặt.',
      why: 'Suốt phim Landa là người nhìn xuống kẻ khác. Góc thấp chủ quan buộc khán giả nằm vào chỗ hắn đúng lúc quyền lực đổi chủ.',
    },
  ],
  history:
    'Trong hai thập niên đầu, máy quay gắn với chân máy cao ngang ngực nên góc ngước hiếm khi xuất hiện. Thập niên 1920, giới tiền phong Xô viết biến nó thành một chủ trương. Nhiếp ảnh gia Aleksandr Rodchenko công khai chống lối chụp "từ rốn", tức máy cầm ngang bụng nhìn thẳng, và bảo vệ điểm nhìn từ dưới lên, từ trên xuống như cách nhìn của thời đại mới. Các đạo diễn thuộc [[soviet-montage|trường phái dựng phim Xô viết]] như [[sergei-eisenstein|Eisenstein]] và Pudovkin quay tượng đài, sĩ quan, công nhân từ dưới lên để mỗi khung hình mang sẵn một thái độ. Ở Pháp, Dreyer quay The Passion of Joan of Arc (1928) với nhiều góc ngước gắt; người ta thường kể ông cho đào hố trên bối cảnh để hạ máy.\n\nỞ Hollywood, trở ngại là trường quay không có trần: đèn treo trên giàn, micro treo trên đầu, ngước máy là lộ hết. Stagecoach (1939) của John Ford dựng bối cảnh có trần, và [[orson-welles|Orson Welles]] xem đi xem lại phim này khi chuẩn bị Citizen Kane (1941). [[gregg-toland|Gregg Toland]] dùng ống góc rộng, phim nhạy sáng và trần bằng vải muslin căng, vừa lọt vào khung vừa giấu được micro phía trên. Riêng cảnh sau bầu cử, đoàn phim cắt sàn để đặt máy thấp hơn mặt đất.\n\nSau Kane, góc thấp thành ngôn ngữ thường ngày của [[film-noir]], của phim cao bồi Ý, rồi của phim siêu anh hùng với kiểu "hero shot" ngước nhẹ. Tarantino thêm một biến thể riêng từ Reservoir Dogs (1992): [[trunk-shot]], góc thấp nhìn từ trong cốp xe.',
  milestones: [
    { year: '1928', text: 'Rodchenko viết bài bảo vệ điểm nhìn từ dưới lên và từ trên xuống; cùng năm, The Passion of Joan of Arc dùng góc ngước gắt cho các quan toà.' },
    { year: '1935', text: 'Triumph of the Will dùng góc thấp có hệ thống để dựng hình ảnh lãnh tụ, thành ví dụ kinh điển về sức mạnh tuyên truyền của góc máy.' },
    { year: '1939', text: 'Stagecoach của John Ford dựng nội cảnh có trần, mở đường cho góc ngước trong trường quay Hollywood.' },
    { year: '1941', text: 'Citizen Kane: Welles và Toland cắt sàn trường quay, dùng trần vải muslin và ống góc rộng để quay từ dưới mặt sàn.' },
    { year: '1958', text: 'Touch of Evil kết hợp góc thấp với ống góc rộng 18,5mm để bóp méo hình thể nhân vật Quinlan.' },
    { year: '1992', text: 'Reservoir Dogs giới thiệu trunk shot, góc thấp chủ quan từ cốp xe, về sau thành dấu hiệu nhận diện của Tarantino.' },
  ],
  artistry:
    'Sức mạnh của góc thấp nằm ở chỗ nó là kinh nghiệm cơ thể trước khi là quy ước: ai cũng từng là đứa trẻ ngước nhìn người lớn. Vì thế nó tác động rất nhanh, và cũng vì thế nó dễ bị dùng như công thức: phản diện thì ngước, anh hùng thì ngước, cuối cùng chẳng còn ai nổi bật.\n\nNhững lần dùng đáng nhớ thường làm phức tạp quy ước thay vì minh hoạ nó. André Bazin nhận xét rằng trong Citizen Kane, ý chí quyền lực của Kane đè lên khán giả nhưng chính nó lại bị bối cảnh và trần nhà đè xuống: cùng một cái nhìn, ta chịu sức mạnh của nhân vật và thấy luôn thất bại của ông. Welles lặp lại điều đó ở Touch of Evil, nơi góc thấp làm Quinlan to ra và xấu đi cùng lúc. Bài học cho người làm phim: góc thấp không có nghĩa cố định, nó khuếch đại bất cứ điều gì diễn xuất, ánh sáng và bối cảnh đang nói.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 1 },
  moods: ['power', 'dread', 'awe', 'tension'],
  related: [
    { id: 'high-angle', note: 'Đối cực trực tiếp. Hai góc thường đi thành cặp trong một cảnh thoại để vạch rõ ai trên cơ ai.' },
    { id: 'worms-eye-view', note: 'Dạng cực đoan của góc thấp: máy sát đất, ngước gần thẳng đứng, thiên về choáng ngợp hơn là quan hệ quyền lực.' },
    { id: 'ground-level', note: 'Chỉ độ cao máy sát đất. Nếu trục máy nằm ngang thì là ground-level, ngước lên mới thành low-angle.' },
    { id: 'trunk-shot', note: 'Biến thể chủ quan của góc thấp, máy đặt trong cốp xe nhìn lên những người vừa mở cốp.' },
    { id: 'wide-angle-lens', note: 'Ống rộng phóng đại hiệu ứng: thân người dài ra, trần nhà lọt khung, phối cảnh hội tụ mạnh.' },
    { id: 'deep-focus', note: 'Welles và Toland kết hợp góc thấp với lấy nét sâu để trần, nhân vật và hậu cảnh cùng rõ.' },
  ],
  references: [
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book', note: 'Phân tích tác dụng tâm lý của low angle và cách chọn độ cao máy.' },
    { title: 'Orson Welles: A Critical View', author: 'André Bazin', kind: 'book', note: 'Bazin bàn về góc thấp và trần nhà trong Citizen Kane.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Low-angle shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Low-angle_shot' },
  ],
} satisfies Technique;
