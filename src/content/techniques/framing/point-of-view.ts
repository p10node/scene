import type { Technique } from '../../types';

export default {
  id: 'point-of-view',
  category: 'framing',
  name: 'Point-of-View Shot',
  nameVi: 'Cú máy điểm nhìn',
  abbr: 'POV',
  aliases: ['POV shot', 'Subjective camera', 'Máy quay chủ quan', 'First-person shot', 'Góc nhìn thứ nhất', 'Caméra subjective'],
  tagline: 'Máy quay đứng đúng vào chỗ đôi mắt nhân vật: khán giả thấy cái họ thấy, từ nơi họ đứng.',
  definition:
    'Point-of-view shot (POV, cú máy điểm nhìn) là khung hình cho thấy đúng thứ một nhân vật đang nhìn, từ vị trí và độ cao của mắt họ. Nó hiếm khi đứng một mình. Dạng chuẩn gồm ba nhịp: nhân vật nhìn ra ngoài khung, cắt sang thứ họ thấy, rồi cắt về gương mặt để xem họ phản ứng ra sao. Các dấu hiệu thường đi kèm là máy cầm tay rung nhẹ theo nhịp thở, khung che hình ống nhòm hay lỗ khoá, hình nhòe khi nhân vật say hoặc choáng, và người khác nhìn thẳng vào ống kính khi nói chuyện.\n\nPOV khác [[over-the-shoulder]] ở chỗ không còn ai đứng giữa khán giả và cảnh vật: ta không ở sau lưng nhân vật mà ở trong đầu họ. Khi POV kéo dài cả cảnh hoặc cả phim, không cắt về gương mặt, nó được gọi là máy quay chủ quan (subjective camera), một thử nghiệm có lịch sử riêng và những giới hạn riêng.',
  purpose: [
    'Đồng nhất hoá: nhìn bằng mắt nhân vật là cách ngắn nhất để khán giả chia sẻ hiểu biết, ham muốn và nỗi sợ của họ.',
    'Giới hạn thông tin: ta chỉ biết những gì nhân vật thấy, nên mọi thứ ngoài tầm mắt họ đều có thể là mối nguy.',
    'Giấu danh tính: POV của kẻ rình rập cho thấy nạn nhân mà không cho thấy hung thủ, khán giả bị ép vào vị trí của kẻ săn mồi.',
    'Truyền trạng thái cơ thể: say, mê man, cận thị, hấp hối được dịch thành hình nhòe, méo, chớp tắt.',
    'Tạo đồng loã: khi ta nhìn trộm cùng nhân vật, ta chịu chung trách nhiệm về cái nhìn đó.',
  ],
  whenToUse: [
    'Khoảnh khắc phát hiện: nhân vật nhìn thấy manh mối, cái xác, người yêu cũ. Cắt vào POV rồi cắt về phản ứng.',
    'Cảnh rình rập, theo dõi, nhìn trộm qua khe cửa, ống nhòm, kính ngắm.',
    'Trạng thái ý thức biến đổi: tỉnh dậy sau phẫu thuật, say thuốc, ngất đi.',
    'Phim kinh dị và hành động muốn đặt khán giả vào thế trực tiếp bị tấn công hoặc đi tấn công.',
    'Không nên kéo dài POV khi cảm xúc của chính nhân vật mới là điều quan trọng: ta nhìn bằng mắt họ thì không còn thấy mặt họ.',
  ],
  howTo: [
    'Dựng cái nhìn trước: một khung nhân vật nhìn ra ngoài khung, ánh mắt rõ hướng. Không có khung này, khán giả không biết khung sau là của ai.',
    'Đặt máy đúng vị trí đầu nhân vật, đúng độ cao mắt (ngồi khoảng 1,2 m, đứng khoảng 1,6 m, trẻ con thấp hơn), hướng theo đúng đường nhìn đã dựng.',
    'Chọn tiêu cự gần thị giác tự nhiên: 28–40mm (Super 35) cho cảm giác có mặt trong không gian. Qua ống nhòm hay kính ngắm thì dùng tele 135–300mm và thêm khung che ở hậu kỳ.',
    'Cho máy chuyển động như một cơ thể: cầm tay hoặc Steadicam, lia theo tốc độ quay đầu, dừng lại khi mắt bắt được thứ gì. Tránh lia cơ học đều đặn.',
    'Hướng dẫn diễn viên đối diện nhìn thẳng vào ống kính hoặc sát mép matte box; dán một dấu nhỏ làm điểm nhìn.',
    'Nếu cần thấy tay chân nhân vật trong khung, gắn máy nhỏ lên mũ bảo hiểm hoặc rig ngực của diễn viên, hoặc để người quay đưa tay mình vào.',
    'Cắt về gương mặt nhân vật để khép vòng nhìn, thấy, phản ứng. Chính khung phản ứng mới cho POV ý nghĩa.',
    'Ít tiền: một máy mirrorless hoặc action cam cầm tay ở tầm mắt là đủ; đầu tư thời gian vào thiết kế âm thanh như tiếng thở, tiếng tim để bán cảm giác chủ quan.',
  ],
  pitfalls: [
    'POV không có chủ: thiếu khung dựng cái nhìn hoặc sai độ cao, sai hướng, khán giả tưởng đó là khung khách quan bình thường.',
    'Kéo dài quá mức: không có gương mặt để bám, khán giả mất đồng cảm và bắt đầu để ý đến mánh. Đây là bài học của Lady in the Lake.',
    'Máy rung quá tay gây buồn nôn, nhất là trên màn ảnh lớn. Mắt người tự ổn định hình ảnh tốt hơn nhiều so với máy cầm tay.',
    'Diễn viên nhìn lệch ống kính trong POV đối thoại, phá ngay ảo giác đang được nhìn.',
  ],
  specs: [
    { label: 'Ống kính', value: '28–40mm cho thị giác tự nhiên; tele cho ống nhòm, kính ngắm' },
    { label: 'Độ cao máy', value: 'Đúng tầm mắt nhân vật: khoảng 1,2 m ngồi, 1,6 m đứng' },
    { label: 'Thiết bị', value: 'Cầm tay, Steadicam, rig gắn mũ hoặc ngực, action cam' },
    { label: 'Cấu trúc dựng', value: 'Nhìn, thấy, phản ứng (ba khung)' },
    { label: 'Hướng nhìn bạn diễn', value: 'Thẳng vào ống kính' },
  ],
  variants: [
    {
      name: 'POV thuần',
      text: 'Một khung ngắn nằm giữa hai khung gương mặt, cho thấy thứ nhân vật vừa nhìn. Là dạng phổ biến nhất và là nền của lối kể chuyện Hitchcock.',
    },
    {
      name: 'Máy quay chủ quan kéo dài',
      text: 'Cả cảnh hoặc cả phim ở ngôi thứ nhất, nhân vật chỉ lộ diện qua gương, bàn tay và giọng nói. Lady in the Lake, phần đầu Dark Passage, Hardcore Henry thuộc dạng này.',
    },
    {
      name: 'POV qua thiết bị',
      text: 'Khung che hình ống nhòm, kính ngắm, lỗ khoá, màn hình camera, hoặc lớp hiển thị dữ liệu của người máy. Lớp che báo ngay rằng đây là cái nhìn của ai đó.',
    },
    {
      name: 'POV kẻ rình rập',
      text: 'Máy trôi, thở, nấp sau cành lá, không cắt về chủ nhân cái nhìn. Đặc sản của phim kinh dị từ Peeping Tom đến Halloween và cá mập trong Jaws.',
    },
    {
      name: 'POV biến dạng',
      text: 'Hình ảnh bị bóp méo để truyền trạng thái bên trong: nhòe nét, chớp mí mắt, ống kính góc rộng, màu lệch. Còn gọi là chủ quan tri giác.',
    },
    {
      name: 'POV vật thể',
      text: 'Máy đặt ở vị trí một vật không có mắt: viên đạn, đáy tủ lạnh, cốp xe. Không thuộc về ai nhưng mượn cảm giác trực diện của điểm nhìn.',
    },
  ],
  examples: [
    {
      film: 'Lady in the Lake',
      year: 1947,
      director: 'Robert Montgomery',
      craft: 'Quay phim: Paul Vogel',
      scene:
        'Gần như toàn bộ phim được nhìn qua mắt thám tử Philip Marlowe. Các nhân vật nói thẳng vào ống kính, bàn tay Marlowe thò vào khung, và gương mặt ông chỉ hiện ra trong gương.',
      why: 'Thử nghiệm triệt để đầu tiên của Hollywood với máy quay chủ quan, và cũng là bằng chứng về giới hạn của nó: không thấy mặt Marlowe, khán giả khó cảm được ông đang nghĩ gì.',
    },
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene:
        'Jeff bó bột ngồi bên cửa sổ, quan sát hàng xóm qua ống nhòm rồi ống tele máy ảnh. Phim lặp đi lặp lại chuỗi: Jeff nhìn, khung cửa sổ đối diện, Jeff phản ứng.',
      why: 'Hitchcock dựng cả bộ phim trên cấu trúc ba nhịp của POV. Khán giả chỉ biết những gì Jeff thấy được từ căn phòng, nên cùng suy diễn, cùng sai và cùng sợ khi kẻ bị nhìn quay lại nhìn mình.',
    },
    {
      film: 'Halloween',
      year: 1978,
      director: 'John Carpenter',
      craft: 'Quay phim: Dean Cundey',
      scene:
        'Cảnh mở đầu là một cú máy dài nhìn qua mắt một kẻ vô danh: đi vòng quanh nhà, vào bếp lấy dao, đeo mặt nạ, lên lầu và đâm một cô gái. Chỉ ở cuối cảnh phim mới cho thấy đó là một cậu bé sáu tuổi.',
      why: 'Quay bằng Panaglide, cú máy buộc khán giả ở trong đầu kẻ giết người trước khi biết hắn là ai. Khung mặt nạ che bớt hình làm cái nhìn càng ngột ngạt.',
    },
    {
      film: 'The Diving Bell and the Butterfly',
      year: 2007,
      director: 'Julian Schnabel',
      craft: 'Quay phim: Janusz Kamiński',
      scene:
        'Phần đầu phim nằm trọn trong điểm nhìn của Jean-Dominique Bauby, người tỉnh dậy sau đột quỵ và chỉ còn cử động được một mí mắt. Hình ảnh nhòe, lệch nét, và ta nhìn từ bên trong khi bác sĩ khâu kín con mắt phải.',
      why: 'POV ở đây không phải mánh mà là hoàn cảnh của nhân vật: bị nhốt trong chính cơ thể mình. Khi phim cuối cùng cắt ra ngoài để cho thấy Bauby, đó là một sự giải thoát.',
    },
    {
      film: 'Enter the Void',
      year: 2009,
      director: 'Gaspar Noé',
      craft: 'Quay phim: Benoît Debie',
      scene:
        'Phim bắt đầu bằng ngôi thứ nhất của Oscar ở Tokyo, có cả những lần màn hình tối đi khi anh chớp mắt. Sau khi anh bị bắn, điểm nhìn rời khỏi cơ thể và trôi lơ lửng trên thành phố.',
      why: 'Noé dùng POV để dựng ba trạng thái: thân xác, ký ức và linh hồn. Ít phim nào đẩy ý tưởng máy quay là ý thức đi xa như vậy.',
    },
    {
      film: 'Hardcore Henry',
      year: 2015,
      director: 'Ilya Naishuller',
      scene:
        'Toàn bộ phim hành động được quay ở ngôi thứ nhất bằng máy GoPro gắn trên rig đeo đầu của các diễn viên đóng thế: nhảy khỏi xe, leo tường, bắn nhau, tất cả với đôi tay của Henry trong khung.',
      why: 'Phim chuyển ngôn ngữ của trò chơi bắn súng góc nhìn thứ nhất thành điện ảnh. Nó cho thấy công nghệ đã giải được bài toán kỹ thuật của máy quay chủ quan, còn bài toán đồng cảm thì vẫn còn đó.',
    },
  ],
  history:
    'Khung điểm nhìn xuất hiện rất sớm. Năm 1900, George Albert Smith ở Anh làm Grandma\'s Reading Glass và As Seen Through a Telescope, cắt từ người đang nhìn sang thứ họ thấy trong một khung che tròn. Đến thập niên 1920, điện ảnh câm châu Âu say mê chủ quan tính: Abel Gance buộc máy lên lưng ngựa và ném máy vào giữa trận ném tuyết trong Napoléon (1927), còn Rouben Mamoulian mở đầu Dr. Jekyll and Mr. Hyde (1931) bằng một đoạn dài nhìn qua mắt Jekyll.\n\nNăm 1947, Hollywood thử đẩy ý tưởng tới cùng. Lady in the Lake kể gần trọn phim qua mắt Marlowe, và Dark Passage giấu mặt nhân vật của Humphrey Bogart sau điểm nhìn trong khoảng một phần ba đầu phim. Kết quả khiến phần lớn các nhà làm phim rút ra cùng một kết luận: POV mạnh nhất khi được dựng xen với gương mặt. [[alfred-hitchcock|Hitchcock]] biến kết luận đó thành phương pháp trong Rear Window và Vertigo.\n\nSteadicam và các hệ thống tương tự giữa thập niên 1970 cho POV khả năng trôi qua không gian, mở ra cái nhìn rình rập của Halloween. Từ thập niên 1990, trò chơi điện tử góc nhìn thứ nhất, phim found footage và máy quay hành động cỡ nhỏ khiến khán giả quen với ngôi thứ nhất kéo dài, dẫn tới Enter the Void và Hardcore Henry.',
  milestones: [
    { year: '1900', text: 'George Albert Smith làm Grandma\'s Reading Glass, cắt sang khung nhìn qua kính lúp với lớp che tròn.' },
    { year: '1927', text: 'Napoléon của Abel Gance gắn máy lên ngựa và đưa máy cầm tay vào giữa đám đông để lấy điểm nhìn nhân vật.' },
    { year: '1947', text: 'Lady in the Lake và Dark Passage thử nghiệm máy quay chủ quan kéo dài trong phim Hollywood.' },
    { year: '1954', text: 'Rear Window hoàn thiện cấu trúc nhìn, thấy, phản ứng thành xương sống của cả một bộ phim.' },
    { year: '1960', text: 'Peeping Tom của Michael Powell đặt khán giả sau kính ngắm máy quay của kẻ giết người.' },
    { year: '1978', text: 'Halloween mở đầu bằng cú POV dài quay với Panaglide, định hình cái nhìn kẻ rình rập của phim kinh dị.' },
    { year: '2015', text: 'Hardcore Henry trở thành phim hành động dài quay hoàn toàn ở ngôi thứ nhất bằng máy quay hành động.' },
  ],
  artistry:
    'POV chạm vào câu hỏi gốc của điện ảnh: ai đang nhìn. Giới nghiên cứu từ lâu đã chỉ ra một nghịch lý, rằng nhìn bằng mắt nhân vật không tự động khiến ta đồng cảm với họ. Đồng cảm đến từ gương mặt, và máy quay chủ quan kéo dài lại tước đi đúng thứ đó. Hitchcock giải nghịch lý bằng dựng phim: POV cho ta thông tin, khung phản ứng cho ta cảm xúc, và hai thứ đan vào nhau đến mức khán giả tưởng mình tự suy ra.\n\nPOV cũng mang gánh đạo đức. Rear Window và Peeping Tom tự vấn về thú nhìn trộm mà chính điện ảnh nuôi dưỡng, còn phim kinh dị thập niên 1980 bị chỉ trích vì đặt khán giả vào mắt kẻ giết người một cách dễ dãi. Ngày nay, khi ngôi thứ nhất tràn ngập trong trò chơi và video mạng, POV kéo dài không còn gây sốc; những lần dùng đáng nhớ là khi hình thức gắn với thân phận nhân vật, như người đàn ông bị liệt của Schnabel, chứ không chỉ để khoe kỹ thuật.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['subjectivity', 'tension', 'dread', 'mystery', 'intimacy'],
  related: [
    { id: 'over-the-shoulder', note: 'Đứng sau nhân vật thay vì ở trong mắt họ; giữ được điểm nhìn mà vẫn thấy một phần cơ thể.' },
    { id: 'eyeline-match', note: 'Phép dựng làm nên POV: hướng nhìn ở khung trước phải khớp với vị trí máy ở khung sau.' },
    { id: 'reaction-shot', note: 'Nhịp thứ ba của cấu trúc POV, nơi khán giả biết nhân vật cảm thấy gì về thứ vừa thấy.' },
    { id: 'direct-address', note: 'Trong POV, người khác nhìn vào ống kính vì đang nhìn nhân vật; trong direct address, họ nhìn khán giả.' },
    { id: 'handheld', note: 'Chuyển động cầm tay là cách thông dụng nhất để báo hiệu máy quay đang là một cơ thể.' },
    { id: 'steadicam', note: 'Cho POV trôi mượt qua không gian, tạo cái nhìn rình rập của phim kinh dị.' },
    { id: 'snorricam', note: 'Đối xứng với POV: máy gắn vào người diễn viên nhưng quay ngược lại mặt họ.' },
  ],
  references: [
    { title: 'Point of View in the Cinema', author: 'Edward Branigan', year: 1984, kind: 'book', note: 'Nghiên cứu lý thuyết nền tảng về cấu trúc khung điểm nhìn.' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock bàn về cách dựng điểm nhìn trong Rear Window.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Point-of-view shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Point-of-view_shot' },
  ],
} satisfies Technique;
