import type { Technique } from '../../types';

export default {
  id: 'frame-within-frame',
  category: 'composition',
  name: 'Frame Within a Frame',
  nameVi: 'Khung trong khung',
  aliases: ['Frame within frame', 'Khung lồng khung', 'Sub-framing', 'Internal framing', 'Surcadrage'],
  tagline: 'Một ô cửa, cửa sổ, tấm gương hay khe hở trong cảnh dựng thêm một khung hình nhỏ quanh nhân vật, ngay bên trong khung hình lớn.',
  definition:
    'Khung trong khung là cách dùng một yếu tố có sẵn trong bối cảnh để viền quanh chủ thể: khung cửa, cửa sổ, vòm cổng, gương, kính xe, khe giữa hai người đứng ở tiền cảnh, cành cây, thậm chí một vùng sáng giữa nền tối. Khung hình của máy quay lúc này chứa một khung thứ hai nhỏ hơn, và chủ thể nằm trong khung nhỏ ấy.\n\nKỹ thuật này thu hẹp vùng nhìn mà không cần đổi ống kính hay cắt cảnh. Phần diện tích nằm ngoài khung nhỏ không bị bỏ đi: nó thành tường, thành bóng tối, thành khoảng cách giữa người xem và người được xem. Khác với [[negative-space]], vốn để trống quanh chủ thể, khung trong khung chủ động bao vây chủ thể bằng một đường viền có hình dạng và có nghĩa.',
  purpose: [
    'Tập trung sự chú ý: đường viền bên trong hoạt động như một mũi tên bốn phía, mắt bị giữ lại ở chủ thể dù khung ngoài rất rộng.',
    'Giam cầm: nhân vật lọt trong ô cửa, song cửa, hành lang hẹp trông như bị nhốt trong hoàn cảnh, lề thói hoặc cuộc hôn nhân của mình.',
    'Đặt khán giả vào vị trí kẻ nhìn trộm: nhìn qua khe cửa, cửa sổ, rèm tạo cảm giác đang thấy điều không dành cho mình.',
    'Chia tầng không gian và quan hệ: người trong khung và người ngoài khung thuộc hai thế giới, một ngưỡng cửa đủ để nói ai thuộc về đâu.',
    'Thêm chiều sâu: lớp viền ở tiền cảnh, chủ thể ở trung cảnh và nền phía sau tạo ba lớp rõ ràng trên một hình ảnh phẳng.',
    'Đổi tỉ lệ khung tạm thời: một khe dọc hẹp biến màn ảnh rộng thành khung đứng, hợp với chân dung hoặc khoảnh khắc ngột ngạt.',
  ],
  whenToUse: [
    'Nhân vật bị mắc kẹt, bị theo dõi hoặc đang tự cô lập mình.',
    'Cảnh nhìn lén, nghe lén, hoặc khi điểm nhìn thuộc về một người đứng ngoài.',
    'Khoảnh khắc bước qua ngưỡng: rời nhà, trở về, bị đóng cửa trước mặt.',
    'Cảnh rộng cần giữ bối cảnh nhưng vẫn muốn mắt khán giả dừng ở một người.',
    'Hai tuyến hành động cùng lúc trong một cú máy: mỗi tuyến một khung, ví dụ một người ở phòng trong, một người ở phòng ngoài.',
    'Không nên dùng khi viền tiền cảnh sáng hoặc chi tiết hơn chủ thể: mắt sẽ dừng ở viền.',
  ],
  howTo: [
    'Khảo sát bối cảnh để tìm các lỗ mở: cửa, cửa sổ, gương, vòm, kệ sách rỗng, cửa kính xe. Đứng lùi sang phòng bên và nhìn xuyên qua trước khi quyết định vị trí máy.',
    'Đặt máy cách khung viền 1,5–4 m. Càng lùi xa và dùng tiêu cự dài (50–85mm), khung viền càng ôm sát chủ thể; ống rộng 24–35mm cho thấy nhiều tường quanh ô cửa hơn.',
    'Quyết định viền nét hay mờ. Viền nét (T5.6–T8) nhấn mạnh kiến trúc và sự giam cầm; viền mờ (T2–T2.8, viền sát ống kính) tạo cảm giác nhìn trộm và mềm hơn.',
    'Chiếu sáng chủ thể sáng hơn viền ít nhất 1,5–2 stop. Viền tối hoặc silhouette là an toàn nhất; tắt đèn phòng đặt máy, chỉ thắp phòng có diễn viên.',
    'Dàn diễn viên để họ dừng đúng trong ô viền ở câu thoại quan trọng. Đánh dấu điểm đứng, vì lệch 20–30 cm là vai hoặc mặt đã bị mép cửa cắt.',
    'Cân khung viền: mép cửa phải thẳng đứng thật, song song với mép khung hình. Dùng bọt thuỷ và chỉnh tilt, tránh ống quá rộng gây méo.',
    'Nếu muốn khung thay đổi theo cảnh, cho một yếu tố chuyển động: cánh cửa khép dần, người đi ngang che bớt, máy dolly ngang làm ô cửa trượt qua nhân vật.',
    'Phương án ít tiền: dùng hai diễn viên quần chúng đứng quay lưng ở tiền cảnh, một tấm rèm, hoặc cầm một vật (lá cây, mép kính) sát ống kính để tạo viền mờ.',
  ],
  pitfalls: [
    'Viền hút mắt hơn chủ thể vì sáng hơn, nhiều màu hơn hoặc nét hơn. Hạ sáng, làm mờ hoặc đơn giản hoá viền.',
    'Mép viền cắt qua mặt hoặc khớp cổ, khớp gối của nhân vật do sai điểm đứng. Tập lại blocking và đánh dấu sàn.',
    'Viền nghiêng lệch nhẹ so với mép khung hình, trông như máy đặt ẩu. Hoặc song song tuyệt đối, hoặc nghiêng hẳn có chủ ý.',
    'Dùng như trang trí: mọi cảnh đều quay qua một ô cửa mà không có ai đang nhìn, không ai bị nhốt. Kỹ thuật mất nghĩa và làm chậm nhịp phim.',
  ],
  specs: [
    { label: 'Khoảng cách tới viền', value: '1,5–4 m; viền mờ thì 10–50 cm trước ống kính' },
    { label: 'Ống kính', value: '50–85mm để viền ôm sát; 24–35mm để thấy cả bức tường' },
    { label: 'Chênh sáng', value: 'Chủ thể sáng hơn viền 1,5–2 stop trở lên' },
    { label: 'Khẩu độ', value: 'T5.6–T8 cho viền nét; T2–T2.8 cho viền mờ' },
    { label: 'Vật tạo viền', value: 'Cửa, cửa sổ, gương, vòm, kính xe, người ở tiền cảnh' },
  ],
  variants: [
    {
      name: 'Khung kiến trúc',
      text: 'Cửa, cửa sổ, vòm cổng, hành lang. Dạng phổ biến nhất, thường mang nghĩa ngưỡng cửa hoặc giam cầm.',
    },
    {
      name: 'Khung gương và kính',
      text: 'Nhân vật hiện ra trong gương, kính chiếu hậu, cửa kính. Vừa viền vừa nhân đôi hình ảnh, hay dùng cho nhân vật có hai mặt. Xem thêm mirror shot.',
    },
    {
      name: 'Khung cơ thể',
      text: 'Khoảng trống giữa hai người đứng ở tiền cảnh, dưới một cánh tay, qua một cái chân co. Nhấn mạnh quan hệ quyền lực giữa người làm khung và người trong khung.',
    },
    {
      name: 'Khung ánh sáng',
      text: 'Không có vật viền, chỉ có một vùng sáng giữa bóng tối: vệt đèn pin, ô sáng từ cửa hắt vào. Gần với thủ pháp iris của phim câm.',
    },
    {
      name: 'Khung màn hình',
      text: 'Tivi, màn hình giám sát, điện thoại, kính ngắm trong cảnh. Đặt câu hỏi về việc nhìn và bị ghi hình.',
    },
  ],
  examples: [
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene:
        'Jeff ngồi xe lăn nhìn sang dãy nhà đối diện. Mỗi ô cửa sổ là một khung hình nhỏ chứa một câu chuyện: cô vũ công, nhạc sĩ, người phụ nữ cô đơn, vợ chồng Thorwald.',
      why: 'Cả bộ phim là một chuỗi khung trong khung, biến việc xem phim thành chủ đề. Khán giả nhìn trộm cùng Jeff và phải tự hỏi mình có quyền nhìn không.',
    },
    {
      film: 'The Searchers',
      year: 1956,
      director: 'John Ford',
      craft: 'Quay phim: Winton C. Hoch',
      scene:
        'Phim mở bằng một cánh cửa mở ra từ trong nhà tối, nhìn ra Monument Valley rực nắng, và khép lại bằng Ethan đứng trong đúng khung cửa ấy rồi quay lưng bỏ đi trước khi cửa đóng.',
      why: 'Khung cửa tách mái ấm khỏi hoang dã. Ethan đưa được mọi người vào trong nhưng bản thân ở lại bên ngoài, và một ô cửa đủ nói hết điều đó.',
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: 'Quay phim: Robert Surtees',
      scene:
        'Benjamin đứng lúng túng ở cuối phòng, được nhìn qua khoảng tam giác tạo bởi chiếc chân co lên của bà Robinson ở tiền cảnh.',
      why: 'Cơ thể người phụ nữ theo nghĩa đen là cái khung vây lấy chàng trai. Bố cục nói rõ ai đang nắm tình huống trước khi lời thoại kịp nói.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Cảnh cuối: từ phòng ngoài, Kay nhìn qua khung cửa phòng làm việc, thấy các thuộc hạ hôn tay Michael. Một người bước tới đóng cửa, che mất cô.',
      why: 'Khung cửa là ranh giới giữa gia đình và công việc mà Michael hứa sẽ giữ. Cánh cửa khép lại cho thấy Kay bị loại ra khỏi thế giới thật của chồng.',
    },
    {
      film: 'Raise the Red Lantern',
      year: 1991,
      director: 'Zhang Yimou',
      craft: 'Quay phim: Zhao Fei',
      scene:
        'Tụng Liên và các bà vợ khác luôn hiện ra giữa những lớp cổng, tường và khoảng sân vuông của phủ họ Trần, được quay chính diện và đối xứng.',
      why: 'Kiến trúc tứ hợp viện tự nó là một hệ thống khung lồng khung. Các nhân vật nữ không bao giờ ra khỏi khung, cũng như không ra khỏi được lề luật của gia tộc.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        'Hai nhân vật chính liên tục được quay qua khe cửa, song cửa sổ, rèm, gương và các góc hành lang chật của khu nhà trọ ở Hong Kong những năm 1960.',
      why: 'Máy quay như một người hàng xóm tò mò. Mối tình không thành bị bao vây bởi ánh mắt người khác, và hai người chỉ được ở cạnh nhau trong những ô hẹp.',
    },
  ],
  history:
    'Hội hoạ châu Âu dùng khung lồng khung từ lâu: các hoạ sĩ Hà Lan thế kỷ 17 như Pieter de Hooch và Vermeer vẽ những căn phòng nhìn xuyên qua cửa sang phòng khác, kéo mắt người xem vào chiều sâu của đời sống riêng tư. Sân khấu có vòm proscenium, vốn đã là một cái khung quanh hành động.\n\nĐiện ảnh câm tìm ra phiên bản riêng bằng mặt nạ và iris: D. W. Griffith và nhà quay phim Billy Bitzer che bớt khung hình thành ô tròn hoặc dải hẹp để nhấn một chi tiết. Khi lối quay này lỗi thời, các đạo diễn chuyển việc tạo khung vào chính bối cảnh. [[yasujiro-ozu|Ozu]] dùng cửa lùa, hành lang và các lớp vách trong nhà Nhật để viền nhân vật trong gần như mọi cảnh nội. John Ford biến khung cửa thành mô-típ trung tâm của The Searchers (1956). [[alfred-hitchcock|Hitchcock]] xây cả Rear Window (1954) quanh các ô cửa sổ.\n\nTừ thập niên 1960, các nhà làm phim hiện đại châu Âu như Antonioni dùng cửa sổ, cột và tường để chia cắt các nhân vật không còn nói chuyện được với nhau. Điện ảnh Hoa ngữ cuối thế kỷ 20, từ Trương Nghệ Mưu đến [[wong-kar-wai|Vương Gia Vệ]], khai thác kiến trúc truyền thống và nhà trọ chật hẹp theo cùng hướng. Ngày nay màn hình trong cảnh (điện thoại, camera giám sát, cuộc gọi video) là dạng khung lồng khung mới nhất.',
  milestones: [
    { year: 'Thế kỷ 17', text: 'Tranh nội thất Hà Lan của de Hooch và Vermeer nhìn xuyên qua cửa sang phòng bên, tiền thân của khung trong khung.' },
    { year: '1910s', text: 'Griffith và Billy Bitzer dùng iris và mặt nạ để thu hẹp khung hình quanh chi tiết cần nhấn.' },
    { year: '1954', text: 'Rear Window biến các ô cửa sổ thành những màn ảnh nhỏ và việc nhìn thành chủ đề của phim.' },
    { year: '1956', text: 'The Searchers mở và kết bằng cùng một khung cửa, hình ảnh được trích dẫn nhiều nhất của kỹ thuật này.' },
    { year: '1972', text: 'The Godfather kết thúc bằng cánh cửa đóng lại trước mặt Kay.' },
    { year: '2000', text: 'In the Mood for Love dùng khe cửa, gương và hành lang hẹp trong gần như mọi cảnh.' },
  ],
  artistry:
    'Khung trong khung là một trong số ít kỹ thuật bố cục mang sẵn ẩn dụ: mọi ô cửa đều là một ngưỡng, mọi cửa sổ đều có người nhìn và người bị nhìn. Vì thế nó hợp với những đạo diễn kể chuyện về ranh giới: Ford với mái nhà và hoang dã, Hitchcock với ham muốn nhìn trộm, Vương Gia Vệ với dư luận. Nó cũng là kỹ thuật tự phản tư tự nhiên nhất của điện ảnh, vì nó nhắc khán giả rằng họ cũng đang nhìn qua một cái khung.\n\nChính sự giàu nghĩa ấy làm nó dễ bị lạm dụng. Trong nhiều phim truyền hình và phim nghệ thuật gần đây, quay qua ô cửa trở thành cách rẻ nhất để một cảnh thoại trông có suy nghĩ. Dấu hiệu của cách dùng tốt là khung có biến đổi hoặc có hệ quả: cửa đóng lại, nhân vật bước ra khỏi khung, hoặc cái khung quay lại ở cuối phim với nghĩa khác. Một khung lồng khung chỉ xuất hiện một lần, đúng lúc, thường mạnh hơn mười khung đẹp rải đều.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 4, cost: 1 },
  moods: ['isolation', 'intimacy', 'mystery', 'tension', 'melancholy'],
  related: [
    { id: 'mirror-shot', note: 'Tấm gương là một cái khung đặc biệt: vừa viền vừa nhân đôi nhân vật.' },
    { id: 'depth-staging', note: 'Viền ở tiền cảnh là lớp đầu tiên của dàn cảnh theo chiều sâu.' },
    { id: 'negative-space', note: 'Cùng làm nhân vật nhỏ lại, nhưng một bên dùng khoảng trống, một bên dùng vật bao quanh.' },
    { id: 'point-of-view', note: 'Nhìn qua khe cửa hay ống nhòm thường được hiểu là điểm nhìn của một nhân vật đang quan sát.' },
    { id: 'silhouette', note: 'Viền tối trước nền sáng, hoặc nhân vật thành bóng đen trong ô cửa sáng, là cách chiếu sáng tự nhiên nhất cho kỹ thuật này.' },
    { id: 'iris-shot', note: 'Tổ tiên quang học: thu hẹp khung bằng mặt nạ trong máy thay vì bằng bối cảnh.' },
    { id: 'aspect-ratio', note: 'Khung lồng khung đổi tỉ lệ khung hiệu dụng ngay trong cảnh mà không cần đổi định dạng.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Cinematic Storytelling', author: 'Jennifer Van Sijll', year: 2005, kind: 'book', note: 'Có mục riêng về khung trong khung với ví dụ kịch bản và hình ảnh.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Framing (visual arts)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Framing_(visual_arts)' },
  ],
} satisfies Technique;
