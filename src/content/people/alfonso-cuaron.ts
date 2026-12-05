import type { Person } from '../types';

export default {
  id: 'alfonso-cuaron',
  name: 'Alfonso Cuarón',
  roles: ['director'],
  born: 1961,
  country: 'Mexico',
  tagline: 'Giữ máy chạy không cắt giữa hỗn loạn, để lịch sử diễn ra ở hậu cảnh trong khi nhân vật chỉ cố sống sót ở tiền cảnh.',
  summary:
    'Alfonso Cuarón thuộc thế hệ đạo diễn Mexico bước ra thế giới từ thập niên 1990, và là người gắn tên mình với [[long-take|cú máy dài]] của điện ảnh đương đại. Cùng quay phim [[emmanuel-lubezki|Emmanuel Lubezki]], người bạn từ thời học điện ảnh ở Mexico City, ông phát triển một lối quay trong đó máy không cắt, bám theo nhân vật qua không gian thật bằng ống kính góc rộng, và để mọi thứ xảy ra trong thời gian thực.\n\nĐiểm riêng của Cuarón là máy quay có ý chí riêng. Trong Y tu mamá también (2001), máy thỉnh thoảng bỏ mặc ba nhân vật chính để đi vào gian bếp sau một quán ăn hay nhìn theo một chốt chặn bên đường; trong Children of Men (2006), xã hội sụp đổ nằm ở hậu cảnh và rìa khung, không ai dừng lại giải thích. Nhân vật và môi trường được coi trọng ngang nhau, nên ông chuộng cỡ cảnh rộng, [[deep-focus|nét sâu]] và hiếm khi cắt vào cận.\n\nSau Gravity (2013), nơi cú máy dài được dựng lại trong không gian kỹ thuật số, ông tự cầm máy cho Roma (2018): đen trắng, máy số khổ lớn 65mm, đặt trên chân và lia ngang rất chậm qua ngôi nhà tuổi thơ. Hai phim mang về cho ông hai giải Oscar đạo diễn, và Roma thêm giải Oscar quay phim.',
  signature: [
    'Cú máy dài giữa hỗn loạn: cảnh phục kích trong xe ở Children of Men dài khoảng bốn phút, máy xoay trọn vòng trong khoang xe nhờ một giàn điều khiển từ xa và chiếc xe được chế lại để diễn viên cúi né đường máy.',
    'Máy quay rời nhân vật: trong Y tu mamá también, máy bỏ bàn ăn của ba nhân vật chính để đi vào gian bếp phía sau quán, hoặc nhìn theo cảnh sát chặn xe bên đường, kéo cả đất nước Mexico vào một phim đường trường về tuổi mới lớn.',
    'Lịch sử ở hậu cảnh: Roma đặt cô giúp việc Cleo trong một cửa hàng nội thất ở tiền cảnh, còn vụ đàn áp sinh viên năm 1971 nổ ra ngoài phố, nhìn qua ô cửa sổ phía sau, tất cả trong cùng một khung nét sâu.',
    'Lia ngang chậm trên chân máy: Roma thay cú máy bám nhân vật bằng những cú pan dài quét qua các phòng trong nhà, máy đứng một chỗ như một người quan sát kiên nhẫn, không chen vào.',
    'Co giãn giữa khách quan và chủ quan: Gravity mở đầu bằng một cú máy dài hơn mười phút đi từ toàn cảnh Trái Đất vào cận cảnh các phi hành gia; về sau máy tiến sát rồi chui hẳn vào trong mũ để thành góc nhìn của nhân vật mà không cắt.',
    'Âm thanh theo điểm nghe: Gravity bỏ tiếng nổ trong chân không, chỉ giữ những âm truyền qua tiếp xúc với bộ đồ, tiếng thở và tiếng bộ đàm, nên thảm hoạ diễn ra gần như im lặng.',
  ],
  techniques: [
    {
      id: 'long-take',
      note: 'Dùng để giữ khán giả trong thời gian thực của nhân vật, không có cú cắt nào để thở. Độ dài tăng dần qua từng phim, từ Y tu mamá también đến Gravity.',
    },
    {
      id: 'invisible-cut',
      note: 'Các cú máy dài của Children of Men và Gravity được nối từ nhiều đoạn quay, mối nối giấu trong chuyển động máy, vật che khung hoặc xử lý kỹ thuật số.',
    },
    {
      id: 'wide-angle-lens',
      note: 'Ống góc rộng đặt gần diễn viên giữ được cả người lẫn môi trường trong một khung, đúng với quan niệm nhân vật không tách khỏi bối cảnh xã hội.',
    },
    {
      id: 'deep-focus',
      note: 'Roma khép khẩu để tiền cảnh, trung cảnh và hậu cảnh cùng nét, cho phép nhiều lớp hành động diễn ra đồng thời.',
    },
    {
      id: 'pan',
      note: 'Trong Roma, những cú lia ngang chậm trên chân máy, có khi xoay trọn vòng quanh căn phòng, thay cho cắt dựng khi giới thiệu không gian ngôi nhà.',
    },
    {
      id: 'black-and-white',
      note: 'Roma quay đen trắng kỹ thuật số độ phân giải cao, sắc nét và sạch hạt, cố ý khác với đen trắng hoài cổ của phim nhựa cũ.',
    },
    {
      id: 'tracking-shot',
      note: 'Cú máy trượt ngang theo Cleo lội ra biển ở cuối Roma, sóng cao dần quanh cô, cho thấy một chuyển động máy đơn giản có thể gánh trọn cao trào.',
    },
    {
      id: 'voice-over',
      note: 'Y tu mamá también dùng người dẫn chuyện toàn tri; mỗi lần giọng này cất lên, âm thanh hiện trường tắt hẳn, tạo khoảng lùi để nói về số phận và bối cảnh của các nhân vật.',
    },
  ],
  keyFilms: [
    {
      film: 'Y tu mamá también',
      year: 2001,
      director: 'Alfonso Cuarón',
      note: 'Phim đường trường quay cầm tay bằng ánh sáng tự nhiên, phần lớn là cú máy dài, máy thường xuyên rời nhân vật để nhìn sang đời sống bên đường. Quay phim: Emmanuel Lubezki.',
    },
    {
      film: 'Harry Potter and the Prisoner of Azkaban',
      year: 2004,
      director: 'Alfonso Cuarón',
      note: 'Đưa cú máy dài và ống góc rộng vào một loạt phim thương mại: máy đi xuyên qua mặt gương trong lớp học của thầy Lupin và qua bộ máy đồng hồ của lâu đài. Quay phim: Michael Seresin.',
    },
    {
      film: 'Children of Men',
      year: 2006,
      director: 'Alfonso Cuarón',
      note: 'Ba cú máy dài nổi tiếng: vụ nổ quán cà phê mở đầu, cảnh phục kích trong xe, và trận đánh ở Bexhill nơi máu bắn lên ống kính mà máy vẫn chạy tiếp. Quay phim: Emmanuel Lubezki.',
    },
    {
      film: 'Gravity',
      year: 2013,
      director: 'Alfonso Cuarón',
      note: 'Diễn viên được quay trong một buồng ghép từ các tấm LED chiếu hình môi trường, để ánh sáng trên mặt khớp với không gian dựng bằng máy tính. Quay phim: Emmanuel Lubezki.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      note: 'Cuarón tự làm quay phim: đen trắng, máy số khổ lớn, pan chậm và cỡ cảnh rộng, âm thanh vòm dày đặc tiếng phố. Ông là đạo diễn đầu tiên thắng Oscar quay phim cho chính phim mình.',
    },
  ],
  schools: [],
  references: [
    { title: 'Alfonso Cuarón', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Alfonso_Cuar%C3%B3n' },
    {
      title: 'Children of Men',
      kind: 'wiki',
      url: 'https://en.wikipedia.org/wiki/Children_of_Men',
      note: 'Mục sản xuất mô tả cách thực hiện các cú máy dài.',
    },
    {
      title: 'Road to Roma',
      year: 2020,
      kind: 'film',
      note: 'Phim tài liệu hậu trường, Cuarón giải thích từng lựa chọn hình ảnh và âm thanh của Roma.',
    },
  ],
} satisfies Person;
