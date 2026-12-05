import type { Technique } from '../../types';

export default {
  id: 'practical-lighting',
  category: 'lighting',
  name: 'Practical Lighting',
  nameVi: 'Đèn trong khung hình',
  aliases: ['Practicals', 'Practical light', 'Đèn practical', 'Đèn đạo cụ', 'Nguồn sáng thực cảnh'],
  tagline: 'Chiếc đèn bàn, ngọn nến hay biển neon nằm ngay trong khung, vừa là đạo cụ vừa thật sự chiếu sáng cảnh phim.',
  definition:
    'Practical là bất kỳ nguồn sáng nào xuất hiện trong khung hình như một phần của bối cảnh: đèn bàn, đèn trần, nến, đèn dầu, biển neon, màn hình tivi, đèn pha ô tô, tủ lạnh mở cửa. Practical lighting là lối chiếu sáng để chính những nguồn đó làm việc thật, tức rọi sáng gương mặt và không gian, thay vì chỉ đứng làm cảnh trong khi đèn điện ảnh ngoài khung gánh hết.\n\nKỹ thuật này nằm giữa hai khái niệm gần nó. [[natural-light|Ánh sáng tự nhiên]] dùng những gì có sẵn, còn practical được chọn, đặt và chỉnh cường độ có chủ đích. [[motivated-lighting]] dùng đèn ngoài khung giả làm một nguồn hợp lý; practical chính là nguồn hợp lý ấy, nhìn thấy được. Trên thực tế hai lối thường đi cùng nhau: chiếc đèn bàn trong khung đặt ra logic, một đèn nhỏ giấu ngoài khung bồi thêm cho gương mặt.',
  purpose: [
    'Tạo cảm giác thật: khán giả thấy nguồn sáng và thấy ánh sáng rơi đúng từ đó, nên tin vào không gian mà không cần nghĩ.',
    'Giải phóng máy quay và diễn viên: khi đèn nằm trong bối cảnh, máy có thể xoay 360°, quay cú dài, diễn viên đi lại tự do mà không lộ chân đèn.',
    'Dựng không khí bằng những vũng sáng: mỗi practical tạo một vùng sáng nhỏ giữa bóng tối, cho khung hình chiều sâu và cho cảnh đêm vẻ ấm cúng, riêng tư hoặc cô quạnh.',
    'Kể chuyện bằng đạo cụ: nhân vật bật đèn, thổi nến, mở tủ lạnh, châm thuốc là ánh sáng thay đổi theo hành động, một cách chuyển trạng thái cảnh ngay trong khung.',
    'Định màu và thời đại: nến và đèn dầu cho thế kỷ 18, bóng sợi đốt vàng cho căn hộ cũ, neon và huỳnh quang cho đô thị đêm.',
  ],
  whenToUse: [
    'Nội cảnh đêm: phòng ngủ, quán bar, bàn ăn, văn phòng sau giờ làm.',
    'Cú máy dài hoặc máy cầm tay di chuyển khắp phòng, nơi không còn chỗ giấu đèn.',
    'Phim cổ trang muốn tái hiện thế giới trước khi có điện.',
    'Dự án ít tiền, ít người: vài bóng đèn tốt thay cho cả xe thiết bị.',
    'Không nên trông cậy hoàn toàn vào practical khi cảnh cần gương mặt rõ, đẹp kiểu quảng cáo; ánh sáng từ đèn bàn thường thấp, gắt và đổi theo từng bước chân diễn viên.',
  ],
  howTo: [
    'Làm việc với thiết kế mỹ thuật từ khâu chuẩn bị: quyết định loại đèn, vị trí và chụp đèn theo blocking. Practical nên cách mặt diễn viên 0,5–1,5 m và nằm phía sau hoặc bên cạnh họ so với máy, để ánh sáng nặn khối chứ không dội phẳng.',
    'Thay bóng: dùng bóng sợi đốt 25–60 W hoặc bóng LED có CRI từ 95 trở lên, 2700–3200K, tất cả cắm qua dimmer. Kiểm tra LED với tốc độ màn trập đang dùng để tránh nhấp nháy và sọc ngang.',
    'Đặt phơi sáng theo gương mặt: máy ở EI 800–1600, ống kính T1.4–T2.8. Chỉnh dimmer để chụp đèn sáng hơn da mặt khoảng 2–3 stop; nhìn waveform hoặc false color, chụp đèn không được chạm ngưỡng cháy.',
    'Xử lý chụp đèn: lót giấy diffusion (như 216) hoặc gel ND vào nửa chụp hướng về máy, để mặt đèn phía ống kính dịu xuống còn mặt hướng về diễn viên vẫn sáng. Bóng trần lộ trong khung có thể xịt mờ hoặc che bằng băng đen ở phía máy.',
    'Bồi sáng: giấu một nguồn nhỏ ngoài khung, cùng hướng và cùng màu với practical (ống LED, panel nhỏ qua diffusion, đèn lồng giấy), nâng gương mặt lên 0,5–1 stop. Khán giả sẽ tin đó là ánh sáng của chiếc đèn trong khung.',
    'Giữ tương phản: dựng negative fill ở phía đối diện và dùng flag cắt ánh sáng tràn lên tường. Căn phòng có ba bốn vũng sáng tách bạch đẹp hơn một căn phòng sáng đều.',
    'Với nến: dùng nến hai hoặc ba bấc để ngọn lửa lớn hơn, đặt nhiều cây gần mặt, mở khẩu T1.3–T2 ở EI 1600–3200. Có thể giấu thêm dải LED lập loè màu 1800–2000K.',
    'Ít tiền: đèn bàn và đèn sàn gia dụng, dây đèn trang trí, đèn lồng giấy, màn hình laptop, điện thoại. Đổi bóng mạnh hơn, thêm dimmer rời và dời đèn theo từng cỡ cảnh.',
  ],
  pitfalls: [
    'Chụp đèn cháy trắng trong khi mặt diễn viên thiếu sáng: mắt khán giả bị kéo về chiếc đèn. Hạ dimmer, lót ND trong chụp và bồi sáng cho mặt bằng nguồn giấu.',
    'Đèn có trong khung nhưng không chiếu gì: ánh sáng trên mặt đến từ hướng khác hoặc có màu khác với practical, logic của cảnh gãy ngay.',
    'Lẫn màu ngoài ý muốn: bóng LED rẻ ám xanh lục, huỳnh quang lệch màu, mỗi đèn một nhiệt độ màu. Thống nhất bóng cho cả bối cảnh hoặc cố ý chọn độ lệch.',
    'Nhấp nháy và sọc ngang do bóng LED hoặc dimmer rẻ, thường chỉ lộ khi xem lại. Quay thử và soi kỹ trước khi diễn viên vào.',
    'Sai liên tục: mức dimmer và vị trí đèn đổi giữa các cú máy. Ghi lại mức sáng từng đèn và chụp ảnh bối cảnh sau mỗi thiết lập.',
  ],
  specs: [
    { label: 'Bóng đèn', value: 'Sợi đốt 25–60 W hoặc LED CRI ≥ 95, 2700–3200K, qua dimmer' },
    { label: 'Chụp đèn so với da mặt', value: 'Sáng hơn khoảng 2–3 stop, không cháy' },
    { label: 'Máy và ống kính', value: 'EI 800–3200, ống prime T1.3–T2.8' },
    { label: 'Khoảng cách đèn tới mặt', value: '0,5–1,5 m' },
    { label: 'Dụng cụ', value: 'Dimmer, gel ND, diffusion 216, negative fill, ống LED giấu' },
  ],
  variants: [
    {
      name: 'Practical làm key',
      text: 'Nguồn trong khung là ánh sáng chính trên gương mặt, không bồi thêm. Cần máy nhạy sáng, ống kính khẩu lớn và blocking bám sát nguồn.',
    },
    {
      name: 'Practical được bồi sáng',
      text: 'Lối phổ biến nhất: đèn trong khung đặt ra hướng và màu, một nguồn giấu ngoài khung nâng mức sáng trên mặt.',
    },
    {
      name: 'Lửa và nến',
      text: 'Nến, đèn dầu, lò sưởi, đuốc. Ánh sáng ấm, yếu, lập loè; biểu tượng của lối này là các cảnh đánh bài trong Barry Lyndon.',
    },
    {
      name: 'Neon, huỳnh quang, màn hình',
      text: 'Nguồn đô thị có màu sẵn, vừa chiếu sáng vừa nhuộm màu cảnh. Đây là chỗ practical giao với ánh sáng màu.',
    },
    {
      name: 'Đèn xây vào bối cảnh',
      text: 'Mảng sáng, dải LED, trần sáng do tổ mỹ thuật dựng sẵn trong bối cảnh, như các nội thất của 2001: A Space Odyssey.',
    },
  ],
  examples: [
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Geoffrey Unsworth',
      scene:
        'Phi hành gia Bowman bước vào căn phòng kiểu Louis XVI ở cuối hành trình. Toàn bộ ánh sáng hắt lên từ mặt sàn gồm những ô trắng phát sáng, không có ngọn đèn điện ảnh nào trong tầm nhìn.',
      why: 'Nguồn sáng là một phần của kiến trúc nên căn phòng vừa có thật vừa phi tự nhiên: ánh sáng đến từ dưới chân, không đổ bóng quen thuộc. Kubrick thử ở đây lối chiếu sáng bằng chính bối cảnh mà ông đẩy tới cùng trong Barry Lyndon.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Các cảnh đánh bài và dạ tiệc ban đêm: những gương mặt phấn trắng ngồi quanh bàn, chỉ được chiếu bằng các chùm nến đặt trên bàn và treo trên giá.',
      why: 'Kubrick quay bằng ống Zeiss Planar 50mm f/0.7, loại ống vốn chế tạo cho NASA, gắn trên máy Mitchell BNC cải tiến, không dùng đèn điện. Hình ảnh mềm, vàng, độ nét rất mỏng buộc diễn viên gần như ngồi yên, cho cảnh phim vẻ tĩnh của tranh sơn dầu thế kỷ 18.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        'Căn phòng trọ, hành lang hẹp và văn phòng toà soạn hầu như lúc nào cũng có một chiếc đèn bàn chụp vải hoặc đèn tường nằm trong khung, toả vũng sáng vàng quanh Chow Mo-wan và Su Li-zhen.',
      why: 'Những vũng sáng nhỏ thu hẹp không gian vốn đã chật, để phần còn lại của khung chìm trong bóng tối. Hai nhân vật như bị nhốt trong từng quầng đèn riêng, gần nhau mà không chạm được.',
    },
    {
      film: 'The Assassination of Jesse James by the Coward Robert Ford',
      year: 2007,
      director: 'Andrew Dominik',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'Vụ cướp tàu đêm ở Blue Cut. Băng cướp đứng chờ giữa rừng với những chiếc đèn bão cầm tay; ngọn đèn pha đầu máy xuyên qua hàng cây và khói, lớn dần cho tới khi con tàu dừng trước mặt Jesse.',
      why: 'Mọi ánh sáng đều có nguồn nhìn thấy trong khung, nên bóng tối quanh đó đen thật sự. Đoàn tàu hiện ra như một sinh vật phát sáng, và những gương mặt chỉ lộ từng phần dưới đèn bão giữ nguyên vẻ bí hiểm của huyền thoại.',
    },
    {
      film: 'Birdman',
      year: 2014,
      director: 'Alejandro G. Iñárritu',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Máy quay bám Riggan qua phòng hoá trang, hành lang hậu trường và sân khấu nhà hát St. James như trong một cú máy liền. Bóng tròn quanh gương, tuýp huỳnh quang hành lang và đèn sân khấu lần lượt chiếu sáng anh.',
      why: 'Máy nhìn thấy mọi hướng nên không còn chỗ đặt đèn ngoài khung; ánh sáng phải nằm sẵn trong bối cảnh và đổi theo từng không gian. Chính sự thay đổi chất sáng ấy đánh dấu ranh giới giữa hậu trường tù túng và sân khấu.',
    },
  ],
  history:
    'Chữ "practical" đến từ sân khấu, nơi nó chỉ đạo cụ hoạt động được thật chứ không chỉ để nhìn. Trong phần lớn lịch sử điện ảnh, đèn trong khung hầu như không chiếu sáng được gì: phim nhựa quá kém nhạy, chiếc đèn bàn chỉ là đạo cụ còn ánh sáng trên mặt diễn viên đến từ đèn hồ quang và Fresnel ngoài khung, được sắp sao cho có vẻ phát ra từ chiếc đèn ấy.\n\nThay đổi đến cùng phim âm bản nhạy hơn và ống kính khẩu lớn của thập niên 1960–1970. [[stanley-kubrick|Stanley Kubrick]], vốn xuất thân nhiếp ảnh gia, theo đuổi lối này quyết liệt nhất: nội thất tự phát sáng trong 2001: A Space Odyssey (1968), rồi các cảnh nến của Barry Lyndon (1975), quay bằng ống Zeiss Planar 50mm f/0.7 và phim tráng đẩy thêm một stop. Đến Eyes Wide Shut (1999), ông chiếu sáng nhiều cảnh bằng dây đèn Giáng sinh và đèn bàn, đẩy phim hai stop.\n\nMáy quay kỹ thuật số hoàn tất bước chuyển. Collateral (2004) dùng máy HD để ghi lại ánh đèn thành phố Los Angeles ban đêm; ARRI Alexa (2010) với độ nhạy gốc EI 800 khiến việc lấy đèn bàn làm key thành chuyện thường ngày. Bóng LED đổi màu, chỉnh cường độ từ xa cho phép tổ ánh sáng và tổ mỹ thuật thiết kế đèn như một phần bối cảnh, điều kiện để có những phim quay cú dài 360° như Birdman (2014).',
  milestones: [
    { year: '1968', text: '2001: A Space Odyssey chiếu sáng nhiều bối cảnh bằng mảng sáng xây sẵn trong nội thất.' },
    { year: '1975', text: 'Barry Lyndon quay cảnh đêm chỉ bằng ánh nến với ống Zeiss Planar 50mm f/0.7 chế tạo cho NASA.' },
    { year: '1999', text: 'Eyes Wide Shut dùng dây đèn Giáng sinh và đèn bàn làm nguồn sáng chính, phim đẩy hai stop.' },
    { year: '2004', text: 'Collateral quay phần lớn bằng máy HD để bắt ánh sáng có sẵn của Los Angeles ban đêm.' },
    { year: '2010', text: 'ARRI Alexa ra mắt với độ nhạy gốc EI 800, practical đủ sức làm key trong sản xuất thông thường.' },
    { year: '2014', text: 'Birdman chiếu sáng gần như hoàn toàn bằng đèn nằm trong bối cảnh để phục vụ các cú máy dài.' },
  ],
  artistry:
    'Practical lighting thay đổi quan hệ giữa quay phim và thiết kế mỹ thuật: ánh sáng không còn được thêm vào một bối cảnh đã xong mà được thiết kế cùng nó. Kết quả, khi làm tốt, là thứ ánh sáng khán giả không nhận ra là ánh sáng điện ảnh. Barry Lyndon vẫn là cột mốc được nhắc nhiều nhất, không chỉ vì kỳ tích kỹ thuật mà vì ánh nến thật cho ra một chất hình khó giả: mềm, ấm, chập chờn theo hơi thở diễn viên.\n\nGiới hạn của nó là sự kiểm soát. Đèn bàn nằm thấp, rọi từ dưới hoặc ngang lên, không nịnh gương mặt; ánh sáng giảm rất nhanh theo khoảng cách nên diễn viên bước một bước là mất sáng. Lối này cũng dễ thành mốt: khung hình rải đầy đèn sợi tóc, dây đèn và neon chỉ để tạo đốm bokeh, không nguồn nào thật sự kể điều gì. Những người dùng giỏi như [[roger-deakins|Roger Deakins]] vẫn thường bồi thêm ánh sáng giấu ngoài khung và coi practical là điểm xuất phát của logic chứ không phải một lời thề kiêng đèn.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['realism', 'intimacy', 'nostalgia', 'calm', 'romance'],
  related: [
    { id: 'motivated-lighting', note: 'Practical cho thấy nguồn; motivated lighting dùng đèn ngoài khung giả làm nguồn đó. Hai lối gần như luôn đi cặp.' },
    { id: 'natural-light', note: 'Cùng tinh thần dùng nguồn có thật, nhưng practical được chọn, đặt và chỉnh có chủ đích.' },
    { id: 'low-key-lighting', note: 'Vài practical yếu trong phòng tối tự cho ra hình ảnh low-key với những vũng sáng tách biệt.' },
    { id: 'colored-lighting', note: 'Neon, đèn tín hiệu, màn hình là practical có màu, nguồn gốc hợp lý nhất cho ánh sáng màu.' },
    { id: 'color-temperature', note: 'Mỗi loại bóng có một nhiệt độ màu; trộn hay thống nhất chúng là quyết định thẩm mỹ.' },
    { id: 'bokeh', note: 'Practical ở hậu cảnh ngoài vùng nét thành các đốm sáng tròn, lý do người ta hay rải đèn nhỏ sau lưng nhân vật.' },
    { id: 'long-take', note: 'Cú máy dài xoay nhiều hướng buộc ánh sáng phải nằm sẵn trong bối cảnh.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Stanley Kubrick: A Life in Pictures', author: 'Jan Harlan', year: 2001, kind: 'film', note: 'Phim tài liệu về sự nghiệp Kubrick, có phần về cách quay Barry Lyndon.' },
    { title: 'Carl Zeiss Planar 50mm f/0.7', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Carl_Zeiss_Planar_50mm_f/0.7', note: 'Ống kính dùng cho các cảnh nến của Barry Lyndon.' },
    { title: 'Barry Lyndon', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Barry_Lyndon' },
  ],
} satisfies Technique;
