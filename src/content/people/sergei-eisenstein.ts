import type { Person } from '../types';

export default {
  id: 'sergei-eisenstein',
  name: 'Sergei Eisenstein',
  roles: ['director', 'editor'],
  born: 1898,
  died: 1948,
  country: 'Liên Xô',
  tagline:
    'Người coi cú cắt là một vụ va chạm: hai hình ảnh đập vào nhau để sinh ra ý nghĩ không nằm trong hình nào cả.',
  summary:
    'Sergei Eisenstein vừa là đạo diễn vừa là nhà lý thuyết quan trọng nhất của [[soviet-montage|trường phái Montage Xô viết]]. Học kỹ sư rồi làm sân khấu tiên phong, ông mang vào điện ảnh một niềm tin rất kỹ thuật: cảm xúc và tư tưởng của khán giả có thể được tính toán và lắp ráp bằng cách sắp xếp các cảnh quay. Chỉ trong bốn năm, Strike (1925), Battleship Potemkin (1925) và October (1928) biến dựng phim từ khâu nối cảnh thành công cụ lập luận.\n\nVới Eisenstein, [[montage]] không phải là xếp gạch nối tiếp như cách Pudovkin hình dung mà là xung đột. Hai cảnh quay trái ngược về hướng chuyển động, cỡ cảnh, nhịp điệu hay ý nghĩa va vào nhau và buộc người xem tự rút ra một khái niệm thứ ba. Ông hệ thống hoá thành năm phương pháp: montage theo độ dài (metric), theo nhịp (rhythmic), theo sắc điệu (tonal), theo bồi âm (overtonal) và montage trí tuệ (intellectual). Khung hình của ông cũng được tổ chức như đồ hoạ: đường chéo, khối đám đông, gương mặt người không chuyên chọn theo kiểu hình, phần lớn qua ống kính của nhà quay phim Eduard Tisse.\n\nSang thời phim tiếng, ông chuyển trọng tâm từ cú cắt sang quan hệ giữa hình và nhạc trong Alexander Nevsky (1938), rồi sang bố cục nặng tính nghi lễ với bóng đổ khổng lồ trong Ivan the Terrible. Các tiểu luận trong Film Form và The Film Sense đến nay vẫn là văn bản nền của lý thuyết dựng phim.',
  signature: [
    'Montage va chạm: đặt cạnh nhau hai cảnh quay đối nghịch về hướng, cỡ cảnh hoặc nhịp để tạo cú sốc. Trường đoạn bậc thang Odessa trong Battleship Potemkin cắt giữa hàng lính bước xuống đều tăm tắp và đám đông chạy tán loạn, giữa toàn cảnh và cận mặt người mẹ.',
    'Montage trí tuệ: nối hai hình ảnh không cùng không gian để tạo ẩn dụ. Strike cắt cảnh đàn áp công nhân với cảnh mổ bò trong lò sát sinh; October đặt Kerensky cạnh một con công máy.',
    'Kéo giãn thời gian bằng cắt chồng: một hành động được chiếu lặp từ nhiều góc để dài hơn thời gian thật, như cú đập đĩa của người thuỷ thủ trong Battleship Potemkin hay cây cầu nâng lên trong October.',
    'Ba con sư tử đá: ba cảnh tĩnh quay ba bức tượng sư tử đang nằm, ngẩng đầu và chồm dậy được nối liền trong Battleship Potemkin, tạo ảo giác tượng đá vùng lên chỉ bằng dựng phim.',
    'Typage: chọn người không chuyên theo gương mặt và dáng vóc đại diện cho một tầng lớp thay vì diễn viên nhập vai tâm lý, áp dụng xuyên suốt Strike, Battleship Potemkin và October.',
    'Montage dọc giữa hình và nhạc: trong trận đánh trên băng của Alexander Nevsky, đường nét bố cục từng cảnh được tính cùng giai điệu của Sergei Prokofiev, điều ông phân tích chi tiết trong The Film Sense.',
  ],
  techniques: [
    {
      id: 'montage',
      note: 'Trung tâm của toàn bộ sự nghiệp: ông coi montage là xung đột giữa các cảnh quay chứ không phải sự nối tiếp, và phân loại thành năm phương pháp từ metric đến intellectual.',
    },
    {
      id: 'kuleshov-effect',
      note: 'Tiếp thu thí nghiệm của Lev Kuleshov về nghĩa sinh ra khi đặt hai hình cạnh nhau, rồi đẩy xa hơn: không chỉ gợi cảm xúc mà tạo ra khái niệm trừu tượng.',
    },
    {
      id: 'cross-cutting',
      note: 'Cắt song song để so sánh thay vì để đuổi bắt: cảnh tàn sát công nhân và cảnh giết mổ gia súc trong Strike không có quan hệ nhân quả, chỉ có quan hệ ẩn dụ.',
    },
    {
      id: 'diagonal-composition',
      note: 'Bố cục đường chéo tạo xung đột ngay trong một khung hình: hàng súng, bậc thang và bóng lính trên bậc thang Odessa đều cắt chéo khung.',
    },
    {
      id: 'close-up',
      note: 'Cận cảnh là đơn vị ý nghĩa chứ không chỉ là cỡ cảnh: cặp kính vỡ, bàn tay, miệng thét trong Battleship Potemkin đứng thay cho cả một đám đông.',
    },
    {
      id: 'contrapuntal-sound',
      note: 'Năm 1928 ông cùng Pudovkin và Alexandrov ký bản tuyên bố về phim tiếng, kêu gọi dùng âm thanh đối vị với hình ảnh thay vì minh hoạ lời thoại.',
    },
    {
      id: 'low-angle',
      note: 'Ivan the Terrible dùng góc thấp và bóng đổ phóng to lên tường để biến nhân vật thành tượng đài quyền lực đáng sợ.',
    },
  ],
  keyFilms: [
    {
      film: 'Strike',
      year: 1925,
      note: 'Phim dài đầu tay, nơi ông thử nghiệm "montage các điểm hấp dẫn": cảnh đàn áp bãi công được cắt xen với cảnh mổ bò.',
    },
    {
      film: 'Battleship Potemkin',
      year: 1925,
      note: 'Trường đoạn bậc thang Odessa là bài học dựng phim được trích dẫn nhiều nhất lịch sử: nhịp cắt tăng dần, thời gian bị kéo giãn, chiếc xe nôi lăn xuống giữa hàng súng.',
    },
    {
      film: 'October: Ten Days That Shook the World',
      year: 1928,
      note: 'Đỉnh điểm của montage trí tuệ: các tượng thần, con công máy và cây cầu nâng được dùng như luận điểm chính trị.',
    },
    {
      film: 'Alexander Nevsky',
      year: 1938,
      note: 'Phim tiếng đầu tiên ông hoàn thành, hình ảnh và nhạc Prokofiev được soạn song song; trận đánh trên băng trở thành khuôn mẫu cho cảnh chiến trận về sau.',
    },
    {
      film: 'Ivan the Terrible',
      year: 1944,
      note: 'Phần I ra mắt cuối năm 1944; Phần II hoàn thành năm 1946 nhưng bị cấm đến 1958 và có một trường đoạn màu. Bố cục tĩnh, bóng đổ và diễn xuất cách điệu thay cho dựng nhanh.',
    },
  ],
  schools: ['soviet-montage'],
  references: [
    {
      title: 'Film Form: Essays in Film Theory',
      author: 'Sergei Eisenstein (Jay Leyda biên dịch)',
      year: 1949,
      kind: 'book',
      note: 'Các tiểu luận gốc về montage, gồm bài phân loại năm phương pháp dựng.',
    },
    { title: 'The Film Sense', author: 'Sergei Eisenstein', year: 1942, kind: 'book' },
    { title: 'The Cinema of Eisenstein', author: 'David Bordwell', year: 1993, kind: 'book' },
    { title: 'Sergei Eisenstein', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Sergei_Eisenstein' },
  ],
} satisfies Person;
