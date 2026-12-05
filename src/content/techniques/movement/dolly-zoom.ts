import type { Technique } from '../../types';

export default {
  id: 'dolly-zoom',
  category: 'movement',
  name: 'Dolly Zoom',
  nameVi: 'Cú máy Vertigo',
  aliases: ['Vertigo effect', 'Hitchcock zoom', 'Zolly', 'Trombone shot', 'Contra-zoom', 'Jaws shot'],
  tagline: 'Nhân vật đứng yên trong khung, còn thế giới sau lưng họ giãn ra hoặc ập tới.',
  definition:
    'Dolly zoom là cú máy kết hợp hai chuyển động ngược chiều: máy quay đẩy lại gần chủ thể trong khi ống kính zoom lùi ra, hoặc máy lùi ra xa trong khi ống kính zoom vào. Hai thay đổi triệt tiêu nhau ở chủ thể nên nhân vật giữ nguyên kích thước trong khung, nhưng phối cảnh hậu cảnh biến dạng liên tục: nền phình rộng và lùi xa, hoặc dồn nén và áp sát.\n\nMắt người không thể tự tạo ra thay đổi phối cảnh kiểu này, vì ngoài đời ta chỉ có thể đến gần hoặc lùi xa chứ không đổi được tiêu cự. Chính sự "sai vật lý" đó khiến khán giả cảm thấy chóng mặt, hụt chân, như thể mặt đất vừa dịch chuyển.',
  purpose: [
    'Ngoại hiện một cú sốc nội tâm: khoảnh khắc nhân vật nhận ra điều khủng khiếp được chuyển thành biến dạng không gian, khán giả cảm nhận bằng cơ thể chứ không chỉ hiểu bằng lý trí.',
    'Mô phỏng chứng chóng mặt và sợ độ cao: phối cảnh kéo dãn theo chiều sâu tái hiện cảm giác mặt đất tụt xa dưới chân.',
    'Diễn tả hoang tưởng ngấm dần: khi làm thật chậm, hậu cảnh lặng lẽ áp sát nhân vật, khán giả thấy bất an mà không gọi được tên nguyên nhân.',
    'Tách nhân vật khỏi thế giới: nhân vật bất động trong khi môi trường trôi đi, gợi cảm giác lạc lõng, không còn thuộc về nơi mình đang đứng.',
  ],
  whenToUse: [
    'Điểm ngoặt nhận thức: nhân vật vừa thấy, vừa hiểu ra điều làm đảo lộn tình thế của họ.',
    'Cảnh chủ quan về chóng mặt, say thuốc, hoảng loạn, hoặc ngay trước khi ngất.',
    'Cảnh đối thoại cần dựng sự ngờ vực mà không muốn cắt dựng hay nhạc nền nói thay.',
    'Dùng một lần cho khoảnh khắc quan trọng nhất của phim; lặp lại sẽ thành mánh.',
  ],
  howTo: [
    'Chọn hướng: đẩy máy vào + zoom ra (wide dần) làm nền phình rộng, lùi xa, hợp với cú sốc và chóng mặt; lùi máy ra + zoom vào (tele dần) làm nền dồn lại, áp sát, hợp với hoang tưởng và ngột ngạt.',
    'Dùng ống zoom có dải tiêu cự đủ rộng, tối thiểu 3× (ví dụ 24–70mm hoặc ống cine 25–250mm). Tiêu cự phải tỉ lệ thuận với khoảng cách: đi từ 4,5 m về 1,5 m thì zoom từ 75mm về 25mm.',
    'Đặt máy trên dolly chạy ray thẳng hướng vào chủ thể, ray dài 3–6 m. Đánh dấu điểm đầu, điểm cuối trên ray và trên vòng zoom.',
    'Chọn hậu cảnh có chiều sâu và nhiều đường thẳng (hành lang, bãi biển, hàng cây, cầu thang). Tường phẳng sát lưng nhân vật sẽ không cho thấy hiệu ứng.',
    'Phân vai: dolly grip đẩy máy, người thứ hai điều khiển zoom (tốt nhất bằng mô-tơ zoom), focus puller kéo nét liên tục vì khoảng cách thay đổi. Tập khớp tốc độ nhiều lần trước khi bấm máy.',
    'Giữ nhân vật gần như bất động và đặt ở giữa hoặc gần giữa khung để kích thước của họ dễ giữ ổn định; canh mép khung ở vai hoặc đầu làm mốc.',
    'Không có dolly: quay drone hoặc gimbal lùi/tiến ở độ phân giải cao rồi crop-zoom ngược chiều ở hậu kỳ. Chất lượng kém hơn nhưng đủ cho dự án nhỏ.',
  ],
  pitfalls: [
    'Zoom và dolly lệch tốc độ làm nhân vật phồng lên hoặc co lại giữa chừng, hiệu ứng lộ thành lỗi kỹ thuật thay vì cảm giác.',
    'Dùng không có lý do kịch tính: cú máy tự gây chú ý rất mạnh, đặt vào khoảnh khắc bình thường sẽ thành phô trương.',
    'Hậu cảnh quá gần hoặc quá trơn khiến phối cảnh không đổi rõ, tốn công dựng ray mà không thấy gì.',
    'Mất nét giữa cú máy vì khẩu mở lớn ở tiêu cự dài; khép khẩu về T4–T5.6 nếu ánh sáng cho phép.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Dolly + ray, ống zoom, follow focus (nên có mô-tơ zoom)' },
    { label: 'Dải zoom', value: 'Tối thiểu 3×, ví dụ 25 → 75mm' },
    { label: 'Thời lượng', value: '1–3 giây cho cú sốc; 20–40 giây cho kiểu ngấm chậm' },
    { label: 'Ê-kíp máy', value: '3–4 người phối hợp đồng thời' },
  ],
  variants: [
    {
      name: 'Đẩy vào, zoom ra',
      text: 'Kiểu của Vertigo và Jaws. Góc nhìn rộng dần nên hậu cảnh phình ra và lùi xa, gương mặt hơi biến dạng. Thường làm nhanh để tạo cú sốc.',
    },
    {
      name: 'Lùi ra, zoom vào',
      text: 'Kiểu của Goodfellas. Tiêu cự dài dần nén không gian, hậu cảnh lớn lên và áp sát lưng nhân vật. Thường làm rất chậm để tạo hoang tưởng.',
    },
    {
      name: 'Dolly zoom hậu kỳ',
      text: 'Quay một cú đẩy hoặc lùi ở độ phân giải dư rồi phóng to/thu nhỏ khung ở khâu dựng. Nhiều drone và điện thoại hiện có sẵn chế độ tự động này.',
    },
  ],
  examples: [
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks; hiệu ứng do Irmin Roberts thực hiện',
      scene:
        'Scottie nhìn xuống lòng cầu thang tháp chuông khi đuổi theo Madeleine. Lòng cầu thang đột ngột kéo dài hun hút dưới chân anh.',
      why: 'Lần đầu khán giả được nhìn bằng chính chứng sợ độ cao của nhân vật. Cả bộ phim xoay quanh nỗi bất lực đó nên cú máy vừa là hiệu ứng vừa là chủ đề.',
    },
    {
      film: 'Jaws',
      year: 1975,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Bill Butler',
      scene:
        'Cảnh sát trưởng Brody ngồi trên bãi biển, chứng kiến cá mập tấn công một cậu bé. Máy lao tới anh trong lúc bãi biển sau lưng giãn ra.',
      why: 'Nỗi sợ Brody cố nén suốt cảnh phim nổ ra trong chưa đầy hai giây. Cú máy nổi tiếng đến mức nhiều người gọi kỹ thuật này là "Jaws shot".',
    },
    {
      film: 'Goodfellas',
      year: 1990,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Michael Ballhaus',
      scene:
        'Henry và Jimmy ngồi đối diện nhau trong quán ăn. Suốt cuộc trò chuyện, khung cửa sổ và con phố phía sau từ từ dồn sát vào hai người.',
      why: 'Hiệu ứng chậm đến mức gần như không nhận ra, nhưng khán giả vẫn thấy ngột ngạt đúng lúc Henry hiểu rằng bạn mình định giết mình.',
    },
    {
      film: 'La Haine',
      year: 1995,
      director: 'Mathieu Kassovitz',
      craft: 'Quay phim: Pierre Aïm',
      scene:
        'Nhóm bạn ngoại ô vừa đến trung tâm Paris, đứng tựa lan can nhìn xuống phố. Thành phố phía sau họ nhòe đi và tách rời khỏi tiền cảnh.',
      why: 'Phối cảnh bị bẻ cong cho thấy các nhân vật không thuộc về Paris hoa lệ: họ đứng đó nhưng thành phố không chứa họ.',
    },
    {
      film: 'The Lord of the Rings: The Fellowship of the Ring',
      year: 2001,
      director: 'Peter Jackson',
      craft: 'Quay phim: Andrew Lesnie',
      scene:
        'Frodo đứng trên con đường rừng ở Shire và linh cảm Nazgûl đang tới. Con đường trước mặt như bị hút dài về phía xa.',
      why: 'Mối nguy chưa xuất hiện nhưng không gian đã phản ứng trước, biến linh cảm của nhân vật thành thứ khán giả nhìn thấy được.',
    },
  ],
  history:
    'Alfred Hitchcock kể với François Truffaut rằng ông muốn có hiệu ứng này từ khi làm Rebecca (1940): ông nhớ cảm giác mọi thứ lùi xa khỏi mình trong một lần say tại vũ hội ở Albert Hall, và muốn tái hiện nó cho cảnh nhân vật ngất. Kỹ thuật thời đó chưa làm được, ý tưởng nằm lại gần hai mươi năm.\n\nĐến Vertigo (1958), Irmin Roberts, quay phim đội hai của Paramount, tìm ra lời giải: đẩy máy tới trong khi zoom lùi. Theo lời Hitchcock, quay trực tiếp trong cầu thang thật quá tốn kém, nên đoàn dựng mô hình thu nhỏ lòng cầu thang, đặt nằm ngang và quay trên mặt phẳng, chi phí khoảng 19.000 đô la. Roberts không được ghi tên trong phim.\n\nSau Vertigo, kỹ thuật này xuất hiện rải rác cho đến khi thế hệ [[new-hollywood]], vốn lớn lên cùng phim Hitchcock, biến nó thành ngôn ngữ phổ thông: Spielberg dùng trong Jaws (1975), Scorsese kéo chậm nó trong Goodfellas (1990). Từ thập niên 1990, dolly zoom lan sang phim ca nhạc, quảng cáo, hoạt hình (The Lion King, 1994) và ngày nay được tự động hoá trên drone và điện thoại.',
  milestones: [
    { year: '1940', text: 'Hitchcock muốn dùng hiệu ứng cho cảnh ngất trong Rebecca nhưng chưa có cách thực hiện.' },
    { year: '1958', text: 'Irmin Roberts thực hiện cú dolly zoom đầu tiên cho Vertigo, quay trên mô hình cầu thang đặt nằm ngang.' },
    { year: '1975', text: 'Jaws đưa kỹ thuật tới khán giả đại chúng; cái tên "Jaws shot" ra đời.' },
    { year: '1990', text: 'Goodfellas chứng minh dolly zoom có thể làm thật chậm, kéo dài suốt một cảnh thoại.' },
    { year: '1994', text: 'The Lion King tái tạo hiệu ứng bằng hoạt hình cho cảnh Simba nhìn thấy đàn linh dương đầu bò.' },
    { year: '2010s', text: 'Drone và điện thoại tích hợp chế độ dolly zoom tự động, hiệu ứng trở nên phổ biến trên mạng xã hội.' },
  ],
  artistry:
    'Dolly zoom là một trong số ít kỹ thuật thuần điện ảnh: nó không có tương đương trong hội hoạ, sân khấu hay nhiếp ảnh tĩnh, vì nó chỉ tồn tại khi phối cảnh thay đổi theo thời gian. Giá trị của nó nằm ở chỗ biến trạng thái tâm lý thành biến dạng hình học, đúng với tham vọng của Hitchcock về một nền điện ảnh kể chuyện bằng hình ảnh thuần tuý.\n\nNhưng cũng vì quá dễ nhận ra, nó nhanh chóng thành sáo. Giới phê bình thường chê các phim dùng dolly zoom như một chữ ký sành điệu mà thiếu lý do kịch tính. Những lần dùng được nhớ lâu đều có chung một điểm: cú máy trùng khít với khoảnh khắc nhận thức của nhân vật, và cả phim chỉ dùng một hoặc hai lần. Bản chậm của Scorsese được đánh giá cao chính vì nó giấu kỹ thuật đi, để lại cảm giác mà không để lại dấu vết.',
  ratings: { difficulty: 4, impact: 5, ubiquity: 2, cost: 3 },
  moods: ['unease', 'dread', 'revelation', 'subjectivity', 'tension'],
  related: [
    { id: 'dolly-in', note: 'Một nửa của dolly zoom: chỉ đẩy máy, phối cảnh thay đổi tự nhiên và chủ thể lớn dần.' },
    { id: 'zoom', note: 'Nửa còn lại: chỉ đổi tiêu cự, phối cảnh giữ nguyên, khung hình chỉ được phóng to hay thu nhỏ.' },
    { id: 'crash-zoom', note: 'Cùng mục đích gây sốc nhưng thô và trực diện hơn, không bẻ cong phối cảnh.' },
    { id: 'wide-angle-lens', note: 'Đầu rộng của cú máy: không gian bị kéo dãn, nền lùi xa.' },
    { id: 'telephoto-lens', note: 'Đầu tele của cú máy: không gian bị nén, nền áp sát.' },
    { id: 'point-of-view', note: 'Dolly zoom thường đóng vai trò cú máy chủ quan, cho thấy thế giới qua trạng thái của nhân vật.' },
  ],
  references: [
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock tự kể nguồn gốc ý tưởng và cách quay cảnh cầu thang.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Dolly zoom', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Dolly_zoom' },
  ],
} satisfies Technique;
