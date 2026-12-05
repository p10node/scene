import type { Technique } from '../../types';

export default {
  id: 'rack-focus',
  category: 'lens',
  name: 'Rack Focus',
  nameVi: 'Chuyển nét',
  aliases: ['Focus pull', 'Pull focus', 'Racking focus', 'Kéo nét', 'Sang nét'],
  tagline: 'Trong một cú bấm máy, vùng nét trượt từ vật này sang vật khác: thứ đang rõ mờ đi, thứ đang mờ hiện ra, sự chú ý của khán giả đi theo.',
  definition:
    'Rack focus là việc thay đổi điểm lấy nét ngay trong cảnh quay để chuyển vùng sắc nét từ một lớp không gian sang lớp khác, ví dụ từ gương mặt ở tiền cảnh sang người vừa bước vào ở hậu cảnh. Máy không cần di chuyển và không có cú cắt nào; chỉ có vòng nét của ống kính xoay. Hiệu ứng chỉ thấy rõ khi vùng nét đủ mỏng, tức đi cùng [[shallow-focus|lấy nét nông]].\n\nTrong nghề, "pull focus" là cách gọi chung cho mọi thao tác chỉnh nét trong lúc quay, do focus puller (phụ quay thứ nhất) đảm nhiệm. Cần phân biệt hai việc: follow focus là giữ cho một chủ thể đang di chuyển luôn nét, khán giả không nhận ra; rack focus là cố ý dời nét sang chủ thể khác, khán giả phải nhận ra. Về kể chuyện, nó tương đương một cú cắt nhưng giữ nguyên khung hình và thời gian.',
  purpose: [
    'Chuyển sự chú ý mà không cắt: khán giả được dẫn từ A sang B trong cùng một khung, quan hệ không gian giữa hai thứ được giữ nguyên.',
    'Phát lộ: một thứ vẫn nằm trong khung từ đầu nhưng nhoè, đến lúc nó rõ nét thì nghĩa của cảnh thay đổi.',
    'Nối nguyên nhân với kết quả: từ bàn tay đặt bức thư sang gương mặt người đọc, từ khẩu súng sang kẻ đang bị ngắm.',
    'Diễn tả nhận thức: nét dời từ từ sang một gương mặt đúng lúc nhân vật hiểu ra điều gì đó, như thể chính ý nghĩ đang thành hình.',
    'Mô phỏng thị giác chủ quan: hình ảnh nhoè rồi rõ dần khi nhân vật tỉnh lại, đeo kính, hoặc cố nhớ ra một gương mặt.',
  ],
  whenToUse: [
    'Hai nhân vật ở hai khoảng cách khác nhau trong một khung, người này phản ứng với lời hoặc hành động của người kia.',
    'Khi muốn tiết lộ một người hoặc một vật ở hậu cảnh mà nhân vật ở tiền cảnh chưa biết.',
    'Cảnh chèn nối một chi tiết với người liên quan mà không muốn cắt làm đứt nhịp.',
    'Cú máy dài cần đổi trọng tâm nhiều lần thay cho cắt dựng.',
    'Không nên dùng liên tục kiểu bóng bàn giữa hai người đang đối thoại: mỗi lần chuyển nét là một lần nhấn, nhấn mãi sẽ thành tật.',
  ],
  howTo: [
    'Tạo vùng nét đủ mỏng: tiêu cự từ 50mm trở lên trên full-frame, khẩu T1.4–T2.8, hai chủ thể cách nhau ít nhất 1,5–2 m theo trục máy. Nếu cả hai gần cùng nét, cú chuyển sẽ không ai thấy.',
    'Bố cục để hai chủ thể không che nhau và cùng nằm trong khung từ đầu: một ở một phần ba trái, một ở một phần ba phải, hoặc một thấp một cao.',
    'Đo và đánh dấu: dùng thước dây hoặc máy đo laser lấy khoảng cách tới từng chủ thể, đánh dấu hai điểm trên đĩa follow focus bằng bút lông, dán băng dính vị trí chân diễn viên trên sàn.',
    'Chọn tốc độ theo nghĩa của cảnh: chuyển nhanh trong 4–8 khung hình cho cú giật mình hoặc nhịp hài; chuyển chậm 2–4 giây cho sự nhận ra ngấm dần.',
    'Đặt cú chuyển vào một mốc: câu thoại, cái quay đầu, tiếng động ngoài khung. Rack focus có động cơ thì vô hình, không có động cơ thì lộ như một thao tác kỹ thuật.',
    'Chọn ống ít "thở": nhiều ống máy ảnh đổi góc nhìn khi xoay nét, khung hình phồng ra co vào. Ống điện ảnh có vòng nét hành trình dài khoảng 270–300 độ và được thiết kế để giảm hiện tượng này.',
    'Tập với diễn viên ít nhất hai ba lần cho focus puller thuộc nhịp; quay thêm một đúp an toàn với khẩu khép hơn một stop.',
    'Ít tiền: follow focus cơ gắn trên thanh ray, hoặc tự xoay vòng nét với hai vạch băng dính làm mốc; trên máy không gương lật, chạm màn hình để máy tự chuyển nét với tốc độ đặt trước.',
  ],
  pitfalls: [
    'Trượt quá đích rồi kéo ngược lại: nét "dò tìm" làm lộ thao tác. Đánh dấu chính xác và tập đủ.',
    'Diễn viên lệch khỏi vị trí đánh dấu khiến điểm nét đã đo không còn đúng.',
    'Ống kính thở mạnh làm khung hình như zoom nhẹ mỗi lần chuyển nét, gây phân tâm.',
    'Chuyển nét không có lý do trong cảnh, chỉ để hình "động": khán giả cảm thấy bị giật dây.',
    'Vùng nét quá sâu do khẩu nhỏ hoặc ống rộng: vòng nét có xoay nhưng hình gần như không đổi.',
  ],
  specs: [
    { label: 'Ống kính', value: '50–135mm full-frame, vòng nét hành trình dài, ít thở' },
    { label: 'Khẩu độ', value: 'T1.4–T2.8' },
    { label: 'Khoảng cách hai lớp', value: 'Tối thiểu 1,5–2 m theo trục máy' },
    { label: 'Tốc độ chuyển', value: 'Nhanh: 4–8 khung hình; chậm: 2–4 giây' },
    { label: 'Thiết bị', value: 'Follow focus cơ hoặc không dây, thước đo, monitor riêng' },
    { label: 'Nhân sự', value: 'Focus puller (phụ quay thứ nhất)' },
  ],
  variants: [
    {
      name: 'Chuyển nét nhanh (snap focus)',
      text: 'Nét bật sang chủ thể mới trong vài khung hình, tương đương một cú cắt. Hợp với bất ngờ, hành động, hài.',
    },
    {
      name: 'Chuyển nét chậm',
      text: 'Nét trôi dần trong vài giây, hai chủ thể cùng mềm ở giữa chừng. Hợp với sự nhận ra, hồi tưởng, cảnh trầm.',
    },
    {
      name: 'Bước vào vùng nét',
      text: 'Điểm nét giữ nguyên, chủ thể từ vùng nhoè tiến tới cho đến khi rõ. Cùng hiệu quả phát lộ nhưng do diễn viên thực hiện thay vì focus puller.',
    },
    {
      name: 'Nét chủ quan',
      text: 'Cả khung nhoè rồi rõ dần, hoặc ngược lại, để mô phỏng mắt nhân vật: tỉnh dậy, đeo kính, ngất đi.',
    },
    {
      name: 'Nét dò tìm kiểu tài liệu',
      text: 'Cố ý để nét trễ một nhịp, trượt qua rồi mới bắt được chủ thể, như người quay tài liệu phản ứng với sự việc. Phổ biến trong phim hành động và cả cảnh kỹ xảo từ thập niên 2000.',
    },
  ],
  examples: [
    {
      film: 'The Ipcress File',
      year: 1965,
      director: 'Sidney J. Furie',
      craft: 'Quay phim: Otto Heller',
      scene:
        'Cảnh mở đầu: Harry Palmer thức dậy theo tiếng chuông đồng hồ. Căn phòng nhìn qua mắt anh nhoè hoàn toàn cho tới khi anh với lấy cặp kính dày đeo lên, và mọi thứ bật rõ.',
      why: 'Một cú chuyển nét chủ quan giới thiệu nhân vật gọn hơn mọi lời thoại: đây là một điệp viên cận thị, tầm thường, trái hẳn với hình mẫu James Bond cùng thời.',
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: 'Quay phim: Robert Surtees',
      scene:
        'Elaine quay lại nhìn bà Robinson đứng ướt sũng ở cửa phòng và hiểu ra người đàn bà Benjamin ngủ cùng chính là mẹ mình. Gương mặt cô nhoè, rồi rất chậm mới rõ dần.',
      why: 'Nichols kéo dài cú chuyển nét bằng đúng thời gian một ý nghĩ khủng khiếp thành hình. Khán giả nhìn thấy sự nhận ra đang diễn ra trên gương mặt, từng phần một.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      director: 'Sergio Leone',
      craft: 'Quay phim: Tonino Delli Colli',
      scene:
        'Mỗi lần Harmonica đối mặt Frank, một ký ức chen vào: một bóng người nhoè đi về phía máy trong nắng sa mạc. Tới cuộc đấu súng cuối, bóng người ấy mới rõ nét thành Frank thời trẻ.',
      why: 'Leone dùng độ nét như cấu trúc của cả bộ phim: ký ức mờ dần hiện rõ qua mỗi lần lặp, và khoảnh khắc nó nét hẳn cũng là lúc bí mật về mối thù được trả lời.',
    },
    {
      film: 'Children of Men',
      year: 2006,
      director: 'Alfonso Cuarón',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Cú máy dài trong xe hơi: máy xoay giữa năm người đang đùa giỡn, rồi một chiếc xe cháy lao ra chặn đường, đám đông ập tới, mô tô áp sát và Julian trúng đạn.',
      why: 'Không có cú cắt nào, nên việc dời nét giữa các gương mặt trong xe và mối nguy bên ngoài kính chắn gió làm thay nhiệm vụ dựng phim, giữ khán giả mắc kẹt trong xe cùng nhân vật.',
    },
    {
      film: 'Decision to Leave',
      year: 2022,
      director: 'Park Chan-wook',
      craft: 'Quay phim: Kim Ji-yong',
      scene:
        'Thanh tra Hae-jun thẩm vấn Seo-rae, góa phụ người Trung Quốc có chồng rơi từ vách núi, trong một phòng hỏi cung có gương một chiều. Máy thấy một bên mặt hai người trực tiếp và bên kia qua hình phản chiếu; nét nhiều lần chuyển giữa gương mặt thật và ảnh trong gương. Lần thẩm vấn thứ hai kéo dài từ chiều tới tối, mà quay phim Kim Ji-yong nói vừa là hỏi cung vừa như một buổi hẹn hò.',
      why: 'Park Chan-wook giải thích rằng khi chơi với độ nét, cảnh trở thành một trò chơi: ai đang nói thật, và vào lúc nào. Kim Ji-yong quay phần lớn phim ở khoảng T4 để hậu cảnh không tan hẳn, nên cú chuyển nét đổi trọng tâm mà vẫn giữ cả hai lớp hình. Kỹ thuật biến một cảnh thoại dài thành cuộc giằng co giữa nghi ngờ và rung động.',
    },
  ],
  history:
    'Chỉnh nét trong lúc quay có từ thời phim câm, nhưng chủ yếu để giữ nét cho diễn viên di chuyển. Phần lớn máy quay của studio khi đó không cho người bấm máy nhìn qua ống kính trong lúc phim chạy, nên phụ quay phải làm việc bằng thước dây và các vạch đánh dấu, và cố ý dời nét giữa hai chủ thể là việc rủi ro. Khi cần hai lớp cảnh cùng có mặt, các nhà làm phim cổ điển chọn [[deep-focus|nét sâu]] hoặc mẹo dàn dựng: [[alfred-hitchcock|Hitchcock]] từng cho làm đạo cụ khổ lớn, như bàn tay cầm súng trong Spellbound (1945), để tiền cảnh và hậu cảnh cùng rõ.\n\nRack focus trở thành thủ pháp phổ biến trong thập niên 1960. Máy quay ngắm phản xạ qua ống kính, khởi đầu từ Arriflex 35 năm 1937, lan rộng sang phim truyện; ống zoom và ống tele với vùng nét mỏng trở thành thời thượng. Trên một ống dài, chuyển nét là cách rẻ và nhanh nhất để đổi trọng tâm, và các phim như The Graduate (1967) biến nó thành dấu hiệu phong cách của thời kỳ, đến mức sau đó bị coi là sáo.\n\nTừ thập niên 1990, hệ thống điều khiển ống kính không dây cho phép focus puller rời khỏi máy và kéo nét theo monitor. Gần đây, lấy nét tự động theo mắt và gương mặt, cảm biến đo khoảng cách, rồi các chế độ quay trên điện thoại cho phép chọn lại điểm nét sau khi quay, đưa một kỹ năng thủ công vào tay người dùng phổ thông.',
  milestones: [
    { year: '1937', text: 'Arriflex 35 ra đời với gương phản xạ quay, cho người bấm máy nhìn và kiểm tra nét qua chính ống kính trong lúc quay.' },
    { year: '1945', text: 'Spellbound: Hitchcock dùng đạo cụ bàn tay và khẩu súng khổ lớn để tiền cảnh và hậu cảnh cùng nét, một cách né giới hạn lấy nét thời đó.' },
    { year: '1960s', text: 'Ống zoom, ống tele và máy ngắm phản xạ đưa rack focus thành thủ pháp thời thượng ở châu Âu và Hollywood.' },
    { year: '1967', text: 'The Graduate: cú chuyển nét chậm lên gương mặt Elaine thành ví dụ được giảng dạy nhiều nhất.' },
    { year: '1990s', text: 'Điều khiển ống kính không dây phổ biến, focus puller làm việc từ xa theo monitor.' },
    { year: '2021', text: 'Điện thoại có chế độ quay cho phép chuyển nét tự động và sửa điểm nét ở hậu kỳ.' },
  ],
  artistry:
    'Rack focus là một trong số ít cách dựng phim ngay bên trong khung hình. Nó làm việc của cú cắt, tức đổi đối tượng chú ý, nhưng không phá vỡ không gian và thời gian, nên giữ được điều mà cắt dựng đánh mất: hai thứ vẫn ở cùng một chỗ, cùng một lúc, và quan hệ giữa chúng là thật. Vì thế nó mạnh nhất khi chính quan hệ đó là nội dung: người bị theo dõi và kẻ theo dõi, lời nói dối và người nghe, ký ức và hiện tại.\n\nGiới hạn của nó nằm ở tính lộ liễu. Khác với nét sâu, nó không để khán giả tự tìm mà xoay đầu họ sang. Lối chuyển nét qua lại theo từng câu thoại bị chê là dựng phim lười biếng trá hình. Những đạo diễn nghiêm ngặt về hình thức như [[yasujiro-ozu|Ozu]] gần như không bao giờ dùng. Các ví dụ được nhớ lâu có chung một điểm: tốc độ của cú chuyển nét mang nghĩa. Cú chuyển chậm trong The Graduate không cho ta thấy Elaine, nó cho ta thấy thời gian cần để một sự thật ngấm vào một con người.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['revelation', 'tension', 'intimacy', 'subjectivity', 'mystery'],
  related: [
    { id: 'shallow-focus', note: 'Điều kiện cần: vùng nét phải mỏng thì chuyển nét mới nhìn thấy được.' },
    { id: 'deep-focus', note: 'Lựa chọn ngược lại: giữ mọi lớp cùng nét và để khán giả tự chuyển sự chú ý.' },
    { id: 'split-diopter', note: 'Cho hai lớp cùng nét trong một khung thay vì lần lượt; thường được cân nhắc cùng lúc với rack focus.' },
    { id: 'standard-cut', note: 'Rack focus làm việc của một cú cắt giữa hai chủ thể nhưng giữ nguyên khung và thời gian.' },
    { id: 'reveal-shot', note: 'Chuyển nét là một trong những cách phát lộ rẻ nhất: thứ cần lộ đã ở sẵn trong khung.' },
    { id: 'telephoto-lens', note: 'Ống dài làm mỏng vùng nét, khiến cú chuyển nét rõ ràng và kịch tính hơn.' },
    { id: 'long-take', note: 'Trong cú máy dài, chuyển nét thay cho cắt dựng để đổi trọng tâm.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book', note: 'Phần về racking focus và độ sâu trường ảnh.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Theo dõi mức độ sử dụng chuyển nét qua các thập niên.' },
    { title: 'Racking focus', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Racking_focus' },
  ],
} satisfies Technique;
