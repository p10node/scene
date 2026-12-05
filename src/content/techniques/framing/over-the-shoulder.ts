import type { Technique } from '../../types';

export default {
  id: 'over-the-shoulder',
  category: 'framing',
  name: 'Over-the-Shoulder Shot',
  nameVi: 'Cảnh qua vai',
  abbr: 'OTS',
  aliases: ['OTS', 'Over shoulder', 'Dirty shot', 'Third-person shot', 'Góc máy qua vai'],
  tagline: 'Máy đứng sau lưng một người, lấy vai và gáy họ làm tiền cảnh để nhìn thẳng vào người đối diện.',
  definition:
    'Over-the-shoulder (OTS, cảnh qua vai) là khung hình quay một nhân vật qua vai của nhân vật khác. Người gần máy quay lưng lại, chỉ lộ một phần vai, gáy, có khi một bên má, thường mờ và tối hơn, chiếm khoảng một phần tư đến một phần ba khung ở một bên. Người đối diện quay mặt về máy, nét, là chủ thể thật sự của khung.\n\nOTS đứng giữa [[two-shot]] và [[single-shot|single]]: nó giữ được sự có mặt của cả hai người và khoảng cách thật giữa họ, nhưng vẫn dồn sự chú ý vào một gương mặt. Nó cũng khác [[point-of-view]]: khán giả không nhìn bằng mắt nhân vật mà đứng ngay sau họ, như người thứ ba nghe lén cuộc trò chuyện. Hai OTS đối nhau, cắt qua lại, là cách quay cảnh thoại phổ biến nhất trong lịch sử phim truyện.',
  purpose: [
    'Nối hai người lại: vai người này luôn nằm trong khung của người kia, nên dù cắt qua lại, khán giả vẫn thấy họ chung một không gian và đang nói với nhau.',
    'Định hướng không gian: mảng vai ở mép khung là mốc cho biết ai ngồi bên nào, cách nhau bao xa, giúp cú cắt không gây lạc.',
    'Tạo chiều sâu: tiền cảnh mờ, trung cảnh nét, hậu cảnh lùi xa cho khung hình ba lớp mà single sạch không có.',
    'Đặt khán giả về phía một người: ta đứng sau lưng ai thì nghiêng về người đó, đồng thời soi kỹ người đối diện.',
    'Gây sức ép: vai và đầu tiền cảnh lấn càng nhiều, người đối diện càng bị dồn vào góc khung, hợp với thẩm vấn, đe doạ, dồn ép.',
  ],
  whenToUse: [
    'Cảnh thoại hai người mà sự tương tác quan trọng ngang với từng gương mặt: thương lượng, tán tỉnh, thẩm vấn.',
    'Phần đầu của một cảnh, khi hai nhân vật còn gắn kết; về sau chuyển sang single sạch để đánh dấu lúc họ tách rời.',
    'Khi cần che: giấu mặt một nhân vật, giấu miệng để thay thoại ở hậu kỳ, hoặc dùng diễn viên đóng thế quay lưng.',
    'Cảnh một người đối diện vật thể hay sự kiện: qua vai nhân vật nhìn màn hình, bức thư, đám cháy ở xa.',
    'Tránh dùng khi muốn nhân vật trông cô lập; cái vai tiền cảnh luôn nhắc rằng có người ở bên.',
  ],
  howTo: [
    'Dựng trục thoại theo [[180-degree-rule|quy tắc 180 độ]]: vẽ đường nối hai diễn viên, đặt cả hai vị trí máy ở cùng một phía của đường đó, mỗi máy sau vai một người.',
    'Chọn tiêu cự 50–85mm (Super 35), máy cách người tiền cảnh khoảng 0,6–1 m. Ống dài hơn (100–135mm) lùi xa sẽ ép hai người sát nhau và làm vai tiền cảnh mờ mịn; ống 35mm làm khoảng cách giữa họ rộng ra.',
    'Đặt máy ngang tầm mắt chủ thể, lệch khỏi trục thoại khoảng 15–30 độ. Lệch ít thì ánh mắt gần ống kính, thân mật; lệch nhiều thì thành gần nghiêng, xa cách.',
    'Cho vai và một phần đầu tiền cảnh chiếm khoảng 1/4 đến 1/3 bề ngang khung. Diễn viên tiền cảnh đôi khi phải ngồi lệch, nghiêng người, kê cao hay hạ thấp (gọi là cheat) để bố cục đẹp.',
    'Mở khẩu T2–T2.8 nếu muốn tiền cảnh nhòe hẳn; khép T4–T5.6 nếu muốn vai còn rõ hình. Lấy nét vào mắt người đối diện.',
    'Khớp cặp: OTS chiều ngược lại dùng cùng tiêu cự, cùng khoảng cách, cùng độ cao và góc lệch đối xứng, để hai khung cắt với nhau cân xứng.',
    'Có hai máy thì quay chéo đồng thời hai phía (cross-shooting) để giữ nguyên một lượt diễn, chấp nhận ánh sáng phải thoả hiệp. Một máy thì quay hết một phía rồi mới đảo đèn.',
  ],
  pitfalls: [
    'Tiền cảnh che mất chủ thể: vai quá to hoặc đầu trùm lên miệng người đối diện. Dịch máy sang ngang vài centimet hoặc cheat diễn viên tiền cảnh.',
    'Hai chiều không khớp: bên 50mm bên 85mm, bên cao bên thấp, cắt qua lại bị giật. Đo và ghi thông số trước khi dời máy.',
    'Lỗi liên tục ở người tiền cảnh: tay cầm ly, tư thế đầu, tóc thay đổi giữa OTS và khung đối diện. Người quay lưng vẫn phải diễn đúng từng động tác.',
    'Vượt trục khi dời máy khiến hai nhân vật cùng nhìn về một hướng màn ảnh.',
    'Dùng OTS cho mọi cảnh thoại theo quán tính, khung hình thành công thức truyền hình. Chỉ dùng khi sự hiện diện của người kia có nghĩa.',
  ],
  specs: [
    { label: 'Ống kính', value: '50–85mm phổ biến; 100–135mm cho kiểu nén tele' },
    { label: 'Phần tiền cảnh', value: 'Vai và đầu chiếm khoảng 1/4–1/3 bề ngang khung' },
    { label: 'Góc lệch trục thoại', value: '15–30 độ' },
    { label: 'Khẩu độ', value: 'T2–T2.8 để tiền cảnh nhòe; T4–T5.6 để giữ hình khối' },
    { label: 'Độ cao máy', value: 'Ngang tầm mắt chủ thể' },
  ],
  variants: [
    {
      name: 'OTS chặt',
      text: 'Cận cảnh chủ thể với một vệt vai hoặc tóc rất nhòe ở mép khung, quay bằng ống tele. Gần với dirty single, thường dành cho đoạn cao trào của cảnh thoại.',
    },
    {
      name: 'OTS rộng',
      text: 'Lấy gần hết lưng người tiền cảnh và toàn thân hoặc nửa thân người đối diện, kèm bối cảnh. Hay dùng để mở cảnh hoặc cho cảnh đối đầu ở cự ly xa.',
    },
    {
      name: 'OTS quay chéo hai máy',
      text: 'Hai máy đặt đối nhau, cùng quay hai phía trong một lượt diễn. Giữ được sự ăn ý và các câu ngắt lời tự nhiên, đổi lại ánh sáng khó tối ưu cho cả hai mặt.',
    },
    {
      name: 'OTS nhìn sự vật',
      text: 'Qua vai nhân vật hướng tới thứ họ đang nhìn: màn hình, trang giấy, cảnh tượng ở xa. Lai giữa cảnh qua vai và điểm nhìn, quen thuộc trong trò chơi điện tử góc nhìn thứ ba.',
    },
    {
      name: 'OTS giấu mặt',
      text: 'Chỉ cho thấy lưng và vai một nhân vật trong suốt cảnh hoặc suốt phim, không bao giờ quay chiều ngược lại, để người đó thành một sự vắng mặt có chủ ý.',
    },
  ],
  examples: [
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Quay phim: Arthur Edeson',
      scene:
        'Ilsa quay lại quán của Rick sau giờ đóng cửa để giải thích chuyện Paris. Cuộc đối thoại được chia thành các khung qua vai đối xứng, xen với cận cảnh từng người.',
      why: 'Đây là mẫu mực của lối quay cảnh thoại thời studio: khán giả luôn biết hai người ngồi đâu, và mỗi lần phim bỏ cái vai tiền cảnh để vào cận sạch là một lần cảm xúc dâng lên.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Cảnh mở đầu: gương mặt Bonasera cầu xin công lý lấp đầy khung. Ống kính zoom lùi rất chậm trong gần ba phút cho đến khi vai và bàn tay của Vito Corleone hiện ra thành bóng đen ở tiền cảnh.',
      why: 'Một cận cảnh đơn từ từ biến thành khung qua vai, và quyền lực lộ diện dưới dạng một bóng lưng. Khán giả gặp Don Vito lần đầu từ đúng vị trí của kẻ ngồi sau bàn làm việc.',
    },
    {
      film: 'Heat',
      year: 1995,
      director: 'Michael Mann',
      craft: 'Quay phim: Dante Spinotti',
      scene:
        'Hanna và McCauley ngồi đối diện nhau uống cà phê trong quán ăn. Cảnh thoại dựng gần như chỉ bằng hai khung qua vai chặt, được quay cùng lúc bằng hai máy.',
      why: 'Hai người ở hai phía pháp luật nhưng vai người này luôn nằm trong khung người kia, đúng với ý của cảnh: họ hiểu nhau hơn bất kỳ ai. Quay hai máy giữ được từng phản ứng thật giữa Pacino và De Niro.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        'Vợ của ông Chow và chồng của bà Chan chỉ xuất hiện từ phía sau: một bờ vai, một mái tóc, một giọng nói ngoài khung, trong khi máy nhìn qua họ vào người bạn đời bị phản bội.',
      why: 'Hai kẻ ngoại tình không bao giờ có gương mặt, nên bộ phim thuộc trọn về hai người ở lại. Khung qua vai ở đây không còn là coverage mà là một cách từ chối cho thấy.',
    },
    {
      film: 'The Dark Knight',
      year: 2008,
      director: 'Christopher Nolan',
      craft: 'Quay phim: Wally Pfister',
      scene:
        'Batman thẩm vấn Joker trong phòng hỏi cung. Cảnh bắt đầu bằng những khung qua vai qua chiếc bàn, rồi chặt dần và rung dần khi Batman mất bình tĩnh.',
      why: 'Mảng vai và chiếc mũ trùm đen ở tiền cảnh đè lên khung của Joker như một lời đe doạ, nhưng gương mặt hắn vẫn thản nhiên. Bố cục nói trước điều cảnh phim sẽ chứng minh: sức mạnh thể chất vô dụng ở đây.',
    },
  ],
  history:
    'Cảnh qua vai ra đời cùng lối cắt đảo góc trong cảnh thoại. Theo các nghiên cứu của Barry Salt, phim Mỹ bắt đầu dùng cắt đảo góc ngày càng nhiều từ giữa thập niên 1910, và việc để lọt vai người nghe vào tiền cảnh dần thành thói quen trong thập niên 1920. Khi phim có tiếng buộc các cảnh thoại dài ra, [[classical-hollywood|Hollywood cổ điển]] biến cặp OTS thành chuẩn mực: mở cảnh bằng khung rộng, vào two-shot, rồi qua vai và cận cảnh.\n\nOTS tồn tại lâu vì nó giải quyết gọn nhiều việc một lúc. Nó giữ phương hướng cho khán giả, cho ngôi sao một cận cảnh đẹp, và cho phép che: người quay lưng có thể là diễn viên đóng thế, lời thoại có thể được viết lại và lồng tiếng sau vì không ai thấy miệng. Khi màn ảnh rộng xuất hiện năm 1953, cái vai tiền cảnh còn giúp lấp phần khung trống bên cạnh một gương mặt.\n\nTừ thập niên 1970, ống tele và zoom cho phép đặt máy xa hơn, tiền cảnh nhòe thành một vệt màu. Các đạo diễn như Michael Mann, Ridley Scott, Tony Scott quay chéo nhiều máy với ống dài, và kiểu OTS chặt, nền mờ trở thành diện mạo quen thuộc của phim truyện lẫn phim truyền hình ngày nay.',
  milestones: [
    { year: 'giữa 1910s', text: 'Lối cắt đảo góc trong cảnh thoại lan rộng ở phim Mỹ, đặt nền cho cặp khung qua vai.' },
    { year: '1930s', text: 'Phim có tiếng làm cảnh thoại dài ra; cặp OTS thành công thức coverage của các studio.' },
    { year: '1953', text: 'Màn ảnh rộng xuất hiện, vai tiền cảnh trở thành cách lấp khung quanh một gương mặt.' },
    { year: '1972', text: 'The Godfather mở đầu bằng cú zoom lùi chậm kết thúc ở khung qua vai Don Vito.' },
    { year: '1995', text: 'Cảnh quán ăn trong Heat được quay bằng hai máy qua vai đồng thời, thành ví dụ kinh điển của cross-shooting.' },
    { year: '2000', text: 'In the Mood for Love dùng khung qua vai để giấu hẳn gương mặt hai nhân vật suốt phim.' },
  ],
  artistry:
    'OTS là kỹ thuật vô hình nhất của điện ảnh: khán giả đã xem hàng chục nghìn khung qua vai mà hiếm khi để ý. Chính sự vô hình đó là giá trị của nó trong hệ thống dựng liên tục, nơi mục tiêu là để người xem quên máy quay và theo dõi con người. Trong tay người có ý đồ, tỉ lệ giữa mảng tiền cảnh và gương mặt là một biến số biểu cảm: Gordon Willis biến nó thành hình ảnh của quyền lực, [[wong-kar-wai|Vương Gia Vệ]] biến nó thành sự vắng mặt.\n\nNhưng OTS cũng là biểu tượng của lối quay theo công thức. Nhiều nhà phê bình và đạo diễn coi chuỗi qua vai, đảo góc, qua vai là dấu hiệu của sự thiếu tưởng tượng trong dàn cảnh, một giải pháp an toàn để có cảnh thoại dựng được mà không cần nghĩ. Những người như [[yasujiro-ozu|Ozu]] hay [[wes-anderson|Wes Anderson]] gần như từ chối nó, chọn khung trực diện sạch. Câu hỏi đáng đặt ra trước mỗi khung qua vai là: cái vai kia có đang nói điều gì không.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['intimacy', 'tension', 'realism', 'objectivity'],
  related: [
    { id: 'shot-reverse-shot', note: 'Cấu trúc dựng mà OTS phục vụ: hai khung qua vai đối nhau cắt qua lại theo lời thoại.' },
    { id: 'single-shot', note: 'Bỏ cái vai tiền cảnh là thành clean single; giữ một vệt nhỏ là dirty single.' },
    { id: 'two-shot', note: 'Two-shot coi cả hai người là chủ thể; OTS chỉ lấy một người, người kia làm khung.' },
    { id: 'over-the-hip', note: 'Cùng nguyên lý nhưng máy hạ xuống ngang hông, tiền cảnh là hông hoặc tay thay cho vai.' },
    { id: 'point-of-view', note: 'Dễ nhầm: OTS đứng sau nhân vật như người thứ ba, POV nhìn bằng chính mắt nhân vật.' },
    { id: '180-degree-rule', note: 'Quy tắc trục quyết định hai vị trí máy qua vai được đặt ở đâu để hướng nhìn khớp nhau.' },
    { id: 'eyeline-match', note: 'Ánh mắt của chủ thể trong OTS phải hướng đúng về vị trí đầu người tiền cảnh.' },
  ],
  references: [
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Số liệu về sự lan rộng của cắt đảo góc trong thập niên 1910–1920.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Over-the-shoulder shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Over-the-shoulder_shot' },
  ],
} satisfies Technique;
