import type { Person } from '../types';

export default {
  id: 'martin-scorsese',
  name: 'Martin Scorsese',
  roles: ['director'],
  born: 1942,
  country: 'Mỹ',
  tagline:
    'Máy quay lao theo nhân vật vào thế giới của họ: cú Steadicam xuyên bếp hộp đêm, freeze frame giữa lời kể, nhạc rock phủ lên bạo lực.',
  summary:
    'Martin Scorsese lớn lên ở khu Little Italy, New York, học điện ảnh tại Đại học New York (NYU) và trở thành một trong những gương mặt trung tâm của [[new-hollywood|Tân Hollywood]] thập niên 1970 với Mean Streets (1973) và Taxi Driver (1976). Phim ông thường lấy bối cảnh những thế giới khép kín mà ông biết rõ, khu phố người Ý, giới gangster, võ đài, và xoay quanh tội lỗi, bạo lực và khát vọng cứu rỗi mang màu sắc Công giáo.\n\nPhong cách của Scorsese kết hợp năng lượng của [[french-new-wave|Làn sóng mới Pháp]], cách dàn cảnh của Hollywood cổ điển và sự cuồng nhiệt của một người mê phim. Máy quay của ông hiếm khi đứng yên: nó [[tracking-shot|lướt theo]] nhân vật, lao tới gương mặt, nhìn từ trên cao xuống hiện trường. Lời dẫn [[voice-over]], freeze frame và nhạc rock, pop có sẵn được dùng như những lớp kể song song, có khi đối nghịch với hình ảnh.\n\nSự cộng tác hơn năm mươi năm với nhà dựng phim [[thelma-schoonmaker|Thelma Schoonmaker]], liên tục từ Raging Bull (1980) tới Killers of the Flower Moon (2023), tạo nên nhịp dựng đặc trưng: cắt nhanh, nhảy cóc, rồi bất ngờ dừng lại trong một cảnh dài. Các nhà quay phim Michael Chapman, Michael Ballhaus, Robert Richardson và Rodrigo Prieto lần lượt định hình từng giai đoạn. Ngoài làm phim, ông sáng lập The Film Foundation năm 1990 để bảo tồn và phục dựng phim cũ.',
  signature: [
    'Steadicam đi cửa sau: trong Goodfellas, Henry dẫn Karen vào hộp đêm Copacabana qua lối bếp trong một cú máy liên tục, xuyên hành lang, nhà bếp tới chiếc bàn đặt ngay trước sân khấu, cho thấy quyền lực của hắn bằng chính lộ trình máy quay.',
    'Freeze frame giữa lời kể: Goodfellas dừng hình Henry ngay khi hắn đóng cốp xe ở cảnh mở đầu, đúng lúc lời dẫn cất lên về giấc mơ làm gangster từ thuở nhỏ, và lặp lại thủ pháp này ở các khoảnh khắc quyết định.',
    'Máy quay rời khỏi nhân vật: trong Taxi Driver, khi Travis gọi điện cho Betsy và bị từ chối, máy trượt sang hành lang trống như không chịu nổi sự ngượng ngùng của cảnh.',
    'Quay chậm chủ quan: Raging Bull dùng quay chậm cho cái nhìn ghen tuông của Jake với Vickie và cho những cú đấm trong võ đài, khiến thời gian co giãn theo tâm trạng nhân vật.',
    'Góc nhìn từ trên cao: Taxi Driver khép lại cuộc thảm sát bằng một cú máy nhìn từ trần xuống, trượt chậm qua hiện trường, một góc máy ông lặp lại ở nhiều phim sau.',
    'Nhạc có sẵn như lời bình: Mean Streets mở bằng "Be My Baby" của The Ronettes; Goodfellas đặt đoạn coda piano của "Layla" lên chuỗi phát hiện xác chết, tạo khoảng cách mỉa mai giữa nhạc và hình.',
  ],
  techniques: [
    {
      id: 'steadicam',
      note: 'Cú Copacabana trong Goodfellas, do Larry McConkey vận hành, là một trong những cú Steadicam được phân tích nhiều nhất.',
    },
    {
      id: 'tracking-shot',
      note: 'Máy lướt theo nhân vật qua quán bar, hành lang, giới thiệu cả một thế giới trong một chuyển động, như cảnh Henry chào từng gangster trong quán bar ở Goodfellas.',
    },
    {
      id: 'freeze-frame',
      note: 'Dừng hình để nhấn khoảnh khắc định mệnh và để lời dẫn chen vào, đặc biệt trong Goodfellas.',
    },
    {
      id: 'voice-over',
      note: 'Lời dẫn của nhiều người kể trong Goodfellas và Casino, có khi mâu thuẫn với điều khán giả nhìn thấy.',
    },
    {
      id: 'slow-motion',
      note: 'Quay chậm trong Raging Bull và Taxi Driver để vẽ cảm nhận méo mó của nhân vật, như những người đi đường nhìn qua kính xe của Travis.',
    },
    {
      id: 'overhead-shot',
      note: 'Cú máy nhìn từ trần xuống hiện trường cuối Taxi Driver, như một ánh nhìn phán xét từ trên cao sau cơn bạo lực.',
    },
    {
      id: 'direct-address',
      note: 'Henry Hill quay sang nói thẳng với khán giả giữa phiên toà ở cuối Goodfellas; Jordan Belfort trong The Wolf of Wall Street dẫn chuyện nhìn vào ống kính.',
    },
    {
      id: 'snorricam',
      note: 'Cảnh Charlie say rượu trong Mean Streets gắn máy vào người Harvey Keitel để căn phòng chao đảo quanh gương mặt anh.',
    },
  ],
  keyFilms: [
    {
      film: 'Mean Streets',
      year: 1973,
      note: 'Quay phim Kent Wakeford. Máy cầm tay, ánh đèn đỏ quán bar và nhạc pop có sẵn; lần đầu Scorsese hợp tác với Robert De Niro.',
    },
    {
      film: 'Taxi Driver',
      year: 1976,
      note: 'Quay phim Michael Chapman. New York ban đêm qua kính xe, quay chậm, nhạc Bernard Herrmann và cú máy nhìn từ trên cao sau cuộc thảm sát; đoạt Cành cọ Vàng.',
    },
    {
      film: 'Raging Bull',
      year: 1980,
      note: 'Quay phim Michael Chapman, dựng phim Thelma Schoonmaker (đoạt Oscar). Phim đen trắng, các trận đấu quay từ bên trong võ đài với thời gian bị kéo giãn.',
    },
    {
      film: 'Goodfellas',
      year: 1990,
      note: 'Quay phim Michael Ballhaus. Cú Steadicam Copacabana, freeze frame, lời dẫn kép và nhịp dựng tăng tốc trong ngày cuối cùng của Henry.',
    },
    {
      film: 'The Age of Innocence',
      year: 1993,
      note: 'Quay phim Michael Ballhaus. New York thế kỷ 19, nơi bạo lực ẩn dưới nghi thức xã giao và những cú chuyển cảnh tràn sắc màu đơn nhất.',
    },
    {
      film: 'The Departed',
      year: 2006,
      note: 'Quay phim Michael Ballhaus. Phim cảnh sát và nội gián ở Boston đem về cho Scorsese giải Oscar đạo diễn đầu tiên.',
    },
    {
      film: 'Killers of the Flower Moon',
      year: 2023,
      note: 'Quay phim Rodrigo Prieto. Bi kịch người Osage ở Oklahoma thập niên 1920, kết bằng một chương trình truyền thanh nơi chính Scorsese xuất hiện.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    { title: 'Scorsese on Scorsese', author: 'David Thompson & Ian Christie (biên tập)', year: 1989, kind: 'book' },
    { title: 'Conversations with Scorsese', author: 'Richard Schickel', year: 2011, kind: 'book' },
    {
      title: 'Easy Riders, Raging Bulls',
      author: 'Peter Biskind',
      year: 1998,
      kind: 'book',
      note: 'Lịch sử thế hệ Tân Hollywood, trong đó Scorsese là một nhân vật trung tâm.',
    },
    { title: 'Martin Scorsese', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Martin_Scorsese' },
  ],
} satisfies Person;
