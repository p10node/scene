import type { Person } from '../types';

export default {
  id: 'thelma-schoonmaker',
  name: 'Thelma Schoonmaker',
  roles: ['editor'],
  born: 1940,
  country: 'Mỹ',
  tagline:
    'Cắt theo nhịp cảm xúc chứ không theo quy tắc: freeze frame, jump cut dồn dập và những cú máy dài được để nguyên không cắt.',
  summary:
    'Thelma Schoonmaker (sinh năm 1940 tại Algiers) gặp [[martin-scorsese|Martin Scorsese]] trong một khoá học làm phim mùa hè ở Đại học New York thập niên 1960 và dựng phim truyện đầu tay của ông, Who\'s That Knocking at My Door (1967). Bà dựng Woodstock (1970), phim mang về đề cử Oscar dựng phim, nhưng vì quy định công đoàn phải đợi tới Raging Bull (1980) mới trở lại cùng Scorsese. Từ đó bà dựng mọi phim truyện của ông và đoạt ba giải Oscar với Raging Bull, The Aviator (2004) và The Departed (2006).\n\nPhong cách của Schoonmaker phục vụ năng lượng của Scorsese: [[freeze-frame|khung hình đứng]] kèm voice-over, [[jump-cut|jump cut]] dồn dập, chuyển tốc độ khung hình giữa cảnh, những đoạn dựng theo nhạc như video ca nhạc. Nhưng bà cũng nổi tiếng vì biết lúc không cắt: cú Steadicam đi vào hộp đêm Copacabana trong GoodFellas (1990) được để nguyên, và nhiều cảnh đối thoại giữ trọn những đoạn diễn ứng tác dài.\n\nRaging Bull cho thấy rõ nhất cách bà dùng dựng để biến đổi cảm nhận thời gian: mỗi trận đấu có nhịp và kiểu cắt riêng, có trận chặt vụn, có trận kéo dài trong [[slow-motion|quay chậm]] và khói. Bà là vợ của đạo diễn người Anh Michael Powell từ năm 1984 tới khi ông qua đời năm 1990, và về sau dành nhiều công sức phục chế, giới thiệu lại phim của Powell và Emeric Pressburger.',
  signature: [
    'Khung hình đứng kèm lời kể: GoodFellas (1990) mở bằng một freeze frame trên gương mặt Henry Hill khi lời kể của anh bắt đầu, và dùng freeze frame nhiều lần để đóng băng những khoảnh khắc định đoạt đời nhân vật.',
    'Mỗi trận đấu một kiểu cắt: các trận quyền Anh trong Raging Bull (1980) đổi tốc độ khung hình, độ dài cú máy và cách nối âm thanh, khiến không trận nào giống trận nào và người xem cảm nhận từng cú đấm như nhân vật.',
    'Biết khi nào không cắt: cú Steadicam theo Henry và Karen vào hộp đêm Copacabana qua lối bếp trong GoodFellas được giữ một mạch, vì chính sự liền mạch thể hiện cảm giác mọi cánh cửa đều mở ra cho Henry.',
    'Nhịp hoảng loạn: ngày cuối cùng của Henry trong GoodFellas, khi anh vừa buôn ma tuý vừa nghi bị trực thăng bám theo, được dựng bằng jump cut, cú cắt nhanh và nhạc nối liên tục để khán giả cũng căng thẳng và hoang tưởng như nhân vật.',
    'Chia màn hình: trong Woodstock (1970), khối tư liệu 16mm khổng lồ được dựng thành hai, ba khung hình song song, cho thấy cùng lúc nghệ sĩ trên sân khấu và đám đông bên dưới.',
    'Nhịp của sự quá đà: The Wolf of Wall Street (2013) dùng freeze frame, nhân vật nói thẳng vào máy và jump cut để giữ một nhịp hưng phấn liên tục, giống chính cơn nghiện của nhân vật.',
  ],
  techniques: [
    {
      id: 'freeze-frame',
      note: 'Đóng băng hình ảnh trong khi voice-over tiếp tục, như ở GoodFellas, để nhân vật bình luận về chính khoảnh khắc đời mình.',
    },
    {
      id: 'jump-cut',
      note: 'Dùng jump cut để nén thời gian và tạo cảm giác bất ổn, từ đoạn kết GoodFellas tới The Wolf of Wall Street.',
    },
    {
      id: 'split-screen',
      note: 'Woodstock dùng màn hình chia đôi, chia ba để trình bày lượng tư liệu lớn và đặt sân khấu cạnh khán giả.',
    },
    {
      id: 'slow-motion',
      note: 'Raging Bull xen quay chậm vào trận đấu và vào những khoảnh khắc Jake LaMotta nhìn người khác, biến thời gian thành trạng thái tâm lý.',
    },
    {
      id: 'voice-over',
      note: 'Phối hợp lời kể nhân vật với nhịp hình ảnh, như GoodFellas và Casino, nơi lời kể của hai người đàn ông đan xen nhau.',
    },
    {
      id: 'montage',
      note: 'Đoạn phim gia đình màu trong Raging Bull tóm tắt những năm hạnh phúc của Jake bằng một chuỗi hình ngắn giữa phim đen trắng.',
    },
    {
      id: 'cross-cutting',
      note: 'The Departed cắt song song giữa kẻ chỉ điểm trong cảnh sát và cảnh sát nằm vùng trong băng đảng, hai tuyến dần chạm vào nhau.',
    },
  ],
  keyFilms: [
    {
      film: 'Woodstock',
      year: 1970,
      director: 'Michael Wadleigh',
      note: 'Đề cử Oscar dựng phim. Split-screen trên khối tư liệu khổng lồ của lễ hội; Scorsese cũng tham gia làm trợ lý đạo diễn và dựng phim.',
    },
    {
      film: 'Raging Bull',
      year: 1980,
      director: 'Martin Scorsese',
      note: 'Giải Oscar đầu tiên. Trận đấu được dựng như những cơn ác mộng, mỗi trận một nhịp, xen đoạn phim gia đình màu.',
    },
    {
      film: 'GoodFellas',
      year: 1990,
      director: 'Martin Scorsese',
      note: 'Đề cử Oscar. Freeze frame, voice-over và nhịp dựng tăng dần theo cơn nghiện, cùng cú Steadicam Copacabana được giữ nguyên.',
    },
    {
      film: 'Casino',
      year: 1995,
      director: 'Martin Scorsese',
      note: 'Hai giọng kể đan xen, dựng như một bộ phim tư liệu về cách vận hành của sòng bạc Las Vegas.',
    },
    {
      film: 'The Aviator',
      year: 2004,
      director: 'Martin Scorsese',
      note: 'Giải Oscar thứ hai. Nhịp sử thi qua nhiều thập kỷ, xen những đoạn dựng chặt diễn tả chứng rối loạn ám ảnh của Howard Hughes.',
    },
    {
      film: 'The Departed',
      year: 2006,
      director: 'Martin Scorsese',
      note: 'Giải Oscar thứ ba. Cắt song song hai kẻ hai mang, nhịp nhanh và những cú cắt bất ngờ ở các khoảnh khắc bạo lực.',
    },
    {
      film: 'The Irishman',
      year: 2019,
      director: 'Martin Scorsese',
      note: 'Dài gần ba tiếng rưỡi, nhịp chậm và trầm hơn hẳn GoodFellas, để tuổi già và sự hối tiếc chiếm dần câu chuyện.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    { title: 'Thelma Schoonmaker', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Thelma_Schoonmaker' },
    {
      title: 'The Cutting Edge: The Magic of Movie Editing',
      year: 2004,
      kind: 'film',
      note: 'Phim tài liệu về nghề dựng phim, có phỏng vấn Schoonmaker.',
    },
    {
      title: 'Scorsese on Scorsese',
      author: 'Ian Christie & David Thompson (biên tập)',
      kind: 'book',
      note: 'Scorsese kể về quá trình làm từng phim, trong đó có vai trò của phòng dựng.',
    },
  ],
} satisfies Person;
