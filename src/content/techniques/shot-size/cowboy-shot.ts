import type { Technique } from '../../types';

export default {
  id: 'cowboy-shot',
  category: 'shot-size',
  name: 'Cowboy Shot',
  nameVi: 'Cỡ cảnh cao bồi',
  aliases: ['American shot', 'Plan américain', 'Trung cảnh kiểu Mỹ', 'Cỡ cảnh ngang đùi'],
  tagline: 'Khung hình cắt ngang giữa đùi để gương mặt và khẩu súng bên hông cùng nằm trong một hình.',
  definition:
    'Cowboy shot đóng khung nhân vật từ giữa đùi lên tới đỉnh đầu. Điểm cắt nằm ở quãng giữa hông và đầu gối, không chạm khớp nào, vừa đủ thấp để giữ lại bao súng, bàn tay buông cạnh hông và thắt lưng. Tên gọi tiếng Anh đến từ phim miền Tây, nơi người xem cần thấy cùng lúc ánh mắt tay súng và bàn tay sắp rút súng của anh ta.\n\nNó hẹp hơn [[medium-wide-shot]], vốn cắt quanh đầu gối, và rộng hơn [[medium-shot]], vốn cắt ở thắt lưng. Tên Pháp "plan américain" thường được dùng cho cả hai cỡ ngang đùi và ngang gối. Điều làm nên một cowboy shot đúng nghĩa là có thứ đáng nhìn ở tầm hông: súng, kiếm, nắm tay, chiếc cặp, hay đơn giản là thế đứng dạng chân của một người sẵn sàng hành động.',
  purpose: [
    'Nối ý định với công cụ: ánh mắt ở phần trên khung và vũ khí ở phần dưới tạo thành một câu hoàn chỉnh, khán giả chờ bàn tay cử động.',
    'Tạo dáng anh hùng: thân trên chiếm phần lớn khung, vai mở, hông vững, nhân vật trông tự tin và sẵn sàng.',
    'Giữ căng thẳng trước khi nổ súng: hai người đối mặt ở cỡ này cho thấy khoảng cách tay tới súng, thứ quyết định ai sống.',
    'Phô trang phục và đạo cụ thân trên: thắt lưng, áo giáp, bao súng, phù hiệu đều lọt trong khung.',
  ],
  whenToUse: [
    'Đối đầu, đấu súng, giây phút trước một trận đánh.',
    'Lần xuất hiện mang tính biểu tượng của một nhân vật có vũ khí hoặc trang phục đặc trưng.',
    'Cảnh nhân vật bước về phía máy với quyết tâm đã rõ.',
    'Cảnh thoại đứng mà bàn tay có việc để làm: cầm ly, xoay chìa khoá, đặt tay lên bao súng.',
    'Không nên dùng khi không có gì ở tầm hông đáng nhìn: lúc đó một trung cảnh gọn hơn.',
  ],
  howTo: [
    'Đặt mép dưới khung ở giữa đùi, dưới bao súng hoặc dưới đầu ngón tay buông thõng chừng một gang. Không cắt ngang khớp háng và không cắt đúng gối.',
    'Hạ máy xuống ngang hông đến ngang bụng (0,9–1,1 m) và hơi ngước lên. Góc thấp nhẹ làm nhân vật vững và lớn hơn, đồng thời đưa vũ khí lại gần ống kính.',
    'Với cảm biến Super 35: ống 35mm cách chừng 3 m, ống 50mm cách chừng 4,5 m. Leone và nhiều phim miền Tây hay dùng ống dài hơn (75–100mm) từ xa để nén hậu cảnh vào sau lưng nhân vật.',
    'Cho diễn viên đứng hơi nghiêng hoặc dạng chân rộng bằng vai, tay cách bao súng vài phân. Bàn tay phải nằm trong khung suốt cú máy.',
    'Trong cảnh đối đầu, quay cùng một cỡ, cùng tiêu cự, cùng độ cao máy cho cả hai bên để khi dựng qua lại hai người cân sức.',
    'Kết hợp theo trình tự kinh điển: toàn cảnh xác lập vị trí, cowboy shot từng người, rồi cận dần vào tay và mắt.',
    'Ít tiền: chân máy hạ thấp và một ống 50mm là đủ. Điều quan trọng là độ cao máy và điểm cắt, không phải thiết bị.',
  ],
  pitfalls: [
    'Cắt quá cao làm mất bao súng hoặc bàn tay, khung thành một trung cảnh thường và mất lý do tồn tại.',
    'Đặt máy ngang mắt rồi chúc xuống: thân trên bị dồn, nhân vật mất vẻ uy nghi. Hạ máy xuống tầm hông.',
    'Dùng cho nhân vật không có gì ở tầm hông và không có ý định hành động, khung hình thành dáng điệu rỗng.',
    'Hai bên đối đầu quay ở hai cỡ hoặc hai độ cao khác nhau khiến một người vô tình trông yếu hơn.',
  ],
  specs: [
    { label: 'Điểm cắt', value: 'Giữa đùi, dưới bao súng hoặc đầu ngón tay' },
    { label: 'Ống kính', value: '35–50mm; 75–100mm khi muốn nén hậu cảnh' },
    { label: 'Khoảng cách', value: '3–4,5 m với ống 35–50mm (Super 35)' },
    { label: 'Độ cao máy', value: 'Ngang hông đến bụng, 0,9–1,1 m, hơi ngước' },
  ],
  examples: [
    {
      film: 'High Noon',
      year: 1952,
      director: 'Fred Zinnemann',
      craft: 'Quay phim: Floyd Crosby',
      scene:
        'Cảnh sát trưởng Will Kane đi một mình trên con phố vắng của thị trấn, tìm người giúp trước giờ băng cướp tới. Ngôi sao trên ngực và khẩu súng bên hông cùng nằm trong khung.',
      why: 'Khung hình giữ cả gương mặt lo âu lẫn khẩu súng ông sẽ phải dùng một mình. Trách nhiệm và nỗi sợ hiện ra trong cùng một hình.',
    },
    {
      film: 'A Fistful of Dollars',
      year: 1964,
      director: 'Sergio Leone',
      craft: 'Quay phim: Massimo Dallamano',
      scene:
        'Trận đấu cuối: người lạ không tên bước ra từ làn khói, áo poncho phủ vai, đối mặt Ramón và băng của hắn giữa phố.',
      why: 'Cỡ ngang đùi cho thấy chiếc poncho che thứ gì đó ở ngực và bàn tay gần bao súng. Khán giả chờ cả hai bí mật cùng lộ ra.',
    },
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      director: 'Sergio Leone',
      craft: 'Quay phim: Tonino Delli Colli',
      scene:
        'Ba tay súng đứng thành tam giác trên sân đá giữa nghĩa trang Sad Hill. Phim cắt qua lại giữa ba người, mỗi người hiện từ đùi trở lên với bàn tay lơ lửng cạnh súng.',
      why: 'Cowboy shot là nấc giữa của một chuỗi siết dần từ toàn cảnh tới mắt. Nó là lúc khán giả đo khoảng cách từ tay tới súng của từng người.',
    },
    {
      film: 'The Matrix',
      year: 1999,
      director: 'Lana Wachowski, Lilly Wachowski',
      craft: 'Quay phim: Bill Pope',
      scene:
        'Neo quyết định không chạy nữa và quay lại đối mặt đặc vụ Smith trên sân ga tàu điện ngầm. Hai người đứng hai đầu sân ga, tay buông cạnh hông, giấy báo bay ngang.',
      why: 'Phim khoa học viễn tưởng mượn nguyên ngữ pháp đấu súng miền Tây. Khung ngang đùi báo cho khán giả biết Neo đã thôi làm con mồi.',
    },
    {
      film: 'Wonder Woman',
      year: 2017,
      director: 'Patty Jenkins',
      craft: 'Quay phim: Matthew Jensen',
      scene:
        'Diana trèo khỏi chiến hào và bước qua vùng đất không người, giơ khiên và vòng tay đỡ đạn trong lúc tiến về phía trước.',
      why: 'Khung hình giữ gương mặt quyết liệt cùng khiên, giáp và thanh kiếm sau lưng. Dáng anh hùng của phim miền Tây được trao cho một nữ chiến binh.',
    },
  ],
  history:
    'Khung cắt giữa đùi đến gối xuất hiện trong phim Mỹ khoảng 1909–1910, khi các hãng như Vitagraph đưa máy lại gần diễn viên hơn lệ thường. Giới làm phim Pháp gọi nó là "plan américain", cỡ cảnh kiểu Mỹ. Cách giải thích phổ biến rằng khung này sinh ra để lấy bao súng của cao bồi là một lối nói gọn về sau: ban đầu nó được dùng cho mọi thể loại, và mục đích là thấy mặt diễn viên rõ hơn.\n\nDù vậy, phim miền Tây đúng là nơi nó tìm được lý do tồn tại rõ nhất. Trong phim của John Ford, Howard Hawks hay Anthony Mann những năm 1930–1950, tay súng thường hiện từ đùi trở lên vì đó là khung nhỏ nhất còn chứa được cả mặt lẫn súng. Tên "cowboy shot" trong tiếng Anh ra đời từ thực tế ấy.\n\nThập niên 1960, [[sergio-leone|Sergio Leone]] biến cỡ cảnh này thành một nấc trong nghi thức đấu súng của phim miền Tây Ý: toàn cảnh, ngang đùi, cận mặt, đặc tả mắt và tay, kéo dài theo nhạc Ennio Morricone. Từ đó, phim hành động, phim siêu anh hùng và cả phim khoa học viễn tưởng mượn lại khung này mỗi khi cần một dáng đứng anh hùng, kể cả khi thứ ở bên hông không còn là súng lục.',
  milestones: [
    { year: 'khoảng 1909–1910', text: 'Phim Mỹ bắt đầu cắt diễn viên ở quãng đùi đến gối. Người Pháp đặt tên "plan américain".' },
    { year: '1939', text: 'Stagecoach của John Ford đưa phim miền Tây trở lại hàng phim lớn, kéo theo ngữ pháp hình ảnh của thể loại.' },
    { year: '1952', text: 'High Noon xây cả phim quanh hình ảnh một cảnh sát trưởng đơn độc với khẩu súng bên hông.' },
    { year: '1964–1966', text: 'Bộ ba phim Dollars của Sergio Leone biến khung ngang đùi thành một bước trong nghi thức đấu súng.' },
    { year: '1999', text: 'The Matrix mượn khung đấu súng miền Tây cho trận đối đầu trên sân ga tàu điện ngầm.' },
  ],
  artistry:
    'Cowboy shot là ví dụ rõ về việc một thể loại nặn ra ngữ pháp hình ảnh cho riêng mình. Trong phim miền Tây, nó cô đọng cả đạo lý của thể loại vào một khung: con người và vũ khí, lương tâm ở phía trên, bạo lực ở phía dưới. André Bazin, khi viết về phim miền Tây, coi thể loại này là dạng sử thi của điện ảnh Mỹ, và dáng đứng trong khung ngang đùi chính là tư thế của người hùng sử thi ấy.\n\nSức mạnh đó cũng là cái bẫy. Vì quá gắn với hình ảnh anh hùng, cowboy shot dễ thành dáng điệu tạo sẵn cho áp phích: nhân vật đứng dạng chân, nhìn xa xăm, không vì lý do gì trong truyện. Phim siêu anh hùng dùng nó nhiều đến mức thành phản xạ. Những lần dùng hay đều giữ đúng logic ban đầu: có thứ gì đó ở tầm hông mà khán giả đang nín thở chờ.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 3, cost: 1 },
  moods: ['power', 'tension', 'energy'],
  related: [
    { id: 'medium-wide-shot', note: 'Cắt thấp hơn, quanh đầu gối, thiên về không gian và nhóm người hơn là vũ khí.' },
    { id: 'medium-shot', note: 'Cắt ở thắt lưng: mất bao súng và bàn tay, gần gương mặt hơn.' },
    { id: 'over-the-hip', note: 'Biến thể đối đầu: máy đặt sau hông một tay súng, nhìn qua bao súng tới đối thủ.' },
    { id: 'hip-level', note: 'Độ cao máy đi kèm quen thuộc, đưa vũ khí lại gần ống kính.' },
    { id: 'low-angle', note: 'Ngước nhẹ từ tầm hông làm nhân vật vững và uy nghi hơn.' },
    { id: 'extreme-close-up', note: 'Nấc cuối trong chuỗi đấu súng của Leone: từ ngang đùi siết tới đôi mắt.' },
  ],
  references: [
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Nguồn gốc khung kiểu Mỹ trong giai đoạn 1909–1913.' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Các tiểu luận về phim miền Tây.' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'American shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/American_shot' },
  ],
} satisfies Technique;
