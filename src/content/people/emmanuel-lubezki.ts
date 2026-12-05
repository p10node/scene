import type { Person } from '../types';

export default {
  id: 'emmanuel-lubezki',
  name: 'Emmanuel Lubezki',
  roles: ['cinematographer'],
  born: 1964,
  country: 'Mexico',
  tagline:
    'Máy trôi như một nhân chứng không trọng lượng giữa ánh sáng tự nhiên, áp sát gương mặt bằng ống góc rộng và hiếm khi chịu cắt.',
  summary:
    'Emmanuel Lubezki (sinh năm 1964 tại Thành phố Mexico), biệt danh Chivo, học điện ảnh tại UNAM cùng thế hệ với [[alfonso-cuaron|Alfonso Cuarón]] và quay cho Cuarón từ Sólo con tu pareja (1991) tới Gravity (2013). Ông là người đầu tiên đoạt ba giải Oscar quay phim liên tiếp: Gravity, Birdman (2014) và The Revenant (2015), hai phim sau của Alejandro González Iñárritu.\n\nHai trục lớn trong sự nghiệp của ông là [[long-take|cú máy dài]] và [[natural-light|ánh sáng tự nhiên]]. Với Cuarón, cú máy dài giữ khán giả mắc kẹt trong thời gian thật, như vụ phục kích trên xe trong Children of Men (2006). Với [[terrence-malick|Terrence Malick]] trong The New World (2005), The Tree of Life (2011) và các phim tiếp theo, máy Steadicam hoặc cầm tay trôi quanh diễn viên, ngược sáng, hướng lên trời, ánh sáng gần như chỉ đến từ mặt trời.\n\nLubezki đẩy công nghệ theo hướng làm cho máy biến mất: Gravity đặt diễn viên trong một hộp đèn LED để ánh sáng trên mặt khớp với vũ trụ dựng bằng máy tính; Birdman [[invisible-cut|giấu các cú cắt]] để cả phim như một cú máy liền; The Revenant quay bằng ánh sáng tự nhiên với ống góc rộng sát mặt, có lúc hơi thở diễn viên phủ mờ cả ống kính.',
  signature: [
    'Cú máy dài trong hỗn loạn: Children of Men (2006) quay vụ phục kích trên xe bằng một cú máy liền với giàn Doggicam gắn trên chiếc xe được chế lại, máy xoay trong khoang theo từng nhân vật; trận chiến ở Bexhill giữ nguyên cả vệt máu bắn lên ống kính.',
    'Máy trôi và ngược sáng: trong phim của Terrence Malick như The Tree of Life (2011), ống góc rộng luôn chuyển động quanh diễn viên, nhân vật thường đứng trước mặt trời thấp để ánh sáng viền lên tóc, cỏ và rèm cửa.',
    'Ánh sáng nhân tạo giả làm vũ trụ: Gravity (2013) đặt diễn viên trong một hộp đèn LED hiển thị hình Trái Đất và tàu vũ trụ đã dựng sẵn, trong khi cánh tay robot công nghiệp đưa máy quay quanh họ.',
    'Một phim như một cú máy: Birdman (2014) nối các đoạn quay dài bằng những cú cắt giấu qua bóng tối, chuyển động nhanh hoặc bức tường, máy cầm tay và Steadicam bám theo diễn viên qua hành lang hậu trường nhà hát.',
    'Thiên nhiên làm nguồn sáng: The Revenant (2015) quay gần như theo trình tự câu chuyện ở Canada và Argentina, chủ yếu bằng ánh sáng tự nhiên vào những giờ mặt trời thấp, ống góc rộng đặt rất gần mặt diễn viên.',
  ],
  techniques: [
    {
      id: 'long-take',
      note: 'Cú máy dài là cách ông giữ khán giả trong thời gian thật, từ Children of Men tới Gravity và Birdman, thường kết hợp nhiều đoạn bằng cú cắt giấu.',
    },
    {
      id: 'natural-light',
      note: 'Với Malick và Iñárritu, ông gần như bỏ hẳn đèn, chọn giờ quay và hướng máy theo mặt trời thay vì dựng ánh sáng.',
    },
    {
      id: 'wide-angle-lens',
      note: 'Ống góc rộng đặt sát gương mặt giữ cả người lẫn môi trường trong khung, biến không gian quanh nhân vật thành một phần cảm xúc.',
    },
    {
      id: 'steadicam',
      note: 'Steadicam trôi liên tục quanh diễn viên trong phim Malick và dẫn đường qua hậu trường trong Birdman.',
    },
    {
      id: 'invisible-cut',
      note: 'Birdman và nhiều đoạn của Children of Men nối các cú máy qua vùng tối, vật cản hoặc chuyển động nhanh để tạo ảo giác liền mạch.',
    },
    {
      id: 'magic-hour',
      note: 'Các cảnh ngoài trời của The New World và The Revenant tập trung vào những giờ mặt trời thấp, khi ánh sáng mềm và có hướng.',
    },
    {
      id: 'backlight',
      note: 'Đặt nhân vật trước nguồn sáng tự nhiên để có viền sáng và loé ống kính, một dấu hiệu dễ nhận của các phim với Malick.',
    },
  ],
  keyFilms: [
    {
      film: 'Y Tu Mamá También',
      year: 2001,
      director: 'Alfonso Cuarón',
      note: 'Máy cầm tay theo hai chàng trai và một người phụ nữ trên đường, thỉnh thoảng rời nhân vật để nhìn đời sống Mexico bên lề câu chuyện.',
    },
    {
      film: 'The New World',
      year: 2005,
      director: 'Terrence Malick',
      note: 'Đề cử Oscar. Ánh sáng tự nhiên gần như tuyệt đối, máy chuyển động liên tục giữa rừng, sông và cánh đồng Virginia.',
    },
    {
      film: 'Children of Men',
      year: 2006,
      director: 'Alfonso Cuarón',
      note: 'Đề cử Oscar. Những cú máy dài trong xe và giữa chiến trường đặt khán giả vào một thế giới sụp đổ theo thời gian thật.',
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      director: 'Terrence Malick',
      note: 'Đề cử Oscar. Ký ức tuổi thơ ở Texas qua máy trôi, ngược sáng và góc nhìn từ thấp như mắt một đứa trẻ.',
    },
    {
      film: 'Gravity',
      year: 2013,
      director: 'Alfonso Cuarón',
      note: 'Giải Oscar đầu tiên. Cú máy mở đầu kéo dài hơn mười phút, hộp đèn LED và robot điều khiển máy thay cho trọng lực.',
    },
    {
      film: 'Birdman',
      year: 2014,
      director: 'Alejandro González Iñárritu',
      note: 'Giải Oscar thứ hai. Cả phim được dựng để trông như một cú máy liền xuyên qua nhà hát St. James ở Broadway.',
    },
    {
      film: 'The Revenant',
      year: 2015,
      director: 'Alejandro González Iñárritu',
      note: 'Giải Oscar thứ ba, liên tiếp năm thứ ba. Ánh sáng tự nhiên, tuyết, sông băng và những cú máy dài trong trận tấn công đầu phim.',
    },
  ],
  schools: [],
  references: [
    { title: 'Emmanuel Lubezki', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Emmanuel_Lubezki' },
    { title: 'Children of Men', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Children_of_Men' },
    {
      title: 'American Cinematographer',
      kind: 'article',
      note: 'Tạp chí của Hiệp hội Quay phim Mỹ (ASC), đăng nhiều bài phỏng vấn ông về quá trình quay các phim với Cuarón, Malick và Iñárritu.',
    },
  ],
} satisfies Person;
