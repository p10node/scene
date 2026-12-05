import type { Technique } from '../../types';

export default {
  id: 'zoom',
  category: 'movement',
  name: 'Zoom',
  nameVi: 'Zoom (thu phóng ống kính)',
  aliases: ['Zoom in', 'Zoom out', 'Optical zoom', 'Thu phóng', 'Phóng ống kính'],
  tagline: 'Máy đứng yên một chỗ, chỉ có ống kính phóng to hay thu nhỏ khung hình, như một ánh nhìn chợt tập trung hoặc buông lơi.',
  definition:
    'Zoom là thay đổi tiêu cự của ống kính trong lúc đang quay: zoom in (về phía tele) làm chủ thể lớn dần và khung hẹp lại, zoom out (về phía góc rộng) làm khung nới ra và đưa thêm không gian vào hình. Máy quay không rời vị trí, chỉ các nhóm thấu kính bên trong ống dịch chuyển, nên thao tác đòi hỏi một ống zoom (ống đa tiêu cự) chứ không phải ống prime.\n\nKhác với [[dolly-in]], nơi máy thật sự tiến lại gần và các lớp tiền cảnh, hậu cảnh trượt qua nhau theo thị sai, zoom giữ nguyên phối cảnh: mọi lớp không gian phóng to cùng một tỉ lệ, như một bức ảnh bị kéo giãn. Vì thế khán giả đọc zoom như sự chú ý của một người quan sát đứng từ xa, chứ không phải một cơ thể di chuyển trong không gian. Zoom thật nhanh gọi là [[crash-zoom]]; zoom kết hợp với dolly chạy ngược chiều thành [[dolly-zoom]].',
  purpose: [
    'Dẫn sự chú ý: zoom in chọn ra một gương mặt hay chi tiết giữa toàn cảnh mà không cần cắt, như ánh mắt người xem tự dừng lại ở đó.',
    'Đặt nhân vật vào môi trường: zoom out từ một chi tiết ra toàn cảnh khiến nhân vật nhỏ lại, cô lập hoặc bị khung cảnh chi phối.',
    'Gợi cảm giác bị quan sát: máy đứng xa và chỉ "nhìn kỹ hơn", nên zoom tele chậm gợi ống nhòm, camera giám sát, ánh mắt kẻ rình mò.',
    'Giữ liền mạch cảnh dài: zoom cho phép đổi cỡ cảnh trong một cú máy, giữ diễn xuất và thời gian thực không bị cắt vụn.',
    'Tạo khoảng cách phê phán: phối cảnh phẳng và sự nhân tạo của zoom nhắc khán giả rằng có ai đó đang chọn khung cho họ.',
  ],
  whenToUse: [
    'Cảnh đông người hoặc bối cảnh thật không đặt được ray, cần đổi từ toàn cảnh sang trung cảnh trong một cú máy.',
    'Phim tài liệu, quan sát, giả tài liệu: người quay phản ứng với sự kiện bất ngờ bằng cách zoom tìm chi tiết.',
    'Cảnh mở đầu hoặc kết thúc cần đi từ chi tiết ra toàn cảnh, hoặc ngược lại, để nói về quan hệ giữa con người và môi trường.',
    'Câu chuyện về giám sát, nghe lén, rình rập: zoom tele từ xa trông như ống kính của kẻ theo dõi.',
    'Không nên dùng khi muốn khán giả bước vào không gian cùng nhân vật; lúc đó dolly hoặc gimbal cho chiều sâu thật hơn.',
  ],
  howTo: [
    'Chọn ống zoom phù hợp: ống cine như Angénieux Optimo 24–290mm hoặc Fujinon 25–300mm cho phim truyện; 18–80mm hay 24–70mm cho đoàn nhỏ. Ống parfocal giữ nét khi đổi tiêu cự; nhiều ống ảnh tĩnh kiểu varifocal sẽ trôi nét.',
    'Quyết định điểm đầu và điểm cuối: đánh dấu hai tiêu cự trên vòng zoom, ví dụ từ 35mm (trung cảnh) tới 105mm (cận cảnh), và canh bố cục ở cả hai đầu trước khi bấm máy.',
    'Đặt máy trên chân máy đầu dầu (fluid head) hoặc trên dolly. Ở đầu tele mọi rung động bị khuếch đại: khoá chặt chân máy, tránh chạm tay vào thân máy khi zoom.',
    'Dùng mô-tơ zoom hoặc tay điều khiển zoom có biến tốc để tăng tốc và hãm tốc mềm ở hai đầu cú máy; xoay tay trực tiếp trên vòng zoom rất dễ giật.',
    'Tính khẩu độ: nhiều ống zoom tụt sáng ở đầu tele (ramping). Đặt khẩu ở mức ống giữ được trên toàn dải, ví dụ T4 nếu ống chỉ đạt T2.8 ở đầu rộng.',
    'Kết hợp với lia hoặc tilt nhẹ để tránh cảm giác "phóng to ảnh": người quay chỉnh khung theo diễn viên ngay trong lúc zoom, như cách Altman hay Rossellini làm.',
    'Phương án ít tiền: quay 4K hoặc 6K rồi crop dần ở hậu kỳ trên khung 1080p; được khoảng 2–3× trước khi hình mất chi tiết.',
  ],
  pitfalls: [
    'Zoom tuỳ tiện, liên tục, không có lý do: kiểu "zoom băng gia đình" khiến hình trông nghiệp dư và làm người xem mệt.',
    'Dùng zoom thay dolly khi cần khán giả tiến vào không gian: hình phẳng, thiếu thị sai, cảm xúc yếu hơn hẳn.',
    'Tốc độ không đều, giật ở điểm dừng. Dùng mô-tơ zoom có biến tốc và tập trước vài lần với điểm đánh dấu.',
    'Mất nét hoặc tụt sáng giữa cú máy do ống không parfocal hoặc khẩu đổi theo tiêu cự. Kiểm tra ống ở cả hai đầu dải trước khi quay.',
    'Rung hình ở đầu tele vì chân máy yếu hoặc gió; dùng chân máy nặng, bao cát và tránh chạm tay vào thân máy.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Ống zoom cine parfocal, mô-tơ hoặc tay điều khiển zoom, chân máy đầu dầu' },
    { label: 'Dải zoom thường gặp', value: '3×–12×, ví dụ 18–80mm, 25–250mm, 24–290mm' },
    { label: 'Tốc độ', value: 'Zoom chậm 10–60 giây; zoom thường 2–5 giây' },
    { label: 'Khẩu độ', value: 'Đặt theo khẩu tối đa ở đầu tele để tránh tụt sáng' },
  ],
  variants: [
    {
      name: 'Zoom in và zoom out',
      text: 'Zoom in thu hẹp khung để nhấn chủ thể; zoom out nới khung để đặt chủ thể vào bối cảnh. Hướng zoom quyết định cảm giác tập trung hay buông lơi.',
    },
    {
      name: 'Zoom chậm',
      text: 'Kéo dài hàng chục giây, gần như không nhận ra. Kubrick dùng trong Barry Lyndon để đi từ chi tiết ra cả bức tranh; phim kinh dị dùng để gây bất an âm thầm.',
    },
    {
      name: 'Zoom quan sát, tài liệu',
      text: 'Người quay zoom tìm chi tiết ngay khi sự kiện diễn ra, kèm chỉnh khung vội. Đây là ngôn ngữ của phim tài liệu, truyền hình trực tiếp và mockumentary như The Office.',
    },
    {
      name: 'Zoom kết hợp chuyển động',
      text: 'Zoom cùng lúc với lia, tilt hoặc dolly để giấu sự nhân tạo của zoom. Khi dolly và zoom đi ngược chiều nhau, cú máy thành dolly zoom.',
    },
    {
      name: 'Crash zoom',
      text: 'Zoom cực nhanh trong vài khung hình để gây giật mình, nhấn nhịp hoặc gây cười; gắn với phim võ thuật Hong Kong và phim khai thác thập niên 1970.',
    },
  ],
  examples: [
    {
      film: 'The Rise of Louis XIV',
      year: 1966,
      director: 'Roberto Rossellini',
      scene:
        'Các nghi lễ và cuộc bàn bạc trong triều đình ở Versailles được quay bằng những cú máy dài, ít góc đối. Ống zoom Pancinor, do Rossellini tự điều khiển từ xa bằng một bộ mô-tơ, thu hẹp hoặc nới khung theo nhân vật thay cho cú cắt.',
      why: 'Zoom giữ nguyên thời gian thực của nghi lễ, để khán giả quan sát quyền lực vận hành qua từng thủ tục như một nhà sử học, thay vì bị kịch tính hoá bằng dựng phim.',
    },
    {
      film: 'McCabe & Mrs. Miller',
      year: 1971,
      director: 'Robert Altman',
      craft: 'Quay phim: Vilmos Zsigmond',
      scene:
        'Trong quán rượu và những con đường lầy lội của thị trấn mỏ Presbyterian Church, máy liên tục zoom chậm và lia nhẹ, nhặt ra một gương mặt giữa đám đông trong lúc lời thoại chồng lên nhau.',
      why: 'Zoom cho phép Altman không chỉ định trước ai là trung tâm: khán giả nghe lỏm, nhìn lướt như một người đứng trong quán, và cả thị trấn trở thành một nhân vật tập thể.',
    },
    {
      film: 'The Conversation',
      year: 1974,
      director: 'Francis Ford Coppola',
      scene:
        'Cảnh mở đầu: từ trên cao nhìn xuống quảng trường Union Square ở San Francisco giữa trưa, máy zoom rất chậm vào đám đông, dần tìm ra một cặp đôi đang bị đội của Harry Caul nghe lén.',
      why: 'Cú zoom tele từ xa chính là ánh mắt của kẻ theo dõi. Ngay từ khung hình đầu tiên, khán giả bị đặt vào vị trí người giám sát, đúng với câu hỏi đạo đức của cả bộ phim.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Nhiều cảnh mở đầu bằng một chi tiết, một nhân vật hay một nhóm nhỏ, rồi zoom lùi rất chậm cho tới khi lộ ra toàn cảnh đồng quê hoặc phòng khách được bố cục như tranh sơn dầu thế kỷ 18.',
      why: 'Zoom out biến con người thành chi tiết trong một bức tranh lớn, nhấn khoảng cách mỉa mai của người kể chuyện và sự nhỏ bé của Barry trước trật tự xã hội mà anh cố leo lên.',
    },
    {
      film: 'Tale of Cinema',
      year: 2005,
      director: 'Hong Sang-soo',
      scene:
        'Bộ phim đầu tiên Hong dùng zoom. Trong những cảnh dài, máy đứng yên ở cỡ trung, rồi đột ngột zoom vào gương mặt một nhân vật giữa cuộc trò chuyện thay vì cắt sang cận cảnh.',
      why: 'Cú zoom hơi vụng có chủ ý vừa giữ cảnh dài liền mạch vừa tạo một khoảng cách mỉa mai với nhân vật. Từ đây zoom trở thành chữ ký trong gần như mọi phim sau của Hong.',
    },
  ],
  history:
    'Ống kính đổi tiêu cự mà vẫn giữ nét được Clile C. Allen cấp bằng sáng chế năm 1902, và cảnh mở đầu phim It (1927) với Clara Bow thường được nhắc là một trong những cú zoom sớm trên màn ảnh. Năm 1932, Bell & Howell cùng Cooke đưa ra ống Varo 40–120mm cho máy 35mm. Nhưng ống zoom thời đó tối, nặng và kém nét, nên Hollywood cổ điển gần như chỉ dùng ống prime và di chuyển máy bằng dolly, cần cẩu.\n\nBước ngoặt đến sau Thế chiến II. Khoảng năm 1950, Roger Cuvillier thiết kế ống Pan-Cinor cho hãng SOM-Berthiot; năm 1956, Pierre Angénieux giải bài toán giữ nét khi zoom bằng cơ cấu bù trừ cơ khí, rồi làm ra các ống tỉ lệ 10:1 (12–120mm cho 16mm, 25–250mm cho 35mm) và được Viện Hàn lâm trao giải kỹ thuật năm 1964. Truyền hình và phim tài liệu đón nhận zoom trước, vì nó cho phép một người quay đổi cỡ cảnh mà không cần ray.\n\nTừ giữa thập niên 1960 đến giữa thập niên 1970 là thời hoàng kim của zoom: Rossellini dùng nó cho các phim lịch sử truyền hình, phim võ hiệp Hong Kong dùng zoom nhanh để nhấn đòn, Robert Altman cho máy zoom và lia không ngừng, còn [[stanley-kubrick|Kubrick]] dựng cả Barry Lyndon trên những cú zoom lùi chậm. Sự lạm dụng trong phim thương mại và truyền hình khiến zoom bị coi là rẻ tiền từ cuối thập niên 1970; nhiều quay phim chỉ còn dùng ống zoom như một ống đổi tiêu cự tiện lợi giữa các cú máy.\n\nTừ những năm 2000, zoom trở lại như một lựa chọn có ý thức: mockumentary như The Office dùng zoom tài liệu để gây cười, Hong Sang-soo biến zoom thành chữ ký từ Tale of Cinema (2005), còn [[quentin-tarantino|Quentin Tarantino]] hay [[wes-anderson|Wes Anderson]] dùng lại zoom như một trích dẫn điện ảnh thập niên 1970.',
  milestones: [
    { year: '1902', text: 'Clile C. Allen được cấp bằng sáng chế cho ống kính đổi tiêu cự mà vẫn giữ nét, thường coi là ống zoom thực thụ đầu tiên.' },
    { year: '1927', text: 'Cảnh mở đầu It (Clara Bow) thường được nhắc là một trong những cú zoom sớm trong phim truyện.' },
    { year: '1932', text: 'Bell & Howell và Cooke sản xuất ống Varo 40–120mm, ống zoom công nghiệp đầu tiên cho máy 35mm.' },
    { year: '1956', text: 'Pierre Angénieux đưa ra cơ cấu bù trừ cơ khí, giữ nét chính xác trong lúc zoom.' },
    { year: '1964', text: 'Angénieux nhận giải kỹ thuật của Viện Hàn lâm cho các ống zoom 10:1, mở đường cho làn sóng zoom trong phim truyện.' },
    { year: '1975', text: 'Barry Lyndon biến zoom lùi chậm thành nguyên tắc tạo hình cho cả bộ phim.' },
    { year: '2005', text: 'Hong Sang-soo bắt đầu dùng zoom trong Tale of Cinema, mở đầu một chữ ký kéo dài suốt sự nghiệp.' },
  ],
  artistry:
    'Zoom là kỹ thuật bị coi thường lâu nhất trong ngữ pháp chuyển động máy. Nhiều quay phim cổ điển chê nó giả vì không có thị sai: cơ thể con người chỉ tiến lại gần chứ không phóng to được. Nhưng chính sự nhân tạo ấy là giá trị. Zoom không mô phỏng một người bước vào cảnh mà mô phỏng sự chú ý, một ánh nhìn có chủ đích từ xa, nên nó gắn tự nhiên với các chủ đề quan sát, giám sát và khoảng cách phê phán.\n\nNhững người dùng zoom hay nhất đều biến nó thành tư tưởng chứ không phải tiện ích: Rossellini dùng nó để quan sát lịch sử, Altman để dân chủ hoá khung hình giữa đám đông, Kubrick để biến người thành tranh, Hong Sang-soo để chêm một nụ cười mỉa vào giữa cảnh tình cảm. Zoom thành sáo khi nó chỉ là cách lười để phóng to mà không dời máy, hoặc khi dùng liên tục không theo quy tắc nào. Một cú zoom tốt luôn trả lời được câu hỏi: ai đang nhìn, và vì sao đúng lúc này họ nhìn kỹ hơn.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 2 },
  moods: ['objectivity', 'revelation', 'isolation', 'unease'],
  related: [
    { id: 'dolly-in', note: 'Cùng làm chủ thể lớn dần nhưng máy thật sự tiến vào, có thị sai và chiều sâu; zoom giữ nguyên phối cảnh.' },
    { id: 'crash-zoom', note: 'Phiên bản cực nhanh của zoom, dùng để giật mình, nhấn nhịp hoặc gây cười.' },
    { id: 'dolly-zoom', note: 'Zoom kết hợp dolly ngược chiều để bẻ cong phối cảnh trong khi giữ nguyên cỡ chủ thể.' },
    { id: 'telephoto-lens', note: 'Đầu tele của ống zoom: nén không gian và khuếch đại rung.' },
    { id: 'prime-vs-zoom', note: 'Chọn ống một tiêu cự hay ống zoom quyết định có thể zoom trong cú máy hay không.' },
    { id: 'long-take', note: 'Zoom cho phép đổi cỡ cảnh trong một cú máy dài mà không cần cắt, như cách của Rossellini và Hong Sang-soo.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Lịch sử kỹ thuật ống zoom và cách dùng zoom qua các thời kỳ.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Zoom lens', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Zoom_lens' },
  ],
} satisfies Technique;
