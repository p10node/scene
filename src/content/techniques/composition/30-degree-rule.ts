import type { Technique } from '../../types';

export default {
  id: '30-degree-rule',
  category: 'composition',
  name: '30-Degree Rule',
  nameVi: 'Quy tắc 30 độ',
  aliases: ['Thirty-degree rule', 'Quy tắc đổi góc', 'Règle des 30 degrés'],
  tagline: 'Hai cú máy nối nhau phải đổi góc ít nhất 30 độ hoặc đổi hẳn cỡ cảnh, nếu không hình sẽ giật như phim bị đứt.',
  definition:
    'Quy tắc 30 độ yêu cầu khi cắt giữa hai cú máy liên tiếp quay cùng một chủ thể, vị trí máy phải dịch đi ít nhất 30 độ quanh chủ thể, hoặc cỡ cảnh phải thay đổi rõ rệt (ví dụ từ trung cảnh sang cận cảnh). Nếu hai cú máy quá giống nhau về góc và cỡ, cú cắt trông như một khúc phim bị mất vài khung: nhân vật giật nhảy vị trí trong khung, và khán giả nhận ra cú cắt.\n\nHiện tượng giật đó gọi là [[jump-cut]], và quy tắc 30 độ tồn tại chính để tránh nó trong [[continuity-editing|dựng phim liên tục]]. Quy tắc đi cặp với [[180-degree-rule|quy tắc 180 độ]]: 180 độ giới hạn phía đặt máy, 30 độ yêu cầu đổi góc đủ lớn trong phía đó. Cú cắt dọc trục (axial cut) giữ nguyên góc nhưng đổi hẳn cỡ cảnh nên không vi phạm tinh thần quy tắc.',
  purpose: [
    'Giữ cú cắt vô hình: sự thay đổi góc đủ lớn khiến não người xem đọc cú cắt như một góc nhìn mới, không phải một lỗi.',
    'Mang thông tin mới cho mỗi cú máy: đổi góc hoặc đổi cỡ buộc mỗi cú máy phải cho khán giả thấy điều gì đó khác.',
    'Cho bàn dựng tự do: có đủ góc khác nhau, người dựng có thể cắt bất cứ lúc nào để chỉnh nhịp, diễn xuất, độ dài.',
    'Khi cố ý vi phạm: tạo jump cut làm thời gian bị nhảy, gây cảm giác bồn chồn, hiện đại, hoặc cho thấy dấu vết của người làm phim.',
  ],
  whenToUse: [
    'Mọi cảnh dựng theo lối liên tục, khi quay nhiều góc cùng một hành động.',
    'Cảnh thoại cần đổi từ góc rộng sang góc gần: đổi cả góc lẫn cỡ cảnh để cú cắt êm.',
    'Phỏng vấn tài liệu quay một máy: đổi cỡ cảnh giữa các câu hỏi để có thể cắt bỏ đoạn thừa.',
    'Cố ý vi phạm khi muốn nén thời gian, thể hiện sự bồn chồn, hoặc nhấn mạnh một khoảnh khắc sốc bằng cú cắt dọc trục.',
  ],
  howTo: [
    'Khi lên danh sách cú máy, ghi rõ góc và cỡ của từng cú; kiểm tra các cú sẽ nối nhau có khác biệt ít nhất 30 độ hoặc hai bậc cỡ cảnh.',
    'Trên trường quay, dịch máy theo vòng tròn quanh chủ thể; với khoảng cách 3 m, dịch 30 độ tương đương khoảng 1,5 m sang ngang.',
    'Kết hợp đổi góc và đổi ống kính: ví dụ trung cảnh 35mm chính diện nối với cận cảnh 50mm lệch 30–45 độ.',
    'Ở bàn dựng, nếu buộc phải nối hai cú máy quá giống nhau, chèn một cú máy khác (cutaway, reaction shot) ở giữa để che cú nhảy.',
    'Phỏng vấn một máy: thay đổi cỡ cảnh (zoom hoặc đổi ống) giữa các câu hỏi để có cỡ khác khi dựng.',
    'Cố ý tạo jump cut: giữ máy cố định, quay một hành động dài, rồi cắt bỏ các đoạn giữa để thời gian nhảy cóc.',
  ],
  pitfalls: [
    'Đổi góc 10–15 độ tưởng là đủ: cú cắt vẫn giật. Đổi ít nhất 30 độ hoặc đổi hẳn cỡ cảnh.',
    'Chỉ đổi ống kính mà không đổi góc, tỉ lệ thay đổi quá ít (ví dụ 35mm sang 40mm): kết quả là một cú nhảy nhỏ khó chịu.',
    'Dùng jump cut như thói quen để che lỗi dựng: khán giả nhận ra sự cẩu thả thay vì phong cách.',
    'Quên quy tắc 180 độ khi đổi góc: dịch máy quá xa có thể vượt trục.',
  ],
  specs: [
    { label: 'Góc đổi tối thiểu', value: '30° quanh chủ thể' },
    { label: 'Hoặc đổi cỡ cảnh', value: 'Ít nhất hai bậc, ví dụ MS sang CU' },
    { label: 'Ở khoảng cách 3 m', value: 'Dịch máy khoảng 1,5 m sang ngang' },
    { label: 'Cách che lỗi', value: 'Chèn cutaway, reaction shot giữa hai cú máy' },
  ],
  variants: [
    {
      name: 'Jump cut',
      text: 'Vi phạm quy tắc: hai cú máy quá giống nhau nối liền, chủ thể giật nhảy trong khung, thời gian bị cắt xén thấy rõ.',
    },
    {
      name: 'Axial cut',
      text: 'Cắt dọc trục: giữ nguyên góc nhưng đổi hẳn cỡ cảnh, tiến gần hoặc lùi xa chủ thể. Thường dùng để nhấn mạnh đột ngột.',
    },
    {
      name: 'Cắt 90 hoặc 180 độ',
      text: 'Đổi góc lớn hẳn sang chính diện hoặc hông. Cú cắt rất rõ ràng, đặc trưng cho các đạo diễn ưa bố cục đối xứng hình học.',
    },
  ],
  examples: [
    {
      film: 'Breathless',
      year: 1960,
      director: 'Jean-Luc Godard',
      craft: 'Quay phim: Raoul Coutard',
      scene:
        'Patricia ngồi trong xe mui trần trong khi Michel lái và nói chuyện. Máy quay giữ gần như cùng một góc từ phía sau cô, nhưng cảnh được cắt thành chuỗi jump cut: phông nền đường phố thay đổi đột ngột sau mỗi cú cắt.',
      why: 'Godard cố ý vi phạm quy tắc 30 độ, biến việc rút ngắn phim thành một phong cách. Thời gian nhảy cóc diễn tả sự bồn chồn của nhân vật và tuyên bố rằng dựng phim không cần giả vờ vô hình.',
    },
    {
      film: 'The Birds',
      year: 1963,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks; dựng phim: George Tomasini',
      scene:
        'Lydia bước vào nhà người hàng xóm và phát hiện xác ông nằm trên sàn, hai mắt bị chim mổ khoét. Ba cú cắt dọc trục liên tiếp đưa khán giả tiến gần gương mặt người chết.',
      why: 'Cắt dọc trục giữ nguyên góc nhưng nhảy cóc về khoảng cách, như một cú sốc giật ba nhịp. Cảnh phim nổi tiếng chính vì nó phá luật đổi góc để mô phỏng phản xạ hoảng hốt của nhân vật.',
    },
    {
      film: 'Dancer in the Dark',
      year: 2000,
      director: 'Lars von Trier',
      craft: 'Quay phim: Robby Müller',
      scene:
        'Các cảnh đời thường của Selma quay máy cầm tay và dựng với nhiều jump cut cùng góc. Các màn ca nhạc trong tưởng tượng của cô, theo nhiều nguồn, được quay cùng lúc bằng khoảng một trăm máy kỹ thuật số đặt cố định.',
      why: 'Phim đối lập hai cách dựng: đời thực thô ráp và giật cục, vi phạm quy tắc 30 độ có chủ đích; giấc mơ trôi chảy với vô số góc nhìn. Sự tương phản làm thế giới nội tâm của Selma trở nên rõ nét.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Quay phim: Robert Yeoman',
      scene:
        'Trong cảnh M. Gustave tiễn Madame D. rời khách sạn, một two-shot hai người nghiêng mặt (profile) được nối với các cú máy chính diện: máy xoay đúng 90 độ rồi 180 độ, thay vì đổi góc nhẹ 30–45 độ kiểu cổ điển. Ở một cảnh trong xe limousine, cú cắt đầu xoay 90 độ, cú sau tiến thẳng vào dọc trục ống kính.',
      why: 'David Bordwell gọi lối này là "compass-point editing": máy chỉ đứng ở các hướng vuông góc với phông nền, và khi cần gần hơn thì tiến thẳng dọc trục chứ không lệch góc nhẹ. Những cú cắt hình học thừa nhận sự hiện diện của máy quay, hợp với thế giới như hộp đồ chơi của phim, và trở thành chữ ký phong cách.',
    },
  ],
  history:
    'Ngay từ thập niên đầu của điện ảnh, cú cắt ghép hai đoạn phim quay cùng góc đã được Georges Méliès dùng làm "trò biến hình": dừng máy, thay đổi vật thể, quay tiếp, khiến người biến mất trong chớp mắt. Đó là tổ tiên của jump cut, nhưng như một mánh ảo thuật chứ không phải lỗi.\n\nKhi [[continuity-editing|dựng phim liên tục]] trở thành chuẩn mực của Hollywood từ thập niên 1910 và 1920, những cú nhảy như vậy bị xem là lỗi. Người làm phim dần hình thành nguyên tắc thực hành: hai cú máy nối nhau phải khác nhau đủ rõ. Các sách giáo khoa nghề sau này đặt cho nguyên tắc con số 30 độ.\n\nNăm 1960, [[jean-luc-godard|Jean-Luc Godard]] dùng jump cut có hệ thống trong Breathless, biến lỗi thành tuyên ngôn của [[french-new-wave|Làn sóng mới Pháp]]. Từ đó, vi phạm quy tắc 30 độ trở thành công cụ biểu đạt: video ca nhạc thập niên 1980 dùng jump cut tạo nhịp, phim [[dogme-95]] dùng nó để tạo cảm giác thô ráp, và video trên mạng từ thập niên 2010 biến jump cut thành ngôn ngữ mặc định của người nói trước máy.',
  milestones: [
    { year: '1896', text: 'Georges Méliès bắt đầu dùng trò dừng máy rồi quay tiếp cùng góc để biến hoá vật thể, thường được xem là tổ tiên của jump cut.' },
    { year: '1910s', text: 'Dựng phim liên tục hình thành, cú nhảy cùng góc bị xem là lỗi.' },
    { year: '1960', text: 'Breathless của Godard biến jump cut thành phong cách.' },
    { year: '1963', text: 'The Birds dùng ba cú cắt dọc trục liên tiếp để tạo cú sốc.' },
    { year: '2010s', text: 'Video trên mạng biến jump cut thành ngôn ngữ mặc định của người nói trước máy.' },
  ],
  artistry:
    'Quy tắc 30 độ là một trong những quy tắc kỹ thuật thuần tuý nhất của điện ảnh: nó không mang ý nghĩa tự thân mà chỉ đảm bảo cú cắt không gây chú ý. Chính vì thế, việc vi phạm nó mang nghĩa rất rõ: khán giả nhận ra bàn tay người dựng, thời gian bị cắt xén, và hình ảnh trở nên bồn chồn, hiện đại.\n\nGodard chứng minh rằng phá quy tắc có thể tạo ra một ngôn ngữ mới. Hitchcock cho thấy cắt dọc trục là cách nhấn mạnh mạnh mẽ. Ngày nay khi jump cut đã thành mặc định trên mạng, giá trị của quy tắc lại nằm ở chiều ngược: những cú cắt mượt mà, vô hình trở thành dấu hiệu của sự chuyên nghiệp và kiểm soát.',
  ratings: { difficulty: 1, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['objectivity', 'chaos', 'energy', 'unease'],
  related: [
    { id: '180-degree-rule', note: 'Quy tắc đi cặp: 180 độ giới hạn phía đặt máy, 30 độ yêu cầu đổi góc đủ lớn.' },
    { id: 'jump-cut', note: 'Hệ quả của việc vi phạm quy tắc 30 độ, có thể là lỗi hoặc phong cách.' },
    { id: 'axial-cut', note: 'Cắt dọc trục: giữ góc nhưng đổi hẳn cỡ cảnh, một ngoại lệ có chủ đích.' },
    { id: 'continuity-editing', note: 'Quy tắc 30 độ là một trong những nguyên tắc nền tảng của dựng phim liên tục.' },
    { id: 'cutaway', note: 'Chèn cutaway là cách cứu hai cú máy quá giống nhau ở bàn dựng.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz & Gavin Millar', kind: 'book' },
    { title: 'In the Blink of an Eye', author: 'Walter Murch', kind: 'book' },
    { title: '30-degree rule', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/30-degree_rule' },
  ],
} satisfies Technique;
