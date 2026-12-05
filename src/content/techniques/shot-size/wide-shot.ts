import type { Technique } from '../../types';

export default {
  id: 'wide-shot',
  category: 'shot-size',
  name: 'Wide Shot',
  nameVi: 'Viễn cảnh',
  abbr: 'WS',
  aliases: ['Long shot (LS)', 'Toàn cảnh rộng', 'Plan d\'ensemble'],
  tagline: 'Thấy trọn con người từ đầu đến chân cùng căn phòng, con phố hay cánh đồng mà họ đang đứng trong đó.',
  definition:
    'Wide shot lấy toàn bộ cơ thể nhân vật cùng một phần lớn môi trường quanh họ. Nhân vật thường cao từ một phần ba đến một nửa chiều cao khung, không bị cắt ở đâu, phía trên đầu và dưới chân còn nhiều khoảng trống. Người xem đọc được dáng đi, cử chỉ lớn, vị trí của nhân vật so với đồ vật và với nhau, nhưng chưa đọc rõ nét mặt.\n\nSo với [[extreme-wide-shot]], nhân vật ở đây vẫn là trọng tâm, chưa bị cảnh quan nuốt mất. So với [[full-shot]], nơi cơ thể gần như lấp đầy chiều cao khung, wide shot nhường nhiều diện tích hơn cho không gian, vì vậy nó nói về quan hệ giữa người và nơi chốn nhiều hơn là về chính cơ thể đó.',
  purpose: [
    'Định vị không gian: khán giả biết ai đứng đâu, cửa ở phía nào, khoảng cách giữa hai người là bao nhiêu trước khi phim cắt vào gần.',
    'Để cơ thể và hành động kể chuyện: một cú ngã, một pha rượt đuổi hay một trò hài hình thể chỉ thuyết phục khi thấy trọn vẹn, không cắt.',
    'Giữ khoảng cách quan sát: người xem đứng ngoài, nhìn nhân vật như nhìn người lạ bên kia đường, tỉnh táo và ít bị cuốn theo.',
    'Cho môi trường lên tiếng: căn phòng bừa bộn, toà nhà kính lạnh lẽo hay cánh đồng trống nói về nhân vật trước khi họ mở lời.',
  ],
  whenToUse: [
    'Đầu cảnh, khi cần cho khán giả sơ đồ không gian trước khi vào các cỡ gần hơn.',
    'Hành động hình thể, vũ đạo, hài kiểu slapstick, nơi sự thật của cú diễn nằm ở việc không cắt.',
    'Cảnh nhiều người mà quan hệ thể hiện qua vị trí: ai đứng riêng, ai tụ lại, ai quay lưng.',
    'Khoảnh khắc muốn giữ sự tiết chế: lùi máy ra khi nhân vật khóc đôi khi mạnh hơn một cú cận.',
    'Không nên dùng làm cỡ duy nhất cho cảnh thoại dài trên màn hình nhỏ: gương mặt quá bé để theo dõi cảm xúc.',
  ],
  howTo: [
    'Xác định nhân vật chiếm bao nhiêu khung: khoảng một phần ba đến một nửa chiều cao. Với cảm biến Super 35, ống 24mm đặt cách 6–8 m hoặc ống 35mm cách 9–12 m cho tỉ lệ này.',
    'Đặt máy ngang ngực đến ngang mắt (1,2–1,6 m) để đường thẳng đứng của tường, cột không đổ. Hạ thấp máy nếu muốn nhân vật vững chãi hơn trên nền trời.',
    'Dựng bố cục theo lớp: một vật ở tiền cảnh, nhân vật ở trung cảnh, hậu cảnh có chiều sâu. Khung chỉ có một lớp sẽ phẳng và giống ảnh chụp tài liệu.',
    'Blocking thay cho cắt dựng: cho diễn viên di chuyển giữa các lớp, vào ra khung, lại gần hay rời xa nhau để thay đổi trọng tâm mà không cần đổi cỡ cảnh.',
    'Khép khẩu T4–T8 để cả nhân vật lẫn bối cảnh đều nét. Ánh sáng phải chia vùng rõ để mắt biết nhìn vào đâu trong một khung nhiều chi tiết.',
    'Kiểm tra mép khung: chân đèn, micro boom, người trong đoàn rất dễ lọt vào. Thu tiếng bằng micro cài áo vì boom không vào gần được.',
    'Giữ cú máy dài hơn bình thường, ít nhất 4–6 giây, vì người xem cần thời gian quét hết khung hình.',
  ],
  pitfalls: [
    'Khung rộng mà không có trọng tâm, mắt người xem lạc giữa quá nhiều chi tiết. Dùng ánh sáng, màu, chuyển động hoặc đường dẫn để chỉ hướng nhìn.',
    'Dùng ống quá rộng (dưới 18mm) đặt gần khiến người ở mép khung bị kéo méo và đường thẳng cong đi.',
    'Để khoảng trống trên đầu quá nhiều trong khi chân nhân vật sát mép dưới, khung hình mất cân bằng. Chừa đất dưới chân tương xứng với khoảng trên đầu.',
    'Chỉ quay wide như một cú an toàn rồi bỏ đó, không dàn dựng gì bên trong. Một wide shot tốt cần được blocking kỹ như một cảnh sân khấu.',
  ],
  specs: [
    { label: 'Tỉ lệ nhân vật', value: '1/3 đến 1/2 chiều cao khung, không cắt cơ thể' },
    { label: 'Ống kính', value: '18–35mm (Super 35)' },
    { label: 'Khoảng cách', value: '6–12 m tuỳ tiêu cự' },
    { label: 'Khẩu độ', value: 'T4–T8' },
    { label: 'Độ dài cú máy', value: 'Thường từ 4–6 giây trở lên' },
  ],
  examples: [
    {
      film: 'Steamboat Bill, Jr.',
      year: 1928,
      director: 'Charles Reisner, Buster Keaton',
      scene:
        'Giữa cơn bão, mặt tiền một ngôi nhà gỗ đổ ập xuống đúng chỗ Keaton đứng. Ô cửa sổ tầng trên lọt qua người anh, anh vẫn đứng nguyên.',
      why: 'Một khung rộng, một cú máy không cắt: khán giả biết chắc đây là thật. Cắt vào gần sẽ giết chết cả trò đùa lẫn sự kinh ngạc.',
    },
    {
      film: 'Playtime',
      year: 1967,
      director: 'Jacques Tati',
      craft: 'Quay phim: Jean Badal, Andréas Winding',
      scene:
        'Ông Hulot lạc trong toà cao ốc kính và thép ở Paris. Từ ban công nhìn xuống, một mê cung các ô làm việc giống hệt nhau trải ra bên dưới.',
      why: 'Tati quay 70mm và gần như không dùng cận cảnh, để nhiều trò đùa diễn ra cùng lúc ở các góc khung. Người xem tự chọn nhìn vào đâu, mỗi lần xem thấy một phim khác.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Nhiều cảnh mở bằng một chi tiết rồi zoom lùi chậm cho tới khi các nhân vật chỉ còn là những hình người nhỏ trong một bố cục phong cảnh thế kỷ 18.',
      why: 'Khung hình rộng như tranh sơn dầu đặt nhân vật vào một trật tự xã hội đã định sẵn. Họ tưởng mình hành động, nhưng khung hình cho thấy họ chỉ là một phần của bức tranh.',
    },
    {
      film: 'Songs from the Second Floor',
      year: 2000,
      director: 'Roy Andersson',
      scene:
        'Mỗi cảnh là một khung rộng, máy cố định, quay trong bối cảnh dựng ở trường quay: đoàn người mặc vest lê bước trên phố vừa đi vừa tự quất roi vào lưng nhau.',
      why: 'Khoảng cách lạnh lùng biến bi kịch thành hài kịch phi lý. Không có cú cận nào bảo người xem phải thương ai, nên tiếng cười luôn kèm theo sự khó chịu.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Alfonso Cuarón',
      scene:
        'Đêm giao thừa, rừng cạnh trang trại bốc cháy. Người lớn, trẻ con chuyền xô nước ở hậu cảnh trong khi một người đàn ông hoá trang đứng hát ở tiền cảnh.',
      why: 'Khung rộng nét sâu chứa cả thảm hoạ lẫn sự dửng dưng trong cùng một hình. Cleo chỉ là một trong nhiều người, đúng với vị trí của cô trong ngôi nhà ấy.',
    },
  ],
  history:
    'Điện ảnh khởi đầu bằng wide shot. Các phim của anh em Lumière năm 1895 đặt máy cố định và lấy trọn sự việc trong một khung. Georges Méliès quay A Trip to the Moon (1902) từ vị trí của một khán giả ngồi giữa rạp: cả sân khấu nằm trong khung, diễn viên thấy từ đầu đến chân, mỗi cảnh là một hoạt cảnh. Đến khoảng 1908, đó vẫn là cách quay mặc định.\n\nKhi các nhà làm phim Anh, Mỹ bắt đầu cắt vào gần và [[classical-hollywood|Hollywood cổ điển]] chuẩn hoá hệ thống dựng liên tục trong thập niên 1910, wide shot đổi vai: từ toàn bộ bộ phim thành điểm xuất phát của một cảnh, nơi không gian được trình bày trước khi máy tiến vào. Riêng các nghệ sĩ hài câm như Buster Keaton và Charlie Chaplin vẫn giữ khung rộng vì trò diễn của họ cần thấy cả cơ thể lẫn không gian.\n\nMàn ảnh rộng thập niên 1950 và phim 70mm trả lại sức hấp dẫn cho wide shot. Jacques Tati đẩy nó tới cực điểm trong Playtime (1967). Về sau, Roy Andersson, Tsai Ming-liang và các tác giả [[slow-cinema|slow cinema]] biến khung rộng tĩnh thành một lập trường thẩm mỹ, đi ngược xu hướng cắt nhanh và cận mặt của phim thương mại.',
  milestones: [
    { year: '1895', text: 'Anh em Lumière chiếu những phim đầu tiên, mỗi phim là một khung rộng cố định.' },
    { year: '1902', text: 'A Trip to the Moon của Méliès: mỗi cảnh là một hoạt cảnh nhìn từ ghế khán giả nhà hát.' },
    { year: '1910s', text: 'Hệ thống dựng liên tục hình thành, wide shot trở thành cú mở cảnh trước khi cắt vào gần.' },
    { year: '1928', text: 'Buster Keaton thực hiện pha mặt tiền nhà đổ trong Steamboat Bill, Jr. bằng một khung rộng không cắt.' },
    { year: '1953', text: 'CinemaScope ra mắt, khung ngang dài khuyến khích dàn dựng nhiều nhân vật trong một cú rộng.' },
    { year: '1967', text: 'Playtime của Jacques Tati, quay 70mm, gần như chỉ dùng cảnh rộng suốt phim.' },
  ],
  artistry:
    'Một câu thường được gán cho Chaplin nói rằng đời là bi kịch khi nhìn cận và là hài kịch khi nhìn từ xa. Dù nguồn gốc câu nói không chắc chắn, nó tóm đúng bản chất của wide shot: khoảng cách tạo ra sự tỉnh táo. André Bazin đề cao khung rộng nét sâu vì nó tôn trọng tính liên tục của không gian và để người xem tự chọn điều đáng nhìn, thay vì bị cú cắt chỉ định.\n\nĐây cũng là cỡ cảnh đòi hỏi tay nghề dàn dựng cao nhất. Không có cú cận nào che lỗi, mọi thứ trong khung đều phải có lý do. Khi quay hời hợt, wide shot chỉ là cú an toàn nhạt nhẽo mà người dựng sẽ rời đi ngay. Khi được dàn dựng như Tati, [[stanley-kubrick|Kubrick]] hay [[alfonso-cuaron|Cuarón]] làm, nó thành một sân khấu thu nhỏ có thể xem đi xem lại.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['objectivity', 'comedy', 'isolation', 'calm', 'realism'],
  related: [
    { id: 'extreme-wide-shot', note: 'Rộng hơn một nấc: nhân vật thành chấm nhỏ, cảnh quan thành chủ thể.' },
    { id: 'full-shot', note: 'Hẹp hơn một nấc: cơ thể nhân vật gần lấp đầy chiều cao khung, môi trường lùi xuống vai phụ.' },
    { id: 'master-shot', note: 'Master thường quay ở cỡ wide, nhưng master là chức năng bao trọn cả cảnh chứ không phải một kích thước.' },
    { id: 'establishing-shot', note: 'Wide shot đầu cảnh thường kiêm luôn việc giới thiệu địa điểm.' },
    { id: 'depth-staging', note: 'Dàn dựng theo chiều sâu là cách giữ một khung rộng sống động mà không cần cắt.' },
    { id: 'deep-focus', note: 'Nét sâu cho phép mọi lớp trong khung rộng cùng rõ, người xem tự chọn điểm nhìn.' },
    { id: 'static-shot', note: 'Khung rộng tĩnh là công thức của hài hình thể và của slow cinema.' },
  ],
  references: [
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Lập luận kinh điển bênh vực khung rộng, nét sâu và cú máy dài.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Every Frame a Painting: Buster Keaton, The Art of the Gag', author: 'Tony Zhou, Taylor Ramos', year: 2015, kind: 'video' },
    { title: 'Long shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Long_shot' },
  ],
} satisfies Technique;
