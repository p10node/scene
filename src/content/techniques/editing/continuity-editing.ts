import type { Technique } from '../../types';

export default {
  id: 'continuity-editing',
  category: 'editing',
  name: 'Continuity Editing',
  nameVi: 'Dựng liên tục',
  aliases: ['Invisible editing', 'Classical continuity', 'Dựng vô hình', 'Découpage classique'],
  tagline: 'Một hệ thống quy ước giúp hàng trăm mảnh phim quay rời rạc trông như một dòng hành động liền mạch, rõ ràng, dễ theo dõi.',
  definition:
    'Continuity editing (dựng liên tục) là hệ thống quy tắc dựng phim nhằm giữ cho không gian, thời gian và quan hệ nhân quả luôn rõ ràng với khán giả, dù cảnh phim được ghép từ nhiều cú máy quay vào nhiều thời điểm khác nhau. Các công cụ chính gồm: cảnh toàn thiết lập không gian, [[180-degree-rule|quy tắc 180 độ]] giữ hướng nhìn và hướng chuyển động nhất quán, [[eyeline-match|khớp hướng nhìn]], góc nghịch đảo cho đối thoại, cắt theo hành động và chênh góc tối thiểu 30 độ giữa hai cú máy liền nhau.\n\nMục tiêu của hệ thống là để cú cắt không bị chú ý: khán giả theo câu chuyện chứ không theo kỹ thuật, nên nó còn được gọi là "dựng vô hình". Khác với [[invisible-cut|cắt giấu]], vốn che hẳn một mối nối để tạo ảo giác không có cú cắt, dựng liên tục để cú cắt hiện diện nhưng trơn tru. Ngược với nó là truyền thống montage Xô viết và jump cut của Làn sóng mới, nơi cú cắt được phô ra để tạo va chạm.',
  purpose: [
    'Giữ khán giả định hướng: biết ai đứng đâu, nhìn về đâu, đi hướng nào, để toàn bộ sự chú ý dành cho câu chuyện và diễn xuất.',
    'Tạo ảo giác thời gian liền mạch: một hành động bị cắt thành nhiều cú máy vẫn được cảm nhận như diễn ra một lần, không hụt, không lặp.',
    'Làm cú cắt vô hình: cắt theo hướng nhìn, theo hành động, theo nhu cầu muốn thấy của khán giả nên họ không ý thức được bàn tay người dựng.',
    'Cho người làm phim tự do quay rời: vì có hệ quy tắc chung, đạo diễn có thể quay từng góc vào những ngày khác nhau và chắc rằng chúng ráp được với nhau.',
    'Tạo nền để phá: khi khán giả đã quen với quy ước, một lần vượt trục hay một jump cut có chủ ý mang được nghĩa mạnh.',
  ],
  whenToUse: [
    'Mặc định cho phần lớn phim truyện, phim truyền hình và quảng cáo có tuyến hành động rõ ràng.',
    'Cảnh đối thoại nhiều nhân vật cần giữ rõ ai nói với ai.',
    'Cảnh hành động, rượt đuổi, đánh nhau: không gian càng hỗn loạn càng cần quy tắc hướng màn ảnh.',
    'Khi quay nhanh với ê-kíp nhỏ: hệ quy tắc giúp coverage ráp được mà không phải thử nhiều.',
    'Không bắt buộc khi phim muốn khán giả mất phương hướng hoặc ý thức về hình thức: đó là lúc phá quy tắc có chủ đích.',
  ],
  howTo: [
    'Ở tiền kỳ, vẽ sơ đồ sàn cho mỗi cảnh: vị trí nhân vật, đường trục hành động, mọi vị trí máy nằm về một phía trục. Đánh dấu hướng vào và ra khung của từng nhân vật.',
    'Quay coverage theo trình tự: master shot bao trọn hành động, rồi cỡ trung và cận cho từng nhân vật từ cùng phía trục, giữ chiều cao máy và tiêu cự tương đồng cho các góc nghịch đảo (ví dụ cùng 50mm, cùng tầm mắt).',
    'Giữ liên tục trên trường quay: người giám sát kịch bản ghi vị trí đạo cụ, tay nào cầm ly, đứng lên ở câu thoại nào, để các take lặp lại khớp với nhau.',
    'Ở bàn dựng, mở cảnh bằng cảnh toàn hoặc một chi tiết dẫn dắt rõ không gian, rồi tiến dần vào cận khi cảm xúc tăng; trả lại cảnh rộng khi có nhân vật di chuyển, ra hoặc vào.',
    'Cắt theo động cơ: cắt khi nhân vật nhìn ra ngoài khung sang thứ họ thấy; cắt giữa một hành động (đứng lên, mở cửa) và tinh chỉnh 1–3 frame ở điểm nối để chuyển động cảm thấy liền.',
    'Khi cần vượt trục, cho khán giả thấy quá trình: máy di chuyển qua trục trong một cú máy, chèn một cảnh trung tính nhìn dọc trục, hoặc cắt về cảnh toàn để tái lập không gian.',
    'Kiểm tra bản dựng với người chưa đọc kịch bản: hỏi họ ai đứng đâu, ai chạy về hướng nào. Chỗ nào họ bối rối là chỗ hệ thống bị gãy.',
  ],
  pitfalls: [
    'Vượt trục vô ý làm nhân vật đột ngột đổi phía, hai người nói chuyện như cùng nhìn về một hướng; vẽ sơ đồ trục trước khi quay.',
    'Lỗi liên tục về đạo cụ, trang phục, mực nước trong ly giữa các take; dựa vào ghi chép của người giám sát kịch bản và ảnh chụp trên trường quay.',
    'Cắt giữa hai cú máy cùng cỡ, chênh góc dưới 30 độ, tạo cú giật như lỗi; đổi cỡ cảnh hoặc đổi góc rõ rệt.',
    'Quá trung thành với quy tắc khiến phim đúng mà vô hồn, cảnh nào cũng dựng theo một khuôn; ưu tiên cảm xúc và câu chuyện, sự liền mạch không gian đứng sau.',
    'Cắt quá nhanh trong cảnh hành động tới mức mất định hướng dù từng mối nối đều đúng; giữ lại những cú máy rộng làm mốc định vị.',
  ],
  specs: [
    { label: 'Chênh góc tối thiểu', value: '30 độ, hoặc đổi hẳn một cỡ cảnh' },
    { label: 'Trục hành động', value: 'Mọi vị trí máy nằm về một phía của trục 180 độ' },
    { label: 'Cắt theo hành động', value: 'Tinh chỉnh 1–3 frame ở điểm nối để chuyển động liền' },
    { label: 'Độ dài cú máy trung bình', value: 'Hollywood 1930–1960 khoảng 8–11 giây; sau 2000 khoảng 3–6 giây' },
    { label: 'Coverage tối thiểu', value: 'Master, cỡ trung và cận cho mỗi nhân vật, vài insert' },
  ],
  variants: [
    {
      name: 'Liên tục cổ điển',
      text: 'Phong cách Hollywood khoảng 1917–1960: mở bằng cảnh toàn, tiến dần vào cận, góc nghịch đảo cho đối thoại, cú máy trung bình dài, máy ít chuyển động.',
    },
    {
      name: 'Liên tục tăng cường',
      text: 'Thuật ngữ intensified continuity của David Bordwell cho phim Mỹ đương đại: cắt nhanh hơn, nhiều cận cảnh hơn, ống kính dài, máy chuyển động liên tục, nhưng vẫn giữ các quy tắc không gian cũ.',
    },
    {
      name: 'Phá liên tục có chủ đích',
      text: 'Vượt trục, jump cut, không gian không khớp được dùng có hệ thống để tạo nghĩa, như không gian 360 độ của Ozu hay jump cut của Godard. Chỉ có tác dụng vì khán giả đã quen với quy ước gốc.',
    },
  ],
  examples: [
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Dựng phim: Owen Marks',
      scene:
        'Ilsa bước vào quán của Rick và nhận ra Sam bên cây đàn. Cảnh đi từ toàn cảnh quán đông người tới cỡ trung Ilsa và Sam, rồi tới những cú góc nghịch đảo ngày càng chặt khi cô nhờ anh chơi bài hát cũ, cho tới khi Rick bước tới và nhìn thấy cô.',
      why: 'Không một cú cắt nào gây chú ý, nhưng mỗi cú đều đưa khán giả gần hơn vào cảm xúc. Đây là mẫu mực của dựng liên tục cổ điển: không gian rõ ràng, hướng nhìn khớp, nhịp cắt bám theo cảm xúc nhân vật.',
    },
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Dựng phim: Akira Kurosawa',
      scene:
        'Trước trận chiến, Kambei dùng bản đồ ngôi làng để tính các hướng bọn cướp có thể tấn công. Trong trận chiến dưới mưa ở cuối phim, dù hàng chục người và ngựa lao vào nhau hỗn loạn, khán giả vẫn biết rõ trận đánh đang diễn ra ở đâu.',
      why: 'Kurosawa dựng không gian cho khán giả trước, rồi giữ nhất quán hướng chuyển động trên màn ảnh. Nhờ đó cảnh hỗn loạn nhất phim vẫn đọc được, và trận chiến này thường được đem ra đối chiếu với các phim hành động hiện đại cắt nhanh mà rối.',
    },
    {
      film: 'North by Northwest',
      year: 1959,
      director: 'Alfred Hitchcock',
      craft: 'Dựng phim: George Tomasini',
      scene:
        'Roger Thornhill đứng chờ bên con đường vắng giữa cánh đồng. Hitchcock luân phiên giữa Thornhill nhìn và những gì anh thấy: xe cộ qua lại, người đàn ông bên kia đường, chiếc máy bay phun thuốc, cho tới khi máy bay lao xuống tấn công.',
      why: 'Chuỗi khớp hướng nhìn và cú máy chủ quan lặp đi lặp lại dựng nên một không gian mênh mông mà khán giả hiểu rõ từng hướng. Khi nguy hiểm tới, khán giả đã đứng đúng chỗ của Thornhill, không có nơi nào để trốn.',
    },
    {
      film: 'Raiders of the Lost Ark',
      year: 1981,
      director: 'Steven Spielberg',
      craft: 'Dựng phim: Michael Kahn',
      scene:
        'Đoạn mở đầu trong ngôi đền ở Nam Mỹ: Indy lấy bức tượng vàng rồi chạy ngược ra cửa, trong khi hành lang sụp đổ và tảng đá khổng lồ lăn theo sau.',
      why: 'Hướng chạy của Indy và tảng đá được giữ rõ qua các cú máy nên khán giả luôn biết lối thoát ở đâu và mối nguy ở đâu. Sự rõ ràng không gian ấy cho phép cắt nhanh mà vẫn hồi hộp thay vì rối.',
    },
    {
      film: 'The Social Network',
      year: 2010,
      director: 'David Fincher',
      craft: 'Dựng phim: Kirk Baxter, Angus Wall',
      scene:
        'Cảnh mở đầu: Mark và Erica nói chuyện trong một quán bar ồn ào cho tới khi cô chia tay anh. Cả cảnh gần như chỉ gồm góc nghịch đảo giữa hai người, thoại dồn dập, điểm cắt rơi đúng nhịp đối đáp.',
      why: 'Quy ước góc nghịch đảo kinh điển được đẩy lên tốc độ hiện đại: cú máy ngắn, thoại nối thoại, nhưng hướng nhìn và vị trí hai người không bao giờ rối. Khán giả theo kịp mọi lời đối đáp và cảm nhận khoảng cách giữa hai người lớn dần.',
    },
  ],
  history:
    'Hệ thống dựng liên tục hình thành dần trong khoảng 1907–1917, khi phim Mỹ chuyển từ những cảnh một cú máy sang những câu chuyện dài nhiều cảnh. D. W. Griffith ở hãng Biograph cùng nhiều đạo diễn khác thử nghiệm cắt theo hướng nhìn, cắt xen hai tuyến hành động, cắt vào cận cảnh giữa một cảnh. Tới cuối thập niên 1910, các quy ước ấy đã thành chuẩn mực, đủ để các hãng phim vận hành theo dây chuyền: kịch bản phân cảnh, quay coverage, người dựng ráp theo quy tắc chung.\n\nDavid Bordwell, Janet Staiger và Kristin Thompson trong The Classical Hollywood Cinema (1985) mô tả đây là hệ thống phong cách trung tâm của [[classical-hollywood|Hollywood cổ điển]], kéo dài từ khoảng 1917 tới 1960. Phim có tiếng thêm yêu cầu đồng bộ thoại, khiến góc nghịch đảo trở thành cách dựng đối thoại phổ biến nhất.\n\nNgay từ thập niên 1920, các nhà làm phim [[soviet-montage|Xô viết]] đề xuất con đường ngược lại: cú cắt như va chạm. Yasujiro Ozu xây một hệ không gian riêng, thường xuyên vượt trục mà vẫn mạch lạc. [[french-new-wave|Làn sóng mới Pháp]] phá quy ước công khai với jump cut trong Breathless (1960). Dù vậy, dựng liên tục chưa bao giờ mất vị trí trung tâm trong điện ảnh đại chúng.\n\nBordwell nhận thấy từ thập niên 1960 xuất hiện một biến thể mà ông gọi là "intensified continuity": cắt nhanh hơn, nhiều cận cảnh hơn, ống kính dài và máy chuyển động nhiều hơn, nhưng các quy tắc không gian vẫn giữ nguyên. Một số phim hành động những năm 2000 bị chỉ trích vì cắt nhanh tới mức mất định hướng, cho thấy giới hạn của hệ thống khi bị đẩy quá xa.',
  milestones: [
    { year: '1907–1913', text: 'Griffith và các đạo diễn Mỹ thử nghiệm cắt theo hướng nhìn, cắt xen và cắt vào cận cảnh trong một cảnh.' },
    { year: 'khoảng 1917', text: 'Các quy ước liên tục cơ bản ổn định trong phim Mỹ, mốc thường dùng cho khởi đầu Hollywood cổ điển.' },
    { year: 'Cuối 1920s', text: 'Phim có tiếng biến góc nghịch đảo thành cách dựng đối thoại chuẩn.' },
    { year: '1960', text: 'Breathless phá quy ước công khai bằng jump cut, mở ra truyền thống dựng tự ý thức.' },
    { year: '1985', text: 'The Classical Hollywood Cinema của Bordwell, Staiger và Thompson hệ thống hoá lý thuyết về dựng liên tục.' },
    { year: '2002', text: 'Bordwell đặt tên intensified continuity cho phong cách cắt nhanh, nhiều cận cảnh của phim Mỹ đương đại.' },
  ],
  artistry:
    'Dựng liên tục là thành tựu tập thể lớn nhất của điện ảnh: một ngữ pháp mà gần như mọi khán giả trên thế giới đọc được mà không cần học. Sức mạnh của nó là sự khiêm tốn: nó lùi lại để diễn xuất, câu chuyện và cảm xúc chiếm chỗ. Những người dựng giỏi nhất trong hệ thống này không tuân thủ máy móc mà hiểu quy tắc phục vụ điều gì. [[walter-murch|Walter Murch]] xếp sự liền mạch không gian ở cuối danh sách ưu tiên, sau cảm xúc, câu chuyện và nhịp điệu: một cú cắt sai trục nhưng đúng cảm xúc vẫn tốt hơn một cú cắt đúng trục mà vô cảm.\n\nMột số nhà lý luận thập niên 1970 chỉ trích dựng liên tục vì chính sự vô hình ấy: nó giấu bàn tay người làm phim, khiến một cách nhìn được dàn dựng trông như tự nhiên. Godard, Ozu hay các nhà làm phim Xô viết cho thấy có những cách tổ chức không gian và thời gian khác. Nhưng ngay cả những người phá quy tắc cũng cần nó tồn tại: một cú vượt trục chỉ gây sốc vì khán giả đã quen với trục.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['realism', 'objectivity', 'elegance', 'tension'],
  related: [
    { id: '180-degree-rule', note: 'Quy tắc nền tảng của hệ thống: giữ mọi vị trí máy về một phía trục để hướng nhìn và hướng chuyển động nhất quán.' },
    { id: 'eyeline-match', note: 'Công cụ nối không gian: cắt từ người nhìn sang thứ họ thấy, khớp hướng ánh mắt.' },
    { id: 'shot-reverse-shot', note: 'Cách dựng đối thoại chuẩn của dựng liên tục, luân phiên hai góc máy đối xứng qua trục.' },
    { id: 'cutting-on-action', note: 'Kỹ thuật giấu mối nối trong chuyển động, giúp thời gian cảm thấy liền giữa hai cú máy.' },
    { id: '30-degree-rule', note: 'Quy tắc tránh jump cut ngoài ý muốn: hai cú máy liền nhau phải chênh góc hoặc cỡ cảnh đủ lớn.' },
    { id: 'jump-cut', note: 'Đối lập: jump cut cố ý phá sự liền mạch mà dựng liên tục bảo vệ.' },
    { id: 'invisible-cut', note: 'Dễ nhầm vì cùng được gọi là vô hình: cắt giấu xoá hẳn cú cắt, dựng liên tục chỉ làm nó trơn tru.' },
  ],
  references: [
    { title: 'The Classical Hollywood Cinema', author: 'David Bordwell, Janet Staiger, Kristin Thompson', year: 1985, kind: 'book', note: 'Nghiên cứu nền tảng về sự hình thành hệ thống dựng liên tục.' },
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book', note: 'Sáu tiêu chí của một cú cắt tốt, đặt cảm xúc trên sự liền mạch không gian.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Continuity editing', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Continuity_editing' },
  ],
} satisfies Technique;
