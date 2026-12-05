import type { Technique } from '../../types';

export default {
  id: 'standard-cut',
  category: 'editing',
  name: 'Cut',
  nameVi: 'Cắt thẳng',
  aliases: ['Hard cut', 'Straight cut', 'Standard cut', 'Cắt cứng', 'Cú cắt'],
  tagline: 'Khung hình cuối của cú máy này dán sát khung hình đầu của cú máy kia, không hiệu ứng, không báo trước.',
  definition:
    'Cắt thẳng (hard cut) là cách nối trực tiếp hai cú máy: khung hình cuối của cú trước đứng ngay cạnh khung hình đầu của cú sau, không có lớp chuyển tiếp nào ở giữa. Trên màn ảnh, hình ảnh đổi tức thì trong 1/24 giây. Khán giả đổi góc nhìn, đổi cỡ cảnh, đổi địa điểm hoặc nhảy qua một quãng thời gian mà hầu như không ý thức rằng vừa có một mối nối.\n\nĐây là đơn vị cơ bản của dựng phim: một phim truyện hiện nay thường có từ 1.000 đến hơn 3.000 cú máy, và tuyệt đại đa số được nối bằng cắt thẳng. Mọi phép dựng khác đều là cắt thẳng kèm thêm một điều kiện: [[match-cut]] đòi hai khung hình giống nhau, [[jump-cut]] cố ý để lộ chỗ nối, cắt theo hành động giấu chỗ nối trong chuyển động. Khác với dissolve hay fade, cắt thẳng không tự mang nghĩa "thời gian trôi"; nghĩa của nó do hai hình ảnh hai bên quyết định.',
  purpose: [
    'Dẫn sự chú ý: mỗi cú cắt là một quyết định thay khán giả rằng lúc này cần nhìn vào đâu, gương mặt nào, chi tiết nào, từ khoảng cách nào.',
    'Tạo nhịp: độ dài cú máy là nhịp thở của cảnh phim. Cú máy 6–8 giây cho khán giả quan sát, cú máy dưới 2 giây buộc họ chỉ kịp cảm nhận.',
    'Nén và nối thời gian, không gian: một cú cắt bỏ được quãng đường đi, quãng chờ đợi, hay nối hai nơi cách nhau nửa vòng trái đất mà không cần giải thích.',
    'Sinh nghĩa từ va chạm: hai hình ảnh đặt cạnh nhau tạo ra ý thứ ba không nằm trong hình nào, nguyên lý mà [[kuleshov-effect|hiệu ứng Kuleshov]] chứng minh.',
    'Giữ sự vô hình: khi cắt đúng lúc khán giả muốn nhìn sang chỗ khác, cú cắt trùng với ý muốn của họ nên không ai nhận ra bàn tay người dựng.',
  ],
  whenToUse: [
    'Mặc định cho mọi mối nối trong một cảnh liên tục: đổi cỡ cảnh, đổi góc, chuyển giữa các nhân vật.',
    'Chuyển sang cảnh mới khi muốn giữ đà kể chuyện; phim hiện đại cắt thẳng giữa các cảnh thay vì dissolve hay fade như phim cổ điển.',
    'Khoảnh khắc có thông tin mới: nhân vật nhìn ra ngoài khung, có tiếng động ngoài hình, một câu thoại đổi cục diện.',
    'Khi cảm xúc trong cú máy đã đạt đỉnh và bắt đầu lặp lại: cắt trước khi khán giả kịp chán.',
    'Không nên cắt chỉ vì "đã lâu chưa cắt": nếu cú máy đang giữ được căng thẳng hoặc diễn xuất đang phát triển, cắt đi là phá nó.',
  ],
  howTo: [
    'Trên trường quay, quay đủ coverage cho bàn dựng: một master toàn cảnh, cỡ trung và cận cho từng nhân vật, vài insert. Mỗi take để máy chạy thêm 3–5 giây trước "action" và sau "cut" làm phần dư (handles).',
    'Giữ quy tắc trục và đổi khung đủ mạnh: hai cú máy định nối nhau nên chênh ít nhất 30 độ về góc hoặc khác hẳn cỡ cảnh (toàn sang trung cận), nếu không mối nối sẽ giật như lỗi.',
    'Ở bàn dựng, xem hết dailies và đánh dấu khoảnh khắc sống nhất của từng take trước khi cắt. Ráp bản thô theo kịch bản, chưa lo nhịp.',
    'Chọn điểm ra theo động cơ: cắt khi nhân vật liếc mắt, bắt đầu cử động, dứt một ý, hoặc khi có âm thanh kéo sự chú ý. Walter Murch nhận thấy điểm cắt tốt thường trùng với lúc diễn viên chớp mắt, vì đó là lúc một ý nghĩ khép lại.',
    'Tinh chỉnh từng frame: ở 24 fps mỗi frame dài khoảng 42 mili giây, lệch 2–3 frame đã đổi cảm giác của cú cắt. Dùng công cụ trim để lăn điểm cắt tới lui và xem lại ở tốc độ thật, không tua.',
    'Xử lý âm thanh tại điểm cắt: thêm crossfade tiếng 1–2 frame để tránh tiếng lụp bụp, trải room tone liền dưới cả cảnh, và thử lệch tiếng khỏi hình thành [[j-cut-l-cut|J-cut hoặc L-cut]] để mối nối mềm hơn.',
    'Kiểm tra nhịp cả cảnh: xem liền một mạch trên màn hình lớn, tắt tiếng một lượt để soát hình, nhắm mắt một lượt để soát tiếng. Chỗ nào bạn sốt ruột hoặc lơ đãng thì cú máy đó đang dài.',
  ],
  pitfalls: [
    'Cắt giữa hai khung quá giống nhau (cùng cỡ, lệch góc dưới 30 độ) tạo cú giật ngoài ý muốn; đổi cỡ cảnh hoặc chèn một cutaway.',
    'Cắt theo lời thoại một cách máy móc, ai nói thì lên hình người đó: cảnh thành trận bóng bàn. Hãy ở lại trên người nghe khi phản ứng của họ quan trọng hơn câu nói.',
    'Cắt thật nhiều để "tạo năng lượng" cho một cảnh quay thiếu năng lượng: khán giả mất định hướng không gian mà cảnh vẫn nhạt.',
    'Bỏ quên âm thanh: nền tiếng đổi đột ngột ở điểm cắt làm lộ mối nối dù hình đã khớp. Luôn trải room tone và làm mềm mép tiếng.',
    'Sai trục, sai hướng nhìn hoặc sai đạo cụ giữa hai cú máy: lỗi phát sinh từ trường quay, bàn dựng chỉ che được một phần.',
  ],
  specs: [
    { label: 'Độ dài chuyển cảnh', value: '0 frame: hình đổi tức thì giữa hai khung liền kề' },
    { label: 'Độ dài cú máy trung bình', value: 'Hollywood 1930–1960: khoảng 8–11 giây; sau 2000: khoảng 3–6 giây' },
    { label: 'Đơn vị tinh chỉnh', value: '1 frame = 1/24 giây (khoảng 42 mili giây)' },
    { label: 'Âm thanh tại điểm cắt', value: 'Crossfade 1–2 frame, room tone liền dưới cả cảnh' },
    { label: 'Chênh góc tối thiểu', value: '30 độ, hoặc đổi hẳn một cỡ cảnh' },
  ],
  variants: [
    {
      name: 'Cắt trong cảnh',
      text: 'Nối các cú máy của cùng một không gian và thời gian liền mạch: đổi cỡ cảnh, đổi góc, chuyển giữa các nhân vật. Mục tiêu thường là để khán giả không nhận ra mối nối.',
    },
    {
      name: 'Cắt chuyển cảnh',
      text: 'Nối cảnh này với cảnh khác, bỏ qua một quãng thời gian hoặc đổi địa điểm. Trước thập niên 1960 việc này thường do dissolve và fade đảm nhiệm; ngày nay cắt thẳng là mặc định.',
    },
    {
      name: 'Cut-in và cutaway',
      text: 'Cut-in cắt vào một chi tiết nằm trong khung hình trước (bàn tay, lá thư). Cutaway cắt sang thứ nằm ngoài hành động chính (người xem, đồng hồ) rồi quay lại, thường dùng để che một chỗ nối khó.',
    },
    {
      name: 'Cắt về đen',
      text: 'Hình biến mất tức thì thành màn hình đen thay vì mờ dần. Dùng để kết một cảnh hoặc cả bộ phim bằng cú ngắt đột ngột.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Dựng phim: Sergei Eisenstein',
      scene:
        'Trường đoạn bậc thang Odessa: hàng lính Sa hoàng bước xuống nã súng vào đám đông. Eisenstein cắt liên tục giữa những đôi ủng, gương mặt la hét, người mẹ bế con và chiếc xe nôi lao xuống bậc thang.',
      why: 'Toàn bộ sức nặng đến từ cắt thẳng với các cú máy ngắn dần. Thời gian thật của vụ thảm sát bị kéo dài ra bằng cách cắt, và nhịp cắt tự nó thành cảm giác hoảng loạn.',
    },
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujiro Ozu',
      craft: 'Dựng phim: Yoshiyasu Hamamura',
      scene:
        'Suốt phim, Ozu chuyển cảnh bằng cách cắt thẳng sang vài khung tĩnh không người: ống khói, dây phơi, mái nhà, hành lang trống, rồi mới cắt vào cảnh kế tiếp.',
      why: 'Ở giai đoạn cuối sự nghiệp, Ozu gần như bỏ hẳn fade và dissolve, tin rằng một cú cắt sạch là đủ. Những khung trống thay cho dấu chấm câu, giữ nhịp điềm tĩnh mà không cần hiệu ứng quang học.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Dựng phim: George Tomasini',
      scene:
        'Marion Crane bị sát hại trong phòng tắm. Đoạn tấn công chưa đầy một phút được ghép từ hàng chục cú máy rất ngắn: con dao, miệng la hét, vòi sen, bàn tay bấu rèm. Con số hay được dẫn cho cả cảnh là 78 thiết lập máy và 52 cú cắt.',
      why: 'Gần như không khung nào cho thấy dao chạm da. Bạo lực nằm ở chính các cú cắt: mỗi mối nối là một nhát chém, và trí tưởng tượng khán giả tự điền phần không được thấy.',
    },
    {
      film: 'Bonnie and Clyde',
      year: 1967,
      director: 'Arthur Penn',
      craft: 'Dựng phim: Dede Allen',
      scene:
        'Cảnh phục kích cuối phim: Bonnie và Clyde nhìn nhau một thoáng trước khi loạt đạn nổ. Dede Allen cắt dồn giữa hai gương mặt, bụi cây, đàn chim bay lên và hai cơ thể giật trong làn đạn, quay bằng nhiều máy ở các tốc độ khác nhau.',
      why: 'Chuỗi cắt cực nhanh trước tiếng súng nén cả mối tình vào hai ánh nhìn; sau đó nhịp cắt trộn tốc độ thường với quay chậm khiến cái chết vừa tàn bạo vừa như một điệu múa. Cách dựng này mở đường cho nhịp phim Mỹ thập niên 1970.',
    },
    {
      film: 'Whiplash',
      year: 2014,
      director: 'Damien Chazelle',
      craft: 'Dựng phim: Tom Cross',
      scene:
        'Màn trình diễn "Caravan" khép phim. Hình ảnh cắt qua lại giữa dùi trống, chũm chọe, mồ hôi, bàn tay Fletcher và ánh mắt hai thầy trò, điểm cắt bám sát từng phách.',
      why: 'Điểm cắt rơi đúng nhịp trống nên khán giả cảm nhận nhạc bằng mắt. Cuộc đấu ý chí giữa hai người được kể bằng thứ tự và độ dài các cú máy, gần như không lời thoại.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Dựng phim: Margaret Sixel',
      scene:
        'Các trường đoạn rượt đuổi trên sa mạc được dựng từ khoảng 2.700 cú máy cho hai giờ phim. Chủ thể chính của mỗi khung luôn được đặt ở giữa hình.',
      why: 'Vì điểm chú ý của hai khung liền nhau trùng vị trí, mắt khán giả không phải dò tìm sau mỗi cú cắt. Nhờ đó phim cắt rất nhanh mà hành động vẫn dễ đọc, một bài học về quan hệ giữa bố cục và điểm cắt.',
    },
  ],
  history:
    'Những phim đầu tiên của anh em Lumière năm 1895 chỉ là một cú máy duy nhất, dài bằng cuộn phim trong máy. Cú cắt xuất hiện khi các nhà làm phim cần kể câu chuyện dài hơn một cuộn: quanh năm 1900, nhóm Brighton ở Anh (George Albert Smith, James Williamson) đã nối nhiều cú máy và chèn cận cảnh vào giữa một hành động; Edwin S. Porter đưa cách kể nhiều cảnh tới khán giả đại chúng với The Great Train Robbery (1903).\n\nTừ 1908 đến giữa thập niên 1910, D. W. Griffith cùng nhiều đồng nghiệp ở Mỹ hệ thống hoá cách cắt trong một cảnh: đổi cỡ cảnh, cắt theo hướng nhìn, cắt xen hai tuyến hành động. Bộ quy ước đó trở thành nền của [[continuity-editing|dựng liên tục]]. Cùng lúc, các nhà làm phim [[soviet-montage|Xô viết]] thập niên 1920 chứng minh điều ngược lại: cú cắt không cần giấu đi, nó có thể là va chạm sinh ra ý tưởng.\n\nVề kỹ thuật, cắt từng là việc thủ công với kéo, keo dán phim và bàn soi. Máy Moviola (1924) cho người dựng xem phim chạy ngay tại bàn; bàn dựng phẳng và băng dán thay keo giúp thử điểm cắt nhanh hơn. Từ cuối thập niên 1980, hệ thống dựng phi tuyến như Avid cho phép thử và hoàn tác vô hạn; The English Patient (1996) do [[walter-murch|Walter Murch]] dựng là phim dựng kỹ thuật số đầu tiên thắng Oscar dựng phim. Dễ cắt hơn cũng kéo theo nhịp cắt nhanh hơn: theo thống kê của David Bordwell, độ dài cú máy trung bình của phim Mỹ giảm từ khoảng 8–11 giây thời cổ điển xuống 3–6 giây sau năm 2000.',
  milestones: [
    { year: '1895', text: 'Phim của anh em Lumière gồm một cú máy duy nhất, chưa có khái niệm cắt.' },
    { year: 'khoảng 1900', text: 'Nhóm Brighton ở Anh nối nhiều cú máy và cắt vào cận cảnh giữa một hành động, như trong Grandma\'s Reading Glass của George Albert Smith.' },
    { year: '1903', text: 'The Great Train Robbery của Edwin S. Porter kể một câu chuyện qua nhiều cảnh ở nhiều địa điểm nối bằng cắt.' },
    { year: '1908–1915', text: 'D. W. Griffith và các nhà làm phim Mỹ hệ thống hoá cách cắt trong cảnh, đặt nền cho lối dựng liên tục.' },
    { year: '1924', text: 'Máy Moviola ra đời, người dựng lần đầu xem được phim chuyển động ngay tại bàn cắt.' },
    { year: '1925', text: 'Battleship Potemkin cho thấy cú cắt có thể là va chạm tạo nghĩa chứ không chỉ là mối nối cần giấu.' },
    { year: '1996', text: 'The English Patient, dựng trên Avid, về sau thắng Oscar dựng phim và mở kỷ nguyên dựng phi tuyến cho phim truyện lớn.' },
  ],
  artistry:
    'Cú cắt là phát minh riêng của điện ảnh: sân khấu, hội hoạ, nhiếp ảnh không có gì tương đương với việc thay toàn bộ trường nhìn trong một phần hai mươi tư giây. Điều kỳ lạ là khán giả chấp nhận nó ngay. Walter Murch cho rằng ta quen với cú cắt vì nó giống cách ta chớp mắt và giống cách giấc mơ nối các hình ảnh. Trong In the Blink of an Eye, ông xếp sáu tiêu chí của một cú cắt tốt theo thứ tự ưu tiên, đặt cảm xúc lên đầu, rồi tới câu chuyện, nhịp điệu, hướng mắt, và sau cùng mới là sự liền mạch không gian.\n\nGiới phê bình chia thành hai truyền thống. André Bazin nghi ngờ cú cắt, cho rằng nó áp đặt cách nhìn lên khán giả, và đề cao [[long-take|cú máy dài]]; Eisenstein thì coi cắt là bản chất của điện ảnh. Phim hay thường nằm giữa hai cực đó. Cắt thẳng trở nên tầm thường khi người dựng cắt theo thói quen, cứ vài giây một lần, và trở nên xuất sắc ở những người coi mỗi cú cắt là một lựa chọn có lý do, như Dede Allen, Thelma Schoonmaker hay Margaret Sixel.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['realism', 'energy', 'objectivity', 'tension'],
  related: [
    { id: 'jump-cut', note: 'Cắt thẳng giữa hai khung quá giống nhau: chỗ nối lộ ra thành cú giật, khi thì là lỗi, khi thì là chủ ý.' },
    { id: 'match-cut', note: 'Cắt thẳng có thêm điều kiện: hai khung trùng nhau về hình dạng, chuyển động hoặc âm thanh.' },
    { id: 'cutting-on-action', note: 'Cách đặt điểm cắt thẳng vào giữa một chuyển động để mắt không nhận ra mối nối.' },
    { id: 'smash-cut', note: 'Cắt thẳng được đặt ở chỗ bất ngờ nhất, giữa hai cảnh tương phản tối đa.' },
    { id: 'dissolve', note: 'Đối lập: hai hình chồng lên nhau trong một vài giây và thường báo hiệu thời gian trôi; cắt thẳng thì tức thì và trung tính.' },
    { id: 'j-cut-l-cut', note: 'Cùng một cú cắt hình nhưng tiếng được cắt lệch đi để mối nối mềm hơn.' },
    { id: 'continuity-editing', note: 'Hệ thống quy ước quyết định cắt thẳng ở đâu và thế nào để không gian, thời gian liền mạch.' },
  ],
  references: [
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book', note: 'Lý thuyết chớp mắt và sáu tiêu chí của một cú cắt tốt.' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Cutting Edge: The Magic of Movie Editing', year: 2004, kind: 'film', note: 'Phim tài liệu về lịch sử nghề dựng phim.' },
    { title: 'Cut (transition)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cut_(transition)' },
  ],
} satisfies Technique;
