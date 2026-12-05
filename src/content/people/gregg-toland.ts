import type { Person } from '../types';

export default {
  id: 'gregg-toland',
  name: 'Gregg Toland',
  roles: ['cinematographer'],
  born: 1904,
  died: 1948,
  country: 'Mỹ',
  tagline:
    'Ống góc rộng, khẩu khép sâu, phim nhạy và đèn hồ quang: mọi lớp trong khung cùng nét, từ lọ thuốc ở tiền cảnh tới cánh cửa cuối phòng.',
  summary:
    'Gregg Toland vào nghề từ tuổi thiếu niên ở Hollywood, làm phụ quay rồi trở thành nhà quay phim chủ lực của nhà sản xuất Samuel Goldwyn trong thập niên 1930. Ông giành Oscar quay phim đen trắng với Wuthering Heights (1939) của William Wyler và quay The Grapes of Wrath (1940) cho John Ford, nơi những căn nhà tối của gia đình nông dân di cư chỉ có một nguồn sáng nhỏ. Nhưng tên ông gắn mãi với Citizen Kane (1941). Theo lời Welles, chính Toland chủ động đề nghị quay phim đầu tay của [[orson-welles|Orson Welles]], và Welles đáp lại bằng việc đặt tên ông chung một khung với tên mình ở phần danh đề cuối phim.\n\nĐóng góp lớn nhất của Toland là đẩy [[deep-focus|nét sâu]] thành ngôn ngữ kể chuyện. Ông kết hợp ống góc rộng (thường là 24mm), khép khẩu sâu, phim Kodak Super-XX nhạy hơn chuẩn thời đó, ống kính tráng phủ chống loá và đèn hồ quang công suất lớn để giữ nét từ sát ống kính tới cuối phòng. Kết quả là [[depth-staging|dàn cảnh theo chiều sâu]]: tiền cảnh, trung cảnh và hậu cảnh cùng diễn ra một lúc, không cần cú cắt. Một số khung nổi tiếng trong Kane thực ra được tạo bằng phơi sáng kép hoặc ghép quang học, cho thấy nét sâu với Toland là mục tiêu thẩm mỹ chứ không đơn thuần là thủ thuật ống kính.\n\nÔng cũng đưa trần nhà vào khung bằng [[low-angle|góc máy thấp]], dùng ánh sáng ngược và những mảng tối lớn mà [[film-noir|film noir]] thập niên 1940 kế thừa trực tiếp. Sau Kane, Toland trở lại với Wyler trong The Little Foxes (1941) và The Best Years of Our Lives (1946), dùng nét sâu tiết chế hơn nhưng vẫn để nhiều tầng hành động cùng tồn tại trong một khung. André Bazin lấy chính các phim Welles và Wyler do Toland quay làm ví dụ trung tâm cho lý thuyết về hiện thực của dàn cảnh chiều sâu. Toland qua đời vì bệnh tim năm 1948, ở tuổi 44.',
  signature: [
    'Nét sâu bằng khẩu khép: khép khẩu khoảng f/8 tới f/16 với ống góc rộng và phim nhạy, như cảnh mẹ Kane ký giấy trong nhà còn cậu bé chơi tuyết ngoài cửa sổ, cả ba lớp cùng rõ.',
    'Trần nhà trong khung: trần căng vải muslin trong Citizen Kane cho phép đặt máy sát sàn mà vẫn giấu được micro, phá thói quen để trống phía trên phim trường cho đèn và thiết bị.',
    'Tiền cảnh đồ sộ: vật thể và gương mặt sát ống góc rộng trở nên to lớn, đẩy nhân vật phía sau thành nhỏ bé, vẽ sơ đồ quyền lực ngay trong khung mà không cần cú cắt.',
    'Nguồn sáng duy nhất và bóng tối lớn: từ những căn nhà nông dân trong The Grapes of Wrath tới phòng chiếu của các phóng viên ở đầu Citizen Kane, nơi chùm sáng máy chiếu cắt qua những bóng người tối đen.',
    'Nét sâu tiết chế: trong The Best Years of Our Lives, Homer và chú Butch chơi piano ở tiền cảnh trong khi Fred gọi điện trong buồng ở hậu cảnh, còn Al đứng giữa theo dõi cả hai.',
  ],
  techniques: [
    {
      id: 'deep-focus',
      note: 'Kết hợp ống góc rộng, khẩu khép, phim nhạy, ống tráng phủ và đèn hồ quang để mọi lớp trong khung cùng nét; khi quang học không đủ thì dùng ghép hình.',
    },
    {
      id: 'wide-angle-lens',
      note: 'Ống 24mm là lựa chọn quen thuộc trong Citizen Kane, rộng hơn chuẩn Hollywood thời đó, vừa tăng độ sâu trường ảnh vừa phóng đại khoảng cách.',
    },
    {
      id: 'depth-staging',
      note: 'Sắp diễn viên theo trục sâu để nhiều hành động diễn ra song song, khán giả tự chọn nhìn vào đâu.',
    },
    {
      id: 'low-angle',
      note: 'Hạ máy sát hoặc dưới mặt sàn để thấy trần nhà, khiến nhân vật vừa đồ sộ vừa bị không gian đè nén.',
    },
    {
      id: 'low-key-lighting',
      note: 'Những mảng tối lớn và nguồn sáng đơn lẻ trong The Grapes of Wrath và Citizen Kane báo trước tông hình của film noir.',
    },
    {
      id: 'silhouette',
      note: 'Các phóng viên trong phòng chiếu ở đầu Citizen Kane chỉ là bóng đen trước chùm sáng máy chiếu, giấu danh tính để giữ trọng tâm vào bí ẩn Rosebud.',
    },
  ],
  keyFilms: [
    {
      film: 'Wuthering Heights',
      year: 1939,
      director: 'William Wyler',
      note: 'Giải Oscar quay phim đen trắng. Ánh sáng lãng mạn, tương phản mạnh trên đồng hoang và trong ngôi nhà u ám.',
    },
    {
      film: 'The Grapes of Wrath',
      year: 1940,
      director: 'John Ford',
      note: 'Hình ảnh khắc khổ của những gia đình nông dân di cư thời Đại suy thoái, nhiều cảnh nội chỉ có một nguồn sáng yếu.',
    },
    {
      film: 'The Long Voyage Home',
      year: 1940,
      director: 'John Ford',
      note: 'Ánh sáng tương phản cao và chiều sâu trên con tàu buôn, thường được xem là bước thử nghiệm trước Citizen Kane.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      note: 'Nét sâu, góc thấp thấy trần, phơi sáng kép và ánh sáng tương phản; tên Toland chung khung danh đề với Welles.',
    },
    {
      film: 'The Little Foxes',
      year: 1941,
      director: 'William Wyler',
      note: 'Nét sâu trong phòng khách giữ cả gia đình tham lam trong một khung, quan hệ quyền lực hiện ra qua vị trí đứng.',
    },
    {
      film: 'The Best Years of Our Lives',
      year: 1946,
      director: 'William Wyler',
      note: 'Cảnh quán bar với cây piano và buồng điện thoại là ví dụ kinh điển của nét sâu được André Bazin phân tích.',
    },
  ],
  schools: ['classical-hollywood'],
  references: [
    {
      title: 'Realism for Citizen Kane',
      author: 'Gregg Toland',
      year: 1941,
      kind: 'article',
      note: 'Bài viết của chính Toland trên tạp chí American Cinematographer về kỹ thuật quay Citizen Kane.',
    },
    { title: 'The Making of Citizen Kane', author: 'Robert L. Carringer', year: 1985, kind: 'book' },
    {
      title: 'What Is Cinema?',
      author: 'André Bazin',
      kind: 'book',
      note: 'Các tiểu luận về nét sâu lấy Citizen Kane và The Best Years of Our Lives làm ví dụ.',
    },
    { title: 'Gregg Toland', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Gregg_Toland' },
  ],
} satisfies Person;
