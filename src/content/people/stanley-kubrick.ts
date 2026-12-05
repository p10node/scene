import type { Person } from '../types';

export default {
  id: 'stanley-kubrick',
  name: 'Stanley Kubrick',
  roles: ['director'],
  born: 1928,
  died: 1999,
  country: 'Mỹ',
  tagline:
    'Kiểm soát tuyệt đối từng khung hình: hành lang đối xứng hút về một điểm tụ, máy quay trôi đều như cỗ máy, ánh nến thắp sáng cả cảnh.',
  summary:
    'Stanley Kubrick bắt đầu là nhiếp ảnh gia cho tạp chí Look ở New York, và con mắt của người chụp ảnh tĩnh theo ông suốt sự nghiệp. Từ đầu thập niên 1960 ông sống và làm việc ở Anh, giành được quyền kiểm soát hiếm có với hãng phim, tự giám sát từ kịch bản, ống kính tới cách phát hành. Mỗi phim là một thể loại khác nhau: phim chiến tranh, hài đen, khoa học viễn tưởng, cổ trang, kinh dị, nhưng đều mang một dấu ấn hình ảnh dễ nhận ra.\n\nBố cục [[one-point-perspective|phối cảnh một điểm tụ]] và [[center-framing|đặt nhân vật giữa khung]] là chữ ký rõ nhất: hành lang, chiến hào, doanh trại đều được nhìn thẳng trục, đường nét hội tụ về giữa, con người bị không gian hình học vây chặt. Kubrick dùng công nghệ như công cụ tư duy. Ông lắp ống kính Zeiss 50mm f/0.7 vốn chế tạo cho NASA để quay cảnh dưới ánh nến trong Barry Lyndon, dùng kỹ thuật chiếu phông nền từ phía trước (front projection) cho phần mở đầu 2001: A Space Odyssey, và để [[steadicam]] lướt theo đứa trẻ qua hành lang khách sạn trong The Shining.\n\nSự lạnh lùng của ông thường bị chê là xa cách, nhưng chính khoảng cách ấy tạo nên cảm giác bất an đặc trưng: nhạc cổ điển đặt cạnh bạo lực, cú zoom lùi chậm biến nhân vật thành một chi tiết trong bức tranh, những cảnh được quay lại rất nhiều lần. [[steven-spielberg|Steven Spielberg]] hoàn thành A.I. Artificial Intelligence (2001), dự án Kubrick ấp ủ nhiều năm, còn [[christopher-nolan|Christopher Nolan]] giới thiệu bản in 70mm không qua phục chế số của 2001: A Space Odyssey tại Cannes năm 2018.',
  signature: [
    'Phối cảnh một điểm tụ: hành lang khách sạn Overlook trong The Shining, chiến hào trong Paths of Glory, dãy giường doanh trại trong Full Metal Jacket đều được quay thẳng trục, đường nét kéo về một điểm ở giữa khung.',
    'Máy quay trượt trong không gian: trong Paths of Glory, máy lùi trước mặt đại tá Dax khi ông đi dọc chiến hào giữa binh lính và đạn pháo; trong The Shining, Steadicam bám sát chiếc xe ba bánh của Danny, tiếng bánh xe đổi nhịp giữa sàn gỗ và thảm.',
    'Ánh nến thật: Barry Lyndon quay nhiều nội cảnh chỉ bằng nến nhờ ống kính Zeiss Planar 50mm f/0.7 được cải tạo để lắp vào máy quay phim, cho hình mềm, độ sâu trường ảnh cực mỏng như tranh sơn dầu thế kỷ 18.',
    'Zoom lùi chậm: nhiều cảnh trong Barry Lyndon mở bằng một chi tiết rồi zoom lùi rất chậm thành toàn cảnh như một bức tranh phong cảnh, đặt nhân vật vào đúng chỗ của họ trong trật tự xã hội.',
    'Match cut vượt thời gian: trong 2001: A Space Odyssey, khúc xương do người vượn tung lên trời được nối thẳng sang một vệ tinh trên quỹ đạo, bỏ qua hàng triệu năm trong một cú cắt.',
    `Âm nhạc đối nghịch: Alex vừa hát "Singin' in the Rain" vừa hành hung trong A Clockwork Orange; các con tàu vũ trụ lướt theo điệu valse The Blue Danube trong 2001: A Space Odyssey.`,
  ],
  techniques: [
    {
      id: 'one-point-perspective',
      note: 'Gần như là chữ ký: hành lang, chiến hào, doanh trại quay thẳng trục bằng ống góc rộng để đường nét hội tụ dồn mắt vào giữa khung.',
    },
    {
      id: 'center-framing',
      note: 'Đặt nhân vật ngay trục giữa, cân đối hai bên như một nghi thức, như cặp song sinh đứng cuối hành lang trong The Shining; mọi lệch lạc vì thế càng gây bất an.',
    },
    {
      id: 'steadicam',
      note: 'The Shining là một trong những phim đầu tiên khai thác Steadicam có chủ đích, do chính Garrett Brown, người phát minh thiết bị, vận hành ở tư thế hạ thấp sát sàn theo Danny.',
    },
    {
      id: 'tracking-shot',
      note: 'Cú máy lùi dọc chiến hào trong Paths of Glory và những cú lùi dài trước mặt viên trung sĩ huấn luyện dọc doanh trại trong Full Metal Jacket.',
    },
    {
      id: 'zoom',
      note: 'Zoom lùi chậm và có chủ ý trong Barry Lyndon, trái ngược với zoom giật thời thượng thập niên 1970, biến khung hình thành tranh phong cảnh.',
    },
    {
      id: 'match-cut',
      note: 'Cú nối khúc xương sang vệ tinh trong 2001: A Space Odyssey là ví dụ match cut được trích dẫn nhiều nhất.',
    },
    {
      id: 'practical-lighting',
      note: 'Nến trong Barry Lyndon, vòng đèn treo trên bàn họp của phòng chiến tranh trong Dr. Strangelove, đèn Giáng sinh trong Eyes Wide Shut là nguồn sáng chính lọt vào hình.',
    },
    {
      id: 'contrapuntal-sound',
      note: `Ghép bản nhạc vui tươi hoặc trang trọng với hình ảnh bạo lực hay lạnh lẽo, như "Singin' in the Rain" và nhạc Beethoven trong A Clockwork Orange.`,
    },
  ],
  keyFilms: [
    {
      film: 'Paths of Glory',
      year: 1957,
      note: 'Quay phim Georg Krause. Cú máy trượt dọc chiến hào và cuộc tấn công Đồi Kiến đối lập với phòng khách lâu đài sáng choang của các tướng.',
    },
    {
      film: 'Dr. Strangelove',
      year: 1964,
      note: 'Quay phim Gilbert Taylor. Phòng chiến tranh do Ken Adam thiết kế với vòng đèn treo trên chiếc bàn tròn khổng lồ; hài đen về ngày tận thế hạt nhân.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      note: 'Quay phim Geoffrey Unsworth. Front projection cho phần người vượn, hiệu ứng slit-scan của Douglas Trumbull cho đoạn Star Gate và cú match cut nổi tiếng nhất lịch sử điện ảnh.',
    },
    {
      film: 'A Clockwork Orange',
      year: 1971,
      note: 'Quay phim John Alcott. Ống góc rộng cực ngắn, tua nhanh và quay chậm, nhạc Beethoven và nhạc điện tử của Wendy Carlos đặt cạnh bạo lực.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      note: 'Quay phim John Alcott, đoạt Oscar. Ống Zeiss f/0.7 quay dưới ánh nến, zoom lùi chậm và bố cục gợi tranh thế kỷ 18 của Gainsborough và Hogarth.',
    },
    {
      film: 'The Shining',
      year: 1980,
      note: 'Quay phim John Alcott. Steadicam lướt hành lang khách sạn Overlook, đối xứng lạnh lẽo và những tấm thảm hoa văn hình học.',
    },
    {
      film: 'Eyes Wide Shut',
      year: 1999,
      note: 'Quay phim Larry Smith. Đèn Giáng sinh và đèn trong nhà làm nguồn sáng chính lọt hình; phim ra rạp vài tháng sau khi Kubrick qua đời.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'Kubrick',
      author: 'Michel Ciment',
      year: 1980,
      kind: 'book',
      note: 'Gồm các cuộc phỏng vấn dài với Kubrick về từng phim.',
    },
    { title: 'Stanley Kubrick: A Biography', author: 'Vincent LoBrutto', year: 1997, kind: 'book' },
    { title: 'Stanley Kubrick: A Life in Pictures', author: 'Jan Harlan', year: 2001, kind: 'film' },
    { title: 'Stanley Kubrick', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Stanley_Kubrick' },
  ],
} satisfies Person;
