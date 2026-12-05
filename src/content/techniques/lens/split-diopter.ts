import type { Technique } from '../../types';

export default {
  id: 'split-diopter',
  category: 'lens',
  name: 'Split Diopter',
  nameVi: 'Kính diopter nửa khung',
  aliases: ['Split-field diopter', 'Split-focus diopter', 'Split diopter shot', 'Kính cận nửa khung'],
  tagline: 'Nửa thấu kính cận gắn trước ống kính cho hai mặt phẳng nét trong một khung: gương mặt sát máy và người ở cuối phòng cùng sắc, giữa họ là một vệt nhoè.',
  definition:
    'Split diopter là một thấu kính cận (close-up diopter) bị cắt đôi, gắn trước ống kính chính sao cho nó chỉ che một nửa khung hình. Nửa khung nhìn qua thấu kính cận lấy nét được ở rất gần, thường 0,3–1 m; nửa còn lại nhìn thẳng qua ống kính chính và lấy nét ở xa như bình thường. Kết quả là hai vùng nét tách biệt trong cùng một hình: một vật sát máy ở bên này, một nhân vật ở xa bên kia, cả hai cùng rõ.\n\nDấu hiệu nhận biết là đường ranh: một dải nhoè chạy dọc nơi mép kính cắt qua khung. Khác với [[deep-focus|lấy nét sâu]] thật, khoảng không gian nằm giữa hai mặt phẳng nét vẫn nhoè, nên hình ảnh có vẻ phi tự nhiên, hơi giống hai cảnh ghép vào nhau. Khác với [[rack-focus|chuyển nét]], hai chủ thể được thấy rõ cùng lúc thay vì lần lượt.',
  purpose: [
    'Đặt hai sự việc cạnh nhau trong cùng thời điểm: người nói và người nghe lén, kẻ săn và con mồi, hành động và phản ứng, không cần cắt qua lại.',
    'Tạo căng thẳng bằng thông tin kép: khán giả thấy rõ thứ ở hậu cảnh mà nhân vật ở tiền cảnh không quay lại nhìn, hoặc ngược lại.',
    'Gây cảm giác bất thường: hai vùng nét cùng tồn tại trái với kinh nghiệm thị giác, khiến cảnh mang không khí hoang tưởng, bị theo dõi.',
    'Gắn một chi tiết với một con người: vật chứng, điện thoại, vũ khí ở sát máy và người liên quan ở xa cùng nằm trong một câu hình ảnh.',
    'Thay cho nét sâu khi thiếu sáng: giữ được khẩu lớn, tiêu cự dài hoặc ống anamorphic mà vẫn có hai lớp rõ.',
  ],
  whenToUse: [
    'Cảnh nghe lén, theo dõi, chờ đợi, nơi hai nhân vật ở hai khoảng cách và chỉ một bên biết về bên kia.',
    'Cảnh điều tra, nghiên cứu, làm việc với thiết bị: màn hình hoặc đồ vật sát máy và người thao tác phía sau.',
    'Phim giật gân, kinh dị, hoang tưởng mang tinh thần thập niên 1970, khi muốn hình ảnh có chút kiểu cách cố ý.',
    'Khi blocking có một ranh giới tự nhiên trong khung, như mép tường, cột, khung cửa, vùng tối, để giấu đường ranh.',
    'Không nên dùng nếu diễn viên hoặc máy phải di chuyển ngang qua giữa khung: vật vắt qua đường ranh sẽ lộ ngay thủ thuật.',
  ],
  howTo: [
    'Chọn độ mạnh của kính theo khoảng cách tiền cảnh. Với ống chính lấy nét ở xa, kính +1 cho nét ở khoảng 1 m, +2 ở khoảng 0,5 m, +3 ở khoảng 0,33 m. Bộ kính thường gồm +1/2, +1, +2, +3.',
    'Gắn kính vào khay xoay của matte box, phần có kính che nửa khung chứa vật ở gần. Xoay khay để đường ranh đứng, nằm hoặc chéo theo bố cục.',
    'Bố cục trước, lấy nét sau: đặt chủ thể gần ở một nửa khung, chủ thể xa ở nửa kia, chừa một dải trung tính ở giữa. Giấu đường ranh dọc theo mép tường, cột, rèm, bóng tối hoặc nền trơn.',
    'Lấy nét hậu cảnh bằng vòng nét của ống kính chính. Lấy nét tiền cảnh bằng cách dịch vật hoặc diễn viên tới lui vài centimet, vì mặt phẳng nét của nửa có kính gần như cố định.',
    'Chọn tiêu cự và khẩu để đường ranh mềm: ống từ 50mm trở lên trên full-frame và khẩu lớn cho dải chuyển rộng, khó thấy; ống rộng khép khẩu làm đường ranh thành một vạch rõ.',
    'Cân sáng hai nửa và khoá máy: giữ khung tĩnh hoặc chỉ đẩy máy rất chậm theo trục. Lia ngang sẽ kéo đường ranh trượt qua cảnh vật.',
    'Hướng dẫn diễn viên ở tiền cảnh giữ nguyên vị trí đầu; chỉ cần ngả người vài centimet là ra khỏi vùng nét hoặc lấn sang nửa kia.',
    'Ít tiền: mua một kính close-up tròn rẻ tiền rồi cắt đôi, hoặc quay hai lần trên chân máy khoá chặt với hai điểm nét và ghép bằng mặt nạ ở hậu kỳ.',
  ],
  pitfalls: [
    'Đường ranh lộ: một vật có đường nét rõ nằm vắt qua giữa khung, nửa sắc nửa nhoè. Dọn vật đó đi hoặc dời đường ranh sang vùng trơn.',
    'Diễn viên bước qua đường ranh trong lúc diễn, cơ thể bị cắt đôi về độ nét.',
    'Hai nửa lệch sáng hoặc lệch màu vì kính làm thay đổi nhẹ lượng sáng và độ tương phản ở nửa có kính.',
    'Kích thước hai chủ thể chênh nhau quá mức và không có liên hệ ánh mắt hay hành động, khiến hình trông như hai cảnh dán vào nhau.',
    'Dùng nhiều lần liên tiếp: hiệu ứng rất dễ nhận ra nên nhanh chóng thành trò khoe kỹ thuật.',
  ],
  specs: [
    { label: 'Độ mạnh kính', value: '+1/2, +1, +2, +3 diopter' },
    { label: 'Khoảng nét tiền cảnh', value: 'Khoảng 1 m (+1), 0,5 m (+2), 0,33 m (+3)' },
    { label: 'Tiêu cự ống chính', value: 'Từ 50mm (full-frame) để đường ranh mềm' },
    { label: 'Chuyển động máy', value: 'Khung tĩnh hoặc đẩy rất chậm theo trục; tránh lia' },
    { label: 'Gắn kính', value: 'Khay xoay trong matte box, kính che một nửa khung' },
  ],
  variants: [
    {
      name: 'Đường ranh dọc',
      text: 'Dạng kinh điển: tiền cảnh bên trái hoặc phải, hậu cảnh ở nửa còn lại. Hợp với khung màn ảnh rộng, nơi mỗi nửa đủ chỗ cho một chủ thể.',
    },
    {
      name: 'Đường ranh ngang hoặc chéo',
      text: 'Xoay kính để vùng nét gần nằm ở phần dưới khung, ví dụ mặt bàn với đồ vật, và phần trên nét ở xa. Ít gặp hơn và khó giấu hơn.',
    },
    {
      name: 'Diopter toàn khung',
      text: 'Kính cận nguyên chiếc che cả khung, chỉ để lấy nét gần hơn giới hạn của ống. Là công cụ gốc mà split diopter cắt ra, thường dùng cho ống anamorphic.',
    },
    {
      name: 'Split diopter giả lập',
      text: 'Ghép hai lần quay có điểm nét khác nhau, hoặc mô phỏng bằng máy quay ảo trong hoạt hình máy tính, có khi thêm cả đường ranh nhoè để giữ cảm giác quang học.',
    },
  ],
  examples: [
    {
      film: 'The Andromeda Strain',
      year: 1971,
      director: 'Robert Wise',
      craft: 'Quay phim: Richard H. Kline',
      scene:
        'Trong phòng thí nghiệm ngầm Wildfire, nhiều khung hình giữ một gương mặt hoặc một thiết bị sát máy ở nửa này và các nhà khoa học khác làm việc ở cuối phòng trong nửa kia, tất cả cùng nét.',
      why: 'Wise dùng split diopter gần như có hệ thống trong phim. Hai lớp cùng rõ hợp với một câu chuyện về quan sát: con người chăm chú vào mẫu vật, và bộ phim chăm chú vào con người.',
    },
    {
      film: 'Jaws',
      year: 1975,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Bill Butler',
      scene:
        'Trên bãi biển, một người dân tới bắt chuyện trong khi cảnh sát trưởng Brody cố nhìn qua vai ông ta ra mặt nước. Gương mặt ở sát máy và gương mặt ở phía sau cùng sắc nét, mỗi người một nửa khung.',
      why: 'Khán giả thấy rõ cùng lúc câu chuyện vặt đang cản tầm nhìn và nỗi lo trên mặt Brody. Sự bồn chồn của nhân vật thành kết cấu của khung hình.',
    },
    {
      film: `All the President's Men`,
      year: 1976,
      director: 'Alan J. Pakula',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Woodward ngồi ở bàn gọi một loạt cuộc điện thoại lần theo tấm séc. Anh nét ở tiền cảnh; ở nửa khung kia, tận cuối toà soạn, các đồng nghiệp tụ quanh ti vi cũng nét. Máy đẩy vào rất chậm suốt nhiều phút.',
      why: 'Split diopter đặt công việc lặng lẽ của một phóng viên cạnh sự ồn ào của tin tức mà cả toà soạn đang xem. Điều thật sự quan trọng diễn ra ở nửa khung không ai để ý.',
    },
    {
      film: 'Carrie',
      year: 1976,
      director: 'Brian De Palma',
      craft: 'Quay phim: Mario Tosi',
      scene:
        'Trong lớp học, thầy giáo đọc bài thơ của Tommy Ross. Gương mặt Tommy choán tiền cảnh, còn Carrie ngồi tận cuối lớp ở nửa khung kia, và cả hai cùng nét khi cô lí nhí khen bài thơ hay.',
      why: 'De Palma nối hai học sinh thuộc hai thế giới bằng một khung hình trước khi cốt truyện nối họ. Khoảng nhoè giữa hai người chính là khoảng cách xã hội mà phim sẽ phá vỡ.',
    },
    {
      film: 'Star Trek: The Motion Picture',
      year: 1979,
      director: 'Robert Wise',
      craft: 'Quay phim: Richard H. Kline',
      scene:
        'Trên buồng lái tàu Enterprise, nhiều khung hình có một sĩ quan ở sát máy và Kirk hoặc Spock ở phía sau cùng nét khi cả phi hành đoàn nhìn lên màn hình chính.',
      why: 'Phim quay ống anamorphic trong bối cảnh tối, vùng nét rất mỏng. Split diopter cho phép Wise giữ nhiều thành viên phi hành đoàn cùng rõ trong các cảnh phản ứng tập thể.',
    },
    {
      film: 'Blow Out',
      year: 1981,
      director: 'Brian De Palma',
      craft: 'Quay phim: Vilmos Zsigmond',
      scene:
        'Jack đứng trên cầu trong công viên ban đêm, chĩa micro thu tiếng động. Một con cú choán nửa khung ở sát máy, Jack nhỏ xíu ở nửa kia, cả hai cùng nét.',
      why: 'Mỗi khung split diopter ghép một nguồn âm thanh với người đang nghe nó. De Palma biến hành vi nghe, vốn vô hình, thành một bố cục nhìn thấy được.',
    },
    {
      film: 'Toy Story 4',
      year: 2019,
      director: 'Josh Cooley',
      craft: 'Quay phim (máy quay ảo): Patrick Lin',
      scene:
        'Trong tiệm đồ cổ, cuộc trò chuyện giữa búp bê Gabby Gabby và Forky có khung hình giữ nét cùng lúc một nhân vật sát máy và một nhân vật ở sâu phía sau, với vùng chuyển nhoè ở giữa.',
      why: 'Máy tính có thể cho cả hai nhân vật cùng nét, nhưng Patrick Lin chọn mô phỏng split diopter vì đó là cách duy nhất có được khung hình ấy ngoài đời thật. Vẻ phi tự nhiên của nó cũng khiến cuộc trò chuyện với Gabby Gabby thêm rờn rợn.',
    },
  ],
  history:
    'Kính cận gắn trước ống kính là phụ kiện lâu đời của nhiếp ảnh; bản cắt đôi của nó được dùng lẻ tẻ trong phim từ khoảng thập niên 1960. Nhu cầu đến từ một vấn đề cụ thể: phim màu kém nhạy và ống anamorphic của màn ảnh rộng làm vùng nét mỏng đi, khiến kiểu nét sâu của Gregg Toland thời đen trắng gần như không thể lặp lại. Split diopter là cách đi vòng: không cần thêm ánh sáng mà vẫn có hai lớp rõ.\n\nĐạo diễn Robert Wise, người từng dựng Citizen Kane, cùng quay phim Richard H. Kline dùng nó dày đặc trong The Andromeda Strain (1971) và sau đó trong Star Trek: The Motion Picture (1979). Giữa thập niên 1970, thủ pháp xuất hiện trong nhiều phim lớn của [[new-hollywood|New Hollywood]]: Jaws, All the President\'s Men với [[gordon-willis|Gordon Willis]]. Nhưng người gắn tên mình với nó là [[brian-de-palma|Brian De Palma]]. Từ Carrie (1976) qua Dressed to Kill, Blow Out, The Untouchables tới Casualties of War, ông dùng split diopter như một phần của hệ thống hình ảnh về sự nhìn trộm và thông tin kép.\n\nSang thập niên 1990, [[quentin-tarantino|Quentin Tarantino]] dùng lại nó như một lời chào thế hệ trước, bắt đầu từ Reservoir Dogs (1992). Ngày nay máy quay nhạy sáng và hậu kỳ số cho nét sâu không để lại dấu vết, nên split diopter không còn là giải pháp cần thiết. Nó tồn tại như một lựa chọn phong cách có chủ ý: người ta dùng nó chính vì đường ranh nhoè và vẻ phi tự nhiên gợi nhớ điện ảnh thập niên 1970.',
  milestones: [
    { year: '1960s', text: 'Phim màu màn ảnh rộng làm vùng nét mỏng đi; kính diopter cắt đôi bắt đầu được dùng như một cách thay cho nét sâu.' },
    { year: '1971', text: 'The Andromeda Strain: Robert Wise và Richard H. Kline dùng split diopter xuyên suốt một bộ phim.' },
    { year: '1976', text: `Carrie và All the President's Men ra mắt cùng năm, đưa thủ pháp vào cả phim kinh dị lẫn chính kịch báo chí.` },
    { year: '1981', text: 'Blow Out: De Palma đẩy split diopter thành chữ ký, ghép âm thanh với người nghe trong từng khung.' },
    { year: '1992', text: 'Reservoir Dogs: Tarantino dùng lại split diopter như một trích dẫn điện ảnh thập niên 1970.' },
    { year: '2019', text: 'Toy Story 4 mô phỏng split diopter trong hoạt hình máy tính, dấu hiệu thủ pháp đã thành ký hiệu phong cách.' },
  ],
  artistry:
    'Split diopter là một lời nói dối quang học không buồn giấu. Mắt người không bao giờ thấy hai khoảng cách cùng nét, nên hình ảnh luôn có gì đó sai, và người dùng giỏi biến cái sai đó thành nghĩa. Trong phim De Palma, nó là hình thức thị giác của sự chia đôi ý thức: nhân vật ở đây nhưng tâm trí đặt vào thứ ở đằng kia. Nó gần với màn hình chia đôi hơn là với nét sâu, vì đặt hai hình ảnh cạnh nhau chứ không hoà chúng vào một không gian.\n\nGiới phê bình vì thế chia hai phía. Người thích coi đây là điện ảnh thuần tuý, nơi bố cục tự kể chuyện; người chê coi là kiểu cách, kéo khán giả ra khỏi phim. Ranh giới nằm ở động cơ: khung hình của Willis trong All the President\'s Men gần như không ai nhận ra có thủ thuật vì nó phục vụ trọn vẹn ý của cảnh. Dùng như một cái nháy mắt hoài cổ, split diopter chỉ là trích dẫn; dùng khi hai sự việc thật sự cần được thấy cùng lúc, nó vẫn chưa có gì thay thế.',
  ratings: { difficulty: 4, impact: 4, ubiquity: 1, cost: 1 },
  moods: ['tension', 'unease', 'mystery', 'revelation', 'dread'],
  related: [
    { id: 'deep-focus', note: 'Thứ mà split diopter bắt chước: nét sâu thật giữ cả khoảng giữa rõ nét và không có đường ranh.' },
    { id: 'rack-focus', note: 'Lựa chọn thay thế: cho thấy hai lớp lần lượt thay vì cùng lúc.' },
    { id: 'split-screen', note: 'Cùng tinh thần đặt hai hình ảnh cạnh nhau; De Palma thường dùng cả hai trong một phim.' },
    { id: 'shallow-focus', note: 'Hoàn cảnh sinh ra split diopter: vùng nét mỏng của ống dài, khẩu lớn và ống anamorphic.' },
    { id: 'anamorphic-lens', note: 'Phim anamorphic thập niên 1970 là nơi split diopter được dùng nhiều nhất.' },
    { id: 'depth-staging', note: 'Split diopter là công cụ quang học phục vụ lối dàn cảnh một gần một xa.' },
    { id: 'two-shot', note: 'Một dạng cảnh đôi đặc biệt: hai nhân vật cùng khung nhưng ở hai mặt phẳng nét riêng.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Phần về diopter và các phụ kiện quang học cận cảnh.' },
    { title: 'The Filmmaker\'s Eye: The Language of the Lens', author: 'Gustavo Mercado', year: 2019, kind: 'book' },
    { title: 'De Palma', author: 'Noah Baumbach & Jake Paltrow', year: 2015, kind: 'film', note: 'Phim tài liệu trong đó Brian De Palma tự điểm lại các phim và thủ pháp của mình.' },
    { title: 'Split-focus diopter', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Split-focus_diopter' },
  ],
} satisfies Technique;
