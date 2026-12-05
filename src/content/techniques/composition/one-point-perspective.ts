import type { Technique } from '../../types';

export default {
  id: 'one-point-perspective',
  category: 'composition',
  name: 'One-Point Perspective',
  nameVi: 'Phối cảnh một điểm tụ',
  aliases: ['Single-point perspective', 'Central perspective', 'Phối cảnh trung tâm', 'Phối cảnh một điểm', 'Kubrick perspective'],
  tagline: 'Mọi đường thẳng chạy theo chiều sâu cùng lao về một điểm giữa khung, kéo ánh mắt khán giả vào như một đường hầm.',
  definition:
    'Phối cảnh một điểm tụ xuất hiện khi máy quay nhìn thẳng dọc theo một không gian có các đường song song chạy ra xa: hành lang, đường ray, chiến hào, lối đi giữa hai hàng cây. Trên khung hình, các đường ấy hội tụ về một điểm duy nhất (vanishing point), thường nằm ở tâm khung hoặc trên trục giữa. Những mặt phẳng đối diện máy như tường cuối, cánh cửa thì vẫn vuông vức, không méo.\n\nBố cục này gần như luôn đi cùng [[center-framing]]: chủ thể đứng trên trục, ngay trước hoặc ngay tại điểm tụ. Nó khác phối cảnh hai điểm tụ, vốn sinh ra khi máy nhìn chéo vào góc phòng hoặc góc nhà, cho cảm giác tự nhiên và ít áp đặt hơn. Một điểm tụ cho cảm giác ngược lại: không gian có hướng, có đích, và khán giả bị hút về phía đó.',
  purpose: [
    'Tạo lực hút theo chiều sâu: các đường hội tụ hoạt động như mũi tên, mắt người xem đi thẳng tới điểm tụ trước khi kịp nhìn chỗ khác.',
    'Gợi định mệnh và sự không lối thoát: không gian chỉ có một hướng, nhân vật chỉ có thể tiến tới hoặc bị thứ gì đó tiến lại.',
    'Áp một trật tự lạnh lên thế giới: hình học quá hoàn hảo khiến bối cảnh trông như cỗ máy hoặc thiết chế, con người chỉ là một chi tiết trong đó.',
    'Khuếch đại chuyển động trên trục: khi máy tiến hoặc lùi, tường và sàn trôi về bốn mép khung, tốc độ được cảm nhận mạnh hơn nhiều so với đi ngang.',
    'Tạo hồi hộp tại điểm tụ: nơi xa nhất, nhỏ nhất của khung là nơi thứ khán giả sợ hoặc chờ đợi sẽ xuất hiện.',
  ],
  whenToUse: [
    'Nhân vật đi vào một nơi không quay lại được: chiến hào, hành lang bệnh viện, nhà tù, đường hầm.',
    'Bối cảnh thiết chế cần trông vô cảm và có hệ thống: doanh trại, văn phòng, khách sạn, tàu vũ trụ.',
    'Cú máy bám theo hoặc dẫn trước nhân vật trên một trục dài, cần cảm giác bị cuốn đi.',
    'Kết phim hoặc kết chương bằng một nhân vật đi xa dần hoặc tiến lại gần trên một con đường thẳng.',
    'Không nên dùng cho cảnh đời thường cần sự lỏng lẻo, ngẫu nhiên: hình học chặt sẽ làm mọi thứ trông bị dàn dựng.',
  ],
  howTo: [
    'Chọn bối cảnh có đường song song dài ít nhất 8–10 m theo chiều sâu. Hành lang càng hẹp và dài, độ hội tụ càng gắt.',
    'Tìm trục giữa bằng thước dây, đánh dấu trên sàn. Đặt máy đúng trục, cân thuỷ, không pan, không nghiêng.',
    'Chọn độ cao máy để đặt điểm tụ theo chiều dọc: máy ngang mắt thì điểm tụ ngang mắt; hạ máy xuống 40–60 cm thì sàn chiếm nhiều khung, trần lùi lên và không gian trông cao lớn hơn.',
    'Dùng ống góc rộng 14–25mm (khổ Super 35) để phóng đại độ hội tụ. Chọn ống ít méo, vì méo thùng làm cong các đường thẳng sát mép.',
    'Khép khẩu T5.6–T8 để nét từ tiền cảnh tới điểm tụ. Xem thêm [[deep-focus]] nếu cần nét sâu trong điều kiện thiếu sáng.',
    'Đặt diễn viên trên trục. Muốn họ nhỏ bé thì cho đứng gần điểm tụ; muốn họ thống trị thì kéo về tiền cảnh, đầu che đúng điểm tụ.',
    'Nếu máy chuyển động, đi thẳng trên trục bằng dolly, [[steadicam]] hoặc gimbal. Giữ tốc độ đều và điểm tụ đứng yên trong khung, mọi rung lắc ngang đều lộ.',
    'Phương án ít tiền: đặt máy lên xe lăn, xe đẩy hàng hoặc ván trượt trên sàn phẳng, dán một vệt băng dính giữa sàn làm đường dẫn cho người đẩy.',
  ],
  pitfalls: [
    'Máy lệch trục hoặc pan vài độ: điểm tụ trôi khỏi tâm, hai tường không còn cân, khung trông vụng thay vì chủ ý.',
    'Điểm tụ trống rỗng và sáng chói, ví dụ một ô cửa sổ cháy trắng cuối hành lang, hút hết sự chú ý khỏi nhân vật. Che bớt, đặt chủ thể vào đó, hoặc hạ sáng cuối trục.',
    'Dùng liên tục khiến phim cứng và giống bài tập bắt chước Kubrick. Xen với khung chéo, khung phẳng để mỗi lần trở lại trục có sức nặng.',
    'Ống quá rộng đặt quá gần diễn viên làm mặt và tay chân biến dạng ở mép khung. Giữ người ở vùng giữa hoặc lùi máy.',
  ],
  specs: [
    { label: 'Ống kính', value: '14–25mm (Super 35), ít méo thùng' },
    { label: 'Khẩu độ', value: 'T5.6–T8 để nét sâu tới điểm tụ' },
    { label: 'Vị trí máy', value: 'Đúng trục giữa, cân thuỷ, không pan' },
    { label: 'Độ cao máy', value: 'Ngang mắt, hoặc 40–60 cm cho góc thấp' },
    { label: 'Chiều sâu bối cảnh', value: 'Tối thiểu 8–10 m đường song song' },
    { label: 'Chuyển động', value: 'Dolly, Steadicam hoặc gimbal tiến/lùi trên trục' },
  ],
  examples: [
    {
      film: 'The Third Man',
      year: 1949,
      director: 'Carol Reed',
      craft: 'Quay phim: Robert Krasker',
      scene:
        'Cú máy cuối phim: con đường nghĩa trang thẳng tắp giữa hai hàng cây trụi lá. Anna đi từ điểm xa nhất về phía máy, lướt qua Holly đang đứng chờ bên lề mà không nhìn anh.',
      why: 'Máy đứng yên suốt hơn một phút, con đường chỉ có một hướng. Khán giả có đủ thời gian hy vọng rồi nhìn hy vọng ấy đi thẳng ra khỏi khung.',
    },
    {
      film: 'Paths of Glory',
      year: 1957,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Georg Krause',
      scene:
        'Đại tá Dax đi dọc chiến hào trước giờ xung phong. Máy lùi trước mặt ông, hai vách hào và hàng lính đứng nép hai bên hội tụ về phía sau lưng.',
      why: 'Chiến hào thành một hành lang không lối rẽ. Người lính bị nhốt giữa hai bức tường đất và mệnh lệnh, chỉ còn hướng tiến về phía trước.',
    },
    {
      film: 'Last Year at Marienbad',
      year: 1961,
      director: 'Alain Resnais',
      craft: 'Quay phim: Sacha Vierny',
      scene:
        'Máy trượt dọc các hành lang khách sạn baroque dài hun hút, rồi mở ra khu vườn kiểu Pháp với lối đi thẳng và những dáng người đứng bất động.',
      why: 'Hình học hoàn hảo đối nghịch với ký ức mơ hồ của nhân vật. Không gian càng trật tự, câu chuyện càng khó nắm, như một mê cung có đường thẳng.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Geoffrey Unsworth',
      scene:
        'Trường đoạn Stargate: các dải sáng màu tách ra từ một điểm giữa khung và lao về phía người xem. Trước đó, nội thất tàu Discovery liên tục được quay dọc trục.',
      why: 'Điểm tụ trở thành đích đến siêu hình. Phối cảnh một điểm ở đây không tả một nơi chốn nữa mà tả một chuyển động về phía điều chưa biết.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott; Steadicam: Garrett Brown',
      scene:
        'Danny đạp xe ba bánh qua các hành lang khách sạn Overlook. Steadicam bám sát sau lưng cậu ở độ cao chỉ hơn mặt sàn một chút, tường và thảm trôi về hai bên.',
      why: 'Mỗi góc rẽ mở ra một trục mới với một điểm tụ mới, và khán giả học được rằng thứ đáng sợ sẽ chờ ở đó. Hình học tạo ra hồi hộp trước khi có gì xuất hiện.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Quay phim: Robert Yeoman',
      scene:
        'Hành lang trải thảm, sảnh lớn và nhà tù đều được quay dọc trục, nhân vật chạy thẳng về phía điểm tụ hoặc từ đó chạy lại phía máy.',
      why: 'Anderson giữ sự chính xác của Kubrick nhưng đổi sắc thái: đường hội tụ thành đường chạy của trò hài hình thể, nhịp nhàng như hoạt hình.',
    },
  ],
  history:
    'Phối cảnh tuyến tính một điểm tụ là phát minh của hội hoạ Phục hưng. Kiến trúc sư Filippo Brunelleschi thường được ghi nhận đã trình diễn nguyên lý này ở Florence khoảng giữa năm 1415 và 1425, và Leon Battista Alberti hệ thống hoá nó trong chuyên luận De pictura (1435). Bức Bữa ăn tối cuối cùng của Leonardo da Vinci đặt điểm tụ ngay sau đầu Chúa Giê-su là ví dụ quen thuộc nhất về cách dùng hình học để chỉ định nơi mắt phải nhìn.\n\nỐng kính máy quay tự tạo phối cảnh tuyến tính, nên điện ảnh có sẵn công cụ này từ ngày đầu. Tuy vậy, phim thời kỳ đầu và [[classical-hollywood|Hollywood cổ điển]] chuộng góc chéo vì nó cho cảm giác không gian tự nhiên hơn. Một điểm tụ xuất hiện rải rác trong những khoảnh khắc trang trọng hoặc định mệnh, như cú máy kết của The Third Man (1949).\n\n[[stanley-kubrick|Stanley Kubrick]] là người biến nó thành hệ thống. Từ chiến hào trong Paths of Glory (1957) đến tàu Discovery, các hành lang Overlook và doanh trại trong Full Metal Jacket (1987), ông lặp lại cùng một cấu trúc: ống góc rộng, máy trên trục, nhân vật giữa khung. Sự ra đời của Steadicam giữa thập niên 1970 cho phép máy trôi dọc trục mà không cần ray. Năm 2012, video tổng hợp Kubrick // One-Point Perspective của kogonada lan rộng trên mạng và gắn chặt tên Kubrick với kỹ thuật này. [[wes-anderson|Wes Anderson]] và nhiều đạo diễn sau đó tiếp tục dùng nó với sắc thái riêng.',
  milestones: [
    { year: 'khoảng 1415–1425', text: 'Brunelleschi trình diễn nguyên lý phối cảnh tuyến tính tại Florence.' },
    { year: '1435', text: 'Alberti viết De pictura, hệ thống hoá phép dựng phối cảnh một điểm tụ cho hoạ sĩ.' },
    { year: '1949', text: 'The Third Man kết thúc bằng một cú máy tĩnh dài trên con đường nghĩa trang thẳng tắp, mẫu mực về điểm tụ như định mệnh.' },
    { year: '1957', text: 'Paths of Glory: cú máy lùi dọc chiến hào mở đầu chuỗi phối cảnh một điểm tụ trong phim Kubrick.' },
    { year: '1968', text: '2001: A Space Odyssey đưa điểm tụ vào không gian vũ trụ, đỉnh điểm là trường đoạn Stargate.' },
    { year: '1980', text: 'The Shining kết hợp phối cảnh một điểm tụ với Steadicam bám thấp sau xe ba bánh của Danny.' },
    { year: '2012', text: 'Video Kubrick // One-Point Perspective của kogonada phổ biến thuật ngữ này với khán giả mạng.' },
  ],
  artistry:
    'Sức mạnh của phối cảnh một điểm tụ nằm ở chỗ nó vừa là hình học vừa là quan điểm. Hội hoạ Phục hưng dùng nó để đặt con người vào tâm một vũ trụ có trật tự. Kubrick giữ nguyên trật tự ấy nhưng rút đi sự an ủi: trong phim ông, các đường hội tụ dẫn tới chiến tranh, máy móc, sự điên loạn. Đó là lý do bố cục này được giới phê bình đọc như dấu hiệu của một cái nhìn lạnh, toàn tri, đôi khi phi nhân.\n\nMặt trái là nó quá dễ nhận ra và quá dễ bắt chước về hình thức. Một hành lang quay đúng trục chưa đủ tạo nghĩa: nếu câu chuyện không nói về trật tự, kiểm soát hay định mệnh, khung hình chỉ còn là trích dẫn. Những lần dùng hay nhất thường thêm vào một yếu tố thời gian: máy trôi chậm tới điểm tụ, một bóng người lớn dần từ xa, hoặc một cú máy tĩnh kéo dài đủ lâu để khán giả tự cảm thấy sức hút của điểm ấy.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 3, cost: 2 },
  moods: ['dread', 'awe', 'elegance', 'unease', 'isolation'],
  related: [
    { id: 'center-framing', note: 'Gần như luôn đi cùng: chủ thể và điểm tụ cùng nằm trên trục giữa khung.' },
    { id: 'leading-lines', note: 'Phối cảnh một điểm tụ là trường hợp chặt chẽ nhất của đường dẫn: mọi đường cùng chỉ về một chỗ.' },
    { id: 'wide-angle-lens', note: 'Tiêu cự ngắn phóng đại độ hội tụ, làm không gian sâu và dài hơn thật.' },
    { id: 'deep-focus', note: 'Cần nét sâu để cả tiền cảnh lẫn điểm tụ đều đọc được.' },
    { id: 'steadicam', note: 'Công cụ cho phép máy trôi dọc trục qua hành lang, cầu thang mà không cần ray.' },
    { id: 'planimetric-composition', note: 'Cùng đặt máy vuông góc với hậu cảnh, nhưng bố cục phẳng triệt tiêu chiều sâu còn một điểm tụ thì nhấn mạnh nó.' },
    { id: 'dolly-in', note: 'Đẩy máy thẳng theo trục làm các đường hội tụ trôi ra mép khung, tăng cảm giác bị hút vào.' },
  ],
  references: [
    { title: 'Kubrick // One-Point Perspective', author: 'kogonada', year: 2012, kind: 'video', note: 'Video tổng hợp các khung hình một điểm tụ trong phim Kubrick.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Chương về không gian sâu giải thích vai trò của điểm tụ và đường hội tụ.' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Perspective (graphical)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Perspective_(graphical)' },
  ],
} satisfies Technique;
