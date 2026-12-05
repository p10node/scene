import type { Technique } from '../../types';

export default {
  id: 'time-lapse',
  category: 'time',
  name: 'Time-Lapse',
  nameVi: 'Tua nhanh thời gian',
  aliases: ['Timelapse', 'Time-lapse photography', 'Hyperlapse', 'Quay time-lapse'],
  tagline: 'Mỗi khung hình cách nhau vài giây hay vài giờ: mây cuộn như thác, hoa bung nở, thành phố thở theo nhịp ngày đêm.',
  definition:
    'Time-lapse (tua nhanh thời gian) là kỹ thuật chụp từng khung hình cách nhau một khoảng đều, từ một giây tới vài giờ, rồi phát liên tục ở tốc độ chuẩn. Một buổi chiều ba tiếng thu lại thành mười giây: mây cuộn như thác, bóng nắng quét qua toà nhà, đám đông thành dòng chảy, hoa nở ra trước mắt. Những quá trình quá chậm để mắt thường nhận thấy bỗng có hình dạng và nhịp điệu.\n\nVề nguyên lý, time-lapse là [[fast-motion]] đẩy tới cực điểm, nhưng cách ghi khác hẳn: máy không quay liên tục mà chụp từng khung qua một bộ hẹn giờ (intervalometer). Hệ số nén thường lên tới hàng trăm, hàng nghìn lần, nên bản chất hình ảnh thay đổi: ta không còn nhìn một sự kiện mà nhìn quy luật vận hành của thời gian.',
  purpose: [
    'Cho thấy điều mắt thường không thể thấy: cây lớn, hoa nở, mây hình thành, thành phố chuyển từ ngày sang đêm.',
    'Đánh dấu thời gian trôi qua: một cú time-lapse thay cho dòng chữ "nhiều năm sau", nén cả mùa hay cả năm vào vài giây.',
    'Biến con người thành hệ thống: đám đông và xe cộ tăng tốc trở thành dòng chảy, gợi một xã hội vận hành như cỗ máy.',
    'Tạo choáng ngợp trước quy mô tự nhiên: bầu trời quay, sao trời dịch chuyển, thuỷ triều lên xuống đặt con người vào nhịp của vũ trụ.',
    'Chuyển cảnh và tạo nhịp: mở hoặc khép một chương phim bằng không gian đang thay đổi thay vì bằng nhân vật.',
  ],
  whenToUse: [
    'Mở đầu hoặc chuyển cảnh, giới thiệu thành phố hay phong cảnh trong một chuyển động thời gian.',
    'Cần nén một quãng thời gian dài: xây dựng, mùa màng, lão hoá, phân huỷ.',
    'Phim tài liệu khoa học, thiên nhiên, hoặc phim phi tự sự về quan hệ giữa con người và môi trường.',
    'Cảnh nhân vật đứng yên trong khi thế giới quanh họ vội vã, để diễn tả cô độc hoặc lạc nhịp.',
    'Không nên dùng như cảnh chèn mặc định giữa các phân đoạn: time-lapse thành phố đã thành sáo ngữ của phim truyền hình và video doanh nghiệp.',
  ],
  howTo: [
    'Tính số khung và khoảng cách chụp: số khung = thời lượng mong muốn × fps; khoảng cách = thời gian sự kiện ÷ số khung. Nén 1 giờ mây trôi thành 10 giây ở 24 fps cần 240 khung, mỗi khung cách nhau 15 giây.',
    'Chọn khoảng cách theo đối tượng: 1–2 giây cho xe cộ và đám đông, 3–10 giây cho mây, 5–15 giây cho hoàng hôn, 20–30 giây với phơi sáng dài cho bầu trời sao, vài phút tới vài giờ cho cây cối.',
    'Cố định máy tuyệt đối: chân máy nặng, treo túi cát, khoá mọi khớp, tắt chống rung trong ống kính. Một xê dịch rất nhỏ giữa các khung cũng thành giật trên kết quả cuối.',
    'Chuyển mọi thứ sang chỉnh tay: phơi sáng, cân bằng trắng, lấy nét. Chế độ tự động làm độ sáng và màu nhảy giữa các khung, gây nhấp nháy (flicker).',
    'Chọn tốc độ màn trập để có độ nhoè mong muốn: phơi khoảng nửa thời gian giữa hai khung cho chuyển động mượt, ví dụ khoảng cách 2 giây thì phơi 1 giây, dùng kính ND ban ngày. Màn trập nhanh cho hình sắc nhưng chuyển động giật.',
    'Muốn máy chuyển động, dùng slider hoặc đầu motion control dịch từng chút giữa hai khung. Cảnh ngày sang đêm cần điều chỉnh phơi sáng dần dần rồi khử nhấp nháy bằng phần mềm như LRTimelapse.',
    'Chụp RAW ở độ phân giải cao hơn khung đầu ra để còn dư mà crop, ổn định hình hoặc tạo chuyển động pan, zoom ở hậu kỳ; ghép chuỗi ảnh thành clip 24 hoặc 25 fps.',
    'Phương án ít tiền: chế độ time-lapse của điện thoại hoặc action cam, đặt trên chân máy nhỏ, đủ cho mây, đường phố và hoàng hôn.',
  ],
  pitfalls: [
    'Nhấp nháy do để chế độ tự động hoặc do khẩu độ cơ học đóng mở không đều giữa các khung. Chỉnh tay hoàn toàn và khử nhấp nháy ở hậu kỳ.',
    'Khoảng cách chụp sai: quá ngắn thì đối tượng chưa kịp thay đổi, quá dài thì chuyển động giật cục. Quay thử vài phút và xem lại trước khi cam kết cả buổi.',
    'Hết pin hoặc đầy thẻ nhớ giữa một cảnh kéo dài nhiều giờ. Dùng nguồn ngoài và tính dung lượng trước.',
    'Lạm dụng như cảnh chèn trang trí: nếu không mang nghĩa về thời gian hay quy mô, time-lapse chỉ là hình nền đẹp.',
  ],
  specs: [
    { label: 'Công thức', value: 'Số khung = giây đầu ra × fps; khoảng chụp = thời gian thật ÷ số khung' },
    { label: 'Khoảng chụp', value: '1–2 giây đường phố, 3–10 giây mây, 20–30 giây bầu trời sao' },
    { label: 'Màn trập', value: 'Khoảng một nửa khoảng chụp cho chuyển động mượt' },
    { label: 'Thiết bị', value: 'Intervalometer, chân máy nặng, ND, slider motion control' },
  ],
  variants: [
    { name: 'Time-lapse tĩnh', text: 'Máy đứng yên, chỉ thế giới trong khung thay đổi. Dạng cơ bản và dễ thực hiện nhất.' },
    {
      name: 'Time-lapse có chuyển động',
      text: 'Máy dịch chuyển rất chậm trên slider hoặc đầu motion control giữa các khung, tạo cú trượt hay lia liền mạch kéo dài hàng giờ.',
    },
    {
      name: 'Hyperlapse',
      text: 'Người quay di chuyển một quãng lớn giữa các khung, thường đi bộ dọc phố, rồi ổn định hình ở hậu kỳ; máy như bay xuyên qua không gian.',
    },
    {
      name: 'Ngày sang đêm (holy grail)',
      text: 'Bắt trọn chuyển đổi ánh sáng từ ngày sang đêm hoặc ngược lại, phải điều chỉnh phơi sáng dần dần và khử nhấp nháy cẩn thận.',
    },
    {
      name: 'Time-lapse khoa học',
      text: 'Hoa, nấm, tế bào được ghi qua nhiều ngày dưới ánh sáng kiểm soát; nền tảng của phim khoa học từ đầu thế kỷ 20.',
    },
    {
      name: 'Time-lapse bằng CGI',
      text: 'Thời gian nén được dựng hoàn toàn bằng kỹ xảo khi không thể quay thật, như một toà nhà mọc lên qua nhiều năm.',
    },
  ],
  examples: [
    {
      film: 'The Birth of a Flower',
      year: 1910,
      director: 'F. Percy Smith',
      scene:
        'Phim ngắn khoa học người Anh: những bông hoa lần lượt hé nụ và bung cánh chỉ trong vài giây trên màn ảnh, mỗi bông được chụp từng khung qua nhiều giờ.',
      why: 'Khán giả năm 1910 lần đầu thấy cây cỏ "chuyển động". Time-lapse biến một quá trình vô hình thành cảnh tượng và mở đường cho dòng phim khoa học tự nhiên.',
    },
    {
      film: 'Koyaanisqatsi',
      year: 1982,
      director: 'Godfrey Reggio',
      craft: 'Quay phim: Ron Fricke',
      scene:
        'Mây trào qua vách núi như sóng biển, bóng mây trôi trên sa mạc, rồi tới thành phố: xe cộ thành dòng ánh sáng, người trên thang cuốn và sân ga dồn đi như hàng hoá trên băng chuyền, trên nền nhạc lặp của Philip Glass.',
      why: 'Không lời thoại, không nhân vật, time-lapse trở thành luận đề: nhịp sống hiện đại bị nén lại cho thấy con người bị cuốn vào một cỗ máy mất cân bằng, đúng như nghĩa của tựa đề trong tiếng Hopi.',
    },
    {
      film: 'Baraka',
      year: 1992,
      director: 'Ron Fricke',
      craft: 'Quay phim: Ron Fricke',
      scene:
        'Quay trên phim 70mm ở hơn hai mươi quốc gia: mây và bóng nắng lướt qua đền đài, núi non, dòng người ở các thành phố lớn chảy như mạch máu.',
      why: 'Fricke dùng hệ thống motion control tự chế để máy trượt chậm suốt các cú time-lapse, đưa kỹ thuật lên khổ phim lớn nhất. Phim không lời nhưng đặt các nền văn hoá cạnh nhau trong cùng một nhịp thời gian.',
    },
    {
      film: 'Zodiac',
      year: 2007,
      director: 'David Fincher',
      craft: 'Quay phim: Harris Savides',
      scene:
        'Giữa phim, một cú time-lapse cho thấy tháp Transamerica ở San Francisco được xây lên từ nền móng tới đỉnh, trong khi cuộc truy tìm kẻ sát nhân vẫn dậm chân tại chỗ.',
      why: 'Thay cho dòng chữ báo năm tháng, toà tháp mọc lên cho khán giả cảm nhận thời gian trôi qua bằng chính cơ thể thành phố, và thấy nỗi ám ảnh của các nhân vật kéo dài tới mức nào.',
    },
  ],
  history: `Ý tưởng chụp từng khung cách quãng để nén thời gian xuất hiện gần như cùng lúc với điện ảnh. Một trong những ví dụ sớm thường được nhắc tới là Carrefour de l'Opéra (1897) của Georges Méliès, ghi cảnh giao lộ Paris ở tốc độ rất thấp. Nhà làm phim khoa học người Anh F. Percy Smith đưa time-lapse vào sinh học với The Birth of a Flower (1910), và trong nhiều thập niên sau, kỹ thuật chủ yếu thuộc về phim khoa học và phim giáo dục về thực vật, thời tiết, côn trùng.\n\nPhim truyện dùng time-lapse rải rác, chủ yếu cho cảnh chuyển thời gian. Bước ngoặt đến với Koyaanisqatsi (1982) của Godfrey Reggio và nhà quay phim Ron Fricke, nơi time-lapse trở thành toàn bộ ngôn ngữ của một bộ phim. Fricke tiếp tục với Baraka (1992) và Samsara (2011), chế tạo hệ thống motion control để máy chuyển động trong suốt những cú time-lapse dài trên phim 70mm.\n\nThời máy ảnh số, nhất là khi máy DSLR chụp được hàng nghìn ảnh RAW chất lượng cao từ cuối thập niên 2000, time-lapse trở nên rẻ và phổ biến. Phần mềm khử nhấp nháy, slider motion control giá rẻ và chế độ time-lapse trên điện thoại biến nó thành công cụ đại trà, từ phim tài liệu thiên nhiên tới video du lịch. Phim truyện cũng dựng time-lapse bằng CGI khi không thể quay thật, như toà tháp Transamerica mọc lên trong Zodiac (2007) của [[david-fincher|David Fincher]].`,
  milestones: [
    { year: '1897', text: `Carrefour de l'Opéra của Georges Méliès thường được nhắc là một trong những ví dụ time-lapse sớm nhất.` },
    { year: '1910', text: 'F. Percy Smith làm The Birth of a Flower, mở đầu truyền thống time-lapse trong phim khoa học.' },
    { year: '1982', text: 'Koyaanisqatsi biến time-lapse thành ngôn ngữ chính của cả một bộ phim.' },
    { year: '1992', text: 'Baraka của Ron Fricke đưa time-lapse có chuyển động bằng motion control lên phim 70mm.' },
    { year: 'Cuối thập niên 2000', text: 'Máy DSLR và phần mềm khử nhấp nháy khiến time-lapse chất lượng cao trở nên rẻ và đại trà.' },
    { year: '2007', text: 'Zodiac dùng time-lapse dựng bằng CGI để đo thời gian của một cuộc điều tra kéo dài nhiều năm.' },
  ],
  artistry:
    'Time-lapse thay đổi thang đo của điện ảnh: thay vì đi theo một nhân vật trong thời gian thật, nó cho ta nhìn từ góc độ của mây, núi, thành phố. Trong Koyaanisqatsi, sự thay đổi thang đo ấy trở thành phê phán: những con người bị tăng tốc trông như máy móc, và khán giả tự rút ra kết luận về nhịp sống hiện đại mà không cần một lời bình.\n\nNhưng chính vì đẹp ngay lập tức, time-lapse là một trong những kỹ thuật bị lạm dụng nhiều nhất. Cảnh mây trôi trên toà nhà kính đã thành công thức của video doanh nghiệp, phim du lịch và cảnh chuyển trong phim truyền hình. Những lần dùng có giá trị trong phim truyện thường gắn time-lapse với cảm nhận thời gian của nhân vật, như Zodiac dùng một toà tháp mọc lên để đo nỗi ám ảnh kéo dài nhiều năm, chứ không chỉ để lấp khoảng trống giữa hai cảnh.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 2 },
  moods: ['awe', 'calm', 'energy', 'objectivity'],
  related: [
    { id: 'fast-motion', note: 'Cùng nguyên lý nén thời gian nhưng quay liên tục, mức tăng tốc thấp hơn nhiều.' },
    { id: 'frame-rate', note: 'Time-lapse là trường hợp fps quay cực thấp, có khi dưới một khung mỗi phút.' },
    { id: 'shutter-angle', note: 'Độ dài phơi sáng so với khoảng chụp quyết định chuyển động mượt hay giật.' },
    { id: 'motion-control', note: 'Cho phép máy chuyển động chính xác qua hàng giờ trong time-lapse có chuyển động.' },
    { id: 'establishing-shot', note: 'Time-lapse thành phố thường đảm nhiệm vai trò cảnh giới thiệu không gian.' },
    { id: 'slow-motion', note: 'Thái cực đối lập: kéo giãn một khoảnh khắc thay vì nén hàng giờ.' },
  ],
  references: [
    { title: 'Koyaanisqatsi', author: 'Godfrey Reggio', year: 1982, kind: 'film', note: 'Bộ phim biến time-lapse thành ngôn ngữ chính.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Time-lapse photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Time-lapse_photography' },
  ],
} satisfies Technique;
