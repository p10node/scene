import type { Person } from '../types';

export default {
  id: 'christopher-doyle',
  name: 'Christopher Doyle',
  roles: ['cinematographer'],
  born: 1952,
  country: 'Úc',
  tagline:
    'Máy cầm tay áp sát, neon bão hoà và chuyển động nhoè: hình ảnh như một cảm xúc vừa thoáng qua đã thành ký ức.',
  summary:
    'Christopher Doyle (sinh năm 1952 tại Sydney) rời Úc làm thuỷ thủ, học tiếng Hoa ở Đài Loan và Hồng Kông, lấy tên Đỗ Khả Phong, và bắt đầu quay phim truyện với That Day, on the Beach (1983) của Edward Yang. Tên tuổi ông gắn với [[wong-kar-wai|Vương Gia Vệ]] qua loạt phim từ Days of Being Wild (1990) tới 2046 (2004), góp phần định hình diện mạo điện ảnh Hồng Kông thập niên 1990.\n\nDoyle làm việc theo trực giác và ứng tác: phim của Vương Gia Vệ thường quay khi kịch bản chưa hoàn chỉnh, và máy của ông phản ứng với diễn viên như một bạn nhảy. Ông dùng [[handheld|máy cầm tay]], ống kính góc rộng áp sát gương mặt, đèn neon và gel màu bão hoà, cùng kỹ thuật [[step-printing|in bước]] khiến đám đông nhoè thành vệt trong khi nhân vật vẫn rõ. Kết quả là một thứ hình ảnh vừa thô vừa lãng mạn, rất dễ nhận ra.\n\nNgoài Hồng Kông, ông quay Hero (2002) của Trương Nghệ Mưu, nơi mỗi phiên bản câu chuyện mang một [[color-symbolism|màu biểu tượng]] riêng, Rabbit-Proof Fence và The Quiet American (2002) của Phillip Noyce, Psycho (1998) và Paranoid Park (2007) của Gus Van Sant. Phong cách của ông được bắt chước rộng rãi trong quảng cáo và video âm nhạc, tới mức nhiều nét từng táo bạo nay đã thành công thức.',
  signature: [
    'In bước tạo vệt nhoè: Chungking Express (1994) và Fallen Angels (1995) quay ở tốc độ khung hình thấp với màn trập chậm rồi lặp khung khi in, khiến đám đông và cảnh rượt đuổi nhoè thành vệt màu trong khi chuyển động trở nên giật cục.',
    'Góc rộng áp sát: Fallen Angels dùng ống kính cực rộng đặt sát mặt diễn viên, làm méo gương mặt và kéo giãn khoảng cách giữa những nhân vật cô đơn trong cùng một khung.',
    'Màu và đen trắng xen kẽ: Happy Together (1997) chuyển qua lại giữa đen trắng và màu bão hoà, có cảnh Hồng Kông lộn ngược như được nhìn từ phía bên kia Trái Đất, nơi hai nhân vật đang sống ở Buenos Aires.',
    'Khung trong khung và chuyển động chậm: In the Mood for Love (2000) nhìn hai nhân vật qua khe cửa, hành lang hẹp, song sắt và gương, lặp lại những đoạn slow-motion họ lướt qua nhau trên cầu thang tới quán mì.',
    'Màu theo phiên bản: Hero (2002) gán cho mỗi phiên bản của câu chuyện một màu trang phục và không gian riêng, đỏ, xanh lam, trắng, xanh lục, để người xem nhận ra ngay lời kể nào đang diễn ra.',
  ],
  techniques: [
    {
      id: 'step-printing',
      note: 'Quay ở tốc độ thấp rồi lặp khung khi in, tạo những vệt nhoè đặc trưng trong Chungking Express và Fallen Angels.',
    },
    {
      id: 'handheld',
      note: 'Máy cầm tay đi theo diễn viên trong những cảnh quay ứng tác, cho cảm giác thành phố chật chội và thời gian trôi gấp.',
    },
    {
      id: 'wide-angle-lens',
      note: 'Ống góc rộng đặt rất gần mặt diễn viên trong Fallen Angels, làm méo gương mặt và đẩy hậu cảnh ra xa.',
    },
    {
      id: 'colored-lighting',
      note: 'Neon, đèn huỳnh quang và gel màu bão hoà của Hồng Kông về đêm được dùng như chất liệu cảm xúc hơn là nguồn sáng thực tế.',
    },
    {
      id: 'slow-motion',
      note: 'In the Mood for Love lặp lại những đoạn slow-motion trên nền nhạc, biến các lần đi mua mì thành nghi thức của khao khát bị kìm nén.',
    },
    {
      id: 'frame-within-frame',
      note: 'Khe cửa, ô kính, hành lang hẹp bao quanh nhân vật trong In the Mood for Love, khiến người xem luôn như đang nhìn trộm.',
    },
    {
      id: 'color-symbolism',
      note: 'Hero tổ chức cả bộ phim quanh các khối màu, mỗi màu ứng với một phiên bản sự thật và một trạng thái cảm xúc.',
    },
  ],
  keyFilms: [
    {
      film: 'Days of Being Wild',
      year: 1990,
      director: 'Wong Kar-wai',
      note: 'Phim đầu tiên với Vương Gia Vệ; Hồng Kông năm 1960 ẩm ướt, nhịp chậm, tông xanh lục và những khoảng lặng dài.',
    },
    {
      film: 'Chungking Express',
      year: 1994,
      director: 'Wong Kar-wai',
      note: 'Quay nhanh trong thời gian Ashes of Time tạm dừng, cùng Andrew Lau; máy cầm tay, in bước và ánh đèn quầy ăn nhanh.',
    },
    {
      film: 'Fallen Angels',
      year: 1995,
      director: 'Wong Kar-wai',
      note: 'Góc rộng cực đoan, đêm neon và in bước; thường được xem như mặt tối của Chungking Express.',
    },
    {
      film: 'Happy Together',
      year: 1997,
      director: 'Wong Kar-wai',
      note: 'Buenos Aires trong đen trắng và màu xen kẽ, thác Iguazu thành hình ảnh của nỗi nhớ và lời hứa dang dở.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      note: 'Quay cùng Mark Lee Ping-bing, người hoàn thành phần còn lại khi Doyle rời đoàn; hành lang hẹp, sườn xám và slow-motion. Đoạt giải Kỹ thuật tại Cannes 2000.',
    },
    {
      film: 'Hero',
      year: 2002,
      director: 'Zhang Yimou',
      note: 'Sử thi võ hiệp với bảng màu chia theo phiên bản câu chuyện, lụa bay và đội quân áo đen trên nền đất vàng.',
    },
  ],
  schools: ['hong-kong-new-wave'],
  references: [
    { title: 'Christopher Doyle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Christopher_Doyle' },
    {
      title: 'Planet Hong Kong: Popular Cinema and the Art of Entertainment',
      author: 'David Bordwell',
      year: 2000,
      kind: 'book',
      note: 'Phân tích điện ảnh Hồng Kông, có phần bàn về phong cách hình ảnh trong phim Vương Gia Vệ.',
    },
    { title: 'In the Mood for Love', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/In_the_Mood_for_Love' },
  ],
} satisfies Person;
