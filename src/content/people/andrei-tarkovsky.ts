import type { Person } from '../types';

export default {
  id: 'andrei-tarkovsky',
  name: 'Andrei Tarkovsky',
  roles: ['director'],
  born: 1932,
  died: 1986,
  country: 'Liên Xô',
  tagline:
    'Điêu khắc bằng thời gian: cú máy dài trôi chậm qua mưa, lửa, gió và nước, để khán giả cảm nhận từng giây trôi trong khung hình.',
  summary:
    'Andrei Tarkovsky làm bảy phim truyện trong hơn hai mươi năm, năm phim ở Liên Xô dưới sự kiểm duyệt gắt gao, hai phim cuối ở Ý và Thụy Điển. Ông coi công việc của đạo diễn là điêu khắc thời gian: lấy một khối thời gian thực rồi gọt bỏ phần thừa, giữ lại nhịp điệu bên trong cú máy. Vì thế phim ông dựa vào [[long-take|cú máy dài]] và chuyển động máy chậm hơn là vào nhịp dựng, và ông phê phán lối [[soviet-montage|dựng phim Xô viết]] coi nghĩa sinh ra từ va chạm giữa các cảnh.\n\nHình ảnh của Tarkovsky xoay quanh các nguyên tố: mưa rơi trong nhà, gió rạp qua cánh đồng, nước đọng trên đồ vật bỏ quên, lửa thiêu một ngôi nhà. Máy quay thường [[dolly-in|tiến]] hoặc trượt ngang rất chậm, để một chi tiết nhỏ dần chiếm lấy khung hình. Ông xen đen trắng, sepia và màu không theo quy ước quá khứ, hiện tại mà theo trạng thái tinh thần, như khi các nhân vật của Stalker bước vào Vùng thì hình chuyển từ sepia sang màu.\n\nÔng mất năm 1986 tại Paris khi đang sống lưu vong. Ảnh hưởng của ông thấm vào thế hệ [[slow-cinema|điện ảnh chậm]] và những đạo diễn như Aleksandr Sokurov hay Nuri Bilge Ceylan; Lars von Trier đề tặng Antichrist (2009) cho ông. Cuốn Sculpting in Time của ông vẫn là một trong những văn bản lý luận đạo diễn được đọc nhiều nhất.',
  signature: [
    'Cú máy dài một hơi: trong Nostalghia, Gorchakov cầm ngọn nến đi từ đầu này sang đầu kia một hồ nước cạn, quay lại thắp khi nến tắt, trong một cú máy kéo dài gần chín phút.',
    'Ngôi nhà cháy trong một cú máy: cuối The Sacrifice, Alexander đốt nhà và máy quay di chuyển chậm dọc khung cảnh trong khi ngôi nhà bốc cháy rồi sụp đổ; máy quay bị kẹt trong lần quay đầu nên đoàn phải dựng lại ngôi nhà để quay lần hai.',
    'Nước trong không gian kín: trong Mirror, người mẹ gội đầu trong cảnh quay chậm khi vữa trần rơi xuống và nước chảy tràn tường; đoạn kết Solaris, Kelvin nhìn qua cửa sổ thấy nước rơi ngay trong nhà người cha.',
    'Chuyển màu theo trạng thái: Stalker quay thế giới bên ngoài bằng tông sepia đơn sắc và chuyển sang màu khi ba nhân vật tới Vùng; Andrei Rublev đen trắng suốt hơn ba giờ rồi bừng lên màu ở đoạn kết với các bức icon của Rublev.',
    'Gió như một nhân vật: trong Mirror, một cơn gió quét rạp cánh đồng kiều mạch khi người khách lạ rời khỏi người mẹ, như thể thiên nhiên đáp lời.',
    'Hành trình bằng xe goòng: trong Stalker, ba người đi chiếc goòng đường ray vào Vùng; máy giữ chặt đầu và gương mặt nghiêng của họ trong nhiều phút, chỉ có tiếng bánh xe lách cách đều đặn, kéo người xem vào thời gian của chuyến đi.',
  ],
  techniques: [
    {
      id: 'long-take',
      note: 'Nền tảng của lối điêu khắc thời gian: cú máy kéo dài tới vài phút để nhịp điệu bên trong khung hình, chứ không phải cú cắt, dẫn dắt cảm xúc.',
    },
    {
      id: 'dolly-in',
      note: 'Đẩy máy chậm tới mức gần như không nhận ra; mở đầu Stalker, máy trôi qua khung cửa rồi lướt trên chiếc giường nơi gia đình Stalker đang ngủ.',
    },
    {
      id: 'dolly-out',
      note: 'Cú lùi máy cuối Nostalghia để lộ ngôi nhà quê Nga nằm bên trong tàn tích một nhà thờ Ý, nối hai thế giới của nhân vật trong một khung.',
    },
    {
      id: 'tracking-shot',
      note: 'Máy trượt chậm sát mặt nước nông phủ đầy đồ vật bỏ đi trong giấc mơ ở Stalker, biến một mảnh đất hoang thành bức tĩnh vật chuyển động.',
    },
    {
      id: 'black-and-white',
      note: 'Xen đen trắng, sepia và màu theo trạng thái tinh thần hay ký ức trong Mirror, Stalker và Nostalghia, thay vì quy ước đen trắng là quá khứ.',
    },
    {
      id: 'slow-motion',
      note: 'Dùng tiết chế cho những khoảnh khắc ký ức trong Mirror như cảnh gội đầu, khiến thời gian của phim lệch khỏi thời gian thực.',
    },
    {
      id: 'diegetic-sound',
      note: 'Tiếng nước nhỏ giọt, tiếng chó sủa, tiếng tàu hoả xa được khuếch đại ngang hàng âm nhạc, thường hoà với nhạc điện tử của Eduard Artemyev trong Solaris, Mirror và Stalker.',
    },
  ],
  keyFilms: [
    {
      film: `Ivan's Childhood`,
      year: 1962,
      note: 'Quay phim Vadim Yusov. Phim đầu tay đoạt Sư tử Vàng Venice, xen những giấc mơ sáng rực của cậu bé với chiến tranh tối tăm.',
    },
    {
      film: 'Andrei Rublev',
      year: 1966,
      note: 'Quay phim Vadim Yusov. Sử thi đen trắng về hoạ sĩ vẽ icon thế kỷ 15, với trường đoạn đúc chuông và đoạn kết chuyển màu; bị kiểm duyệt trì hoãn ở Liên Xô nhiều năm.',
    },
    {
      film: 'Solaris',
      year: 1972,
      note: 'Quay phim Vadim Yusov. Chuyển thể tiểu thuyết của Stanisław Lem, nơi trạm vũ trụ nhường chỗ cho ký ức, mặc cảm và ngôi nhà của người cha.',
    },
    {
      film: 'Mirror',
      year: 1975,
      note: 'Quay phim Georgi Rerberg. Cấu trúc ký ức phi tuyến trộn tư liệu thời sự, thơ của Arseny Tarkovsky, cha ông, và những trường đoạn mộng mị về người mẹ.',
    },
    {
      film: 'Stalker',
      year: 1979,
      note: 'Quay phim Alexander Knyazhinsky. Hành trình vào Vùng cấm với sepia chuyển sang màu và nhạc điện tử của Eduard Artemyev; phải quay lại gần như toàn bộ sau khi phần phim đầu hỏng ở khâu tráng.',
    },
    {
      film: 'Nostalghia',
      year: 1983,
      note: 'Quay phim Giuseppe Lanci. Quay ở Ý, với cú máy ngọn nến gần chín phút và hình ảnh ngôi nhà Nga bên trong nhà thờ đổ nát.',
    },
    {
      film: 'The Sacrifice',
      year: 1986,
      note: 'Quay phim Sven Nykvist. Quay ở Thụy Điển, khép lại bằng cú máy dài đốt nhà; Tarkovsky mất cùng năm.',
    },
  ],
  schools: ['slow-cinema'],
  references: [
    {
      title: 'Sculpting in Time',
      author: 'Andrei Tarkovsky',
      year: 1986,
      kind: 'book',
      note: 'Bản dịch tiếng Anh của Kitty Hunter-Blair; trình bày quan niệm về thời gian, cú máy và dựng phim.',
    },
    { title: 'Time Within Time: The Diaries 1970–1986', author: 'Andrei Tarkovsky', kind: 'book' },
    { title: 'Andrei Tarkovsky', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Andrei_Tarkovsky' },
  ],
} satisfies Person;
