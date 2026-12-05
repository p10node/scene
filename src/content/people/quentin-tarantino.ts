import type { Person } from '../types';

export default {
  id: 'quentin-tarantino',
  name: 'Quentin Tarantino',
  roles: ['director'],
  born: 1963,
  country: 'Mỹ',
  tagline:
    'Dựng phim như người phối đĩa: cú máy nhìn lên từ cốp xe, thoại dài trước cơn bão bạo lực, trình tự thời gian bị xáo lại thành từng chương.',
  summary:
    'Quentin Tarantino học điện ảnh bằng cách xem phim, từng làm nhân viên một cửa hàng cho thuê băng video ở Manhattan Beach, California. Reservoir Dogs (1992) và Pulp Fiction (1994), phim đoạt Cành cọ Vàng, đưa ông thành gương mặt tiêu biểu của điện ảnh độc lập Mỹ thập niên 1990: thoại dài, giọng điệu vừa hài vừa tàn bạo, cấu trúc kể phi tuyến chia chương.\n\nPhim của Tarantino là một tấm khảm trích dẫn: phim hạng B, phim võ thuật Hồng Kông, phim samurai, spaghetti western của [[sergio-leone|Sergio Leone]], phim của [[jean-luc-godard|Godard]], hãng sản xuất của ông thậm chí mượn tên Band of Outsiders (Bande à part) để đặt là A Band Apart. Âm nhạc có sẵn được chọn kỹ như một phần kịch bản, và ông hay đặt bài hát vui tai cạnh bạo lực theo lối [[contrapuntal-sound|âm thanh đối nghịch]]. Nhà dựng phim Sally Menke làm mọi phim của ông từ Reservoir Dogs tới Inglourious Basterds (2009), kéo những cảnh đối thoại tới khi căng như dây đàn.\n\nTừ Kill Bill (2003) trở đi, ông cộng tác với nhà quay phim [[robert-richardson|Robert Richardson]] và ngày càng đẩy về phía phim nhựa khổ lớn: The Hateful Eight (2015) quay bằng Ultra Panavision 70 với tỉ lệ khung 2,76:1 và được chiếu kèm bản roadshow 70mm. Ông là một trong những người bảo vệ phim nhựa quyết liệt nhất Hollywood và sở hữu rạp New Beverly Cinema ở Los Angeles, nơi chuyên chiếu phim nhựa 35mm.',
  signature: [
    'Cú máy từ cốp xe: Reservoir Dogs, Pulp Fiction và Jackie Brown đều có cảnh nhìn lên từ trong cốp ô tô, các nhân vật cúi xuống nhìn vào máy như nhìn nạn nhân hay món hàng.',
    'Thoại dài như ngòi nổ: chương mở đầu Inglourious Basterds, viên đại tá SS Hans Landa tra hỏi người nông dân Pháp quanh bàn ăn gần hai mươi phút trước khi tiếng súng nổ, căng thẳng tích tụ qua từng ly sữa, từng tẩu thuốc.',
    'Máy quay quay mặt đi: trong Reservoir Dogs, khi Mr. Blonde cắt tai viên cảnh sát theo bài "Stuck in the Middle with You", máy lia sang một khoảng tường trống, để tiếng nhạc và tiếng thét làm phần việc còn lại.',
    'Thời gian bị xáo trộn: Pulp Fiction chia nhiều câu chuyện đan xen và kết thúc ở một thời điểm sớm hơn, nên nhân vật đã chết giữa phim lại xuất hiện ở đoạn cuối.',
    'Đổi định dạng giữa trận: trận chiến ở Nhà Lá Xanh (House of Blue Leaves) trong Kill Bill: Vol. 1 chuyển sang đen trắng giữa chừng rồi sang bóng đen trên nền xanh, vừa nhại phim võ thuật vừa né mức kiểm duyệt máu me.',
    'Màn hình chia đôi: trong Kill Bill: Vol. 1, Elle Driver vừa huýt sáo vừa đi dọc hành lang bệnh viện ở một nửa khung trong khi nửa kia là Cô dâu nằm hôn mê, gợi nhớ lối dùng của De Palma.',
  ],
  techniques: [
    {
      id: 'trunk-shot',
      note: 'Gần như là chữ ký riêng: máy đặt trong cốp xe nhìn lên, các nhân vật đứng thành hàng ngược sáng phía trên như đang phán xử thứ nằm trong cốp.',
    },
    {
      id: 'contrapuntal-sound',
      note: 'Bài pop thập niên 1970 vui tai phủ lên cảnh tra tấn trong Reservoir Dogs là ví dụ được trích dẫn nhiều nhất của âm thanh đối nghịch.',
    },
    {
      id: 'split-screen',
      note: 'Cảnh Elle Driver ở bệnh viện trong Kill Bill: Vol. 1 chia đôi khung để hồi hộp đến từ việc khán giả thấy cả mối đe doạ lẫn nạn nhân.',
    },
    {
      id: 'crash-zoom',
      note: 'Zoom giật kiểu phim võ thuật Hồng Kông và spaghetti western thập niên 1970 trong Kill Bill và Django Unchained.',
    },
    {
      id: 'long-take',
      note: 'Cú máy dài theo Cô dâu bước vào Nhà Lá Xanh trong Kill Bill: Vol. 1, bay qua các tầng và theo nhiều nhân vật khác nhau trước trận chiến.',
    },
    {
      id: 'tracking-shot',
      note: 'Mở đầu Jackie Brown, máy trượt ngang theo Jackie đứng trên băng chuyền sân bay, gợi lại cảnh mở đầu The Graduate.',
    },
    {
      id: 'aspect-ratio',
      note: 'The Hateful Eight dùng khổ Ultra Panavision 70 cực rộng 2,76:1 cho phần lớn câu chuyện diễn ra trong một quán trọ kín, giữ nhiều nhân vật cùng lúc trong khung.',
    },
    {
      id: 'black-and-white',
      note: 'Chuyển sang đen trắng giữa trận đánh trong Kill Bill: Vol. 1, vừa là trích dẫn phong cách vừa là cách giảm cường độ máu me.',
    },
  ],
  keyFilms: [
    {
      film: 'Reservoir Dogs',
      year: 1992,
      note: 'Quay phim Andrzej Sekuła. Vụ cướp không bao giờ được chiếu, chỉ có trước và sau, kể qua các đoạn hồi tưởng của từng nhân vật.',
    },
    {
      film: 'Pulp Fiction',
      year: 1994,
      note: 'Quay phim Andrzej Sekuła, dựng phim Sally Menke. Cấu trúc phi tuyến, thoại dài và nhạc surf rock; đoạt Cành cọ Vàng.',
    },
    {
      film: 'Jackie Brown',
      year: 1997,
      note: 'Quay phim Guillermo Navarro. Vụ trao tiền ở trung tâm thương mại được kể lại từ góc nhìn của nhiều nhân vật khác nhau.',
    },
    {
      film: 'Kill Bill: Vol. 1',
      year: 2003,
      note: 'Quay phim Robert Richardson. Đoạn hoạt hình anime, màn hình chia đôi, trận chiến chuyển đen trắng và zoom giật kiểu phim võ thuật.',
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      note: 'Quay phim Robert Richardson, dựng phim Sally Menke. Năm chương với những cảnh đối thoại kéo dài thành hồi hộp thuần tuý.',
    },
    {
      film: 'The Hateful Eight',
      year: 2015,
      note: 'Quay phim Robert Richardson. Ultra Panavision 70 cho một câu chuyện gần như trong một căn phòng; nhạc Ennio Morricone đoạt Oscar.',
    },
    {
      film: 'Once Upon a Time in Hollywood',
      year: 2019,
      note: 'Quay phim Robert Richardson. Hollywood năm 1969 dựng lại trên phim nhựa, viết lại lịch sử vụ án nhà Manson theo lối Inglourious Basterds.',
    },
  ],
  schools: [],
  references: [
    { title: 'Quentin Tarantino: Interviews', author: 'Gerald Peary (biên tập)', year: 1998, kind: 'book' },
    {
      title: 'Cinema Speculation',
      author: 'Quentin Tarantino',
      year: 2022,
      kind: 'book',
      note: 'Tiểu luận của Tarantino về các phim Mỹ thập niên 1970 đã định hình gu điện ảnh của ông.',
    },
    { title: 'Quentin Tarantino', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Quentin_Tarantino' },
  ],
} satisfies Person;
