import type { Technique } from '../../types';

export default {
  id: 'aspect-ratio',
  category: 'composition',
  name: 'Aspect Ratio',
  nameVi: 'Tỉ lệ khung hình',
  aliases: ['Tỉ lệ màn ảnh', 'Format ratio', 'Widescreen', 'Academy ratio', 'Format de l\'image'],
  tagline: 'Hình chữ nhật chứa bộ phim: vuông vức như bức chân dung, hay dài dẹt như một dải sa mạc kéo tới chân trời.',
  definition:
    'Tỉ lệ khung hình là quan hệ giữa chiều rộng và chiều cao của khung, viết dạng 1.85:1 hoặc 16:9. Các tỉ lệ phổ biến trong điện ảnh gồm 1.33:1 thời phim câm, 1.37:1 (Academy ratio) thời phim nói cổ điển, 1.85:1 (màn ảnh rộng phẳng), 2.39:1 (màn ảnh rộng anamorphic, thường gọi là scope), 1.78:1 (16:9 của truyền hình và màn hình), và các tỉ lệ đặc biệt như 1.43:1 của IMAX hay 1:1 vuông.\n\nTỉ lệ khung quyết định bố cục từ gốc: khung hẹp và cao hợp với gương mặt, chiều dọc, sự ngột ngạt; khung rộng hợp với phong cảnh, nhóm người, khoảng cách giữa các nhân vật. Nó khác với cỡ cảnh: cùng một cận cảnh trong khung 2.39:1 sẽ có nhiều [[negative-space|khoảng trống]] hai bên hơn trong khung 1.37:1. Đổi tỉ lệ giữa phim là một công cụ kể chuyện, không chỉ là lựa chọn kỹ thuật.',
  purpose: [
    'Định hình thế giới: khung rộng mở ra phong cảnh, sử thi, quy mô; khung hẹp tập trung vào con người, gương mặt và nội tâm.',
    'Tạo cảm giác tự do hoặc ngột ngạt: khung vuông và hẹp giam nhân vật, khung rộng cho họ không gian để di chuyển hoặc để cô đơn.',
    'Gợi một thời kỳ: 1.37:1 và đen trắng gợi phim cổ điển; 2.39:1 gợi bom tấn; 4:3 gợi truyền hình cũ, băng video gia đình.',
    'Đánh dấu chuyển đổi trong câu chuyện: thay đổi tỉ lệ giữa phim báo hiệu đổi thời gian, đổi thế giới, hoặc đổi trạng thái tâm lý.',
    'Điều khiển quan hệ giữa các nhân vật: khung rộng đặt hai người ở hai đầu, khoảng cách hiện rõ; khung hẹp ép họ sát nhau hoặc buộc phải cắt riêng.',
  ],
  whenToUse: [
    'Phim sử thi, phong cảnh, hành động quy mô lớn: 2.39:1 hoặc IMAX cho những cảnh cao trào.',
    'Phim tâm lý, chân dung, đối thoại thân mật: 1.37:1 hoặc 1.66:1 tập trung vào gương mặt.',
    'Phim có nhiều mốc thời gian hoặc nhiều thế giới: mỗi thế giới một tỉ lệ để khán giả định hướng.',
    'Phim tái tạo phong cách một thời kỳ, hoặc mô phỏng phương tiện cụ thể như truyền hình, điện thoại, máy quay gia đình.',
    'Không nên chọn 2.39:1 chỉ để trông "điện ảnh" nếu phim chủ yếu là cận cảnh một người: hai bên khung sẽ trống trơn vô nghĩa.',
  ],
  howTo: [
    'Chọn tỉ lệ từ giai đoạn tiền kỳ, cùng đạo diễn và quay phim, dựa trên chủ đề và cách dàn cảnh; ghi vào kịch bản phân cảnh để mọi bố cục được vẽ đúng khung.',
    'Chọn hệ thống quay: ống anamorphic (nén ngang 2×) cho 2.39:1 với bokeh và lóe sáng đặc trưng; ống spherical rồi crop cho 2.39:1 hoặc 1.85:1; máy IMAX hoặc máy cảm biến lớn cho 1.43:1 và 1.90:1.',
    'Cài khung hiển thị (frame lines) trên màn hình máy quay và màn hình đạo diễn để operator bố cục đúng tỉ lệ cuối cùng.',
    'Khi dàn cảnh cho khung rộng, đặt nhiều nhân vật trong cùng khung, dùng chiều ngang thay cho việc cắt; với khung hẹp, khai thác chiều dọc: cửa, cầu thang, trần nhà.',
    'Nếu đổi tỉ lệ giữa phim, lên kế hoạch rõ: tỉ lệ nào cho thế giới nào, chuyển đổi bằng cú cắt hay chuyển động mở khung dần.',
    'Ở hậu kỳ, đặt mặt nạ (matte) đúng tỉ lệ khi dựng và grading; kiểm tra bản xuất cho rạp, cho truyền hình 16:9 và điện thoại.',
  ],
  pitfalls: [
    'Thêm dải đen giả 2.39:1 lên cảnh quay không bố cục cho khung đó: đầu bị cắt, hai bên trống, hình trông như bị che.',
    'Quên khung hiển thị khi quay: operator bố cục cho 16:9, đến hậu kỳ crop sang 2.39:1 thì mất đầu nhân vật.',
    'Đổi tỉ lệ giữa phim không có logic rõ: khán giả thấy lộn xộn thay vì ý nghĩa.',
    'Bỏ qua nơi phim sẽ được xem: khung 2.39:1 trên điện thoại dọc chỉ còn một dải nhỏ giữa màn hình.',
  ],
  specs: [
    { label: 'Phim câm, Academy', value: '1.33:1 và 1.37:1' },
    { label: 'Màn ảnh rộng phẳng', value: '1.85:1 (Mỹ), 1.66:1 (châu Âu)' },
    { label: 'Anamorphic / scope', value: '2.39:1 (trước đây 2.35:1)' },
    { label: 'Truyền hình, màn hình', value: '1.78:1 (16:9)' },
    { label: 'IMAX', value: '1.43:1 (phim 70mm) và 1.90:1 (kỹ thuật số)' },
  ],
  variants: [
    {
      name: 'Academy ratio (1.37:1)',
      text: 'Tỉ lệ chuẩn của phim nói cổ điển, gần vuông. Ngày nay được dùng lại để gợi thời kỳ hoặc tập trung vào gương mặt và chiều dọc.',
    },
    {
      name: 'Màn ảnh rộng (1.85:1)',
      text: 'Chuẩn phổ biến nhất của phim Mỹ từ thập niên 1950, cân bằng giữa chiều ngang và chiều dọc, hợp với phim chính kịch, hài.',
    },
    {
      name: 'Scope (2.39:1)',
      text: 'Màn ảnh rộng anamorphic, khung dài dẹt cho phong cảnh, sử thi, hành động và những bố cục đặt nhân vật ở hai đầu khung.',
    },
    {
      name: 'Tỉ lệ thay đổi',
      text: 'Phim đổi tỉ lệ giữa chừng: mở rộng sang IMAX cho cảnh hành động, hoặc mỗi mốc thời gian một tỉ lệ riêng.',
    },
  ],
  examples: [
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Quay phim: Freddie Young',
      scene:
        'Lawrence và người dẫn đường dừng bên giếng nước giữa sa mạc. Một chấm đen xuất hiện ở chân trời, lớn dần qua làn hơi nóng thành người kỵ sĩ Ali, trong khung 70mm rộng 2.20:1.',
      why: 'Khung cực rộng biến sa mạc thành nhân vật chính: con người chỉ là những chấm nhỏ, và thời gian Ali đi từ chân trời tới gần cho thấy quy mô khắc nghiệt của không gian.',
    },
    {
      film: 'The Dark Knight',
      year: 2008,
      director: 'Christopher Nolan',
      craft: 'Quay phim: Wally Pfister',
      scene:
        'Phim mở bằng vụ cướp ngân hàng của Joker và những cảnh bay qua Gotham quay bằng máy IMAX 70mm. Trong rạp IMAX, khung hình mở cao hẳn lên so với khung 2.39:1 của phần còn lại.',
      why: 'Đổi tỉ lệ biến các cảnh cao trào thành trải nghiệm thể chất: hình ảnh vươn lên chiếm trọn tầm nhìn. Đây là một trong những phim truyện lớn đầu tiên dùng máy IMAX cho cảnh quay chính.',
    },
    {
      film: 'Mommy',
      year: 2014,
      director: 'Xavier Dolan',
      craft: 'Quay phim: André Turpin',
      scene:
        'Phần lớn phim ở khung vuông 1:1. Trong một khoảnh khắc hạnh phúc hiếm hoi, cậu thiếu niên Steve đưa tay đẩy hai mép khung ra, hình ảnh mở rộng sang màn ảnh rộng; về sau khung lại co hẹp.',
      why: 'Khung vuông giam nhân vật trong hoàn cảnh ngột ngạt, và việc đẩy khung trở thành cử chỉ giải phóng mà khán giả cảm nhận trực tiếp. Tỉ lệ khung trở thành ngôn ngữ cảm xúc.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Quay phim: Robert Yeoman',
      scene:
        'Ba mốc thời gian dùng ba tỉ lệ: 1.37:1 cho câu chuyện thập niên 1930, 2.35:1 cho thập niên 1960, và 1.85:1 cho phần khung hiện đại.',
      why: 'Mỗi tỉ lệ gợi phong cách điện ảnh của thời kỳ tương ứng, giúp khán giả định hướng trong cấu trúc truyện lồng nhau mà không cần chú thích.',
    },
    {
      film: 'The Lighthouse',
      year: 2019,
      director: 'Robert Eggers',
      craft: 'Quay phim: Jarin Blaschke',
      scene:
        'Hai người gác hải đăng sống trên một hòn đảo đá, quay bằng phim đen trắng trong khung gần vuông 1.19:1, hẹp hơn cả Academy ratio.',
      why: 'Khung hẹp ép hai nhân vật vào không gian chật chội và nhấn mạnh chiều dọc của ngọn hải đăng. Sự ngột ngạt về hình ảnh song hành với cơn điên dần ngấm của họ.',
    },
  ],
  history:
    'Khung 1.33:1 ra đời từ phim 35mm của phòng thí nghiệm Edison đầu thập niên 1890, với bốn lỗ răng cưa mỗi khung, và trở thành chuẩn của phim câm. Khi phim nói xuất hiện, dải âm thanh quang học chiếm một phần phim, và năm 1932 Viện Hàn lâm Khoa học và Nghệ thuật Điện ảnh Mỹ chuẩn hoá tỉ lệ 1.37:1, gọi là Academy ratio.\n\nĐầu thập niên 1950, khi truyền hình đe doạ doanh thu rạp, Hollywood đáp trả bằng màn ảnh rộng. Cinerama (1952) ghép ba máy chiếu; CinemaScope của Fox ra mắt với The Robe (1953), dùng ống anamorphic nén hình; các hãng khác chuyển sang 1.85:1 bằng cách che bớt khung. Các định dạng 70mm như Todd-AO và Super Panavision mang tới những phim sử thi như Lawrence of Arabia.\n\nTừ cuối thế kỷ 20, 16:9 trở thành chuẩn truyền hình và màn hình, và 1.85:1 cùng 2.39:1 vẫn là hai chuẩn rạp chính. Thế kỷ 21 chứng kiến sự trở lại của các tỉ lệ hẹp như 1.37:1 hay 1:1 trong phim nghệ thuật, phim đổi tỉ lệ giữa chừng như của [[christopher-nolan|Christopher Nolan]] và [[wes-anderson|Wes Anderson]], và video dọc 9:16 của điện thoại.',
  milestones: [
    { year: 'đầu 1890s', text: 'Phim 35mm với khung 1.33:1 ra đời ở phòng thí nghiệm Edison.' },
    { year: '1932', text: 'Viện Hàn lâm Mỹ chuẩn hoá Academy ratio 1.37:1 cho phim nói.' },
    { year: '1953', text: 'The Robe ra mắt CinemaScope, mở đầu kỷ nguyên màn ảnh rộng anamorphic.' },
    { year: '1962', text: 'Lawrence of Arabia trên phim 70mm, biểu tượng của sử thi màn ảnh rộng.' },
    { year: '2008', text: 'The Dark Knight đưa máy IMAX vào cảnh quay chính, đổi tỉ lệ giữa phim.' },
    { year: '2014', text: 'Mommy và The Grand Budapest Hotel biến việc thay đổi tỉ lệ thành công cụ kể chuyện.' },
  ],
  artistry:
    'Tỉ lệ khung là quyết định thẩm mỹ đầu tiên và sâu nhất của một bộ phim, vì mọi bố cục đều nằm trong nó. Màn ảnh rộng ban đầu bị nghi ngờ: trong Contempt (1963) của Godard, đạo diễn Fritz Lang đóng vai chính mình và mỉa rằng CinemaScope chỉ hợp để quay rắn và đám tang. Nhưng các bậc thầy như David Lean, Sergio Leone, Akira Kurosawa đã chứng minh khung rộng có thể chứa cả phong cảnh lẫn tâm lý.\n\nNgày nay khi mọi tỉ lệ đều dễ thực hiện bằng kỹ thuật số, lựa chọn tỉ lệ trở thành một phát biểu. Khung hẹp trở lại để chống lại thói quen "trông điện ảnh" bằng dải đen. Giới hạn là sự tuỳ tiện: đổi tỉ lệ chỉ để gây chú ý dễ thành mánh, và những phim dùng hay nhất đều gắn tỉ lệ với cấu trúc truyện hoặc trạng thái nhân vật.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['awe', 'isolation', 'nostalgia', 'elegance'],
  related: [
    { id: 'anamorphic-lens', note: 'Ống anamorphic là cách truyền thống để quay khung 2.39:1, kèm bokeh oval và lóe sáng ngang đặc trưng.' },
    { id: 'negative-space', note: 'Khung rộng tạo nhiều khoảng trống hai bên, công cụ để diễn tả cô đơn và khoảng cách.' },
    { id: 'center-framing', note: 'Khung hẹp và vuông hợp với bố cục trung tâm, khung rộng mở ra khả năng đặt nhân vật ở hai đầu.' },
    { id: 'extreme-wide-shot', note: 'Màn ảnh rộng là môi trường tự nhiên của toàn cảnh cực rộng, phong cảnh sử thi.' },
    { id: 'headroom-lead-room', note: 'Tỉ lệ khung quyết định lượng khoảng trống phía trên và phía trước nhân vật.' },
  ],
  references: [
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Side by Side', year: 2012, kind: 'film' },
    { title: 'Aspect ratio (image)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Aspect_ratio_(image)' },
  ],
} satisfies Technique;
