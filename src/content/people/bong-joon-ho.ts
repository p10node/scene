import type { Person } from '../types';

export default {
  id: 'bong-joon-ho',
  name: 'Bong Joon-ho',
  roles: ['director'],
  born: 1969,
  country: 'Hàn Quốc',
  tagline: 'Vẽ storyboard từng khung trước khi quay, rồi dùng cầu thang, ô cửa và độ cao để nói chuyện giai cấp.',
  summary:
    'Bong Joon-ho là gương mặt quốc tế nhất của thế hệ đạo diễn Hàn Quốc nổi lên quanh năm 2000, thường được xếp vào [[korean-new-wave|Làn sóng mới Hàn Quốc]]. Phim ông mượn vỏ thể loại, trinh thám ở Memories of Murder (2003), quái vật ở The Host (2006), viễn tưởng ở Snowpiercer (2013), rồi bẻ giọng điệu ngay giữa cảnh: hài chen vào bi kịch, bạo lực chen vào hài. Parasite (2019) thắng Cành cọ vàng và là phim không nói tiếng Anh đầu tiên đoạt Oscar Phim hay nhất.\n\nVề nghề, Bong nổi tiếng vì tự vẽ storyboard chi tiết cho toàn bộ phim và quay rất sát bản vẽ đó. Ông hầu như không quay phủ nhiều góc để tính sau, nên mỗi khung hình đã mang sẵn vị trí của nó trong bản dựng. Cách làm này đòi hỏi bố cục và [[depth-staging|dàn cảnh theo chiều sâu]] chính xác: nhiều nhân vật cùng hoạt động ở các lớp khác nhau trong một khung rộng.\n\nKhông gian trong phim ông luôn có nghĩa xã hội. Parasite xếp các gia đình theo trục dọc, từ biệt thự trên đồi xuống căn bán hầm rồi hầm trú ẩn dưới lòng đất; Snowpiercer xếp giai cấp theo trục ngang của đoàn tàu, cuộc nổi dậy đi từ đuôi lên đầu. Người xem hiểu trật tự xã hội qua hướng di chuyển của nhân vật trước khi nghe lời thoại nào.',
  signature: [
    'Storyboard là bản dựng: Bong tự vẽ từng khung cho cả phim và quay gần như đúng số cú máy đã vẽ, rất ít quay phủ; bộ storyboard của Parasite sau này được in thành sách.',
    'Trục dọc giai cấp: trong Parasite, gia đình họ Kim phải leo dốc, leo cầu thang để lên nhà họ Park, và trong đêm mưa họ chạy xuống mãi qua các bậc thang, đường hầm, cùng dòng nước lũ đổ về căn bán hầm.',
    'Dàn cảnh tập thể trong khung rộng: cảnh hiện trường trên cánh đồng ở Memories of Murder là một cú máy dài, thanh tra chạy theo quát tháo trong khi dân làng, trẻ con và máy cày xoá sạch dấu vết; sự bất lực của cả cuộc điều tra nằm trong một khung.',
    'Bẻ giọng điệu giữa cảnh: The Host cho quái vật tấn công bờ sông Hàn giữa ban ngày trong những khung hình rộng, rồi biến cảnh gia đình khóc tang thành một màn hài hình thể.',
    'Montage theo nhạc: trường đoạn gia đình Kim gài bẫy bà quản gia bằng quả đào trong Parasite gồm hàng chục cú máy ngắn, cắt qua lại giữa lúc tập thoại và lúc thực hiện, dựng theo nhạc dàn dây và có cả quay chậm.',
    'Ánh nhìn vào ống kính: Memories of Murder kết thúc khi cựu thanh tra do Song Kang-ho đóng quay mặt nhìn thẳng vào máy, như tìm kẻ sát nhân trong hàng ghế khán giả.',
  ],
  techniques: [
    {
      id: 'depth-staging',
      note: 'Xếp nhân vật thành nhiều lớp trong khung rộng để hài và bi cùng tồn tại trong một hình, khán giả tự chọn nhìn vào đâu.',
    },
    {
      id: 'long-take',
      note: 'Dùng cho các cảnh tập thể hỗn loạn, tiêu biểu là hiện trường vụ án ngoài đồng trong Memories of Murder, nơi mọi sai sót xảy ra liền nhau không có cú cắt che.',
    },
    {
      id: 'direct-address',
      note: 'Dùng rất hiếm và đúng một chỗ: cái nhìn vào ống kính ở cuối Memories of Murder chuyển câu hỏi của bộ phim sang cho khán giả.',
    },
    {
      id: 'montage',
      note: 'Trường đoạn quả đào trong Parasite nén cả một âm mưu nhiều ngày vào vài phút, nhịp cắt bám sát nhạc.',
    },
    {
      id: 'frame-within-frame',
      note: 'Parasite liên tục đóng khung nhân vật bằng cửa kính và ô cửa sổ: ô cửa ngang sát mặt đường của căn bán hầm đối lại vách kính lớn nhìn ra vườn của biệt thự.',
    },
    {
      id: 'cross-cutting',
      note: 'Cắt qua lại giữa kế hoạch và việc thực hiện, hoặc giữa tầng trên và tầng dưới của ngôi nhà, để hai thế giới va nhau bằng dựng phim.',
    },
    {
      id: 'wide-shot',
      note: 'Ưu tiên khung rộng nhiều người thay vì cắt vào cận, kể cả ở những khoảnh khắc cao trào, để giữ quan hệ giữa các nhân vật và không gian.',
    },
  ],
  keyFilms: [
    {
      film: 'Memories of Murder',
      year: 2003,
      director: 'Bong Joon-ho',
      note: 'Phim trinh thám không có lời giải, dựa trên loạt án mạng có thật ở Hwaseong. Cánh đồng lúa, đường hầm và mưa trở thành mô-típ hình ảnh. Quay phim: Kim Hyung-koo.',
    },
    {
      film: 'The Host',
      year: 2006,
      director: 'Bong Joon-ho',
      note: 'Phim quái vật cho con quái vật lộ diện ngay từ đầu, giữa ban ngày, và dành phần còn lại cho một gia đình vụng về. Quay phim: Kim Hyung-koo.',
    },
    {
      film: 'Mother',
      year: 2009,
      director: 'Bong Joon-ho',
      note: 'Mở và kết bằng cảnh người mẹ nhảy múa: một mình giữa đồng cỏ, rồi giữa những người mẹ khác trên xe buýt ngược nắng chiều. Quay phim: Hong Kyung-pyo.',
    },
    {
      film: 'Snowpiercer',
      year: 2013,
      director: 'Bong Joon-ho',
      note: 'Cả phim là một chuyển động theo trục ngang: nhân vật tiến dần từ đuôi lên đầu tàu, mỗi toa một thế giới và một bảng màu. Quay phim: Hong Kyung-pyo.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      note: 'Kiến trúc ngôi nhà được thiết kế theo storyboard: cầu thang, vách kính và tầng hầm quyết định ai nhìn thấy ai. Quay phim: Hong Kyung-pyo. Dựng phim: Yang Jin-mo.',
    },
  ],
  schools: ['korean-new-wave'],
  references: [
    { title: 'Parasite: A Graphic Novel in Storyboards', author: 'Bong Joon Ho', year: 2020, kind: 'book' },
    {
      title: 'Snowpiercer - Left or Right',
      author: 'Every Frame a Painting (Tony Zhou)',
      year: 2015,
      kind: 'video',
      note: 'Phân tích cách hướng trái, phải của khung hình mang nghĩa lựa chọn trong Snowpiercer.',
    },
    { title: 'Bong Joon-ho', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Bong_Joon-ho' },
    { title: 'Parasite (2019 film)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Parasite_(2019_film)' },
  ],
} satisfies Person;
