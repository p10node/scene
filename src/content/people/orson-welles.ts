import type { Person } from '../types';

export default {
  id: 'orson-welles',
  name: 'Orson Welles',
  roles: ['director'],
  born: 1915,
  died: 1985,
  country: 'Mỹ',
  tagline:
    'Dồn cả sân khấu vào một khung hình: nét sâu từ tiền cảnh tới hậu cảnh, máy đặt sát sàn, trần nhà đè xuống nhân vật.',
  summary:
    'Orson Welles đến Hollywood năm 24 tuổi từ sân khấu và phát thanh, và với Citizen Kane (1941) ông gom gần như mọi khả năng biểu đạt của điện ảnh thời đó vào một bộ phim. Làm việc cùng nhà quay phim [[gregg-toland|Gregg Toland]], ông dùng [[deep-focus|nét sâu]] để giữ ba lớp hành động cùng rõ trong một khung, đặt máy thấp tới mức phải khoét sàn trường quay, và để trần nhà lọt vào hình, điều phim trường quay thời ấy thường tránh vì trần là chỗ treo đèn và micro.\n\nTư duy hình ảnh của Welles là tư duy của người dàn dựng sân khấu có thêm ống kính góc rộng. Thay vì cắt giữa các cận cảnh, ông để diễn viên di chuyển giữa tiền cảnh và hậu cảnh trong những [[long-take|cú máy dài]]; quan hệ quyền lực hiện ra qua kích thước tương đối của họ trong khung. André Bazin coi lối dàn cảnh này là một bước tiến về chủ nghĩa hiện thực: khán giả được tự chọn nhìn vào đâu. Từ kinh nghiệm làm radio, ông đem tới thoại chồng lên nhau và các cú chuyển cảnh bằng âm thanh.\n\nSau Kane, Welles phần lớn làm phim trong thiếu thốn và bị hãng can thiệp, nhưng phong cách càng táo bạo: ống kính 18,5mm và cú cần cẩu mở đầu Touch of Evil (1958), mê cung gương của The Lady from Shanghai (1947), trận đánh dựng từ những mảnh ngắn trong Chimes at Midnight (1965). Ông vừa thuộc về [[classical-hollywood|Hollywood cổ điển]], vừa là hình mẫu đầu tiên của đạo diễn tác giả chống lại nó.',
  signature: [
    'Nét sâu ba lớp: trong Citizen Kane, cậu bé Kane chơi tuyết ngoài cửa sổ ở hậu cảnh trong lúc mẹ ký giấy giao cậu đi ở tiền cảnh. Cả hai lớp cùng nét nên số phận đứa trẻ được định đoạt ngay trước mắt người xem.',
    'Góc thấp thấy trần: máy đặt sát sàn, có cảnh phải khoét sàn trường quay như cuộc cãi vã giữa Kane và Leland sau thất bại bầu cử; trần bằng vải muslin vừa lọt hình vừa giấu micro phía trên.',
    'Cú máy dài bằng cần cẩu: Touch of Evil mở đầu bằng một cảnh quay hơn ba phút, đi từ quả bom hẹn giờ, bay qua mái nhà, theo chiếc xe và đôi vợ chồng đi bộ qua biên giới cho tới tiếng nổ.',
    'Ống kính góc rộng áp sát: tiêu cự 18,5mm trong Touch of Evil làm gương mặt phình ra, hành lang dài thêm và mọi chuyển động theo trục sâu trông nhanh hơn thật.',
    'Chuyển cảnh bằng âm thanh: trong Citizen Kane, một câu nói bắt đầu ở cảnh này và kết thúc ở cảnh khác cách nhiều năm, thường được gọi là lightning mix, kế thừa trực tiếp từ kỹ thuật kịch truyền thanh.',
    'Nén thời gian bằng dựng: trường đoạn bữa sáng trong Citizen Kane kể cả một cuộc hôn nhân tan rã qua vài đoạn ngắn nối bằng lia nhanh, bàn ăn dài dần và hai vợ chồng ngồi xa nhau dần.',
  ],
  techniques: [
    {
      id: 'deep-focus',
      note: 'Cùng Gregg Toland dùng ống góc rộng, khép khẩu sâu, phim nhạy và đèn hồ quang mạnh để mọi lớp trong khung cùng nét; một số cảnh thực ra được ghép quang học.',
    },
    {
      id: 'low-angle',
      note: 'Góc thấp gần như là vị trí máy mặc định trong Citizen Kane, khiến nhân vật vừa đồ sộ vừa bị trần nhà đè nén.',
    },
    {
      id: 'long-take',
      note: 'Ưa quay trọn cảnh trong một cú máy có dàn dựng phức tạp, từ buổi khiêu vũ trong The Magnificent Ambersons tới cảnh thẩm vấn trong căn hộ ở Touch of Evil.',
    },
    {
      id: 'crane-shot',
      note: 'Cần cẩu là công cụ kể chuyện: máy trèo qua biển hiệu và chui qua giếng trời hộp đêm trong Citizen Kane, bay trên các mái nhà trong Touch of Evil.',
    },
    {
      id: 'wide-angle-lens',
      note: 'Dùng ống góc rộng hơn hẳn chuẩn Hollywood đương thời để phóng đại chiều sâu và làm méo gương mặt ở cự ly gần.',
    },
    {
      id: 'depth-staging',
      note: 'Sắp diễn viên theo trục sâu thay vì dàn ngang; ai ở tiền cảnh, ai nhỏ lại ở hậu cảnh chính là sơ đồ quyền lực của cảnh.',
    },
    {
      id: 'mirror-shot',
      note: 'Cảnh đấu súng trong nhà gương của The Lady from Shanghai nhân bản nhân vật thành vô số ảnh phản chiếu rồi bắn vỡ từng cái.',
    },
    {
      id: 'sound-bridge',
      note: 'Âm thanh dẫn trước hoặc kéo dài qua cú cắt để nối các mốc thời gian cách xa nhau trong Citizen Kane.',
    },
  ],
  keyFilms: [
    {
      film: 'Citizen Kane',
      year: 1941,
      note: 'Quay phim Gregg Toland. Nét sâu, góc thấp thấy trần, cấu trúc hồi tưởng qua nhiều người kể và phần âm thanh kiểu radio khiến phim thành giáo trình của nhiều thế hệ.',
    },
    {
      film: 'The Magnificent Ambersons',
      year: 1942,
      note: 'Quay phim Stanley Cortez. Những cú máy dài trong dinh thự và lời dẫn của chính Welles; bản phim bị hãng RKO cắt ngắn và quay lại đoạn kết.',
    },
    {
      film: 'The Lady from Shanghai',
      year: 1947,
      note: 'Phim noir với trường đoạn nhà gương ở đoạn kết, một trong những cảnh đấu súng được bắt chước nhiều nhất.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      note: 'Quay phim Russell Metty. Cú cần cẩu mở đầu và ống kính 18,5mm; thường được xem là điểm khép lại thời kỳ film noir cổ điển.',
    },
    {
      film: 'Chimes at Midnight',
      year: 1965,
      note: 'Trận Shrewsbury dựng từ những mảnh ngắn, máy cầm tay và bùn lầy, tiền thân của cách quay chiến trận hỗn loạn về sau.',
    },
    {
      film: 'F for Fake',
      year: 1973,
      note: 'Phim tiểu luận về giả mạo, nơi bàn dựng trở thành nhân vật chính và Welles công khai thao túng người xem bằng cú cắt.',
    },
  ],
  schools: ['classical-hollywood', 'film-noir'],
  references: [
    { title: 'This Is Orson Welles', author: 'Orson Welles & Peter Bogdanovich', year: 1992, kind: 'book' },
    { title: 'The Making of Citizen Kane', author: 'Robert L. Carringer', year: 1985, kind: 'book' },
    {
      title: 'What Is Cinema?',
      author: 'André Bazin',
      kind: 'book',
      note: 'Các tiểu luận về nét sâu và dàn cảnh theo chiều sâu lấy Welles làm ví dụ trung tâm.',
    },
    { title: 'Orson Welles', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Orson_Welles' },
  ],
} satisfies Person;
