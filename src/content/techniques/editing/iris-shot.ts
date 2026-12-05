import type { Technique } from '../../types';

export default {
  id: 'iris-shot',
  category: 'editing',
  name: 'Iris Shot',
  nameVi: 'Khép mở vòng tròn',
  aliases: ['Iris', 'Iris in', 'Iris out', 'Iris wipe', 'Fermeture à l’iris'],
  tagline: 'Một vòng đen siết lại quanh một chi tiết rồi khép kín, hoặc nở ra từ một điểm sáng để mở cả thế giới.',
  definition:
    'Iris shot là kỹ thuật dùng một mặt nạ đen, thường hình tròn hoặc bầu dục, để thu hẹp hoặc mở rộng khung hình. Khi vòng tròn khép dần tới lúc màn hình đen hẳn, đó là iris out, thường dùng để kết cảnh. Khi vòng tròn nở ra từ một điểm để lộ dần toàn cảnh, đó là iris in, dùng để mở cảnh. Vòng iris cũng có thể dừng ở một kích thước, giữ một chi tiết sáng giữa khung tối như ánh đèn sân khấu.\n\nIris khác [[fade]] ở chỗ nó không tối đều cả khung mà dồn sự chú ý về một điểm trước khi tắt. Nó gần với [[wipe]], nhưng đường biên tròn luôn có tâm, nên ngoài vai trò chuyển cảnh nó còn là công cụ nhấn mạnh, cô lập một chi tiết mà không cần đổi cỡ cảnh hay cắt sang [[close-up|cận cảnh]]. Cách gọi in và out không hoàn toàn thống nhất giữa các tài liệu; cách hiểu phổ biến nhất là in để mở, out để khép.',
  purpose: [
    'Dồn sự chú ý: vòng tròn khép lại chỉ còn một gương mặt, một bàn tay, một đồ vật, buộc mắt khán giả về đúng chỗ người làm phim muốn.',
    'Đóng một hồi truyện: iris out cho cảm giác "hết chương" mềm hơn cắt về đen, như khép một cuốn sách tranh.',
    'Phát lộ dần: iris in mở từ một chi tiết nhỏ ra toàn cảnh, đặt nhân vật vào bối cảnh lớn hơn và tạo một cú bất ngờ có kiểm soát.',
    'Gợi thời phim câm: ngày nay iris gần như luôn được đọc như lời tri ân, hoài niệm hoặc mỉa mai về điện ảnh cổ.',
    'Tạo khoảng cách kể chuyện: vì lộ rõ thủ pháp, iris nhắc khán giả rằng họ đang xem một câu chuyện được kể lại hoặc được quan sát.',
  ],
  whenToUse: [
    'Phim lấy bối cảnh hoặc mang phong cách đầu thế kỷ 20, cần gợi không khí phim câm.',
    'Phim hài, hoạt hình, đoạn nhại khi muốn khép cảnh bằng một cú nháy mắt với khán giả.',
    'Khoảnh khắc cần cô lập một chi tiết then chốt trong khung rộng mà không cắt.',
    'Kết một chương hoặc cả phim bằng một dấu chấm câu có tính trình diễn.',
    'Không nên dùng trong phim hiện thực đương đại khi không có ý đồ phong cách rõ ràng: khán giả sẽ đọc nó như một trò đùa.',
  ],
  howTo: [
    'Xác định tâm vòng iris ngay khi bố cục: chủ thể cần nhấn phải nằm đúng điểm vòng tròn sẽ khép về, và điểm đó không nhất thiết ở giữa khung.',
    'Làm trong máy theo kiểu cổ điển: gắn một màn chắn iris cơ học trước ống kính (trên matte box), người phụ quay khép hoặc mở bằng tay trong 1–3 giây khi đang quay. Màn chắn đặt gần ống kính cho mép mờ mềm tự nhiên.',
    'Làm ở hậu kỳ: dùng mask tròn hoặc bầu dục trong phần mềm dựng, keyframe kích thước từ 0 tới lớn hơn đường chéo khung (hoặc ngược lại), đặt feather khoảng 20–80 pixel để giống iris quang học.',
    'Nếu chủ thể di chuyển, cho tâm mask bám theo bằng tracking để vòng tròn không cắt mất họ; nếu chủ thể đứng yên, khoá tâm để vòng khép gọn gàng.',
    'Chọn tốc độ: 1–2 giây cho iris kết cảnh nhanh và gọn; 3–5 giây khi muốn khán giả nán lại với chi tiết cuối cùng.',
    'Phối âm: cho tiếng và nhạc lặng dần theo nhịp vòng tròn khép, hoặc đặt một nốt nhạc rơi đúng khoảnh khắc khung đen hẳn.',
  ],
  pitfalls: [
    'Tâm vòng iris lệch khỏi chủ thể khiến vòng khép vào khoảng trống; đánh dấu tâm trên monitor trước khi quay hoặc trước khi dựng.',
    'Mép mask quá sắc và quá hoàn hảo làm iris trông như hiệu ứng phần mềm rẻ tiền; thêm feather, hạt phim và chút rung nhẹ nếu muốn giống phim cổ.',
    'Dùng iris trong một phim không có hệ phong cách tương ứng khiến khán giả bật cười ngoài ý muốn.',
    'Khép quá nhanh trên một chi tiết nhỏ, khán giả không kịp nhận ra thứ cần thấy; cho vòng tròn dừng lại ít nhất nửa giây quanh chi tiết trước khi đóng hẳn.',
  ],
  specs: [
    { label: 'Hình dạng mặt nạ', value: 'Tròn hoặc bầu dục; đôi khi vuông hay hình sao trong hoạt hình' },
    { label: 'Thời lượng khép/mở', value: '1–3 giây, tới 5 giây nếu muốn nán lại' },
    { label: 'Thiết bị cổ điển', value: 'Màn chắn iris cơ học gắn trước ống kính, đóng mở bằng tay' },
    { label: 'Hậu kỳ', value: 'Mask tròn, keyframe kích thước, feather 20–80 px' },
  ],
  variants: [
    {
      name: 'Iris out',
      text: 'Vòng tròn khép dần tới khi màn hình đen hẳn, thường dừng một nhịp quanh chi tiết cuối cùng. Dùng để kết cảnh hoặc kết phim.',
    },
    {
      name: 'Iris in',
      text: 'Vòng tròn nở ra từ một điểm, để lộ dần toàn cảnh. Dùng để mở cảnh, nhất là khi muốn đi từ một chi tiết riêng tư ra bối cảnh lớn.',
    },
    {
      name: 'Iris tĩnh',
      text: 'Vòng tròn hay viền bầu dục đứng yên quanh hình, cô lập một chi tiết hoặc gợi cảm giác nhìn qua lỗ khoá, ống nhòm, camera giấu kín.',
    },
    {
      name: 'Iris wipe',
      text: 'Vòng tròn được dùng làm chuyển cảnh: hình mới hiện trong vòng tròn nở rộng trên nền hình cũ, thay vì đi qua màn đen.',
    },
  ],
  examples: [
    {
      film: 'The Birth of a Nation',
      year: 1915,
      director: 'D. W. Griffith',
      craft: 'Quay phim: Billy Bitzer',
      scene:
        'Trong đoạn về cuộc hành quân của tướng Sherman, khung hình mở ra từ một vòng tròn nhỏ quanh người mẹ và lũ trẻ co ro trên sườn đồi, rồi nở rộng để lộ đoàn quân đang tiến qua thung lũng bên dưới.',
      why: 'Iris đi từ riêng tư tới sử thi trong một cú máy: khán giả gặp nỗi sợ của một gia đình trước, rồi mới thấy nguyên nhân. Bài học bố cục ấy vẫn còn giá trị, dù bộ phim bị phê phán gay gắt vì nội dung phân biệt chủng tộc.',
    },
    {
      film: 'The Magnificent Ambersons',
      year: 1942,
      director: 'Orson Welles',
      craft: 'Quay phim: Stanley Cortez',
      scene:
        'Cảnh dạo chơi trên tuyết kết thúc khi chiếc xe hơi chở cả nhóm vừa hát vừa chạy lên đỉnh đồi xa, và vòng iris khép dần quanh chiếc xe cho tới khi màn hình đen hẳn.',
      why: 'Năm 1942, iris đã là thủ pháp lỗi thời. Welles dùng chính sự lỗi thời ấy để gợi một thời đã mất, khi nhà Amberson còn hạnh phúc và chiếc xe hơi còn là món đồ lạ. Vài giây ấy được nhiều nhà phê bình coi là một trong những khoảnh khắc hoài niệm đẹp nhất phim.',
    },
    {
      film: 'Shoot the Piano Player',
      year: 1960,
      director: 'François Truffaut',
      scene:
        'Một tên gangster thề rằng nếu hắn nói dối thì mẹ hắn sẽ lăn ra chết ngay lập tức. Truffaut lập tức chèn một cảnh trong khung iris kiểu phim câm: một bà cụ ôm ngực rồi ngã vật ra.',
      why: 'Iris biến lời thề sáo rỗng thành một trò đùa bằng hình, và qua đó thể hiện tinh thần của [[french-new-wave|Làn sóng mới]]: tự do trộn giọng điệu, chơi đùa với ngữ pháp điện ảnh cũ ngay giữa một phim hình sự.',
    },
    {
      film: 'The Wild Child',
      year: 1970,
      director: 'François Truffaut',
      craft: 'Quay phim: Néstor Almendros',
      scene:
        'Phim đen trắng về cậu bé hoang dã được bác sĩ Itard nuôi dạy quanh năm 1800. Phim mở bằng vòng iris quanh một người phụ nữ nông dân trong rừng, và nhiều cảnh được mở hoặc kết bằng iris.',
      why: 'Truffaut và Almendros chủ ý mượn ngữ pháp phim câm, đặc biệt của Griffith, để tạo khoảng cách lịch sử; Almendros dùng một màn chắn iris cổ thật. Iris nhấn vào những chi tiết nhỏ thay cho cận cảnh và giữ cho câu chuyện cái nhìn quan sát điềm tĩnh.',
    },
    {
      film: 'La La Land',
      year: 2016,
      director: 'Damien Chazelle',
      craft: 'Quay phim: Linus Sandgren',
      scene:
        'Mia và Sebastian lẻn vào đài thiên văn Griffith, bay lên giữa bầu trời sao của phòng chiếu vòm trong một điệu nhảy mơ màng rồi hôn nhau. Ngay sau nụ hôn, hình khép lại bằng một vòng iris thu nhỏ dần vào màn đen, như đoạn kết của một phim nhạc kịch cổ điển.',
      why: 'Chazelle mượn ngữ pháp của nhạc kịch Hollywood thập niên 1930 tới 1950 để khép lại chương mộng mơ nhất của cuộc tình. Vòng iris đánh dấu khoảnh khắc ấy như một bộ phim trong phim, hoàn hảo và đã kết thúc, trước khi câu chuyện chuyển sang những va chạm đời thường của sự nghiệp và tham vọng.',
    },
  ],
  history:
    'Iris có nguồn gốc cơ học. Thời phim câm, nhiều máy quay có màn chắn iris gắn trước ống kính, cấu tạo giống màn khẩu độ bên trong ống kính nhưng lớn hơn. Người quay khép hoặc mở nó bằng tay khi đang quay, tạo vòng tròn đen có mép mềm. Kỹ thuật này phổ biến trong thập niên 1910 và 1920, khi người làm phim cần nhiều cách để chỉ cho khán giả biết nhìn vào đâu. D. W. Griffith và quay phim Billy Bitzer dùng iris dày đặc trong The Birth of a Nation (1915), vừa để mở và kết cảnh, vừa để cô lập chi tiết trong khung rộng.\n\nKhi phim có tiếng ra đời cuối thập niên 1920, iris gần như biến mất khỏi phim người đóng: ngữ pháp mới chuộng cắt thẳng, dissolve và fade, còn iris bị coi là dấu hiệu của thời phim câm. Nó sống tiếp trong hoạt hình: phim ngắn của Disney thường mở bằng iris in và kết bằng iris out, còn hoạt hình Warner Bros. như loạt Road Runner dùng nó như lời tri ân phim câm.\n\nTừ đó iris chủ yếu tồn tại như một trích dẫn. [[orson-welles|Orson Welles]] dùng nó để gợi hoài niệm trong The Magnificent Ambersons (1942). Các đạo diễn [[french-new-wave|Làn sóng mới]] vốn mê điện ảnh cổ đưa nó trở lại: Truffaut chơi đùa với iris trong Shoot the Piano Player (1960), rồi dùng nghiêm túc trong The Wild Child (1970) với [[nestor-almendros|Néstor Almendros]]. The Sting (1973) dùng iris để tái tạo không khí thập niên 1930. Ngày nay iris dễ dàng làm bằng mask trong phần mềm dựng, nhưng vẫn mang nghĩa tri ân, hoài niệm hoặc hài.',
  milestones: [
    { year: '1910s', text: 'Màn chắn iris gắn trước ống kính trở thành công cụ quen thuộc của phim câm để mở, kết cảnh và nhấn chi tiết.' },
    { year: '1915', text: 'The Birth of a Nation dùng iris mở từ một gia đình nhỏ ra toàn cảnh đoàn quân.' },
    { year: 'Cuối 1920s', text: 'Phim có tiếng ra đời, iris gần như biến khỏi phim người đóng nhưng sống tiếp trong hoạt hình.' },
    { year: '1942', text: 'The Magnificent Ambersons dùng iris out như một hình ảnh hoài niệm có chủ ý.' },
    { year: '1970', text: 'Truffaut và Néstor Almendros dùng một màn chắn iris cổ cho The Wild Child để tái tạo ngữ pháp phim câm.' },
    { year: '1998', text: 'The Truman Show dùng viền iris tĩnh để giả lập hình từ camera theo dõi.' },
  ],
  artistry:
    'Iris là một trong những thủ pháp hiếm hoi mà ý nghĩa thay đổi hẳn theo thời gian. Thời phim câm, nó là ngữ pháp bình thường, một cách nhấn mạnh trung tính như gạch chân một từ. Ngày nay, cùng một vòng tròn đen luôn kèm dấu ngoặc kép: nó nói "đây là điện ảnh cổ" và kéo theo hoài niệm, sự ngây thơ hoặc nụ cười. Những người dùng iris hay nhất hiểu rõ lớp nghĩa thứ hai đó và khai thác nó: Welles để than tiếc một thời đã qua, Truffaut để vừa đùa vừa tri ân, Peter Weir để biến nó thành con mắt theo dõi.\n\nGiới hạn của iris cũng nằm ở lớp nghĩa ấy. Rất khó dùng iris mà không bị đọc là tự ý thức hoặc mỉa mai, nên nó hầu như không có chỗ trong phim hiện thực. Iris làm vội trong phần mềm, mép sắc, tâm lệch, thường lộ ra như hiệu ứng trang trí. Nhưng khi được đặt đúng chỗ, một vòng tròn khép lại trên chi tiết cuối cùng vẫn có thể là dấu chấm hết dịu dàng nhất mà điện ảnh từng có.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 1, cost: 1 },
  moods: ['nostalgia', 'comedy', 'revelation'],
  related: [
    { id: 'wipe', note: 'Iris là một dạng wipe hình tròn; khác ở chỗ nó có tâm và thường đi qua màn đen thay vì nối thẳng hai hình.' },
    { id: 'fade', note: 'Cùng làm khung tối dần để kết cảnh, nhưng fade tối đều, còn iris dồn sự chú ý về một điểm trước khi tắt.' },
    { id: 'close-up', note: 'Iris tĩnh là cách cô lập chi tiết của phim câm, làm nhiệm vụ gần với cận cảnh mà không cần đổi cỡ cảnh.' },
    { id: 'frame-within-frame', note: 'Vòng iris tĩnh tạo một khung trong khung, gợi lỗ khoá, ống nhòm hay camera theo dõi.' },
    { id: 'insert-shot', note: 'Insert cắt hẳn sang chi tiết; iris giữ chi tiết trong khung gốc và che phần còn lại.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Thuật ngữ iris in, iris out và ví dụ phim câm.' },
    { title: 'The Complete Film Dictionary', author: 'Ira Konigsberg', kind: 'book' },
    { title: 'Iris shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Iris_shot' },
  ],
} satisfies Technique;
