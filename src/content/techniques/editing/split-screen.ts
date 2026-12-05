import type { Technique } from '../../types';

export default {
  id: 'split-screen',
  category: 'editing',
  name: 'Split Screen',
  nameVi: 'Chia màn hình',
  aliases: ['Chia khung', 'Multi-screen', 'Đa màn hình', 'Polyvision'],
  tagline: 'Khung hình bị chia làm hai hay nhiều ô, và khán giả cùng lúc thấy những điều đang xảy ra ở những nơi khác nhau.',
  definition:
    'Split screen (chia màn hình) là kỹ thuật chia khung hình thành hai hay nhiều vùng, mỗi vùng chiếu một hình riêng cùng lúc. Đường chia có thể thẳng đứng, nằm ngang, chéo, hoặc là các ô có viền như trang truyện tranh. Hai nhân vật ở hai đầu dây điện thoại, kẻ săn và con mồi ở hai căn phòng, hay cùng một sự kiện nhìn từ hai góc máy đều có thể hiện diện cạnh nhau.\n\nKhác với [[cross-cutting|dựng song song]], vốn luân phiên hai tuyến hành động theo thời gian, split screen đặt chúng vào cùng một thời điểm trên màn ảnh và để khán giả tự chọn nhìn đâu. Khác với [[superimposition|chồng hình]], các hình không xuyên vào nhau mà chiếm những vùng riêng. Một dạng khác là split screen vô hình: hai lần quay cùng một khung được ghép dọc theo một đường giấu khéo, cho một diễn viên đóng cặp song sinh.',
  purpose: [
    'Nhấn tính đồng thời: hai sự việc xảy ra cùng lúc được thấy cùng lúc, không phải suy ra qua cắt dựng; khán giả cảm nhận trực tiếp sự trùng khớp hoặc trớ trêu.',
    'So sánh và đối chiếu: đặt hai phản ứng, hai lối sống, kỳ vọng và thực tế cạnh nhau biến khung hình thành một phép so sánh.',
    'Tạo hồi hộp: khán giả thấy mối nguy đang tiến tới ở ô này trong khi nạn nhân vô tư ở ô kia, biết nhiều hơn nhân vật.',
    'Nén thông tin và dồn nhịp: nhiều ô hình cùng lúc tạo cảm giác dồn dập, đa chiều, hợp với phim thể thao, phim phi vụ, phim tài liệu sự kiện.',
    'Nối hai người ở xa: đường chia vừa tách vừa nối như dây điện thoại, gợi sự gần gũi hoặc khoảng cách giữa họ.',
  ],
  whenToUse: [
    'Cuộc gọi điện thoại hay gọi video mà phản ứng của cả hai người đều quan trọng.',
    'Cảnh hồi hộp khi kẻ đe doạ và nạn nhân ở hai không gian khác nhau tiến dần về cùng một thời điểm.',
    'So sánh trực tiếp: kỳ vọng và thực tế, hai phiên bản ký ức, hai nhân vật làm cùng một việc.',
    'Phim phi vụ, thể thao, tài liệu sự kiện cần cho thấy nhiều điểm diễn ra đồng thời.',
    'Không nên dùng khi một trong các ô không có gì đáng xem: khán giả bị chia sự chú ý mà không nhận lại được gì.',
  ],
  howTo: [
    'Thiết kế từ tiền kỳ: vẽ storyboard cho từng ô theo đúng tỉ lệ sau khi chia (một nửa khung 2,39:1 chỉ còn khoảng 1,2:1), vì bố cục cho cả khung sẽ bị cắt mất phần quan trọng.',
    'Bố cục mỗi ô hướng về đường chia: hai nhân vật gọi điện nên nhìn về phía nhau qua đường chia, để khung được đọc như một cuộc đối thoại chứ không như hai đoạn video rời.',
    'Khớp ánh sáng, màu và cỡ cảnh giữa các ô nếu muốn đồng nhất; cố ý làm khác (ấm và lạnh, rộng và chặt) nếu muốn đối lập.',
    'Với split screen vô hình cho một diễn viên đóng hai vai: khoá máy trên chân chắc, không đổi tiêu cự, khẩu độ và điểm nét; quay hai lượt ở hai nửa khung, đặt đường ghép theo một cạnh có sẵn như khung cửa hay góc tường, dùng người đóng thế quay lưng làm điểm nhìn.',
    'Ở bàn dựng, dựng từng ô như một mạch riêng rồi ghép bằng crop hoặc mask; quyết định viền chia cứng, viền đen vài pixel hay mép mềm vô hình.',
    'Dẫn sự chú ý bằng âm thanh: tại mỗi thời điểm chỉ một ô giữ tiếng chính, hoặc chuyển tiếng qua lại, để khán giả biết nên nhìn đâu.',
    'Thử độ dài: split screen mệt mắt hơn khung đơn; giữ đoạn chia vừa đủ để ý đồ so sánh hay đồng thời rõ ràng rồi trở về khung đơn.',
  ],
  pitfalls: [
    'Các ô cùng chuyển động mạnh và cùng có thoại, khán giả không biết nhìn đâu; ưu tiên một ô tại mỗi thời điểm bằng âm thanh hoặc chuyển động.',
    'Bố cục gốc không tính trước việc chia, nhân vật bị cắt đầu hoặc nằm sát đường chia; quay rộng hơn hoặc thiết kế khung cho từng ô từ đầu.',
    'Ánh sáng hai lượt quay lệch nhau trong split screen vô hình làm lộ đường ghép; khoá đèn, quay liền hai lượt, tránh ánh sáng tự nhiên thay đổi.',
    'Dùng split screen như hiệu ứng trang trí không mang nghĩa so sánh hay đồng thời, bộ phim mang dáng dấp video ca nhạc.',
  ],
  specs: [
    { label: 'Số ô phổ biến', value: '2 ô dọc; 3–4 ô cho cảnh đồng thời nhiều điểm' },
    { label: 'Đường chia', value: 'Cứng, viền đen vài pixel, hoặc mép mềm vô hình' },
    { label: 'Split screen vô hình', value: 'Máy khoá cố định, đường ghép theo cạnh có sẵn trong bối cảnh' },
    { label: 'Âm thanh', value: 'Một ô giữ tiếng chính tại mỗi thời điểm' },
    { label: 'Thời phim nhựa', value: 'Che nửa khung khi quay, tua lại, quay nửa kia; hoặc ghép ở máy in quang học' },
  ],
  variants: [
    {
      name: 'Chia đôi điện thoại',
      text: 'Hai người ở hai đầu dây chiếm hai nửa khung, thường nhìn về phía nhau qua đường chia. Dạng quen thuộc nhất, đặc biệt trong phim hài lãng mạn.',
    },
    {
      name: 'Đa màn hình',
      text: 'Nhiều ô cùng lúc, có ô nhỏ ô lớn, tạo nhịp dồn dập. Thịnh hành cuối thập niên 1960 với The Thomas Crown Affair và Woodstock.',
    },
    {
      name: 'Split screen vô hình',
      text: 'Hai lượt quay cùng khung được ghép theo một đường giấu, để một diễn viên xuất hiện hai lần, như Hayley Mills trong The Parent Trap (1961).',
    },
    {
      name: 'Polyvision',
      text: 'Ba màn ảnh đặt cạnh nhau chiếu bằng ba máy chiếu đồng bộ, khi thì nối thành một toàn cảnh, khi thì là ba hình khác nhau. Do Abel Gance dùng trong Napoléon.',
    },
    {
      name: 'Nhiều ô thời gian thực',
      text: 'Mỗi ô là một cú máy liên tục quay đồng thời, khán giả tự dựng phim bằng mắt mình. Dạng cực đoan nhất là Timecode (2000) với bốn ô.',
    },
  ],
  examples: [
    {
      film: 'Napoléon',
      year: 1927,
      director: 'Abel Gance',
      scene:
        'Ở phần kết về chiến dịch nước Ý, màn ảnh mở rộng thành ba màn đặt cạnh nhau, chiếu bằng ba máy chiếu đồng bộ. Có lúc ba hình nối thành một toàn cảnh cực rộng của đoàn quân, có lúc ba hình khác nhau đặt cạnh nhau như một bộ tranh ba tấm.',
      why: 'Gance gọi hệ thống này là Polyvision. Ba hình cạnh nhau cho phép ông đặt các hình ảnh song song thay vì nối tiếp, biến dựng phim từ tuần tự thành đồng thời, một ý tưởng đi trước thời đại vài thập niên.',
    },
    {
      film: 'Pillow Talk',
      year: 1959,
      director: 'Michael Gordon',
      scene:
        'Jan (Doris Day) và Brad (Rock Hudson) phải dùng chung một đường dây điện thoại. Màn ảnh chia đôi cho hai người cãi nhau qua điện thoại, có cảnh cả hai cùng nằm trong bồn tắm ở hai căn hộ, bố cục khiến họ như đang nằm cạnh nhau.',
      why: 'Split screen cho phép phim hài lãng mạn đặt hai người chưa từng gặp mặt vào cùng một khung, tạo cảm giác gần gũi vừa ngây thơ vừa gợi tình trong giới hạn kiểm duyệt của thời đó.',
    },
    {
      film: 'Carrie',
      year: 1976,
      director: 'Brian De Palma',
      craft: 'Dựng phim: Paul Hirsch',
      scene:
        'Tại vũ hội, sau khi bị dội máu lợn, Carrie trút cơn giận bằng năng lực ngoại cảm. Màn hình chia đôi: một bên là gương mặt Carrie đứng bất động, bên kia là cửa đóng sập, vòi cứu hoả phun nước và hỗn loạn trong hội trường.',
      why: 'Split screen nối nguyên nhân và hậu quả trong cùng một khung: ánh nhìn của Carrie ở ô này, sự tàn phá ở ô kia. Khán giả thấy năng lực của cô vận hành trực tiếp mà không cần cảnh giải thích.',
    },
    {
      film: 'Annie Hall',
      year: 1977,
      director: 'Woody Allen',
      craft: 'Dựng phim: Ralph Rosenblum',
      scene:
        'Alvy và Annie cùng lúc kể với chuyên gia tâm lý của mỗi người về đời sống chăn gối. Hai phòng trị liệu đặt cạnh nhau: Alvy than hầu như chẳng bao giờ, chắc ba lần một tuần; Annie than suốt ngày, ba lần một tuần.',
      why: 'Một con số, hai cách nhìn. Split screen làm phép so sánh tức thì mà cắt dựng phải mất vài giây mới làm được, và tiếng cười nổ ra đúng ở khoảng cách giữa hai ô.',
    },
    {
      film: 'Kill Bill: Vol. 1',
      year: 2003,
      director: 'Quentin Tarantino',
      craft: 'Dựng phim: Sally Menke',
      scene:
        'Elle Driver cải trang y tá đi dọc hành lang bệnh viện, chuẩn bị ống tiêm thuốc độc trên một nửa màn hình; nửa kia là Cô dâu nằm hôn mê trên giường bệnh.',
      why: 'Khán giả thấy mối nguy tiến tới và nạn nhân bất lực cùng lúc, kiểu hồi hộp mà Tarantino mượn thẳng từ De Palma. Split screen kéo dài sự chờ đợi mà không cần cắt qua lại.',
    },
    {
      film: '(500) Days of Summer',
      year: 2009,
      director: 'Marc Webb',
      scene:
        'Tom tới dự tiệc ở nhà Summer với hy vọng hàn gắn. Màn ảnh chia đôi có chú thích: bên trái là kỳ vọng, bên phải là thực tế, hai phiên bản của cùng một buổi tối diễn ra song song.',
      why: 'Hai ô bắt đầu gần như giống nhau rồi tách dần, và khán giả đau cùng Tom khi ô thực tế lệch khỏi ô kỳ vọng từng chút một. Khoảng cách giữa mơ ước và sự thật trở thành thứ nhìn thấy được.',
    },
  ],
  history:
    'Split screen có từ rất sớm. Nhà làm phim Anh George Albert Smith đã ghép hai vùng hình trong một khung ở Santa Claus (1898). Thời kỳ đầu, cách làm là che một phần khung bằng mặt nạ khi quay, tua phim lại rồi quay phần còn lại. Suspense (1913) của Lois Weber và Phillips Smalley chia khung thành nhiều ô, có những ô hình tam giác, để cho thấy cùng lúc cuộc gọi cầu cứu và kẻ đột nhập trong nhà. Năm 1927, Abel Gance đẩy ý tưởng tới cực điểm với Polyvision trong Napoléon.\n\nThời [[classical-hollywood|Hollywood cổ điển]], split screen chủ yếu phục vụ hai việc: cuộc gọi điện thoại trong phim hài lãng mạn như Pillow Talk (1959), và split screen vô hình cho một diễn viên đóng hai vai, như Hayley Mills trong The Parent Trap (1961). Cuối thập niên 1960, đa màn hình bùng nổ cùng mỹ học thời đại: Grand Prix (1966), The Thomas Crown Affair (1968) và phim tài liệu Woodstock (1970), nơi [[thelma-schoonmaker|Thelma Schoonmaker]] và [[martin-scorsese|Martin Scorsese]] nằm trong ê-kíp dựng hàng giờ tư liệu nhiều máy thành các ô hình song song.\n\n[[brian-de-palma|Brian De Palma]] biến split screen thành chữ ký riêng, từ Sisters (1972) tới Carrie (1976) và Snake Eyes (1998). Máy quay kỹ thuật số mở ra thử nghiệm mới: Timecode (2000) của Mike Figgis chia màn ảnh làm bốn, mỗi ô là một cú máy liên tục quay cùng lúc trong thời gian thực. Khi khán giả đã quen với màn hình gọi video nhiều ô, split screen lại xuất hiện thường xuyên trong phim điện ảnh và phim truyền hình.',
  milestones: [
    { year: '1898', text: 'George Albert Smith ghép hai vùng hình trong một khung ở Santa Claus, một trong những ví dụ sớm nhất.' },
    { year: '1913', text: 'Suspense của Lois Weber và Phillips Smalley dùng khung chia nhiều ô cho một cảnh hồi hộp qua điện thoại.' },
    { year: '1927', text: 'Abel Gance trình chiếu Napoléon với Polyvision, ba màn ảnh đặt cạnh nhau.' },
    { year: '1961', text: 'The Parent Trap dùng split screen vô hình để Hayley Mills đóng cả hai chị em sinh đôi.' },
    { year: '1968', text: 'The Thomas Crown Affair đưa đa màn hình thành phong cách thời thượng.' },
    { year: '1976', text: 'Carrie của Brian De Palma dùng split screen cho cảnh vũ hội.' },
    { year: '2000', text: 'Timecode của Mike Figgis chia màn ảnh làm bốn cú máy liên tục quay đồng thời.' },
  ],
  artistry:
    'Split screen đặt ra một câu hỏi mà cắt dựng truyền thống né tránh: nếu khán giả được tự chọn nhìn đâu thì sao? Theo nghĩa đó, nó gần với tinh thần của [[deep-focus|lấy nét sâu]] hơn là của dựng phim, dù nó đạt được điều đó bằng cách ghép hình. Ở dạng hay nhất, như trong phim De Palma, split screen tạo ra thứ hồi hộp mà cắt qua lại không có được: hai dòng thời gian chạy song song không ngắt quãng, và khán giả thấy khoảng cách giữa chúng thu hẹp từng giây.\n\nGiới hạn của nó là sự chú ý của con người. Mắt chỉ đọc kỹ được một vùng tại một thời điểm, nên split screen dễ gây mệt hoặc thành trang trí khi các ô không thật sự đối thoại với nhau. Đa màn hình thập niên 1960 nhanh chóng lỗi mốt và gắn chặt với thời của nó; split screen cuộc gọi điện thoại thì dễ thành sáo. Kỹ thuật này đắt giá nhất khi chính đường chia mang nghĩa: khoảng cách giữa hai người, giữa kỳ vọng và thực tế, giữa kẻ săn và con mồi.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['tension', 'comedy', 'energy', 'objectivity'],
  related: [
    { id: 'cross-cutting', note: 'Cùng kể hai tuyến song song, nhưng dựng song song luân phiên theo thời gian còn split screen cho chúng xuất hiện cùng lúc.' },
    { id: 'superimposition', note: 'Chồng hình cho hai hình xuyên vào nhau; split screen đặt chúng ở hai vùng tách bạch.' },
    { id: 'split-diopter', note: 'Dễ nhầm tên: split diopter chia vùng nét trong một cú máy duy nhất, không ghép hai hình.' },
    { id: 'deep-focus', note: 'Cùng mục tiêu để khán giả tự chọn nhìn đâu, nhưng lấy nét sâu làm điều đó trong một không gian thống nhất.' },
    { id: 'frame-within-frame', note: 'Các ô có viền của split screen là một dạng khung trong khung được tạo ở hậu kỳ.' },
    { id: 'wipe', note: 'Một wipe dừng giữa chừng tạo ra split screen; nhiều phim dùng wipe để mở hoặc đóng một đoạn chia màn hình.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Split screen effect', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Split_screen_(video_production)' },
  ],
} satisfies Technique;
