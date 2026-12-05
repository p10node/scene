import type { Person } from '../types';

export default {
  id: 'nestor-almendros',
  name: 'Néstor Almendros',
  roles: ['cinematographer'],
  born: 1930,
  died: 1992,
  country: 'Tây Ban Nha, Cuba',
  tagline:
    'Ánh sáng như thể không ai đặt đèn: nắng qua cửa sổ, ánh lửa và những phút sau hoàng hôn được canh chờ từng ngày.',
  summary:
    'Néstor Almendros (sinh năm 1930 tại Barcelona, mất năm 1992 tại New York) lớn lên ở Cuba, làm phim tài liệu tại đó sau cách mạng rồi sang Pháp đầu thập niên 1960. Ông trở thành nhà quay phim gắn bó với Éric Rohmer, từ La Collectionneuse (1967), My Night at Maud\'s (1969) tới Pauline at the Beach (1983), và với François Truffaut trong nhiều phim, mở đầu bằng The Wild Child (1970).\n\nTiếp nối cách làm của [[raoul-coutard|Raoul Coutard]], Almendros dội đèn lên trần và tường để ánh sáng nội thất mềm và có hướng như nắng từ cửa sổ, với rất ít thiết bị. Ông coi [[natural-light|ánh sáng tự nhiên]] và nguồn sáng có lý do là chuẩn mực, đi ngược lối chiếu sáng ba điểm bóng bẩy của trường quay. Cuốn tự truyện nghề A Man with a Camera của ông ghi lại chi tiết cách chiếu sáng từng phim và vẫn là tài liệu thực hành quý.\n\nỞ Mỹ, Days of Heaven (1978) của [[terrence-malick|Terrence Malick]] mang về cho ông giải Oscar: nhiều cảnh ngoại được quay trong khoảng [[magic-hour|giờ vàng]] ngắn ngủi sau hoàng hôn, cảnh đêm dựa vào ánh lửa và đèn dầu. Ông còn được đề cử Oscar cho Kramer vs. Kramer (1979), The Blue Lagoon (1980) và Sophie\'s Choice (1982). Những năm cuối đời, ông đồng đạo diễn các phim tài liệu tố cáo việc đàn áp người đồng tính và người bất đồng chính kiến ở Cuba, như Improper Conduct (1984).',
  signature: [
    'Ánh sáng dội: thay vì chiếu thẳng, đèn được hắt lên trần hoặc tường trắng để tạo một nguồn mềm, đều và có hướng, như trong các căn hộ và nhà nghỉ ở phim Rohmer, nơi người xem khó nhận ra có đèn.',
    'Cửa sổ là nguồn sáng chính: nội cảnh được chiếu từ phía cửa sổ thật, chấp nhận để phần sâu của căn phòng tối đi, như các cuộc trò chuyện mùa tuyết trong My Night at Maud\'s (1969).',
    'Canh giờ vàng: nhiều cảnh ngoại của Days of Heaven (1978) được quay trong khoảng thời gian ngắn sau khi mặt trời lặn, khi cả bầu trời thành một nguồn sáng mềm khổng lồ không để lại bóng gắt.',
    'Lửa làm nguồn sáng: các cảnh đêm của Days of Heaven dựa vào ánh lửa và đèn dầu làm nguồn sáng chính, kể cả trận cháy cánh đồng lúa mì.',
    'Hình ảnh kiểu phim câm: The Wild Child (1970) quay đen trắng và dùng iris để mở, đóng cảnh, gợi điện ảnh thời kỳ đầu đúng với câu chuyện cuối thế kỷ 18.',
  ],
  techniques: [
    {
      id: 'natural-light',
      note: 'Coi ánh sáng ban ngày và nguồn sáng có thật là điểm xuất phát; đèn chỉ dùng để bổ sung theo đúng hướng của nguồn tự nhiên.',
    },
    {
      id: 'magic-hour',
      note: 'Days of Heaven là ví dụ kinh điển: đoàn phim chờ khoảng sáng ngắn sau hoàng hôn để quay những cảnh đồng lúa mì mềm và không bóng.',
    },
    {
      id: 'practical-lighting',
      note: 'Đèn dầu, nến, lửa trong khung vừa là đạo cụ vừa là nguồn sáng thật, nổi bật ở các cảnh đêm của Days of Heaven.',
    },
    {
      id: 'motivated-lighting',
      note: 'Mọi nguồn sáng phải có lý do trong bối cảnh, thường là cửa sổ; ông hạn chế đèn viền và đèn fill không có nguồn gốc.',
    },
    {
      id: 'hard-vs-soft-light',
      note: 'Ánh sáng dội lên trần và tường tạo nguồn mềm lớn, thay cho đèn chiếu thẳng gắt của lối quay trường quay.',
    },
    {
      id: 'black-and-white',
      note: 'My Night at Maud\'s và The Wild Child cho thấy khả năng dựng chất liệu và chiều sâu chỉ bằng thang xám.',
    },
    {
      id: 'iris-shot',
      note: 'Truffaut dùng iris trong The Wild Child như một lời gửi tới phim câm; hình đen trắng của Almendros khiến lựa chọn này tự nhiên.',
    },
  ],
  keyFilms: [
    {
      film: 'My Night at Maud\'s',
      year: 1969,
      director: 'Éric Rohmer',
      note: 'Đen trắng, tuyết và nội thất Clermont-Ferrand; cuộc trò chuyện dài trong căn hộ được chiếu sáng như thể chỉ có đèn phòng.',
    },
    {
      film: 'Claire\'s Knee',
      year: 1970,
      director: 'Éric Rohmer',
      note: 'Mùa hè quanh hồ Annecy, ánh sáng ngoài trời tự nhiên làm nền cho một bộ phim gần như chỉ có hội thoại.',
    },
    {
      film: 'The Wild Child',
      year: 1970,
      director: 'François Truffaut',
      note: 'Phim đầu tiên với Truffaut, quay đen trắng, dùng iris gợi lại ngữ pháp phim câm.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      note: 'Giải Oscar quay phim. Giờ vàng, ánh lửa và cánh đồng lúa mì ở Alberta (Canada); Haskell Wexler quay bổ sung một phần khi Almendros phải trở về Pháp làm phim với Truffaut.',
    },
    {
      film: 'Kramer vs. Kramer',
      year: 1979,
      director: 'Robert Benton',
      note: 'Đề cử Oscar. Ánh sáng căn hộ New York tiết chế, hầu như không gây chú ý, để diễn xuất làm trung tâm.',
    },
    {
      film: 'Sophie\'s Choice',
      year: 1982,
      director: 'Alan J. Pakula',
      note: 'Đề cử Oscar. Các hồi tưởng về trại tập trung mang màu nhạt và lạnh, tách hẳn khỏi hiện tại ấm áp ở Brooklyn.',
    },
  ],
  schools: ['french-new-wave'],
  references: [
    {
      title: 'A Man with a Camera',
      author: 'Néstor Almendros',
      year: 1984,
      kind: 'book',
      note: 'Bản tiếng Anh của tự truyện nghề Un homme à la caméra (1980), mô tả cách chiếu sáng từng phim.',
    },
    {
      title: 'Improper Conduct',
      year: 1984,
      kind: 'film',
      note: 'Phim tài liệu Almendros đồng đạo diễn với Orlando Jiménez Leal về việc đàn áp người đồng tính ở Cuba.',
    },
    { title: 'Néstor Almendros', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/N%C3%A9stor_Almendros' },
  ],
} satisfies Person;
