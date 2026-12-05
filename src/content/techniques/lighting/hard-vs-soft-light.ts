import type { Technique } from '../../types';

export default {
  id: 'hard-vs-soft-light',
  category: 'lighting',
  name: 'Hard Light vs. Soft Light',
  nameVi: 'Ánh sáng cứng và ánh sáng mềm',
  aliases: ['Hard light', 'Soft light', 'Specular light', 'Diffused light', 'Chất sáng'],
  tagline: 'Nguồn sáng nhỏ cắt ra bóng đổ sắc như dao; nguồn sáng lớn bao lấy gương mặt bằng một vùng chuyển tối mềm như sương.',
  definition:
    'Chất sáng (light quality) mô tả cách vùng sáng chuyển sang vùng tối trên chủ thể. Ánh sáng cứng đến từ nguồn có kích thước biểu kiến nhỏ so với chủ thể: nắng trực tiếp, đèn Fresnel, bóng đèn trần. Bóng đổ có viền sắc, kết cấu da và bề mặt nổi rõ, điểm sáng trên da chói. Ánh sáng mềm đến từ nguồn lớn so với chủ thể: bầu trời âm u, cửa sổ hướng bắc, tấm khuếch tán, ánh sáng dội từ tường trắng. Vùng chuyển từ sáng sang tối rộng và mờ, da mịn hơn, bóng gần như tan đi.\n\nĐiều quyết định là kích thước tương đối chứ không phải kích thước thật: mặt trời khổng lồ nhưng ở rất xa nên cho ánh sáng cứng, còn một tấm softbox 1 m đặt sát mặt cho ánh sáng rất mềm, đẩy nó ra xa 10 m thì lại cứng dần. Chất sáng độc lập với tương phản: một cảnh [[low-key-lighting|low-key]] có thể mềm, một cảnh nắng trưa sáng rực lại rất cứng.',
  purpose: [
    'Ánh sáng cứng tạo kịch tính và hiểm nguy: bóng đổ sắc chia khung thành mảng sáng tối rõ rệt, cái bóng trên tường có thể tự nó thành nhân vật.',
    'Ánh sáng cứng phơi bày kết cấu: nếp nhăn, mồ hôi, bụi, bề mặt thô ráp nổi lên, khiến thế giới trông khắc nghiệt và vật chất.',
    'Ánh sáng mềm tạo sự dịu dàng và thân mật: gương mặt mịn, bóng nhẹ, khán giả cảm thấy an toàn và gần gũi nhân vật.',
    'Ánh sáng mềm trông tự nhiên và vô hình: nó giống ánh sáng của trời mây hay cửa sổ lớn, nên khán giả ít nhận ra bàn tay chiếu sáng.',
    'Chuyển đổi chất sáng kể chuyện: một nhân vật đi từ thế giới mềm sang thế giới cứng, hoặc ngược lại, cho thấy sự thay đổi của hoàn cảnh hay nội tâm.',
  ],
  whenToUse: [
    'Ánh sáng cứng cho film noir, thriller, cảnh đêm đô thị, nắng sa mạc, hay khi bóng đổ cần kể chuyện.',
    'Ánh sáng cứng được kiểm soát tỉ mỉ cho glamour cổ điển, khi muốn chạm khắc gò má theo kiểu Hollywood thập niên 1930.',
    'Ánh sáng mềm cho chính kịch thân mật, phim lãng mạn, cận cảnh diễn viên lớn tuổi hoặc cảnh cần diễn bằng sắc thái nhỏ.',
    'Ánh sáng mềm khi mô phỏng cửa sổ, trời âm u, ánh sáng phản xạ trong nội thất.',
    'Không nên làm mềm mọi thứ theo thói quen: hình sẽ phẳng, thiếu khối và mất cá tính.',
  ],
  howTo: [
    'Quyết định chất sáng từ câu chuyện và nguồn động cơ: nắng trực tiếp, bóng trần, đèn pha thì cứng; cửa sổ trời mây, đèn qua chao vải, ánh sáng dội từ tường thì mềm.',
    'Tạo ánh sáng cứng bằng nguồn nhỏ: Fresnel, đèn ellipsoidal để cắt hình, PAR, LED có thấu kính. Đặt càng xa chủ thể bóng càng sắc; dùng barn door, cờ, cutter để cắt mép vùng sáng thật gọn.',
    'Tạo ánh sáng mềm bằng cách tăng kích thước nguồn: chiếu qua khung khuếch tán 1,2 × 1,2 m đến 3,6 × 3,6 m (grid cloth, lụa, giấy can), dùng softbox, đèn lồng, hoặc dội lên tấm xốp trắng hay vải muslin.',
    'Muốn mềm nhất, dùng book light: chiếu đèn vào một tấm bounce rồi cho ánh sáng phản xạ đi qua thêm một lớp khuếch tán. Đặt nguồn mềm sát mép khung để vùng chuyển trên mặt rộng nhất.',
    'Nhớ luật bình phương nghịch đảo: nguồn mềm đặt gần làm ánh sáng suy giảm nhanh từ mặt ra nền, tạo độ sâu tự nhiên; đặt xa thì nền sáng gần bằng chủ thể.',
    'Giữ khối cho ánh sáng mềm bằng negative fill: căng vải đen ở phía đối diện nguồn để hút bớt ánh sáng dội, dùng egg-crate để ánh sáng mềm không tràn khắp phòng.',
    'Kiểm tra trên gương mặt: bóng mũi có viền sắc là cứng, chuyển dần là mềm. Nhìn monitor ở đúng cỡ cảnh, vì cận cảnh lộ chất sáng rõ hơn toàn cảnh.',
    'Phương án ít tiền: nắng chiếu qua rèm trắng hay ga trải giường cho ánh sáng mềm; đèn halogen công trường hoặc nắng trực tiếp cho ánh sáng cứng; tấm xốp cách nhiệt trắng 1,2 × 2,4 m làm bounce; ngoài trời nắng gắt, căng một tấm lụa trên đầu diễn viên.',
  ],
  pitfalls: [
    'Nhiều nguồn cứng cho nhiều bóng chồng lên nhau, lộ ngay trường quay: chỉ giữ một hướng cứng chính, phần còn lại làm mềm.',
    'Ánh sáng mềm phẳng lì vì khuếch tán từ mọi phía mà không có negative fill: gương mặt mất khối, hình trông như truyền hình phòng thu.',
    'Tưởng cứ khuếch tán là mềm: một tấm lụa nhỏ đặt xa vẫn cho ánh sáng cứng. Kích thước biểu kiến so với chủ thể mới là điều quyết định.',
    'Nguồn mềm lớn đặt quá gần khiến ánh sáng tràn lên nền và phản chiếu thành mảng trắng trong mắt, trên kính đeo, trên mặt bàn bóng.',
    'Để diễn viên dưới nắng trưa cứng mà không xử lý: mắt nheo, hốc mắt đen. Chuyển vào bóng râm, căng lụa phía trên hoặc đổi giờ quay.',
  ],
  specs: [
    { label: 'Nguồn cứng', value: 'Fresnel, ellipsoidal, PAR, nắng trực tiếp, bóng trần' },
    { label: 'Nguồn mềm', value: 'Softbox, khung khuếch tán 1,2–3,6 m, bounce, trời âm u' },
    { label: 'Vật liệu khuếch tán', value: 'Grid cloth, lụa, giấy can, opal, muslin' },
    { label: 'Quy tắc cốt lõi', value: 'Nguồn càng lớn và càng gần so với chủ thể, ánh sáng càng mềm' },
  ],
  variants: [
    {
      name: 'Cứng trực tiếp',
      text: 'Nguồn nhỏ chiếu thẳng không qua khuếch tán: nắng, Fresnel ở chế độ spot, đèn pin. Bóng sắc nhất, kết cấu rõ nhất.',
    },
    {
      name: 'Mềm khuếch tán',
      text: 'Ánh sáng đi qua một lớp vật liệu mờ như lụa, grid cloth, giấy can. Kích thước nguồn bằng kích thước tấm khuếch tán, dễ kiểm soát hướng.',
    },
    {
      name: 'Mềm phản xạ',
      text: 'Ánh sáng dội lên tấm xốp, vải muslin, trần hay tường trắng. Mềm và tự nhiên, nhưng hao nhiều sáng và mang màu của bề mặt phản xạ.',
    },
    {
      name: 'Book light',
      text: 'Kết hợp phản xạ rồi khuếch tán thêm một lớp, cho nguồn rất lớn và rất đều. Thường dùng cho cận cảnh gương mặt cần mềm tối đa.',
    },
  ],
  examples: [
    {
      film: 'Shanghai Express',
      year: 1932,
      director: 'Josef von Sternberg',
      craft: 'Quay phim: Lee Garmes',
      scene:
        'Marlene Dietrich trong vai Shanghai Lily, khoác lông vũ, ngả người trong toa tàu. Đèn cứng đặt cao phía trước tạo một bóng nhỏ dưới mũi, gò má hõm sâu, đôi mắt long lanh dưới vành mũ.',
      why: 'Glamour của Hollywood cổ điển được tạo bằng ánh sáng cứng điều khiển cực kỳ chính xác: chỉ cần đèn lệch vài phân là gương mặt đổi khác. Bộ phim giúp Lee Garmes nhận giải Oscar quay phim.',
    },
    {
      film: 'The Third Man',
      year: 1949,
      director: 'Carol Reed',
      craft: 'Quay phim: Robert Krasker',
      scene:
        'Đêm ở Vienna, Harry Lime đứng nép trong một ô cửa tối. Một người hàng xóm bật đèn cửa sổ bên kia đường, luồng sáng hẹp rọi thẳng vào gương mặt đang mỉm cười của anh.',
      why: 'Nguồn nhỏ ở xa cho ánh sáng cứng, cắt Lime ra khỏi bóng tối trong tích tắc. Khắp phim, đèn cứng tạo những cái bóng khổng lồ trên tường và đá lát ướt, vẽ nên một thành phố hậu chiến đầy góc khuất.',
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      director: 'Ingmar Bergman',
      craft: 'Quay phim: Sven Nykvist',
      scene:
        'Agnes hấp hối trên giường trong trang viên có tường đỏ, hai người chị em ruột và người hầu Anna túc trực. Gương mặt các nhân vật được bao bởi thứ ánh sáng mềm, bóng gần như tan vào da.',
      why: 'Ánh sáng mềm khiến mọi sắc thái nhỏ trên gương mặt hiện rõ, đúng với một bộ phim kể chuyện bằng cận cảnh. Nykvist nhận giải Oscar quay phim cho tác phẩm này.',
    },
    {
      film: 'The Revenant',
      year: 2015,
      director: 'Alejandro González Iñárritu',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Hugh Glass lê mình qua rừng tuyết và lòng sông băng giá. Nhiều cảnh được quay dưới trời âm u hoặc khi mặt trời đã khuất sau núi, ánh sáng phủ đều lên gương mặt râu tóc bết tuyết.',
      why: 'Lubezki chỉ dùng ánh sáng tự nhiên, và bầu trời âm u trở thành một nguồn khuếch tán khổng lồ. Ánh sáng mềm không làm đẹp nhân vật mà khiến thiên nhiên trông lạnh, rộng và không thương xót.',
    },
  ],
  history:
    'Những xưởng phim đầu tiên quay dưới mái kính và căng vải muslin để làm mềm nắng, nên ánh sáng mềm khuếch tán là chất sáng đầu tiên của điện ảnh. Khi đèn hồ quang và đèn sợi đốt thay thế mặt trời, người làm phim có trong tay những nguồn nhỏ, mạnh và cứng. Thấu kính bậc thang do Augustin Fresnel phát minh năm 1822 cho hải đăng được đưa vào đèn sân khấu và đèn phim; đến thập niên 1930, đèn Fresnel trở thành đèn chuẩn của các xưởng Hollywood.\n\nPhong cách cổ điển dựa trên ánh sáng cứng được kiểm soát: key light cứng nặn gò má ngôi sao, backlight cứng tách tóc khỏi nền, cờ và lưới cắt từng mảng. Film noir đẩy ánh sáng cứng tới cực hạn với bóng đổ của rèm sáo và cầu thang.\n\nCuộc cách mạng mềm diễn ra từ cuối thập niên 1950 và 1960. [[sven-nykvist|Sven Nykvist]], [[raoul-coutard|Raoul Coutard]] và [[nestor-almendros|Néstor Almendros]] dùng ánh sáng dội và khuếch tán để mô phỏng cửa sổ, trời mây, đi cùng phim nhựa ngày càng nhạy hơn. Từ thập niên 1980, softbox gắn đèn và đèn huỳnh quang Kino Flo biến ánh sáng mềm thành công cụ cơ động; thập niên 2010, các tấm LED lớn khiến nó gần như mặc định. Ngày nay nhiều quay phim lại chủ động tìm về ánh sáng cứng như một cách thoát khỏi vẻ mềm đồng phục của hình ảnh đương đại.',
  milestones: [
    { year: '1822', text: 'Augustin Fresnel phát minh thấu kính bậc thang cho hải đăng, nền tảng của loại đèn cứng phổ biến nhất trên trường quay.' },
    { year: '1930s', text: 'Đèn Fresnel thành đèn chuẩn của Hollywood; ánh sáng cứng được kiểm soát định hình glamour cổ điển.' },
    { year: '1940s', text: 'Film noir khai thác ánh sáng cứng và bóng đổ như ngôn ngữ chính của thể loại.' },
    { year: '1960s', text: 'Nykvist, Coutard và Almendros phổ biến ánh sáng dội, khuếch tán để mô phỏng ánh sáng tự nhiên.' },
    { year: '1980s', text: 'Softbox gắn đèn và đèn huỳnh quang Kino Flo khiến ánh sáng mềm gọn nhẹ, dễ dựng ở mọi bối cảnh.' },
    { year: '2010s', text: 'Đèn LED panel và LED mềm cỡ lớn biến ánh sáng mềm thành mặc định của phim và truyền hình.' },
  ],
  artistry:
    'Chọn cứng hay mềm là chọn một quan điểm đạo đức về hình ảnh. Ánh sáng cứng thừa nhận mình là ánh sáng: nó có hướng, có ý chí, nó phơi bày và phán xét. Ánh sáng mềm khiêm tốn hơn: nó ôm lấy, tha thứ và biến mất. Hollywood cổ điển xây ngôi sao bằng đèn cứng được tính toán tới từng phân, còn điện ảnh hiện đại từ Bergman trở đi tìm chân thực bằng ánh sáng mềm.\n\nSự thống trị của ánh sáng mềm trong hai thập niên gần đây có cái giá của nó. Nhiều nhà phê bình và quay phim chỉ ra rằng phim và phim truyền hình đương đại có xu hướng giống nhau: tối, mềm, bóng nhoè, ít cá tính. Những quay phim giỏi không coi một chất sáng là đúng hơn chất kia, mà dùng sự tương phản giữa chúng: key mềm trên mặt với một vệt rim cứng, một thế giới mềm bị một tia nắng cứng xé ra. Hiểu chất sáng là hiểu rằng không phải lượng sáng mà là hình dạng của bóng tối mới quyết định cảm xúc.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['tension', 'intimacy', 'realism', 'elegance'],
  related: [
    { id: 'three-point-lighting', note: 'Mỗi đèn trong sơ đồ ba điểm có thể cứng hoặc mềm; tổ hợp chất sáng quyết định phong cách hơn là vị trí đèn.' },
    { id: 'low-key-lighting', note: 'Low-key nói về tỉ lệ sáng tối, không phải chất sáng: có low-key cứng kiểu noir và low-key mềm kiểu The Godfather.' },
    { id: 'butterfly-lighting', note: 'Kiểu glamour kinh điển thường dùng một key cứng đặt cao phía trước gương mặt.' },
    { id: 'natural-light', note: 'Trời âm u là nguồn mềm lớn nhất, nắng trực tiếp là nguồn cứng nhất mà người làm phim có thể dùng miễn phí.' },
    { id: 'motivated-lighting', note: 'Chất sáng phải khớp với nguồn trong bối cảnh: cửa sổ trời mây không thể cho bóng sắc.' },
    { id: 'silhouette', note: 'Một cách dùng cực đoan của tương phản: chủ thể tối hoàn toàn trước nền sáng, thường dễ đọc hơn với viền cứng.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book', note: 'Giải thích chi tiết chất sáng, khuếch tán và các loại đèn.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Phân tích tương phản và tương đồng về sắc độ, trong đó có chất sáng.' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu theo dòng lịch sử ánh sáng điện ảnh từ phim câm tới thập niên 1980.' },
    { title: 'Softbox', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Softbox' },
  ],
} satisfies Technique;
