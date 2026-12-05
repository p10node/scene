import type { Technique } from '../../types';

export default {
  id: 'diagonal-composition',
  category: 'composition',
  name: 'Diagonal Composition',
  nameVi: 'Bố cục đường chéo',
  aliases: ['Diagonal lines', 'Dynamic diagonal', 'Bố cục chéo'],
  tagline: 'Các đường chính của khung cắt xiên từ góc này sang góc kia, và hình ảnh tĩnh cũng như đang trượt, đổ hay lao đi.',
  definition:
    'Diagonal composition (bố cục đường chéo) là cách sắp xếp các đường nét, hình khối và chuyển động chủ đạo của khung hình theo hướng xiên, nối gần góc này với góc đối diện. Đường chéo có thể là cầu thang, mái nhà, con đường, cánh tay giơ súng, một hàng người, một vệt sáng, hoặc hướng di chuyển của nhân vật cắt ngang khung từ trên xuống dưới. Trong khi đường ngang gợi nghỉ ngơi và đường dọc gợi đứng vững, đường chéo gợi mất cân bằng, chuyển động và năng lượng.\n\nBố cục đường chéo khác [[dutch-angle|góc máy nghiêng]]: dutch angle xoay chính máy quay làm mọi đường ngang dọc trong khung lệch đi, còn bố cục chéo giữ máy thăng bằng và sắp xếp các yếu tố xiên trong một thế giới vẫn đứng thẳng. Nó gần với [[leading-lines|đường dẫn]], vì đường chéo luôn kéo mắt theo một hướng, nhưng nhấn mạnh sức căng và động lực hơn là chỉ đường tới điểm nhấn.',
  purpose: [
    'Tạo năng lượng và chuyển động: đường chéo như đang trượt hoặc đổ, khung tĩnh cũng có đà, cảnh hành động trở nên dồn dập.',
    'Tạo xung đột thị giác: hai đường chéo ngược chiều trong cùng khung, hoặc giữa hai cú cắt liên tiếp, gợi sự va chạm của hai lực.',
    'Gợi bất an và mất cân bằng: một thế giới đầy đường xiên khiến khán giả cảm thấy không có chỗ đứng vững chắc.',
    'Tạo chiều sâu: đường chéo chạy từ tiền cảnh vào hậu cảnh dẫn mắt vào sâu trong không gian.',
    'Diễn đạt thứ bậc và hướng đi: lên dốc là vươn tới, nỗ lực; xuống dốc là sa sút, trượt ngã, như hình ảnh cầu thang trong nhiều phim về giai cấp.',
  ],
  whenToUse: [
    'Cảnh hành động, rượt đuổi, chiến đấu cần cảm giác tốc độ và va chạm.',
    'Cảnh đối đầu giữa hai phe: đặt mỗi phe trên một hướng chéo ngược nhau.',
    'Phim tâm lý, kinh dị cần một thế giới méo mó mà không muốn nghiêng máy.',
    'Cảnh lên xuống cầu thang, dốc, đồi để kể về sự thăng trầm của nhân vật.',
    'Tránh khi cảnh cần tĩnh lặng, ổn định; đường chéo luôn tạo sức căng, dùng tràn lan làm phim mệt mỏi.',
  ],
  howTo: [
    'Tìm đường chéo có sẵn trong bối cảnh: cầu thang, mái dốc, dây điện, bóng đổ, đường ray, bờ sông. Dịch máy sang ngang hoặc hạ thấp để đường đó chạy từ gần góc này tới gần góc kia.',
    'Đặt máy chéo so với tường hoặc con đường thay vì vuông góc: góc 30–60 độ biến các đường song song thành những đường chéo hội tụ.',
    'Blocking theo đường chéo: cho diễn viên đi từ góc xa phía trên xuống góc gần phía dưới, hoặc xếp một nhóm người thành hàng xiên thay vì hàng ngang.',
    'Ống rộng 18–28mm (Super 35) nhấn mạnh độ hội tụ của đường chéo vào chiều sâu; ống tele nén chúng thành những mảng xiên phẳng mang tính đồ hoạ.',
    'Dùng ánh sáng để vẽ đường chéo: vệt nắng qua rèm, bóng song cửa, đèn rọi xiên tạo đường chéo ngay trên một mặt phẳng trơn.',
    'Ở khâu dựng, nối hai khung có đường chéo ngược chiều để tạo cú va chạm thị giác, hoặc cùng chiều để giữ đà chuyển động.',
    'Phương án ít tiền: một cầu thang, một bức tường có vệt nắng xiên, hay chỉ cần đặt máy chéo góc phòng là đã có đường chéo rõ ràng.',
  ],
  pitfalls: [
    'Nhầm với nghiêng máy: xoay máy để có đường chéo khiến cả thế giới lệch, mang nghĩa bất ổn tâm lý mà cảnh có thể không cần.',
    'Đường chéo cắt ngang gương mặt hoặc đâm thẳng vào đầu nhân vật, kéo chú ý khỏi chủ thể.',
    'Quá nhiều đường chéo cạnh tranh, mắt không biết đi theo hướng nào; chọn một đường chéo chủ đạo.',
    'Hướng chéo của các cú máy liên tiếp đổi lung tung, phá mạch chuyển động và hướng màn ảnh.',
  ],
  specs: [
    { label: 'Góc máy so với tường', value: '30–60 độ thay vì vuông góc' },
    { label: 'Ống kính', value: '18–28mm để hội tụ; ống tele để phẳng hoá thành mảng xiên' },
    { label: 'Đường chủ đạo', value: 'Một đường chéo chính, nối gần góc với góc' },
    { label: 'Nguồn tạo đường chéo', value: 'Bối cảnh, blocking, ánh sáng, hướng chuyển động' },
  ],
  variants: [
    {
      name: 'Chéo đi lên',
      text: 'Đường từ góc dưới trái lên góc trên phải; với khán giả quen đọc từ trái sang phải, nó thường được cảm nhận như vươn lên, tiến tới.',
    },
    {
      name: 'Chéo đi xuống',
      text: 'Đường từ góc trên trái xuống góc dưới phải, thường được cảm nhận như sa sút, trượt dốc, rơi.',
    },
    {
      name: 'Đường chéo đối nghịch',
      text: 'Hai đường chéo ngược chiều trong cùng khung tạo hình chữ X hoặc chữ V, gợi xung đột, giao tranh.',
    },
    {
      name: 'Chéo theo chiều sâu',
      text: 'Đường chéo chạy từ tiền cảnh gần góc khung vào hậu cảnh, vừa tạo năng lượng vừa tạo chiều sâu.',
    },
    {
      name: 'Chéo đồ hoạ',
      text: 'Mảng sáng tối, bóng đổ, đường vẽ trên phông tạo hướng xiên trên một mặt phẳng, kiểu Chủ nghĩa biểu hiện Đức.',
    },
  ],
  examples: [
    {
      film: 'The Cabinet of Dr. Caligari',
      year: 1920,
      director: 'Robert Wiene',
      craft: 'Quay phim: Willy Hameister',
      scene:
        'Gã mộng du Cesare bắt cóc Jane và mang cô chạy trên những mái nhà dốc đứng. Phố xá, mái nhà, cửa sổ và cả những vệt sáng tối đều được vẽ thành đường xiên nhọn trên phông.',
      why: 'Thế giới không có một đường ngang nào đứng yên, khán giả cảm nhận sự điên loạn ngay trong hình học của bối cảnh. Đây là ví dụ kinh điển của đường chéo được dùng như ngôn ngữ biểu hiện nội tâm.',
    },
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Quay phim: Eduard Tisse',
      scene:
        'Trên bậc thang Odessa, hàng lính đi xuống thành một đường chéo đều đặn và vô cảm, trong khi đám đông chạy tán loạn theo các hướng chéo khác, có người đi ngược lên phía họng súng.',
      why: 'Eisenstein dựng xung đột bằng hình học: hướng chéo của trật tự đàn áp va vào hướng chéo của dân chúng, và các cú cắt liên tiếp đổi hướng đường chéo để khán giả cảm nhận sự va chạm. Cầu thang biến cuộc thảm sát thành một cú đổ dốc không dừng lại được.',
    },
    {
      film: 'The Night of the Hunter',
      year: 1955,
      director: 'Charles Laughton',
      craft: 'Quay phim: Stanley Cortez',
      scene:
        'Willa nằm trên giường trong căn phòng áp mái có trần dốc nhọn như vòm nhà thờ. Harry Powell đứng bên giường giơ con dao lên, ánh sáng từ cửa sổ hắt thành những mảng xiên.',
      why: 'Các đường chéo của trần nhà hội tụ phía trên hai nhân vật, biến phòng ngủ thành một nhà nguyện méo mó, đúng với kẻ sát nhân tự xưng là người của Chúa. Đường chéo tạo cùng lúc sự trang nghiêm và sự ngột ngạt.',
    },
    {
      film: 'North by Northwest',
      year: 1959,
      director: 'Alfred Hitchcock',
      craft: 'Thiết kế phần đầu phim: Saul Bass',
      scene:
        'Phần chữ đầu phim: những đường kẻ xiên cắt ngang nền xanh lá, tên đoàn phim trượt lên xuống theo các đường đó, rồi lưới đường chéo hoá thành mặt kính của một toà nhà cao tầng phản chiếu dòng xe cộ Manhattan.',
      why: 'Trước khi câu chuyện bắt đầu, lưới đường chéo đã báo hiệu một thế giới lệch hướng và chuyển động không ngừng, nơi một người bình thường sắp bị cuốn vào một hành trình ngoài tầm kiểm soát.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Quay phim: Hong Kyung-pyo',
      scene:
        'Sau khi trốn khỏi nhà Park trong cơn mưa lớn, cha con nhà Kim đi bộ về qua những bậc thang, con dốc và đường hầm dài dằng dặc, nước mưa chảy cùng chiều xuống khu bán hầm của họ đang ngập.',
      why: 'Mỗi bậc thang cắt chéo khung là một nấc tụt xuống trong thứ bậc xã hội. Hướng chéo đi xuống, lặp đi lặp lại, biến địa hình thành hình ảnh của giai cấp mà không cần lời thoại.',
    },
  ],
  history:
    'Hội hoạ Phục Hưng ưa bố cục ổn định, các hình được xếp theo tam giác, hình tháp và đường ngang. Từ thế kỷ 17, hội hoạ Baroque của Rubens hay Caravaggio đẩy hình khối theo đường chéo để diễn tả chuyển động và kịch tính, điều Heinrich Wölfflin về sau mô tả là bố cục "lùi sâu". Tranh khắc gỗ ukiyo-e Nhật Bản, như những vệt mưa xiên của Hiroshige, cũng cho thấy sức mạnh đồ hoạ của đường chéo.\n\nĐiện ảnh thập niên 1920 khai thác đường chéo theo hai hướng. [[german-expressionism|Chủ nghĩa biểu hiện Đức]] vẽ thẳng đường xiên lên phông, như trong The Cabinet of Dr. Caligari (1920), để biến bối cảnh thành tâm trạng. Ở Liên Xô, các nghệ sĩ kiến tạo như nhiếp ảnh gia Aleksandr Rodchenko chụp từ góc xiên để phá cách nhìn quen thuộc, còn [[sergei-eisenstein|Eisenstein]] lý thuyết hoá xung đột giữa các hướng đường nét như một đơn vị của montage, thể hiện rõ nhất ở cảnh bậc thang Odessa.\n\nHollywood cổ điển dùng đường chéo kín đáo hơn, chủ yếu qua ánh sáng và bối cảnh trong phim noir, hay những cầu thang trong phim Hitchcock. Ngày nay, đường chéo là công cụ quen thuộc của phim hành động để tạo năng lượng, và là chất liệu kể chuyện của những đạo diễn như [[bong-joon-ho|Bong Joon-ho]], người dùng cầu thang và dốc để vẽ sơ đồ giai cấp.',
  milestones: [
    { year: 'thế kỷ 17', text: 'Hội hoạ Baroque của Rubens, Caravaggio dùng đường chéo để diễn tả chuyển động và kịch tính.' },
    { year: '1857', text: 'Hiroshige vẽ những vệt mưa xiên trong bức Mưa rào trên cầu Shin-Ōhashi, mẫu mực của đường chéo đồ hoạ.' },
    { year: '1920', text: 'The Cabinet of Dr. Caligari vẽ đường xiên lên toàn bộ bối cảnh, biến hình học thành tâm trạng.' },
    { year: '1925', text: 'Battleship Potemkin dựng cảnh bậc thang Odessa trên xung đột của các hướng chéo.' },
    { year: '1929', text: 'Eisenstein viết về các dạng xung đột thị giác, trong đó có xung đột hướng đường nét, làm nền cho lý thuyết montage.' },
    { year: '1955', text: 'The Night of the Hunter biến trần nhà dốc thành vòm nhà nguyện méo mó.' },
    { year: '2019', text: 'Parasite dùng cầu thang và những con dốc chéo khung làm hình ảnh của thứ bậc xã hội.' },
  ],
  artistry:
    'Đường chéo là yếu tố đồ hoạ có cường độ cao nhất mà một khung hình có thể chứa. Bruce Block, trong The Visual Story, coi đường chéo là loại đường tạo cường độ thị giác mạnh hơn đường ngang và đường dọc, và đó là lý do nó xuất hiện ở rất nhiều khoảnh khắc cao trào. Những người dùng hay nhất biến nó thành nghĩa chứ không chỉ năng lượng: Eisenstein biến xung đột hướng thành xung đột giai cấp, Bong Joon-ho biến độ dốc thành khoảng cách xã hội.\n\nGiới hạn của đường chéo nằm ở chính cường độ ấy. Một phim dày đặc đường chéo khiến mắt khán giả không có chỗ nghỉ, và khi mọi khung đều căng, không khung nào còn căng. Đường chéo cũng dễ bị dùng như hiệu ứng trang trí trong quảng cáo và video ca nhạc, nơi nó tạo cảm giác năng động mà không gắn với điều gì trong câu chuyện. Bố cục chéo phát huy nhất khi được đặt cạnh những khung ổn định, ngang bằng, để sự chuyển từ tĩnh sang động tự nó trở thành một sự kiện.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 3, cost: 1 },
  moods: ['energy', 'tension', 'chaos', 'unease', 'power'],
  related: [
    { id: 'dutch-angle', note: 'Dễ nhầm nhất: dutch angle nghiêng cả máy, bố cục chéo giữ máy thăng bằng và sắp xếp các yếu tố xiên.' },
    { id: 'leading-lines', note: 'Đường chéo là dạng đường dẫn có lực mạnh nhất, vừa dẫn mắt vừa tạo sức căng.' },
    { id: 'one-point-perspective', note: 'Các đường hội tụ về điểm tụ thường hiện lên như những đường chéo đối xứng.' },
    { id: 'planimetric-composition', note: 'Đối cực: mọi đường song song với khung, không gian phẳng và tĩnh.' },
    { id: 'golden-ratio', note: 'Tam giác vàng là một cách tổ chức bố cục quanh đường chéo của khung.' },
    { id: 'low-angle', note: 'Góc máy thấp biến các đường thẳng đứng như toà nhà, cột trụ thành những đường chéo hội tụ.' },
  ],
  references: [
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Đường chéo trong hệ thống cường độ thị giác.' },
    { title: 'Film Form', author: 'Sergei Eisenstein', kind: 'book', note: 'Tiểu luận về xung đột thị giác trong montage.' },
    { title: 'Principles of Art History', author: 'Heinrich Wölfflin', year: 1915, kind: 'book' },
    { title: 'Composition (visual arts)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Composition_(visual_arts)' },
  ],
} satisfies Technique;
