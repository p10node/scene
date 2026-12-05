import type { Person } from '../types';

export default {
  id: 'christopher-nolan',
  name: 'Christopher Nolan',
  roles: ['director'],
  born: 1970,
  country: 'Anh / Mỹ',
  tagline: 'Đạo diễn coi thời gian là thứ có thể cắt, đảo và chồng lớp, rồi quay tất cả trên phim nhựa IMAX khổ lớn.',
  summary:
    'Christopher Nolan là trường hợp hiếm của điện ảnh thế kỷ 21: phim kinh phí lớn, khán giả đại chúng, nhưng cấu trúc tự sự lại là phần thử nghiệm nhất. Từ Memento (2000) kể ngược từng đoạn tới Dunkirk (2017) đan ba dòng thời gian dài một tuần, một ngày và một giờ, ông coi thứ tự và tốc độ trôi của thời gian là chất liệu dựng phim chứ không phải điều mặc định. Công cụ chính của ông là [[cross-cutting|dựng song song]]: nhiều tuyến hành động chạy cùng lúc, được nhạc và âm thanh buộc lại thành một nhịp tăng dần.\n\nVề hình ảnh, Nolan trung thành với phim nhựa và khổ phim lớn. The Dark Knight (2008) là phim truyện lớn đầu tiên quay một số trường đoạn bằng máy IMAX 65mm; từ Interstellar (2014) ông làm việc với quay phim [[hoyte-van-hoytema|Hoyte van Hoytema]] và đẩy tỉ lệ cảnh IMAX lên ngày càng cao. Ông ưu tiên làm thật trước ống kính: hành lang xoay của Inception là một bối cảnh quay tròn thật, chiếc xe đầu kéo trong The Dark Knight bị lật thật trên phố Chicago.\n\nNgười phê bình thường chê phim ông lạnh và nặng giải thích bằng thoại. Nhưng ít ai phủ nhận việc ông giữ được cho phim nhựa, màn ảnh khổ lớn và lối kể phi tuyến một chỗ đứng giữa dòng phim thương mại.',
  signature: [
    'Cấu trúc thời gian làm cốt truyện: Memento xen hai tuyến, tuyến màu đi lùi từng cảnh còn tuyến đen trắng đi tới, hai tuyến gặp nhau ở cuối phim; Dunkirk đan ba dòng thời gian một tuần trên bờ, một ngày trên biển, một giờ trên không.',
    'Dựng song song leo thang: cao trào Inception cắt qua lại giữa các tầng giấc mơ, mỗi tầng thời gian trôi chậm hơn tầng trên, nên cú rơi của chiếc xe khỏi cầu ở tầng đầu kéo dài suốt cả trường đoạn.',
    'IMAX 65mm cho phim truyện: từ khoảng nửa giờ cảnh IMAX trong The Dark Knight đến Oppenheimer quay toàn bộ trên phim khổ lớn, gồm cả phim đen trắng 65mm lần đầu được Kodak sản xuất cho máy IMAX.',
    'Hiệu ứng thực hiện trước ống kính: hành lang khách sạn quay tròn trong Inception, cú lật xe đầu kéo trong The Dark Knight, chiếc Boeing 747 thật lao vào nhà kho trong Tenet thay cho mô hình hay hình dựng bằng máy tính.',
    'Âm thanh như đồng hồ đếm ngược: nhạc Hans Zimmer cho Dunkirk dựng trên tiếng tích tắc và hiệu ứng Shepard tone, tạo cảm giác cao độ leo mãi không dứt để giữ áp lực qua cả ba dòng thời gian.',
  ],
  techniques: [
    {
      id: 'cross-cutting',
      note: 'Xương sống của hầu hết phim ông: nhiều tuyến không gian và thời gian chạy song song rồi hội tụ ở cao trào, như các tầng mơ của Inception hay bờ, biển, trời của Dunkirk.',
    },
    {
      id: 'aspect-ratio',
      note: 'Đổi tỉ lệ khung ngay trong phim: cảnh IMAX mở cao tới 1.43:1 trên màn IMAX, cảnh còn lại ở khổ rộng hơn. Khung hình cao lên báo hiệu trường đoạn quy mô lớn.',
    },
    {
      id: 'reverse-motion',
      note: 'Memento mở đầu bằng một cảnh chiếu ngược, tấm ảnh Polaroid mờ dần thay vì hiện hình. Tenet dựng cả cơ chế hành động trên việc người và vật chuyển động ngược trong cùng khung với người đi xuôi.',
    },
    {
      id: 'black-and-white',
      note: 'Dùng đen trắng để tách tuyến kể: tuyến đi tới trong Memento, và tuyến xoay quanh Lewis Strauss trong Oppenheimer.',
    },
    {
      id: 'aerial-shot',
      note: 'Dunkirk gắn máy IMAX lên máy bay thật để quay không chiến trên eo biển, giữ đường chân trời và mặt nước thật trong khung thay cho phông xanh.',
    },
    {
      id: 'handheld',
      note: 'Cùng Hoyte van Hoytema đưa máy IMAX lên vai cho các cảnh trong khoang tàu của Interstellar và trên bãi biển Dunkirk, điều trước đó hiếm ai làm vì máy nặng và ồn.',
    },
  ],
  keyFilms: [
    {
      film: 'Memento',
      year: 2000,
      director: 'Christopher Nolan',
      note: 'Phim kể ngược theo trí nhớ ngắn hạn của nhân vật: khán giả cũng thiếu thông tin về điều vừa xảy ra như anh ta. Quay phim: Wally Pfister.',
    },
    {
      film: 'The Dark Knight',
      year: 2008,
      director: 'Christopher Nolan',
      note: 'Lần đầu một phim truyện lớn quay nhiều trường đoạn bằng máy IMAX, mở màn bằng vụ cướp ngân hàng. Quay phim: Wally Pfister.',
    },
    {
      film: 'Inception',
      year: 2010,
      director: 'Christopher Nolan',
      note: 'Dựng song song qua nhiều tầng giấc mơ với tốc độ thời gian khác nhau; cảnh đánh nhau trong hành lang xoay được quay trên bối cảnh quay tròn thật.',
    },
    {
      film: 'Interstellar',
      year: 2014,
      director: 'Christopher Nolan',
      note: 'Phim đầu tiên với Hoyte van Hoytema. Hình ảnh không gian được chiếu lên màn lớn ngoài cửa sổ tàu ngay trên phim trường thay cho phông xanh, để ánh sáng thật hắt lên diễn viên.',
    },
    {
      film: 'Dunkirk',
      year: 2017,
      director: 'Christopher Nolan',
      note: 'Ba dòng thời gian, rất ít thoại, phần lớn quay bằng IMAX 65mm. Dựng phim: Lee Smith.',
    },
    {
      film: 'Oppenheimer',
      year: 2023,
      director: 'Christopher Nolan',
      note: 'Tuyến màu theo góc nhìn chủ quan của Oppenheimer, tuyến đen trắng theo Strauss; khung IMAX được dùng cho cận cảnh gương mặt nhiều ngang với cảnh rộng. Dựng phim: Jennifer Lame.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'The Nolan Variations: The Movies, Mysteries, and Marvels of Christopher Nolan',
      author: 'Tom Shone',
      year: 2020,
      kind: 'book',
    },
    {
      title: 'Side by Side',
      author: 'Christopher Kenneally',
      year: 2012,
      kind: 'film',
      note: 'Phim tài liệu về chuyển đổi từ phim nhựa sang kỹ thuật số; Nolan là một trong những tiếng nói bảo vệ phim nhựa.',
    },
    { title: 'Christopher Nolan', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Christopher_Nolan' },
  ],
} satisfies Person;
