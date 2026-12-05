import type { Technique } from '../../types';

export default {
  id: 'lens-flare',
  category: 'lens',
  name: 'Lens Flare',
  nameVi: 'Loé sáng ống kính',
  aliases: ['Flare', 'Loé ống kính', 'Lóa sáng', 'Veiling glare', 'Ghosting'],
  tagline: 'Ánh sáng chĩa thẳng vào ống kính dội qua lại giữa các lớp thấu kính, để lại quầng mờ, chuỗi đốm màu và vệt sáng trên hình.',
  definition:
    'Lens flare là hiện tượng ánh sáng từ một nguồn mạnh, nằm trong khung hoặc ngay ngoài mép khung, phản xạ và tán xạ bên trong ống kính thay vì đi thẳng tới cảm biến. Nó có ba dạng chính. Quầng mờ (veiling flare) phủ một lớp sương sáng lên hình, làm giảm tương phản. Bóng ma (ghost) là chuỗi đốm tròn hoặc đa giác mang hình lá khẩu, xếp thẳng hàng qua tâm khung. Vệt sáng (streak) là tia kéo dài qua nguồn sáng, nằm ngang và thường xanh lam với [[anamorphic-lens|ống anamorphic]].\n\nFlare là dấu vết của chính thiết bị quay: nó chỉ tồn tại vì có một ống kính đứng giữa thế giới và hình ảnh. Vì thế suốt nhiều thập niên nó bị coi là lỗi phải che chắn, và cũng vì thế, từ cuối thập niên 1960, nó được dùng có chủ đích để hình ảnh mang cảm giác bắt được ngoài đời thật.',
  purpose: [
    'Tạo cảm giác có thật: hình ảnh có flare gợi một máy quay thật đang đứng dưới mặt trời thật, điều phim hoạt hình và kỹ xảo máy tính cố tình bắt chước để bớt giả.',
    'Truyền sức nóng và độ chói: mặt trời loé vào ống kính khiến khán giả gần như nheo mắt, cảm được cái nắng mà nhiệt kế không tả nổi.',
    'Gợi hoài niệm và ký ức: quầng mờ làm nhạt màu, mềm tương phản, giống ảnh gia đình chụp ngược sáng.',
    'Nhấn khoảnh khắc siêu việt hoặc phát lộ: ánh sáng tràn qua nhân vật như một thứ lớn hơn họ vừa chạm tới.',
    'Tô đậm nguồn sáng công nghệ: đèn pha, đèn tàu vũ trụ, đèn sân khấu loé thành vệt làm thế giới viễn tưởng trông sáng choang và năng động.',
  ],
  whenToUse: [
    'Cảnh ngoại cảnh ngược nắng lúc mặt trời thấp, khi muốn giữ sự tự nhiên của ánh sáng thay vì che chắn kỹ.',
    'Cảnh hồi ức, tuổi thơ, mùa hè, tình yêu đầu, nơi hình ảnh mờ ấm hợp với cảm xúc.',
    'Phim viễn tưởng, ca nhạc, thể thao cần năng lượng thị giác từ các nguồn sáng trong cảnh.',
    'Cảnh kỹ xảo cần hoà hình máy tính với hình quay thật: thêm flare khớp với nguồn sáng giúp hai lớp dính vào nhau.',
    'Không nên dùng khi gương mặt và ánh mắt diễn viên là trọng tâm của cảnh: flare che mất thứ khán giả cần đọc.',
  ],
  howTo: [
    'Chọn ống kính theo tính cách flare: ống đời cũ ít lớp tráng phủ loé mạnh, ấm, nhiều quầng; ống hiện đại tráng phủ đa lớp gần như không loé; ống anamorphic cho vệt ngang. Quay thử từng ống với một đèn pin trước khi chọn.',
    'Đặt nguồn sáng: mặt trời thấp sau lưng diễn viên, hoặc đèn chĩa về máy đặt ngay trong hay sát ngoài mép khung. Flare mạnh nhất khi nguồn sáng nằm ở rìa khung.',
    'Điều khiển bằng che chắn: tháo loa che nắng, rồi dùng tay hoặc một tấm flag nhỏ che dần nguồn sáng để chọn mức loé. Cho diễn viên hoặc cành cây che hở nguồn sáng tạo nhịp loé tắt tự nhiên.',
    'Chỉnh khẩu để đổi hình dạng: khép khẩu về f/11–f/16 làm nguồn sáng thành hình sao nhiều cánh và đốm ghost sắc cạnh; mở khẩu lớn cho quầng mềm, đốm tròn.',
    'Tạo flare chủ động trong nội cảnh: một người cầm đèn pin mạnh hoặc đèn LED nhỏ đứng ngoài khung, rọi vào kính trước theo nhịp của cảnh.',
    'Bù phơi sáng cho gương mặt: quầng mờ nâng vùng tối, nên giữ đủ ánh sáng phản từ phía trước để mặt diễn viên không chìm thành mảng xám.',
    'Giữ kính trước sạch nếu muốn flare gọn; bụi và dấu vân tay biến flare thành một mảng sương bẩn. Ngược lại, có người cố ý dùng filter cũ xước để quầng lan rộng.',
    'Ít tiền: ống kính cũ đời thập niên 1960–1970 giá rẻ thường loé rất đẹp; flare thêm ở hậu kỳ nên bám theo vị trí nguồn sáng thật trong cảnh.',
  ],
  pitfalls: [
    'Flare che mặt diễn viên đúng câu thoại quan trọng; tập trước đường di chuyển và đánh dấu vị trí nguồn sáng.',
    'Dùng dày đặc không lý do khiến khán giả chỉ còn nhìn thấy hiệu ứng, như bài học từ các phim viễn tưởng cuối thập niên 2000.',
    'Flare hậu kỳ không khớp: nguồn sáng không có trong cảnh, đốm sáng không dịch chuyển theo máy, hoặc dùng mẫu flare có sẵn quen mắt.',
    'Quầng mờ làm mất tương phản tới mức hình bệt và không cứu được ở khâu chỉnh màu; theo dõi biểu đồ sóng khi quay.',
    'Flare nhảy giữa các cú cắt: cảnh này loé mạnh, cảnh ngược lại không loé làm lộ sự thiếu liền mạch ánh sáng.',
  ],
  specs: [
    { label: 'Vị trí nguồn sáng', value: 'Trong khung hoặc sát ngoài mép khung, chĩa về ống kính' },
    { label: 'Ống kính', value: 'Ống đời cũ ít tráng phủ; ống anamorphic cho vệt ngang' },
    { label: 'Khẩu độ', value: 'f/11–f/16 cho hình sao; khẩu lớn cho quầng mềm' },
    { label: 'Thời điểm ngoại cảnh', value: 'Mặt trời thấp, đầu hoặc cuối ngày' },
    { label: 'Dụng cụ điều khiển', value: 'Flag nhỏ, bàn tay, đèn pin, đèn LED cầm tay' },
  ],
  variants: [
    {
      name: 'Quầng mờ (veiling flare)',
      text: 'Lớp sương sáng phủ cả khung, giảm tương phản và độ bão hoà. Gợi nắng gắt, hồi ức, cảm giác chói mắt.',
    },
    {
      name: 'Bóng ma (ghosting)',
      text: 'Chuỗi đốm tròn hoặc đa giác xếp thẳng hàng qua tâm khung, hình dạng theo lá khẩu. Dịch chuyển ngược chiều nguồn sáng khi máy lia.',
    },
    {
      name: 'Vệt anamorphic',
      text: 'Vệt sáng dài nằm ngang, thường xanh lam, do các thấu kính trụ tạo ra. Gắn với phim khoa học viễn tưởng và hành động từ thập niên 1970.',
    },
    {
      name: 'Hình sao (starburst)',
      text: 'Các tia nhọn toả ra từ nguồn sáng điểm do nhiễu xạ ở lá khẩu khi khép nhỏ; số tia phụ thuộc số lá khẩu.',
    },
    {
      name: 'Flare tổng hợp',
      text: 'Flare vẽ bằng phần mềm cho phim hoạt hình, kỹ xảo và trò chơi điện tử, mô phỏng khuyết tật quang học để hình ảnh nhân tạo trông như được quay.',
    },
  ],
  examples: [
    {
      film: 'Rashomon',
      year: 1950,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Kazuo Miyagawa',
      scene:
        'Người tiều phu đi sâu vào rừng. Máy ngước lên lia theo tán lá, mặt trời chớp loé trực tiếp vào ống kính qua các kẽ lá.',
      why: 'Chĩa máy thẳng vào mặt trời là điều cấm kỵ thời đó vì sợ hỏng hình. Kurosawa và Miyagawa phá lệ để ánh sáng chói loà, đứt đoạn trở thành hình ảnh của một sự thật không thể nhìn thẳng.',
    },
    {
      film: 'Cool Hand Luke',
      year: 1967,
      director: 'Stuart Rosenberg',
      craft: 'Quay phim: Conrad Hall',
      scene:
        'Tù nhân làm đường dưới nắng miền Nam nước Mỹ. Mặt trời loé vào ống kính, đốm sáng trôi qua khung khi máy lia theo những người đàn ông đẫm mồ hôi.',
      why: 'Conrad Hall cố ý giữ flare, điều các hãng phim khi đó coi là lỗi kỹ thuật. Cái nóng và sự kiệt sức được truyền thẳng qua ống kính, khán giả chịu nắng cùng nhân vật.',
    },
    {
      film: 'Easy Rider',
      year: 1969,
      director: 'Dennis Hopper',
      craft: 'Quay phim: László Kovács',
      scene:
        'Wyatt và Billy cưỡi mô tô qua miền Tây Nam nước Mỹ. Máy quay từ xe chạy song song, nắng quét qua ống kính tạo chuỗi đốm sáng nhảy múa trên hình.',
      why: 'Flare thành dấu hiệu của tự do và của một lối làm phim ngoài trường quay, không che chắn, không xin phép. Sau phim này, loé sáng không còn bị coi là lỗi.',
    },
    {
      film: 'Saving Private Ryan',
      year: 1998,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Janusz Kamiński',
      scene:
        'Cuộc đổ bộ lên bãi Omaha: bầu trời xám trắng loá vào ống kính, hình ảnh bạc màu, vùng sáng lem ra quanh mũ sắt và mặt nước.',
      why: 'Kamiński cho tẩy lớp tráng phủ của ống kính để hình loé và mềm như phim thời sự thập niên 1940. Khuyết tật quang học khiến trường đoạn mang cảm giác tư liệu.',
    },
    {
      film: 'Star Trek',
      year: 2009,
      director: 'J.J. Abrams',
      craft: 'Quay phim: Dan Mindel',
      scene:
        'Trên buồng lái tàu Enterprise, những vệt sáng xanh trắng liên tục cắt ngang khung hình, đôi lúc phủ cả lên mặt các nhân vật đang nói.',
      why: 'Đoàn phim rọi đèn pin mạnh vào ống anamorphic từ ngoài khung để tạo flare ngay trên trường quay. Abrams muốn tương lai sáng đến mức tràn khỏi khung, và sau này tự nhận mình đã dùng quá tay.',
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      director: 'Terrence Malick',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Những đứa trẻ nhà O\'Brien chạy chơi quanh sân nhà ở Texas lúc chiều muộn. Máy luôn hướng về phía mặt trời, nắng loé qua vai, qua tóc và qua tán cây.',
      why: 'Malick và Lubezki quay ngược sáng gần như suốt phim. Flare ở đây không phải hiệu ứng mà là sự hiện diện của ánh sáng như một ân sủng phủ lên ký ức tuổi thơ.',
    },
  ],
  history:
    'Suốt nửa đầu thế kỷ 20, flare là kẻ thù. Mỗi bề mặt thuỷ tinh không tráng phủ phản xạ lại vài phần trăm ánh sáng, nên hình mờ và đầy đốm khi gặp nguồn sáng mạnh. Hollywood đối phó bằng loa che nắng, hộp che (matte box), tấm chắn sáng và quy tắc không chĩa máy vào đèn. Năm 1935, Alexander Smakula ở hãng Zeiss phát triển lớp tráng phủ chống phản xạ, và sau chiến tranh công nghệ này lan rộng, giúp ống kính sáng và trong hơn hẳn.\n\nNhững người phá lệ đầu tiên làm vậy có chủ đích. Trong Rashomon (1950), [[kazuo-miyagawa|Kazuo Miyagawa]] chĩa máy thẳng vào mặt trời qua tán lá. Cuối thập niên 1960, thế hệ quay phim của [[new-hollywood|New Hollywood]] như Conrad Hall, László Kovács, Vilmos Zsigmond giữ flare trong Cool Hand Luke (1967) và Easy Rider (1969) như một tuyên bố chống lại vẻ bóng bẩy của trường quay. Từ thập niên 1970, flare ngang của ống anamorphic thành một phần hình ảnh của phim viễn tưởng và hành động.\n\nBước ngoặt thứ hai đến từ máy tính. Thập niên 1990, phần mềm đồ hoạ có bộ lọc flare và các công cụ chuyên dụng, kỹ xảo và phim hoạt hình thêm flare giả để hình ảnh tổng hợp trông như được quay bằng máy thật. Năm 2009, Star Trek của J.J. Abrams đẩy flare lên mức chưa từng có và gây tranh cãi; năm 2013 chính Abrams xin lỗi vì đã lạm dụng. Ngày nay nhiều nhà quay phim tìm ống kính cũ hoặc ống "detuned" để có flare riêng cho hình ảnh kỹ thuật số.',
  milestones: [
    { year: '1935', text: 'Alexander Smakula (Zeiss) phát triển lớp tráng phủ chống phản xạ, vũ khí chính để loại bỏ flare.' },
    { year: '1950', text: 'Rashomon: Kazuo Miyagawa chĩa máy thẳng vào mặt trời qua tán lá, phá một điều cấm kỵ của nghề quay phim.' },
    { year: '1967', text: 'Cool Hand Luke: Conrad Hall giữ flare trong các cảnh làm đường dưới nắng.' },
    { year: '1969', text: 'Easy Rider: László Kovács biến flare thành biểu tượng hình ảnh của tự do trên đường.' },
    { year: '1990s', text: 'Bộ lọc flare trong phần mềm đồ hoạ và kỹ xảo đưa loé sáng giả vào hình ảnh máy tính, phim hoạt hình và trò chơi.' },
    { year: '2009', text: 'Star Trek của J.J. Abrams dùng flare anamorphic dày đặc, tạo ra cả trào lưu lẫn làn sóng chế giễu.' },
    { year: '2013', text: 'J.J. Abrams công khai xin lỗi vì lạm dụng flare, sau khi phải nhờ hãng kỹ xảo gỡ bớt trong Star Trek Into Darkness.' },
  ],
  artistry:
    'Lịch sử của flare là lịch sử của một lỗi được đổi nghĩa. Thẩm mỹ studio cổ điển muốn hình ảnh như một cửa sổ trong suốt; flare làm bẩn cửa sổ đó và nhắc người xem rằng có một cái máy đang quay. Thế hệ cuối thập niên 1960 đảo ngược giá trị: chính dấu vết của cái máy mới là bằng chứng của sự thật, vì nó cho thấy đoàn phim đã thật sự đứng ở đó, dưới mặt trời đó. Từ một khuyết tật, flare thành ngôn ngữ của sự chân thực, rồi của hoài niệm, rồi với [[terrence-malick|Malick]], của một thứ gần với tâm linh.\n\nNghịch lý xuất hiện khi máy tính học được cách vẽ flare. Một hiệu ứng từng có nghĩa "đây là thật" nay được thêm vào để che giấu rằng hình ảnh là giả. Cách dùng của Abrams bị chỉ trích vì flare không có nguồn, không có lý do và không ngừng nghỉ. Flare thuyết phục nhất vẫn là flare có nguyên nhân trong cảnh và có nghĩa trong chuyện: cái nắng thiêu người tù, ánh sáng cuối ngày của một tuổi thơ đã mất.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['nostalgia', 'realism', 'dreamlike', 'awe', 'energy'],
  related: [
    { id: 'anamorphic-lens', note: 'Nguồn gốc của vệt flare ngang màu xanh; chọn ống anamorphic phần nào là chọn kiểu flare này.' },
    { id: 'backlight', note: 'Ánh sáng ngược là điều kiện để có flare; đẩy đèn ngược vào khung một chút là flare xuất hiện.' },
    { id: 'magic-hour', note: 'Mặt trời thấp cuối ngày dễ lọt vào khung và cho flare ấm, mềm nhất.' },
    { id: 'natural-light', note: 'Quay bằng ánh sáng tự nhiên, không che chắn, thường đồng nghĩa với việc chấp nhận và tận dụng flare.' },
    { id: 'silhouette', note: 'Cùng xuất phát từ ngược sáng: phơi sáng theo nền cho bóng đen, để nguồn sáng lọt vào ống kính cho flare.' },
    { id: 'soft-focus', note: 'Quầng mờ của flare và filter khuếch tán cùng làm giảm tương phản, mềm hình, nhưng cơ chế khác nhau.' },
    { id: 'bokeh', note: 'Đốm ghost của flare và đĩa bokeh đều mang hình lá khẩu, dễ bị nhầm với nhau.' },
  ],
  references: [
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu có phần các nhà quay phim thập niên 1960–1970 kể về việc phá các quy tắc của trường quay.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'The Filmmaker\'s Eye: The Language of the Lens', author: 'Gustavo Mercado', year: 2019, kind: 'book', note: 'Có phần riêng về flare như một công cụ biểu đạt.' },
    { title: 'Lens flare', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Lens_flare' },
  ],
} satisfies Technique;
