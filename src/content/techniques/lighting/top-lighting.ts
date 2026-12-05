import type { Technique } from '../../types';

export default {
  id: 'top-lighting',
  category: 'lighting',
  name: 'Top Lighting',
  nameVi: 'Ánh sáng đỉnh',
  aliases: ['Toplight', 'Overhead lighting', 'Đèn rọi đỉnh', 'Ánh sáng trên đầu'],
  tagline: 'Nguồn sáng treo gần như thẳng trên đầu: đỉnh tóc và gò má sáng, còn đôi mắt chìm vào hai hốc tối.',
  definition:
    'Top lighting là cách đặt nguồn sáng chính gần như thẳng đứng phía trên chủ thể, thường dốc từ 60 đến 90 độ so với phương ngang. Bóng đổ rơi thẳng xuống: đỉnh đầu, trán, sống mũi, gò má và vai bắt sáng, trong khi hốc mắt, vùng dưới mũi, dưới cằm và cổ chìm trong bóng. Trên sàn, nguồn sáng tạo thành một vũng sáng tròn quanh chân nhân vật, ngoài vũng đó là bóng tối.\n\nKỹ thuật này dễ nhầm với [[butterfly-lighting]], cũng đặt đèn cao nhưng nằm phía trước, gần trục ống kính, nên mắt vẫn bắt sáng và gương mặt đẹp lên. Top light đứng lùi về ngay trên đỉnh đầu nên đánh mất ánh mắt, và chính sự mất mát đó là lý do người ta dùng nó: nhân vật trở nên khó đọc, xa cách hoặc bị khoanh lại giữa bóng tối.',
  purpose: [
    'Giấu ánh mắt: hốc mắt tối khiến khán giả không đọc được ý nghĩ nhân vật, nên một người ngồi yên cũng toát ra quyền lực, sự bí ẩn hoặc mối đe doạ.',
    'Cô lập trong vũng sáng: đèn treo khoanh nhân vật vào một vòng sáng nhỏ giữa không gian tối, như đứng trên sân khấu hoặc trong phòng thẩm vấn, không có lối thoát.',
    'Gợi cảm giác thể chế, phi nhân tính: trần đèn huỳnh quang dàn đều ở văn phòng, bệnh viện, nhà tù làm da tái và mắt thâm, con người trông như một chi tiết trong cỗ máy.',
    'Gợi sự thiêng liêng hoặc phán xét: luồng sáng rọi xuống từ giếng trời hay cửa sổ cao giống ánh sáng từ trời, đặt nhân vật dưới một quyền lực lớn hơn họ.',
    'Tạo hiện thực cho nguồn sáng quen thuộc: nắng trưa, đèn trần, đèn bàn bi-a, đèn bàn mổ đều chiếu từ trên xuống, nên top light cũng là cách chiếu sáng có động cơ rất tự nhiên.',
  ],
  whenToUse: [
    'Nhân vật nắm quyền nhưng che giấu ý định: ông trùm, kẻ thẩm vấn, người ra lệnh từ trong bóng tối.',
    'Cảnh trong phòng thẩm vấn, sòng bạc, bàn bi-a, phòng họp kín, nơi có sẵn đèn treo làm động cơ.',
    'Văn phòng, hành lang bệnh viện, nhà máy cần cảm giác đơn điệu, vô hồn dưới đèn trần.',
    'Ngoại cảnh giữa trưa ở sa mạc hay đồng trống, khi cái nắng là một thế lực khắc nghiệt.',
    'Không nên dùng cho cảnh khán giả cần đồng cảm qua ánh mắt diễn viên, trừ khi có thêm tấm hắt hoặc eye light để cứu mắt.',
  ],
  howTo: [
    'Xác định động cơ trước: đèn treo, đèn trần, giếng trời hay nắng trưa. Đặt vị trí ngồi hoặc đứng của diễn viên ngay dưới nguồn và dán mark thật chính xác, vì lệch 30 cm là mặt đã ra khỏi vùng sáng.',
    'Treo nguồn chính cao hơn đầu diễn viên khoảng 1–2 m bằng boom arm, C-stand có tay vươn hoặc giàn treo trần (pipe grid). Với cảnh rộng có thể dùng space light hoặc đèn lồng vải treo thành dãy.',
    'Chọn chất sáng: Fresnel 650 W–1 kW có snoot hoặc grid cho vũng sáng gọn, bóng sắc; nguồn rộng như lồng vải 1,2 m hay LED panel qua lụa cho bóng ở mắt mềm hơn, kiểu Gordon Willis.',
    'Khống chế tràn sáng bằng egg-crate, váy đen (skirt) quanh space light và cờ đen để giữ tường, nền tối. Chênh lệch giữa trán và hốc mắt nên khoảng 2–4 stop, càng kịch tính càng gần mức 4 stop.',
    'Quyết định có cứu mắt hay không: đặt một tấm hắt trắng trên mặt bàn hoặc ngay dưới mép khung để dội chút sáng vào mắt, hoặc giữ mắt tối hoàn toàn nếu muốn nhân vật khó đọc. Phơi sáng theo trán và gò má, đừng mở khẩu để cứu hốc mắt.',
    'Dùng blocking như công cụ diễn: ngẩng mặt thì lộ mắt, cúi xuống thì mất mắt; bước ra khỏi vũng sáng là biến mất. Tập với diễn viên để những thay đổi này rơi đúng nhịp thoại.',
    'Phương án ít tiền: một bóng đèn 100–200 W hoặc LED tương đương trong chao hình nón treo thấp trên bàn, hoặc thay bóng đèn trần thật bằng bóng sáng hơn có dimmer.',
  ],
  pitfalls: [
    'Mất ánh mắt ngoài ý muốn ở cảnh cần diễn bằng mắt: kiểm tra trên monitor ở đúng cỡ cảnh sẽ dùng, thêm tấm hắt hoặc hạ nhẹ góc đèn khi cần.',
    'Bóng boom mic đổ lên đầu diễn viên vì micro và đèn cùng nằm phía trên: thống nhất với tổ âm thanh hướng đưa boom hoặc dùng micro cài.',
    'Đỉnh đầu, trán và vai cháy sáng, nhất là với tóc bạc hoặc da bóng dầu: dùng dimmer, phấn phủ và đo sáng ở vùng sáng nhất.',
    'Vũng sáng có viền tròn quá rõ trên sàn khi không có đèn treo trong khung, trông như đèn sân khấu: làm mềm mép bằng khuếch tán hoặc cho đạo cụ đèn xuất hiện để hợp thức hoá.',
    'Đèn huỳnh quang trần thật gây ám lục và nhấp nháy ở một số tốc độ màn trập: thay bằng ống có độ hoàn màu cao hoặc LED, quay thử trước.',
  ],
  specs: [
    { label: 'Góc chiếu', value: '60–90° so với phương ngang, gần thẳng đứng' },
    { label: 'Độ cao nguồn', value: 'Khoảng 1–2 m trên đầu diễn viên' },
    { label: 'Thiết bị', value: 'Space light, đèn lồng vải, Fresnel có grid, boom arm' },
    { label: 'Chênh sáng trán/hốc mắt', value: '2–4 stop tuỳ mức kịch tính' },
  ],
  variants: [
    {
      name: 'Vũng sáng cứng',
      text: 'Một nguồn nhỏ treo thấp như đèn bàn bi-a hay bóng đèn phòng thẩm vấn. Bóng sắc, viền vũng sáng rõ, mọi thứ ngoài vũng chìm hẳn vào bóng tối.',
    },
    {
      name: 'Top light mềm',
      text: 'Nguồn rộng và khuếch tán đặt trên đầu, bóng ở hốc mắt chuyển dần thay vì cắt gắt. Đây là kiểu Gordon Willis dùng cho gia đình Corleone: tối, nặng nề nhưng không thô.',
    },
    {
      name: 'Trần đèn dàn đều',
      text: 'Hàng loạt nguồn trên trần như đèn huỳnh quang văn phòng chiếu sáng đều cả không gian. Ít kịch tính, nhưng gợi cảm giác thể chế, lặp lại và vô danh.',
    },
    {
      name: 'Luồng sáng từ trên cao',
      text: 'Ánh sáng xuyên qua giếng trời hay cửa sổ cao, thường có khói để luồng sáng hiện thành khối. Gợi nhà thờ, nhà ngục hoặc một sự phán xét từ bên trên.',
    },
  ],
  examples: [
    {
      film: 'The Apartment',
      year: 1960,
      director: 'Billy Wilder',
      craft: 'Quay phim: Joseph LaShelle',
      scene:
        'C. C. Baxter ngồi giữa tầng văn phòng của một công ty bảo hiểm ở New York: hàng trăm bàn làm việc giống hệt nhau xếp thẳng tắp dưới một trần đèn huỳnh quang trải tới tận cuối khung hình.',
      why: 'Ánh sáng từ trần chiếu đều lên mọi người như nhau, không ai được ưu ái. Trước khi Baxter kịp mở lời, khán giả đã thấy anh chỉ là một bánh răng trong bộ máy.',
    },
    {
      film: 'Dr. Strangelove',
      year: 1964,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Gilbert Taylor; thiết kế: Ken Adam',
      scene:
        'Tổng thống và các tướng lĩnh ngồi quanh chiếc bàn tròn khổng lồ trong War Room. Ánh sáng đến từ một vòng đèn lớn treo ngay trên mặt bàn, xung quanh là bóng tối mênh mông.',
      why: 'Vòng đèn biến cuộc họp quyết định số phận thế giới thành một ván bài trong sòng bạc. Những gương mặt bị đèn trên đầu khoét hốc mắt trông vừa quyền lực vừa lố bịch, đúng giọng châm biếm của phim.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Ngày cưới con gái, Don Vito Corleone tiếp khách trong văn phòng kéo rèm. Ánh sáng đổ xuống từ phía trên, hốc mắt ông chìm hẳn trong bóng trong lúc người đến cầu xin đứng trước mặt.',
      why: 'Khán giả gần như không bao giờ nhìn rõ mắt ông trùm, nên mỗi quyết định của ông đều khó đoán. Lựa chọn này đi ngược mọi quy ước chiếu sáng ngôi sao thời đó và trở thành dấu ấn của cả bộ ba phim.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Vittorio Storaro',
      scene:
        'Đêm cuối ở trại của Kurtz, Willard mặt bôi sơn ngụy trang từ từ nhô đầu lên khỏi mặt nước đầm lầy. Ánh sáng rọi từ phía trên xuống gương mặt ướt sũng, tách nó khỏi nền đêm đen đặc.',
      why: 'Storaro kể rằng ông đặt đèn từ trên xuống vì Willard không được tái sinh một cách êm ả: anh trồi lên để trở thành Kurtz, để giết vị vua. Top light biến khoảnh khắc thành một cuộc tái sinh dữ dội và đáng sợ, ngay trước vụ ám sát.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        'Bà Trần trong chiếc sườn xám, tay xách cặp lồng, đi xuống bậc thang hẹp tới quán mì. Bà bước qua vùng sáng của ngọn đèn đường phía trên rồi lại khuất vào con hẻm tối.',
      why: 'Vũng sáng nhỏ giữa đêm biến một việc vặt thường ngày thành nghi thức cô đơn được lặp lại. Mỗi lần đi qua ngọn đèn, nhân vật lộ ra trong khoảnh khắc rồi lại bị bóng tối của thành phố nuốt mất.',
    },
  ],
  history:
    'Ánh sáng đỉnh là ánh sáng đầu tiên của điện ảnh. Xưởng Black Maria của Edison (1893) có phần mái mở ra được để nắng rọi thẳng xuống bục quay, cả toà nhà xoay theo mặt trời. Các xưởng kính thời kỳ đầu cũng nhận sáng qua mái, rồi khi chuyển sang đèn điện, những dàn đèn hơi thuỷ ngân Cooper Hewitt được treo thành hàng phía trên phim trường. Đó là ánh sáng của sự cần thiết, chưa phải của lựa chọn thẩm mỹ.\n\nKhi Hollywood chuẩn hoá [[three-point-lighting|chiếu sáng ba điểm]] từ thập niên 1920–1930, đèn trên đầu bị đẩy xuống vai phụ: chiếu tóc, tách vai khỏi nền. Đặt key light trên đỉnh đầu bị coi là lỗi vì làm mất đôi mắt của ngôi sao. Chỉ phim kinh dị và [[film-noir]] mới dùng đèn treo trong phòng thẩm vấn, sòng bài như một nguồn có động cơ.\n\nBước ngoặt đến với [[gordon-willis|Gordon Willis]] trong The Godfather (1972). Ông treo nguồn sáng ngay trên đầu diễn viên và chấp nhận để hốc mắt chìm trong bóng, khiến ban lãnh đạo hãng phim lo ngại hình quá tối. Lối chiếu sáng ấy giúp ông nhận biệt danh "Prince of Darkness" từ đồng nghiệp, và mở đường cho thế hệ quay phim sau dám dùng bóng tối như chất liệu kể chuyện. Ngày nay, các tấm LED mềm và space light treo trên trần là hạ tầng mặc định của trường quay, nên top light vừa là công cụ tạo không khí vừa là nền ambient cho cảnh rộng.',
  milestones: [
    { year: '1893', text: 'Black Maria của Edison mở mái cho nắng rọi thẳng xuống bục quay: ánh sáng đỉnh là mặc định của điện ảnh thuở đầu.' },
    { year: '1900s–1910s', text: 'Dàn đèn hơi thuỷ ngân Cooper Hewitt treo phía trên phim trường thay dần ánh sáng mặt trời.' },
    { year: '1960', text: 'The Apartment dựng tầng văn phòng dưới trần đèn huỳnh quang dàn đều, biến top light thành hình ảnh của đời sống công sở.' },
    { year: '1964', text: 'Dr. Strangelove treo vòng đèn khổng lồ trên bàn họp War Room, một trong những thiết kế ánh sáng nổi tiếng nhất của điện ảnh.' },
    { year: '1972', text: 'Gordon Willis dùng top light cho The Godfather, chấp nhận để mắt ngôi sao chìm trong bóng tối.' },
    { year: '2010s', text: 'Đèn LED mềm treo trần thành hạ tầng phổ biến của trường quay, top light trở thành nền ambient cho cả bối cảnh.' },
  ],
  artistry:
    'Top light là thứ ánh sáng "phản ngôi sao": nó lấy đi đôi mắt, bộ phận mà điện ảnh cổ điển coi là cửa sổ của nhân vật. Chính vì vậy nó mạnh. Một gương mặt không có mắt buộc khán giả đoán, và sự phỏng đoán đó sinh ra quyền lực, nỗi sợ hoặc nỗi buồn. Willis chứng minh rằng một bộ phim thương mại lớn có thể để ngôi sao của mình chìm trong bóng mà khán giả vẫn không rời mắt.\n\nGiới hạn của nó cũng rõ: dùng sai chỗ, diễn viên mất công cụ diễn quan trọng nhất, và cảnh cần đồng cảm trở nên lạnh lẽo. Hình ảnh bóng đèn đung đưa trên bàn thẩm vấn đã thành sáo ngữ của phim hình sự. Những lần dùng đáng nhớ thường có một lý do vượt khỏi không khí: vòng đèn trong Dr. Strangelove là một lời châm biếm, vũng sáng trong In the Mood for Love là nhịp của nỗi cô đơn, còn hốc mắt tối của Corleone là cả một quan niệm về quyền lực.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 3, cost: 2 },
  moods: ['power', 'mystery', 'isolation', 'dread'],
  related: [
    { id: 'butterfly-lighting', note: 'Cũng đặt đèn cao nhưng ở phía trước, gần trục ống kính, nên mắt vẫn bắt sáng; top light lùi lên đỉnh đầu và đánh mất ánh mắt.' },
    { id: 'under-lighting', note: 'Đối cực trực tiếp: đèn từ dưới lên đảo ngược bóng trên gương mặt, gợi điều phi tự nhiên.' },
    { id: 'low-key-lighting', note: 'Top light thường là nguồn chính của một sơ đồ low-key: một vũng sáng giữa không gian tối.' },
    { id: 'practical-lighting', note: 'Đèn treo, đèn trần trong khung là cách hợp thức hoá top light tự nhiên nhất.' },
    { id: 'chiaroscuro', note: 'Cùng khai thác tương phản sáng tối mạnh, nhưng chiaroscuro thường dùng đèn xiên bên để nặn khối thay vì rọi thẳng xuống.' },
    { id: 'motivated-lighting', note: 'Top light thuyết phục nhất khi có lý do trong bối cảnh: nắng trưa, đèn trần, giếng trời.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Các chương về hướng sáng và sơ đồ chiếu sáng gương mặt.' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu về nghệ thuật quay phim, có phần nói về Gordon Willis và The Godfather.' },
    { title: 'Gordon Willis', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Gordon_Willis' },
  ],
} satisfies Technique;
