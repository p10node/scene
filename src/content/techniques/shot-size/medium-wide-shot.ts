import type { Technique } from '../../types';

export default {
  id: 'medium-wide-shot',
  category: 'shot-size',
  name: 'Medium Wide Shot',
  nameVi: 'Trung cảnh rộng',
  abbr: 'MWS',
  aliases: ['Medium long shot (MLS)', 'Three-quarter shot', 'Knee shot', 'Trung viễn cảnh'],
  tagline: 'Khung hình cắt quanh đầu gối: đủ gần để thấy mặt, đủ rộng để thấy tay, dáng đứng và người bên cạnh.',
  definition:
    'Medium wide shot đóng khung nhân vật từ khoảng đầu gối trở lên, tức ba phần tư cơ thể. Mép dưới không nằm đúng khớp gối mà đặt ngay trên gối hoặc ở giữa bắp chân, vì cắt đúng khớp khiến chân trông như bị cụt. Trong khung còn đủ chỗ cho hai ba người đứng cạnh nhau cùng một phần căn phòng phía sau, và gương mặt đã đủ lớn để theo dõi lời thoại.\n\nNó nằm giữa [[full-shot]], vốn giữ trọn đôi chân, và [[medium-shot]], vốn cắt ở thắt lưng. Người anh em gần nhất là [[cowboy-shot]], cắt cao hơn một chút, ở giữa đùi. Nhiều tài liệu gộp hai cỡ này dưới tên Pháp "plan américain". Trên trường quay, khác biệt nằm ở ý định: cowboy shot được canh theo bao súng hay bàn tay, còn medium wide shot được canh để có thêm không gian và người.',
  purpose: [
    'Cân bằng người và nơi chốn: khán giả thấy cảm xúc trên mặt mà vẫn biết nhân vật đang đứng ở đâu, cạnh ai.',
    'Giữ ngôn ngữ cơ thể: tay, hông, trọng tâm cơ thể còn trong khung nên một cái khoanh tay hay bước lùi đều có nghĩa.',
    'Chứa nhóm người: ba bốn nhân vật vừa một khung mà không ai bị nhỏ quá, hợp với thoại đan xen.',
    'Cho diễn viên chỗ đi lại: họ bước vài bước, ngồi xuống, đứng lên mà máy không phải đuổi theo hay cắt.',
  ],
  whenToUse: [
    'Cảnh thoại vừa nói vừa làm: nấu ăn, dọn đồ, đi lại trong phòng.',
    'Cảnh nhóm ba đến năm người, nơi phản ứng của người nghe quan trọng ngang lời người nói.',
    'Hai người vừa đi vừa nói chuyện, máy lùi trước mặt họ.',
    'Giai đoạn đầu của một cuộc cãi vã, khi còn muốn giữ khoảng cách trước khi tiến vào cận.',
    'Không nên dùng khi một chi tiết nhỏ trên mặt hay bàn tay mới là điều cảnh phim muốn nói.',
  ],
  howTo: [
    'Đặt mép dưới khung ngay trên đầu gối hoặc giữa bắp chân. Tránh ba chỗ: đúng khớp gối, đúng mắt cá, đúng khớp háng.',
    'Với cảm biến Super 35: ống 35mm cách nhân vật chừng 3,5–4 m, ống 50mm cách chừng 5–5,5 m. Ống 35mm giữ được nhiều hậu cảnh hơn, hợp cảnh nhóm.',
    'Đặt máy ngang ngực (khoảng 1,2–1,3 m), trục ống kính nằm ngang để tỉ lệ cơ thể tự nhiên và các đường thẳng đứng không đổ.',
    'Dàn nhân vật theo chiều sâu thay vì xếp hàng ngang: người gần máy ở một bên khung, người xa hơn lệch sang bên kia, tạo đường chéo cho mắt đi.',
    'Khép khẩu T4–T5.6 nếu có nhiều người ở các khoảng cách khác nhau, để không ai rơi khỏi vùng nét.',
    'Cho diễn viên mốc di chuyển trên sàn và tập cùng người cầm máy: khi họ tiến về phía máy, khung tự chuyển thành trung cảnh mà không cần cắt.',
    'Ít tiền: một ống 35mm trên chân máy hoặc gimbal là đủ. Đây là cỡ cảnh dễ quay nhất khi chỉ có một máy và ít thời gian.',
  ],
  pitfalls: [
    'Cắt đúng khớp gối. Dịch khung lên vài phân hoặc xuống giữa bắp chân.',
    'Khung lưng chừng không rõ ý: không đủ rộng để thấy không gian, không đủ gần để thấy mặt. Quyết định trước cỡ này phục vụ điều gì: nhóm người, cử động hay bối cảnh.',
    'Xếp nhân vật thành hàng ngang phẳng như ảnh kỷ yếu. Tách họ ra các lớp xa gần.',
    'Thừa quá nhiều khoảng trên đầu vì mải canh mép dưới. Giữ khoảng trên đầu nhỏ, mắt nhân vật ở quanh một phần ba trên của khung.',
  ],
  specs: [
    { label: 'Điểm cắt', value: 'Ngay trên đầu gối hoặc giữa bắp chân, không cắt đúng khớp' },
    { label: 'Ống kính', value: '35–50mm (Super 35)' },
    { label: 'Khoảng cách', value: '3,5–5,5 m' },
    { label: 'Độ cao máy', value: 'Ngang ngực, 1,2–1,3 m' },
    { label: 'Số người vừa khung', value: '1–5 người' },
  ],
  examples: [
    {
      film: 'His Girl Friday',
      year: 1940,
      director: 'Howard Hawks',
      craft: 'Quay phim: Joseph Walker',
      scene:
        'Trong phòng báo chí của toà án, Hildy, Walter và đám phóng viên nói chồng lên nhau, vừa gọi điện vừa đi lại. Máy giữ cả nhóm trong những khung cắt quanh gối.',
      why: 'Khung đủ rộng để nhiều người cùng diễn và cùng nói, nên nhịp thoại nhanh nổi tiếng của phim đến từ diễn viên chứ không phải từ cú cắt.',
    },
    {
      film: 'Bicycle Thieves',
      year: 1948,
      director: 'Vittorio De Sica',
      craft: 'Quay phim: Carlo Montuori',
      scene:
        'Antonio và cậu con trai Bruno đi bộ qua các con phố Roma tìm chiếc xe đạp bị mất. Máy giữ cả hai cha con cùng đường phố và người qua lại trong khung.',
      why: 'Khung hình không tách nhân vật khỏi thành phố. Nỗi tuyệt vọng của hai cha con luôn nằm giữa đám đông dửng dưng, đúng tinh thần tân hiện thực.',
    },
    {
      film: 'Rio Bravo',
      year: 1959,
      director: 'Howard Hawks',
      craft: 'Quay phim: Russell Harlan',
      scene:
        'Trong nhà giam, Chance, Dude, Stumpy và Colorado ngồi quây quần, đàn hát trong lúc chờ kẻ thù tấn công.',
      why: 'Hawks đặt máy ngang tầm mắt và giữ cả nhóm trong một khung. Tình bạn của họ hiện ra qua cách họ chia sẻ không gian, không cần cú cận nào nhấn mạnh.',
    },
    {
      film: 'Stranger Than Paradise',
      year: 1984,
      director: 'Jim Jarmusch',
      craft: 'Quay phim: Tom DiCillo',
      scene:
        'Willie, Eddie và Eva ngồi trong căn hộ chật ở New York, xem tivi, gần như không nói gì. Mỗi cảnh là một cú máy duy nhất, ngăn với cảnh sau bằng màn hình đen.',
      why: 'Khoảng cách vừa phải của khung hình giữ cả ba người và sự trống trải của căn phòng. Cái buồn chán thành chất hài khô khốc của phim.',
    },
    {
      film: 'Marriage Story',
      year: 2019,
      director: 'Noah Baumbach',
      craft: 'Quay phim: Robbie Ryan',
      scene:
        'Charlie và Nicole bắt đầu cãi nhau trong căn hộ thuê trống trải ở Los Angeles. Lúc đầu máy đứng xa, hai người đi lại giữa các bức tường trắng.',
      why: 'Cảnh mở ở cỡ rộng để thấy khoảng cách giữa hai người, rồi tiến dần vào cận khi lời nói nặng lên. Cỡ cảnh trở thành biểu đồ của cuộc cãi vã.',
    },
  ],
  history:
    'Cỡ cảnh này ra đời từ một quyết định có vẻ nhỏ: kéo máy lại gần diễn viên vài bước. Theo các nghiên cứu của Barry Salt, khoảng 1909–1910 hãng Vitagraph ở Mỹ cho diễn viên diễn sát một vạch cách máy chừng 9 foot (khoảng 2,7 m), khiến khung hình cắt họ ở quãng đầu gối đến hông. Gương mặt lớn lên, diễn xuất bớt phải khoa tay múa chân. Người Pháp, vốn quen khung rộng hơn, gọi kiểu này là "plan américain".\n\nTrong thời [[classical-hollywood|Hollywood cổ điển]], khung ba phần tư thành cỡ làm việc chính cho cảnh thoại nhiều người, đặc biệt sau khi phim có tiếng. Howard Hawks là người gắn bó với nó nhất: máy ngang tầm mắt, nhóm nhân vật chia nhau một khung, ít cận cảnh. Các đạo diễn [[italian-neorealism|tân hiện thực Ý]] dùng nó ngoài phố để giữ nhân vật trong đời sống quanh họ.\n\nTừ thập niên 1960, truyền hình và sau đó là thói quen xem trên màn hình nhỏ đẩy phim ảnh về phía các cỡ cận hơn, điều David Bordwell gọi là "intensified continuity". Medium wide shot lùi về vai trò cú mở cảnh, nhưng vẫn là lựa chọn của các đạo diễn tin vào dàn dựng và diễn xuất tập thể như Jim Jarmusch, Kore-eda Hirokazu hay Noah Baumbach.',
  milestones: [
    { year: 'khoảng 1909–1910', text: 'Vitagraph đưa máy lại gần, diễn viên bị cắt quanh gối. Khung ba phần tư ra đời ở Mỹ.' },
    { year: '1910s', text: 'Giới làm phim Pháp gọi kiểu khung này là "plan américain" để phân biệt với khung rộng kiểu châu Âu.' },
    { year: '1930s–1940s', text: 'Khung ba phần tư là cỡ chuẩn cho cảnh thoại nhóm của Hollywood, tiêu biểu là phim của Howard Hawks.' },
    { year: '1948', text: 'Bicycle Thieves dùng khung trung rộng ngoài phố thật để giữ nhân vật giữa đám đông Roma.' },
    { year: '1960s trở đi', text: 'Truyền hình và lối dựng nhanh đẩy phim về phía cận cảnh, medium wide shot chủ yếu còn làm cú mở cảnh.' },
  ],
  artistry:
    'Medium wide shot hiếm khi được nhắc tên trong các bài phê bình vì nó không phô trương. Giá trị của nó là sự công bằng: không nhân vật nào bị tách riêng, không cảm xúc nào bị phóng đại, người xem tự chọn nhìn ai. Các nhà phê bình Pháp ở Cahiers du cinéma ca ngợi Hawks chính vì lối quay ngang tầm mắt, khung vừa phải này, coi đó là biểu hiện của sự tôn trọng nhân vật và khán giả.\n\nĐiểm yếu của nó là dễ nhạt. Khi đạo diễn không dàn dựng gì trong khung, medium wide shot chỉ là một cú lưng chừng mà người dựng sẽ bỏ qua để vào cận. Nó cũng thiệt thòi trên điện thoại, nơi gương mặt ở cỡ này quá nhỏ. Nhưng với các phim sống nhờ quan hệ giữa nhiều người trong cùng một căn phòng, hiếm cỡ cảnh nào thay được nó.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 4, cost: 1 },
  moods: ['realism', 'objectivity', 'comedy', 'calm'],
  related: [
    { id: 'cowboy-shot', note: 'Cắt cao hơn, ở giữa đùi, canh theo bao súng hay bàn tay. Hai cỡ thường bị gộp chung dưới tên plan américain.' },
    { id: 'full-shot', note: 'Rộng hơn một nấc: giữ trọn đôi chân, hợp vũ đạo và hành động.' },
    { id: 'medium-shot', note: 'Hẹp hơn một nấc: cắt ở thắt lưng, gương mặt rõ hơn nhưng mất dáng đứng.' },
    { id: 'group-shot', note: 'Trung cảnh rộng là cỡ tự nhiên nhất để chứa ba đến năm người.' },
    { id: 'two-shot', note: 'Hai người vừa đi vừa nói thường được quay ở cỡ này với máy lùi phía trước.' },
    { id: 'eye-level', note: 'Cặp đôi của phong cách Hawks: khung ba phần tư, máy ngang tầm mắt.' },
    { id: 'depth-staging', note: 'Dàn nhân vật theo chiều sâu giữ cho khung trung rộng khỏi phẳng.' },
  ],
  references: [
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Nguồn về "nine-foot line" của Vitagraph và khung kiểu Mỹ.' },
    { title: 'The Way Hollywood Tells It', author: 'David Bordwell', year: 2006, kind: 'book', note: 'Phân tích "intensified continuity" và việc các cỡ cảnh ngày càng cận hơn.' },
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'American shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/American_shot' },
  ],
} satisfies Technique;
