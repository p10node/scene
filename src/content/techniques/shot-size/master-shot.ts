import type { Technique } from '../../types';

export default {
  id: 'master-shot',
  category: 'shot-size',
  name: 'Master Shot',
  nameVi: 'Cảnh chủ (master)',
  aliases: ['Master', 'Master scene shot', 'Cảnh tổng', 'Cover shot'],
  tagline: 'Một vị trí máy đủ rộng để ghi trọn cảnh diễn từ câu thoại đầu tới câu cuối, làm khung xương cho mọi cú cận sau đó.',
  definition:
    'Master shot là cú máy ghi lại toàn bộ một cảnh, từ đầu đến cuối, từ một vị trí đủ rộng để thấy mọi nhân vật và mọi chuyển động chính. Trong lối quay phổ biến nhất, gọi là master scene method, đoàn quay master trước, rồi quay lại cùng cảnh diễn ở các cỡ gần hơn như trung cảnh, [[over-the-shoulder|qua vai]], [[close-up|cận cảnh]], gọi chung là coverage. Khi dựng, người dựng phim cắt từ master vào các cú gần và quay về master khi cần định hướng lại.\n\nMaster khác [[establishing-shot]] ở chỗ nó chứa hành động: diễn viên diễn trọn cảnh trong khung. Nó thường là [[wide-shot|toàn cảnh]] hoặc trung toàn, đứng yên hoặc di chuyển theo diễn viên. Khi đạo diễn chỉ dùng master mà không cắt sang cảnh phụ, master trở thành một [[long-take|cú máy dài]] trọn cảnh, cách người Pháp gọi là plan-séquence.',
  purpose: [
    'Bảo hiểm cho dựng phim: master đảm bảo luôn có một phiên bản trọn vẹn của cảnh, dù cảnh phụ thiếu hay hỏng.',
    'Định hướng không gian: khán giả hiểu ai đứng đâu, ai đi về phía nào, nên các cú cắt vào gần không gây lạc.',
    'Giữ diễn xuất liền mạch: diễn viên diễn trọn cảnh, nhịp và cảm xúc đi liền không bị chia nhỏ.',
    'Tạo khoảng cách quan sát: khi phim ở lại lâu trong master, khán giả nhìn toàn bộ quan hệ giữa các nhân vật như người chứng kiến và tự chọn nơi để nhìn.',
  ],
  whenToUse: [
    'Gần như mọi cảnh nhiều nhân vật trong phim quay theo lối truyền thống, như điểm khởi đầu của coverage.',
    'Cảnh có nhiều chuyển động và lối ra vào, cần một bản đồ không gian rõ ràng.',
    'Cảnh hài thể chất hoặc nhảy múa, khi trọn cơ thể và thời gian thực chính là trò cười hay màn trình diễn.',
    'Phim theo phong cách quan sát, khi đạo diễn muốn khán giả tự đọc cảnh mà không bị cú cắt dẫn dắt.',
    'Không nên chỉ dựa vào master cho cảnh mà bước ngoặt nằm ở thay đổi nhỏ trên gương mặt, trừ khi đó là lựa chọn phong cách có chủ đích.',
  ],
  howTo: [
    'Tập toàn bộ cảnh với diễn viên trước (blocking), đánh dấu vị trí đứng và đường đi trên sàn.',
    'Chọn vị trí master cho thấy mọi lối ra vào và mọi nhân vật, đặt máy ở một phía của trục hành động mà các cảnh phụ sẽ tuân theo.',
    'Ống 24–35mm (Super 35) ở khoảng cách 4–8 m tuỳ số người và độ rộng phòng; khẩu T4–T5.6 để giữ nét cho cả nhóm ở các độ sâu khác nhau.',
    'Chiếu sáng cho master trước vì đây là cỡ khó nhất: đèn phải nằm ngoài khung, nguồn sáng phải có lý do. Các cảnh phụ sau đó chỉ tinh chỉnh.',
    'Quay master trọn cảnh vài lần cho tới khi có một bản dùng được từ đầu đến cuối, rồi mới chuyển sang các cỡ gần hơn theo thứ tự từ rộng đến hẹp.',
    'Ghi chép khớp nối kỹ: tay cầm cốc lúc nào, câu thoại nào thì đứng dậy, để cảnh phụ khớp với master khi dựng.',
    'Ít tiền, ít thời gian: dàn cảnh để master tự đứng được (diễn viên tiến lại gần máy ở các nhịp quan trọng), giảm số cảnh phụ phải quay.',
  ],
  pitfalls: [
    'Master quá xa hoặc quá phẳng nên không ai dùng khi dựng. Tìm góc có chiều sâu và tiền cảnh để master đứng được một mình.',
    'Diễn viên đổi cách diễn giữa master và cảnh phụ, rất khó cắt khớp. Giữ nhịp và hành động ổn định giữa các lần quay.',
    'Quay master theo phản xạ rồi bỏ hết khi dựng, lãng phí thời gian ánh sáng và sức diễn viên. Xác định trước master sẽ dùng cho đoạn nào.',
    'Quá trông vào coverage, dàn dựng thiếu ý đồ để sửa ở bàn dựng. Phim trở nên rời rạc, thiếu phong cách.',
  ],
  specs: [
    { label: 'Cỡ cảnh', value: 'Toàn cảnh hoặc trung toàn' },
    { label: 'Ống kính', value: '24–35mm (Super 35)' },
    { label: 'Khoảng cách', value: '4–8 m tuỳ số nhân vật' },
    { label: 'Khẩu độ', value: 'T4–T5.6 để giữ nét cả nhóm' },
    { label: 'Thời lượng', value: 'Trọn cảnh, thường từ một đến vài phút' },
  ],
  variants: [
    {
      name: 'Master tĩnh',
      text: 'Máy đứng yên ở một vị trí bao quát. Kiểu của nhiều phim cổ điển và của các phim theo phong cách quan sát.',
    },
    {
      name: 'Master di động',
      text: 'Máy đi theo diễn viên bằng dolly hoặc Steadicam, thay đổi cỡ cảnh ngay trong một lần quay để tự tạo cấu trúc rộng và gần.',
    },
    {
      name: 'Mini-master',
      text: 'Master cho một phần của cảnh dài, khi cảnh trải qua nhiều khu vực khác nhau của bối cảnh.',
    },
    {
      name: 'Master không coverage',
      text: 'Đạo diễn chỉ quay master và dùng nguyên vẹn, không cắt sang cảnh phụ. Người Pháp gọi là plan-séquence.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Mẹ của Kane ký giấy giao cậu bé cho ông chủ ngân hàng Thatcher giám hộ. Máy lùi từ ô cửa sổ, nơi cậu bé đang chơi tuyết bên ngoài, vào trong phòng và giữ cả người mẹ, Thatcher, người cha trong một khung sâu suốt cuộc thương lượng.',
      why: 'Nhờ lấy nét sâu, cậu bé ngoài cửa sổ luôn hiện diện trong khung đúng lúc số phận của cậu được định đoạt. Một master liền mạch thay cho cả chuỗi cắt dựng, để khán giả tự nối các tầng ý nghĩa.',
    },
    {
      film: 'Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles',
      year: 1975,
      director: 'Chantal Akerman',
      craft: 'Quay phim: Babette Mangolte',
      scene:
        'Jeanne gọt khoai, rửa bát, nấu bữa tối trong căn bếp. Mỗi cảnh là một cú máy cố định, chính diện, kéo dài bằng thời gian thực của công việc.',
      why: 'Không có cận cảnh nào dẫn dắt, khán giả buộc phải nhìn trọn những việc nội trợ mà điện ảnh vẫn cắt bỏ. Khi trật tự trong các master ấy bắt đầu lệch đi, sự thay đổi nhỏ nhất cũng trở thành báo động.',
    },
    {
      film: 'Stranger Than Paradise',
      year: 1984,
      director: 'Jim Jarmusch',
      craft: 'Quay phim: Tom DiCillo',
      scene:
        'Willie, bạn anh là Eddie và cô em họ Eva từ Hungary sang ngồi trong căn hộ ở New York, xem truyền hình, ăn tối, cãi vặt. Mỗi cảnh là một cú máy duy nhất, ngăn cách nhau bằng một khoảng đen.',
      why: 'Bỏ hoàn toàn coverage, Jarmusch để khoảng lặng và sự lúng túng giữa các nhân vật tự nói. Master tĩnh biến những cảnh gần như không có gì xảy ra thành một kiểu hài khô khốc.',
    },
    {
      film: 'Songs from the Second Floor',
      year: 2000,
      director: 'Roy Andersson',
      scene:
        'Một chuỗi cảnh rời rạc trong một thành phố Bắc Âu xám xịt: văn phòng, hành lang, bữa tiệc, ga tàu. Mỗi cảnh là một khung tĩnh rộng, dàn dựng tỉ mỉ trong trường quay.',
      why: 'Mỗi master được dựng như một bức tranh: hậu cảnh và nhân vật phụ đều có ý đồ. Không có cú cắt, khán giả phải tự quét khung hình để tìm ra trò đùa hoặc nỗi buồn.',
    },
    {
      film: 'Hunger',
      year: 2008,
      director: 'Steve McQueen',
      craft: 'Quay phim: Sean Bobbitt',
      scene:
        'Bobby Sands và cha Dominic ngồi đối diện nhau trong phòng thăm nuôi của nhà tù, tranh luận về cuộc tuyệt thực sắp tới. Phần lớn cuộc nói chuyện là một cú máy tĩnh nhìn ngang hai người, dài khoảng mười bảy phút.',
      why: 'Master không cắt trao toàn quyền cho diễn viên và lời thoại. Khán giả bị giữ ở khoảng cách quan sát, không có cận cảnh nào giải thoát, nên quyết định của Sands mang sức nặng của một cuộc tranh luận thật.',
    },
  ],
  history:
    'Phương pháp master scene hình thành trong hệ thống xưởng phim Mỹ, khi việc chia cảnh thành nhiều cỡ trở thành chuẩn. Thời đầu của phim có tiếng, cuối thập niên 1920, nhiều xưởng quay đồng thời bằng vài máy đặt trong các buồng cách âm để ghi trọn một cảnh thoại một lần, vì băng tiếng chưa thể cắt nối dễ dàng. Khi máy quay được bọc cách âm và kỹ thuật thu tiếng linh hoạt hơn, các đoàn quay trở lại với một máy và quay lặp: master trước, rồi trung cảnh, rồi cận.\n\nLối quay này trao quyền lớn cho phòng dựng và nhà sản xuất, vì có nhiều chất liệu để chọn. Một số đạo diễn phản ứng bằng cách quay ít coverage: John Ford thường được kể là cắt dựng ngay trong máy quay, chỉ quay những gì ông định dùng để xưởng phim khó dựng lại theo ý họ. [[orson-welles|Orson Welles]] và [[gregg-toland|Gregg Toland]] trong Citizen Kane (1941), cùng William Wyler, dùng những master sâu và dài thay cho cú cắt; André Bazin ca ngợi lối làm này vì nó để khán giả tự chọn nơi nhìn.\n\nTừ thập niên 1970, các nhà làm phim như Chantal Akerman, Hou Hsiao-hsien, sau đó là Roy Andersson, biến master tĩnh không coverage thành nền tảng phong cách, gắn với dòng [[slow-cinema|điện ảnh chậm]]. Ngược lại, phim thương mại thời kỹ thuật số thường quay hai, ba máy cùng lúc, master và cảnh phụ chạy song song, và nhiều phim gần như không bao giờ quay về master trong bản dựng cuối.',
  milestones: [
    { year: '1910s', text: 'Lối dựng phân tích hình thành; cảnh rộng bao quát trở thành nền để cắt vào các cỡ gần.' },
    { year: 'khoảng 1929', text: 'Phim có tiếng thời đầu quay một cảnh bằng nhiều máy trong buồng cách âm, ghi trọn cảnh trong một lần.' },
    { year: '1930s', text: 'Máy quay được bọc cách âm; quy trình master trước, cảnh phụ sau trở thành chuẩn của Hollywood.' },
    { year: '1941', text: 'Citizen Kane dùng những master lấy nét sâu và dài thay cho chuỗi cắt dựng.' },
    { year: '1975', text: 'Jeanne Dielman dựng gần như toàn bộ phim bằng master tĩnh chính diện.' },
    { year: '2008', text: 'Hunger giữ một cảnh thoại khoảng mười bảy phút trong một master tĩnh.' },
  ],
  artistry:
    'Với André Bazin, việc không cắt là một lựa chọn về cách nhìn thế giới: khi phim ở lại trong master, khán giả được tự do quét khung hình và tự rút ra ý nghĩa, thay vì bị cú cắt chỉ định phải nhìn gì. Những master tốt nhất, từ Citizen Kane đến Hunger, có bố cục và dàn dựng đủ giàu để một khung hình chứa nhiều tầng hành động và quan hệ.\n\nTrong thực hành công nghiệp, master thường chỉ là bảo hiểm, quay để có, rồi bị cắt vụn khi dựng. Cách làm đó an toàn nhưng dễ cho ra những bộ phim không có quan điểm hình ảnh, vì mọi quyết định bị đẩy về bàn dựng. Ngược lại, master không cắt kéo dài cũng có thể thành phô diễn hoặc gây mệt mỏi nếu dàn dựng nghèo. Giá trị của master nằm ở chỗ đạo diễn biết khung hình ấy chứa điều gì mà một chuỗi cú cắt không thể có.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 2 },
  moods: ['objectivity', 'realism', 'calm'],
  related: [
    { id: 'establishing-shot', note: 'Dễ nhầm: cảnh thiết lập giới thiệu nơi chốn trong vài giây, master ghi trọn diễn xuất của cảnh.' },
    { id: 'wide-shot', note: 'Cỡ cảnh phổ biến nhất của master.' },
    { id: 'long-take', note: 'Master không cắt sang cảnh phụ trở thành một cú máy dài trọn cảnh.' },
    { id: 'deep-focus', note: 'Lấy nét sâu cho phép master chứa hành động ở nhiều tầng, giảm nhu cầu cắt vào gần.' },
    { id: 'shot-reverse-shot', note: 'Phần coverage quen thuộc nhất được quay sau master trong cảnh thoại.' },
    { id: '180-degree-rule', note: 'Vị trí master xác định trục hành động mà mọi cảnh phụ phải tuân theo.' },
  ],
  references: [
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Các bài về Welles, Wyler và giá trị của cú máy không cắt.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'Quy trình dàn dựng master và coverage.' },
    { title: 'Master shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Master_shot' },
  ],
} satisfies Technique;
