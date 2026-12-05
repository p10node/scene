import type { Person } from '../types';

export default {
  id: 'roger-deakins',
  name: 'Roger Deakins',
  roles: ['cinematographer'],
  born: 1949,
  country: 'Anh',
  tagline:
    'Một nguồn sáng lớn, có lý do, và máy đặt đúng chỗ: hình ảnh đẹp tới mức người xem quên rằng nó đã được dựng lên.',
  summary:
    'Roger Deakins (sinh năm 1949 tại Torquay, Anh) học nhiếp ảnh, theo học National Film and Television School và làm phim tài liệu trước khi chuyển sang phim truyện đầu thập niên 1980. Ông là nhà quay phim lâu năm của anh em Coen từ Barton Fink (1991) tới Hail, Caesar! (2016), quay The Shawshank Redemption (1994), rồi gắn bó với [[denis-villeneuve|Denis Villeneuve]] và Sam Mendes. Sau 13 lần đề cử không thắng, ông nhận giải Oscar với Blade Runner 2049 (2017), rồi giải thứ hai với 1917 (2019).\n\nPhong cách của Deakins là sự tiết chế: ít đèn, thường một nguồn mềm lớn đặt cao hoặc ngoài cửa sổ, ánh sáng luôn có [[motivated-lighting|lý do trong bối cảnh]]. Ông tự vận hành máy trong phần lớn sự nghiệp, ưa tiêu cự vừa phải và bố cục rõ ràng, để ánh sáng và vị trí máy kể chuyện thay vì chuyển động phô diễn. Nhiều hình ảnh đáng nhớ nhất của ông là [[silhouette|bóng đen]] trên nền trời hoặc nền ánh sáng màu, từ Skyfall (2012) tới Sicario (2015).\n\nDeakins cũng đi đầu trong chuyển đổi công nghệ: O Brother, Where Art Thou? (2000) thường được ghi nhận là phim truyện người đóng đầu tiên được [[color-grading|xử lý màu]] toàn bộ bằng digital intermediate, và từ In Time (2011) ông chuyển sang máy quay số ARRI Alexa. Ông làm cố vấn hình ảnh cho các phim hoạt hình như WALL-E (2008) và How to Train Your Dragon (2010), và được phong tước hiệp sĩ năm 2021.',
  signature: [
    'Nguồn mềm lớn đặt cao: nội cảnh thường sáng từ một khối sáng rộng ngoài cửa sổ hoặc trên trần, gương mặt mềm và có hướng, tương phản cao mà vẫn tự nhiên, như các nội cảnh của No Country for Old Men (2007) và Prisoners (2013).',
    'Bóng đen trên nền trời: trong Sicario (2015), toán đặc nhiệm đi xuống bóng tối trên nền trời chạng vạng, chỉ còn đường viền người và súng; trong Skyfall (2012), trận đánh ở toà nhà Thượng Hải diễn ra dưới dạng bóng đen trước màn hình quảng cáo đổi màu.',
    'Đèn nguồn trong khung làm chủ đạo: vụ cướp tàu đêm trong The Assassination of Jesse James by the Coward Robert Ford (2007) được chiếu sáng bởi đèn pha của đoàn tàu xuyên qua hàng cây và hơi nước.',
    'Ánh sáng như kiến trúc: trụ sở của Wallace trong Blade Runner 2049 (2017) phủ những vệt phản chiếu mặt nước chuyển động trên tường, còn Las Vegas chìm trong một màu cam đặc như bụi.',
    'Cú máy liền mạch: 1917 (2019) được thiết kế để trông như hai cú máy liên tục, máy chuyền giữa Steadicam, cần cẩu, xe và người vận hành chạy bộ, đoàn phim phải chờ trời nhiều mây để ánh sáng khớp giữa các đoạn.',
    'Màu sắc làm ở hậu kỳ: trong O Brother, Where Art Thou? (2000), cánh đồng xanh mùa hè ở Mississippi được chuyển thành màu vàng úa như ảnh cũ bằng digital intermediate.',
  ],
  techniques: [
    {
      id: 'motivated-lighting',
      note: 'Mỗi nguồn sáng đều có lý do trong bối cảnh, thường là cửa sổ, đèn trần hay đèn bàn; đèn của ông khuếch đại nguồn đó chứ không thêm nguồn mới.',
    },
    {
      id: 'silhouette',
      note: 'Dùng bóng đen trên nền trời chạng vạng hoặc nền sáng màu để giản lược nhân vật thành hình khối, như Sicario và Skyfall.',
    },
    {
      id: 'practical-lighting',
      note: 'Đèn pha tàu hoả, đèn bàn, đèn neon trong khung thường là nguồn chính của cảnh, như vụ cướp tàu trong The Assassination of Jesse James.',
    },
    {
      id: 'hard-vs-soft-light',
      note: 'Ưa nguồn mềm lớn, thường dội hoặc khuếch tán qua vải, để gương mặt tự nhiên và diễn viên di chuyển tự do mà không ra khỏi ánh sáng.',
    },
    {
      id: 'magic-hour',
      note: 'Cảnh xâm nhập đường hầm trong Sicario bắt đầu ở cuối giờ chạng vạng, tận dụng chút sáng cuối trên nền trời để tạo bóng đen.',
    },
    {
      id: 'color-grading',
      note: 'O Brother, Where Art Thou? mở đường cho digital intermediate trong phim truyện, biến xử lý màu thành một khâu sáng tác.',
    },
    {
      id: 'long-take',
      note: '1917 nối các đoạn quay dài thành hai cú máy liên tục, đòi hỏi tập dượt và đo đường đi của máy tới từng mét.',
    },
  ],
  keyFilms: [
    {
      film: 'The Shawshank Redemption',
      year: 1994,
      director: 'Frank Darabont',
      note: 'Đề cử Oscar. Nhà tù quay tại Ohio State Reformatory với ánh sáng tiết chế; cảnh Andy dưới mưa sau khi vượt ngục thành một trong những hình ảnh được nhắc lại nhiều nhất.',
    },
    {
      film: 'Fargo',
      year: 1996,
      director: 'Joel Coen và Ethan Coen',
      note: 'Tuyết trắng xoá đường chân trời, nhân vật như lạc giữa một trang giấy trắng.',
    },
    {
      film: 'O Brother, Where Art Thou?',
      year: 2000,
      director: 'Joel Coen và Ethan Coen',
      note: 'Xử lý màu toàn bộ bằng digital intermediate, chuyển miền Nam nước Mỹ xanh mướt thành tông vàng nâu của ảnh cũ.',
    },
    {
      film: 'The Assassination of Jesse James by the Coward Robert Ford',
      year: 2007,
      director: 'Andrew Dominik',
      note: 'Thảo nguyên, nắng chiều và mép hình nhoè như ảnh cũ; vụ cướp tàu chỉ được chiếu bằng đèn pha đoàn tàu.',
    },
    {
      film: 'Skyfall',
      year: 2012,
      director: 'Sam Mendes',
      note: 'Trận đánh trong bóng đen ở Thượng Hải và ngôi nhà Skyfall bốc cháy giữa đêm sương mù Scotland.',
    },
    {
      film: 'Blade Runner 2049',
      year: 2017,
      director: 'Denis Villeneuve',
      note: 'Giải Oscar đầu tiên. Las Vegas cam đặc, Los Angeles mưa xám và ánh nước phản chiếu trong trụ sở Wallace.',
    },
    {
      film: '1917',
      year: 2019,
      director: 'Sam Mendes',
      note: 'Giải Oscar thứ hai. Cả phim được thiết kế như hai cú máy liền, máy đi qua chiến hào, đồng cỏ và thị trấn đổ nát.',
    },
  ],
  schools: [],
  references: [
    { title: 'Roger Deakins', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Roger_Deakins' },
    {
      title: 'Byways',
      author: 'Roger Deakins',
      year: 2021,
      kind: 'book',
      note: 'Tuyển tập ảnh đen trắng ông chụp trong nhiều thập kỷ, cho thấy con mắt bố cục của ông ngoài điện ảnh.',
    },
  ],
} satisfies Person;
