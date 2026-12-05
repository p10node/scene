import type { Technique } from '../../types';

export default {
  id: 'handheld',
  category: 'movement',
  name: 'Handheld',
  nameVi: 'Máy cầm tay',
  aliases: ['Hand-held camera', 'Shaky cam', 'Vác vai', 'Máy vác vai', 'Queasy cam'],
  tagline: 'Khung hình thở và run theo cơ thể người cầm máy, như có ai đó đang đứng ngay trong cảnh.',
  definition:
    'Handheld là cách quay mà máy được người quay cầm trên tay hoặc tì lên vai, không gắn vào chân máy, dolly hay hệ ổn định nào. Mọi cử động của cơ thể truyền thẳng vào hình: khung nhấp nhô theo bước chân, rung nhẹ theo nhịp thở, mép khung trôi và chỉnh lại liên tục khi người quay bám theo diễn viên. Mức rung trải từ gần như không nhận ra tới giật mạnh, lắc loạn có chủ đích, thường gọi là shaky cam.\n\nKhác với [[steadicam]], thứ cũng cho máy đi theo người nhưng triệt tiêu rung để hình lướt êm, handheld giữ lại dấu vết của con người sau ống kính. Khác với [[static-shot]] trên chân máy, nó không bao giờ đứng yên tuyệt đối. Chính sự thiếu hoàn hảo đó là nội dung: khán giả đọc nó như dấu hiệu của tư liệu, của cái đang xảy ra thật.',
  purpose: [
    'Tạo cảm giác tư liệu: khán giả quen thấy hình rung trong thời sự và phim tài liệu, nên tự động coi nó là thật, là không dàn dựng.',
    'Kéo người xem vào trong cảnh: máy phản ứng như một người có mặt, giật mình, ngoái nhìn, lùi lại, khiến khán giả thấy mình cũng đang đứng đó.',
    'Truyền bất an và hỗn loạn: khung hình không ổn định làm cơ thể người xem căng lên trước khi câu chuyện đưa ra lý do.',
    'Trao tự do cho diễn viên: không có mốc đứng cứng và ray cố định, diễn viên được di chuyển theo bản năng và máy đi tìm họ.',
    'Tạo thân mật: máy vác vai ở cự ly 1 m rung khẽ theo nhịp thở cho cảm giác gần gũi mà khung chân máy không có.',
  ],
  whenToUse: [
    'Cảnh chiến trận, rượt đuổi, ẩu đả, bạo loạn: nơi nhân vật không kiểm soát được tình hình.',
    'Chính kịch gia đình, cãi vã, khủng hoảng tâm lý cần sự thô ráp và tự phát của diễn xuất.',
    'Phim giả tài liệu, found footage, hoặc bất kỳ cảnh nào muốn mượn uy tín của hình ảnh tư liệu.',
    'Đoàn nhỏ, bối cảnh thật chật hẹp, lịch quay gấp: handheld dựng máy nhanh nhất và chui được vào mọi chỗ.',
    'Không nên dùng cho cảnh cần sự trang trọng, kiểm soát, hoặc khi bố cục chính xác là một phần ý nghĩa.',
  ],
  howTo: [
    'Quyết định mức rung trước khi quay và giữ nhất quán: "thở" nhẹ cho thân mật, bước đi thấy rõ cho bám theo, giật mạnh cho hỗn loạn. Ghi thành quy ước cho cả phim.',
    'Cân máy trên vai: thân máy, pin và tay cầm phải cân bằng trước sau, tổng 7–12 kg là dễ giữ nhất. Máy quá nhẹ rung vụn, khó coi hơn máy nặng.',
    'Chọn ống 24–40mm. Ống rộng nuốt bớt rung và cho phép vào gần 0,8–1,5 m; ống trên 85mm khuếch đại mọi cử động, chỉ dùng khi cố ý.',
    'Tư thế: hai khuỷu tay ép vào sườn, gối hơi chùng, đi bằng gót rồi tới mũi chân, thở chậm. Khi đứng yên, tựa lưng vào tường hoặc ngồi lên thùng gỗ.',
    'Thống nhất blocking linh hoạt: diễn viên biết vùng họ được đi, người quay biết nhịp cảnh. Focus puller kéo nét không dây theo monitor vì khoảng cách đổi liên tục.',
    'Muốn hình gắt kiểu chiến trường: khép màn trập về 90° hoặc 45° để từng khung sắc cạnh, chuyển động giật cục.',
    'Ngày quay dài: dùng dây treo đỡ lưng (Easyrig) hoặc đặt máy lên bao cát để có độ thở của handheld mà không kiệt sức.',
    'Tắt hoặc giảm ổn định điện tử nếu muốn giữ chất rung thật; ổn định số quá tay tạo hình méo, trôi rất giả.',
  ],
  pitfalls: [
    'Rung để che dàn cảnh yếu: khán giả không theo được ai đánh ai, ai đứng đâu. Shaky cam chỉ hiệu quả khi địa lý của cảnh vẫn đọc được.',
    'Rung vụn tần số cao do máy quá nhẹ hoặc cầm bằng cổ tay. Thêm tải, tì vai, dùng cả thân người để di chuyển.',
    'Dùng ống tele cầm tay cho cảnh dài khiến người xem say sóng, nhất là trên màn ảnh rộng.',
    'Mức rung không nhất quán giữa các cỡ cảnh trong một phân đoạn, dựng lại thấy lộn xộn chứ không thấy năng lượng.',
    'Quên đường chân trời: handheld vẫn cần khung cân, nghiêng lệch vô ý trông như lỗi chứ không phải phong cách.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Máy tì vai có tay cầm và báng vai; Easyrig cho ngày quay dài' },
    { label: 'Trọng lượng dễ giữ', value: '7–12 kg, cân bằng trước sau trên vai' },
    { label: 'Ống kính', value: '24–40mm; tránh trên 85mm trừ khi cố ý' },
    { label: 'Cự ly', value: '0,8–2 m tới diễn viên' },
    { label: 'Màn trập', value: '180° (tự nhiên); 90° hoặc 45° cho hình gắt' },
  ],
  variants: [
    {
      name: 'Handheld "thở"',
      text: 'Máy tì vai gần như đứng yên, chỉ trôi nhẹ theo nhịp thở. Dùng cho thoại và cận cảnh thân mật, khán giả cảm nhận sự sống mà không để ý tới máy.',
    },
    {
      name: 'Shaky cam',
      text: 'Rung mạnh, giật, lia vội, thường kèm dựng nhanh. Gắn với loạt Bourne của Paul Greengrass và cảnh đổ bộ trong Saving Private Ryan.',
    },
    {
      name: 'Vérité quan sát',
      text: 'Máy bám theo sự kiện không dàn dựng, zoom và chỉnh khung ngay trong lúc quay, thừa hưởng từ phim tài liệu trực tiếp thập niên 1960.',
    },
    {
      name: 'Found footage',
      text: 'Máy là một vật có thật trong truyện, do nhân vật cầm. Mọi rung lắc, mất nét, rơi máy đều có lý do nội tại, như The Blair Witch Project (1999).',
    },
    {
      name: 'Handheld có trợ lực',
      text: 'Máy treo trên Easyrig, đặt trên bao cát hoặc gắn vào tay đòn mềm, giữ chất hữu cơ nhưng bớt rung dọc và đỡ sức người quay.',
    },
  ],
  examples: [
    {
      film: 'Breathless',
      year: 1960,
      director: 'Jean-Luc Godard',
      craft: 'Quay phim: Raoul Coutard',
      scene:
        'Michel và Patricia đi dọc đại lộ Champs-Élysées giữa người qua đường thật. Coutard cầm máy Cameflex, ngồi trên xe đẩy để lùi theo hai diễn viên.',
      why: 'Không ray, không đèn, không chặn đường: bộ phim trông như được chộp ngoài phố. Sự tuỳ tiện ấy thành tuyên ngôn về một nền điện ảnh nhẹ và tự do.',
    },
    {
      film: 'The Battle of Algiers',
      year: 1966,
      director: 'Gillo Pontecorvo',
      craft: 'Quay phim: Marcello Gatti',
      scene:
        'Các cuộc biểu tình và vây ráp trong khu Casbah được quay đen trắng hạt thô, máy cầm tay chen giữa đám đông, khung hình xô lệch.',
      why: 'Hình ảnh giống phim thời sự đến mức bản phát hành phải ghi chú rằng phim không dùng một mét tư liệu nào. Handheld ở đây là chiến lược thuyết phục.',
    },
    {
      film: 'Festen',
      year: 1998,
      director: 'Thomas Vinterberg',
      craft: 'Quay phim: Anthony Dod Mantle',
      scene:
        'Bữa tiệc sinh nhật 60 tuổi của người cha. Chiếc máy quay băng số nhỏ xíu luồn giữa bàn tiệc, chộp từng phản ứng khi người con trai đứng lên tố cáo.',
      why: 'Luật Dogme 95 buộc phải cầm máy trên tay. Hình ảnh trông như băng video gia đình nên bí mật bị phơi ra càng trần trụi.',
    },
    {
      film: 'Saving Private Ryan',
      year: 1998,
      director: 'Steven Spielberg',
      craft: 'Quay phim: Janusz Kamiński',
      scene:
        'Cuộc đổ bộ lên bãi Omaha. Máy cầm tay chạy sát mặt cát cùng lính, nước và máu bắn lên ống kính, khung hình giật theo từng tiếng nổ.',
      why: 'Kamiński khép màn trập về 45° và 90°, bỏ lớp tráng ống kính để hình giống phim thời sự chiến trường. Khán giả không được xem trận đánh từ xa mà bị ném vào giữa.',
    },
    {
      film: 'The Bourne Ultimatum',
      year: 2007,
      director: 'Paul Greengrass',
      craft: 'Quay phim: Oliver Wood',
      scene:
        'Bourne dẫn một nhà báo qua ga Waterloo đông nghịt, né các toán theo dõi. Máy vác vai bám sát, lia giật giữa các gương mặt, ống tele chộp qua đám đông.',
      why: 'Khung hình hoảng hốt như chính người bị săn. Phong cách này định hình phim hành động cả thập niên, và cũng gây tranh cãi nhiều nhất về shaky cam.',
    },
  ],
  history:
    'Máy quay thời phim câm vốn nhỏ, nên cầm tay không lạ: Karl Freund buộc máy vào ngực để quay cơn say trong The Last Laugh (1924), Abel Gance cho máy lao vào trận ném tuyết của Napoléon (1927). Phim tiếng chấm dứt giai đoạn đó. Máy phải bọc vỏ cách âm nặng hàng chục ký, và suốt thời [[classical-hollywood|Hollywood cổ điển]] nó gần như bị đóng đinh vào chân máy và dolly. Ngoại lệ là phóng viên chiến trường Thế chiến II với những chiếc Arriflex 35 và Eyemo gọn nhẹ; hình ảnh rung của họ dạy khán giả rằng rung nghĩa là thật.\n\nBước ngoặt đến quanh năm 1960. Máy 16mm chạy êm và máy ghi âm Nagra đồng bộ cho phép hai người đi theo sự kiện: Primary (1960) của nhóm Robert Drew và Chronicle of a Summer (1961) của Jean Rouch mở ra [[cinema-verite]]. Cùng lúc, [[french-new-wave|Làn sóng mới Pháp]] mang máy cầm tay vào phim truyện, với [[raoul-coutard|Raoul Coutard]] vác Cameflex quay Breathless. John Cassavetes ở Mỹ, rồi thế hệ [[new-hollywood]] tiếp nhận ngôn ngữ ấy, nhất là khi Arriflex 35BL và Panaflex đầu thập niên 1970 cho phép vác vai mà vẫn thu tiếng đồng bộ.\n\nThập niên 1990, handheld thành tuyên ngôn và thành thời trang. [[dogme-95]] bắt buộc cầm máy trên tay; phim truyền hình như NYPD Blue đưa hình rung vào phòng khách; The Blair Witch Project (1999) dựng cả một thể loại từ máy quay gia đình. Saving Private Ryan và loạt Bourne đẩy shaky cam thành chuẩn của phim hành động những năm 2000, kéo theo phản ứng ngược của khán giả và giới phê bình. Từ khoảng 2013, gimbal rẻ tiền khiến hình mượt thành mặc định, và handheld trở lại vị trí một lựa chọn có chủ ý.',
  milestones: [
    { year: '1924', text: 'The Last Laugh: Karl Freund buộc máy vào người để quay góc nhìn của nhân vật say.' },
    { year: '1937', text: 'Arriflex 35 ra đời, máy 35mm ngắm qua gương phản xạ đủ gọn để cầm tay, về sau theo phóng viên ra chiến trường.' },
    { year: '1960', text: 'Primary và Breathless: máy cầm tay cùng lúc đổi hướng phim tài liệu và phim truyện.' },
    { year: '1966', text: 'The Battle of Algiers dựng lại lịch sử bằng hình ảnh giả thời sự.' },
    { year: '1995', text: 'Tuyên ngôn Dogme 95 quy định máy quay phải cầm trên tay.' },
    { year: '1998', text: 'Saving Private Ryan đặt chuẩn mới cho cảnh chiến trận bằng handheld và màn trập hẹp.' },
    { year: '2000s', text: 'Loạt Bourne phổ cập shaky cam trong phim hành động; tranh luận về lạm dụng rung lắc bùng lên.' },
  ],
  artistry:
    'Handheld là kỹ thuật gắn chặt nhất với một lập trường đạo đức. Với những người làm cinéma vérité, Làn sóng mới hay Dogme 95, bỏ chân máy là bỏ sự giả tạo của trường quay, là cam kết rằng máy quay sẽ đi theo đời sống chứ không bắt đời sống diễn cho mình. André Bazin không viết về handheld, nhưng lý tưởng tôn trọng hiện thực của ông là nền cho cách nghĩ đó.\n\nNghịch lý là hiệu ứng "thật" ấy hoàn toàn do quy ước: mắt người không rung khi ta bước đi, chỉ có máy quay mới rung. Khi shaky cam thành công thức, khán giả nhận ra nó là phong cách như mọi phong cách khác, và nhiều nhà phê bình, trong đó có David Bordwell, chỉ ra rằng rung lắc cộng dựng nhanh thường che giấu dàn cảnh nghèo nàn thay vì tạo năng lượng. Những người dùng handheld hay nhất, từ Coutard tới anh em Dardenne, có chung một điểm: máy rung nhưng luôn biết mình đang nhìn gì.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 1 },
  moods: ['realism', 'chaos', 'energy', 'intimacy', 'tension'],
  related: [
    { id: 'steadicam', note: 'Cũng đi theo diễn viên nhưng triệt tiêu rung; chọn giữa hai cái là chọn giữa lướt êm và thô ráp.' },
    { id: 'static-shot', note: 'Đối cực: khung khoá cứng trên chân máy, kiểm soát tuyệt đối.' },
    { id: 'follow-shot', note: 'Handheld bám sau gáy nhân vật là công thức của anh em Dardenne.' },
    { id: 'whip-pan', note: 'Cú lia giật là động tác quen tay của handheld khi chuyển giữa hai nhân vật.' },
    { id: 'crash-zoom', note: 'Hay đi cặp trong phong cách giả tài liệu: máy rung và zoom vội để "chộp" chi tiết.' },
    { id: 'shutter-angle', note: 'Màn trập hẹp 45–90° làm chuyển động của handheld gắt và giật, kiểu Saving Private Ryan.' },
    { id: 'long-take', note: 'Handheld cho phép kéo dài cú máy trong bối cảnh thật mà không cần ray.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Cinéma Vérité: Defining the Moment', author: 'Peter Wintonick', year: 1999, kind: 'film', note: 'Phim tài liệu về thế hệ máy nhẹ và âm thanh đồng bộ thập niên 1960.' },
    { title: 'Hand-held camera', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Hand-held_camera' },
    { title: 'Shaky camera', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shaky_camera' },
  ],
} satisfies Technique;
