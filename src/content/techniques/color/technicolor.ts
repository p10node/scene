import type { Technique } from '../../types';

export default {
  id: 'technicolor',
  category: 'color',
  name: 'Technicolor',
  nameVi: 'Technicolor (phim màu ba dải)',
  aliases: ['Three-strip Technicolor', 'Process 4', 'Dye transfer', 'Glorious Technicolor', 'Màu Technicolor'],
  tagline: 'Ba cuộn phim đen trắng sau một lăng kính, ép lại bằng thuốc nhuộm: màu đỏ, lục, lam đậm như kẹo của Hollywood cổ điển.',
  definition:
    'Technicolor là tên một công ty và chuỗi quy trình phim màu, nổi tiếng nhất là quy trình ba dải (three-strip, Process 4) thống trị phim màu Hollywood từ giữa thập niên 1930 tới giữa thập niên 1950. Máy quay Technicolor dùng lăng kính tách ánh sáng thành ba bản ghi đỏ, lục, lam trên ba cuộn phim đen trắng riêng. Ở phòng lab, mỗi bản ghi được làm thành một khuôn in (matrix) thấm thuốc nhuộm cyan, magenta hoặc vàng rồi ép lần lượt lên phim chiếu, gọi là in chuyển thuốc nhuộm (dye transfer).\n\nKết quả là màu bão hoà, đậm, bền theo thời gian, khác với sắc màu dịu và dễ phai của phim màu một dải như Eastmancolor sau này. Ngày nay, "Technicolor look" chỉ một phong cách: màu cơ bản rực rỡ, da hồng ấm, đỏ sâu, vùng tối dày, thường được tái tạo bằng [[color-grading]] thay vì quy trình gốc.',
  purpose: [
    'Biến màu thành cảnh tượng: thời kỳ đầu, màu là lý do để mua vé, nên nhạc kịch, phim phiêu lưu và cổ trang dùng Technicolor để thế giới trông đẹp hơn đời thực.',
    'Tách thế giới mơ khỏi thế giới thực: màu bão hoà mang chất cổ tích, lý tưởng hoá, hợp với giấc mơ, huyền thoại và nhạc kịch.',
    'Định hướng cảm xúc bằng những mảng màu lớn: một chiếc váy đỏ, một bầu trời cam được thiết kế như điểm nhấn kịch tính chứ không phải màu ngẫu nhiên.',
    'Gợi lại điện ảnh cổ điển: ngày nay, mô phỏng Technicolor là cách nhanh nhất để đưa khán giả về Hollywood thập niên 1940–1950.',
  ],
  whenToUse: [
    'Nhạc kịch, cổ tích, phim kỳ ảo cần một thế giới rực rỡ, phi thực.',
    'Phim lấy bối cảnh Hollywood hoặc thập niên 1930–1950, muốn hình ảnh mang chính chất liệu của thời đó.',
    'Đoạn chuyển từ một thế giới đen trắng hay nhạt màu sang một thế giới mơ ước.',
    'Melodrama muốn cảm xúc được phóng đại qua phục trang, bối cảnh và ánh sáng.',
    'Không hợp với phim cần chất tư liệu, hiện thực thô ráp: độ bão hoà kiểu Technicolor khiến cảnh phim trông như dàn dựng.',
  ],
  howTo: [
    'Nghiên cứu bản tham chiếu đúng: chọn bản phục chế từ phim in dye transfer hoặc âm bản gốc, không lấy bản truyền hình hay DVD cũ đã phai. Ghi lại đặc điểm: đỏ và lục đậm, da hồng ấm, vùng tối dày nhưng vẫn giữ màu.',
    'Thiết kế màu từ tiền kỳ như ê-kíp Technicolor từng làm: chọn vài mảng màu chủ đạo cho mỗi cảnh, không để phông nền tranh chú ý với phục trang nhân vật chính, lập bảng màu chung cho bối cảnh, phục trang và trang điểm.',
    'Chiếu sáng theo tinh thần thời đó: key light rõ hướng, fill đủ để vùng tối không chìm, mức sáng chung cao. Quy trình ba dải cần rất nhiều ánh sáng nên phim Technicolor cổ điển hiếm khi tối như phim đen trắng cùng thời.',
    'Grading theo nguyên lý ba bản ghi: tách hình thành ba kênh R, G, B, xử lý như ba bản tách màu rồi trộn lại bằng ma trận, thay vì chỉ tăng saturation. Plugin mô phỏng có thể là điểm xuất phát, nhưng nên dựng node riêng để kiểm soát từng kênh.',
    'Với kiểu hai dải của thập niên 1920: chỉ giữ dải đỏ cam và xanh lơ lục, đẩy các màu xanh lam thuần sang xanh ngọc, vì quy trình hai màu không tái tạo được xanh lam thật.',
    'Bảo vệ tông da trước tiên: độ bão hoà cao dễ làm da đỏ hoặc cam gắt. Cô lập vùng da bằng qualifier, rồi mới đẩy màu của bối cảnh và phục trang.',
    'Kiểm tra trên đúng thiết bị trình chiếu, máy chiếu DCI-P3 hoặc màn hình đã hiệu chuẩn, vì màu bão hoà dễ vượt gam màu và bị cắt khi xuất bản.',
  ],
  pitfalls: [
    'Chỉ kéo saturation lên tối đa: màu loè loẹt, da cam, không có sự phân tầng dày dặn của bản in dye transfer. Làm việc theo từng kênh và từng vùng màu.',
    'Lấy bản tham chiếu sai: nhiều bản phát hành cũ của phim Technicolor đã bị chỉnh màu hoặc phai. Dùng bản phục chế có nguồn rõ ràng.',
    'Phục trang và bối cảnh không được thiết kế cho màu đậm: grading không thể biến một bảng màu lộn xộn thành bố cục Technicolor có chủ đích.',
    'Dùng cho câu chuyện cần hiện thực: màu cổ tích làm cảnh bạo lực hay xã hội trông giả và mất sức nặng.',
  ],
  specs: [
    { label: 'Máy quay ba dải', value: 'Lăng kính tách màu, ba cuộn phim đen trắng chạy đồng thời' },
    { label: 'In bản chiếu', value: 'Dye transfer: ba matrix cyan, magenta, vàng ép lần lượt lên phim' },
    { label: 'Giai đoạn quay ba dải', value: 'Từ 1932 tới giữa thập niên 1950' },
    { label: 'Mô phỏng hiện đại', value: 'Grading tách kênh RGB, LUT mô phỏng, bảo vệ tông da' },
  ],
  variants: [
    {
      name: 'Process 1 (1917)',
      text: 'Hai màu theo nguyên lý cộng, cần máy chiếu đặc biệt có hai ống kính lọc màu. Chỉ dùng cho The Gulf Between (1917) rồi bị bỏ vì quá phức tạp.',
    },
    {
      name: 'Process 2 (1922)',
      text: 'Hai màu theo nguyên lý trừ: hai lớp phim nhuộm đỏ cam và xanh lục được dán vào nhau. The Toll of the Sea (1922) là phim truyện tiêu biểu.',
    },
    {
      name: 'Process 3 (1928)',
      text: 'Vẫn hai màu nhưng in bằng dye transfer trên một lớp phim, bền và rẻ hơn. Dùng cho nhiều phim ca nhạc đầu thời phim nói.',
    },
    {
      name: 'Process 4, ba dải (1932)',
      text: 'Ba bản ghi đỏ, lục, lam cho dải màu đầy đủ. Mở đầu bằng phim hoạt hình Flowers and Trees của Disney, rồi tới phim truyện Becky Sharp (1935).',
    },
    {
      name: 'Dye transfer từ âm bản màu',
      text: 'Từ giữa thập niên 1950, phim quay trên âm bản màu một dải nhưng vẫn in bản chiếu bằng dye transfer của Technicolor, giữ độ đậm và độ bền của màu.',
    },
    {
      name: 'Mô phỏng số',
      text: 'Grading tái tạo đặc điểm của quy trình hai dải hoặc ba dải, như phần đầu và phần sau của The Aviator (2004).',
    },
  ],
  examples: [
    {
      film: 'Flowers and Trees',
      year: 1932,
      director: 'Burt Gillett',
      scene:
        'Phim ngắn hoạt hình Silly Symphonies của Disney: cây cối và hoa trong rừng sống động như nhân vật, chuyển từ sắc xanh tươi sang ánh lửa đỏ khi một đám cháy bùng lên.',
      why: 'Phim đầu tiên dùng Technicolor ba dải và là phim đầu tiên đoạt Oscar phim hoạt hình ngắn. Disney đã dừng bản đen trắng đang làm dở để chuyển sang màu, và chứng minh màu có thể là chính điểm hút khách.',
    },
    {
      film: 'The Wizard of Oz',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Quay phim: Harold Rosson',
      scene:
        'Dorothy mở cánh cửa ngôi nhà vừa rơi xuống xứ Oz. Phần Kansas trước đó in màu nâu sepia; qua khung cửa, xứ Munchkin hiện ra trong Technicolor ba dải với hoa, nước và con đường gạch vàng rực rỡ.',
      why: 'Màu trở thành chính câu chuyện: thế giới mơ ước được định nghĩa bằng việc nó có màu. Đôi giày, vốn bằng bạc trong tiểu thuyết, được đổi thành màu đỏ ruby để tận dụng sức mạnh của Technicolor.',
    },
    {
      film: 'Gone with the Wind',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Quay phim: Ernest Haller, Ray Rennahan',
      scene:
        'Cuối phần một, Scarlett đứng trên cánh đồng ở Tara, bóng đen in trên nền trời hoàng hôn đỏ cam khi cô thề sẽ không bao giờ phải chịu đói nữa.',
      why: 'Bầu trời được tô đậm như tranh sơn dầu, biến khoảnh khắc của nhân vật thành biểu tượng. Phim mang về giải Oscar quay phim màu cho Haller và Rennahan.',
    },
    {
      film: 'The Red Shoes',
      year: 1948,
      director: 'Michael Powell, Emeric Pressburger',
      craft: 'Quay phim: Jack Cardiff',
      scene:
        'Màn ballet dài gần 17 phút giữa phim: Vicky múa trong đôi giày đỏ qua những phông cảnh vẽ biến đổi liên tục, từ hội chợ sang phố đêm rồi tới một khoảng không siêu thực.',
      why: 'Cardiff dùng màu như hội hoạ để đưa khán giả vào tâm trí nhân vật đang bị nghệ thuật nuốt chửng. Bộ phim Anh cho thấy Technicolor không chỉ là màu đẹp mà là công cụ biểu hiện.',
    },
    {
      film: 'The Aviator',
      year: 2004,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Phần đầu phim, những năm Howard Hughes làm phim cuối thập niên 1920, được grading mô phỏng Technicolor hai dải: màu chỉ còn đỏ cam và xanh lơ lục, gần như không có xanh lam thật. Khi câu chuyện sang giữa thập niên 1930, hình chuyển sang vẻ ngoài ba dải.',
      why: 'Scorsese dùng lịch sử công nghệ màu làm đồng hồ thời gian: khán giả cảm nhận năm tháng trôi qua qua chính chất liệu của những bộ phim Hughes từng xem và làm.',
    },
  ],
  history:
    'Công ty Technicolor được Herbert Kalmus, Daniel Comstock và W. Burton Wescott thành lập năm 1915; chữ "Tech" nhắc tới Học viện Công nghệ Massachusetts (MIT), nơi Kalmus và Comstock theo học. Các quy trình hai màu thập niên 1920 cho sắc đỏ cam và xanh lục khá đẹp nhưng không tái tạo được xanh lam, nên Hollywood chủ yếu dùng chúng cho một số phim ca nhạc, phim cổ trang hoặc vài đoạn màu chen trong phim đen trắng.\n\nBước ngoặt là máy quay ba dải năm 1932. Walt Disney giữ quyền dùng độc quyền cho phim hoạt hình trong một thời gian, và Flowers and Trees (1932) trở thành phim ba dải đầu tiên; phim ngắn người đóng La Cucaracha (1934) và phim truyện Becky Sharp (1935) theo sau. Máy quay to, nặng, cần lượng ánh sáng rất lớn và phải thuê kèm kỹ thuật viên của hãng. Mỗi phim còn có một "tư vấn màu", nổi tiếng nhất là Natalie Kalmus, người giám sát bảng màu của bối cảnh và phục trang. Năm 1939, The Wizard of Oz và Gone with the Wind mở ra thời hoàng kim.\n\nNăm 1950, Kodak giới thiệu Eastmancolor, phim màu một dải dùng được với máy quay thông thường. Máy ba dải bị bỏ dần vào giữa thập niên 1950, nhưng Technicolor vẫn in bản chiếu bằng dye transfer thêm khoảng hai thập niên; giới lưu trữ đánh giá cao những bản in này vì bền màu, trong khi nhiều phim in trên phim màu một dải cùng thời đã phai sang hồng. Ngày nay "Technicolor" chủ yếu là một chuẩn thẩm mỹ được tái tạo bằng grading số, như trong The Aviator (2004) của [[martin-scorsese|Martin Scorsese]].',
  milestones: [
    { year: '1915', text: 'Herbert Kalmus, Daniel Comstock và W. Burton Wescott thành lập công ty Technicolor.' },
    { year: '1922', text: 'The Toll of the Sea dùng quy trình hai màu trừ, một trong những phim truyện màu đầu tiên của Hollywood.' },
    { year: '1932', text: 'Flowers and Trees của Disney là phim đầu tiên dùng Technicolor ba dải.' },
    { year: '1935', text: 'Becky Sharp trở thành phim truyện đầu tiên quay hoàn toàn bằng Technicolor ba dải.' },
    { year: '1939', text: 'The Wizard of Oz và Gone with the Wind đưa Technicolor lên đỉnh cao.' },
    { year: '1950', text: 'Kodak giới thiệu Eastmancolor một dải, bắt đầu đẩy máy quay ba dải ra khỏi trường quay.' },
    { year: '2004', text: 'The Aviator mô phỏng bằng grading số cả Technicolor hai dải lẫn ba dải.' },
  ],
  artistry:
    'Technicolor ba dải là một trong những đỉnh cao kỹ thuật của điện ảnh cổ điển, và sự kiểm soát của nó vừa là sức mạnh vừa là giới hạn. Bộ phận tư vấn màu của hãng thường đòi bảng màu hài hoà, tránh những mảng màu tranh nhau, nên nhiều phim Technicolor Hollywood mang một vẻ đẹp chuẩn mực và an toàn. Những nghệ sĩ dùng nó táo bạo nhất lại thường làm việc ngoài khuôn khổ ấy: Powell, Pressburger và Jack Cardiff ở Anh biến màu thành biểu hiện nội tâm trong Black Narcissus và The Red Shoes.\n\nMàu Technicolor giờ là biểu tượng của sự lộng lẫy và hoài niệm, nên khi mô phỏng, nó dễ thành trò hoá trang thị giác. Giá trị của nó không nằm ở độ bão hoà mà ở kỷ luật thiết kế đi kèm: mỗi mảng màu trên khung đều được chọn. Các đạo diễn như Scorsese dùng nó hiệu quả nhất khi màu mang thông tin về thời gian và thế giới nhân vật, chứ không chỉ là một lớp sơn cổ điển.',
  ratings: { difficulty: 4, impact: 4, ubiquity: 2, cost: 4 },
  moods: ['dreamlike', 'nostalgia', 'elegance', 'romance'],
  related: [
    { id: 'black-and-white', note: 'Chuẩn mực mà Technicolor thách thức; The Wizard of Oz đặt hai thế giới cạnh nhau.' },
    { id: 'color-grading', note: 'Công cụ hiện đại để tái tạo chất màu Technicolor khi quy trình gốc đã ngừng.' },
    { id: 'color-symbolism', note: 'Bảng màu được kiểm soát chặt của Technicolor là nền cho các mã màu có chủ đích.' },
    { id: 'complementary-color', note: 'Các cặp đỏ và lục, cam và lam thường được phối để màu bão hoà làm nổi bật nhau.' },
    { id: 'high-key-lighting', note: 'Lối chiếu sáng sáng, đều mà quy trình ba dải đòi hỏi.' },
    { id: 'bleach-bypass', note: 'Hướng ngược lại: giữ bạc để rút bớt màu, thay vì đẩy màu đậm lên.' },
  ],
  references: [
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Lịch sử kỹ thuật, có phần về các quy trình màu.' },
    { title: 'Glorious Technicolor: The Movies\' Magic Rainbow', author: 'Fred E. Basten', year: 1980, kind: 'book' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu về lịch sử nghề quay phim, có phần về thời Technicolor.' },
    { title: 'Technicolor', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Technicolor' },
  ],
} satisfies Technique;
