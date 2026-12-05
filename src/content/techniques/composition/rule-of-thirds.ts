import type { Technique } from '../../types';

export default {
  id: 'rule-of-thirds',
  category: 'composition',
  name: 'Rule of Thirds',
  nameVi: 'Quy tắc một phần ba',
  aliases: ['Quy tắc 1/3', 'Bố cục một phần ba', 'Thirds grid', 'Règle des tiers'],
  tagline: 'Chia khung thành chín ô bằng hai đường ngang, hai đường dọc, rồi đặt mắt nhân vật và đường chân trời lên các đường ấy.',
  definition:
    'Quy tắc một phần ba chia khung hình bằng hai đường ngang và hai đường dọc cách đều, tạo chín ô bằng nhau và bốn giao điểm. Chủ thể được đặt dọc theo một đường hoặc tại một giao điểm thay vì chính giữa: mắt nhân vật nằm trên đường ngang phía trên, thân người nằm trên một đường dọc, đường chân trời nằm ở một phần ba trên hoặc một phần ba dưới.\n\nKết quả là một khung lệch tâm có chủ ý: một phần ba dành cho chủ thể, hai phần ba dành cho không gian mà chủ thể đang nhìn vào, đang đi tới hoặc đang bị nó đè lên. Đây là điểm khác với [[center-framing]], nơi chủ thể khoá ở trục giữa, và với [[golden-ratio]], vốn dùng lưới gần giống nhưng dồn các đường vào giữa hơn một chút.',
  purpose: [
    'Tạo cân bằng bất đối xứng: chủ thể ở một bên được đối trọng bằng khoảng trống, ánh sáng hoặc một vật nhỏ hơn ở bên kia, khung hình ổn định mà không cứng.',
    'Dẫn hướng nhìn: khoảng trống trước mặt nhân vật cho khán giả biết họ đang nhìn về đâu và giữ chỗ cho người đối thoại ở cú đảo máy.',
    'Xếp thứ bậc giữa người và cảnh: đường chân trời thấp nhường khung cho bầu trời, đường chân trời cao dồn sức nặng xuống mặt đất, con người nhỏ hoặc lớn theo đó.',
    'Giữ nhịp dựng dễ chịu: khi các cỡ cảnh khác nhau cùng đặt mắt nhân vật ở một phần ba trên, mắt khán giả không phải nhảy lên xuống sau mỗi cú cắt.',
    'Làm nền cho ngoại lệ: một bộ phim giữ lưới một phần ba đều đặn sẽ khiến cú đặt giữa khung hoặc dồn sát mép trở nên có nghĩa.',
  ],
  whenToUse: [
    'Cảnh thoại quay [[shot-reverse-shot]]: mỗi người chiếm một đường dọc, nhìn vào hai phần ba khung còn lại.',
    'Toàn cảnh thiên nhiên cần quyết định bầu trời hay mặt đất là nhân vật chính của khung.',
    'Phỏng vấn, phim tài liệu, video nội dung: đặt người nói lệch một bên, mắt ở một phần ba trên, chừa chỗ cho chữ và đồ hoạ.',
    'Nhân vật di chuyển ngang khung: giữ họ ở đường dọc phía sau, để hai phần ba khung phía trước cho hướng đi.',
    'Không nên bám lưới khi cảnh cần sự trang trọng, đối đầu trực diện hoặc bất an: lúc đó đặt giữa khung hay dồn mép nói đúng hơn.',
  ],
  howTo: [
    'Bật lưới 3x3 trên monitor hoặc kính ngắm. Với khung 2.39:1, kiểm tra lưới theo đúng tỉ lệ phát hành chứ không theo toàn cảm biến.',
    'Chọn trước hướng nhìn hoặc hướng đi của nhân vật, đặt họ lên đường dọc ở phía ngược lại để khoảng trống nằm trước mặt họ.',
    'Đặt mắt lên đường ngang phía trên ở mọi cỡ cảnh. Từ trung cảnh sang cận cảnh, chỉnh độ cao máy và tilt để đường mắt không đổi, chấp nhận cắt bớt đỉnh đầu ở cỡ cận.',
    'Với toàn cảnh, hạ hoặc nâng máy 0,5–1 m và tilt nhẹ để đẩy đường chân trời về một phần ba dưới khi trời đáng xem, một phần ba trên khi mặt đất hoặc mặt nước quan trọng hơn.',
    'Đặt một đối trọng ở phía trống: một nguồn sáng thực tế, một khung cửa, một nhân vật phụ mờ ở hậu cảnh. Khung chỉ lệch mà không có đối trọng sẽ trông như cắt hụt.',
    'Khi nhân vật di chuyển, tập trước với operator để cú lia giữ họ trên cùng một đường dọc, không trôi về giữa khung rồi lại bị kéo ra.',
    'Phương án ít tiền: điện thoại và máy mirrorless nào cũng có lưới, dán thêm hai dải băng dính mảnh lên màn hình ngoài nếu monitor không có frame guide.',
  ],
  pitfalls: [
    'Coi lưới là luật: đặt mọi thứ lên giao điểm một cách máy móc cho ra chuỗi khung hình đúng mà vô hồn. Hãy hỏi khoảng trống đang nói gì trước khi hỏi chủ thể nằm ở đâu.',
    'Đặt nhân vật ở một phần ba nhưng cho họ nhìn ra phía mép gần: khoảng trống nằm sau gáy, khán giả cảm thấy bất an dù cảnh không cần. Nếu muốn hiệu ứng đó, xem [[headroom-lead-room]].',
    'Đường chân trời cắt đôi khung: bầu trời và mặt đất tranh nhau, không phần nào thắng. Dời về một trong hai đường ngang hoặc chủ động chọn đối xứng.',
    'Lệch tâm không nhất quán giữa hai nửa cảnh thoại: người này sát mép, người kia gần giữa, làm cú cắt giật và sai cảm giác khoảng cách giữa họ.',
  ],
  specs: [
    { label: 'Lưới', value: '2 đường ngang + 2 đường dọc, 9 ô, 4 giao điểm' },
    { label: 'Đường mắt', value: 'Trên đường ngang phía trên, giữ nguyên qua các cỡ cảnh' },
    { label: 'Đường chân trời', value: '1/3 trên hoặc 1/3 dưới, tránh chính giữa' },
    { label: 'Tỉ lệ chủ thể / khoảng trống', value: 'Khoảng 1 : 2 theo chiều ngang' },
    { label: 'Công cụ', value: 'Frame guide 3x3 trên monitor, kính ngắm hoặc điện thoại' },
  ],
  examples: [
    {
      film: 'The Searchers',
      year: 1956,
      director: 'John Ford',
      craft: 'Quay phim: Winton C. Hoch',
      scene:
        'Những toàn cảnh Monument Valley: đoàn kỵ sĩ chỉ là một vệt nhỏ, đường chân trời bị đẩy xuống thấp để các khối đá sa thạch và bầu trời chiếm phần lớn khung VistaVision.',
      why: 'Ford gần như không bao giờ để đường chân trời cắt đôi khung. Vị trí của nó quyết định con người đang làm chủ vùng đất hay bị vùng đất nuốt mất.',
    },
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Quay phim: Freddie Young',
      scene:
        'Các cảnh băng sa mạc quay bằng phim 65mm: người cưỡi lạc đà nằm lệch về một bên khung, đường chân trời phẳng chạy ngang ở phần dưới, phía trên là trời trống.',
      why: 'Khung rất rộng cần một nguyên tắc phân chia rõ ràng. Tỉ lệ một phần đất, hai phần trời làm sa mạc vừa đẹp vừa đáng sợ, đúng với cách Lawrence nhìn nó.',
    },
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      director: 'Sergio Leone',
      craft: 'Quay phim: Tonino Delli Colli',
      scene:
        'Trong khung Techniscope 2.35:1, Leone thường đặt một gương mặt cận ở một bên khung, phần còn lại mở ra cảnh vật hoặc một bóng người nhỏ ở xa.',
      why: 'Gương mặt và phong cảnh cùng tồn tại trong một khung nhờ chia theo chiều ngang. Khán giả đọc được cả tâm lý lẫn địa hình mà không cần cắt.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      craft: 'Quay phim: Néstor Almendros, Haskell Wexler',
      scene:
        'Ngôi nhà của người chủ trang trại đứng đơn độc trên đường chân trời thấp, cánh đồng lúa mì chiếm dải dưới, bầu trời chạng vạng chiếm hai phần ba khung.',
      why: 'Bầu trời rộng biến câu chuyện tay ba thành thứ gì đó nhỏ bé và tạm bợ. Bố cục làm việc của lời bình: con người chỉ ghé qua vùng đất này.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        'Bà Trần và ông Chu thường bị đẩy sang một bên khung, phần còn lại là tường, rèm, khung cửa hoặc hành lang hẹp của khu nhà trọ.',
      why: 'Phần khung không có người trở thành sức ép của hàng xóm và lề thói. Hai nhân vật lệch tâm vì đời sống của họ không còn chỗ ở chính giữa.',
    },
    {
      film: 'Nomadland',
      year: 2020,
      director: 'Chloé Zhao',
      craft: 'Quay phim: Joshua James Richards',
      scene:
        'Fern đi bộ qua các bãi đỗ xe lưu động và vùng đất hoang lúc chạng vạng, dáng người nhỏ lệch một bên, đường chân trời thấp dưới bầu trời hồng tím.',
      why: 'Cách chia khung kế thừa trực tiếp từ phim viễn Tây, nhưng người đứng trong phong cảnh giờ là một phụ nữ mất nhà. Khoảng trời rộng vừa là tự do vừa là trống trải.',
    },
  ],
  history:
    'Tên gọi "rule of thirds" xuất hiện lần đầu trong cuốn Remarks on Rural Scenery (1797) của hoạ sĩ, thợ khắc người Anh John Thomas Smith. Bàn về tranh phong cảnh, ông đề nghị chia khối sáng tối, đất trời theo tỉ lệ hai phần và một phần thay vì chia đôi, và gọi đó là quy tắc một phần ba. Ý tưởng này lan sang sách dạy vẽ, rồi sang sách dạy nhiếp ảnh ở thế kỷ 19 và 20, nơi nó dần được đơn giản hoá thành tấm lưới chín ô.\n\nĐiện ảnh thừa hưởng thói quen này từ hội hoạ và nhiếp ảnh hơn là từ một tuyên ngôn nào. Thời phim câm, khung hình thường đặt diễn viên ở giữa như sân khấu. Khi [[classical-hollywood|Hollywood cổ điển]] hoàn thiện lối dựng liên tục trong thập niên 1910, cảnh thoại đối đáp đòi mỗi nhân vật lệch về một bên và nhìn vào khoảng trống, và bố cục lệch tâm trở thành chuẩn nghề. Màn ảnh rộng từ năm 1953 làm nhu cầu chia khung theo chiều ngang càng rõ.\n\nJohn Ford là người tóm gọn bài học về đường chân trời. Steven Spielberg nhiều lần kể rằng khi còn là thiếu niên, ông được gặp Ford và bị bắt chỉ ra đường chân trời trong các bức tranh treo tường: chân trời ở đáy hoặc ở đỉnh khung thì thú vị, ở giữa thì chán. Spielberg dựng lại cuộc gặp này trong The Fabelmans (2022). Ngày nay lưới một phần ba được cài sẵn trong kính ngắm của hầu hết máy quay và điện thoại.',
  milestones: [
    { year: '1797', text: 'John Thomas Smith đặt tên "rule of thirds" trong Remarks on Rural Scenery khi bàn về tỉ lệ sáng tối và đất trời trong tranh phong cảnh.' },
    { year: '1910s', text: 'Lối dựng liên tục của Hollywood định hình cảnh thoại đối đáp, kéo theo thói quen đặt nhân vật lệch tâm và chừa khoảng trống hướng nhìn.' },
    { year: '1953', text: 'CinemaScope ra mắt với The Robe, khung 2.55:1 buộc các nhà quay phim nghĩ lại cách phân chia khung theo chiều ngang.' },
    { year: '1956', text: 'The Searchers của John Ford trở thành mẫu mực về cách đặt đường chân trời trong phong cảnh miền Tây.' },
    { year: '2000s', text: 'Máy ảnh số, máy quay và điện thoại cài sẵn lưới 3x3, biến quy tắc thành kiến thức phổ thông của người quay nghiệp dư.' },
    { year: '2022', text: 'The Fabelmans tái hiện bài học về đường chân trời mà John Ford dạy cho cậu thiếu niên Spielberg.' },
  ],
  artistry:
    'Quy tắc một phần ba đúng theo nghĩa thống kê hơn là nghĩa thẩm mỹ. Nó mô tả cách phần lớn khung hình dễ nhìn được dựng: chủ thể lệch tâm, có đối trọng, có chỗ cho ánh nhìn. Vì thế nó là điểm xuất phát tốt cho người mới và là mặc định an toàn của truyền hình, quảng cáo, phỏng vấn. Giá trị thật của nó nằm ở việc buộc người quay tự hỏi về hai phần ba khung còn lại, phần mà người mới thường bỏ quên.\n\nGiới hạn của nó cũng rõ. Không có bằng chứng nào cho thấy bốn giao điểm có sức hút đặc biệt với mắt người, và nhiều bậc thầy bố cục gần như không dùng nó: [[stanley-kubrick|Kubrick]] và [[wes-anderson|Wes Anderson]] đặt nhân vật giữa khung, [[yasujiro-ozu|Ozu]] quay chính diện, Pawlikowski dồn người xuống đáy khung trong Ida. Các nhà quay phim như [[roger-deakins|Roger Deakins]] vẫn nhắc rằng bố cục phục vụ câu chuyện chứ không phục vụ tấm lưới. Một khung hình chỉ đạt đúng một phần ba mà không có ý đồ về không gian thì gọn gàng, dễ quên.',
  ratings: { difficulty: 1, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['elegance', 'calm', 'realism', 'objectivity'],
  related: [
    { id: 'center-framing', note: 'Lựa chọn đối lập: khoá chủ thể vào trục giữa để tạo trang trọng, đối đầu hoặc dễ theo dõi khi dựng nhanh.' },
    { id: 'golden-ratio', note: 'Lưới họ hàng với các đường nằm ở 38,2% và 61,8% thay vì 33,3% và 66,7%, khác biệt rất nhỏ trên thực tế.' },
    { id: 'headroom-lead-room', note: 'Quy ước về khoảng trống trên đầu và trước mặt, thường đi kèm khi đặt nhân vật lên đường một phần ba.' },
    { id: 'negative-space', note: 'Hai phần ba khung còn lại chính là khoảng trống cần được thiết kế, không chỉ là chỗ thừa.' },
    { id: 'leading-lines', note: 'Đường dẫn kéo mắt từ mép khung về chủ thể đang đứng ở giao điểm.' },
    { id: 'shot-reverse-shot', note: 'Cảnh thoại đối đáp là nơi quy tắc này được dùng nhiều nhất: hai nhân vật chiếm hai đường dọc đối xứng qua cú cắt.' },
  ],
  references: [
    { title: 'Remarks on Rural Scenery', author: 'John Thomas Smith', year: 1797, kind: 'book', note: 'Nơi thuật ngữ "rule of thirds" xuất hiện lần đầu.' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Phân tích quy tắc một phần ba qua từng cỡ cảnh và khi nào nên phá nó.' },
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Rule of thirds', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Rule_of_thirds' },
  ],
} satisfies Technique;
