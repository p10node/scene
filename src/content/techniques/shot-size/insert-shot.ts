import type { Technique } from '../../types';

export default {
  id: 'insert-shot',
  category: 'shot-size',
  name: 'Insert Shot',
  nameVi: 'Cảnh chèn',
  aliases: ['Insert', 'Cut-in', 'Cận chèn', 'Cảnh chèn chi tiết'],
  tagline: 'Lá thư trong tay, kim đồng hồ sắp chạm mười hai giờ, chiếc chìa khoá trong lòng bàn tay: chi tiết khán giả cần thấy để hiểu cảnh.',
  definition:
    'Insert shot là cú máy cận vào một chi tiết thuộc về cảnh đang diễn ra, thường là đồ vật hoặc một phần cơ thể, chen vào giữa các cỡ rộng hơn để đưa một thông tin cụ thể: dòng chữ trên lá thư, màn hình điện thoại, khẩu súng dưới gầm bàn, bàn tay đang run. Nó thường ở cỡ [[close-up|cận cảnh]] hoặc [[extreme-close-up|đặc tả]], nhưng được định nghĩa bằng chức năng chứ không bằng cỡ.\n\nInsert khác [[cutaway]] ở chỗ chi tiết nằm ngay trong không gian và thời gian của cảnh: lá thư mà nhân vật đang đọc, không phải một hình ảnh ở nơi khác. Nó khác cận cảnh gương mặt ở chỗ thứ được nhấn là thông tin chứ không phải cảm xúc. Trong sản xuất, insert thường được quay riêng sau cảnh chính, nhiều khi bằng tay của người đóng thế hoặc bởi đội quay phụ.',
  purpose: [
    'Đưa thông tin chính xác: khán giả đọc được dòng chữ, thấy con số, nhận ra đồ vật mà cỡ rộng không thể cho thấy rõ.',
    'Gieo chi tiết sẽ trả lại sau: khẩu súng, chiếc chìa khoá, vết xước được nhấn từ sớm để khán giả nhớ khi nó quay lại.',
    'Tạo nhịp và căng thẳng: chèn liên tục những chi tiết như kim đồng hồ hay ngón tay trên cò súng kéo dài sự chờ đợi.',
    'Cho thấy điều nhân vật để ý: insert nối sau ánh mắt nhân vật trở thành điểm nhìn của họ, khán giả biết họ đang chú ý tới gì.',
    'Nối và nén: insert giúp nối hai đoạn diễn, che lỗi khớp nối hoặc nén thời gian của một hành động dài.',
  ],
  whenToUse: [
    'Khi khán giả phải đọc hoặc nhận ra một vật để hiểu cốt truyện: tin nhắn, tấm ảnh, bằng chứng.',
    'Cảnh hồi hộp đếm ngược, khi thời gian hay một thiết bị là mối đe doạ.',
    'Cảnh thao tác tay khéo léo: móc túi, lắp súng, nấu ăn, mở khoá.',
    'Khi cần nén một chuỗi hành động lặp lại thành vài giây.',
    'Không nên chèn những chi tiết khán giả đã thấy rõ hoặc không có vai trò gì: insert vô cớ làm cảnh vụn và ồn.',
  ],
  howTo: [
    'Lập danh sách insert ngay từ kịch bản phân cảnh: chi tiết nào cần cho thấy, ở cỡ nào, góc nào, nối sau ánh mắt ai.',
    'Chụp ảnh tham chiếu khi quay cảnh chính: vị trí đồ vật, tay trái hay tay phải, mức nước trong cốc, để insert quay sau vẫn khớp.',
    'Ống 50–100mm hoặc ống macro, khoảng cách 30 cm–1 m tuỳ kích thước vật; khẩu T4–T8 để giữ nét toàn bộ chi tiết.',
    'Giữ cùng hướng ánh sáng, nhiệt độ màu và hướng nhìn với cảnh chính. Insert quay ở bàn tạm cạnh trường quay rất dễ lệch ánh sáng.',
    'Với chữ trên giấy hoặc màn hình: giữ hình đủ lâu để đọc thành tiếng hai lần, thiết kế chữ to, ít, dễ đọc trên màn ảnh.',
    'Nếu bàn tay xuất hiện, dùng tay diễn viên chính hoặc tay đóng thế khớp màu da, nhẫn, móng tay, tay áo.',
    'Ít tiền: insert là thứ dễ quay bổ sung nhất, có thể làm sau bằng máy ảnh và ống macro trên bàn ở nhà, miễn là khớp ánh sáng và đạo cụ.',
  ],
  pitfalls: [
    'Lệch khớp nối: điếu thuốc ngắn hơn, tay cầm vật bằng tay kia. Có người phụ trách khớp nối đối chiếu ảnh tham chiếu.',
    'Chèn quá ngắn để đọc hoặc quá dài làm nhịp chùng. Đo thời gian bằng cách đọc to nội dung trong khung.',
    'Ánh sáng và màu khác hẳn cảnh chính, khán giả nhận ra cú chèn được quay ở nơi khác.',
    'Lạm dụng insert như dấu câu trang trí, biến cảnh phim thành quảng cáo sản phẩm.',
  ],
  specs: [
    { label: 'Cỡ cảnh', value: 'Cận cảnh hoặc đặc tả đồ vật, bàn tay' },
    { label: 'Ống kính', value: '50–100mm hoặc macro' },
    { label: 'Khoảng cách', value: '30 cm–1 m' },
    { label: 'Khẩu độ', value: 'T4–T8' },
    { label: 'Thời lượng', value: '1–3 giây, hoặc đủ để đọc chữ hai lần' },
  ],
  variants: [
    {
      name: 'Insert thông tin',
      text: 'Lá thư, màn hình, tờ báo, con số. Mục đích chính là để khán giả đọc và hiểu.',
    },
    {
      name: 'Insert hành động',
      text: 'Bàn tay mở khoá, ngón tay bóp cò, bàn chân đạp phanh. Cho thấy thao tác mà cỡ rộng không thể hiện rõ.',
    },
    {
      name: 'Insert điểm nhìn',
      text: 'Chi tiết được nối ngay sau ánh mắt nhân vật, trở thành cái họ đang nhìn.',
    },
    {
      name: 'Chuỗi insert nhịp nhanh',
      text: 'Nhiều insert ngắn nối nhau để nén một quá trình, như chuẩn bị đồ đạc hay một ngày làm việc.',
    },
  ],
  examples: [
    {
      film: 'Notorious',
      year: 1946,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Ted Tetzlaff',
      scene:
        'Trong bữa tiệc tại dinh thự của Sebastian, máy cẩu từ trên cao lướt qua tiền sảnh đông khách xuống tận bàn tay Alicia, dừng ở chiếc chìa khoá hầm rượu cô đang nắm chặt.',
      why: 'Thay vì cắt một insert riêng, Hitchcock dẫn khán giả từ toàn cảnh tới chi tiết trong một cú máy, nối căn phòng đông người với bí mật trong lòng bàn tay. Chiếc chìa khoá trở thành tâm điểm hồi hộp của cả đoạn sau.',
    },
    {
      film: 'High Noon',
      year: 1952,
      director: 'Fred Zinnemann',
      craft: 'Quay phim: Floyd Crosby',
      scene:
        'Cảnh sát trưởng Will Kane đi khắp thị trấn tìm người giúp trong khi tên tội phạm sắp đến bằng chuyến tàu trưa. Phim liên tục chèn hình ảnh những chiếc đồng hồ, kim phút nhích dần về mười hai giờ.',
      why: 'Thời gian câu chuyện gần khớp với thời lượng phim, và các insert đồng hồ biến điều đó thành áp lực nhìn thấy được. Mỗi lần trở lại, chiếc đồng hồ như một nhân vật đang tiến gần hơn.',
    },
    {
      film: 'Pickpocket',
      year: 1959,
      director: 'Robert Bresson',
      craft: 'Quay phim: Léonce-Henri Burel',
      scene:
        'Ở ga Gare de Lyon, Michel và đồng bọn móc túi hành khách theo dây chuyền. Máy dõi theo những bàn tay rút ví, chuyền ví cho nhau, trong chuỗi cận cảnh tay liên tiếp.',
      why: 'Bresson kể hành vi bằng bàn tay chứ không bằng gương mặt. Chuỗi insert biến việc móc túi thành một vũ điệu chính xác và cho thấy sự tập trung gần như nghi lễ của Michel với thao tác.',
    },
    {
      film: 'Hot Fuzz',
      year: 2007,
      director: 'Edgar Wright',
      craft: 'Quay phim: Jess Hall',
      scene:
        'Mỗi khi Nicholas Angel bắt tay vào việc, từ chuyến tàu về làng Sandford tới thủ tục giấy tờ ở đồn, phim kể bằng chuỗi insert dài vài khung hình: bút viết, con dấu, cửa đóng, kèm tiếng động khuếch đại.',
      why: 'Wright dùng nhịp dựng của phim hành động cho những việc nhàm chán nhất, tạo tiếng cười từ sự chênh lệch. Chuỗi insert cũng nén thời gian, đẩy câu chuyện đi nhanh mà không mất thông tin.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Quay phim: Hong Kyung-pyo',
      scene:
        'Gia đình Ki-taek lập mưu đuổi bà quản gia nhà Park bằng cách lợi dụng chứng dị ứng đào của bà. Đoạn montage chèn đặc tả quả đào, lớp lông tơ được cạo rơi xuống, bàn tay rắc nó lên người bà.',
      why: 'Những insert phóng to lớp lông đào nhỏ xíu biến một chi tiết vô hại thành vũ khí. Nhịp dựng như phim phi vụ khiến khán giả vừa thích thú với sự khéo léo vừa nhận ra sự tàn nhẫn của kế hoạch.',
    },
  ],
  history:
    'Insert gần như ra đời cùng ý tưởng chia cảnh. Trong Grandma\'s Reading Glass (1900), George Albert Smith chèn những hình ảnh phóng to qua kính lúp vào giữa cảnh rộng, một trong những ví dụ sớm về cách dẫn mắt khán giả tới một chi tiết. Thập niên 1910, cùng với dựng phân tích, cận cảnh đồ vật như lá thư, bức điện, chiếc đồng hồ trở thành công cụ kể chuyện quen thuộc, đặc biệt quý thời phim câm vì nó cho khán giả đọc thông tin mà không cần thẻ chữ.\n\nTrong hệ thống xưởng phim Hollywood, insert là một khâu sản xuất riêng: thường quay sau cùng, có khi bởi đội hai hay một tổ chuyên quay insert, với tay của người đóng thế. [[alfred-hitchcock|Hitchcock]] đặt insert và chuyển động máy tới chi tiết vào trung tâm lối kể hồi hộp, từ chiếc chìa khoá trong Notorious (1946) tới chiếc bật lửa trong Strangers on a Train (1951).\n\nRobert Bresson đi theo hướng ngược với điện ảnh ngôi sao: trong Pickpocket (1959) và nhiều phim khác, ông để bàn tay và đồ vật gánh phần lớn cảnh, như một cách tránh lối diễn biểu cảm. Từ thập niên 1990 và 2000, nhịp dựng nhanh của video ca nhạc và quảng cáo sinh ra những chuỗi insert vài khung hình, được [[edgar-wright|Edgar Wright]] hay Darren Aronofsky khai thác thành phong cách. Thời điện thoại thông minh, insert màn hình phổ biến tới mức nhiều phim chuyển sang hiển thị tin nhắn ngay trên khung hình thay vì cắt vào.',
  milestones: [
    { year: '1900', text: 'Grandma\'s Reading Glass chèn hình ảnh đồ vật phóng to vào giữa các cảnh rộng.' },
    { year: '1910s', text: 'Dựng phân tích phổ biến; cận cảnh lá thư, đồng hồ thành cách đưa thông tin thời phim câm.' },
    { year: '1946', text: 'Notorious đưa máy cẩu từ toàn cảnh tiền sảnh xuống chiếc chìa khoá trong tay Alicia.' },
    { year: '1952', text: 'High Noon dùng các insert đồng hồ để đếm ngược tới mười hai giờ trưa.' },
    { year: '1959', text: 'Pickpocket của Bresson kể việc móc túi chủ yếu bằng những bàn tay.' },
    { year: '2000s', text: 'Chuỗi insert vài khung hình trở thành chữ ký của những đạo diễn như Edgar Wright.' },
  ],
  artistry:
    'Insert thường bị coi là cú máy thuần chức năng, thứ đội hai quay vào cuối ngày. Nhưng trong tay các đạo diễn giỏi, nó là nơi điện ảnh kể bằng đồ vật. Hitchcock biến một chiếc chìa khoá thành tâm điểm hồi hộp; Bresson biến bàn tay thành nhân vật chính, gạt bỏ diễn xuất gương mặt; Bong Joon-ho biến lớp lông đào thành vũ khí trong một cuộc chiến giai cấp.\n\nĐiểm yếu của insert là nó dễ nói quá rõ. Một chi tiết bị chèn vào kèm âm nhạc nhấn mạnh có thể biến điềm báo thành lời báo trước, khiến khán giả đoán ra điều sắp xảy ra. Insert vô cớ, mượn từ ngôn ngữ quảng cáo, làm cảnh vụn và ồn. Insert hay nhất thường gắn chặt với ánh mắt hoặc hành động của nhân vật, xuất hiện đúng lúc khán giả cần biết và rời đi trước khi họ kịp chán.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['tension', 'mystery', 'revelation'],
  related: [
    { id: 'cutaway', note: 'Dễ nhầm: cutaway cắt sang thứ nằm ngoài hành động chính, insert nhấn một chi tiết ngay trong cảnh.' },
    { id: 'extreme-close-up', note: 'Nhiều insert ở cỡ đặc tả; đặc tả nhấn hình ảnh, insert nhấn thông tin.' },
    { id: 'close-up', note: 'Insert đồ vật thường ở cỡ cận cảnh.' },
    { id: 'point-of-view', note: 'Insert nối sau ánh mắt nhân vật trở thành cú máy điểm nhìn.' },
    { id: 'eyeline-match', note: 'Cú cắt từ ánh mắt sang insert là ứng dụng quen thuộc của khớp hướng nhìn.' },
    { id: 'macro-shot', note: 'Insert cho vật rất nhỏ cần ống macro.' },
    { id: 'montage', note: 'Chuỗi insert nhanh là chất liệu của montage nén thời gian.' },
  ],
  references: [
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock kể về cú cẩu xuống chiếc chìa khoá trong Notorious.' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Insert (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Insert_(filmmaking)' },
  ],
} satisfies Technique;
