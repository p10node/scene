import type { Technique } from '../../types';

export default {
  id: 'medium-shot',
  category: 'shot-size',
  name: 'Medium Shot',
  nameVi: 'Trung cảnh',
  abbr: 'MS',
  aliases: ['Mid shot', 'Waist shot', 'Cỡ cảnh ngang thắt lưng', 'Plan rapproché taille'],
  tagline: 'Từ thắt lưng trở lên: khoảng cách của hai người đứng nói chuyện với nhau ngoài đời.',
  definition:
    'Medium shot đóng khung nhân vật từ quanh thắt lưng lên tới đỉnh đầu. Mép dưới đặt ngay trên hoặc ngay dưới thắt lưng, tránh cắt ngang khuỷu tay hay cổ tay khi tay buông thõng. Trong khung có gương mặt, vai, hai cánh tay và một phần hậu cảnh. Người xem đọc được cả nét mặt lẫn cử chỉ tay, hai thứ con người vẫn dùng cùng lúc khi trò chuyện.\n\nNó hẹp hơn [[cowboy-shot]], vốn cắt giữa đùi và còn giữ thế đứng, và rộng hơn [[medium-close-up]], vốn cắt ngang ngực và bỏ đôi tay ra ngoài. Vì gần với khoảng cách giao tiếp thường ngày, khoảng 1,5–3 m, trung cảnh là cỡ cảnh trung tính nhất: nó không nhấn mạnh gì, và chính vì thế trở thành mốc để các cỡ khác tạo ra ý nghĩa khi phim rời khỏi nó.',
  purpose: [
    'Tái hiện khoảng cách trò chuyện: khán giả có cảm giác đứng cùng phòng với nhân vật, không quá xa để thờ ơ, không quá gần để ngột ngạt.',
    'Giữ cả mặt lẫn tay: cử chỉ, đạo cụ cầm tay, cách nhân vật khoanh tay hay rót nước vẫn nằm trong khung.',
    'Làm mốc trung tính: khi phần lớn cảnh ở trung cảnh, một cú cắt vào cận lập tức có trọng lượng.',
    'Chứa hai người thoải mái: hai nhân vật ngang thắt lưng vừa một khung, đủ gần để thấy quan hệ giữa họ.',
  ],
  whenToUse: [
    'Phần lớn cảnh thoại thông thường, nhất là khi nhân vật vừa nói vừa dùng tay.',
    'Cảnh hai người ngồi hoặc đứng cạnh nhau, khi quan hệ giữa họ quan trọng hơn phản ứng riêng của từng người.',
    'Phỏng vấn, phim tài liệu, video hướng dẫn cần thấy thao tác tay.',
    'Đoạn đầu và giữa của cảnh, để dành cận cảnh cho cao trào.',
    'Không nên dùng suốt một cảnh có bước ngoặt cảm xúc: giữ mãi một cỡ trung tính làm cao trào phẳng đi.',
  ],
  howTo: [
    'Đặt mép dưới khung ngay trên hoặc dưới thắt lưng. Nếu nhân vật buông tay, kiểm tra để khung không cắt đúng cổ tay hay khuỷu tay: hoặc lấy cả bàn tay, hoặc cắt ở giữa cẳng tay.',
    'Với cảm biến Super 35: ống 35mm cách chừng 2,5 m, ống 50mm cách chừng 3,5 m. Ống 50mm cho gương mặt tự nhiên hơn, ống 35mm giữ nhiều hậu cảnh hơn.',
    'Đặt máy ngang tầm mắt nhân vật hoặc thấp hơn một chút, ngang cằm đến ngực, để có cái nhìn ngang hàng.',
    'Giữ mắt nhân vật ở quanh đường một phần ba trên của khung, chừa khoảng trống phía trước mặt theo hướng họ nhìn.',
    'Khẩu T2.8–T4 tách nhân vật khỏi nền mà vẫn giữ hậu cảnh đọc được. Mở lớn hơn chỉ khi muốn xoá hẳn bối cảnh.',
    'Khi quay hai chiều cho một cảnh thoại, giữ cùng tiêu cự, cùng khoảng cách và cùng độ cao cho hai bên để hai khung khớp nhau khi dựng.',
    'Ít tiền: một ống 35mm hoặc 50mm khẩu lớn trên chân máy, micro cài áo hoặc boom đặt ngay trên mép khung. Trung cảnh là cỡ dễ thu tiếng nhất.',
  ],
  pitfalls: [
    'Cắt đúng khớp: khuỷu tay, cổ tay hoặc đúng đường thắt lưng khiến cơ thể trông như bị xén. Dịch khung lên hoặc xuống vài phân.',
    'Thừa khoảng trên đầu vì đặt mắt ở giữa khung. Kéo máy xuống để mắt nằm ở một phần ba trên.',
    'Tay ra vào mép dưới khung liên tục gây rối mắt. Hoặc nới khung để lấy trọn cử chỉ, hoặc thu vào trung cận.',
    'Quay cả phim ở trung cảnh vì an toàn. Phim sẽ đều đều như truyền hình quay vội, không có điểm nhấn.',
  ],
  specs: [
    { label: 'Điểm cắt', value: 'Quanh thắt lưng, tránh khuỷu tay và cổ tay' },
    { label: 'Ống kính', value: '35–50mm (Super 35)' },
    { label: 'Khoảng cách', value: '2,5–3,5 m' },
    { label: 'Độ cao máy', value: 'Ngang mắt đến ngang ngực nhân vật' },
    { label: 'Khẩu độ', value: 'T2.8–T4' },
  ],
  variants: [
    {
      name: 'Medium two-shot',
      text: 'Hai nhân vật cùng ngang thắt lưng trong một khung. Là cỡ chuẩn cho cảnh đôi bạn, đôi tình nhân, hai đối thủ ngồi cùng bàn.',
    },
    {
      name: 'Medium single',
      text: 'Một nhân vật riêng trong khung, không dính vai người đối diện. Dùng trong cặp quay hai chiều khi muốn tách hai người về mặt cảm xúc.',
    },
    {
      name: 'Trung cảnh qua vai',
      text: 'Trung cảnh có vai và gáy người đối diện ở mép khung, giữ quan hệ không gian giữa hai người trong suốt cuộc thoại.',
    },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujirō Ozu',
      craft: 'Quay phim: Yūharu Atsuta',
      scene:
        'Ông bà Hirayama ngồi trên chiếu tatami trò chuyện với con cái. Máy đặt rất thấp, mỗi người hiện từ thắt lưng trở lên, gần như nhìn thẳng về phía ống kính.',
      why: 'Ozu quay gần như cả phim bằng ống 50mm và giữ một cỡ cảnh điềm đạm. Không cú cận nào đòi nước mắt, nên nỗi buồn tự đến với người xem.',
    },
    {
      film: 'The 400 Blows',
      year: 1959,
      director: 'François Truffaut',
      craft: 'Quay phim: Henri Decaë',
      scene:
        'Antoine ngồi sau bàn trả lời nhà tâm lý học ở trại giáo dưỡng. Máy chỉ quay cậu bé, không bao giờ cho thấy người hỏi, các câu trả lời nối nhau bằng chồng mờ.',
      why: 'Khung giữ cả gương mặt lẫn đôi tay nghịch trên mặt bàn. Sự hồn nhiên của cậu bé hiện ra không qua dàn dựng, như một cuộc phỏng vấn thật.',
    },
    {
      film: 'Before Sunrise',
      year: 1995,
      director: 'Richard Linklater',
      craft: 'Quay phim: Lee Daniel',
      scene:
        'Jesse và Céline ngồi cạnh nhau ở cuối toa tàu điện Vienna, chơi trò hỏi đáp để làm quen. Cả cuộc trò chuyện diễn ra trong một cú máy dài nhiều phút.',
      why: 'Trung cảnh hai người không cắt để khán giả xem hai diễn viên nghe nhau thật sự. Sự hấp dẫn giữa họ lớn dần trong thời gian thực.',
    },
    {
      film: 'The Social Network',
      year: 2010,
      director: 'David Fincher',
      craft: 'Quay phim: Jeff Cronenweth',
      scene:
        'Cảnh mở phim: Mark và Erica ngồi đối diện trong quán bar đông, nói rất nhanh. Phim cắt qua lại giữa hai khung trung cảnh qua vai.',
      why: 'Khung hình đều đặn, cân đối làm nổi nhịp thoại và sự lệch pha giữa hai người. Khi Erica bỏ đi, Mark ngồi lại một mình trong đúng khung ấy.',
    },
    {
      film: 'A Separation',
      year: 2011,
      director: 'Asghar Farhadi',
      craft: 'Quay phim: Mahmoud Kalari',
      scene:
        'Cảnh mở phim: Simin và Nader ngồi cạnh nhau trước thẩm phán, tranh cãi về việc ly hôn. Máy đặt ở vị trí thẩm phán, hai người nói thẳng về phía ống kính.',
      why: 'Trung cảnh hai người đặt khán giả vào ghế người phân xử. Phim không cho ai cận hơn ai, và suốt phim ta không được phép chọn phe dễ dàng.',
    },
  ],
  history:
    'Trung cảnh có mặt từ những thước phim đầu tiên của Mỹ. Trong xưởng Black Maria của Edison, máy Kinetograph quay các nghệ sĩ ở cự ly gần hơn hẳn phim Lumière: Fred Ott hắt hơi (1894) hay nụ hôn của May Irwin và John Rice (1896) đều lấy nhân vật từ ngực hoặc thắt lưng trở lên. Nhưng khi phim bắt đầu kể chuyện dài hơn, cách quay theo kiểu sân khấu với diễn viên toàn thân lại chiếm ưu thế suốt thập niên 1900.\n\nMáy quay tiến dần lại gần từ khoảng 1909, và đến giữa thập niên 1910, khi D.W. Griffith cùng các đồng nghiệp chuẩn hoá việc cắt từ rộng vào gần trong một cảnh, trung cảnh trở thành nấc nối giữa toàn cảnh và cận cảnh. Phim có tiếng từ 1927 củng cố vị trí đó: cảnh thoại cần một cỡ đủ gần để thấy miệng nói và đủ rộng cho hai diễn viên cùng khung. Trung cảnh hai người thành hình ảnh quen thuộc nhất của [[classical-hollywood|Hollywood cổ điển]].\n\n[[yasujiro-ozu|Ozu]] xây cả một phong cách trên cỡ cảnh này với máy đặt thấp và ống 50mm. Từ thập niên 1960, phim thương mại nghiêng dần về các cỡ cận hơn, nhưng trung cảnh vẫn là nền của hầu hết cảnh thoại và là cỡ chuẩn của phỏng vấn, truyền hình và video trực tuyến.',
  milestones: [
    { year: '1894', text: 'Fred Ott hắt hơi trước máy Kinetograph của Edison, quay ở cự ly gần chứ không phải toàn thân.' },
    { year: '1896', text: 'The Kiss của hãng Edison đóng khung hai diễn viên từ ngực trở lên, gây tranh cãi vì quá gần.' },
    { year: '1910s', text: 'Lối dựng phân tích hình thành: toàn cảnh, trung cảnh, cận cảnh nối nhau trong một cảnh.' },
    { year: '1927', text: 'Phim có tiếng ra đời, trung cảnh hai người thành cỡ chuẩn cho cảnh thoại.' },
    { year: '1953', text: 'Tokyo Story: Ozu dùng trung cảnh máy thấp, ống 50mm cho gần như mọi cuộc trò chuyện.' },
  ],
  artistry:
    'Trung cảnh ít được khen vì nó ít lộ diện. Nó là cỡ cảnh của sự vừa phải, và phần lớn thời lượng của phần lớn phim nằm ở đây. Giá trị nghệ thuật của nó vì thế mang tính cấu trúc: nó là mặt bằng để các cỡ khác nổi lên. Một đạo diễn biết nén mình ở trung cảnh suốt mười phút sẽ có cú cận mạnh gấp nhiều lần khi cuối cùng cũng cắt vào.\n\nMột số tác giả biến sự trung tính đó thành lập trường. Ozu, Richard Linklater hay Asghar Farhadi giữ khoảng cách trung cảnh như một cách tôn trọng nhân vật: không soi mói, không phán xét, để diễn viên và lời thoại làm việc. Mặt trái là khi thiếu ý đồ, trung cảnh thành lối quay mặc định của sản phẩm làm vội, nơi mọi cảnh trông như nhau. Khác biệt giữa hai trường hợp nằm ở chỗ đạo diễn có biết mình đang để dành điều gì hay không.',
  ratings: { difficulty: 1, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['realism', 'objectivity', 'calm', 'intimacy'],
  related: [
    { id: 'cowboy-shot', note: 'Rộng hơn một nấc: cắt giữa đùi, giữ được thế đứng và thứ nằm ở tầm hông.' },
    { id: 'medium-close-up', note: 'Hẹp hơn một nấc: cắt ngang ngực, đôi tay ra khỏi khung, gương mặt thành trọng tâm.' },
    { id: 'two-shot', note: 'Trung cảnh là cỡ phổ biến nhất của khung hai người.' },
    { id: 'over-the-shoulder', note: 'Cặp trung cảnh qua vai là cách quay cảnh thoại quen thuộc nhất.' },
    { id: 'shot-reverse-shot', note: 'Trung cảnh là cỡ khởi đầu của phần lớn chuỗi đối đáp hai chiều.' },
    { id: 'eye-level', note: 'Độ cao máy đi kèm tự nhiên, tạo cái nhìn ngang hàng.' },
    { id: 'normal-lens', note: 'Ống 35–50mm cho phối cảnh gần với mắt người ở khoảng cách trò chuyện.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'Cách dàn dựng và quay cảnh thoại theo từng cỡ cảnh.' },
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Medium shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Medium_shot' },
  ],
} satisfies Technique;
