import type { Technique } from '../../types';

export default {
  id: 'fade',
  category: 'editing',
  name: 'Fade',
  nameVi: 'Mờ dần, hiện dần',
  aliases: ['Fade in', 'Fade out', 'Fade to black', 'Fade to white', 'Dip to black', 'Fondu au noir'],
  tagline: 'Hình ảnh chìm dần vào bóng tối như mi mắt khép lại, hoặc từ màn đen từ từ hiện lên như một buổi sáng mới.',
  definition:
    'Fade là chuyển cảnh trong đó hình ảnh chuyển dần từ một màu đặc, thường là đen, sang hình (fade in), hoặc từ hình chìm dần vào màu đặc (fade out). Một fade out nối tiếp bởi một fade in tạo thành chuyển cảnh giữa hai cảnh, ở giữa là vài khung hình hoặc vài giây toàn đen. Ngoài đen, có thể fade sang trắng hoặc một màu khác.\n\nFade khác [[dissolve]] ở chỗ hai hình không bao giờ chồng lên nhau: luôn có một khoảng trống ở giữa, như dấu chấm hết một đoạn văn. Khác cắt về đen, fade diễn ra từ từ, cho khán giả thời gian để cảm xúc lắng xuống. Trong ngữ pháp [[classical-hollywood|Hollywood cổ điển]], fade đánh dấu sự kết thúc của một hồi hay một bước nhảy thời gian lớn, nặng hơn dissolve; kịch bản Mỹ đến nay vẫn mở đầu bằng FADE IN và kết thúc bằng FADE OUT.',
  purpose: [
    'Đánh dấu kết thúc một chương: fade out báo cho khán giả rằng một phần câu chuyện đã khép lại, như ngắt chương trong tiểu thuyết.',
    'Cho cảm xúc lắng đọng: vài giây hình mờ dần và màn đen giữ khán giả ở lại với điều vừa xảy ra trước khi bước tiếp.',
    'Báo hiệu thời gian trôi lâu: fade giữa hai cảnh gợi một quãng dài hơn so với cắt thẳng hay dissolve.',
    'Mô phỏng ý thức: nhân vật ngất, ngủ thiếp, chết hay tỉnh dậy được diễn tả bằng hình chìm vào hoặc hiện ra từ bóng tối.',
    'Tạo nhịp và không khí: fade chậm mang lại cảm giác trang nghiêm, hoài niệm, khác hẳn sự tức thì của cắt thẳng.',
  ],
  whenToUse: [
    'Mở đầu và kết thúc phim, hoặc ranh giới giữa các hồi lớn.',
    'Sau một cảnh có sức nặng cảm xúc rất lớn (cái chết, chia ly) khi khán giả cần một khoảng thở.',
    'Nhân vật mất ý thức, chìm vào giấc ngủ, qua đời hoặc tỉnh lại.',
    'Chuyển sang một mốc thời gian xa: nhiều năm sau, một mùa khác, một thế hệ khác.',
    'Không nên dùng giữa các cảnh trong cùng một chuỗi hành động liên tục: fade làm mất đà và khiến phim trông cũ, như chỗ chèn quảng cáo của truyền hình.',
  ],
  howTo: [
    'Quyết định từ bản dựng thô: fade là dấu câu mạnh, nên đánh dấu trước những điểm ngắt chương của phim và giới hạn số lượng.',
    'Chọn cú máy kết thúc có độ tĩnh: hình đứng yên hoặc chuyển động chậm, để fade out không cắt ngang một hành động đang dở.',
    'Đặt độ dài: fade out kết cảnh thường 1–3 giây (24–72 frame ở 24 fps); fade in mở cảnh có thể ngắn hơn. Dip to black giữa hai cảnh thường 6–12 frame mỗi phía.',
    'Trong phần mềm dựng, dùng hiệu ứng fade hoặc dip to color, hoặc đặt keyframe độ mờ (opacity) của clip trên nền đen. Chọn đường cong: tuyến tính cho fade đều, đường cong chậm dần ở cuối cho fade mềm hơn với mắt.',
    'Xử lý âm thanh tương ứng: tiếng có thể mờ cùng hình, mờ trước hình, hoặc kéo dài qua màn đen làm cầu nối sang cảnh sau.',
    'Quyết định độ dài màn đen: vài frame cho một chuyển cảnh nhẹ, vài giây cho một ngắt chương nặng. Trong màn đen, khán giả rất nhạy với âm thanh, nên cân nhắc giữ im lặng hoặc một âm sắc riêng.',
    'Với fade sang trắng hoặc sang màu, kiểm tra trên màn hình đã căn chỉnh và trong khâu DI: fade trắng quá sáng có thể gây chói, fade màu phải đúng sắc độ đã định.',
  ],
  pitfalls: [
    'Lạm dụng fade giữa mọi cảnh: phim mất nhịp, trông như phim truyền hình cũ hay video nghiệp dư.',
    'Nhiều fade out liên tiếp ở cuối phim khiến khán giả tưởng phim đã hết nhiều lần, làm phần kết lê thê.',
    'Fade quá nhanh trông như lỗi kỹ thuật, quá chậm làm cảnh nặng nề; thử nhiều độ dài và xem lại trên màn hình lớn.',
    'Quên âm thanh: hình đã đen nhưng tiếng bị cắt cụt hoặc vẫn ở mức cao, làm hỏng cảm giác lắng đọng.',
  ],
  specs: [
    { label: 'Fade out kết cảnh', value: '1–3 giây (24–72 frame ở 24 fps)' },
    { label: 'Dip to black', value: '6–12 frame mỗi phía' },
    { label: 'Màn đen ở giữa', value: 'Vài frame tới vài giây, tuỳ độ nặng của điểm ngắt' },
    { label: 'Màu đích', value: 'Đen (phổ biến nhất), trắng, hoặc một màu chủ đề' },
    { label: 'Đường cong', value: 'Tuyến tính, hoặc chậm dần ở cuối để mềm hơn' },
  ],
  variants: [
    {
      name: 'Fade to black',
      text: 'Dạng chuẩn: hình chìm vào màn đen, thường để kết thúc một cảnh, một hồi hay cả bộ phim.',
    },
    {
      name: 'Fade to white',
      text: 'Hình loá dần thành trắng, thường gợi cái chết, sự siêu thoát, ký ức hay trạng thái quá tải giác quan.',
    },
    {
      name: 'Fade sang màu',
      text: 'Hình chìm vào một màu chủ đề, như màu đỏ trong Cries and Whispers của Bergman, biến chuyển cảnh thành một phần của hệ màu biểu tượng.',
    },
    {
      name: 'Dip to black',
      text: 'Fade out và fade in rất nhanh liền nhau, vài frame mỗi phía, dùng như một nhịp ngắt nhẹ trong dựng hiện đại, phim tài liệu và video trên mạng.',
    },
  ],
  examples: [
    {
      film: 'Sunset Boulevard',
      year: 1950,
      director: 'Billy Wilder',
      scene:
        'Cảnh cuối, Norma Desmond, đã hoàn toàn mất trí, bước xuống cầu thang trước máy quay của cánh phóng viên, tin rằng mình đang đóng phim. Bà tiến thẳng về phía ống kính cho tới khi gương mặt choán khung, hình nhoè đi rồi tan vào màn đen.',
      why: 'Fade out khép phim đúng lúc ảo tưởng của Norma lên tới đỉnh, và hình ảnh tan biến như chính vinh quang đã mất của bà. Khán giả bị bỏ lại với gương mặt ấy trong bóng tối, không còn cảnh nào phía sau để làm dịu.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      scene:
        'Phim mở đầu trong màn đen, chỉ có giọng người làm dịch vụ tang lễ Bonasera nói rằng ông tin vào nước Mỹ. Gương mặt ông hiện dần lên từ bóng tối trong cận cảnh, rồi một cú zoom lùi rất chậm, kéo dài hơn hai phút, dần để lộ căn phòng làm việc tối mờ của Don Corleone.',
      why: 'Lời thoại vang lên trước hình, và gương mặt hiện ra từ bóng tối như thể khán giả đang bước vào một thế giới ngầm. Fade in chậm thiết lập ngay không khí u tối và nhịp trang nghiêm của cả bộ phim.',
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      director: 'Ingmar Bergman',
      scene:
        'Ba chị em ở trong một trang viên, nơi người chị Agnes đang hấp hối. Nhiều cảnh không kết thúc bằng fade về đen mà bằng fade sang màu đỏ thẫm, cùng sắc đỏ phủ kín tường, thảm và rèm của ngôi nhà.',
      why: 'Bergman biến một dấu câu kỹ thuật thành một phần của biểu tượng màu: mỗi lần màn hình chìm vào đỏ, khán giả như bị nhấn vào nội tâm các nhân vật. Bergman từng giải thích rằng từ nhỏ ông đã hình dung tâm hồn mang những sắc đỏ.',
    },
    {
      film: 'The Lord of the Rings: The Return of the King',
      year: 2003,
      director: 'Peter Jackson',
      craft: 'Dựng phim: Jamie Selkirk',
      scene:
        'Sau khi chiếc nhẫn bị huỷ, phim lần lượt khép lại các tuyến truyện: Frodo tỉnh dậy ở Minas Tirith, lễ đăng quang của Aragorn, các hobbit trở về Shire, chuyến ra đi ở Grey Havens. Nhiều cảnh khép lại bằng hình mờ dần, rồi một cảnh mới lại bắt đầu.',
      why: 'Mỗi lần hình mờ đi là một kết thúc tự nhiên, nên khán giả cảm thấy phim kết thúc nhiều lần; đây là lời phàn nàn quen thuộc nhất về phim, dù nhiều người hâm mộ coi đó là cuộc tiễn biệt cần thiết sau ba phần. Ví dụ cho thấy sức mạnh của fade như một dấu chấm câu, và cái giá khi đặt quá nhiều dấu chấm liền nhau.',
    },
  ],
  history:
    'Trong thời phim câm, fade được làm ngay trong máy quay: người quay khép dần khẩu độ hoặc màn trập điều chỉnh được trong lúc quay, khiến hình tối dần trên phim âm bản. Fade cùng [[iris-shot|iris]] xuất hiện từ khoảng những năm 1900 và trở nên phổ biến trong thập niên 1910, khi phim dài cần những dấu ngắt giữa các phần. Vì làm trong máy, mọi quyết định fade phải có từ lúc quay.\n\nTừ thập niên 1930, phòng lab và máy in quang học (optical printer) cho phép tạo fade và dissolve ở hậu kỳ, và Hollywood hình thành một ngữ pháp chặt: cắt thẳng cho sự liên tục trong cảnh, dissolve cho quãng thời gian ngắn, fade cho kết thúc một chuỗi hay một bước nhảy dài. Fade gắn với nhịp kể trang trọng, chậm rãi của phim thời đó.\n\nTừ cuối thập niên 1950, [[french-new-wave|Làn sóng mới Pháp]] rồi [[new-hollywood|Hollywood mới]] dần thay chuyển cảnh quang học bằng cắt thẳng, và fade trở thành một lựa chọn có chủ ý chứ không còn là mặc định. Truyền hình giữ fade to black làm dấu ngắt giữa các hồi trước quảng cáo. Thời dựng phi tuyến, fade chỉ là một hiệu ứng kéo thả, nên dễ bị lạm dụng trong video nghiệp dư; trong phim chuyên nghiệp, nó thường được dành cho mở đầu, kết thúc và những khoảnh khắc cần một khoảng lặng thật sự.',
  milestones: [
    { year: '1900s–1910s', text: 'Fade được làm ngay trong máy quay bằng cách khép khẩu hoặc màn trập, cùng iris trở thành dấu ngắt giữa các phần phim.' },
    { year: '1930s', text: 'Máy in quang học đưa fade và dissolve sang khâu hậu kỳ; ngữ pháp cổ điển dành fade cho những điểm ngắt lớn.' },
    { year: '1950', text: 'Sunset Boulevard khép phim bằng gương mặt Norma Desmond nhoè đi rồi tan vào bóng tối.' },
    { year: '1960s', text: 'Làn sóng mới và các phong trào trẻ thay dần chuyển cảnh quang học bằng cắt thẳng; fade thôi là mặc định.' },
    { year: '1972', text: 'Cries and Whispers của Bergman thay fade đen bằng fade đỏ, biến chuyển cảnh thành biểu tượng màu.' },
    { year: '1990s', text: 'Dựng phi tuyến biến fade thành hiệu ứng kéo thả, phổ biến tới mức dễ bị lạm dụng.' },
    { year: '2003', text: 'Phần kết nhiều lần mờ dần của The Return of the King thành ví dụ quen thuộc về cái giá của quá nhiều fade.' },
  ],
  artistry:
    'Fade là dấu câu của điện ảnh, và như mọi dấu câu, giá trị của nó nằm ở chỗ đặt. Trong phim cổ điển, nó cho câu chuyện nhịp thở của một cuốn tiểu thuyết, chia thành từng chương rõ ràng. Màn đen giữa hai cảnh không trống rỗng: đó là lúc khán giả tự ngẫm lại điều vừa thấy, và đạo diễn giỏi biết khoảng lặng ấy dài bao nhiêu là đủ. Những người như Bergman còn biến fade thành một phần của hệ biểu tượng, khi chính màu của màn hình trống cũng mang nghĩa.\n\nNgày nay fade bị coi là lựa chọn cũ, thậm chí vụng, nếu dùng giữa các cảnh thông thường; nhịp phim hiện đại ưa cắt thẳng và [[smash-cut|cắt sốc]]. Chính vì hiếm, một fade đặt đúng chỗ lại có sức nặng hơn trước. Giới hạn của nó là luôn mang nghĩa kết thúc: đặt quá nhiều fade, như phần cuối The Return of the King, và khán giả sẽ liên tục tưởng phim đã hết.',
  ratings: { difficulty: 1, impact: 2, ubiquity: 4, cost: 1 },
  moods: ['calm', 'melancholy', 'nostalgia', 'dreamlike'],
  related: [
    { id: 'dissolve', note: 'Họ hàng gần nhất: dissolve chồng hai hình lên nhau, fade đi qua một màu đặc; dissolve thường chỉ một quãng thời gian ngắn hơn.' },
    { id: 'standard-cut', note: 'Đối lập về tốc độ: cắt thẳng tức thì và trung tính, fade chậm và mang nghĩa kết thúc.' },
    { id: 'iris-shot', note: 'Chuyển cảnh song hành thời phim câm: hình thu lại qua một vòng tròn thay vì tối đều cả khung.' },
    { id: 'smash-cut', note: 'Đối cực: smash cut tước đi khoảng lặng mà fade trao cho khán giả.' },
    { id: 'color-symbolism', note: 'Fade sang một màu chủ đề biến chuyển cảnh thành một phần của hệ biểu tượng màu.' },
    { id: 'silence', note: 'Màn đen giữa fade out và fade in thường đi cùng một khoảng im lặng, nhân đôi cảm giác lắng đọng.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Lịch sử kỹ thuật chuyển cảnh, từ fade trong máy quay tới máy in quang học.' },
    { title: 'Film transition', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Film_transition' },
  ],
} satisfies Technique;
