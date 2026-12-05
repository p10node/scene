import type { Technique } from '../../types';

export default {
  id: 'bleach-bypass',
  category: 'color',
  name: 'Bleach Bypass',
  nameVi: 'Bỏ tẩy bạc',
  aliases: ['Skip bleach', 'Silver retention', 'Giữ bạc', 'ENR', 'CCE'],
  tagline: 'Để lại lớp bạc trên phim màu: màu nhạt đi, đen đặc lại, hạt thô lên, như thế giới vừa bị rút cạn sức sống.',
  definition:
    'Bleach bypass (bỏ tẩy bạc) là cách xử lý phim màu trong phòng lab bằng cách bỏ qua, hoặc rút ngắn, bước tẩy (bleach). Bình thường, bước này biến bạc kim loại trong lớp nhũ tương thành muối bạc để thuốc định hình rửa trôi, chỉ để lại thuốc nhuộm màu. Khi bỏ bước tẩy, bạc ở lại trên phim và tạo thành một hình ảnh đen trắng chồng lên hình ảnh màu.\n\nTrên màn ảnh, kết quả là màu nhạt đi rõ rệt, tương phản tăng, vùng tối đặc lại, vùng sáng dễ cháy, hạt phim thô hơn. Da người ngả xám, kim loại và bê tông trông lạnh và nặng. Bleach bypass khác việc chỉ giảm độ bão hoà trong [[color-grading]] ở chỗ nó thay đổi đồng thời cả tương phản và chất hạt; nó cũng khác [[black-and-white]] vì màu không mất hẳn mà chỉ bị phủ một lớp bạc.',
  purpose: [
    'Tạo thế giới khắc nghiệt, kiệt màu: chiến trường, đô thị suy tàn, chế độ toàn trị hiện lên như đã bị rút cạn sức sống.',
    'Tăng chất tư liệu và thô ráp: hạt phim dày và tương phản gắt gợi ảnh báo chí và phim thời sự cũ.',
    'Làm nặng không khí: vùng tối đặc và màu da xám khiến khán giả cảm thấy lạnh, ngột ngạt, bất an mà không cần ánh sáng màu.',
    'Đánh dấu một thời gian hoặc trạng thái khác: dùng cho một phần phim để tách ký ức, một tuyến truyện hay một thế giới khỏi phần còn lại.',
  ],
  whenToUse: [
    'Phim chiến tranh, phim về chế độ toàn trị hoặc thế giới phản địa đàng.',
    'Phim tội phạm, trinh thám đô thị cần không khí u tối, mục ruỗng.',
    'Phim lịch sử muốn màu như ảnh cũ bạc màu mà không chuyển hẳn sang đen trắng.',
    'Một tuyến truyện hoặc phân đoạn cần chất hình khác hẳn phần còn lại.',
    'Không nên dùng cho phim cần tông da đẹp, ấm và màu sắc mang nghĩa: lớp bạc sẽ dập tắt những tín hiệu màu đó.',
  ],
  howTo: [
    'Quyết định xử lý trên âm bản hay bản in. Trên âm bản, bạc giữ lại làm dày vùng sáng, tương phản và hạt tăng, hiệu ứng nằm sẵn trong mọi bản sao. Trên bản in, bạc làm đặc vùng tối, màu trầm hơn và có thể chỉ áp dụng cho một số bản chiếu.',
    'Chọn mức độ: bỏ tẩy hoàn toàn cho hiệu ứng mạnh nhất, hoặc dùng các quy trình giữ bạc một phần mà phòng lab phát triển riêng, như ENR của Technicolor hay CCE của Deluxe, để điều chỉnh lượng bạc theo yêu cầu.',
    'Quay thử trước khi bấm máy chính thức: thang xám, bảng màu, tông da của diễn viên chính ở nhiều mức phơi sáng, rồi xử lý qua đúng quy trình của phòng lab. Lượng bạc giữ lại làm thay đổi mật độ âm bản nên điểm phơi sáng chuẩn có thể dịch đi.',
    'Thiết kế bối cảnh và phục trang khi biết trước màu sẽ mất bớt: chọn màu đậm hơn mức mong muốn nếu cần chúng còn đọc được, và tránh dựa vào sắc màu nhạt để kể chuyện.',
    'Chiếu sáng với tỉ lệ tương phản thấp hơn bình thường: vì quy trình làm vùng tối đặc và vùng sáng gắt, thêm fill để giữ chi tiết ở mắt và nửa tối của gương mặt.',
    'Mô phỏng ở khâu grading số: nhân bản hình thành một lớp đen trắng, chồng lên hình màu bằng chế độ overlay hoặc luminosity ở mức khoảng 30–60%, rồi chỉnh lại đường cong tương phản, hạ saturation và thêm hạt.',
    'Phương án ít tiền: nhiều phần mềm dựng và grading có sẵn preset hoặc LUT mô phỏng bleach bypass; dùng làm điểm xuất phát rồi tinh chỉnh tông da từng cảnh.',
  ],
  pitfalls: [
    'Không quay thử qua đúng quy trình: kết quả trên phim nhựa khó đảo ngược, nhất là khi xử lý ngay trên âm bản.',
    'Da người xám như xác: chấp nhận được với phim chiến tranh, không ổn với phim tình cảm. Dùng trang điểm ấm hơn, hoặc cô lập vùng da khi mô phỏng số.',
    'Vùng sáng cháy trắng ngoài cửa sổ và bầu trời vì quy trình tăng tương phản ở cả hai đầu. Hạ sáng cửa sổ bằng gel ND và đo sáng cẩn thận.',
    'Lạm dụng như bộ lọc "phim gai góc" cho mọi cảnh: cả phim một màu xám xịt khiến khán giả mệt và mất điểm nhấn.',
  ],
  specs: [
    { label: 'Bước bỏ qua', value: 'Tẩy (bleach) trong quy trình ECN-2 (âm bản) hoặc ECP-2 (bản in)' },
    { label: 'Hiệu ứng', value: 'Bão hoà giảm, tương phản tăng, hạt thô, đen đặc' },
    { label: 'Giữ bạc một phần', value: 'ENR (Technicolor), CCE (Deluxe): điều chỉnh được mức độ' },
    { label: 'Mô phỏng số', value: 'Lớp đen trắng chồng overlay 30–60%, hạ saturation, thêm hạt' },
  ],
  variants: [
    {
      name: 'Trên âm bản',
      text: 'Bạc ở lại trong vùng dày của âm bản, tức vùng sáng của cảnh. Tương phản và hạt tăng mạnh, hiệu ứng nằm trong mọi bản in và không thể gỡ bỏ.',
    },
    {
      name: 'Trên bản in',
      text: 'Bạc ở lại trong vùng tối của bản chiếu, cho màu đen sâu và màu trầm. Chi phí tính trên từng bản in, nên có khi chỉ một phần bản chiếu được xử lý.',
    },
    {
      name: 'Giữ bạc một phần',
      text: 'Các quy trình độc quyền như ENR, CCE cho phép phòng lab giữ lại một lượng bạc có kiểm soát, để nhà quay phim chọn mức độ thay vì chấp nhận hiệu ứng tối đa.',
    },
    {
      name: 'Mô phỏng kỹ thuật số',
      text: 'Từ thời DI, vẻ ngoài này được tái tạo hoàn toàn trên máy tính bằng cách chồng lớp đen trắng, điều chỉnh được từng cảnh và đảo ngược bất cứ lúc nào.',
    },
  ],
  examples: [
    {
      film: 'Her Brother',
      year: 1960,
      director: 'Kon Ichikawa',
      craft: 'Quay phim: Kazuo Miyagawa',
      scene:
        'Câu chuyện thời Taishō về cô chị chăm sóc đứa em trai ngỗ nghịch, rồi ở bên em khi cậu mắc bệnh lao. Màu kimono, gỗ nhà và phố xá đều bị rút về những sắc nâu xám trầm, gần như đơn sắc.',
      why: 'Miyagawa phát triển kỹ thuật giữ bạc cho phim này để màu gợi chất ảnh cũ của thời đại câu chuyện. Đây thường được coi là lần đầu bleach bypass được dùng có chủ đích trong phim truyện.',
    },
    {
      film: 'Nineteen Eighty-Four',
      year: 1984,
      director: 'Michael Radford',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'Winston Smith sống giữa những căn hộ đổ nát, căng tin và những buổi tụ tập Hai phút Căm thù của Oceania; màn hình giám sát, quần áo lao động và tường bê tông hiện lên trong bảng màu xám nâu bạc thếch.',
      why: 'Bảng màu kiệt sức trở thành hình ảnh của một xã hội bị rút sạch niềm vui. Xử lý giữ bạc giữ cho thế giới Oceania lạnh và xám, như một bức ảnh cũ đã bạc màu.',
    },
    {
      film: 'Seven',
      year: 1995,
      director: 'David Fincher',
      craft: 'Quay phim: Darius Khondji',
      scene:
        'Hai thám tử Somerset và Mills lần theo các hiện trường án mạng trong một thành phố mưa không dứt; đèn pin quét qua những căn hộ tối om, đầy rác và ẩm mốc.',
      why: 'Vài trăm bản chiếu được xử lý giữ bạc CCE của Deluxe, làm vùng tối đặc lại và màu như mục ruỗng. Thành phố không tên trở thành kẻ đồng loã với tội ác.',
    },
    {
      film: 'Three Kings',
      year: 1999,
      director: 'David O. Russell',
      craft: 'Quay phim: Newton Thomas Sigel',
      scene:
        'Bốn lính Mỹ sau Chiến tranh vùng Vịnh băng qua sa mạc Iraq đi tìm kho vàng của Saddam; cát, trời và da người cháy sáng, màu bị rút gần như đơn sắc.',
      why: 'Kết hợp phim đảo màu xử lý chéo với xử lý giữ bạc, hình ảnh gợi phóng sự chiến trường trên báo chí và truyền hình, phá vỡ vẻ hào nhoáng quen thuộc của phim chiến tranh Hollywood.',
    },
    {
      film: 'Minority Report',
      year: 2002,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Janusz Kamiński',
      scene:
        'Washington năm 2054: John Anderton điều tra những vụ án chưa xảy ra trong trụ sở PreCrime, nơi mọi thứ phủ ánh sáng trắng xanh lạnh và màu da gần như bạc.',
      why: 'Hình ảnh được chiếu sáng dư và xử lý bleach bypass tạo nên một tương lai sạch sẽ mà vô hồn, phù hợp với thế giới nơi ý chí tự do bị thay bằng dự đoán.',
    },
  ],
  history:
    'Bleach bypass ra đời ở Nhật. Năm 1960, [[kazuo-miyagawa|Kazuo Miyagawa]] cùng phòng lab thử bỏ bước tẩy khi tráng phim cho Her Brother của Kon Ichikawa, muốn có màu trầm như ảnh cũ thời Taishō. Kỹ thuật được gọi là giữ bạc (silver retention) và trong nhiều năm vẫn là thử nghiệm hiếm hoi, vì phòng lab ngại thay đổi quy trình chuẩn và kết quả khó kiểm soát.\n\nTừ đầu thập niên 1980, các phòng lab lớn dần biến nó thành dịch vụ có kiểm soát. Technicolor Roma phát triển quy trình ENR, gắn với các phim do [[vittorio-storaro|Vittorio Storaro]] quay; Deluxe tới giữa thập niên 1990 mới có CCE, rồi ACE. [[roger-deakins|Roger Deakins]] dùng xử lý giữ bạc cho Nineteen Eighty-Four (1984), và thập niên 1990 chứng kiến làn sóng phim Mỹ tìm tới vẻ ngoài kiệt màu, tương phản cao, từ Seven (1995) tới Three Kings (1999).\n\nKhi DI trở thành tiêu chuẩn từ đầu thập niên 2000, nhà quay phim có thể tạo lại vẻ ngoài này ngay trên máy tính, điều chỉnh từng cảnh mà không phải đặt cược vào phòng lab. Thuật ngữ bleach bypass vẫn còn, nhưng ngày nay nó chủ yếu chỉ một tông hình: bão hoà thấp, tương phản cao, đen đặc, được dựng bằng [[color-grading]] và có sẵn dưới dạng preset trong hầu hết phần mềm.',
  milestones: [
    { year: '1960', text: 'Kazuo Miyagawa dùng kỹ thuật giữ bạc cho Her Brother của Kon Ichikawa.' },
    { year: '1980s', text: 'Technicolor Roma đưa ra quy trình ENR: giữ bạc thành dịch vụ có kiểm soát.' },
    { year: '1984', text: 'Roger Deakins dùng xử lý giữ bạc cho bảng màu kiệt sức của Nineteen Eighty-Four.' },
    { year: '1995', text: 'Deluxe ra mắt quy trình CCE với Seven: vài trăm bản chiếu được xử lý giữ bạc, định hình vẻ ngoài của phim tội phạm u tối.' },
    { year: '2000s', text: 'DI cho phép mô phỏng bleach bypass bằng phần mềm, điều chỉnh được từng cảnh.' },
  ],
  artistry:
    'Bleach bypass là một trong số ít cách thay đổi chất hình ở cấp độ hoá học, và trong thời phim nhựa nó mang theo rủi ro thật: kết quả khó đoán, khó sửa, đòi hỏi niềm tin giữa đạo diễn, nhà quay phim và phòng lab. Chính rủi ro đó khiến những lần dùng đầu tiên mang dấu ấn tác giả rõ rệt, từ Miyagawa tới Deakins.\n\nĐến cuối thập niên 1990, vẻ ngoài kiệt màu tương phản cao trở thành mặc định cho phim chiến tranh, tội phạm và khoa học viễn tưởng u tối, rồi bị lạm dụng tới mức thành sáo. Khi chỉ cần một preset để có nó, câu hỏi nghệ thuật chuyển từ "làm được không" sang "vì sao phải làm". Những phim dùng tốt nhất đều gắn việc rút màu với chủ đề: một thế giới mất đi sức sống, một xã hội bị tước đoạt, một thời đại chỉ còn lại trong ảnh cũ.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 3, cost: 3 },
  moods: ['realism', 'dread', 'unease', 'melancholy'],
  related: [
    { id: 'color-grading', note: 'Nơi hiệu ứng được mô phỏng trong thời số, kiểm soát được từng cảnh.' },
    { id: 'black-and-white', note: 'Lớp bạc giữ lại chính là một hình đen trắng chồng lên hình màu; đẩy tới cùng là mất hẳn màu.' },
    { id: 'monochromatic-color', note: 'Cùng hướng tới bảng màu hẹp, nhưng đơn sắc chọn một sắc chủ đạo thay vì rút màu chung.' },
    { id: 'technicolor', note: 'Thái cực đối lập: màu bão hoà, đậm, sạch thay vì xám và hạt.' },
    { id: 'low-key-lighting', note: 'Hay đi cùng nhau trong phim tội phạm, vì quy trình làm vùng tối càng đặc thêm.' },
    { id: 'teal-and-orange', note: 'Xu hướng màu phổ biến kế tiếp của thời DI, đối lập về độ bão hoà.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'American Cinematographer Manual', kind: 'book', note: 'Cẩm nang của Hiệp hội Quay phim Mỹ, có phần về xử lý phim trong phòng lab.' },
    { title: 'Bleach bypass', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Bleach_bypass' },
  ],
} satisfies Technique;
