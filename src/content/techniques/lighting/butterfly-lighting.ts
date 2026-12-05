import type { Technique } from '../../types';

export default {
  id: 'butterfly-lighting',
  category: 'lighting',
  name: 'Butterfly Lighting',
  nameVi: 'Ánh sáng cánh bướm',
  aliases: ['Paramount lighting', 'Glamour lighting', 'Clamshell lighting', 'Ánh sáng Paramount'],
  tagline: 'Đèn đặt cao ngay trước mặt, đổ một bóng nhỏ hình cánh bướm dưới mũi và khắc sâu gò má như minh tinh thập niên 1930.',
  definition:
    'Butterfly lighting là kiểu chiếu sáng chân dung trong đó key light đặt gần như trên trục máy, ngay phía trước và cao hơn mặt, chiếu xuống khoảng 30–50°. Ánh sáng rơi đều lên hai bên mặt, bóng duy nhất rõ ràng là một vệt nhỏ hình cánh bướm ngay dưới mũi, cùng bóng dưới gò má và dưới cằm. Gương mặt trông đối xứng, gò má cao, quai hàm thon, da mịn.\n\nKhi thêm một tấm hắt sáng hoặc đèn mềm thứ hai ngay dưới cằm, chiếu ngược lên, người ta gọi là clamshell lighting: hai nguồn kẹp gương mặt như vỏ sò, bóng dưới mắt và cằm được làm mềm. Butterfly khác [[rembrandt-lighting]] và [[split-lighting]] ở chỗ nó không chia mặt thành bên sáng bên tối. Khác [[top-lighting]] ở chỗ đèn vẫn ở phía trước, đủ thấp để ánh sáng chạm tới mắt.',
  purpose: [
    'Lý tưởng hoá vẻ đẹp: gương mặt đối xứng, gò má khắc sâu, da mịn, mắt sáng, đúng chuẩn mực ngôi sao của hệ thống hãng phim.',
    'Tạo khoảng cách tôn thờ: nhân vật trông như một biểu tượng, một bức chân dung, hơn là một con người bình thường cùng phòng với khán giả.',
    'Che khuyết điểm: ánh sáng trực diện từ trên làm mờ kết cấu da, nếp nhăn hai bên mũi và quầng mắt, nhất là khi có tấm hắt từ dưới.',
    'Gợi hoài niệm Hollywood: lối sáng này mang ngay dấu ấn thời hoàng kim của các nữ minh tinh, dùng được để gợi phong cách thập niên 1930–1950.',
  ],
  whenToUse: [
    'Cận cảnh nhân vật cần trông quyến rũ, rạng rỡ, như ngôi sao: màn xuất hiện đầu tiên, cảnh được ngắm nhìn.',
    'Quảng cáo mỹ phẩm, thời trang, video ca nhạc, chân dung trên nền đơn sắc.',
    'Phim tái hiện thẩm mỹ Hollywood cổ điển hoặc nhại lại nó.',
    'Người dẫn chương trình, chân dung nhân vật nhìn thẳng máy.',
    'Không nên dùng cho gương mặt tròn, rộng mà muốn trông góc cạnh, hoặc cảnh chính kịch cần bóng tối và giằng co: kiểu sáng này quá phẳng và lộng lẫy.',
  ],
  howTo: [
    'Cho diễn viên nhìn thẳng hoặc gần thẳng vào máy. Đặt key ngay phía trên ống kính, lệch không quá 5–10° sang bên.',
    'Nâng key cao hơn mắt, chiếu xuống 30–50°. Theo dõi bóng mũi: nó phải nằm giữa mũi và môi trên, không chạm môi.',
    'Chọn nguồn: Fresnel nhỏ 300–650 W có diffusion nhẹ cho kiểu Hollywood cổ điển; beauty dish, octabox 90–120 cm hoặc khung vải nhỏ cho kiểu hiện đại mềm hơn.',
    'Thêm fill từ dưới: tấm hắt bạc hoặc trắng đặt ngang ngực, nghiêng lên, hoặc một đèn mềm thứ hai yếu hơn key 1–2 stop. Đó là sơ đồ clamshell.',
    'Thêm hair light hoặc backlight để tách tóc khỏi nền, nhất là với nền tối.',
    'Kiểm tra catchlight: ở kiểu clamshell, mắt có hai điểm sáng, một trên một dưới. Nếu muốn ánh nhìn tự nhiên hơn, giảm tấm hắt dưới.',
    'Ít tiền: đặt một đèn LED có softbox trên chân boom ngay trên máy, cho diễn viên cầm hoặc kê một tấm xốp trắng trên đùi để hắt sáng lên.',
  ],
  pitfalls: [
    'Key đặt quá cao: hốc mắt chìm trong bóng, bóng mũi kéo dài xuống môi, gương mặt trông mệt mỏi. Hạ đèn tới khi mắt có catchlight.',
    'Key lệch khỏi trục: bóng mũi trượt sang một bên, mất tính đối xứng, thành loop lighting. Giữ đèn ngay trên ống kính.',
    'Tấm hắt dưới quá mạnh: ánh sáng từ dưới lấn át key, gương mặt có vẻ ma quái. Fill dưới phải yếu hơn key ít nhất 1 stop.',
    'Dùng cho mọi cảnh: ánh sáng lộng lẫy, phẳng làm nhân vật xa cách và cảnh chính kịch mất chiều sâu.',
  ],
  specs: [
    { label: 'Vị trí key', value: 'Ngay trên trục máy, lệch tối đa 5–10°' },
    { label: 'Độ cao key', value: 'Chiếu xuống 30–50°, bóng mũi không chạm môi' },
    { label: 'Fill (clamshell)', value: 'Tấm hắt hoặc đèn mềm dưới cằm, yếu hơn key 1–2 stop' },
    { label: 'Nguồn sáng', value: 'Fresnel nhỏ, beauty dish, octabox 90–120 cm' },
  ],
  variants: [
    {
      name: 'Paramount lighting',
      text: 'Kiểu cổ điển của các hãng phim thập niên 1930: Fresnel cứng hoặc hơi khuếch tán, bóng cánh bướm rõ, gò má khắc sâu, thường kèm hair light mạnh.',
    },
    {
      name: 'Clamshell',
      text: 'Key mềm từ trên cộng tấm hắt hoặc đèn mềm từ dưới. Bóng gần như biến mất, da rất mịn. Chuẩn mực của quảng cáo mỹ phẩm và ảnh bìa tạp chí.',
    },
    {
      name: 'Ring light',
      text: 'Đèn vòng bao quanh ống kính, ánh sáng hoàn toàn trên trục, bóng gần như không còn, mắt có catchlight hình tròn. Phổ biến trong thời trang và video mạng xã hội.',
    },
  ],
  examples: [
    {
      film: 'Shanghai Express',
      year: 1932,
      director: 'Josef von Sternberg',
      craft: 'Quay phim: Lee Garmes',
      scene:
        'Các cận cảnh Marlene Dietrich trong vai Shanghai Lily: ánh sáng chiếu từ cao phía trước làm gò má lõm sâu, bóng nhỏ dưới mũi, đôi mắt sáng dưới vành mũ lông và mạng che.',
      why: 'Sternberg và Garmes biến gương mặt Dietrich thành một biểu tượng điêu khắc bằng ánh sáng. Bộ phim giành giải Oscar quay phim và cách chiếu sáng này trở thành khuôn mẫu cho chân dung minh tinh.',
    },
    {
      film: 'Queen Christina',
      year: 1933,
      director: 'Rouben Mamoulian',
      craft: 'Quay phim: William Daniels',
      scene:
        'Cảnh kết: Greta Garbo đứng ở mũi tàu, gương mặt bất động trong khi máy tiến dần vào đại cận. Daniels giữ key cao phía trước như cách ông quen chiếu sáng Garbo, còn Mamoulian cho lắp một dãy kính khuếch tán đổi dần trước ống kính để độ mềm khớp với từng cỡ cảnh khi máy tiến vào.',
      why: 'Ánh sáng lý tưởng hoá cùng gương mặt để trống theo chỉ dẫn "tabula rasa" của Mamoulian biến cảnh cuối thành một bức chân dung để khán giả tự lấp đầy cảm xúc. William Daniels là quay phim gắn bó với Garbo qua gần hai mươi phim.',
    },
    {
      film: 'Far from Heaven',
      year: 2002,
      director: 'Todd Haynes',
      craft: 'Quay phim: Edward Lachman',
      scene:
        'Cathy Whitaker, bà nội trợ ngoại ô thập niên 1950, giữa những nội thất và lá thu rực màu. Để tái tạo melodrama hãng phim, Lachman dùng đúng loại đèn sợi đốt, kỹ thuật chiếu sáng và filter ống kính của thời đó, và gương mặt Julianne Moore được chiếu sáng, đều theo lối ngôi sao nữ cổ điển.',
      why: 'Phim tái tạo có chủ ý ngôn ngữ melodrama của Douglas Sirk. Ánh sáng lộng lẫy, hoàn hảo trở thành lớp vỏ bọc cho một cuộc sống đang rạn vỡ bên trong.',
    },
    {
      film: 'Mank',
      year: 2020,
      director: 'David Fincher',
      craft: 'Quay phim: Erik Messerschmidt',
      scene:
        'Những bữa tiệc tối trong phòng ăn lâu đài Hearst: cả căn phòng được chiếu chủ yếu từ trên cao như thể ánh sáng đến từ đèn chùm và nến, riêng Marion Davies (Amanda Seyfried) được đặt một key riêng theo lối glamour thập niên 1930.',
      why: 'Messerschmidt nói rõ đây là lựa chọn phong cách, không hoàn toàn tả thực. Giữa một căn phòng sáng theo nguồn có thật, gương mặt được chiếu kiểu minh tinh tách Marion ra như một ngôi sao của hãng phim, đúng vị trí của bà trong thế giới Hearst.',
    },
  ],
  history:
    'Kiểu sáng này hình thành trong các xưởng ảnh chân dung và trường quay Hollywood thập niên 1920–1930, khi hệ thống ngôi sao đòi hỏi mỗi minh tinh phải có một gương mặt hoàn hảo, nhận ra ngay. Cái tên Paramount lighting gắn với hãng Paramount, nơi Josef von Sternberg cùng các quay phim Lee Garmes và Bert Glennon xây dựng hình tượng Marlene Dietrich qua loạt phim từ Morocco (1930) đến The Scarlet Empress (1934). Ánh sáng từ cao phía trước làm nổi gò má và tạo bóng cánh bướm trở thành chữ ký của Dietrich.\n\nCác nhiếp ảnh gia chân dung hãng phim như George Hurrell ở MGM phát triển song song lối chiếu sáng glamour ấy trong ảnh quảng bá, và trường quay áp dụng nó cho cận cảnh nữ diễn viên suốt thời [[classical-hollywood|Hollywood cổ điển]]. Mỗi ngôi sao thường có quay phim riêng biết đặt đèn đúng cho gương mặt họ, như William Daniels với Greta Garbo.\n\nKhi thế hệ quay phim thập niên 1960–1970 chuyển sang ánh sáng tả thực, butterfly lùi khỏi phim chính kịch nhưng sống tiếp trong nhiếp ảnh thời trang, quảng cáo mỹ phẩm và truyền hình. Biến thể clamshell và ring light đưa nó tới mọi nơi, từ ảnh bìa tạp chí đến video mạng xã hội. Trong phim, nó thường xuất hiện khi đạo diễn muốn gợi lại hoặc bình luận về thẩm mỹ ngôi sao cổ điển.',
  milestones: [
    { year: '1930', text: 'Morocco mở đầu loạt phim Sternberg và Dietrich tại Paramount, nơi lối chiếu sáng từ cao phía trước được định hình.' },
    { year: '1932', text: 'Shanghai Express giành giải Oscar quay phim cho Lee Garmes, gương mặt Dietrich thành khuôn mẫu glamour.' },
    { year: '1930s', text: 'George Hurrell và các nhiếp ảnh gia hãng phim phổ biến lối chiếu glamour trong ảnh quảng bá ngôi sao.' },
    { year: '1960s–1970s', text: 'Ánh sáng tả thực lên ngôi, butterfly lùi về nhiếp ảnh thời trang, quảng cáo và truyền hình.' },
    { year: '2010s', text: 'Ring light và clamshell phổ biến trên mạng xã hội, đưa kiểu sáng này tới người làm nội dung đại chúng.' },
  ],
  artistry:
    'Butterfly lighting là ánh sáng của sự tôn thờ. Nó không mô tả một không gian mà mô tả một gương mặt như người làm phim muốn khán giả nhìn thấy: đối xứng, hoàn hảo, ngoài tầm với. Những chân dung Dietrich của Sternberg vẫn được xem là đỉnh cao của nghệ thuật chiếu sáng gương mặt, vì ánh sáng ở đó không che giấu mà nặn ra một hình tượng.\n\nPhê bình hiện đại cũng nhìn thấy mặt trái: đây là ánh sáng gắn với cái nhìn của nam giới lên cơ thể phụ nữ, biến nhân vật thành vật để ngắm. Dùng ngày nay, nó dễ trông như quảng cáo hoặc như nhại lại quá khứ. Những lần dùng tinh tế, như Far from Heaven, khai thác chính sự hoàn hảo giả tạo ấy để nói điều ngược lại: vẻ ngoài lộng lẫy che đi một đời sống đang vỡ vụn.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 3, cost: 2 },
  moods: ['elegance', 'romance', 'nostalgia', 'power'],
  related: [
    { id: 'rembrandt-lighting', note: 'Dời key sang 45° và hạ bớt thì bóng mũi nối với bóng má, thành tam giác Rembrandt.' },
    { id: 'split-lighting', note: 'Thái cực ngược lại: key 90° sang bên, chia đôi gương mặt thay vì giữ đối xứng.' },
    { id: 'top-lighting', note: 'Nâng key lên tận đỉnh đầu thì ánh sáng không còn chạm mắt, vẻ đẹp chuyển thành u ám.' },
    { id: 'high-key-lighting', note: 'Kiểu clamshell trên nền sáng là chuẩn mực của quảng cáo high-key.' },
    { id: 'backlight', note: 'Hair light là bạn đồng hành quen thuộc của butterfly trong chân dung ngôi sao cổ điển.' },
    { id: 'soft-focus', note: 'Hollywood cổ điển thường kết hợp butterfly với ống kính hoặc filter làm mềm để lý tưởng hoá gương mặt.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Có phần về chiếu sáng ngôi sao thời hãng phim, gồm các phim của Sternberg và Dietrich.' },
    { title: 'Portrait photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Portrait_photography', note: 'Mục về các sơ đồ chiếu sáng chân dung, trong đó có butterfly.' },
  ],
} satisfies Technique;
