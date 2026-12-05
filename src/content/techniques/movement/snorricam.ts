import type { Technique } from '../../types';

export default {
  id: 'snorricam',
  category: 'movement',
  name: 'SnorriCam',
  nameVi: 'Máy gắn người (SnorriCam)',
  aliases: ['Body mount', 'Bodymount', 'Body rig', 'Chest-mounted camera'],
  tagline: 'Gương mặt nhân vật đứng yên giữa khung trong khi cả thế giới chao đảo, xô lệch quanh họ.',
  definition:
    'SnorriCam là kiểu gắn máy quay trực tiếp lên cơ thể diễn viên bằng một khung cứng buộc quanh ngực hoặc hông, ống kính quay ngược lại nhìn vào mặt họ. Vì máy di chuyển cùng cơ thể, nhân vật gần như bất động ở trung tâm khung hình, đầu và vai giữ nguyên vị trí, còn bối cảnh phía sau nghiêng ngả, lắc lư, trôi đi theo từng bước chân và cú xoay người.\n\nKhác với [[handheld]] hay [[steadicam]], nơi người quay đi theo diễn viên và khoảng cách giữa họ luôn xê dịch, SnorriCam khoá chặt quan hệ giữa máy và nhân vật. Khác với cú máy [[point-of-view]] nhìn ra thế giới qua mắt nhân vật, SnorriCam nhìn vào chính họ. Kết quả là một hình ảnh vừa khách quan (ta thấy mặt nhân vật) vừa chủ quan (ta cảm thấy cơ thể họ chuyển động), thường gắn với say xỉn, phê thuốc, hoảng loạn.',
  purpose: [
    'Ngoại hiện trạng thái mất kiểm soát: thế giới quay cuồng quanh một gương mặt bất động, gợi cơn say, phê thuốc, chóng mặt, sốc.',
    'Nhốt khán giả vào cơ thể nhân vật: không còn khoảng cách quan sát, người xem bị buộc vào nhịp bước và hơi thở của họ.',
    'Tách nhân vật khỏi môi trường: họ ở giữa thế giới mà không thuộc về nó, mọi thứ xung quanh nhòe đi và mất nghĩa.',
    'Tạo cảm giác hoang tưởng: đám đông lướt qua sau lưng như mối đe doạ, nhân vật như đang bị đuổi hoặc lạc lõng.',
  ],
  whenToUse: [
    'Cảnh nhân vật say xỉn, phê thuốc hoặc ngay trước khi ngất.',
    'Cảnh hoảng loạn, chạy trốn, đi qua đám đông với cảm giác bị theo dõi.',
    'Khoảnh khắc khủng hoảng tâm lý cần khán giả cảm nhận bằng cơ thể thay vì quan sát từ ngoài.',
    'Dùng ngắn, khoảng 10–40 giây; kéo dài sẽ gây mệt và lộ kỹ thuật.',
    'Không nên dùng cho cảnh cần nhân vật tương tác tự nhiên với người khác; rig hạn chế cử động tay và thân.',
  ],
  howTo: [
    'Chọn rig: khung gắn ngực hoặc hông bằng nhôm, ống carbon, có đai cố định chắc vào thân diễn viên. Có thể thuê bộ chuyên dụng như Doggicam Bodymount hoặc tự chế bằng ống nhôm và đai đeo.',
    'Dùng máy nhẹ, dưới 2–3 kg (máy cine nhỏ, mirrorless, máy hành động), để diễn viên mang được và rig không bị võng hay rung riêng.',
    'Chọn ống rộng 14–24mm, đặt cách mặt 0,5–1 m. Ống rộng giữ được cả gương mặt lẫn bối cảnh và nhấn sự biến dạng.',
    'Lấy nét cố định ở mặt diễn viên, khép khẩu T4–T5.6 để bối cảnh vẫn đọc được; khoảng cách không đổi nên không cần kéo nét.',
    'Giấu rig: khung từ ngực trở lên để thanh đỡ nằm ngoài khung, hoặc xoá ở hậu kỳ. Diễn viên mặc áo khoác dày để che đai.',
    'Chỉ đạo diễn viên: họ phải diễn với một khối nặng lạ trên người, đi chậm hơn bình thường; cho tập vài lượt để quen cảm giác.',
    'An toàn: có người đi kèm đỡ khi diễn viên chạy hoặc ngã, kiểm tra dây nguồn và dây tín hiệu không vướng chân.',
  ],
  pitfalls: [
    'Dùng như mánh trang trí không gắn với trạng thái nhân vật; SnorriCam rất dễ nhận ra nên thành sáo rất nhanh.',
    'Rig gắn lỏng nên máy rung riêng, làm cả gương mặt nhân vật rung theo và mất hiệu ứng "mặt đứng yên".',
    'Diễn viên cứng người vì rig nặng; chọn máy nhẹ nhất có thể và cho họ tập trước.',
    'Kéo dài quá lâu gây say sóng cho khán giả, nhất là trên màn ảnh lớn.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Khung gắn ngực hoặc hông, máy nhẹ, ống rộng, truyền hình không dây' },
    { label: 'Ống kính', value: '14–24mm' },
    { label: 'Cự ly tới mặt', value: '0,5–1 m' },
    { label: 'Trọng lượng máy', value: 'Dưới 2–3 kg' },
    { label: 'Thời lượng cảnh', value: 'Khoảng 10–40 giây' },
  ],
  variants: [
    {
      name: 'Gắn ngực nhìn mặt',
      text: 'Kiểu kinh điển: máy trước ngực, nhìn ngược lên mặt diễn viên, bối cảnh trôi phía sau lưng họ.',
    },
    {
      name: 'Gắn lưng nhìn qua vai',
      text: 'Máy gắn sau lưng, nhìn qua vai hoặc gáy nhân vật về phía trước; gần với cú máy bám theo nhưng nhân vật bị khoá chặt trong khung.',
    },
    {
      name: 'Gắn hông nhìn lên',
      text: 'Máy thấp ngang hông, chúc lên mặt, tạo góc thấp méo mó cho cảnh say hoặc hoang tưởng.',
    },
    {
      name: 'SnorriCam hậu kỳ',
      text: 'Theo dõi gương mặt diễn viên rồi khoá nó vào giữa khung bằng ổn định hình ở hậu kỳ. Rẻ và an toàn hơn, nhưng chuyển động bối cảnh thường kém tự nhiên.',
    },
  ],
  examples: [
    {
      film: 'Seconds',
      year: 1966,
      director: 'John Frankenheimer',
      craft: 'Quay phim: James Wong Howe',
      scene:
        'Phần mở đầu ở ga Grand Central và cơn ác mộng do thuốc của Arthur Hamilton được quay bằng máy gắn vào người diễn viên qua một khung cứng, với ống góc rộng.',
      why: 'Gương mặt méo mó giữa khung trong khi nhà ga chao đảo xung quanh tạo cảm giác hoang tưởng, bị theo dõi, đúng với câu chuyện về một người đàn ông muốn thoát khỏi chính mình. Đây được coi là tiền thân rõ nhất của SnorriCam.',
    },
    {
      film: 'Mean Streets',
      year: 1973,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Kent Wakeford',
      scene:
        'Charlie say khướt, chuếnh choáng đi qua quán bar đông người trong một bữa tiệc. Máy được gắn lên người Harvey Keitel nên gương mặt anh gần như đứng yên giữa khung trong khi căn phòng nghiêng ngả xung quanh.',
      why: 'Khán giả không nhìn người say từ bên ngoài mà cảm thấy cơn say trong cơ thể. Cảnh phim cho thấy Scorsese sớm tìm cách để máy quay mang trạng thái nội tâm của nhân vật.',
    },
    {
      film: 'Pi',
      year: 1998,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Matthew Libatique',
      scene:
        'Max Cohen, nhà toán học bị những cơn đau nửa đầu hành hạ, nhiều lần lao đi giữa New York trong tâm trạng hoảng loạn. Ở những đoạn ấy, máy gắn lên người Sean Gullette khoá gương mặt anh giữa khung hình đen trắng hạt thô, còn thế giới xung quanh chao đảo.',
      why: 'Đi kèm dựng nhanh và âm thanh dồn dập, SnorriCam đặt khán giả vào trong cơn hoảng loạn của Max. Công thức này trở thành dấu ấn của Aronofsky và Libatique.',
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Matthew Libatique',
      scene:
        'Ở những đoạn các nhân vật phê thuốc, vật vã vì thiếu thuốc hay hoảng loạn, máy được gắn thẳng vào người diễn viên: gương mặt họ bất động giữa khung còn đường phố, hành lang quay cuồng phía sau.',
      why: 'Kết hợp với những chuỗi dựng cực nhanh mà Aronofsky gọi là hip-hop montage, hiệu ứng khiến khán giả cảm thấy cơn nghiện bằng cơ thể. Đây là một trong những phim gắn liền nhất với SnorriCam.',
    },
  ],
  history:
    'Ý tưởng buộc máy vào cơ thể diễn viên có từ rất sớm. Kuhle Wampe (1932) của Slatan Dudow ở Đức thường được nhắc là một trong những lần đầu dùng khung gắn máy lên người, và Karl Freund từng buộc máy vào ngực để quay cơn say trong The Last Laugh (1924), dù khi đó máy nhìn ra ngoài chứ không nhìn vào mặt. Năm 1966, James Wong Howe cùng người vận hành máy John M. Stephens dựng một khung gắn máy lên diễn viên cho Seconds của John Frankenheimer, tiền thân rõ nhất của kỹ thuật này. [[martin-scorsese|Martin Scorsese]] dùng cách tương tự cho cảnh say trong Mean Streets (1973).\n\nCái tên SnorriCam đến từ cặp đạo diễn, nhiếp ảnh gia người Iceland Einar Snorri và Eiður Snorri, thường gọi là Snorri Bros, những người dựng một rig năm 1996 cho video ca nhạc "Chunky Black Shoes" của Maul Girls. Cùng năm, Gary Thieltges của Doggicam Systems phát triển Bodymount, một sản phẩm thương mại cùng nguyên lý. Máy quay nhẹ hơn và vật liệu carbon giúp rig gọn hơn nhiều so với thập niên 1960.\n\nDarren Aronofsky và quay phim Matthew Libatique biến SnorriCam thành chữ ký trong Pi (1998) và Requiem for a Dream (2000), gắn nó với hình ảnh phê thuốc và hoảng loạn trong văn hoá đại chúng. Từ đó kỹ thuật xuất hiện trong phim hài, hành động, kinh dị, từ Lock, Stock and Two Smoking Barrels của Guy Ritchie, The Hangover (2009) tới Dev.D (2009) của Anurag Kashyap ở Ấn Độ, cùng vô số video ca nhạc. Máy hành động cỡ nhỏ ngày nay khiến rig gắn người rẻ và nhẹ hơn bao giờ hết.',
  milestones: [
    { year: '1932', text: 'Kuhle Wampe (Đức) thường được nhắc là một trong những phim đầu tiên dùng khung gắn máy lên người.' },
    { year: '1966', text: 'James Wong Howe gắn máy lên diễn viên cho Seconds, tiền thân rõ nhất của SnorriCam.' },
    { year: '1973', text: 'Mean Streets dùng máy gắn người cho cảnh say của Charlie.' },
    { year: '1996', text: 'Snorri Bros dựng rig cho video "Chunky Black Shoes"; Doggicam ra mắt Bodymount.' },
    { year: '2000', text: 'Requiem for a Dream gắn SnorriCam với hình ảnh nghiện ngập trong văn hoá đại chúng.' },
  ],
  artistry:
    'SnorriCam là một trong số ít kỹ thuật đảo ngược quan hệ thông thường giữa nhân vật và thế giới: thay vì nhân vật di chuyển trong một không gian ổn định, nhân vật trở thành điểm cố định và không gian mới là thứ chuyển động. Sự đảo ngược ấy tạo ra một cảm giác khó tả bằng lời nhưng cơ thể người xem nhận ra ngay: cảm giác khi ta say, sốc hay hoảng loạn, khi thế giới như trượt khỏi chân mình.\n\nChính vì hiệu ứng quá rõ ràng, SnorriCam thành sáo rất nhanh. Sau Requiem for a Dream, nó gần như đồng nghĩa với "nhân vật đang phê", và nhiều video ca nhạc, quảng cáo dùng nó như một hiệu ứng có sẵn. Những lần dùng hay nhất thường ngắn và có lý do: một khoảnh khắc mất kiểm soát duy nhất, đặt đúng lúc câu chuyện cần khán giả không chỉ hiểu mà còn cảm thấy cơ thể nhân vật đang phản bội họ.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 1, cost: 2 },
  moods: ['subjectivity', 'chaos', 'unease', 'isolation'],
  related: [
    { id: 'handheld', note: 'Cũng mang dấu vết cơ thể nhưng người quay đi theo diễn viên; SnorriCam gắn máy vào chính diễn viên.' },
    { id: 'steadicam', note: 'Cũng đeo trên người nhưng là người quay, và mục tiêu là xoá rung chứ không khoá nhân vật vào khung.' },
    { id: 'point-of-view', note: 'POV nhìn ra thế giới qua mắt nhân vật; SnorriCam nhìn ngược vào mặt họ.' },
    { id: 'dutch-angle', note: 'Cùng phục vụ cảm giác chênh vênh, mất thăng bằng, thường được kết hợp.' },
    { id: 'camera-roll', note: 'Khi nhân vật nghiêng người, SnorriCam tự nhiên tạo ra cú xoay khung quanh trục ống kính.' },
    { id: 'double-dolly-shot', note: 'Một cách khác để nhân vật đứng yên trong khung còn thế giới trôi đi, nhưng êm và không rung.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Seconds (1966 film)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Seconds_(1966_film)' },
    { title: 'SnorriCam', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/SnorriCam' },
  ],
} satisfies Technique;
