import type { Technique } from '../../types';

export default {
  id: 'center-framing',
  category: 'composition',
  name: 'Center Framing',
  nameVi: 'Bố cục trung tâm',
  aliases: ['Central framing', 'Symmetrical composition', 'Bố cục đối xứng', 'Bố cục chính giữa', 'Crosshair framing'],
  tagline: 'Chủ thể đứng đúng trục dọc của khung, hai nửa trái phải soi gương nhau hoặc cùng lùi lại nhường chỗ cho nó.',
  definition:
    'Bố cục trung tâm đặt chủ thể lên trục dọc chính giữa khung hình. Ở dạng chặt nhất, nó đi cùng đối xứng: kiến trúc, đạo cụ và nhân vật phụ hai bên cân nhau như soi gương, máy đặt vuông góc với hậu cảnh và nhìn thẳng. Ở dạng lỏng hơn, chỉ cần điểm đáng chú ý nhất (gương mặt, đôi mắt, khẩu súng) luôn nằm giữa khung, còn hai bên có thể lộn xộn.\n\nKhác với [[rule-of-thirds]], vốn tạo cân bằng bằng cách lệch tâm và dùng đối trọng, bố cục trung tâm tạo cân bằng tuyệt đối và tĩnh. Chính sự tĩnh ấy khiến nó mang nhiều sắc thái trái ngược tuỳ ngữ cảnh: trang nghiêm, quyền lực, lạnh lẽo, hài hước kiểu búp bê, hoặc đơn giản là dễ theo dõi khi cảnh hành động được dựng rất nhanh.',
  purpose: [
    'Tạo trang trọng và quyền uy: trục đối xứng là ngôn ngữ của đền đài, ngai vàng và nghi lễ, nhân vật đứng trên trục ấy mượn luôn sức nặng của nó.',
    'Gây bất an bằng trật tự quá mức: khi mọi thứ cân đến từng xăng-ti-mét, thế giới trông như bị một ý chí vô hình sắp đặt, cảm giác mà Kubrick khai thác triệt để.',
    'Đối diện trực tiếp: gương mặt giữa khung nhìn gần thẳng vào ống kính đặt khán giả vào vị trí người bị nhìn, không còn chỗ lùi.',
    'Giữ mắt khán giả tại chỗ khi dựng nhanh: nếu điểm chú ý của mọi cú máy đều ở giữa, mắt không phải dò tìm sau mỗi cú cắt và hành động vẫn đọc được ở nhịp rất cao.',
    'Tạo chất hài khô và chất truyện tranh: nhân vật đứng thẳng, giữa khung, trong một thế giới ngăn nắp như mô hình, buồn cười ngay cả khi chưa làm gì.',
  ],
  whenToUse: [
    'Cảnh nghi lễ, phán xử, lên ngôi, hoặc khi một nhân vật nắm toàn quyền với không gian quanh mình.',
    'Hành lang, cổng vòm, cầu, nhà thờ, mọi kiến trúc có trục đối xứng sẵn. Kết hợp với [[one-point-perspective]] để tăng chiều sâu.',
    'Chuỗi hành động dựng nhanh dưới 2 giây mỗi cú: khoá điểm chú ý ở giữa để khán giả không lạc.',
    'Khoảnh khắc nhân vật nói thẳng với khán giả hoặc đối mặt một lựa chọn không thể né.',
    'Không nên dùng cho cảnh thoại thông thường cần cảm giác tự nhiên: hai người cùng ở giữa khung trong hai cú đảo máy sẽ như đang nói với khán giả chứ không nói với nhau, trừ khi đó là ý đồ.',
  ],
  howTo: [
    'Tìm trục của bối cảnh trước khi đặt máy: đường giữa hành lang, tâm cửa, mạch gạch lát nền. Đo từ hai tường vào và đánh dấu tâm bằng băng dính trên sàn.',
    'Đặt máy đúng trên trục, cân thuỷ cả hai chiều, không pan lệch dù chỉ 1–2 độ. Sai lệch nhỏ lộ rất rõ ở các đường thẳng sát mép khung.',
    'Chọn tiêu cự theo ý đồ: 18–27mm để các đường tường chạy về giữa và không gian nuốt lấy nhân vật, 40–50mm khi muốn mặt phẳng hậu cảnh phẳng như phông sân khấu.',
    'Đặt điểm đứng của diễn viên trên trục, sống mũi trùng tâm khung. Trên monitor bật dấu chữ thập trung tâm thay cho lưới một phần ba.',
    'Dọn hai bên cho cân: đạo cụ, đèn thực tế, diễn viên quần chúng xếp theo cặp. Muốn bớt cứng, giữ kiến trúc đối xứng nhưng cho một chi tiết lệch.',
    'Nếu máy chuyển động, đi thẳng trên trục (dolly, Steadicam tiến hoặc lùi) hoặc trượt ngang vuông góc với trục. Lia chéo sẽ phá đối xứng ngay.',
    'Với chuỗi hành động, thống nhất với operator và dựng phim một điểm ngắm chung cho mọi cú máy. Quay dư khung để hậu kỳ có thể dịch tâm lại vài phần trăm.',
    'Phương án ít tiền: chân máy có bọt thuỷ, thước dây và một cuộn băng dính đủ để tìm trục. Sửa nghiêng và lệch tâm nhỏ bằng crop ở hậu kỳ.',
  ],
  pitfalls: [
    'Gần đối xứng: lệch vài xăng-ti-mét hoặc nghiêng nửa độ trông như lỗi chứ không như phong cách. Hoặc cân tuyệt đối, hoặc lệch hẳn.',
    'Lạm dụng thành công thức: phim nào cũng đối xứng như Wes Anderson thì chỉ còn là bắt chước. Đối xứng cần lý do từ nhân vật hoặc thế giới của phim.',
    'Khung chết: chủ thể giữa khung, hậu cảnh phẳng, không có lớp tiền cảnh hay đường dẫn. Thêm chiều sâu hoặc chuyển động trên trục để khung có sức sống.',
    'Headroom thừa do thói quen đặt mặt đúng tâm cả chiều dọc. Ở cận cảnh, mắt nên nằm trên tâm khung một chút, trục dọc mới là thứ cần khoá.',
    'Quên bản crop: khung đối xứng 2.39:1 dễ vỡ khi cắt sang 16:9 hoặc 9:16 nếu không giữ tâm cố định.',
  ],
  specs: [
    { label: 'Vị trí máy', value: 'Trên trục đối xứng của bối cảnh, vuông góc với hậu cảnh' },
    { label: 'Ống kính', value: '18–27mm cho hành lang sâu; 40–50mm cho hậu cảnh phẳng' },
    { label: 'Dung sai', value: 'Cân thuỷ hai chiều, lệch dưới 1 độ' },
    { label: 'Frame guide', value: 'Dấu chữ thập trung tâm (center cross)' },
    { label: 'Chuyển động hợp', value: 'Dolly hoặc Steadicam dọc trục, trượt ngang vuông góc' },
  ],
  variants: [
    {
      name: 'Đối xứng gương',
      text: 'Hai nửa khung giống nhau gần tuyệt đối, chủ thể trên trục. Kiểu của Kubrick và Wes Anderson, thường đi với máy đặt chính diện và kiến trúc có trục rõ.',
    },
    {
      name: 'Trung tâm không đối xứng',
      text: 'Chủ thể ở giữa nhưng hai bên khác nhau. Giữ được sự trực diện mà không cứng, hay gặp ở cận cảnh nhìn thẳng ống kính.',
    },
    {
      name: 'Điểm chú ý trung tâm',
      text: 'Cách Mad Max: Fury Road dùng: không cần khung cân, chỉ cần thứ quan trọng nhất của mỗi cú máy nằm ở tâm để mắt khán giả đứng yên qua các cú cắt.',
    },
    {
      name: 'Hai nhân vật đối xứng qua trục',
      text: 'Không ai ở giữa, hai người đứng cách đều tâm khung. Trục giữa trở thành ranh giới hoặc mối quan hệ giữa họ.',
    },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujirō Ozu',
      craft: 'Quay phim: Yūharu Atsuta',
      scene:
        'Trong các cảnh trò chuyện, Ozu quay từng người gần như chính diện, đặt họ giữa khung và cho họ nhìn sát ống kính, máy thấp ngang tầm người ngồi trên chiếu.',
      why: 'Mỗi nhân vật được trao trọn một khung hình cân đối và bình đẳng. Khán giả ngồi vào chỗ người nghe, cảm nhận sự lễ độ lẫn khoảng cách giữa cha mẹ và con cái.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott; Steadicam: Garrett Brown',
      scene:
        'Danny đạp xe ba bánh rẽ vào một hành lang và thấy hai chị em sinh đôi đứng ngay giữa, cuối hành lang, hai bức tường dán giấy hoa chạy đối xứng về phía họ.',
      why: 'Đối xứng hoàn hảo cho thấy khách sạn có trật tự riêng và đang chờ cậu bé. Không có gì lao tới, nỗi sợ đến từ việc khung hình quá ngay ngắn.',
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Quay phim: Tak Fujimoto',
      scene:
        'Ở các lần Clarice gặp Hannibal Lecter, hai người được quay cận, mặt giữa khung và nhìn thẳng vào ống kính thay vì nhìn lệch sang bên như cảnh thoại thông thường.',
      why: 'Khán giả bị Lecter nhìn xuyên qua đúng như Clarice. Bố cục trung tâm biến cuộc thẩm vấn thành sự xâm nhập mà người xem không né được.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Quay phim: Robert Yeoman',
      scene:
        'Mặt tiền khách sạn màu hồng, sảnh lễ tân và các hành lang đều được quay chính diện, M. Gustave và Zero đứng trên trục giữa của những khung hình cân như mặt đồng hồ.',
      why: 'Thế giới ngăn nắp như hộp bánh phản ánh nhân vật coi phép tắc là lẽ sống. Khi bạo lực của lịch sử tràn vào, sự cân đối ấy khiến mất mát rõ hơn.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Quay phim: John Seale; Dựng phim: Margaret Sixel',
      scene:
        'Suốt các màn rượt đuổi trên sa mạc, gương mặt Furiosa, vô lăng, mũi lao hay chiếc xe đang lật luôn nằm gần đúng tâm khung, cú máy nào cũng vậy.',
      why: 'Phim có khoảng 2.700 cú cắt. Vì điểm chú ý không đổi chỗ, mắt khán giả không phải tìm lại sau mỗi cú cắt, hành động dồn dập mà vẫn rành mạch.',
    },
  ],
  history:
    'Đặt chủ thể giữa khung là cách bố cục lâu đời nhất của điện ảnh. Những phim đầu tiên của anh em Lumière và Georges Méliès quay như nhìn lên sân khấu: máy đứng yên, chính diện, diễn viên ở giữa. Khi [[classical-hollywood|Hollywood cổ điển]] hình thành, David Bordwell chỉ ra rằng khung hình vẫn ưu tiên vùng trung tâm cho cơ thể và gương mặt người, chỉ nới sang hai bên khi cảnh thoại cần chỗ cho ánh nhìn. Màn ảnh rộng năm 1953 làm vùng giữa trở nên quá hẹp so với khung, và việc phát lại phim rộng trên tivi 4:3 buộc nhiều nhà quay phim giữ hành động chính ở giữa để không bị cắt mất.\n\nBố cục trung tâm trở thành dấu ấn tác giả từ nửa sau thế kỷ 20. [[yasujiro-ozu|Ozu]] quay người đối thoại gần như chính diện. [[stanley-kubrick|Stanley Kubrick]], vốn xuất thân nhiếp ảnh gia tạp chí Look, kết hợp trục đối xứng với ống kính góc rộng và phối cảnh một điểm tụ từ Paths of Glory (1957) đến The Shining (1980), biến trật tự thành nguồn gốc của nỗi sợ. [[wes-anderson|Wes Anderson]] kế thừa độ chính xác ấy nhưng đổi sắc thái sang hài hước và hoài niệm.\n\nNăm 2015, Mad Max: Fury Road cho bố cục trung tâm một công dụng thuần kỹ thuật. Quay phim John Seale kể rằng George Miller liên tục yêu cầu đặt dấu chữ thập của kính ngắm lên mũi diễn viên hoặc lên khẩu súng, để chuỗi cảnh dựng rất nhanh của Margaret Sixel không bắt mắt người xem chạy khắp khung.',
  milestones: [
    { year: '1895–1905', text: 'Phim của Lumière và Méliès quay chính diện, chủ thể giữa khung, theo thói quen nhìn sân khấu.' },
    { year: '1953', text: 'Tokyo Story cho thấy lối quay đối thoại chính diện, gần giữa khung của Ozu ở độ chín nhất.' },
    { year: '1957', text: 'Paths of Glory: Kubrick bắt đầu dùng trục đối xứng và phối cảnh một điểm tụ như chữ ký hình ảnh.' },
    { year: '1980', text: 'The Shining đưa bố cục đối xứng vào phim kinh dị, với Steadicam bám trục các hành lang khách sạn Overlook.' },
    { year: '1996', text: 'Bottle Rocket mở đầu sự nghiệp Wes Anderson, người về sau biến đối xứng chính diện thành phong cách dễ nhận ra nhất của điện ảnh đương đại.' },
    { year: '2015', text: 'Mad Max: Fury Road dùng điểm chú ý trung tâm xuyên suốt để phục vụ nhịp dựng khoảng 2.700 cú cắt.' },
  ],
  artistry:
    'Bố cục trung tâm thường bị sách dạy nhiếp ảnh xếp vào lỗi của người mới, và đúng là khi dùng vô thức nó cho ra khung hình phẳng, thiếu hướng. Nhưng trong tay người kiểm soát được, nó là một trong những bố cục có cá tính mạnh nhất, vì nó phơi ra bàn tay sắp đặt. Kubrick dùng điều đó để gợi một trật tự phi nhân, Anderson dùng nó để dựng những thế giới thu nhỏ mong manh, còn Jonathan Demme dùng nó để xoá khoảng cách an toàn giữa khán giả và nhân vật.\n\nGiới hạn của nó nằm ở chỗ quá dễ nhận diện. Sau thành công của Wes Anderson, đối xứng chính diện tràn vào quảng cáo, video ca nhạc và mạng xã hội đến mức thành một bộ lọc thẩm mỹ, đẹp mà không nói gì. Các lần dùng còn đứng được với thời gian đều gắn đối xứng với nghĩa: nhân vật tin vào trật tự, bị trật tự giam, hoặc sắp thấy trật tự vỡ. Bài học từ Fury Road lại khiêm tốn và thực dụng hơn: đôi khi đặt giữa khung chỉ vì đó là cách tử tế nhất với mắt người xem.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 4, cost: 1 },
  moods: ['power', 'elegance', 'unease', 'comedy', 'objectivity'],
  related: [
    { id: 'rule-of-thirds', note: 'Lựa chọn đối lập: cân bằng bằng lệch tâm và đối trọng thay vì bằng trục giữa.' },
    { id: 'one-point-perspective', note: 'Bạn đồng hành thường gặp nhất: các đường thẳng chạy về một điểm tụ nằm đúng tâm khung, sau lưng chủ thể.' },
    { id: 'planimetric-composition', note: 'Bố cục phẳng với máy vuông góc hậu cảnh, thường kéo theo đối xứng và nhân vật giữa khung.' },
    { id: 'direct-address', note: 'Nhân vật giữa khung nhìn thẳng ống kính là bước cuối của sự trực diện.' },
    { id: 'frame-within-frame', note: 'Cửa, vòm, cửa sổ đặt đúng trục tạo khung lồng khung đối xứng quanh chủ thể.' },
    { id: 'wide-angle-lens', note: 'Góc rộng kéo dài các đường hội tụ hai bên, làm trục đối xứng sâu và áp đảo hơn.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Bàn về khung cân bằng, mất cân bằng và ý nghĩa của từng lựa chọn.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Phân tích cân bằng đối xứng và bất đối xứng như một thành tố thị giác.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Composition (visual arts)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Composition_(visual_arts)' },
  ],
} satisfies Technique;
