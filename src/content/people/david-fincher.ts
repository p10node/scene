import type { Person } from '../types';

export default {
  id: 'david-fincher',
  name: 'David Fincher',
  roles: ['director'],
  born: 1962,
  country: 'Mỹ',
  tagline:
    'Máy quay chính xác như cỗ máy: chỉ dịch chuyển khi nhân vật dịch chuyển, ánh sáng xanh vàng ủ bệnh và rất nhiều lần quay cho mỗi cảnh.',
  summary:
    'David Fincher (sinh 1962 ở Denver, Colorado) vào nghề từ hiệu ứng hình ảnh tại Industrial Light & Magic, rồi làm quảng cáo và video ca nhạc ở Propaganda Films, công ty ông đồng sáng lập, nơi ông thực hiện Vogue và Express Yourself cho Madonna. Sau trải nghiệm bị hãng can thiệp ở Alien 3 (1992), ông khẳng định mình với Se7en (1995): thành phố mưa không dứt, [[low-key-lighting|ánh sáng low-key]] với những vùng tối đặc, và một số bản in chiếu rạp được xử lý giữ bạc để màu đen sâu hơn.\n\nPhong cách Fincher là sự kiểm soát. Máy hiếm khi cầm tay; nó đặt trên dolly, Steadicam hay đầu điều khiển từ xa và di chuyển đúng bằng nhịp nhân vật, như thể bị buộc vào họ, nên khán giả gần như không cảm thấy bàn tay người quay. Ông nổi tiếng vì quay rất nhiều lần cho mỗi cảnh để diễn xuất mất đi vẻ "diễn". Bảng màu nghiêng về xanh lá và vàng, da người hơi tái, và đèn [[practical-lighting|practical]] trong khung như đèn bàn, màn hình, đèn huỳnh quang giữ vai trò nguồn sáng chính.\n\nÔng là một trong những đạo diễn lớn chuyển sớm nhất sang kỹ thuật số: Zodiac (2007) quay phần lớn bằng máy Thomson Viper, The Social Network (2010) bằng RED One, và từ đó ông thường quay rộng hơn khung chiếu để chỉnh khung, ổn định hình trong hậu kỳ. Hiệu ứng vi tính được dùng để giấu chứ không để phô: phố San Francisco thập niên 1970 trong Zodiac, gương mặt Armie Hammer ghép lên hai cơ thể để thành cặp song sinh Winklevoss trong The Social Network. Mank (2020) quay [[black-and-white|đen trắng]] tái hiện Hollywood thập niên 1930 và mang về Oscar quay phim cho Erik Messerschmidt.',
  signature: [
    'Máy buộc vào nhân vật: máy chỉ dịch chuyển khi nhân vật dịch chuyển, cùng tốc độ và hướng; khi nhân vật đứng yên, khung cũng đứng yên. Rõ nhất ở các cảnh đối thoại trong The Social Network và Gone Girl.',
    'Bảng màu xanh vàng tái: da người hơi xanh, màu đen nặng, ánh đèn huỳnh quang và đèn đường natri, từ những căn phòng ẩm thấp của Se7en tới toà soạn San Francisco Chronicle trong Zodiac.',
    'Xử lý giữ bạc: một số bản in chiếu rạp của Se7en dùng quy trình giữ lại bạc trong phim, họ hàng của bleach bypass, để màu đen sâu hơn và màu sắc nhạt đi.',
    'Chuyển động máy bất khả: Panic Room (2002) có những cú máy liền xuyên qua các tầng nhà và lọt qua quai bình cà phê, ghép từ quay thật và dựng hình 3D để vẽ toàn bộ không gian ngôi nhà.',
    'Hiệu ứng tilt-shift: cuộc đua thuyền Henley trong The Social Network được xử lý để trông như mô hình thu nhỏ, cặp song sinh Winklevoss hoá thành đồ chơi trong thế giới mà họ tưởng mình làm chủ.',
    'Dựng gấp trên nền điện tử: từ The Social Network, Kirk Baxter dựng phim (cùng Angus Wall ở hai phim đầu) và Trent Reznor cùng Atticus Ross viết nhạc; thoại dày đặc, cắt sát, nhạc synth lạnh.',
  ],
  techniques: [
    {
      id: 'low-key-lighting',
      note: 'Phần lớn khung chìm trong bóng tối, chỉ những vùng cần đọc mới được chiếu sáng, tạo không khí điều tra và nghi ngờ.',
    },
    {
      id: 'practical-lighting',
      note: 'Để đèn bàn, màn hình, đèn huỳnh quang trong khung làm nguồn chính rồi chỉ bù rất nhẹ, giúp không gian vừa tối vừa có lý do.',
    },
    {
      id: 'tracking-shot',
      note: 'Cú tracking êm, đều tốc với nhân vật, thường trên dolly hoặc đầu điều khiển từ xa, không để lộ bàn tay người quay.',
    },
    {
      id: 'color-grading',
      note: 'Grading nghiêng về xanh lá, vàng và màu đen nặng là dấu hiệu nhận ra ngay; ở Mank là đen trắng mô phỏng phim nhựa thập niên 1930.',
    },
    {
      id: 'bleach-bypass',
      note: 'Bản in giữ bạc của Se7en làm màu nhạt và đen đặc, góp phần tạo thành phố ẩm mốc của phim.',
    },
    {
      id: 'tilt-shift',
      note: 'Cảnh đua thuyền Henley trong The Social Network dùng hiệu ứng tilt-shift để thu nhỏ thế giới của cặp song sinh Winklevoss.',
    },
    {
      id: 'black-and-white',
      note: 'Mank quay bằng máy RED cảm biến đơn sắc nên đen trắng ngay từ lúc ghi hình, mô phỏng cả vết cháy cuộn phim và âm thanh mono của thời Citizen Kane.',
    },
  ],
  keyFilms: [
    {
      film: 'Se7en',
      year: 1995,
      note: 'Quay phim Darius Khondji. Mưa, bóng tối và bản in giữ bạc; đoạn danh đề mở đầu của Kyle Cooper cũng trở thành chuẩn mực.',
    },
    {
      film: 'Fight Club',
      year: 1999,
      note: 'Quay phim Jeff Cronenweth. Thế giới tái xanh của người kể chuyện mất ngủ và những cú máy dựng bằng vi tính chui vào não, lướt qua catalogue đồ nội thất.',
    },
    {
      film: 'Zodiac',
      year: 2007,
      note: 'Quay phim Harris Savides. Quay phần lớn bằng máy số Thomson Viper; San Francisco thập niên 1970 dựng lại bằng hiệu ứng vô hình.',
    },
    {
      film: 'The Social Network',
      year: 2010,
      note: 'Quay phim Jeff Cronenweth. Quay bằng RED One; đối thoại tốc độ cao, cảnh đua thuyền Henley kiểu tilt-shift, nhạc Reznor và Ross.',
    },
    {
      film: 'Gone Girl',
      year: 2014,
      note: 'Quay phim Jeff Cronenweth. Hôn nhân như một vụ án; khung tĩnh, ánh sáng lạnh và vẻ hoàn hảo bề mặt che bạo lực bên dưới.',
    },
    {
      film: 'Mank',
      year: 2020,
      note: 'Quay phim Erik Messerschmidt, giải Oscar quay phim. Đen trắng tái hiện Hollywood thời Herman Mankiewicz viết kịch bản Citizen Kane.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'David Fincher - And the Other Way Is Wrong',
      author: 'Tony Zhou',
      year: 2014,
      kind: 'video',
      note: 'Video của kênh Every Frame a Painting phân tích cách Fincher chuyển động máy theo nhân vật.',
    },
    { title: 'David Fincher', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/David_Fincher' },
    { title: 'Zodiac (film)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Zodiac_(film)' },
  ],
} satisfies Person;
