import type { Technique } from '../../types';

export default {
  id: 'static-shot',
  category: 'movement',
  name: 'Static Shot',
  nameVi: 'Máy tĩnh',
  aliases: ['Fixed shot', 'Locked-off shot', 'Lock-off', 'Plan fixe', 'Cảnh máy cố định'],
  tagline: 'Máy khoá chặt trên chân, mép khung không nhúc nhích: mọi chuyển động thuộc về người và vật bên trong.',
  definition:
    'Static shot là cú máy trong đó máy quay không lia, không ngẩng cúi, không rời chỗ và không đổi tiêu cự suốt thời lượng cảnh. Máy đặt trên chân máy với đầu máy khoá cả hai trục, hoặc nằm trên hi-hat, bao cát. Khung hình trở thành một ô cửa cố định: nhân vật đi vào, đi ra, tiến lại gần hay lùi xa, còn bốn mép khung đứng yên.\n\nNó khác [[handheld]] ở chỗ không có nhịp thở của người cầm máy, và khác kiểu quay trên chân nhưng vẫn lia nhẹ để chỉnh khung theo diễn viên. Máy tĩnh đúng nghĩa không sửa khung: nếu nhân vật bước ra ngoài, khung hình để họ đi. Mức nghiêm ngặt nhất gọi là lock-off, khi máy được khoá cứng tới mức hai lần quay khác nhau chồng khít lên nhau từng điểm ảnh để phục vụ kỹ xảo.',
  purpose: [
    'Dồn chú ý vào diễn xuất và bố cục: khi khung không đổi, mắt khán giả tự đi tìm thay đổi nhỏ nhất bên trong, một cái liếc mắt hay một bàn tay đặt xuống bàn đều thành sự kiện.',
    'Tạo vị trí quan sát khách quan: máy không phản ứng, không bình luận, không chạy theo ai, nên khán giả thấy mình là nhân chứng chứ không phải người được dẫn dắt.',
    'Nén cảm xúc: một khung hình từ chối đi theo nhân vật hoặc từ chối cắt đi khiến người xem bị giữ lại trong tình huống, đúng như nhân vật đang mắc kẹt trong đó.',
    'Làm nền cho chuyển động: một phim giữ máy tĩnh đủ lâu thì chỉ một cú đẩy máy hay một lần cầm tay cũng mang sức nặng của biến cố.',
    'Nuôi tiếng cười tỉnh bơ: khung đứng yên cho trò đùa tự diễn ra ở hậu cảnh hoặc ở mép khung, không cần máy chỉ trỏ.',
  ],
  whenToUse: [
    'Cảnh thoại mà sức nặng nằm ở lời nói và gương mặt, không cần máy thêm nhấn nhá.',
    'Cảnh sinh hoạt lặp lại, lao động, chờ đợi, khi bạn muốn khán giả cảm được thời gian trôi.',
    'Cảnh bạo lực hoặc đau buồn mà bạn không muốn cho khán giả lối thoát bằng một cú cắt hay một cú lia đi.',
    'Plate kỹ xảo: nhân đôi diễn viên, xoá vật thể, ghép time-lapse, mọi trường hợp cần hai lần quay trùng khung tuyệt đối.',
    'Không nên dùng khi bên trong khung không có gì chuyển động và blocking nghèo: máy tĩnh lúc đó chỉ là một sân khấu quay lại.',
  ],
  howTo: [
    'Chọn vị trí và độ cao máy trước khi nghĩ tới ống kính. Ngang mắt người đứng là 1,5–1,6 m; hạ xuống 0,6–0,9 m nếu nhân vật ngồi sàn hoặc bạn muốn kiểu khung thấp của Ozu.',
    'Dùng ống 35–50mm (cảm biến Super 35) cho khung trung tính ít méo. Cân máy bằng bọt thuỷ, soi kỹ đường chân trời và các đường dọc kiến trúc vì khung tĩnh phóng đại mọi độ lệch.',
    'Khoá cả trục pan lẫn tilt, siết chặt khoá chân, treo bao cát 5–7 kg vào trụ giữa. Trên sàn gỗ, kê chân máy lên ván riêng và không cho ai bước cạnh máy khi đang quay.',
    'Dàn blocking theo chiều sâu: bố trí tiền cảnh, trung cảnh, hậu cảnh và các lối ra vào ở hai mép khung, cửa, hành lang. Khép khẩu về T5.6–T8 nếu muốn mọi lớp cùng nét.',
    'Tính nhịp bằng diễn viên thay cho máy: cho hành động bắt đầu và kết thúc trọn trong khung, giữ thêm 3–5 giây sau khi nhân vật rời đi để bàn dựng có chỗ thở.',
    'Mở rộng không gian bằng âm thanh ngoài khung: tiếng bước chân, tiếng cửa, tiếng người nói vọng vào cho khán giả biết thế giới còn tiếp diễn ngoài bốn mép khung.',
    'Với lock-off kỹ xảo: khoá nét, khoá phơi sáng và cân bằng trắng bằng tay, bấm máy bằng điều khiển từ xa, không chạm vào máy giữa các lần quay.',
    'Ít tiền: đặt máy lên bao gạo hoặc bao cát trên mặt đất, mặt bàn; điện thoại gắn chân máy, khoá AE/AF là đủ cho một khung tĩnh sạch.',
  ],
  pitfalls: [
    'Khung chết: không có chuyển động nội tại, không có thay đổi ánh sáng hay âm thanh, cảnh thành ảnh chụp kéo dài. Luôn tự hỏi cái gì thay đổi trong khung từ giây đầu tới giây cuối.',
    'Rung nhỏ lộ rõ hơn bất kỳ kiểu quay nào: sàn gỗ nhún, gió đập vào ống kính dài, ngón tay bấm nút. Dùng bao cát, chắn gió, điều khiển từ xa.',
    'Đường chân trời lệch một độ: khán giả có hàng chục giây để soi khung nên lỗi cân máy không trốn được.',
    'Sửa khung theo phản xạ: người bấm máy lia nhẹ khi diễn viên lệch vị trí, phá mất cảm giác ô cửa cố định. Khoá cứng đầu máy, và nếu cần thì sửa blocking chứ không sửa khung.',
    'Nhầm tĩnh với lười: đặt máy một chỗ vì không kịp nghĩ góc khác. Máy tĩnh hay đòi hỏi dàn cảnh công phu hơn chứ không ít hơn.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Chân máy, hi-hat hoặc bao cát; đầu máy khoá cả pan và tilt' },
    { label: 'Ống kính', value: '35–50mm cho khung trung tính; T5.6–T8 khi dàn cảnh theo chiều sâu' },
    { label: 'Độ cao máy', value: '1,5–1,6 m ngang mắt người đứng; 0,6–0,9 m cho nhân vật ngồi sàn' },
    { label: 'Thời lượng', value: 'Từ vài giây tới hàng chục phút cho một cú máy' },
    { label: 'Ê-kíp máy', value: '1 người vận hành là đủ' },
  ],
  variants: [
    {
      name: 'Lock-off',
      text: 'Máy khoá cứng tuyệt đối để nhiều lần quay trùng khung nhau. Dùng cho cảnh một diễn viên đóng hai vai, xoá dây cáp, ghép time-lapse với hành động thật.',
    },
    {
      name: 'Tableau',
      text: 'Toàn cảnh chính diện, cả một cảnh diễn ra trọn trong một khung như bức tranh sống. Roy Andersson dựng mỗi cảnh phim thành một tableau quay trong trường quay.',
    },
    {
      name: 'Tatami shot',
      text: 'Máy tĩnh đặt rất thấp, ngang tầm mắt người ngồi trên chiếu, gắn liền với Ozu. Khung thấp làm trần nhà và các khung cửa trượt thành những lớp khung lồng nhau.',
    },
    {
      name: 'Máy giám sát',
      text: 'Khung tĩnh đóng vai camera an ninh hoặc máy quay gia đình đặt trên chân. Sự thờ ơ của máy làm khán giả phải tự rà soát từng góc khung để tìm mối nguy.',
    },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujiro Ozu',
      craft: 'Quay phim: Yuharu Atsuta',
      scene:
        'Hai ông bà Hirayama ngồi cạnh nhau trên bờ kè ở Atami, nhìn ra biển và quyết định về quê sớm. Máy đặt thấp, đứng yên phía sau rồi phía trước họ; khi bà đứng dậy và loạng choạng, khung hình vẫn không động đậy.',
      why: 'Máy không nhấn vào dấu hiệu bệnh tật, nên khoảnh khắc trôi qua nhẹ như ngoài đời và chỉ nặng lên về sau. Sự điềm tĩnh của khung hình chính là thái độ của bộ phim trước tuổi già và mất mát.',
    },
    {
      film: 'Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles',
      year: 1975,
      director: 'Chantal Akerman',
      craft: 'Quay phim: Babette Mangolte',
      scene:
        'Jeanne gọt khoai tây, nhào thịt, rửa bát trong căn bếp nhỏ. Máy đặt chính diện ở tầm ngang hông, quay trọn từng việc theo thời gian thật; khi cô ra khỏi phòng và tắt đèn, khung hình ở lại với căn bếp tối.',
      why: 'Khung tĩnh cho lao động trong nhà độ dài và sự trang trọng mà điện ảnh thường dành cho cảnh hành động. Vì mọi thứ lặp lại y hệt, khán giả nhận ra ngay khi trật tự của Jeanne bắt đầu lệch đi một nhịp.',
    },
    {
      film: 'Caché',
      year: 2005,
      director: 'Michael Haneke',
      craft: 'Quay phim: Christian Berger',
      scene:
        'Phim mở bằng một toàn cảnh tĩnh nhìn vào ngôi nhà trên phố Paris, kéo dài vài phút cùng phần tên phim. Rồi có tiếng người bàn luận và hình ảnh bị tua nhanh: khán giả đang xem một cuốn băng do kẻ lạ quay lén.',
      why: 'Haneke biến tính trung lập của khung tĩnh thành mối đe doạ. Từ đó về sau, mỗi lần máy đứng yên, khán giả không còn biết mình đang xem bộ phim hay đang xem qua mắt kẻ theo dõi.',
    },
    {
      film: 'Hunger',
      year: 2008,
      director: 'Steve McQueen',
      craft: 'Quay phim: Sean Bobbitt',
      scene:
        'Bobby Sands và cha Moran ngồi đối diện qua một chiếc bàn trong phòng thăm tù, tranh luận về cuộc tuyệt thực. Máy quay hai người ở góc nghiêng, đứng yên khoảng mười bảy phút không một cú cắt.',
      why: 'Sau nửa đầu phim gần như không lời, khung tĩnh buộc khán giả nghe trọn cuộc đấu lý như đang ngồi trong phòng. Không có cắt dựng để nghiêng về bên nào, hai lập luận được cân ngang nhau.',
    },
    {
      film: 'Paranormal Activity',
      year: 2007,
      director: 'Oren Peli',
      scene:
        'Máy quay gia đình đặt trên chân ở góc phòng ngủ, quay Katie và Micah ngủ suốt đêm với đồng hồ thời gian chạy ở góc khung. Cánh cửa bên trái tự dịch đi vài phân rồi trở lại.',
      why: 'Khung không đổi qua nhiều đêm dạy khán giả thuộc lòng căn phòng, nên một thay đổi rất nhỏ cũng gây sợ. Máy tĩnh ở đây vừa rẻ vừa là lý do cốt truyện hợp lý cho toàn bộ hình ảnh.',
    },
  ],
  history:
    `Điện ảnh ra đời với máy tĩnh. Chiếc Cinématographe của anh em Lumière năm 1895 đặt trên chân, quay bằng tay, mỗi phim là một khung cố định dài chưa đầy một phút, như Workers Leaving the Lumière Factory. Georges Méliès giữ máy ở vị trí khán giả ngồi giữa rạp hát, nhìn chính diện vào sân khấu, và dựng A Trip to the Moon (1902) từ các tableau như vậy.\n\nKhi máy bắt đầu di chuyển trong hai thập niên sau, khung tĩnh từ mặc định trở thành lựa chọn. Cuối thập niên 1920, phim có tiếng buộc những chiếc máy quay ồn ào vào buồng cách âm, khung hình tạm đứng yên trở lại cho tới khi vỏ cách âm gọn hơn ra đời.\n\nSau chiến tranh, [[yasujiro-ozu|Yasujiro Ozu]] gần như bỏ hẳn chuyển động máy trong các phim cuối đời và biến sự bất động thành phong cách. Andy Warhol đẩy tới cực điểm với Empire (1964), hơn tám giờ nhìn toà Empire State. Chantal Akerman dùng khung tĩnh để quay lao động trong nhà năm 1975, mở đường cho [[slow-cinema|điện ảnh chậm]] của Tsai Ming-liang hay Roy Andersson. Sang thời kỹ thuật số, máy tĩnh có thêm hai đời sống: plate lock-off cho kỹ xảo và hình ảnh camera giám sát của dòng found footage.`,
  milestones: [
    { year: '1895', text: 'Anh em Lumière chiếu những phim đầu tiên, mỗi phim là một khung tĩnh duy nhất quay từ chân máy.' },
    { year: '1902', text: 'A Trip to the Moon của Méliès kể chuyện bằng chuỗi tableau chính diện, máy đứng ở vị trí khán giả rạp hát.' },
    { year: 'cuối 1920s', text: 'Phim có tiếng nhốt máy quay vào buồng cách âm, chuyển động máy tạm thời gần như biến mất.' },
    { year: '1953', text: 'Tokyo Story: Ozu dựng gần cả bộ phim từ các khung tĩnh đặt thấp, chỉ có một hai chuyển động máy.' },
    { year: '1964', text: 'Andy Warhol quay Empire, một khung tĩnh nhìn toà Empire State kéo dài hơn tám giờ chiếu.' },
    { year: '1975', text: 'Jeanne Dielman của Chantal Akerman dùng khung tĩnh chính diện để quay việc nhà theo thời gian thật.' },
    { year: '2007', text: 'Paranormal Activity biến chiếc máy quay gia đình đứng yên trong phòng ngủ thành cỗ máy gây sợ kinh phí thấp.' },
  ],
  artistry:
    'Máy tĩnh là kỹ thuật ít tốn kém nhất và cũng lộ tay nghề nhất, vì nó không còn gì để che: bố cục, ánh sáng, blocking và diễn xuất phải tự đứng được. Giá trị của nó nằm ở sự tin cậy dành cho khán giả, để họ tự chọn nhìn vào đâu trong khung, điều mà David Bordwell gọi là nghệ thuật dàn cảnh. Ozu, Akerman, Haneke và Roy Andersson đều cho thấy khung càng yên thì chi tiết nhỏ càng vang.\n\nGiới hạn của nó là dễ thành công thức. Nhiều phim nghệ thuật sau này mượn khung tĩnh dài như một dấu hiệu nghiêm túc mà không có nội dung đủ dày để lấp thời lượng, và khán giả nhận ra sự trống ấy rất nhanh. Máy tĩnh hay nhất khi nó là một quyết định có lý do: đứng yên vì nhân vật không thể đi đâu, vì người kể không muốn can thiệp, hoặc vì điều sắp xảy ra cần một khung hình đủ bình thản để gây sốc.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['calm', 'objectivity', 'realism', 'isolation', 'melancholy'],
  related: [
    { id: 'pan', note: 'Bước đầu tiên rời khỏi máy tĩnh: chân máy vẫn đứng yên nhưng đầu máy xoay ngang để đổi khung.' },
    { id: 'handheld', note: 'Đối cực về cảm giác: khung luôn rung nhẹ theo cơ thể người cầm, chủ quan và bất ổn.' },
    { id: 'long-take', note: 'Hay đi cặp: khung tĩnh giữ lâu không cắt là nền tảng của điện ảnh chậm.' },
    { id: 'depth-staging', note: 'Máy không động nên chiều sâu và đường đi của diễn viên phải làm việc thay cho chuyển động máy.' },
    { id: 'master-shot', note: 'Master thường là một khung tĩnh rộng bao trọn cảnh, quay trước khi vào các cỡ cảnh gần hơn.' },
    { id: 'planimetric-composition', note: 'Kiểu bố cục phẳng, chính diện hay gặp trong khung tĩnh của Wes Anderson và Roy Andersson.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Ozu and the Poetics of Cinema', author: 'David Bordwell', year: 1988, kind: 'book', note: 'Phân tích chi tiết vị trí máy thấp và khung tĩnh của Ozu.' },
    { title: 'Shot (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shot_(filmmaking)' },
  ],
} satisfies Technique;
