import type { Technique } from '../../types';

export default {
  id: 'shutter-angle',
  category: 'time',
  name: 'Shutter Angle',
  nameVi: 'Góc màn trập',
  aliases: ['Rotary shutter', 'Shutter speed', '180-degree rule', 'Tốc độ màn trập'],
  tagline: 'Màn trập mở bao lâu cho mỗi khung quyết định chuyển động nhoè mềm như mơ hay sắc lạnh, giật cục như phim thời sự chiến trường.',
  definition:
    'Shutter angle (góc màn trập) là thông số cho biết mỗi khung hình được phơi sáng trong bao lâu, tính theo phần mở của màn trập quay hình đĩa trong máy quay phim. Đĩa quay một vòng 360° cho mỗi khung; phần khuyết mở 180° nghĩa là phim được phơi trong nửa thời gian của khung, nửa còn lại màn trập che kín để cơ cấu kéo phim đưa khung kế tiếp vào. Ở 24 fps, 180° tương ứng 1/48 giây.\n\nGóc màn trập quyết định độ nhoè chuyển động trong từng khung. Góc hẹp (45°, 90°) cho khung sắc, chuyển động giật, từng giọt nước và mảnh vỡ hiện rõ; góc rộng (270°, 360°) cho vệt nhoè dài, chuyển động trôi như mơ. Máy quay số vẫn dùng khái niệm này, hoặc ghi bằng tốc độ màn trập như 1/50 giây. Góc màn trập luôn được hiểu cùng [[frame-rate]]: giữ nguyên 180° mà quay 120 fps thì mỗi khung chỉ phơi 1/240 giây.',
  purpose: [
    'Giữ chuyển động tự nhiên: 180° cho mức nhoè mà mắt khán giả đã quen với phim điện ảnh, chuyển động liền mạch mà không loang lổ.',
    'Tạo hỗn loạn và căng thẳng: góc hẹp làm chuyển động giật cục, sắc lạnh, gợi phim thời sự chiến trường và khiến hành động như bị bắn từng phát.',
    'Làm hình ảnh mơ hồ, trôi nổi: góc rộng kéo dài vệt nhoè, gợi cơn say, sự mệt mỏi, trạng thái mộng du hoặc ký ức.',
    'Làm rõ chi tiết trong chuyển động nhanh: góc hẹp giúp mưa, tia nước, mảnh vỡ, tia lửa hiện rõ từng hạt thay vì nhoè thành vệt.',
  ],
  whenToUse: [
    '180° cho phần lớn cảnh quay, làm mặc định của mọi dự án.',
    'Góc hẹp 45–90° cho cảnh chiến trận, đấu súng, rượt đuổi, mưa, nước, cháy nổ khi muốn từng khung sắc và chuyển động giật.',
    'Góc rộng 270–360° cho cảnh say, hồi ức, mộng mị, hoặc để lấy thêm một stop ánh sáng khi quay đêm.',
    '172,8° ở 24 fps khi quay dưới điện lưới 50 Hz như ở Việt Nam, để tránh nhấp nháy đèn.',
    'Không nên đổi góc màn trập để chỉnh phơi sáng: nó thay đổi chất chuyển động. Chỉnh sáng bằng khẩu độ, ND hoặc ISO.',
  ],
  howTo: [
    'Tính thời gian phơi: (góc ÷ 360) × (1 ÷ fps). Ở 24 fps, 180° là 1/48 giây, 90° là 1/96 giây, 45° là 1/192 giây. Máy dùng tốc độ màn trập thì chọn giá trị gần nhất, như 1/50, 1/100, 1/200.',
    'Bắt đầu từ 180° và chỉ đổi khi có lý do kể chuyện, như với mọi biến số thẩm mỹ khác của hình ảnh.',
    'Với góc hẹp, bù sáng: mỗi lần giảm nửa góc mất 1 stop, nên 90° mất 1 stop và 45° mất 2 stop so với 180°. Chuẩn bị thêm đèn, hoặc gỡ bớt ND khi quay ngoài trời.',
    'Với góc rộng, hạ sáng tương ứng: 360° thêm 1 stop so với 180°. Máy phim nhựa thường không mở rộng được nhiều quá 180° vì cần thời gian kéo phim, nên góc 360° chủ yếu là lựa chọn của máy số.',
    'Kiểm tra nhấp nháy: ở nước dùng điện 50 Hz, quay 24 fps với 172,8° (1/50 giây) hoặc 25 fps với 180°. Với đèn LED, HMI, huỳnh quang, quay thử ở đúng góc dự định trước khi diễn chính thức.',
    'Tính tới chuyển động máy: góc hẹp làm cú lia và máy cầm tay giật mạnh hơn. Với cảnh cần dễ chịu, giảm tốc độ lia hoặc giữ 180°.',
    'Nhớ rằng hậu kỳ có thể thêm motion blur cho hình quá sắc bằng plugin hoặc công cụ có sẵn trong phần mềm grading, nhưng không thể lấy lại độ sắc cho hình đã nhoè. Khi chưa chắc, quay góc hơi hẹp hơn.',
    'Lưu ý màn trập cuộn (rolling shutter) trên nhiều cảm biến CMOS: lia nhanh làm vật thẳng đứng bị nghiêng, đèn flash chỉ sáng nửa khung. Với cảnh rung lắc mạnh, ưu tiên máy có màn trập toàn cục (global shutter) nếu có.',
  ],
  pitfalls: [
    'Dùng góc màn trập để chữa phơi sáng, vô tình biến cảnh thường thành giật cục hoặc nhoè. Luôn chỉnh sáng bằng khẩu độ, ND, ISO trước.',
    'Góc hẹp không có lý do: hình giật như lỗi máy, khán giả mệt khi xem lâu. Chỉ dùng cho những cảnh cần sự hỗn loạn.',
    'Nhấp nháy đèn sau khi đổi góc dưới điện lưới 50 Hz. Quay thử lại mỗi khi đổi góc hoặc đổi fps.',
    'Quên rằng góc màn trập giữ nguyên khi tăng fps: quay chậm ở 180° tự động rút ngắn thời gian phơi, cần thêm sáng.',
  ],
  specs: [
    { label: 'Công thức', value: 'Thời gian phơi = (góc ÷ 360) × (1 ÷ fps)' },
    { label: 'Mặc định', value: '180° (24 fps = 1/48 giây)' },
    { label: 'Góc hẹp', value: '45–90°: sắc, giật; mất 1–2 stop' },
    { label: 'Góc rộng', value: '270–360°: nhoè dài; thêm tới 1 stop (chủ yếu trên máy số)' },
    { label: 'Điện lưới 50 Hz', value: '172,8° ở 24 fps (1/50 giây); 180° ở 25 fps' },
  ],
  variants: [
    {
      name: 'Màn trập 180°',
      text: 'Chuẩn từ thời phim nhựa, cân bằng giữa thời gian phơi và thời gian kéo phim; mức nhoè được khán giả cảm nhận là tự nhiên.',
    },
    {
      name: 'Màn trập hẹp',
      text: 'Từ 90° trở xuống, khung sắc và chuyển động giật; gắn với phim chiến tranh và hành động từ cuối thập niên 1990.',
    },
    {
      name: 'Màn trập rộng',
      text: 'Từ 270° tới 360°, vệt nhoè dài; chủ yếu trên máy số, dùng cho cảnh mơ hoặc để lấy thêm ánh sáng trong cảnh đêm.',
    },
    {
      name: 'Màn trập điều chỉnh được',
      text: 'Đóng dần góc màn trập trong lúc quay để tạo fade ngay trong máy, hoặc thay đổi góc để bù sáng khi đổi fps giữa cú máy.',
    },
    {
      name: 'Màn trập cuộn và toàn cục',
      text: 'Trên cảm biến số, màn trập cuộn đọc từng dòng nên gây méo khi lia nhanh; màn trập toàn cục ghi cả khung cùng lúc như màn trập đĩa của máy phim.',
    },
  ],
  examples: [
    {
      film: 'Saving Private Ryan',
      year: 1998,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Janusz Kamiński',
      scene:
        'Cuộc đổ bộ bãi Omaha mở đầu phim: lính Mỹ lội qua làn đạn, cát, nước và mảnh vỡ bắn tung quanh máy cầm tay. Nhiều cú máy được quay với màn trập 45° hoặc 90°.',
      why: 'Mỗi khung sắc lạnh, hạt nước và đất cát không nhoè thành vệt mà như treo trong không khí, chuyển động giật cục như phim thời sự chiến trường. Khán giả mất đi sự êm ái quen thuộc của điện ảnh và bị ném vào hỗn loạn.',
    },
    {
      film: 'Gladiator',
      year: 2000,
      director: 'Ridley Scott',
      craft: 'Quay phim: John Mathieson',
      scene:
        'Trận chiến trong rừng Germania mở đầu phim: quân La Mã của Maximus tràn vào quân man tộc giữa lửa và mưa tên. Màn trập hẹp khiến từng nhát kiếm, mũi tên và tia lửa sắc nét nhưng giật từng nấc.',
      why: 'Hiệu ứng tạo nhịp hỗn loạn, dồn dập, khiến khán giả cảm nhận bạo lực như những cú chớp thay vì vũ đạo mượt mà. Đi sau Saving Private Ryan, nó góp phần biến màn trập hẹp thành ngôn ngữ phổ biến của phim chiến trận.',
    },
    {
      film: 'Chungking Express',
      year: 1994,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle, Andrew Lau',
      scene:
        'Ở quầy đồ ăn nhanh Midnight Express, Faye và viên cảnh sát 663 gần như bất động, trong khi dòng người phía trước lướt qua thành những vệt nhoè. Hình được quay ở tốc độ thấp với màn trập chậm rồi in lặp khung.',
      why: 'Màn trập mở dài biến đám đông thành dòng chảy vô danh, còn hai nhân vật cô đơn đứng yên giữa nó. Độ nhoè chuyển động trở thành hình ảnh của khoảng cách giữa người với người trong thành phố.',
    },
    {
      film: '28 Days Later',
      year: 2002,
      director: 'Danny Boyle',
      craft: 'Quay phim: Anthony Dod Mantle',
      scene:
        'Những người nhiễm virus "cuồng nộ" lao vào các nhân vật giữa London bỏ hoang và vùng quê nước Anh. Phim quay chủ yếu bằng máy MiniDV Canon XL1, và ở các cận cảnh chuyển động của người nhiễm, Dod Mantle luôn dùng tốc độ màn trập nhanh.',
      why: 'Màn trập nhanh tước đi vệt nhoè, biến mỗi cú vồ, cú giật đầu của người nhiễm thành những nhát hình sắc và giật cục, như thể cơ thể họ không còn chuyển động theo cách của con người. Dod Mantle kể rằng Boyle bị cuốn hút bởi chất cuống cuồng, gãy gắt ấy của màn trập số, và khi làm 28 Years Later (2025), ê-kíp đã tìm cách tái tạo lại "màn trập người nhiễm" ấy.',
    },
  ],
  history:
    'Máy quay phim nhựa dùng màn trập quay hình đĩa từ những năm đầu: trong khi cơ cấu kéo phim đưa khung mới vào cửa phim, phần đặc của đĩa che ánh sáng; khi phim đứng yên, phần khuyết để ánh sáng đi qua. Góc 180° trở thành chuẩn vì cân bằng giữa thời gian phơi và thời gian cần để kéo phim, và khi phim nói khoá tốc độ ở 24 fps, mức nhoè 1/48 giây dần định hình cảm giác chuyển động mà khán giả gắn với điện ảnh.\n\nNhiều máy quay chuyên nghiệp có màn trập điều chỉnh được góc, ban đầu chủ yếu để bù sáng hoặc tạo fade ngay trong máy bằng cách đóng dần màn trập. Việc thu hẹp góc như một lựa chọn thẩm mỹ bùng nổ cuối thập niên 1990: Saving Private Ryan (1998) dùng màn trập 45° và 90° cho cảnh đổ bộ, rồi Gladiator (2000) theo sau, khiến chuyển động giật cục trở thành dấu hiệu của phim chiến trận và hành động. Ở Hồng Kông, [[wong-kar-wai|Vương Gia Vệ]] và [[christopher-doyle|Christopher Doyle]] đi theo hướng ngược lại, dùng màn trập chậm cho những vệt nhoè.\n\nMáy quay số thừa hưởng khái niệm: nhiều máy điện ảnh hiển thị góc màn trập, còn máy ảnh và máy quay phổ thông dùng tốc độ màn trập. Màn trập điện tử cho phép góc tới 360° mà máy phim nhựa khó đạt, nhưng mang theo vấn đề mới là màn trập cuộn, khiến hình méo khi lia nhanh. Các máy quay điện ảnh dùng cảm biến màn trập toàn cục, như RED Komodo, đang dần khắc phục nhược điểm này.',
  milestones: [
    { year: 'Đầu thế kỷ 20', text: 'Màn trập đĩa quay trở thành cơ cấu tiêu chuẩn của máy quay phim nhựa, với góc mở khoảng 180°.' },
    { year: 'Cuối thập niên 1920', text: 'Phim nói khoá tốc độ ở 24 fps; 180° tương ứng 1/48 giây trở thành mức nhoè chuẩn của điện ảnh.' },
    { year: '1998', text: 'Saving Private Ryan dùng màn trập 45° và 90° cho cảnh đổ bộ Omaha.' },
    { year: '2000', text: 'Gladiator đưa màn trập hẹp vào trận chiến mở đầu, củng cố phong cách cho phim chiến trận.' },
    { year: '2000s', text: 'Máy quay số dùng màn trập điện tử, mở tới 360° nhưng gặp vấn đề màn trập cuộn.' },
    { year: '2020s', text: 'Máy quay điện ảnh dùng cảm biến màn trập toàn cục như RED Komodo phổ biến dần.' },
  ],
  artistry:
    'Góc màn trập là một trong những công cụ vô hình nhất của nhà quay phim: khán giả không biết tên nó, nhưng cảm nhận ngay khi nó thay đổi. 180° đã định hình cảm giác "điện ảnh" suốt gần một thế kỷ, nên mọi lệch khỏi chuẩn đều mang nghĩa. Cảnh đổ bộ trong Saving Private Ryan cho thấy sức mạnh của góc hẹp: bị tước đi độ nhoè quen thuộc, hình ảnh trở nên trần trụi và khó chịu như chính ký ức chiến tranh.\n\nNhưng sau Saving Private Ryan và Gladiator, góc hẹp lan sang mọi pha hành động và thành công thức "giật cho kịch tính", bị chê là mỏi mắt. Ở đầu ngược lại, vệt nhoè của Vương Gia Vệ cũng nhanh chóng bị sao chép thành phong cách video ca nhạc. Những lựa chọn đáng nhớ đều gắn độ nhoè với trạng thái của nhân vật hay thế giới: một chiến trường không cho ai thời gian thở, hay một thành phố trôi qua quá nhanh để kịp yêu.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['chaos', 'tension', 'realism', 'dreamlike'],
  related: [
    { id: 'frame-rate', note: 'Không tách rời: thời gian phơi mỗi khung bằng góc màn trập chia 360, nhân với 1/fps.' },
    { id: 'slow-motion', note: 'Ở fps cao, góc màn trập giữ nguyên làm thời gian phơi ngắn lại và cần thêm sáng.' },
    { id: 'step-printing', note: 'Kiểu nhoè giật của Vương Gia Vệ dựa vào màn trập chậm ở fps thấp.' },
    { id: 'handheld', note: 'Máy cầm tay với góc hẹp tạo cảm giác phóng sự chiến trường giật cục.' },
    { id: 'fade', note: 'Màn trập điều chỉnh được từng dùng để tạo fade ngay trong máy quay.' },
    { id: 'speed-ramping', note: 'Ramp trong máy thường bù sáng bằng cách thay đổi góc màn trập.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'American Cinematographer Manual', kind: 'book', note: 'Bảng thời gian phơi theo góc màn trập và fps.' },
    { title: 'Rotary disc shutter', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Rotary_disc_shutter' },
  ],
} satisfies Technique;
