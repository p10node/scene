import type { Technique } from '../../types';

export default {
  id: 'foley',
  category: 'sound',
  name: 'Foley',
  nameVi: 'Tiếng động Foley',
  aliases: ['Foley art', 'Foley effects', 'Làm tiếng động', 'Tiếng động hậu kỳ'],
  tagline: 'Một người đứng trong phòng thu, mắt nhìn màn hình, bước đúng nhịp chân diễn viên trên khay sỏi: tiếng động được diễn lại khớp từng khung hình.',
  definition:
    'Foley là kỹ thuật tạo lại các tiếng động gắn với chuyển động của nhân vật bằng cách diễn chúng trong phòng thu, đồng bộ với hình đang chiếu: tiếng bước chân, tiếng quần áo sột soạt, tiếng tách cà phê đặt xuống bàn, tiếng chìa khoá, tiếng nắm đấm. Người thực hiện gọi là Foley artist (hay Foley walker), xem hình trên màn và dùng chân, tay, đạo cụ để diễn âm thanh trước micro. Tên kỹ thuật lấy theo Jack Foley, người đặt nền cho nghề này tại Universal cuối thập niên 1920.\n\nFoley khác với hiệu ứng cứng (hard effects) như tiếng súng, tiếng nổ, tiếng xe, thường lấy từ thư viện hoặc thu riêng, và khác với thiết kế âm thanh (sound design) tạo ra những âm thanh không có thật. Mục tiêu của Foley là làm cho thế giới [[diegetic-sound|nội cảnh]] nghe thật, chi tiết và gần gũi hơn tiếng thu tại trường quay, vốn ưu tiên lời thoại và thường thiếu những tiếng động nhỏ.',
  purpose: [
    'Làm thế giới phim có xúc giác: tiếng vải, tiếng da, tiếng bước chân đúng chất liệu cho khán giả cảm nhận cơ thể nhân vật và bề mặt của không gian.',
    'Kiểm soát chi tiết: tách riêng từng tiếng động giúp người mix nhấn hoặc giảm từng hành động, hướng sự chú ý của khán giả.',
    'Xây dựng nhân vật: kiểu bước chân, tiếng giày, tiếng trang sức cho biết tính cách và trạng thái, như tiếng giày cao gót gấp gáp hay bước chân lê mệt mỏi.',
    'Phóng đại để tạo cảm xúc: cú đấm, tiếng xương gãy, nhát dao được làm to và giàu hơn đời thực để khán giả cảm nhận sức mạnh và đau đớn.',
    'Phục vụ phát hành quốc tế: Foley là phần chính của bản M&E (music and effects), giữ nguyên tiếng động khi thoại được lồng sang ngôn ngữ khác.',
  ],
  whenToUse: [
    'Hầu như mọi phim truyện và phim truyền hình chuyên nghiệp, vì tiếng thu tại trường quay hiếm khi đủ chi tiết.',
    'Cảnh đã thay thoại bằng ADR: khi tiếng trường quay bị bỏ, mọi tiếng động đi kèm phải làm lại.',
    'Cận cảnh tay, đồ vật, chi tiết cần tiếng động gần, rõ và sạch.',
    'Phim hoạt hình và phim nhiều kỹ xảo, nơi không có tiếng thật nào từ trường quay.',
    'Phim cần bản M&E cho thị trường quốc tế.',
  ],
  howTo: [
    'Sau khi khoá hình, Foley supervisor xem phim cùng đạo diễn và giám sát âm thanh để lập cue list: liệt kê từng nhân vật, từng đoạn bước chân, từng đạo cụ cần làm theo timecode.',
    'Chuẩn bị phòng thu Foley: sàn có các hố (pit) chứa sỏi, cát, đất, lá khô, cùng các mặt sàn gỗ, gạch, bê tông, kim loại; tủ giày đủ kiểu và kho đạo cụ. Phòng phải rất yên tĩnh và ít vang.',
    'Thu bước chân (feet) trước: Foley artist xem hình trên màn, bước tại chỗ đúng nhịp diễn viên, đổi giày và mặt sàn theo từng nhân vật. Mỗi nhân vật chính thường có một track riêng.',
    'Thu lớp quần áo (cloth, moves): cọ, vò các loại vải gần micro để tạo tiếng chuyển động liên tục cho cả cảnh, kể cả khi nhân vật chỉ hơi nhúc nhích.',
    'Thu tiếng đạo cụ (props, specifics): cốc chén, chìa khoá, giấy tờ, cửa, vũ khí, va chạm cơ thể. Đạo cụ không cần giống vật thật, chỉ cần nghe đúng: bẻ cần tây cho tiếng xương gãy, đập găng da cho tiếng đấm.',
    'Foley mixer ghi bằng micro shotgun hoặc condenser cách nguồn khoảng 0,5–1,5 m, 24-bit/48 kHz, đổi khoảng cách micro để khớp phối cảnh từng cỡ cảnh. Foley editor sau đó căn từng tiếng theo frame và dọn dẹp.',
    'Ở phòng mix, đặt Foley dưới thoại và nhạc, thêm reverb và EQ theo không gian của cảnh để tiếng động không bị dán lên hình. Kiểm tra bản M&E: mọi hành động phải có tiếng khi thoại bị rút ra.',
    'Ít tiền: một góc phòng lót chăn, vài tấm ván, khay sỏi, túi bột ngô cho tiếng giẫm tuyết, một micro shotgun và nhiều kiên nhẫn đã đủ làm Foley cho phim ngắn.',
  ],
  pitfalls: [
    'Foley quá to hoặc quá sạch so với không gian: tiếng bước chân nghe như trong phòng thu chứ không phải trên phố. Thêm không gian, giảm mức, lọc theo khoảng cách.',
    'Lệch sync vài frame: tiếng bước chân hay va chạm lệch hình lộ ra ngay. Căn từng tiếng theo frame ở khâu Foley editing.',
    'Dùng cùng một đôi giày cho mọi nhân vật khiến họ nghe giống nhau. Chọn giày và cách đi riêng cho từng người.',
    'Bỏ sót lớp quần áo: thiếu tiếng vải khiến cảnh nghe trống và giả dù bước chân đã đủ.',
    'Quên bản M&E: khi thoại bị rút ra để lồng tiếng, những tiếng động nhỏ vốn nằm lẫn trong tiếng trường quay biến mất theo.',
  ],
  specs: [
    { label: 'Ba lớp Foley', value: 'Bước chân, quần áo, đạo cụ' },
    { label: 'Khoảng cách micro', value: 'Khoảng 0,5–1,5 m, tuỳ cỡ cảnh' },
    { label: 'Ê-kíp phòng Foley', value: '1–2 Foley artist, 1 Foley mixer, Foley editor' },
    { label: 'Định dạng ghi', value: 'WAV 24-bit, 48 kHz, mỗi nhân vật một track' },
    { label: 'Sản phẩm giao', value: 'Foley stem, nằm trong bản M&E quốc tế' },
  ],
  variants: [
    {
      name: 'Bước chân (feet)',
      text: 'Lớp quan trọng và tốn công nhất. Mỗi nhân vật có đôi giày, mặt sàn, trọng lượng và nhịp đi riêng, được diễn lại theo từng bước trên hình.',
    },
    {
      name: 'Quần áo (cloth)',
      text: 'Tiếng vải cọ xát theo chuyển động cơ thể. Thường thu một lượt cho cả cảnh, tạo lớp nền sống động mà khán giả không ý thức được.',
    },
    {
      name: 'Đạo cụ (props)',
      text: 'Tiếng của những vật nhân vật cầm, chạm, ném: chìa khoá, cốc, súng, giấy. Đạo cụ phòng thu thường khác vật thật nhưng nghe thuyết phục hơn.',
    },
    {
      name: 'Foley phóng đại',
      text: 'Tiếng động được làm to, giàu và rõ hơn đời thực cho hiệu quả kịch tính hoặc hài, như tiếng đấm trong phim võ thuật Hồng Kông hay tiếng đồ vật trong phim của Jacques Tati.',
    },
  ],
  examples: [
    {
      film: 'Playtime',
      year: 1967,
      director: 'Jacques Tati',
      scene:
        'Ông Hulot ngồi chờ trong sảnh kính của một toà nhà văn phòng. Ông Giffard, người Hulot cần gặp, bước tới từ cuối hành lang dài, tiếng giày gõ đều kéo dài như vô tận; chiếc ghế nệm phát ra tiếng xì khi Hulot ngồi xuống rồi từ từ phồng lại.',
      why: 'Tati làm âm thanh ở hậu kỳ và phóng đại các tiếng động nhỏ để chế giễu thế giới hiện đại lạnh lẽo. Foley ở đây không chỉ làm cảnh thật hơn mà chính là nguồn gây cười, biến đồ vật thành nhân vật.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      director: 'Sergio Leone',
      scene:
        'Mở phim, ba tay súng chờ tàu ở một nhà ga hoang. Gần mười phút không có nhạc nền và hầu như không lời: tiếng cối xay gió kẽo kẹt, giọt nước nhỏ đều lên vành mũ, con ruồi vo ve quanh mặt, tiếng bẻ khớp ngón tay.',
      why: 'Như thông lệ của điện ảnh Ý thời đó, phim không thu tiếng đồng bộ và âm thanh được làm lại ở hậu kỳ. Những tiếng động nhỏ được phóng to, tách bạch, kéo dài sự chờ đợi đến nghẹt thở và biến sự tĩnh lặng của miền Tây thành một bản nhạc cụ thể.',
    },
    {
      film: 'Monty Python and the Holy Grail',
      year: 1975,
      director: 'Terry Gilliam, Terry Jones',
      scene:
        'Vua Arthur "cưỡi ngựa" qua miền quê nước Anh mà không có con ngựa nào: người hầu Patsy chạy theo sau, gõ hai nửa vỏ dừa vào nhau để tạo tiếng vó ngựa. Một người lính gác thành còn cật vấn họ lấy dừa ở đâu.',
      why: 'Trò đùa hoạt động vì khán giả biết vỏ dừa là mánh tạo tiếng vó ngựa kinh điển của kịch phát thanh và phòng thu Foley. Phim lôi công cụ của phòng thu ra trước máy quay, biến nó thành câu chuyện cười về sự giả tạo của điện ảnh.',
    },
    {
      film: 'Raging Bull',
      year: 1980,
      director: 'Martin Scorsese',
      craft: 'Âm thanh: Frank Warner',
      scene:
        'Các trận đấu của Jake LaMotta trên võ đài: mỗi cú đấm vang lên nặng, ướt, méo mó, xen tiếng đám đông và tiếng đèn flash máy ảnh, có lúc âm thanh gần như im bặt.',
      why: 'Frank Warner phối nhiều chất liệu khác nhau, kể cả tiếng động vật, để mỗi cú đấm nghe như một va chạm thể xác hơn là một cú đánh thể thao, và giữ kín cách làm. Âm thanh biến võ đài thành nơi Jake tự trừng phạt mình.',
    },
    {
      film: 'Berberian Sound Studio',
      year: 2012,
      director: 'Peter Strickland',
      scene:
        'Gilderoy, một kỹ sư âm thanh người Anh, sang Ý làm hậu kỳ cho một phim kinh dị giallo. Trong phòng thu, các Foley artist đâm, bổ, vặn đủ loại rau củ quả để tạo tiếng giết chóc khớp với những hình ảnh mà khán giả không bao giờ được thấy.',
      why: 'Phim lấy chính công việc Foley làm đề tài: bạo lực chỉ tồn tại qua tiếng rau củ bị đập nát, và sự tách rời giữa âm thanh và hình dần ăn mòn tâm trí nhân vật. Nó cho thấy Foley có thể tạo ra nỗi kinh hoàng thật từ những vật vô hại nhất.',
    },
  ],
  history:
    'Trước phim có tiếng, kịch phát thanh những năm 1920 đã có những người tạo tiếng động trực tiếp trong phòng thu bằng vỏ dừa, giấy bóng kính, cửa giả. Khi phim có tiếng ra đời, micro trên trường quay chủ yếu phục vụ lời thoại và thường không bắt được tiếng động nhỏ. Jack Foley (1891–1967), làm việc tại Universal, tham gia bổ sung âm thanh cho Show Boat (1929), một phim quay câm được chuyển thành phim có tiếng một phần. Ông cùng đồng nghiệp xem phim chiếu trên màn và diễn tiếng động trực tiếp, thu một lượt trên một băng tiếng.\n\nPhương pháp ấy được các hãng phim áp dụng và tên Foley dần trở thành tên gọi chung của nghề. Từ thập niên 1950, băng từ cho phép thu lại và cắt ghép tiếng động dễ dàng hơn. Điện ảnh Ý thời hậu chiến, vốn quay không thu tiếng đồng bộ, làm lại toàn bộ âm thanh ở hậu kỳ, và Foley trở thành phần không thể thiếu. Việc phát hành quốc tế với bản M&E để lồng tiếng tiếp tục củng cố vai trò của nghề.\n\nThu âm nhiều track từ thập niên 1970, rồi máy trạm số như Pro Tools từ thập niên 1990, cho phép tách mỗi nhân vật, mỗi đạo cụ thành track riêng và căn sync theo từng frame. Danh nghĩa Foley artist xuất hiện ngày càng thường xuyên trong phần ghi danh. Ngày nay, dù có những thư viện tiếng động khổng lồ, hầu hết phim truyện chuyên nghiệp vẫn làm Foley bằng người thật, vì không thư viện nào khớp chính xác từng bước chân của một diễn viên.',
  milestones: [
    { year: 'thập niên 1920', text: 'Kịch phát thanh dùng người tạo tiếng động trực tiếp trong phòng thu, tiền thân của nghề Foley.' },
    { year: '1929', text: 'Jack Foley cùng đồng nghiệp diễn tiếng động khớp hình cho Show Boat của Universal.' },
    { year: 'thập niên 1950', text: 'Băng từ giúp thu và cắt ghép tiếng động linh hoạt; điện ảnh Ý làm toàn bộ âm thanh ở hậu kỳ.' },
    { year: '1967', text: 'Playtime của Jacques Tati cho thấy tiếng động diễn lại và phóng đại có thể là chất liệu hài và phong cách.' },
    { year: 'thập niên 1990', text: 'Máy trạm âm thanh số cho phép căn từng tiếng Foley theo frame và tách hàng chục track.' },
  ],
  artistry:
    'Foley là nghề thủ công bậc nhất của hậu kỳ: không phần mềm nào thay được một người diễn lại bước chân với đúng trọng lượng, nhịp và cảm xúc của nhân vật. Foley artist giỏi không chỉ bắt chước âm thanh mà diễn nó, đọc được nhân vật đang vội, đang sợ hay đang say qua cách họ đặt chân. Phần thưởng của nghề là sự vô hình: khi Foley tốt, khán giả không bao giờ biết rằng tiếng chiếc áo khoác ấy được tạo ra bởi một người khác, trong một căn phòng khác, nhiều tháng sau.\n\nGiới hạn của Foley là nguy cơ quá tay: tiếng động to, sạch, giống nhau giữa các phim tạo ra một thứ âm thanh điện ảnh chuẩn hoá, xa đời thực. Một số nhà làm phim theo đuổi tiếng trường quay thô, như các phim [[dogme-95|Dogme 95]], chính để thoát khỏi lớp hoàn thiện đó. Nhưng phim của Tati, Leone hay Scorsese cho thấy Foley không chỉ là kỹ thuật tái tạo mà có thể là phong cách: tiếng động được phóng đại, cách điệu hoá để nói điều hình ảnh không nói.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 3 },
  moods: ['realism', 'intimacy', 'tension', 'comedy'],
  related: [
    { id: 'diegetic-sound', note: 'Foley tạo ra phần lớn tiếng động nội cảnh mà khán giả tin là thu tại hiện trường.' },
    { id: 'offscreen-sound', note: 'Bước chân, tiếng cửa ngoài khung thường được làm bằng Foley rồi đặt vào không gian khi mix.' },
    { id: 'silence', note: 'Trong cảnh lặng, vài tiếng Foley nhỏ như tiếng thở, tiếng vải trở thành tâm điểm của âm thanh.' },
    { id: 'insert-shot', note: 'Cận cảnh đồ vật cần tiếng Foley gần, rõ, khớp từng chuyển động của tay.' },
    { id: 'slow-motion', note: 'Hình quay chậm không có tiếng thật đi kèm nên hầu như luôn cần Foley hoặc thiết kế âm thanh riêng.' },
  ],
  references: [
    { title: 'The Foley Grail: The Art of Performing Sound for Film, Games, and Animation', author: 'Vanessa Theme Ament', year: 2009, kind: 'book' },
    { title: 'Sound Design: The Expressive Power of Music, Voice, and Sound Effects in Cinema', author: 'David Sonnenschein', year: 2001, kind: 'book' },
    { title: 'Foley (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Foley_(filmmaking)' },
  ],
} satisfies Technique;
