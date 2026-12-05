import type { Person } from '../types';

export default {
  id: 'denis-villeneuve',
  name: 'Denis Villeneuve',
  roles: ['director'],
  born: 1967,
  country: 'Canada',
  tagline:
    'Con người như chấm nhỏ trong không gian khổng lồ: kiến trúc lạnh, bóng người ngược sáng, sương bụi và âm trầm rung lồng ngực.',
  summary:
    'Denis Villeneuve (sinh 1967 ở Québec, Canada) bắt đầu bằng phim tiếng Pháp tại quê nhà: August 32nd on Earth (1998), Maelström (2000), Polytechnique (2009) quay đen trắng về vụ xả súng tại trường Bách khoa Montréal năm 1989, rồi Incendies (2010), phim được đề cử Oscar phim nói tiếng nước ngoài. Những phim này đã chứa hạt giống của phong cách về sau: nhịp chậm, bạo lực được quan sát từ xa, nhân vật bị nuốt trong cảnh quan.\n\nTừ Prisoners (2013), ông làm phim ở Mỹ với những nhà quay phim hàng đầu: [[roger-deakins|Roger Deakins]] ở Prisoners, Sicario (2015) và Blade Runner 2049 (2017), Bradford Young ở Arrival (2016), Greig Fraser ở Dune (2021) và Dune: Part Two (2024). Cùng họ, Villeneuve xây một ngữ pháp thống nhất: [[extreme-wide-shot|toàn cảnh cực rộng]] với khối kiến trúc hoặc địa hình đè lên những hình người tí hon, [[silhouette|bóng người ngược sáng]], khoảng trống lớn trong khung, sương và bụi để khuếch tán ánh sáng, và một bảng màu hẹp gần như đơn sắc cho mỗi thế giới. Deakins và Fraser đều giành Oscar quay phim với phim của ông.\n\nÔng kể chuyện bằng cảm giác về quy mô và áp lực nhiều hơn bằng cú cắt nhanh. Đoàn xe vượt biên vào Juárez trong Sicario được nhìn từ những [[aerial-shot|cảnh trên không]] khiến nó nhỏ bé giữa sa mạc, trong khi nhạc của Jóhann Jóhannsson nện như nhịp tim; vỏ tàu ngoài hành tinh trong Arrival là một khối tối treo lơ lửng giữa mây mù. Âm trầm tần số thấp và [[silence|khoảng lặng]] làm phần việc mà nhiều phim hành động khác giao cho nhạc dồn dập. Villeneuve không thuộc một trường phái nào, nhưng ông là người đưa nhịp chậm và sự chiêm nghiệm vào dòng phim kinh phí lớn của Hollywood.',
  signature: [
    'Hình người tí hon trước khối khổng lồ: nhóm nhà khoa học đứng dưới vỏ tàu bầu dục trong Arrival, K đi giữa những bức tượng khổng lồ đổ nát ở Las Vegas trong Blade Runner 2049, những đoàn người nhỏ xíu trên đồi cát trong Dune.',
    'Bóng ngược sáng lúc chạng vạng: trong Sicario, đội đặc nhiệm đi xuống bóng tối trên nền trời hoàng hôn, chỉ còn đường viền người và vũ khí, một trong những khung hình được nhắc tới nhiều nhất của Roger Deakins.',
    'Bầu không khí đặc: sương mù, bụi cam và tuyết trong Blade Runner 2049 vừa khuếch tán ánh sáng vừa xoá chi tiết, biến không gian thành mảng màu gần như đơn sắc.',
    'Điểm nhìn qua thiết bị: cuộc đột kích đường hầm trong Sicario xen giữa kính nhìn đêm và camera nhiệt, khiến khán giả nhìn bằng mắt người lính trong bóng tối.',
    'Đen trắng hồng ngoại: các cảnh trên hành tinh Giedi Prime trong Dune: Part Two quay bằng máy chuyển sang ghi hồng ngoại, dưới mặt trời đen da người trắng bệch và bóng đổ trông lạ lùng.',
  ],
  techniques: [
    {
      id: 'extreme-wide-shot',
      note: 'Toàn cảnh cực rộng là đơn vị cơ bản: kiến trúc, sa mạc hay biển mây chiếm gần hết khung, con người chỉ là một vạch nhỏ.',
    },
    {
      id: 'silhouette',
      note: 'Nhân vật thường bị rút thành đường viền tối trước nền trời, cửa sổ hoặc ánh sáng nhân tạo, giấu nét mặt để giữ bí ẩn và đe doạ.',
    },
    {
      id: 'negative-space',
      note: 'Khoảng trống chiếm phần lớn khung trong Arrival và Dune, để không gian tự đè nặng lên nhân vật.',
    },
    {
      id: 'aerial-shot',
      note: 'Cảnh trên không trong Sicario và Dune thiết lập quy mô và cho cảm giác bị theo dõi từ trên cao.',
    },
    {
      id: 'point-of-view',
      note: 'Sicario chuyển sang hình ảnh kính nhìn đêm và camera nhiệt để đặt khán giả vào vị trí người lính trong đường hầm.',
    },
    {
      id: 'monochromatic-color',
      note: 'Mỗi thế giới một gam: Las Vegas cam bụi trong Blade Runner 2049, Giedi Prime đen trắng trong Dune: Part Two.',
    },
    {
      id: 'silence',
      note: 'Khoảng lặng và âm trầm tần số thấp thay cho nhạc nền dồn dập, khiến căng thẳng ngấm dần thay vì bùng nổ.',
    },
  ],
  keyFilms: [
    {
      film: 'Incendies',
      year: 2010,
      note: 'Quay phim André Turpin. Bi kịch gia đình xuyên qua nội chiến ở một đất nước Trung Đông, đề cử Oscar phim nói tiếng nước ngoài.',
    },
    {
      film: 'Prisoners',
      year: 2013,
      note: 'Quay phim Roger Deakins. Mưa, trời xám và nội thất tối của một thị trấn Pennsylvania; căng thẳng kéo dài bằng nhịp chậm.',
    },
    {
      film: 'Sicario',
      year: 2015,
      note: 'Quay phim Roger Deakins. Đoàn xe vào Juárez, cảnh hoàng hôn ngược sáng và cuộc đột kích qua camera nhiệt; nhạc Jóhann Jóhannsson.',
    },
    {
      film: 'Arrival',
      year: 2016,
      note: 'Quay phim Bradford Young. Ánh sáng mềm, tương phản thấp, sương mù quanh vỏ tàu; cấu trúc thời gian được dựng bởi Joe Walker.',
    },
    {
      film: 'Blade Runner 2049',
      year: 2017,
      note: 'Quay phim Roger Deakins, giải Oscar quay phim. Mỗi khu vực một gam màu: Los Angeles xám mưa, Las Vegas cam bụi.',
    },
    {
      film: 'Dune',
      year: 2021,
      note: 'Quay phim Greig Fraser, giải Oscar quay phim. Sa mạc Arrakis quay ở Jordan và Abu Dhabi, quy mô sử thi với hình người tí hon.',
    },
    {
      film: 'Dune: Part Two',
      year: 2024,
      note: 'Quay phim Greig Fraser. Cảnh Giedi Prime quay hồng ngoại đen trắng; các trận chiến trên cát đặt trong khung cực rộng.',
    },
  ],
  schools: [],
  references: [
    { title: 'The Art and Soul of Blade Runner 2049', author: 'Tanya Lapointe', year: 2017, kind: 'book' },
    { title: 'The Art and Soul of Dune', author: 'Tanya Lapointe', year: 2020, kind: 'book' },
    { title: 'Denis Villeneuve', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Denis_Villeneuve' },
  ],
} satisfies Person;
