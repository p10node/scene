import type { Technique } from '../../types';

export default {
  id: 'silhouette',
  category: 'lighting',
  name: 'Silhouette',
  nameVi: 'Hình bóng ngược sáng',
  aliases: ['Silhouette lighting', 'Bóng đen ngược sáng', 'Hình bóng', 'Contre-jour'],
  tagline: 'Nhân vật chỉ còn là một mảng đen có đường viền sắc nét, cắt lên nền trời hay ô cửa sáng rực phía sau.',
  definition:
    'Silhouette là cách chiếu sáng trong đó chủ thể đứng giữa máy quay và một nền sáng hơn nhiều, còn mặt hướng về máy hầu như không nhận ánh sáng. Máy phơi sáng theo nền, nên người và vật chìm thành một mảng đen phẳng: không còn nét mặt, màu áo hay chất liệu, chỉ còn đường viền. Mọi thông tin phải đi qua hình dáng, tư thế và chuyển động.\n\nĐây là trường hợp cực đoan của [[backlight|ánh sáng ngược]]: backlight thông thường chỉ viền một dải sáng quanh tóc và vai trong khi mặt vẫn đủ sáng, còn silhouette bỏ hẳn phần sáng phía trước. Nó cũng khác bóng đổ, tức cái bóng nhân vật in lên tường hay mặt đất, và khác [[low-key-lighting]], nơi gương mặt vẫn được nặn khối bằng một nguồn sáng chính.',
  purpose: [
    'Giấu danh tính: khán giả biết có người ở đó nhưng không biết là ai, đang nghĩ gì. Kẻ lạ ngoài cửa, sát thủ cuối hành lang, nhân chứng cần giấu mặt đều hợp với hình bóng.',
    'Biến nhân vật thành biểu tượng: khi chi tiết cá nhân biến mất, dáng người trở thành một ký hiệu. Người cưỡi ngựa trên đường chân trời không còn là một cá nhân mà là cái chết, số phận hay huyền thoại.',
    'Ép mắt đọc hình khối: đường viền đen trên nền sáng là vùng tương phản cao nhất của khung, mắt người xem bị hút vào đó trước mọi thứ khác.',
    'Tạo khoảng cách cảm xúc: không thấy mắt nghĩa là không đọc được cảm xúc, khán giả bị đẩy ra xa để quan sát, hợp với cảnh cô độc, chia ly hoặc chiêm nghiệm.',
    'Làm đẹp bạo lực và thân thể: cảnh đánh nhau, cảnh yêu, cảnh khoả thân trong hình bóng giữ được chuyển động mà bỏ đi chi tiết trần trụi.',
  ],
  whenToUse: [
    'Lần xuất hiện đầu tiên của nhân vật phản diện hoặc nhân vật bí ẩn, khi danh tính cần được giữ lại.',
    'Hình ảnh mở hoặc kết phim cần sức nén của một tấm áp phích: người đứng trước hoàng hôn, trên đỉnh đồi, trong khung cửa.',
    'Cảnh hành động muốn nhấn vũ đạo và nhịp điệu thay vì máu me.',
    'Bối cảnh có sẵn nền sáng mạnh: cửa sổ lớn, cửa hầm, màn hình LED, sương mù có đèn rọi từ sau.',
    'Không nên dùng khi cảnh sống nhờ diễn xuất gương mặt; cắt sang một cỡ cảnh có ánh sáng trên mặt ngay khi khán giả cần đọc cảm xúc.',
  ],
  howTo: [
    'Tìm hoặc dựng nền sáng: bầu trời lúc mặt trời thấp, cửa sổ, cửa ra vào, một tấm vải trắng hay bức tường trắng được rọi đều, hoặc khói mỏng có đèn mạnh đặt phía sau. Nền càng sạch và đều, đường viền càng rõ.',
    'Đặt chủ thể giữa máy và nền, cách nền ít nhất 2–3 m để ánh sáng rọi nền không hắt ngược lên người. Tắt hết key và fill phía máy.',
    'Chặn ánh sáng phản xạ: dựng negative fill (vải đen, floppy 1,2 × 1,2 m) hai bên và sau máy. Trong phòng tường trắng, ánh sáng dội lại đủ làm lộ chi tiết mặt và phá hình bóng.',
    'Đo sáng theo nền: dùng spot meter đo vào vùng sáng của nền và đặt nó ở mức đúng sáng hoặc dư 1 stop. Chủ thể cần tối hơn nền ít nhất 4–5 stop; trên waveform, thân người nằm sát đáy.',
    'Blocking cho đường viền: xoay nhân vật nghiêng (profile) để thấy mũi, môi, cằm; tách tay khỏi thân, tách hai người khỏi nhau. Hai hình bóng chồng lên nhau sẽ dính thành một khối không đọc được.',
    'Khép khẩu về T5.6–T8 nếu muốn cả đường viền người lẫn nền cùng nét; mở khẩu lớn thì lấy nét vào mép chủ thể, không lấy nét vào nền.',
    'Ít tiền: quay lúc mặt trời sắp lặn với nhân vật đứng trên chỗ cao, hoặc đặt nhân vật trước cửa sổ và tắt đèn trong phòng. Quay điện thoại thì chạm vào vùng trời để khoá phơi sáng rồi kéo thanh sáng xuống.',
  ],
  pitfalls: [
    'Hình bóng lưng chừng: mặt nhân vật xám mờ, thấy lờ mờ chi tiết, trông như quay thiếu sáng chứ không phải chủ ý. Hoặc đen hẳn, hoặc chiếu sáng tử tế.',
    'Dáng không đọc được: nhân vật nhìn thẳng vào máy, tay ép sát thân, hoặc đứng chồng lên vật thể khác. Luôn kiểm tra đường viền trên monitor đen trắng.',
    'Nền cháy trắng mất hết sắc độ: bầu trời hoàng hôn thành một mảng trắng bệch. Phơi sáng để giữ màu nền, chấp nhận chủ thể đen hoàn toàn.',
    'Flare và quầng sáng: nguồn sáng mạnh chiếu thẳng vào ống kính phủ một lớp mờ lên vùng đen. Dùng matte box, giấu nguồn sau lưng nhân vật hoặc đổi góc máy vài độ.',
    'Lạm dụng: hình bóng rất đẹp nên dễ thành ảnh bìa vô nghĩa. Nếu cảnh không cần giấu gì và không cần biểu tượng, khán giả chỉ thấy mình bị tước mất gương mặt diễn viên.',
  ],
  specs: [
    { label: 'Chênh sáng nền/chủ thể', value: 'Tối thiểu 4–5 stop' },
    { label: 'Đo sáng', value: 'Spot meter vào nền, đặt nền ở mức đúng sáng hoặc +1 stop' },
    { label: 'Ánh sáng phía máy', value: 'Tắt hết, thêm negative fill (vải đen, floppy)' },
    { label: 'Tư thế', value: 'Nghiêng (profile), tay chân tách khỏi thân' },
    { label: 'Khẩu độ', value: 'T5.6–T8 để đường viền sắc' },
  ],
  variants: [
    {
      name: 'Silhouette toàn phần',
      text: 'Chủ thể đen tuyệt đối, không còn chi tiết nào. Mạnh về đồ hoạ, hợp cảnh rộng và hình ảnh biểu tượng.',
    },
    {
      name: 'Bán silhouette',
      text: 'Giữ lại một chút chi tiết: ánh ven trên má, ánh mắt, mép áo. Khán giả vẫn nhận ra nhân vật nhưng tâm trạng tối và kín.',
    },
    {
      name: 'Silhouette qua màn chắn',
      text: 'Hình bóng in lên rèm, giấy shoji, kính mờ, màn tắm. Nguồn sáng ở cùng phía với nhân vật, sau tấm chắn; gần với múa rối bóng.',
    },
    {
      name: 'Silhouette trong khói, sương',
      text: 'Đèn mạnh đặt sau lớp khói biến cả khoảng không thành nền sáng, người đứng trước thành bóng đen có quầng. Quen thuộc ở film noir và phim khoa học viễn tưởng.',
    },
  ],
  examples: [
    {
      film: 'The Night of the Hunter',
      year: 1955,
      director: 'Charles Laughton',
      craft: 'Quay phim: Stanley Cortez',
      scene:
        'Hai đứa trẻ trốn trong kho cỏ khô giữa đêm. Xa trên đường chân trời, gã mục sư Harry Powell cưỡi ngựa đi chậm qua, chỉ là một hình bóng nhỏ xíu, vừa đi vừa hát thánh ca.',
      why: 'Kẻ săn đuổi bị rút gọn thành một ký hiệu không mặt, bền bỉ như cơn ác mộng. Hình bóng phẳng như tranh cắt giấy cũng khớp với giọng cổ tích đen của cả phim.',
    },
    {
      film: 'The Seventh Seal',
      year: 1957,
      director: 'Ingmar Bergman',
      craft: 'Quay phim: Gunnar Fischer',
      scene:
        'Cuối phim, Thần Chết dẫn chàng hiệp sĩ và những người đồng hành nối tay nhau nhảy múa trên triền đồi. Cả đoàn chỉ là những hình bóng nhỏ in lên bầu trời u ám.',
      why: 'Không còn gương mặt, các nhân vật trở thành loài người nói chung đang đi về phía cái chết. Đây là một trong những hình ảnh được trích dẫn nhiều nhất của điện ảnh châu Âu.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Vittorio Storaro',
      scene:
        'Đội trực thăng của trung tá Kilgore xuất kích lúc rạng đông. Từng chiếc máy bay hiện thành bóng đen trên nền mặt trời cam đỏ vừa mọc.',
      why: 'Hình bóng biến cỗ máy chiến tranh thành một bầy côn trùng khổng lồ, vừa đẹp vừa ghê sợ, đúng với cách bộ phim nhìn cuộc chiến như một cơn mê.',
    },
    {
      film: 'E.T. the Extra-Terrestrial',
      year: 1982,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Allen Daviau',
      scene:
        'Elliott đạp xe chở E.T. trong giỏ, chiếc xe nhấc khỏi mặt đất và bay ngang qua mặt trăng tròn khổng lồ. Cậu bé, chiếc xe và sinh vật ngoài hành tinh chỉ là một hình bóng.',
      why: 'Hình bóng xoá mọi chi tiết kỹ xảo và giữ lại ý tưởng thuần khiết nhất: một đứa trẻ bay lên. Hình ảnh này về sau thành logo của hãng Amblin Entertainment.',
    },
    {
      film: 'Kill Bill: Vol. 1',
      year: 2003,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Giữa trận chiến ở nhà hàng House of Blue Leaves, đèn phụt tắt. Cô Dâu và băng Crazy 88 tiếp tục đấu kiếm thành những bóng đen trên nền vách ô lưới xanh lam.',
      why: 'Bạo lực chuyển thành vũ đạo và đồ hoạ thuần tuý, gợi sân khấu rối bóng. Đoạn nghỉ thị giác này cũng làm mới một trận đánh rất dài.',
    },
    {
      film: 'Skyfall',
      year: 2012,
      director: 'Sam Mendes',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'Bond bám theo sát thủ Patrice lên một toà cao ốc kính ở Thượng Hải. Hai người vật lộn trong bóng tối, trước những màn hình quảng cáo LED khổng lồ đang chạy hình sứa xanh.',
      why: 'Nguồn sáng duy nhất là nền, nên hai đối thủ gần như không phân biệt được với nhau. Cảnh đánh nhau thành một điệu múa của hai cái bóng trong mê cung kính phản chiếu.',
    },
  ],
  history:
    'Tên gọi đến từ Étienne de Silhouette, tổng kiểm soát tài chính Pháp năm 1759, nổi tiếng với các chính sách thắt lưng buộc bụng. Tên ông bị gắn vào thứ chân dung rẻ tiền nhất thời đó: hình mặt nghiêng cắt từ giấy đen. Trước cả điện ảnh, múa rối bóng ở Trung Quốc, Java hay Thổ Nhĩ Kỳ đã kể chuyện hoàn toàn bằng hình bóng trên màn sáng.\n\nĐiện ảnh tiếp nhận di sản đó rất sớm. Năm 1926, Lotte Reiniger hoàn thành The Adventures of Prince Achmed, phim hoạt hình dài lâu đời nhất còn lưu giữ được, làm hoàn toàn bằng hình cắt giấy đen. Ở phim người đóng, bóng đổ và hình bóng là công cụ quen tay của [[german-expressionism|chủ nghĩa Biểu hiện Đức]] rồi [[film-noir]]: cú máy kết The Big Combo (1955) do John Alton quay, hai dáng người đứng trong sương trước một ngọn đèn rọi, gần như là định nghĩa bằng hình của cả dòng phim. John Ford dùng khung cửa tối để đóng khung người hùng miền Tây trong The Searchers (1956).\n\nPhim màu cho hình bóng một nền mới: bầu trời hoàng hôn đỏ rực của Gone with the Wind (1939), sau này là mặt trời của Apocalypse Now và mặt trăng của E.T. Sang thời kỹ thuật số, cảm biến có dải tương phản động rộng khiến hình bóng không còn tự xảy ra khi quay ngược sáng; người quay phải chủ động phơi sáng theo nền và ép vùng tối xuống khi chỉnh màu. Nền sáng cũng đổi: màn LED và biển quảng cáo thay cho bầu trời, như trong Skyfall (2012).',
  milestones: [
    { year: '1759', text: 'Étienne de Silhouette làm tổng kiểm soát tài chính Pháp; tên ông sau đó thành tên gọi của chân dung cắt giấy đen.' },
    { year: '1926', text: 'Lotte Reiniger ra mắt The Adventures of Prince Achmed, phim hoạt hình dài làm hoàn toàn bằng hình bóng cắt giấy.' },
    { year: '1939', text: 'Gone with the Wind đặt hình bóng Scarlett trước bầu trời Technicolor đỏ rực ở Tara, mẫu hình cho vô số áp phích về sau.' },
    { year: '1955', text: 'The Big Combo kết bằng hai hình bóng trong sương, hình ảnh tiêu biểu của film noir do John Alton quay.' },
    { year: '1957', text: 'Vũ điệu Thần Chết trên triền đồi trong The Seventh Seal trở thành biểu tượng của điện ảnh nghệ thuật châu Âu.' },
    { year: '1982', text: 'E.T. bay ngang mặt trăng; hình bóng này được chọn làm logo Amblin Entertainment.' },
    { year: '2012', text: 'Skyfall dựng cả một trận đánh bằng hình bóng trước màn hình LED, nền sáng kỹ thuật số thay cho bầu trời.' },
  ],
  artistry:
    'Silhouette là ánh sáng ở dạng tối giản nhất: chỉ còn hai sắc độ, sáng và đen. Vì thế nó buộc người làm phim quay về với thứ căn bản của hình ảnh là hình dáng. Một hình bóng tốt đọc được trong nửa giây và in vào trí nhớ rất lâu, lý do nó thống trị áp phích và logo hãng phim. Nó cũng là phép thử blocking: nếu tư thế diễn viên không tự kể được chuyện khi mất hết chi tiết, vấn đề nằm ở dàn cảnh chứ không ở đèn.\n\nGiới hạn của nó nằm ngay trong sức mạnh ấy. Hình bóng tước đi gương mặt, công cụ biểu cảm quan trọng nhất của điện ảnh, nên chỉ chịu được thời lượng ngắn; kéo dài thì cảnh phim lạnh và xa. Nó cũng dễ thành sáo: đôi tình nhân trước hoàng hôn, người hùng trên đỉnh đồi. Những người dùng hay nhất, từ [[ingmar-bergman|Bergman]] đến [[roger-deakins|Roger Deakins]], đều gắn hình bóng với một lý do trong truyện: nhân vật đang bị che giấu, đang mất danh tính, hoặc đang trở thành huyền thoại.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 4, cost: 1 },
  moods: ['mystery', 'isolation', 'awe', 'dread', 'elegance'],
  related: [
    { id: 'backlight', note: 'Cùng hướng sáng từ sau, nhưng backlight chỉ viền sáng quanh chủ thể còn mặt vẫn được chiếu; silhouette bỏ hẳn ánh sáng phía trước.' },
    { id: 'low-key-lighting', note: 'Cùng họ hình ảnh tối, tương phản cao; low-key vẫn giữ một phần gương mặt, silhouette thì không.' },
    { id: 'chiaroscuro', note: 'Chiaroscuro nặn khối bằng chuyển sắc sáng tối; silhouette ép khối thành mặt phẳng hai sắc độ.' },
    { id: 'magic-hour', note: 'Bầu trời lúc mặt trời vừa lặn là nền silhouette đẹp và rẻ nhất.' },
    { id: 'profile-shot', note: 'Góc nghiêng cho đường viền mặt dễ đọc nhất, gần như bắt buộc với silhouette cận.' },
    { id: 'frame-within-frame', note: 'Khung cửa, cửa hầm, vòm cổng vừa là nền sáng vừa là khung lồng, kiểu kết hợp của The Searchers.' },
    { id: 'negative-space', note: 'Nền sáng trống quanh hình bóng chính là khoảng âm làm dáng người nổi bật.' },
  ],
  references: [
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book', note: 'Sách dạy chiếu sáng của quay phim film noir nổi tiếng, tác giả cú máy kết The Big Combo.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu về nghề quay phim, có phần nói về John Alton và ánh sáng film noir.' },
    { title: 'Silhouette', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Silhouette' },
  ],
} satisfies Technique;
