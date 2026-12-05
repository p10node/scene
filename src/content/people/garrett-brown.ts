import type { Person } from '../types';

export default {
  id: 'garrett-brown',
  name: 'Garrett Brown',
  roles: ['inventor', 'cinematographer'],
  born: 1942,
  country: 'Mỹ',
  tagline:
    'Người cho máy quay đôi chân: chuyển động mượt như trên ray dolly nhưng đi được lên cầu thang, qua đám đông và dọc hành lang khách sạn.',
  summary:
    'Garrett Brown (sinh năm 1942) là nhà phát minh và người vận hành máy người Mỹ, cha đẻ của [[steadicam|Steadicam]]. Đầu thập niên 1970, ông chế tạo một hệ thống gồm áo đỡ, tay đòn lò xo và cần cân bằng, tách chuyển động của cơ thể người quay khỏi máy, để máy đi theo diễn viên mượt như trên ray mà không cần ray. Thiết bị được Cinema Products Corporation sản xuất dưới tên Steadicam từ giữa thập niên 1970.\n\nĐoạn phim thử của Brown, trong đó có cảnh chạy lên bậc thềm Bảo tàng Nghệ thuật Philadelphia, thuyết phục các nhà làm phim dùng thiết bị mới. Năm 1976, Steadicam xuất hiện trong Bound for Glory của Hal Ashby, Marathon Man và Rocky, nơi Brown tự vận hành máy theo Rocky Balboa chạy lên chính những bậc thềm ấy. Với The Shining (1980) của [[stanley-kubrick|Stanley Kubrick]], ông vận hành những cú máy sát sàn theo chiếc xe ba bánh của Danny qua hành lang khách sạn Overlook và cuộc rượt đuổi trong mê cung.\n\nSteadicam thay đổi ngữ pháp chuyển động máy: những cú [[long-take|máy dài]] đi xuyên nhiều không gian, những cú [[follow-shot|máy bám theo]] nhân vật từ phía sau, chuyển động không cần đặt ray. Brown tiếp tục phát minh Skycam, hệ máy treo trên dây cáp bay phía trên sân vận động, cùng nhiều hệ thống máy cho truyền hình thể thao, và dành nhiều năm đào tạo các thế hệ người vận hành Steadicam.',
  signature: [
    'Bước xuống từ cần cẩu: trong Bound for Glory (1976), Brown đứng trên bệ cần cẩu hạ xuống giữa trại người lao động nhập cư, bước ra và đi tiếp xuyên qua đám đông trong cùng một cú máy, thường được nhắc như màn ra mắt của Steadicam.',
    'Chạy cùng nhân vật: trong Rocky (1976), máy theo Rocky chạy qua đường phố Philadelphia và lên bậc thềm bảo tàng, giữ được nhịp chạy và sự gần gũi của máy cầm tay mà không rung.',
    'Máy sát sàn: trong The Shining (1980), máy ở độ thấp ngang tầm đứa trẻ theo sát chiếc xe ba bánh của Danny, tiếng bánh xe lúc trên thảm lúc trên sàn gỗ, biến hành lang khách sạn thành một mê cung khác.',
    'Quay chậm để giả tốc độ: cho cuộc rượt đuổi bằng xe bay trong Return of the Jedi (1983), Brown đi bộ xuyên rừng gỗ đỏ với Steadicam ở tốc độ khung hình rất thấp, khi chiếu ở 24 fps cây cối lao vụt qua như đang bay.',
    'Máy bay trên dây cáp: Skycam treo máy quay trên hệ cáp điều khiển bằng máy tính, bay trên sân vận động, mở rộng ý tưởng giải phóng máy quay khỏi mặt đất.',
  ],
  techniques: [
    {
      id: 'steadicam',
      note: 'Ông phát minh thiết bị, vận hành nó trong các phim đầu tiên và đào tạo thế hệ người vận hành đầu tiên.',
    },
    {
      id: 'follow-shot',
      note: 'Steadicam biến cú máy đi theo nhân vật từ phía sau qua cửa, cầu thang, hành lang thành một kỹ thuật thông dụng.',
    },
    {
      id: 'tracking-shot',
      note: 'Cho chuyển động mượt như dolly ở những nơi không thể đặt ray: bậc thềm, địa hình gồ ghề, không gian chật.',
    },
    {
      id: 'long-take',
      note: 'Không còn phụ thuộc ray và cần cẩu, máy có thể đi liền qua nhiều phòng, mở đường cho các cú máy dài phức tạp về sau.',
    },
    {
      id: 'ground-level',
      note: 'Những cú máy sát sàn theo Danny trong The Shining cho thấy Steadicam có thể hạ máy xuống rất thấp mà vẫn chuyển động mượt.',
    },
    {
      id: 'crane-shot',
      note: 'Cú máy trong Bound for Glory nối cần cẩu với Steadicam, chuyển từ tầm cao xuống đi bộ giữa đám đông mà không cắt.',
    },
    {
      id: 'handheld',
      note: 'Steadicam giữ sự tự do của máy cầm tay nhưng bỏ đi độ rung, nên hai kỹ thuật cho cảm giác gần như đối lập.',
    },
  ],
  keyFilms: [
    {
      film: 'Bound for Glory',
      year: 1976,
      director: 'Hal Ashby',
      note: 'Phim truyện đầu tiên dùng Steadicam; quay phim Haskell Wexler giành Oscar, với cú máy cần cẩu nối Steadicam giữa trại di dân.',
    },
    {
      film: 'Marathon Man',
      year: 1976,
      director: 'John Schlesinger',
      note: 'Một trong ba phim năm 1976 giới thiệu Steadicam tới khán giả, dùng cho các cảnh chạy và rượt đuổi.',
    },
    {
      film: 'Rocky',
      year: 1976,
      director: 'John G. Avildsen',
      note: 'Brown vận hành Steadicam trong các cảnh chạy tập luyện, kết thúc trên bậc thềm Bảo tàng Nghệ thuật Philadelphia.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      note: 'Những cú máy sát sàn theo chiếc xe ba bánh và cuộc rượt đuổi trong mê cung cây xanh, nơi Steadicam trở thành giọng nói của khách sạn.',
    },
    {
      film: 'Return of the Jedi',
      year: 1983,
      director: 'Richard Marquand',
      note: 'Cảnh nền cho cuộc rượt đuổi bằng xe bay, quay bằng Steadicam ở tốc độ khung hình rất thấp trong rừng gỗ đỏ.',
    },
  ],
  schools: [],
  references: [
    { title: 'Steadicam', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Steadicam' },
    { title: 'Skycam', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Skycam' },
    {
      title: 'The Steadicam Operator\'s Handbook',
      author: 'Jerry Holway & Laurie Hayball',
      kind: 'book',
      note: 'Giáo trình thực hành cho người vận hành Steadicam.',
    },
  ],
} satisfies Person;
