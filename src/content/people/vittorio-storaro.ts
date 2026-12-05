import type { Person } from '../types';

export default {
  id: 'vittorio-storaro',
  name: 'Vittorio Storaro',
  roles: ['cinematographer'],
  born: 1940,
  country: 'Italia',
  tagline:
    'Viết bằng ánh sáng: mỗi màu là một trạng thái tâm lý, mỗi cuộc đời nhân vật được kể bằng một dải quang phổ đổi dần.',
  summary:
    'Vittorio Storaro (sinh năm 1940 tại Rome) là một trong số ít nhà quay phim coi mình là đồng tác giả của bộ phim và dựng cả một hệ thống lý thuyết cho nghề. Ông học tại Centro Sperimentale di Cinematografia, nổi lên cùng Bernardo Bertolucci với The Spider\'s Stratagem và The Conformist (1970), rồi giành ba giải Oscar quay phim cho Apocalypse Now (1979), Reds (1981) và The Last Emperor (1987).\n\nTư duy hình ảnh của Storaro xoay quanh xung đột giữa [[chiaroscuro|sáng và tối]] và ý nghĩa tâm lý của từng màu, một phần dựa trên Theory of Colours của Goethe. Ánh sáng với ông không chỉ để thấy rõ mà để kể: trong The Conformist, vệt sáng và bóng râm chia cắt gương mặt một nhân vật đang che giấu chính mình; trong The Last Emperor, bảng màu đổi theo từng chặng đời Phổ Nghi. Viết bằng ánh sáng cũng là tên bộ sách ba tập ông xuất bản về lý thuyết này.\n\nStoraro dùng [[colored-lighting|ánh sáng màu]] táo bạo hơn hầu hết đồng nghiệp Hollywood: lửa cam và khói màu ở Apocalypse Now, đèn đổi màu ngay trong cú máy ở One from the Heart (1982) của Francis Ford Coppola. Ông còn đề xuất [[aspect-ratio|tỉ lệ khung]] 2:1 mang tên Univisium làm chuẩn chung cho điện ảnh và truyền hình, và chuyển sang quay kỹ thuật số với Café Society (2016) của Woody Allen.',
  signature: [
    'Sáng tối như xung đột nội tâm: trong The Conformist (1970), cuộc trò chuyện về hang động của Plato trong văn phòng giáo sư Quadri được dàn dựng bằng chính ánh sáng cửa sổ và bóng người in trên tường, biến ẩn dụ triết học thành hình ảnh.',
    'Gương mặt nổi lên từ bóng tối: trong Apocalypse Now (1979), đại tá Kurtz phần lớn chỉ hiện ra từng mảng, đỉnh đầu và một bên mặt được ánh sáng từ trên chạm tới giữa căn phòng gần như tối hoàn toàn.',
    'Màu theo chặng đời: The Last Emperor (1987) mở đầu tuổi thơ Phổ Nghi trong Tử Cấm Thành bằng đỏ, cam, vàng ấm; các màu khác lần lượt xuất hiện khi ông lớn lên và tiếp xúc thế giới bên ngoài, với màu xanh lá gắn cùng người thầy Reginald Johnston.',
    'Đổi đèn trong cú máy: One from the Heart (1982) quay hoàn toàn trong trường quay của Zoetrope, ánh sáng thay đổi cường độ và màu ngay giữa cảnh như đèn sân khấu, để Las Vegas dựng lại đổi không khí theo tâm trạng nhân vật.',
    'Ánh sáng ấm như nhà giam: Last Tango in Paris (1972) phủ căn hộ trống bằng tông cam ấm tràn qua cửa sổ, khiến hai nhân vật xa lạ vừa gần gũi vừa như bị nhốt trong một không gian ngoài thời gian.',
  ],
  techniques: [
    {
      id: 'color-symbolism',
      note: 'Gán ý nghĩa cho từng màu theo hành trình nhân vật, rõ nhất ở The Last Emperor; với Storaro màu là một ngôn ngữ có ngữ pháp riêng.',
    },
    {
      id: 'colored-lighting',
      note: 'Dùng gel màu và khói màu như chất liệu kịch tính trong Apocalypse Now và One from the Heart, không cần lý do thực tế cho từng nguồn sáng.',
    },
    {
      id: 'chiaroscuro',
      note: 'Tương phản sáng tối mạnh để thể hiện xung đột nội tâm, từ The Conformist tới những cảnh Kurtz trong Apocalypse Now.',
    },
    {
      id: 'top-lighting',
      note: 'Ánh sáng từ trên chỉ chạm đỉnh đầu và một phần gương mặt Marlon Brando, giữ phần còn lại trong bóng tối để Kurtz giống một huyền thoại hơn một con người.',
    },
    {
      id: 'low-key-lighting',
      note: 'Nhiều nội cảnh chỉ giữ một vùng sáng nhỏ giữa khối tối lớn, buộc mắt người xem đi đúng chỗ cần nhìn.',
    },
    {
      id: 'aspect-ratio',
      note: 'Đề xuất tỉ lệ 2:1 (Univisium) làm chuẩn chung cho phim chiếu rạp và truyền hình, dung hoà màn ảnh rộng với màn hình gia đình.',
    },
  ],
  keyFilms: [
    {
      film: 'The Conformist',
      year: 1970,
      director: 'Bernardo Bertolucci',
      note: 'Kiến trúc thời phát xít, ánh sáng cửa sổ và bóng tối chia cắt khung hình; thường được nhắc là nguồn cảm hứng thị giác cho thế hệ đạo diễn New Hollywood.',
    },
    {
      film: 'Last Tango in Paris',
      year: 1972,
      director: 'Bernardo Bertolucci',
      note: 'Căn hộ trống ở Paris trong ánh sáng cam ấm, máy chuyển động chậm và mềm quanh hai nhân vật không biết tên nhau.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      note: 'Giải Oscar quay phim đầu tiên. Lửa napalm, khói màu và bóng tối quanh Kurtz đặt ánh sáng tự nhiên và ánh sáng nhân tạo vào thế đối đầu.',
    },
    {
      film: 'Reds',
      year: 1981,
      director: 'Warren Beatty',
      note: 'Giải Oscar thứ hai; sử thi về nhà báo John Reed và Cách mạng Nga với bảng màu trầm, tiết chế hơn hẳn Apocalypse Now.',
    },
    {
      film: 'One from the Heart',
      year: 1982,
      director: 'Francis Ford Coppola',
      note: 'Las Vegas dựng lại hoàn toàn trong trường quay, ánh sáng đổi màu ngay trong cảnh như một vở nhạc kịch.',
    },
    {
      film: 'The Last Emperor',
      year: 1987,
      director: 'Bernardo Bertolucci',
      note: 'Giải Oscar thứ ba. Phim phương Tây đầu tiên được phép quay trong Tử Cấm Thành, bảng màu đi theo các chặng đời của Phổ Nghi.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'Writing with Light (Scrivere con la luce)',
      author: 'Vittorio Storaro',
      kind: 'book',
      note: 'Bộ sách ba tập trình bày lý thuyết của ông về ánh sáng, màu sắc và các yếu tố trong điện ảnh.',
    },
    {
      title: 'Visions of Light',
      year: 1992,
      kind: 'film',
      note: 'Phim tài liệu về lịch sử nghề quay phim, có phỏng vấn Storaro.',
    },
    { title: 'Vittorio Storaro', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Vittorio_Storaro' },
  ],
} satisfies Person;
