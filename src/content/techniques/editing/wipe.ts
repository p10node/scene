import type { Technique } from '../../types';

export default {
  id: 'wipe',
  category: 'editing',
  name: 'Wipe',
  nameVi: 'Chuyển cảnh gạt',
  aliases: ['Gạt hình', 'Lau hình', 'Volet', 'Natural wipe', 'Clock wipe'],
  tagline: 'Một đường biên quét ngang khung hình, đẩy cảnh cũ ra ngoài và kéo cảnh mới vào theo sau nó.',
  definition:
    'Wipe (chuyển cảnh gạt) là kiểu chuyển cảnh trong đó hình mới thay thế hình cũ sau một đường biên di chuyển qua khung. Đường biên có thể là một vạch thẳng quét từ trái sang phải, từ trên xuống, chéo góc, một kim đồng hồ quay tròn, một vòng tròn nở rộng hay hai cánh cửa khép mở. Trong lúc chuyển, mỗi bên đường biên là một hình riêng, rõ nét, không hoà vào nhau.\n\nĐiểm này phân biệt wipe với [[dissolve]], nơi hai hình chồng mờ lên nhau, và với [[standard-cut|cắt thẳng]], nơi hình đổi tức thì. Wipe không giả vờ vô hình: khán giả nhìn thấy bàn tay người dựng lật trang. Vì thế nó mang sắc thái kể chuyện cố ý, hơi sân khấu, thường gợi ý "trong khi đó, ở nơi khác". [[iris-shot|Iris]] có thể coi là một dạng wipe hình tròn, còn wipe tự nhiên dùng một người hay vật đi ngang sát ống kính làm đường biên.',
  purpose: [
    'Chuyển tuyến truyện song song: đường gạt nói rõ "trong khi đó ở nơi khác" mà không ngụ ý quan hệ nhân quả giữa hai cảnh.',
    'Giữ đà chuyển động: wipe quét theo hướng hành động hoặc hướng đi của nhân vật đẩy câu chuyện tiến lên như lật trang truyện tranh.',
    'Tạo giọng kể có ý thức: vì lộ rõ thủ pháp, wipe mời khán giả thưởng thức câu chuyện như một màn trình diễn, hợp với phiêu lưu, hài và phim mang chất truyện kể.',
    'Gợi một thời kỳ điện ảnh: wipe gắn với phim Hollywood thập niên 1930, phim Kurosawa và Star Wars, nên dùng nó là gọi tên một truyền thống.',
  ],
  whenToUse: [
    'Chuyển giữa các tuyến hành động song song trong phim phiêu lưu nhiều tuyến.',
    'Phim muốn mang phong cách truyện kể cổ điển, truyện tranh, hoặc tri ân phim cũ.',
    'Chuyển cảnh trong phim hài khi chính cú gạt góp phần tạo nhịp hài.',
    'Wipe tự nhiên: khi muốn giấu cú cắt sau một người hay vật đi ngang sát ống kính.',
    'Không nên dùng trong phim tâm lý hiện thực cần sự vô hình của dựng phim: đường gạt sẽ kéo khán giả ra khỏi cảm xúc.',
  ],
  howTo: [
    'Quyết định hướng gạt từ khâu phân cảnh: hướng quét nên khớp với hướng chuyển động trên màn ảnh, ví dụ nhân vật đi sang phải thì gạt từ trái sang phải.',
    'Quay dư ít nhất 1–2 giây ở cuối cú trước và đầu cú sau; nếu muốn đường gạt dẫn theo chủ thể, đặt chủ thể của cú sau ở phía mà đường biên sẽ mở ra trước.',
    'Trên phần mềm dựng, chọn kiểu wipe (linear, clock, iris, barn door), đặt góc quét và độ dài: 12–24 frame cho wipe nhanh, tới khoảng 36 frame cho wipe chậm kiểu cổ điển.',
    'Chỉnh độ mềm mép (feather): mép cứng cho cảm giác cổ điển rõ ràng; mép mềm vài chục pixel làm wipe hiền hơn và gần với dissolve.',
    'Với wipe tự nhiên trên trường quay: cho diễn viên quần chúng hoặc đạo cụ đi ngang thật sát ống kính, che kín khung ít nhất 2–4 frame; ở bàn dựng, cắt sang cú máy sau đúng lúc khung bị che kín, hoặc dùng mask chạy theo mép vật che.',
    'Giữ nhất quán: nếu dùng wipe làm dấu câu, dùng cùng kiểu và cùng logic hướng trong cả phim để nó trở thành ngữ pháp chứ không phải trang trí.',
    'Xử lý âm thanh theo nhịp đường gạt: cắt hoặc crossfade tiếng ngắn; một tiếng vút hay một nốt nhạc nhấn có thể biến wipe thành điểm nhịp.',
  ],
  pitfalls: [
    'Dùng nhiều kiểu wipe hoa mỹ (hình sao, trái tim, xoắn ốc) khiến phim giống video trình chiếu; chọn một hai kiểu và dùng có hệ thống.',
    'Hướng gạt ngược với hướng chuyển động trên màn ảnh tạo cảm giác giật lùi; thống nhất hướng gạt với hành động.',
    'Đặt wipe giữa hai cú máy của cùng một cảnh liên tục: khán giả hiểu nhầm là chuyển địa điểm hoặc thời điểm.',
    'Wipe tự nhiên mà vật che không phủ kín khung, mép cắt lộ ra; diễn tập để vật đi sát ống kính và dùng ống kính góc rộng để vật che chiếm nhiều khung hơn.',
  ],
  specs: [
    { label: 'Độ dài chuyển cảnh', value: '12–36 frame (0,5–1,5 giây ở 24 fps)' },
    { label: 'Kiểu đường biên', value: 'Thẳng, chéo, kim đồng hồ, tròn (iris), cửa lùa' },
    { label: 'Độ mềm mép', value: 'Mép cứng cho phong cách cổ điển, feather nhẹ cho chuyển êm' },
    { label: 'Wipe tự nhiên', value: 'Vật che phủ kín khung tối thiểu 2–4 frame' },
    { label: 'Thời phim nhựa', value: 'Làm ở máy in quang học với cặp mặt nạ bổ trợ chạy đồng bộ' },
  ],
  variants: [
    {
      name: 'Wipe thẳng',
      text: 'Một vạch ngang, dọc hoặc chéo quét qua khung. Dạng phổ biến nhất, gắn với phim Kurosawa và Star Wars.',
    },
    {
      name: 'Wipe kim đồng hồ',
      text: 'Đường biên quay quanh tâm khung như kim đồng hồ, gợi trực tiếp ý thời gian trôi. Dễ thành trò nếu dùng nhiều.',
    },
    {
      name: 'Iris wipe',
      text: 'Hình mới hiện ra trong một vòng tròn nở rộng hoặc hình cũ biến mất trong vòng tròn khép lại. Gần với iris shot của phim câm.',
    },
    {
      name: 'Barn door',
      text: 'Hai mép cùng mở ra từ giữa khung hoặc khép vào giữa, như hai cánh cửa lùa. Thường dùng cho mở màn hoặc đổi hồi.',
    },
    {
      name: 'Wipe tự nhiên',
      text: 'Không dùng hiệu ứng: một người, chiếc xe, cột trụ đi ngang sát ống kính che kín khung, và cú cắt được giấu sau nó. Khán giả hiếm khi nhận ra.',
    },
  ],
  examples: [
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Dựng phim: Akira Kurosawa',
      scene:
        'Kurosawa dùng wipe làm dấu chuyển cảnh xuyên suốt bộ phim dài hơn ba giờ: đường gạt quét ngang khung khi câu chuyện chuyển từ cảnh này sang cảnh khác, từ lúc nông dân xuống thành tìm samurai đến những ngày chuẩn bị cho trận chiến.',
      why: 'Đường gạt dứt khoát và nhanh giữ đà cho một phim rất dài mà không cần tới dissolve chậm rãi. Nó trở thành một dấu hiệu nhận diện của phim Kurosawa và về sau được George Lucas mượn lại.',
    },
    {
      film: 'The Sting',
      year: 1973,
      director: 'George Roy Hill',
      craft: 'Dựng phim: William Reynolds',
      scene:
        'Phim lấy bối cảnh Chicago thập niên 1930 và chuyển cảnh bằng nhiều wipe chậm cùng iris theo kiểu phim của chính thời đó, xen giữa các chương mở bằng thẻ tiêu đề minh hoạ như bìa tạp chí cũ. Phim kết bằng một iris wipe trên hai nhân vật chính.',
      why: 'Wipe và iris là một phần của chiến lược tái tạo thời kỳ, cùng bảng màu trầm và thẻ tiêu đề: bộ phim trông như được làm ra từ chính những năm 1930. Không phải ai cũng thích, có nhà phê bình chê các wipe này kém tinh tế hơn bản gốc thời cổ điển.',
    },
    {
      film: 'Star Wars',
      year: 1977,
      director: 'George Lucas',
      craft: 'Dựng phim: Paul Hirsch, Marcia Lucas, Richard Chew',
      scene:
        'Phim chuyển qua lại giữa nhiều tuyến: Luke trên Tatooine, Leia và Darth Vader, trạm Death Star, quân nổi dậy. Nhiều lần chuyển giữa các tuyến được làm bằng wipe ngang, wipe chéo hoặc wipe tròn.',
      why: 'Lucas thường được cho là mượn wipe từ phim Kurosawa và các phim nhiều tập như Flash Gordon mà ông xem thuở nhỏ. Đường gạt cho phim nhịp của một câu chuyện phiêu lưu kể to, rõ, hào hứng, và trở thành chữ ký của cả loạt Star Wars.',
    },
    {
      film: 'Star Wars: The Force Awakens',
      year: 2015,
      director: 'J. J. Abrams',
      craft: 'Dựng phim: Maryann Brandon, Mary Jo Markey',
      scene:
        'Gần bốn mươi năm sau phần đầu, phim vẫn dùng wipe để chuyển giữa các tuyến: Rey trên hành tinh sa mạc Jakku, Kylo Ren và Tổ chức Thứ nhất, nhóm Kháng chiến.',
      why: 'Giữ wipe là một quyết định có chủ ý về bản sắc: chỉ một cú gạt cũng đủ báo cho khán giả rằng đây là thế giới Star Wars, bất chấp thói quen cắt thẳng của phim bom tấn hiện đại.',
    },
  ],
  history:
    'Wipe là con đẻ của phòng lab quang học. Những wipe sơ khai đã có từ thời phim câm, nhưng phải tới cuối thập niên 1920 và thập niên 1930, khi máy in quang học trở thành thiết bị chuẩn ở các hãng phim, wipe mới thành một lựa chọn thường xuyên. Kỹ thuật viên dùng một cặp mặt nạ bổ trợ nhau chạy đồng bộ: mặt nạ thứ nhất che dần hình cũ, mặt nạ thứ hai mở dần hình mới, rồi in cả hai lên cùng một dải phim.\n\nThập niên 1930 là thời hoàng kim của wipe ở Hollywood. Phim ca nhạc, phim hài và các phim nhiều tập chiếu rạp dùng wipe đủ kiểu để chuyển giữa các tuyến hành động. Đến thập niên 1950, khi phim Mỹ đề cao sự vô hình của [[continuity-editing|dựng liên tục]], wipe thưa dần và bị coi là thủ pháp của phim hạng B hay truyền hình.\n\n[[akira-kurosawa|Akira Kurosawa]] giữ wipe sống trong phim nghệ thuật. Trong nhiều phim của ông, tiêu biểu là Seven Samurai (1954), wipe là dấu câu riêng: nhanh, dứt khoát, đẩy câu chuyện tới. George Lucas, người hâm mộ Kurosawa, đưa wipe trở lại phim đại chúng với Star Wars (1977), và từ đó nó gắn chặt với thương hiệu này. Cùng thập niên, The Sting (1973) dùng wipe như một công cụ tái tạo không khí phim cũ.\n\nThời dựng phi tuyến, phần mềm nào cũng có sẵn hàng chục kiểu wipe, và chúng tràn ngập truyền hình, video sự kiện, bản tin. Trong phim truyện, wipe hiện chủ yếu là lựa chọn phong cách mang tính tri ân, hoặc tồn tại dưới dạng vô hình nhất của nó: wipe tự nhiên, khi người, xe hay cột trụ đi ngang ống kính để giấu cú cắt.',
  milestones: [
    { year: '1930s', text: 'Máy in quang học phổ biến ở các hãng phim, wipe thành chuyển cảnh quen thuộc trong phim ca nhạc, phim hài và phim nhiều tập.' },
    { year: '1950s', text: 'Hollywood đề cao dựng vô hình, wipe thưa dần trong phim chính thống.' },
    { year: '1954', text: 'Seven Samurai của Kurosawa dùng wipe làm dấu chuyển cảnh xuyên suốt.' },
    { year: '1973', text: 'The Sting dùng wipe và iris để tái tạo không khí phim thập niên 1930.' },
    { year: '1977', text: 'Star Wars đưa wipe trở lại phim đại chúng và biến nó thành chữ ký của loạt phim.' },
    { year: '1990s', text: 'Phần mềm dựng phi tuyến đưa hàng chục kiểu wipe làm sẵn tới mọi người dùng.' },
  ],
  artistry:
    'Wipe là kiểu chuyển cảnh trung thực nhất về bản chất của mình: nó không giả làm mắt người hay dòng ý thức, nó là một trang sách được lật ngay trước mặt khán giả. Vì thế nó hợp với những phim coi việc kể chuyện là một niềm vui công khai. Ở Kurosawa, wipe dứt khoát và có hướng, tiếp thêm đà cho các cảnh; ở Star Wars, nó là tiếng gọi về những buổi chiếu phim phiêu lưu nhiều tập của thập niên 1930.\n\nGiới hạn của wipe nằm ở chính sự lộ liễu. Đặt trong phim tâm lý hiện thực, nó phá vỡ sự nhập tâm; dùng tuỳ tiện nhiều kiểu, nó gợi phần mềm trình chiếu và video cưới. Wipe kim đồng hồ, hình sao hay trái tim nay gần như chỉ còn sống trong nhại lại và hài. Phiên bản tinh tế nhất của wipe lại là phiên bản vô hình: wipe tự nhiên, khi một người qua đường che ống kính và cảnh phim đổi sang khung khác mà khán giả chỉ kịp cảm thấy chứ không kịp nhìn thấy.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 2, cost: 1 },
  moods: ['energy', 'nostalgia', 'comedy'],
  related: [
    { id: 'dissolve', note: 'Cùng là chuyển cảnh quang học, nhưng dissolve hoà hai hình vào nhau còn wipe giữ chúng tách bạch hai bên một đường biên.' },
    { id: 'iris-shot', note: 'Iris là wipe hình tròn có tâm, vừa chuyển cảnh vừa dồn sự chú ý vào một chi tiết.' },
    { id: 'invisible-cut', note: 'Wipe tự nhiên là một cách giấu cú cắt: người hay vật đi ngang ống kính che mối nối.' },
    { id: 'cross-cutting', note: 'Wipe thường được dùng để chuyển qua lại giữa các tuyến hành động song song.' },
    { id: 'split-screen', note: 'Một wipe dừng lại giữa chừng chính là split screen: hai hình đứng cạnh nhau hai bên đường biên.' },
    { id: 'standard-cut', note: 'Lựa chọn mặc định thay cho wipe trong phim hiện đại: đổi hình tức thì, không phô thủ pháp.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Wipe (transition)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Wipe_(transition)' },
  ],
} satisfies Technique;
