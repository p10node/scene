import type { Technique } from '../../types';

export default {
  id: 'steadicam',
  category: 'movement',
  name: 'Steadicam',
  nameVi: 'Steadicam (máy ổn định đeo người)',
  aliases: ['Camera stabilizer', 'Body-mounted stabilizer', 'Steadi', 'Máy đeo người'],
  tagline: 'Máy lướt theo nhân vật qua hành lang, cầu thang, đám đông, êm như trôi mà vẫn mang nhịp thở của người cầm.',
  definition:
    'Steadicam là hệ thống ổn định máy quay đeo trên người, gồm ba phần: áo đeo (vest) truyền trọng lượng xuống hông người quay, cánh tay lò xo (arm) hấp thụ dao động khi bước đi, và trục máy (sled) với máy quay ở trên, màn hình và pin ở dưới, cân bằng quanh một khớp gimbal. Kết quả là máy có thể đi bộ, chạy, lên xuống cầu thang cùng diễn viên mà khung hình vẫn trôi êm, không nảy theo bước chân.\n\nNó nằm giữa hai cực: êm gần như dolly trên ray của [[tracking-shot]] nhưng tự do như [[handheld]]. Khác dolly, Steadicam không cần ray và đi được qua cửa hẹp, địa hình gồ ghề; khác handheld, nó xoá rung nhưng vẫn giữ một độ trôi mềm, hơi bồng bềnh mà khán giả cảm nhận như một sự hiện diện lơ lửng. Steadicam là nhãn hiệu, nhưng trong nghề cái tên được dùng chung cho mọi hệ ổn định đeo người cùng kiểu.',
  purpose: [
    'Đưa khán giả đi cùng nhân vật: máy theo sát lưng hoặc lùi trước mặt nhân vật qua nhiều không gian liên tiếp, khán giả thấy mình đang bước cùng họ.',
    'Giữ thời gian và không gian liền mạch: cú máy dài xuyên qua nhiều phòng cho thấy địa lý thật của bối cảnh mà không cắt vụn.',
    'Tạo một con mắt lơ lửng: độ trôi êm khác thường có thể gợi một hiện diện vô hình, một hồn ma, một kẻ rình rập.',
    'Phô bày quan hệ của nhân vật với không gian: đi theo một người quen đường qua cửa sau, nhà bếp, hành lang cho thấy quyền lực hay sự thuộc về của họ.',
    'Trả tự do cho diễn viên: không bị ràng buộc bởi ray, diễn viên đi đường cong, đổi hướng, và máy đi theo.',
  ],
  whenToUse: [
    'Nhân vật di chuyển qua nhiều không gian nối nhau: từ phố vào nhà, qua bếp, lên cầu thang.',
    'Cú máy dài cần đổi điểm nhìn liên tục ở nơi không đặt được ray.',
    'Cảnh chạy, rượt đuổi trên địa hình dolly không vào được như cầu thang, bãi cát, khán đài.',
    'Phim kinh dị muốn một điểm nhìn trôi lơ lửng, không rõ của ai.',
    'Không nên dùng khi cần chất thô, hỗn loạn của handheld, hoặc khung cố định tuyệt đối cho bố cục chính xác.',
  ],
  howTo: [
    'Lên lộ trình cùng đạo diễn và diễn viên: vẽ đường đi trên sơ đồ bối cảnh, xác định điểm dừng, chỗ đổi hướng, và vị trí giấu đèn, micro, ê-kíp khi máy có thể quay về mọi phía.',
    'Cân bằng sled: lắp máy, ống kính, màn hình, pin rồi chỉnh trọng tâm hơi thấp hơn khớp gimbal, để thời gian rơi (drop time) khoảng 2–3 giây. Đổi ống kính hay phụ kiện là phải cân lại.',
    'Chọn ống góc rộng tới tiêu chuẩn, 18–35mm. Ống rộng che bớt dao động nhỏ và cho phép đi gần diễn viên 1–2 m; trên 50mm sẽ lộ mọi trôi lệch.',
    'Đi đúng kỹ thuật: bước lướt, gối hơi chùng, tay chỉ chạm nhẹ vào trục gần gimbal để điều hướng chứ không nắm chặt. Khi đi lùi cần một grip dẫn đường đặt tay lên lưng người quay.',
    'Lấy nét không dây: focus puller kéo nét từ xa qua wireless follow focus và màn hình, vì khoảng cách thay đổi liên tục.',
    'Chọn chế độ: high mode (máy ở trên) cho tầm mắt; low mode (trục lật ngược, máy treo gần sàn) cho góc thấp lướt sát mặt đất.',
    'Phương án ít tiền: gimbal ba trục cầm tay cho máy nhẹ, bù nảy dọc bằng bước đi gối chùng hoặc thêm tay đỡ lò xo. Gimbal khử rung xoay tốt nhưng xử lý nảy dọc kém hơn Steadicam.',
  ],
  pitfalls: [
    'Trôi chân trời: sled cân sai làm khung nghiêng dần khi tăng tốc hoặc rẽ. Kiểm tra cân bằng động và bật thước thuỷ trên màn hình.',
    'Lơ lửng vô cớ: dùng Steadicam cho mọi cảnh chỉ vì tiện làm phim mất trọng lượng, khung nào cũng trôi nhẹ mà không có lý do.',
    'Người quay kiệt sức: rig nặng 20–35 kg; cú máy dài nhiều lần quay phải tính thời gian nghỉ và có người đỡ sled giữa các lần.',
    'Lộ ê-kíp và đèn: máy đi xuyên nhiều phòng nên phải giấu đèn và chạy kiểm tra toàn bộ không gian trước.',
    'Mất nét khi máy tiến nhanh tới diễn viên; khép khẩu về T2.8–T4 và tập đường đi nhiều lần với focus puller.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Vest, cánh tay lò xo, sled có gimbal, màn hình, pin, wireless follow focus' },
    { label: 'Trọng lượng rig', value: '20–35 kg tuỳ máy quay và phụ kiện' },
    { label: 'Ống kính', value: '18–35mm; hạn chế trên 50mm' },
    { label: 'Cự ly', value: '1–3 m tới diễn viên' },
    { label: 'Ê-kíp', value: 'Người quay Steadicam, grip dẫn đường, focus puller' },
  ],
  variants: [
    {
      name: 'High mode',
      text: 'Máy ở trên trục, cao ngang mắt hoặc ngực. Chế độ cơ bản cho cú máy theo chân và đối thoại vừa đi vừa nói.',
    },
    {
      name: 'Low mode',
      text: 'Trục lật ngược, máy treo gần sàn, ra đời theo yêu cầu của Kubrick cho The Shining. Dùng cho góc thấp lướt sát mặt đất.',
    },
    {
      name: 'Steadicam kết hợp phương tiện',
      text: 'Người quay đứng trên xe điện, xe golf hoặc bệ cẩu rồi bước xuống đi bộ tiếp, cho phép chuyển từ tốc độ cao hay độ cao lớn sang đi bộ trong một cú máy.',
    },
    {
      name: 'Gimbal điện tử',
      text: 'Gimbal ba trục dùng mô-tơ không chổi than, phổ biến từ thập niên 2010. Nhẹ và rẻ hơn nhiều, nhưng thường cần thêm tay đỡ hoặc vest để khử nảy dọc như Steadicam.',
    },
  ],
  examples: [
    {
      film: 'Bound for Glory',
      year: 1976,
      director: 'Hal Ashby',
      craft: 'Quay phim: Haskell Wexler; Steadicam: Garrett Brown',
      scene:
        'Trong trại tạm cư của dân di cư thời Đại suy thoái, máy hạ từ một bệ cẩu cao xuống mặt đất, rồi Garrett Brown bước khỏi bệ và tiếp tục đi xuyên qua đám đông trong trại mà không cắt.',
      why: 'Phim đầu tiên quay bằng Steadicam, dù Marathon Man ra rạp trước. Cú máy nối cẩu với đi bộ, điều trước đó không làm được, và góp phần mang về giải Oscar quay phim cho Haskell Wexler.',
    },
    {
      film: 'Rocky',
      year: 1976,
      director: 'John G. Avildsen',
      craft: 'Quay phim: James Crabe; Steadicam: Garrett Brown',
      scene:
        'Rocky chạy bộ buổi sáng qua phố Philadelphia rồi lao lên các bậc thang của Bảo tàng Nghệ thuật Philadelphia, giơ hai tay trên đỉnh. Máy chạy theo anh lên tận bậc trên cùng.',
      why: 'Trước Steadicam, cú máy này đòi hỏi ray dọc cầu thang hoặc chấp nhận rung của máy cầm tay. Ở đây máy bay lên cùng nhân vật, biến chiến thắng cá nhân thành chuyển động liền mạch mà khán giả cảm nhận bằng cơ thể.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott; Steadicam: Garrett Brown',
      scene:
        'Danny đạp xe ba bánh qua các hành lang dài của khách sạn Overlook. Máy treo thấp sát sàn bám theo sau cậu bé, tiếng bánh xe lăn trên thảm rồi trên sàn gỗ xen kẽ nhau.',
      why: 'Low mode được phát triển theo yêu cầu của Kubrick. Độ trôi thấp, êm và đều đặn đến phi nhân tính khiến khán giả cảm thấy có thứ gì đó vô hình đang đuổi theo Danny.',
    },
    {
      film: 'Goodfellas',
      year: 1990,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Michael Ballhaus; Steadicam: Larry McConkey',
      scene:
        'Henry dẫn Karen vào hộp đêm Copacabana bằng cửa sau: băng qua đường, xuống cầu thang, xuyên hành lang và nhà bếp, tới chiếc bàn được kê ngay trước sân khấu, tất cả trong một cú máy khoảng ba phút.',
      why: 'Đường vòng qua bếp chính là quyền lực của Henry: cửa nào cũng mở, ai cũng chào. Karen bị cuốn hút, và khán giả cũng thế, vì chuyển động liền mạch không cho dừng lại suy xét.',
    },
    {
      film: 'Russian Ark',
      year: 2002,
      director: 'Alexander Sokurov',
      craft: 'Quay phim: Tilman Büttner',
      scene:
        'Một người kể chuyện vô hình và một nhà quý tộc châu Âu lang thang qua các phòng của Bảo tàng Hermitage, xuyên ba thế kỷ lịch sử Nga, trong một cú Steadicam duy nhất hơn 90 phút đi qua cả buổi đại vũ hội cuối phim.',
      why: 'Ghi hình kỹ thuật số trực tiếp cho phép điều phim nhựa không làm được: không một cú cắt. Lịch sử trôi qua như một giấc mơ liền mạch, và máy quay chính là ánh nhìn của người kể chuyện.',
    },
  ],
  history:
    'Trước Steadicam, người làm phim phải chọn giữa sự êm của dolly, vốn cần ray và mặt phẳng, và sự tự do của máy cầm tay, vốn rung theo từng bước chân. Đầu thập niên 1970, [[garrett-brown|Garrett Brown]], một nhà làm phim quảng cáo ở Philadelphia, mày mò chế tạo một hệ thống tách chuyển động của máy khỏi cơ thể người quay, kết hợp áo đeo, cánh tay lò xo có khớp và trục máy cân bằng. Cinema Products Corporation mua bản quyền và giới thiệu Steadicam năm 1975.\n\nNăm 1976, ba phim đầu tiên dùng kỹ thuật mới cùng ra mắt: Bound for Glory là phim đầu tiên quay bằng Steadicam, dù Marathon Man ra rạp sớm hơn khoảng hai tháng; Rocky là phim thứ ba, với cú chạy lên bậc thang bảo tàng Philadelphia nhanh chóng thành biểu tượng. Brown và đội kỹ sư Cinema Products nhận Academy Award of Merit năm 1978. Theo yêu cầu của [[stanley-kubrick|Stanley Kubrick]], chế độ low mode ra đời cho The Shining (1980); Return of the Jedi (1983) dùng Steadicam gắn con quay hồi chuyển để quay nền cho cảnh rượt xe bay trong rừng.\n\nThập niên 1980 và 1990 biến Steadicam thành công cụ tiêu chuẩn của Hollywood và truyền hình, từ cú máy Copacabana trong Goodfellas (1990) đến những cảnh vừa đi vừa nói của phim truyền hình. Máy kỹ thuật số xoá giới hạn cuộn phim: Russian Ark (2002) quay cả bộ phim trong một cú Steadicam. Từ thập niên 2010, gimbal điện tử giá rẻ phổ cập hình ảnh lướt êm, nhưng Steadicam vẫn giữ chỗ trong phim truyện nhờ khả năng mang máy nặng và khử nảy dọc mà gimbal khó sánh.',
  milestones: [
    { year: '1975', text: 'Cinema Products giới thiệu Steadicam do Garrett Brown phát minh.' },
    { year: '1976', text: 'Bound for Glory là phim đầu tiên quay bằng Steadicam, tiếp theo là Marathon Man (ra rạp trước) và Rocky; cảnh chạy lên bậc thang trong Rocky thành biểu tượng.' },
    { year: '1978', text: 'Garrett Brown và đội kỹ sư Cinema Products nhận Academy Award of Merit.' },
    { year: '1980', text: 'The Shining khai sinh chế độ low mode với cảnh Danny đạp xe trong hành lang.' },
    { year: '1990', text: 'Cú máy Copacabana trong Goodfellas thành mẫu mực cho cú máy dài đi theo nhân vật.' },
    { year: '2002', text: 'Russian Ark quay toàn bộ phim trong một cú Steadicam duy nhất.' },
    { year: '2010s', text: 'Gimbal điện tử ba trục phổ biến, đưa hình ảnh lướt êm tới mọi đoàn phim nhỏ.' },
  ],
  artistry:
    'Steadicam đổi hẳn quan hệ giữa máy quay và không gian. Lần đầu tiên máy có thể đi như một người mà không mang theo dấu vết của cơ thể người, và từ đó sinh ra một loại điểm nhìn mới: không hẳn chủ quan, không hẳn khách quan, mà lơ lửng ở giữa. Kubrick khai thác sự mơ hồ ấy để biến hành lang Overlook thành nơi bị ám; [[martin-scorsese|Scorsese]] dùng nó để cho thấy quyền lực của nhân vật trong không gian; Sokurov dùng nó để biến lịch sử thành một giấc mơ liền mạch.\n\nGiới hạn của Steadicam nằm ở chính sự êm của nó. Khi được dùng như phương tiện tiện lợi thay cho mọi cách đặt máy khác, nó tạo ra hình ảnh trôi đều, đẹp nhưng vô cảm, nhất là trên truyền hình với những cảnh vừa đi vừa nói bất tận. Những cú Steadicam đáng nhớ đều có lý do kể chuyện cho từng bước đi: máy đi theo ai, đi qua đâu, và vì sao khán giả không được phép dừng lại.',
  ratings: { difficulty: 4, impact: 4, ubiquity: 4, cost: 4 },
  moods: ['elegance', 'energy', 'dread', 'subjectivity'],
  related: [
    { id: 'handheld', note: 'Cùng đi theo người nhưng giữ lại rung; chọn giữa hai cái là chọn giữa lướt êm và thô ráp.' },
    { id: 'tracking-shot', note: 'Dolly trên ray cho độ êm tuyệt đối nhưng bị giới hạn bởi đường ray; Steadicam đổi chút ổn định lấy tự do.' },
    { id: 'long-take', note: 'Steadicam là công cụ chính của nhiều cú máy dài xuyên qua nhiều không gian.' },
    { id: 'follow-shot', note: 'Cú máy theo chân nhân vật là cách dùng Steadicam phổ biến nhất.' },
    { id: 'snorricam', note: 'Cũng gắn máy với cơ thể, nhưng máy buộc vào chính diễn viên và nhìn ngược vào mặt họ.' },
  ],
  references: [
    { title: `The Steadicam Operator's Handbook`, author: 'Jerry Holway & Laurie Hayball', kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Steadicam', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Steadicam' },
  ],
} satisfies Technique;
