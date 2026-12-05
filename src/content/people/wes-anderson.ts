import type { Person } from '../types';

export default {
  id: 'wes-anderson',
  name: 'Wes Anderson',
  roles: ['director'],
  born: 1969,
  country: 'Mỹ',
  tagline:
    'Thế giới như hộp búp bê: khung đối xứng tuyệt đối, máy lia ngoắt 90 độ, bảng màu pastel và đồ vật chụp thẳng từ trên xuống.',
  summary:
    'Wes Anderson (sinh 1969 ở Houston, Texas) là một trong số ít đạo diễn đương đại có phong cách nhận ra được chỉ sau một khung hình. Bắt đầu với Bottle Rocket (1996) viết cùng Owen Wilson, ông định hình ngôn ngữ riêng từ Rushmore (1998) và The Royal Tenenbaums (2001): nhân vật đặt chính giữa khung, máy nhìn thẳng góc vào phông nền, chuyển động máy chỉ theo những trục ngang, dọc rõ ràng. Nhà nghiên cứu David Bordwell dùng thuật ngữ [[planimetric-composition|bố cục phẳng]] (planimetric) để gọi kiểu khung nhìn thẳng vào mặt phẳng phía sau này, và Anderson là ví dụ đương đại tiêu biểu nhất.\n\nRobert Yeoman quay mọi phim người đóng của ông từ Bottle Rocket tới Asteroid City (2023). Hai người xây một bộ quy tắc gần như cố định: [[center-framing|khung trung tâm]], ống góc rộng vừa phải cho cảm giác trang sách tranh, [[whip-pan|lia ngoắt]] để chuyển điểm nhìn thay cho cú cắt, cảnh chèn chụp từ trên xuống cho bàn tay thao tác với đồ vật, và [[slow-motion|quay chậm]] đi cùng một bài nhạc pop ở khoảnh khắc cảm xúc. Bối cảnh thường dựng như mặt cắt nhà búp bê, như con tàu Belafonte trong The Life Aquatic with Steve Zissou (2004) được máy trượt ngang qua từng khoang.\n\nSự kiểm soát này lan sang hoạt hình stop-motion với Fantastic Mr. Fox (2009) và Isle of Dogs (2018), và sang cả định dạng: Moonrise Kingdom (2012) quay trên phim Super 16mm, The Grand Budapest Hotel (2014) đổi [[aspect-ratio|tỉ lệ khung]] theo từng thời kỳ của câu chuyện. Giới phê bình chia hai phía: người khen sự chính xác như thợ đồng hồ che bên dưới nỗi buồn mất mát và những gia đình đổ vỡ, người chê phong cách đã thành công thức. Cả hai phía đều thừa nhận hiếm ai biến bố cục thành chữ ký rõ ràng như vậy.',
  signature: [
    'Đối xứng trung tâm: nhân vật đứng giữa khung, nhìn thẳng hoặc nghiêng đúng 90 độ so với máy, phông nền song song mặt phẳng ảnh; rõ nhất ở sảnh và thang máy khách sạn trong The Grand Budapest Hotel.',
    'Lia ngoắt thay cú cắt: từ Rushmore trở đi, máy quay ngoắt 90 hoặc 180 độ để chuyển từ người nói sang người nghe hay từ phòng này sang phòng khác, giữ không gian liền mà vẫn tạo nhịp hài.',
    'Trượt ngang qua mặt cắt: máy dolly dọc bối cảnh dựng như nhà búp bê, như cú trượt qua các khoang tàu Belafonte trong The Life Aquatic with Steve Zissou hay qua các phòng trong nhà Bishop ở đầu Moonrise Kingdom.',
    'Cảnh chèn từ trên xuống: bàn tay mở hộp, viết thư, bày đồ được quay thẳng đứng từ trên cao như trang catalogue, lặp lại trong hầu hết phim của ông.',
    'Quay chậm với nhạc pop: Margot Tenenbaum bước xuống xe buýt trong quay chậm với bài These Days của Nico trong The Royal Tenenbaums, một khoảnh khắc lãng mạn kéo giãn bằng tốc độ khung hình.',
    'Tỉ lệ khung kể thời gian: The Grand Budapest Hotel dùng 1.37:1 cho năm 1932, 2.40:1 cho năm 1968 và 1.85:1 cho các đoạn gần hiện tại.',
  ],
  techniques: [
    {
      id: 'center-framing',
      note: 'Đặt nhân vật và điểm tụ ở chính giữa khung gần như mọi cảnh, biến đối xứng thành giọng kể chứ không chỉ là trang trí.',
    },
    {
      id: 'planimetric-composition',
      note: 'Máy vuông góc với tường phía sau, nhân vật xếp hàng ngang như trên sân khấu hoặc trong ảnh chụp tập thể.',
    },
    {
      id: 'whip-pan',
      note: 'Lia ngoắt nối hai điểm nhìn trong cùng không gian, thay cho shot-reverse-shot thông thường và mang nhịp hài khô.',
    },
    {
      id: 'overhead-shot',
      note: 'Cảnh chèn nhìn thẳng từ trên xuống cho đồ vật, sách vở, bản đồ, bàn tay, như trang sổ tay của nhân vật.',
    },
    {
      id: 'tracking-shot',
      note: 'Trượt ngang dài qua bối cảnh mặt cắt, giới thiệu cả một thế giới như lật từng trang sách tranh.',
    },
    {
      id: 'slow-motion',
      note: 'Quay chậm đi cùng nhạc pop ở khoảnh khắc nhân vật xuất hiện hoặc chia tay, kéo dài cảm xúc vốn bị kìm nén.',
    },
    {
      id: 'aspect-ratio',
      note: 'Đổi tỉ lệ khung để đánh dấu thời kỳ trong The Grand Budapest Hotel, và đổi qua lại giữa các tỉ lệ trong The French Dispatch.',
    },
  ],
  keyFilms: [
    {
      film: 'Rushmore',
      year: 1998,
      note: 'Quay phim Robert Yeoman. Định hình bộ công cụ: lia ngoắt, cảnh chèn từ trên xuống, nhạc rock Anh thập niên 1960 và nhân vật đứng giữa khung.',
    },
    {
      film: 'The Royal Tenenbaums',
      year: 2001,
      note: 'Quay phim Robert Yeoman. Gia đình thiên tài sa sút trong ngôi nhà như sân khấu, mỗi nhân vật một bộ trang phục gần như không đổi.',
    },
    {
      film: 'The Life Aquatic with Steve Zissou',
      year: 2004,
      note: 'Quay phim Robert Yeoman. Con tàu Belafonte dựng dạng mặt cắt và sinh vật biển làm bằng hoạt hình stop-motion của Henry Selick.',
    },
    {
      film: 'Fantastic Mr. Fox',
      year: 2009,
      note: 'Hoạt hình stop-motion; Anderson áp nguyên quy tắc đối xứng và trượt ngang lên một thế giới búp bê thật.',
    },
    {
      film: 'Moonrise Kingdom',
      year: 2012,
      note: 'Quay phim Robert Yeoman trên Super 16mm. Bảng màu vàng nâu cuối hè và cú máy mở đầu đi qua các phòng trong nhà Bishop.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      note: 'Quay phim Robert Yeoman. Ba tỉ lệ khung cho ba thời kỳ, sắc hồng và tím, khách sạn và phong cảnh dựng bằng mô hình thu nhỏ.',
    },
    {
      film: 'The French Dispatch',
      year: 2021,
      note: 'Quay phim Robert Yeoman. Chuyển qua lại giữa đen trắng và màu, giữa các tỉ lệ khung, mỗi bài báo một phong cách.',
    },
  ],
  schools: [],
  references: [
    { title: 'The Wes Anderson Collection', author: 'Matt Zoller Seitz', year: 2013, kind: 'book' },
    { title: 'Wes Anderson', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Wes_Anderson' },
    { title: 'The Grand Budapest Hotel', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/The_Grand_Budapest_Hotel' },
  ],
} satisfies Person;
