import type { Person } from '../types';

export default {
  id: 'brian-de-palma',
  name: 'Brian De Palma',
  roles: ['director'],
  born: 1940,
  country: 'Mỹ',
  tagline:
    'Biến cái nhìn thành nỗi ám ảnh: màn hình chia đôi, ống kính chia nét giữ hai mặt phẳng cùng rõ, máy xoay tròn quanh kẻ đang rình.',
  summary:
    'Brian De Palma bắt đầu bằng những phim độc lập châm biếm ở New York cuối thập niên 1960, trong đó có Greetings (1968) với Robert De Niro, rồi trở thành một trong những đạo diễn nổi bật của [[new-hollywood|Tân Hollywood]] cùng Scorsese, Spielberg, Lucas và Coppola. Từ Sisters (1972), Obsession (1976) tới Dressed to Kill (1980), ông công khai đối thoại với [[alfred-hitchcock|Alfred Hitchcock]], vay mượn cấu trúc, cảnh phim và nỗi ám ảnh nhìn trộm, nhưng đẩy chúng tới mức phô diễn kỹ thuật mà Hitchcock không làm.\n\nVới De Palma, bản thân hành vi nhìn là đề tài. Ông dùng [[split-screen|màn hình chia đôi]] để khán giả theo dõi hai không gian cùng lúc, [[split-diopter|ống kính chia nét]] để một gương mặt sát máy và một chi tiết ở xa cùng sắc nét, và những cú máy dài, quay chậm để kéo một khoảnh khắc thành cả trường đoạn. Máy quay của ông thường đứng ở vị trí kẻ rình mò, buộc khán giả đồng loã với cái nhìn ấy.\n\nCác phim thương mại như Scarface (1983), The Untouchables (1987) và Mission: Impossible (1996) cho thấy bộ kỹ thuật ấy có thể phục vụ đại chúng, trong khi Blow Out (1981) thường được xem là đỉnh cao cá nhân: một người làm âm thanh phim hạng B dựng lại từ băng ghi âm và ảnh chụp một vụ tai nạn mà thực chất là ám sát. Phim tài liệu De Palma (2015) của Noah Baumbach và Jake Paltrow là lời tự thuật dài của ông về từng tác phẩm.',
  signature: [
    'Màn hình chia đôi: trong Carrie, đêm dạ hội vỡ thành hai nửa khung, một bên là gương mặt Carrie, bên kia là cảnh hỗn loạn cô gây ra; Sisters dùng màn hình chia đôi để kể một vụ giết người từ hai phía cùng lúc.',
    'Ống kính chia nét: trong Blow Out, Carrie và nhiều phim khác, split diopter giữ một gương mặt ở tiền cảnh và một chi tiết ở hậu cảnh cùng nét, hai nửa khung ngăn cách bởi một dải nhoè mờ.',
    'Máy xoay tròn: trong Blow Out, khi Jack phát hiện mọi cuộn băng bị xoá, máy lia 360 độ liên tục nhiều vòng quanh phòng thu theo cơn hoảng loạn của anh; ở dạ hội trong Carrie, máy xoay quanh Carrie và Tommy khi họ khiêu vũ.',
    'Quay chậm kéo giãn cao trào: trường đoạn ga Union Station trong The Untouchables, gợi lại bậc thang Odessa của Battleship Potemkin, quay chậm chiếc xe nôi lăn xuống bậc thềm giữa làn đạn.',
    'Cú máy dài không lời: trường đoạn bảo tàng trong Dressed to Kill kéo dài nhiều phút gần như không thoại, máy theo người phụ nữ và người đàn ông lạ qua các phòng tranh chỉ bằng ánh mắt và bước chân.',
    'Góc nhìn kẻ rình: Blow Out mở đầu bằng một phim kinh dị hạng B trong phim, máy quay theo góc nhìn kẻ sát nhân lén nhìn qua cửa sổ ký túc xá, nhại chính thể loại slasher.',
  ],
  techniques: [
    {
      id: 'split-screen',
      note: 'Công cụ quen thuộc từ Sisters, Carrie tới Dressed to Kill: hai nửa khung cho khán giả thấy cùng lúc người nhìn và điều bị nhìn.',
    },
    {
      id: 'split-diopter',
      note: 'Có lẽ là đạo diễn gắn với split diopter nhất: hai mặt phẳng cách xa nhau cùng nét, tạo chiều sâu bất thường và căng thẳng giữa tiền cảnh với hậu cảnh.',
    },
    {
      id: 'arc-shot',
      note: 'Máy xoay vòng quanh nhân vật, từ cặp đôi khiêu vũ trong Carrie tới cú lia 360 độ nhiều vòng trong phòng thu ở Blow Out.',
    },
    {
      id: 'slow-motion',
      note: 'Quay chậm để kéo dài cao trào, như dạ hội trong Carrie và cuộc đấu súng trên bậc thang ga tàu trong The Untouchables.',
    },
    {
      id: 'long-take',
      note: 'Cú máy dài phô diễn: mở đầu Snake Eyes là một cú máy kéo dài nhiều phút theo nhân vật qua sòng bạc và đấu trường, các cú cắt được giấu kín.',
    },
    {
      id: 'point-of-view',
      note: 'Góc nhìn của kẻ rình rập, như đoạn phim trong phim mở đầu Blow Out, đặt khán giả vào vị trí đồng loã với kẻ nhìn trộm.',
    },
  ],
  keyFilms: [
    {
      film: 'Sisters',
      year: 1972,
      note: 'Nhạc Bernard Herrmann. Màn hình chia đôi lần đầu thành công cụ kể chuyện chính, mở đầu cuộc đối thoại công khai với Hitchcock.',
    },
    {
      film: 'Carrie',
      year: 1976,
      note: 'Quay phim Mario Tosi. Chuyển thể Stephen King; dạ hội với quay chậm, máy xoay tròn và màn hình chia đôi khi Carrie trả thù.',
    },
    {
      film: 'Dressed to Kill',
      year: 1980,
      note: 'Quay phim Ralf D. Bode. Trường đoạn bảo tàng không lời và những lớp nhìn trộm chồng lên nhau.',
    },
    {
      film: 'Blow Out',
      year: 1981,
      note: 'Quay phim Vilmos Zsigmond. Người làm âm thanh dựng lại một vụ án từ băng ghi âm; cú lia 360 độ trong phòng thu và đoạn kết dưới pháo hoa.',
    },
    {
      film: 'Scarface',
      year: 1983,
      note: 'Quay phim John A. Alonzo. Câu chuyện trùm ma tuý ở Miami với phong cách thừa mứa, màu sắc và bạo lực đẩy tới cực điểm.',
    },
    {
      film: 'The Untouchables',
      year: 1987,
      note: 'Quay phim Stephen H. Burum. Trường đoạn ga tàu quay chậm gợi lại bậc thang Odessa trong Battleship Potemkin.',
    },
    {
      film: 'Mission: Impossible',
      year: 1996,
      note: 'Quay phim Stephen H. Burum. Cảnh đột nhập phòng máy chủ CIA ở Langley gần như im lặng, Tom Cruise treo lơ lửng trên dây cáp.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    { title: 'De Palma', author: 'Noah Baumbach & Jake Paltrow', year: 2015, kind: 'film' },
    { title: 'The De Palma Cut', author: 'Laurent Bouzereau', year: 1988, kind: 'book' },
    { title: 'Brian De Palma', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Brian_De_Palma' },
  ],
} satisfies Person;
