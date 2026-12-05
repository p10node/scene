import type { Technique } from '../../types';

export default {
  id: 'montage',
  category: 'editing',
  name: 'Montage',
  nameVi: 'Dựng montage',
  aliases: ['Montage sequence', 'Chuỗi montage', 'Trường đoạn montage', 'Montage Xô viết'],
  tagline: 'Hàng tháng tập luyện, cả một cuộc hôn nhân hay một cuộc nổi dậy được nén vào vài phút hình ảnh nối nhau theo nhạc và theo ý.',
  definition:
    'Montage có hai nghĩa. Trong tiếng Pháp và trong lý thuyết châu Âu, montage chỉ chính việc dựng phim, và với trường phái [[soviet-montage|montage Xô viết]], nó là một nguyên lý: nghĩa sinh ra từ va chạm giữa các cú máy chứ không nằm sẵn trong từng cú. Trong cách dùng của Hollywood và của nghề hiện nay, montage chỉ một trường đoạn gồm nhiều cú máy ngắn, thường không lời thoại và có nhạc phủ, nén một quá trình dài thành vài chục giây hay vài phút.\n\nMột chuỗi montage trông như một loạt khoảnh khắc chọn lọc: đấm bao cát, chạy lên bậc thang, mồ hôi, đồng hồ, tờ lịch. Khác [[cross-cutting]], montage không theo dõi các hành động song song theo thời gian thực; khác [[elliptical-editing|dựng tỉnh lược]] trong một cảnh, nó từ bỏ hẳn sự liên tục để kể bằng các mẫu đại diện. Bài này bàn cả hai nghĩa, vì chuỗi montage Hollywood là hậu duệ thực dụng của lý thuyết Xô viết.',
  purpose: [
    'Nén thời gian: kể một quá trình kéo dài nhiều tuần, nhiều năm (tập luyện, yêu nhau, xây dựng, sa sút) trong vài phút mà khán giả vẫn cảm được độ dài và công sức.',
    'Sinh nghĩa từ va chạm: đặt hai hình ảnh cạnh nhau để khán giả tự rút ra ý thứ ba, một khái niệm không hình đơn lẻ nào chứa được.',
    'Tạo cảm xúc bằng nhịp và nhạc: độ dài cú máy, tốc độ cắt và bản nhạc phủ dựng nên cao trào cảm xúc không cần lời thoại.',
    'Tổng hợp một trạng thái: chuỗi hình ảnh rời rạc vẽ nên một thành phố, một thời đại, một cơn nghiện hay một nỗi cô đơn.',
    'Đổi nhịp phim: sau những cảnh thoại dài, một chuỗi montage cho khán giả thở và đẩy câu chuyện nhanh tới hồi tiếp theo.',
  ],
  whenToUse: [
    'Nhân vật cần thay đổi qua một quãng dài (luyện tập, học hỏi, sa ngã) mà câu chuyện không cần từng bước cụ thể.',
    'Kể lại cả một cuộc đời, một mối quan hệ hay một giai đoạn lịch sử ở phần mở đầu hoặc chỗ chuyển giữa hai hồi.',
    'Truyền một ý trừu tượng (quyền lực, bạo lực, nổi dậy) qua liên tưởng hình ảnh thay vì lời thoại.',
    'Diễn tả lặp lại và nghiện ngập: một chuỗi hành động nhỏ lặp đi lặp lại, mỗi lần một nhanh hơn.',
    'Không nên dùng montage để lướt qua phần phát triển nhân vật quan trọng nhất: khán giả sẽ thấy sự thay đổi chưa được trả giá.',
  ],
  howTo: [
    'Xác định điểm đầu, điểm cuối của quá trình cần nén và một dấu hiệu thị giác cho tiến triển: thời gian chạy bền giảm, ngôi nhà cao dần, mái tóc bạc dần.',
    'Lên danh sách 10–30 khoảnh khắc đại diện, mỗi khoảnh khắc là một cú máy ngắn mang một ý rõ. Ưu tiên chi tiết cụ thể và cận cảnh hơn toàn cảnh chung chung.',
    'Quay mỗi khoảnh khắc gọn nhưng để dư 2–3 giây đầu cuối. Thay đổi thời tiết, trang phục, ánh sáng giữa các cú để đánh dấu thời gian trôi.',
    'Chọn nhạc trước khi dựng, hoặc dựng trên nhạc tạm: montage kiểu Hollywood thường cắt theo phách, và đoạn cao trào của nhạc trùng với khoảnh khắc thành công.',
    'Ráp theo cấu trúc tăng dần: cú máy 2–4 giây ở đầu, rút về 0,5–1 giây ở cao trào. Đặt các hình tương phản hoặc tương đồng cạnh nhau để tạo nghĩa, đừng chỉ xếp theo thứ tự thời gian.',
    'Dùng mối nối phụ trợ khi cần: dissolve cho ký ức trôi chậm, whip pan hoặc match cut cho nhịp nhanh, chồng hình cho những chuỗi hồi tưởng.',
    'Kiểm tra đoạn kết: khán giả phải thấy rõ nhân vật hoặc tình thế đã khác so với đầu chuỗi.',
  ],
  pitfalls: [
    'Sáo ngữ: chạy bộ lúc bình minh, lịch rơi từng tờ, báo quay tròn đã bị dùng tới mức thành trò cười. Tìm biểu hiện riêng của nhân vật và thế giới của phim.',
    'Dùng montage để lấp chỗ kịch bản chưa giải quyết được, khiến sự thay đổi của nhân vật thiếu thuyết phục.',
    'Để nhạc làm hết việc: hình chỉ minh hoạ bài hát, bỏ nhạc đi là chuỗi sụp đổ. Mỗi cú máy cần mang một thông tin hoặc một bước tiến.',
    'Thiếu cấu trúc: các cú máy cùng độ dài, cùng cỡ cảnh, không tăng tiến, khiến chuỗi lê thê dù chỉ dài hai phút.',
  ],
  specs: [
    { label: 'Số cú máy', value: 'Khoảng 10–40 cú cho một chuỗi 1–4 phút' },
    { label: 'Độ dài cú máy', value: '2–4 giây ở đầu, rút về 0,5–1 giây ở cao trào' },
    { label: 'Âm thanh', value: 'Nhạc phủ, thường bỏ hoặc hạ thấp tiếng hiện trường' },
    { label: 'Chuyển cảnh phụ', value: 'Cắt theo phách, dissolve, whip pan, chồng hình' },
  ],
  variants: [
    {
      name: 'Montage độ dài (metric)',
      text: 'Cắt theo độ dài tuyệt đối của cú máy, bất kể nội dung trong khung; các cú ngắn dần để tăng nhịp. Eisenstein xếp đây là dạng sơ đẳng nhất.',
    },
    {
      name: 'Montage nhịp điệu (rhythmic)',
      text: 'Độ dài cú máy được quyết định bởi chuyển động bên trong khung, như nhịp bước của hàng lính trên bậc thang Odessa.',
    },
    {
      name: 'Montage âm điệu (tonal)',
      text: 'Nối các cú máy theo sắc thái cảm xúc chung của chúng: ánh sáng, sương mù, nhịp sóng nước, tạo một không khí thống nhất.',
    },
    {
      name: 'Montage trí tuệ (intellectual)',
      text: 'Đặt cạnh nhau những hình ảnh để sinh ra một khái niệm trừu tượng, như ba tượng sư tử đá trong Battleship Potemkin hay cảnh lò mổ trong Strike.',
    },
    {
      name: 'Chuỗi montage Hollywood',
      text: 'Trường đoạn nhiều cú ngắn có nhạc phủ, nén thời gian theo một tiến trình: tập luyện, yêu đương, thăng tiến, sa sút. Từ thập niên 1930, các hãng lớn có người và bộ phận chuyên làm loại trường đoạn này.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Dựng phim: Sergei Eisenstein',
      scene:
        'Sau khi chiến hạm nã pháo vào trụ sở chỉ huy quân đội ở Odessa, Eisenstein nối liền ba cú máy quay ba tượng sư tử đá ở ba tư thế khác nhau: nằm ngủ, ngẩng đầu, đứng dậy.',
      why: 'Ba bức tượng bất động được dựng thành một con sư tử đang thức dậy, hình ảnh không tồn tại ở bất cứ đâu ngoài bàn dựng. Khán giả đọc ra một ý: dân chúng đã vùng lên. Đây là ví dụ kinh điển của montage tạo nghĩa bằng cách đặt các hình cạnh nhau.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Dựng phim: Robert Wise',
      scene:
        'Cuộc hôn nhân đầu của Kane được kể qua một chuỗi bữa sáng tại cùng một bàn ăn, nối nhau bằng những cú lia nhanh. Từ âu yếm, hai vợ chồng dần ít lời, cãi nhau, rồi im lặng, mỗi người cầm một tờ báo ở hai đầu bàn.',
      why: 'Nhiều năm hôn nhân được nén vào khoảng hai phút. Cùng một khung cảnh lặp lại khiến khán giả đo được sự xa cách qua khoảng cách bàn ăn, cử chỉ và những câu thoại ngắn dần.',
    },
    {
      film: 'Rocky',
      year: 1976,
      director: 'John G. Avildsen',
      craft: 'Dựng phim: Richard Halsey, Scott Conrad',
      scene:
        'Rocky luyện tập cho trận đấu: chạy trên phố Philadelphia lúc sáng sớm, đấm vào những súc thịt treo trong kho lạnh, chống đẩy một tay, rồi chạy lên các bậc thang của Bảo tàng Nghệ thuật Philadelphia và giơ tay trên đỉnh, trên nền bài "Gonna Fly Now" của Bill Conti.',
      why: 'Chỉ trong vài phút, một tay đấm hết thời trở thành người sẵn sàng lên võ đài. Lần đầu chạy lên bậc thang ở đoạn trước, Rocky mệt rã rời; lần này anh lên tới đỉnh. Cấu trúc tăng tiến và bản nhạc biến chuỗi này thành khuôn mẫu cho mọi montage tập luyện về sau.',
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Dựng phim: Jay Rabinowitz',
      scene:
        'Mỗi lần các nhân vật dùng ma tuý, phim chèn một chuỗi cực ngắn các đặc tả lặp lại: tờ tiền cuộn lại, bột trắng, mạch máu, đồng tử giãn ra, đi kèm âm thanh phóng đại. Cả chuỗi chỉ dài vài giây.',
      why: 'Montage nhịp nhanh lặp đi lặp lại biến cơn nghiện thành một nghi thức máy móc. Mỗi lần chuỗi trở lại, khán giả nhận ra nhân vật càng mất kiểm soát, và về cuối phim nhịp dựng càng trở nên điên cuồng.',
    },
    {
      film: 'Up',
      year: 2009,
      director: 'Pete Docter',
      craft: 'Dựng phim: Kevin Nolting',
      scene:
        'Chuỗi "Married Life" kể cuộc đời chung của Carl và Ellie trong khoảng bốn phút không lời thoại: đám cưới, sửa nhà, mơ có con rồi biết không thể, dành dụm cho chuyến đi Thác Thiên Đường, rồi tuổi già và bệnh tật, trên nền nhạc của Michael Giacchino.',
      why: 'Montage nén nhiều chục năm vào vài phút mà vẫn kịp có hạnh phúc, mất mát và cao trào. Chủ đề nhạc lặp lại đổi sắc thái theo từng giai đoạn, còn chiếc lọ tiết kiệm bị đập ra hết lần này đến lần khác đếm từng ước mơ bị trì hoãn.',
    },
  ],
  history:
    'Từ montage trong tiếng Pháp nghĩa là lắp ráp. Ở nước Nga Xô viết đầu thập niên 1920, xưởng thực nghiệm của Lev Kuleshov cho thấy cùng một cú máy đổi nghĩa khi đặt cạnh những cú khác, điều về sau được gọi là [[kuleshov-effect|hiệu ứng Kuleshov]], và các đạo diễn trẻ coi dựng phim là bản chất của điện ảnh. [[sergei-eisenstein|Sergei Eisenstein]] phát triển lý thuyết montage như xung đột: hai cú máy va nhau để sinh ra một khái niệm mới. Trong các bài viết cuối thập niên 1920, ông phân loại montage theo độ dài, nhịp điệu, âm điệu, bội âm và trí tuệ. Vsevolod Pudovkin thì nhấn mạnh montage như sự nối kết, xây cảnh từng viên gạch một.\n\nHollywood tiếp nhận montage theo cách thực dụng. Từ thập niên 1930, các hãng lớn dùng những trường đoạn montage để nén thời gian: lịch rơi, báo quay tròn, đoàn tàu chạy trên bản đồ. Slavko Vorkapich, người Mỹ gốc Serbia, nổi tiếng với các trường đoạn như vậy cho nhiều phim của MGM, và Don Siegel từng phụ trách bộ phận montage của Warner Bros. trước khi thành đạo diễn.\n\nTừ thập niên 1970, chuỗi montage gắn chặt với nhạc pop và nhạc phim: Rocky (1976) tạo khuôn cho montage tập luyện, video ca nhạc thập niên 1980 đưa lối cắt theo phách vào ngôn ngữ đại chúng. Đến năm 2004, Team America: World Police có hẳn một bài hát chế giễu montage tập luyện, dấu hiệu cho thấy dạng này đã thành sáo. Nhưng nguyên lý Xô viết vẫn sống trong những phim như Requiem for a Dream (2000), nơi montage là cách tái hiện trạng thái tâm lý chứ không chỉ để nén thời gian.',
  milestones: [
    { year: 'đầu 1920s', text: 'Xưởng thực nghiệm của Lev Kuleshov ở Moskva chứng minh nghĩa của cú máy phụ thuộc vào cú đứng cạnh nó.' },
    { year: '1925', text: 'Strike và Battleship Potemkin của Eisenstein đưa lý thuyết montage xung đột lên màn ảnh.' },
    { year: '1929', text: 'Eisenstein phân loại các phương pháp montage: độ dài, nhịp điệu, âm điệu, bội âm và trí tuệ.' },
    { year: '1930s', text: 'Các hãng Hollywood dùng trường đoạn montage để nén thời gian; Slavko Vorkapich nổi tiếng với các trường đoạn cho MGM.' },
    { year: '1976', text: 'Rocky tạo khuôn mẫu cho montage tập luyện trên nền nhạc.' },
    { year: '2004', text: 'Team America: World Police chế giễu montage tập luyện bằng cả một bài hát, dấu hiệu dạng này đã thành sáo.' },
    { year: '2009', text: 'Chuỗi "Married Life" trong Up chứng minh montage vẫn có thể là đoạn xúc động nhất của một bộ phim.' },
  ],
  artistry:
    'Montage là nơi điện ảnh tuyên bố mình khác nhiếp ảnh và sân khấu: nghĩa không nằm trong từng hình mà ở khoảng giữa chúng. Với Eisenstein, đó là con đường để phim nói được những ý trừu tượng như áp bức hay cách mạng. André Bazin phản bác rằng montage áp đặt cách hiểu lên khán giả, và đề cao [[long-take|cú máy dài]] vì nó tôn trọng sự mơ hồ của thực tại. Cuộc tranh luận ấy định hình lý thuyết phim suốt thế kỷ 20.\n\nChuỗi montage kiểu Hollywood có giá trị khác: nó là công cụ nén thời gian hiệu quả nhất, và khi làm tốt, như "Married Life" trong Up, nó có thể là đoạn xúc động nhất cả phim. Nhưng nó cũng là kỹ thuật dễ thành sáo nhất. Khán giả đã thuộc lòng công thức chạy bộ, nhạc dâng trào và khung hình chiến thắng; một montage hay hôm nay phải tìm được hình ảnh của riêng mình, hoặc tự ý thức và đùa với chính sự sáo mòn đó.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 5, cost: 2 },
  moods: ['energy', 'nostalgia', 'melancholy', 'awe'],
  related: [
    { id: 'kuleshov-effect', note: 'Thí nghiệm nền tảng của lý thuyết montage: nghĩa của một cú máy đổi theo cú đứng cạnh nó.' },
    { id: 'cross-cutting', note: 'Dễ nhầm: cross-cutting giữ thời gian của các tuyến song song, montage nén một quá trình bằng các mẫu đại diện.' },
    { id: 'match-cut', note: 'Thường dùng trong montage để nối các khoảnh khắc bằng hình dạng hay động tác giống nhau.' },
    { id: 'elliptical-editing', note: 'Cùng mục đích nén thời gian nhưng diễn ra trong một cảnh liên tục, kín đáo hơn.' },
    { id: 'dissolve', note: 'Chuyển cảnh truyền thống của chuỗi montage Hollywood cổ điển, gợi thời gian trôi.' },
    { id: 'superimposition', note: 'Chồng nhiều hình lên nhau là chất liệu quen thuộc của các trường đoạn montage thập niên 1930.' },
  ],
  references: [
    { title: 'Film Form', author: 'Sergei Eisenstein', kind: 'book', note: 'Các bài viết về montage xung đột và các phương pháp montage.' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Lập luận đề cao cú máy dài, phản biện montage.' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Montage (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Montage_(filmmaking)' },
  ],
} satisfies Technique;
