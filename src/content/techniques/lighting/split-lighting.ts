import type { Technique } from '../../types';

export default {
  id: 'split-lighting',
  category: 'lighting',
  name: 'Split Lighting',
  nameVi: 'Ánh sáng chia đôi',
  aliases: ['Side lighting', 'Half lighting', 'Hatchet lighting', 'Ánh sáng nửa mặt', 'Ánh sáng bên'],
  tagline: 'Một ngọn đèn đặt ngang 90° chia gương mặt làm hai: một nửa sáng rõ, một nửa chìm trong bóng tối.',
  definition:
    'Split lighting là kiểu chiếu sáng chân dung trong đó key light đặt ngang chủ thể, lệch khoảng 90° so với trục máy, ngang tầm mặt hoặc cao hơn một chút. Ánh sáng chỉ rơi lên một nửa gương mặt; đường ranh giới chạy dọc sống mũi, nửa còn lại nằm trong bóng. Nếu không có fill, nửa tối gần như đen, chỉ còn một chút sáng ở mép mắt hoặc vành tai.\n\nNó là điểm cuối của dải dịch chuyển đèn key: từ [[butterfly-lighting]] trên trục máy, qua loop và [[rembrandt-lighting]] ở 45°, đến split ở 90°, nơi tam giác sáng trên má tối biến mất hoàn toàn. Khác [[silhouette]] ở chỗ một nửa mặt vẫn sáng rõ chi tiết, và khác [[chiaroscuro]] ở chỗ đây là một sơ đồ cụ thể cho gương mặt chứ không phải triết lý bố cục cả khung.',
  purpose: [
    'Diễn tả nhân cách chia đôi: nửa sáng, nửa tối là hình ảnh trực tiếp nhất cho nhân vật có hai mặt, sống hai cuộc đời hoặc đang giằng xé giữa hai lựa chọn.',
    'Tạo bí ẩn và đe doạ: nửa gương mặt khán giả không thấy luôn chứa một điều chưa biết, khiến nhân vật khó đoán.',
    'Kịch tính hoá tối đa khối và kết cấu: ánh sáng xiên ngang làm nổi rõ từng nếp nhăn, vết sẹo, sợi râu, hợp với gương mặt khắc khổ.',
    'Cô lập nhân vật: gương mặt nửa chìm vào bóng tối gợi người đang dần rời khỏi thế giới quanh mình, hoặc đang ở ranh giới giữa sống và chết, thiện và ác.',
  ],
  whenToUse: [
    'Khoảnh khắc nhân vật bộc lộ mặt tối, phản bội, hoặc phải chọn giữa hai con đường.',
    'Phim noir, tội phạm, giật gân, tâm lý; cảnh thẩm vấn, âm mưu, thú tội.',
    'Cảnh đêm có nguồn sáng ngang hợp lý: cửa sổ bên, đèn bàn, ánh màn hình, đèn đường hắt qua khung cửa.',
    'Phim về chủ đề song trùng, đa nhân cách, bản sao.',
    'Không nên dùng cho cảnh thân mật, ấm áp hoặc nhân vật cần sự tin cậy của khán giả: nửa mặt tối luôn gợi điều đáng ngờ.',
  ],
  howTo: [
    'Đặt key ngang chủ thể, lệch 90° so với trục máy, ngang tầm mắt hoặc cao hơn 10–20°. Diễn viên nhìn thẳng hoặc gần thẳng vào máy.',
    'Dịch đèn từng chút ra trước hoặc sau cho tới khi ranh giới sáng tối chạy đúng dọc sống mũi. Nếu thấy tam giác trên má tối, đèn đang quá về phía trước.',
    'Chọn chất sáng: Fresnel hoặc LED gom tia cho ranh giới sắc, kiểu noir; nguồn mềm như khung vải 4×4 ft hay cửa sổ có rèm mỏng cho chuyển sáng tối mượt, dịu hơn.',
    'Quyết định mức fill: không fill và negative fill bằng vải đen phía bóng cho nửa tối gần như đen; tấm hắt yếu nếu muốn thấy mờ mờ con mắt bên tối, tỉ lệ khoảng 4:1.',
    'Thêm kicker hoặc rim light yếu từ phía sau bên tối để viền má và vai, giữ đường bao của gương mặt không tan vào nền.',
    'Giữ nền tối ở phía mặt sáng và sáng hơn một chút ở phía mặt tối nếu muốn hai nửa tách nhau rõ hơn.',
    'Chỉ đạo diễn viên giữ hướng mặt: xoay đầu chỉ 10° là ranh giới đổi chỗ. Có thể cố ý cho diễn viên xoay vào ra khỏi ánh sáng như một nhịp diễn.',
    'Ít tiền: một cửa sổ bên trong phòng tối là split lighting có sẵn. Ban đêm, một đèn bàn hoặc màn hình laptop đặt ngang cũng đủ.',
  ],
  pitfalls: [
    'Dùng như biểu tượng quá lộ: nhân vật phản diện nào cũng nửa sáng nửa tối khiến ẩn dụ thành sáo. Dành nó cho khoảnh khắc chuyển biến.',
    'Mất hoàn toàn con mắt bên tối khi khán giả cần đọc cảm xúc. Thêm chút fill hoặc xoay mặt diễn viên nhẹ về phía đèn.',
    'Nguồn cứng làm da trông thô, mọi khuyết điểm nổi rõ. Dùng nguồn mềm lớn nếu không chủ ý khắc hoạ sự khắc khổ.',
    'Ranh giới nhảy chỗ giữa các cú máy vì diễn viên thay đổi tư thế. Đánh dấu vị trí, kiểm tra trước mỗi lần quay.',
  ],
  specs: [
    { label: 'Góc key', value: 'Lệch khoảng 90° so với trục máy' },
    { label: 'Độ cao key', value: 'Ngang tầm mắt đến cao hơn 10–20°' },
    { label: 'Tỉ lệ key/fill', value: '4:1 có fill nhẹ, 8:1 trở lên khi không fill' },
    { label: 'Dụng cụ', value: 'Fresnel hoặc nguồn mềm, negative fill, kicker yếu' },
  ],
  variants: [
    {
      name: 'Split cứng',
      text: 'Nguồn gom tia, ranh giới sắc dọc sống mũi, nửa tối đen kịt. Kiểu của phim noir và phim tội phạm, mạnh và đầy tính biểu tượng.',
    },
    {
      name: 'Split mềm',
      text: 'Nguồn lớn khuếch tán hoặc cửa sổ, chuyển sáng tối từ từ qua gò má. Bớt tính biểu tượng, gần ánh sáng tự nhiên hơn, hợp với phim chính kịch.',
    },
    {
      name: 'Split kèm kicker',
      text: 'Thêm một vệt sáng từ phía sau bên tối, viền má và tai. Giữ khối gương mặt mà vẫn để phần lớn nửa bên kia trong bóng.',
    },
  ],
  examples: [
    {
      film: 'Persona',
      year: 1966,
      director: 'Ingmar Bergman',
      craft: 'Quay phim: Sven Nykvist',
      scene:
        'Cô y tá Alma kể hai lần cùng một đoạn độc thoại về đứa con của nữ diễn viên Elisabet: lần đầu máy nhìn Elisabet, lần sau nhìn Alma. Theo Bergman, ông và Nykvist thống nhất để nửa mặt mỗi người chìm hẳn trong bóng tối, không có chút fill nào. Cảnh khép lại bằng hình ảnh nổi tiếng ghép hai nửa mặt của họ thành một.',
      why: '[[sven-nykvist|Sven Nykvist]] và [[ingmar-bergman|Bergman]] dùng gương mặt bị chia cắt bằng ánh sáng để kể về hai bản thể đang tan vào nhau. Ẩn dụ chia đôi trở thành chính chủ đề của phim.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: John L. Russell',
      scene:
        'Norman Bates trò chuyện với Marion trong phòng khách sau văn phòng nhà nghỉ, giữa những con chim nhồi bông. Ngọn đèn bàn là nguồn sáng duy nhất: Marion ngồi gần đèn, được chiếu ấm và đều, còn Norman ngồi xa và lệch sang một bên, một đường ranh sáng tối cắt dọc mặt anh, bóng đổ gay gắt lên tường phía sau.',
      why: 'Ánh sáng báo trước điều khán giả chưa biết: con người lịch sự, ngượng nghịu trước mặt Marion còn một nửa khác. [[alfred-hitchcock|Hitchcock]] gieo bí mật của nhân vật vào chính gương mặt anh ta.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Vittorio Storaro',
      scene:
        'Đại tá Kurtz nói chuyện với Willard trong căn phòng tối. Gương mặt ông chỉ lộ ra từng phần dưới một nguồn sáng duy nhất, nửa còn lại thuộc về bóng tối.',
      why: '[[vittorio-storaro|Storaro]] dùng sự chia cắt sáng tối để thể hiện một con người đã đi quá xa vào phần tối của mình, khiến Kurtz luôn chỉ hiện ra một nửa.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        'Những lần Chow và bà Chan đi mua mì trong con hẻm về đêm: ngọn đèn đường là nguồn sáng gần như duy nhất, chiếu cứng từ một phía, nên gương mặt và thân hình họ thường chỉ sáng một phần, phần còn lại chìm vào bóng tối.',
      why: 'Ánh sáng nửa mặt hợp với một mối tình không bao giờ được nói thành lời: mỗi nhân vật luôn giữ lại một phần cảm xúc trong bóng tối.',
    },
  ],
  history:
    'Ánh sáng chia đôi gương mặt có mặt trong hội hoạ từ lâu, như một biến thể cực đoan của chiaroscuro, và trong nhiếp ảnh chân dung thế kỷ 19 khi người chụp đặt mẫu ngang cửa sổ. Điện ảnh tiếp nhận nó qua [[german-expressionism|chủ nghĩa biểu hiện Đức]] thập niên 1920, nơi ánh sáng ngang và bóng đổ gay gắt được dùng để diễn tả trạng thái tâm lý bất thường.\n\nTrong [[film-noir|phim noir]] thập niên 1940, split lighting trở thành một mã thị giác quen thuộc: nhân vật mập mờ về đạo đức, kẻ phản bội, gã thám tử mệt mỏi thường được chiếu nửa mặt qua rèm sáo, đèn bàn hay đèn neon ngoài cửa sổ. Hollywood cổ điển dùng nó tiết chế hơn, chủ yếu cho phản diện hoặc khoảnh khắc nhân vật đối diện cám dỗ, vì quy ước ngôi sao đòi hỏi gương mặt được chiếu sáng đầy đủ.\n\nPhim nghệ thuật châu Âu thập niên 1960 như Persona đẩy ẩn dụ chia đôi vào chủ đề bản thể. Từ thập niên 1970, các quay phim như Gordon Willis và Vittorio Storaro đưa bóng tối vào phim chính kịch lớn, và split lighting trở thành công cụ phổ biến. Ngày nay, với cảm biến nhạy sáng và nguồn LED nhỏ gọn, nó thường được tạo bằng nguồn có thật trong cảnh như cửa sổ hay màn hình, và vẫn là cách ngắn gọn nhất để nói rằng nhân vật có hai mặt.',
  milestones: [
    { year: '1920s', text: 'Chủ nghĩa biểu hiện Đức dùng ánh sáng ngang và bóng gay gắt để diễn tả tâm lý.' },
    { year: '1940s', text: 'Phim noir biến gương mặt nửa sáng nửa tối thành mã thị giác của nhân vật mập mờ đạo đức.' },
    { year: '1960', text: 'Psycho dùng ánh sáng ngang để gieo bí mật vào gương mặt Norman Bates.' },
    { year: '1966', text: 'Persona đưa ẩn dụ gương mặt chia đôi thành chủ đề trung tâm của một bộ phim.' },
    { year: '1979', text: 'Apocalypse Now dựng nhân vật Kurtz gần như hoàn toàn bằng mảnh sáng giữa bóng tối.' },
  ],
  artistry:
    'Split lighting là kiểu chiếu sáng mang tính biểu tượng trực diện nhất: nó nói thẳng bằng hình ảnh rằng nhân vật có hai mặt. Sức mạnh của nó nằm ở sự đơn giản, chỉ một nguồn sáng đặt ngang là đủ biến gương mặt thành một câu hỏi. Dùng đúng khoảnh khắc, khi nhân vật lần đầu để lộ phần tối, nó đọng lại lâu hơn mọi lời thoại.\n\nCũng vì quá trực diện, nó dễ thành sáo. Khi mọi phản diện đều nửa sáng nửa tối, khán giả đọc ra ẩn dụ trước khi kịp cảm nhận. Những quay phim giỏi thường làm mềm nó bằng nguồn lớn, giấu nó vào một cửa sổ hay ngọn đèn có thật, hoặc để diễn viên chuyển dần vào ánh sáng, biến sự chia đôi thành một quá trình thay vì một nhãn dán.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 3, cost: 1 },
  moods: ['mystery', 'tension', 'unease', 'isolation'],
  related: [
    { id: 'rembrandt-lighting', note: 'Dời key từ 90° về 45° thì tam giác sáng xuất hiện trên má tối.' },
    { id: 'butterfly-lighting', note: 'Thái cực ngược lại: key trên trục máy, gương mặt đối xứng, không chia đôi.' },
    { id: 'chiaroscuro', note: 'Split là biểu hiện đơn giản nhất của nguyên lý sáng tối áp lên một gương mặt.' },
    { id: 'low-key-lighting', note: 'Split không fill là dạng low-key cho cận cảnh.' },
    { id: 'silhouette', note: 'Bỏ luôn nửa sáng thì gương mặt thành khối tối trước nền.' },
    { id: 'practical-lighting', note: 'Đèn bàn, màn hình, cửa sổ bên là cách tạo split có nguồn hợp lý trong cảnh.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Photographic lighting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Photographic_lighting', note: 'Mục Basic lighting patterns mô tả split lighting với đèn chính đặt khoảng 90 độ sang bên.' },
  ],
} satisfies Technique;
