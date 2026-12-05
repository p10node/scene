import type { Technique } from '../../types';

export default {
  id: 'bokeh',
  category: 'lens',
  name: 'Bokeh',
  nameVi: 'Bokeh',
  aliases: ['Boke', 'Vùng nhoè', 'Đĩa sáng nhoè', 'Out-of-focus highlights', 'Xoá phông'],
  tagline: 'Đèn đường, đèn xe, giọt mưa sau lưng nhân vật tan thành những đĩa sáng tròn lơ lửng: vẻ đẹp của phần hình ảnh không nét.',
  definition:
    'Bokeh là từ chỉ chất lượng thẩm mỹ của vùng nhoè ngoài mặt phẳng nét, tức cách một ống kính vẽ những thứ nó không lấy nét. Dễ thấy nhất là ở các điểm sáng: mỗi điểm ngoài vùng nét hiện thành một đĩa mang hình dạng của lỗ khẩu. Đĩa tròn hay đa giác, viền mềm hay gắt là do thiết kế quang học và số lá khẩu quyết định. Ống anamorphic cho đĩa ô-van đứng; ở mép khung, đĩa thường bị cắt thành hình mắt mèo.\n\nBokeh không đồng nghĩa với [[shallow-focus|lấy nét nông]]. Nét nông nói về lượng: nhoè nhiều hay ít. Bokeh nói về chất: phần nhoè ấy trông ra sao. Hai ống cùng tiêu cự, cùng khẩu nhoè như nhau, nhưng một ống cho nền mịn như màu nước, ống kia cho nền gợn, có viền kép. Đĩa sáng to nhất khi dùng ống dài, khẩu lớn và điểm sáng nằm xa mặt phẳng nét.',
  purpose: [
    'Biến nền thành ánh sáng thuần tuý: thành phố về đêm hết là địa điểm cụ thể, chỉ còn là màu và nhịp, để gương mặt nhân vật là thứ duy nhất có hình.',
    'Tạo không khí lãng mạn và mộng mị: những đĩa sáng ấm lơ lửng gợi lễ hội, đêm hè, khoảnh khắc ngoài đời thường.',
    'Gợi cô đơn đô thị: thế giới rực rỡ ở ngay sau lưng nhưng nhân vật không chạm tới được, mọi thứ chỉ là quầng sáng không rõ mặt.',
    'Thêm chiều sâu và chất liệu cho khung: các lớp đĩa sáng ở tiền cảnh và hậu cảnh tạo cảm giác không gian dày mà không cần chi tiết.',
    'Mang chữ ký của ống kính: hình dạng và tính cách của bokeh là một phần lý do nhà quay phim chọn bộ ống này mà không phải bộ khác.',
  ],
  whenToUse: [
    'Cảnh đêm đô thị có nhiều nguồn sáng điểm: đèn đường, biển hiệu, đèn xe, cửa sổ nhà cao tầng.',
    'Cận cảnh cảm xúc cần nền đẹp nhưng không được tranh chú ý: đèn dây, nến, đèn trang trí đặt xa phía sau.',
    'Cảnh mưa hoặc quay qua kính ướt, nơi mỗi giọt nước bắt sáng thành một đĩa.',
    'Mở đầu cảnh bằng khung hoàn toàn nhoè rồi mới kéo nét vào nhân vật, như một cách vào cảnh nhẹ nhàng.',
    'Không nên dựa vào bokeh khi bối cảnh là thông tin cần thiết: nền đẹp mà vô danh khiến cảnh có thể xảy ra ở bất cứ đâu.',
  ],
  howTo: [
    'Chuẩn bị nguồn sáng điểm ở hậu cảnh: đèn dây, bóng đèn nhỏ, đèn xe, hoặc bề mặt ướt và kim loại phản chiếu đèn. Điểm sáng càng nhỏ và càng tương phản với nền tối thì đĩa càng rõ.',
    'Kéo dãn khoảng cách: diễn viên cách máy 1,5–3 m, nguồn sáng cách diễn viên ít nhất 5–10 m. Khoảng cách giữa mặt phẳng nét và điểm sáng quyết định đĩa to hay nhỏ.',
    'Dùng ống dài khẩu lớn: 85mm f/1.4 trên full-frame, lấy nét ở 2 m, biến một ngọn đèn xa thành đĩa rộng khoảng 7% bề ngang khung. Ống 35mm ở cùng khẩu cho đĩa nhỏ hơn nhiều.',
    'Mở hết khẩu để đĩa tròn. Khép lại một hai stop, các lá khẩu lộ ra và đĩa thành đa giác; chỉ làm thế khi muốn đúng hình đó. Ống điện ảnh nhiều lá khẩu cong giữ đĩa tròn lâu hơn.',
    'Quay thử để chọn ống theo tính cách bokeh: đặt một dây đèn cách 10 m, quay cùng khung bằng các ống đang cân nhắc và so viền đĩa, vân bên trong, hình dạng ở mép khung.',
    'Phơi sáng để giữ màu: đĩa sáng cháy trắng mất hết màu của nguồn sáng. Giảm phơi sáng khoảng nửa stop đến một stop so với mức đo trên mặt nếu cần, rồi nâng mặt bằng đèn riêng.',
    'Thêm bokeh tiền cảnh: treo đèn dây hoặc vật phản quang cách ống kính 20–50 cm ở rìa khung để có lớp đĩa sáng lớn, mềm phía trước nhân vật.',
    'Ít tiền: ống 50mm f/1.8 và một dây đèn LED trang trí là đủ; phun nước lên mặt đường hoặc tấm kính trước ống kính để nhân số điểm sáng lên.',
  ],
  pitfalls: [
    'Bokeh rối: cành cây, hàng rào, tán lá ngược sáng qua một số ống cho viền kép và nền gợn lăn tăn, hút mắt khỏi nhân vật. Đổi nền hoặc đổi ống.',
    'Đĩa đa giác ngoài ý muốn vì khép khẩu mà quên rằng ống chỉ có năm sáu lá khẩu thẳng.',
    'Bụi và vết bẩn trên thấu kính hiện rõ bên trong các đĩa sáng lớn; lau kính trước cảnh đêm.',
    'Nền thành nhân vật chính: đĩa sáng quá to, quá sáng, quá nhiều màu lấn át gương mặt. Giảm công suất hoặc bớt nguồn sáng.',
    'Dùng bokeh thay cho thiết kế bối cảnh ở mọi cảnh, khiến cả phim trôi trong một lớp đèn mờ không địa chỉ.',
  ],
  specs: [
    { label: 'Ống kính', value: '50–135mm full-frame, khẩu f/1.2–f/2' },
    { label: 'Khoảng cách tới nguồn sáng', value: 'Từ 5–10 m sau chủ thể trở lên' },
    { label: 'Hình dạng đĩa', value: 'Tròn (mở hết khẩu), đa giác (khép khẩu), ô-van (anamorphic)' },
    { label: 'Nguồn sáng', value: 'Điểm sáng nhỏ trên nền tối: đèn dây, đèn đường, phản chiếu nước' },
    { label: 'Ví dụ kích thước', value: '85mm f/1.4, nét ở 2 m: đèn xa thành đĩa khoảng 7% bề ngang khung' },
  ],
  variants: [
    {
      name: 'Bokeh tròn mịn',
      text: 'Đĩa tròn, viền mềm, sáng đều, nền tan như màu nước. Mục tiêu của phần lớn ống chân dung và ống điện ảnh hiện đại.',
    },
    {
      name: 'Bokeh ô-van anamorphic',
      text: 'Đĩa bị kéo dài theo chiều dọc do thấu kính trụ. Dấu hiệu quen thuộc của phim màn ảnh rộng, nay thường được chọn riêng vì chính hình dạng này.',
    },
    {
      name: 'Bokeh đa giác',
      text: 'Đĩa năm, sáu, tám cạnh theo số lá khẩu khi khép khẩu, thậm chí hình tam giác ở một số ống điện ảnh thập niên 1970. Gợi ngay chất phim thời đó.',
    },
    {
      name: 'Bokeh xoáy và bong bóng',
      text: 'Một số ống cổ cho nền xoáy quanh tâm khung hoặc đĩa có viền sáng như bong bóng xà phòng. Từng bị coi là lỗi, nay được săn tìm để tạo cá tính.',
    },
    {
      name: 'Bokeh vành khăn',
      text: 'Ống gương (catadioptric) có gương phụ chắn giữa nên mỗi đĩa sáng thành hình bánh vòng. Rất dễ nhận, khó dùng tinh tế.',
    },
    {
      name: 'Bokeh mô phỏng',
      text: 'Hoạt hình, trò chơi và chế độ chân dung của điện thoại vẽ bokeh bằng phần mềm. Phim hoạt hình hiện đại bắt chước cả khuyết tật như mắt mèo và viền màu để hình giống được quay thật.',
    },
  ],
  examples: [
    {
      film: 'Le Bonheur',
      year: 1965,
      director: 'Agnès Varda',
      craft: 'Quay phim: Jean Rabier và Claude Beausoleil',
      scene:
        'Phần tên phim: một bông hướng dương sắc nét ở tiền cảnh, phía sau nó là gia đình nhân vật đi dạo trên cánh đồng mùa hè, chỉ là những bóng màu nhoè đang tiến lại gần.',
      why: 'Varda mở phim bằng một hình ảnh mà hạnh phúc gia đình là phần không nét. Vùng nhoè rực màu vừa đẹp như tranh ấn tượng vừa báo trước rằng thứ hạnh phúc này không có đường viền chắc chắn.',
    },
    {
      film: 'Taxi Driver',
      year: 1976,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Michael Chapman',
      scene:
        'Phần mở đầu: qua kính chắn gió đẫm mưa của chiếc taxi, đèn phố New York loang thành những mảng đỏ, xanh, vàng trôi chậm, xen với cận cảnh đôi mắt Travis Bickle.',
      why: 'Thành phố không hiện ra như một nơi chốn mà như một cơn sốt màu. Khán giả thấy New York qua tâm trí của Travis trước khi biết anh ta là ai: đẹp, bẩn và không thể chạm vào.',
    },
    {
      film: 'Eyes Wide Shut',
      year: 1999,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Larry Smith',
      scene:
        'Tại bữa tiệc Giáng sinh nhà Ziegler, Alice khiêu vũ với một người đàn ông lạ. Sau lưng họ, những bức màn đèn dây tan thành một bức tường đốm sáng vàng.',
      why: 'Kubrick quay khẩu lớn với ánh sáng có sẵn trong cảnh, nên đèn trang trí thành một lớp bokeh phủ khắp phim. Vẻ lung linh ấy khiến cả câu chuyện lơ lửng giữa thực và mộng.',
    },
    {
      film: 'Your Name',
      year: 2016,
      director: 'Makoto Shinkai',
      scene:
        'Trong nhiều cận cảnh ở Tokyo và thị trấn Itomori, hậu cảnh được vẽ thành lớp nhoè với các đĩa sáng tròn và vệt loé, như thể cảnh được quay bằng một ống kính thật khẩu lớn.',
      why: 'Hoạt hình không có ống kính nên không có bokeh tự nhiên; Shinkai chủ động vẽ nó vào. Điều đó cho thấy bokeh đã thành một ký hiệu cảm xúc mà khán giả đọc được ngay, tách khỏi nguồn gốc quang học.',
    },
    {
      film: 'The Batman',
      year: 2022,
      director: 'Matt Reeves',
      craft: 'Quay phim: Greig Fraser',
      scene:
        'Gotham trong mưa đêm: đèn xe, đèn đường và nước trên kính hoá thành những đĩa sáng ô-van đỏ, cam viền quanh Batman và Selina Kyle, phần lớn khung hình mềm và nhoè.',
      why: 'Fraser dùng ống anamorphic được chỉnh riêng để vùng nét rất hẹp và bokeh đậm đặc. Thành phố thành một khối ánh sáng bẩn bao quanh nhân vật, hợp với một Batman nhìn mọi thứ qua nỗi ám ảnh.',
    },
  ],
  history:
    'Vùng nhoè có từ khi có ống kính, nhưng trong phần lớn lịch sử điện ảnh không ai gọi tên nó. Các nhà quay phim cổ điển biết ống nào làm mềm nền đẹp, nhưng đó là kinh nghiệm truyền miệng. Đốm sáng nhoè lớn hiếm khi xuất hiện vì phim kém nhạy, cảnh đêm phải chiếu sáng mạnh.\n\nĐiều kiện thay đổi từ thập niên 1960–1970. Ống tele, ống fix siêu sáng và phim nhạy hơn cho phép quay phố đêm bằng ánh sáng có sẵn, và đèn thành phố ngoài vùng nét trở thành hình ảnh quen thuộc của điện ảnh [[new-hollywood|New Hollywood]], tiêu biểu là phần mở đầu Taxi Driver của [[martin-scorsese|Scorsese]]. Lá khẩu của từng thế hệ ống để lại dấu trên phim: đĩa lục giác, bát giác, có khi tam giác, và đĩa ô-van của ống anamorphic.\n\nBản thân từ "bokeh" đến từ tiếng Nhật boke, nghĩa là nhoè, mờ; giới nhiếp ảnh Nhật dùng nó để bàn về "vị" của vùng nhoè ở từng ống kính. Năm 1997, tạp chí Photo Techniques của Mỹ dưới thời tổng biên tập Mike Johnston đăng loạt bài giới thiệu khái niệm này và thêm chữ "h" để người nói tiếng Anh đọc cho đúng. Từ đó các hãng bắt đầu thiết kế và quảng cáo ống kính theo chất lượng bokeh. Máy ảnh quay phim full-frame từ năm 2008 đưa nền nhoè tới người làm phim kinh phí thấp, điện thoại từ năm 2016 giả lập nó bằng phần mềm, và trào lưu dùng ống kính cổ biến những kiểu bokeh từng bị coi là lỗi thành thứ được săn lùng.',
  milestones: [
    { year: '1930s', text: 'Cận cảnh ngôi sao Hollywood quay bằng ống dài khẩu lớn với nền mềm, dù chưa có tên gọi cho chất lượng vùng nhoè.' },
    { year: '1970s', text: 'Ống fix siêu sáng và phim nhạy hơn đưa đèn thành phố ngoài vùng nét vào hình ảnh phim Mỹ, như trong Taxi Driver (1976).' },
    { year: '1997', text: 'Tạp chí Photo Techniques, do Mike Johnston làm tổng biên tập, phổ biến từ "bokeh" trong tiếng Anh.' },
    { year: '2008', text: 'Máy ảnh full-frame quay được video khiến nền nhoè với đĩa sáng lớn thành hình ảnh phổ thông của phim kinh phí thấp.' },
    { year: '2016', text: 'Điện thoại có chế độ chân dung tạo bokeh bằng phần mềm từ dữ liệu chiều sâu.' },
    { year: '2020s', text: 'Ống kính cổ và ống anamorphic chỉnh riêng được ưa chuộng vì bokeh có cá tính, như trong The Batman (2022).' },
  ],
  artistry:
    'Bokeh là trường hợp hiếm khi phần hình ảnh không mang thông tin lại mang nhiều cảm xúc nhất. Một đĩa sáng không cho biết nó là đèn gì, ở đâu, của ai; nó chỉ nói rằng ngoài kia có ánh sáng và nhân vật không ở trong đó. Vì thế nó hợp một cách kỳ lạ với cả hai cực: sự lãng mạn của hai người quên hết xung quanh và nỗi cô đơn của một người bị thành phố bỏ quên. Điện ảnh về đêm đô thị, từ Scorsese tới [[wong-kar-wai|Vương Gia Vệ]], dựa rất nhiều vào hai nghĩa này.\n\nCó tên gọi rồi, bokeh cũng kéo theo sự sùng bái. Nó bị bàn như một tiêu chí chấm điểm ống kính tách khỏi mục đích kể chuyện, và "nền nhoè có đốm sáng" thành cách rẻ nhất để một khung hình trông đắt tiền. Hoạt hình và điện thoại bắt chước nó cho thấy bokeh đã thành ký hiệu của "tính điện ảnh". Bokeh đáng giá khi nền nhoè ấy là thứ nhân vật đang bị tách khỏi, không phải khi nó lấp chỗ cho một bối cảnh chưa được nghĩ tới.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 2 },
  moods: ['romance', 'dreamlike', 'isolation', 'melancholy', 'nostalgia'],
  related: [
    { id: 'shallow-focus', note: 'Nét nông tạo ra vùng nhoè; bokeh là cách đánh giá và thiết kế vẻ ngoài của vùng nhoè đó.' },
    { id: 'anamorphic-lens', note: 'Nguồn gốc của đĩa sáng hình ô-van đứng.' },
    { id: 'telephoto-lens', note: 'Tiêu cự dài với khẩu lớn cho đĩa sáng to nhất ở cùng khoảng cách.' },
    { id: 'practical-lighting', note: 'Đèn có sẵn trong cảnh, đặt xa sau nhân vật, là nguyên liệu chính của bokeh.' },
    { id: 'soft-focus', note: 'Filter khuếch tán làm mềm cả khung và làm đổi viền của các đĩa sáng.' },
    { id: 'lens-flare', note: 'Đốm ghost của flare cũng mang hình lá khẩu nhưng sinh ra từ phản xạ trong ống kính, không phải từ điểm sáng ngoài vùng nét.' },
    { id: 'rack-focus', note: 'Chuyển nét từ một khung toàn bokeh vào chủ thể là cách mở cảnh quen thuộc.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye: The Language of the Lens', author: 'Gustavo Mercado', year: 2019, kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Bokeh', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Bokeh' },
  ],
} satisfies Technique;
