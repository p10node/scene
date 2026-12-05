import type { Technique } from '../../types';

export default {
  id: 'chiaroscuro',
  category: 'lighting',
  name: 'Chiaroscuro',
  nameVi: 'Sáng tối tương phản',
  aliases: ['Clair-obscur', 'Tenebrism', 'Tenebrismo', 'Phép sáng tối'],
  tagline: 'Gương mặt và bàn tay nổi lên từ bóng đen sâu thẳm như trong tranh Caravaggio, ranh giới sáng tối sắc như dao.',
  definition:
    'Chiaroscuro (tiếng Ý: chiaro là sáng, scuro là tối) là thuật ngữ hội hoạ chỉ việc dùng tương phản mạnh giữa sáng và tối để tạo khối ba chiều và kịch tính. Trong điện ảnh, nó chỉ lối chiếu sáng mà một hoặc vài nguồn có hướng rõ rơi lên chủ thể, phần còn lại chìm trong bóng đen sâu; ranh giới giữa vùng sáng và vùng tối gay gắt, bố cục sáng tối được thiết kế như một bức tranh.\n\nChiaroscuro là một dạng của [[low-key-lighting]], nhưng nhấn mạnh tính tạo hình: ánh sáng không chỉ ít mà còn điêu khắc, chia khung hình thành những khối sáng tối có chủ đích. Dạng cực đoan, gần như chỉ có đen và một vệt sáng, được gọi là tenebrism, gắn với Caravaggio. [[rembrandt-lighting]] là lối chiếu chân dung lấy tên từ một bậc thầy chiaroscuro.',
  purpose: [
    'Kịch tính hoá: tương phản gay gắt đẩy mọi khoảnh khắc lên mức căng thẳng tối đa, như cảnh cao trào trong tranh tôn giáo.',
    'Nặn khối điêu khắc: ánh sáng có hướng làm gương mặt, bàn tay, vải vóc nổi lên như tượng, cho màn ảnh phẳng chiều sâu rõ rệt.',
    'Biểu tượng đạo đức: sáng và tối thành ẩn dụ cho thiện và ác, biết và không biết, phần được thừa nhận và phần bị giấu kín của nhân vật.',
    'Gợi hội hoạ và quá khứ: lối sáng tối cổ điển đặt câu chuyện vào một truyền thống thị giác lâu đời, tạo cảm giác trang trọng, cổ kính.',
  ],
  whenToUse: [
    'Phim cổ trang, phim tiểu sử hoạ sĩ, cảnh tái hiện không gian trước thời có điện, chiếu bằng nến, đuốc, cửa sổ.',
    'Phim noir, phim tội phạm và gia đình quyền lực, nơi nhân vật sống giữa luật lệ và bóng tối.',
    'Cảnh tôn giáo, nghi lễ, khoảnh khắc thức tỉnh hoặc thú tội.',
    'Phim đen trắng, nơi tương phản sáng tối thay thế vai trò phân lớp của màu sắc.',
    'Không nên dùng cho phim cần cảm giác gần gũi đời thường hoặc tả thực kiểu tư liệu: tính dàn dựng của nó quá rõ.',
  ],
  howTo: [
    'Phác bố cục sáng tối trước khi đặt đèn: xác định đâu là khối sáng chính, đâu là vùng đen, mắt người xem đi theo đường nào.',
    'Dùng một nguồn key duy nhất có hướng mạnh, thường từ bên hoặc từ trên cao một bên, như cửa sổ trên cao trong tranh Caravaggio. Fresnel 1–2 kW hoặc LED gom tia, có thể qua một lớp diffusion mỏng để mép bóng bớt gắt.',
    'Hút sạch ánh sáng phản xạ: tường, sàn, trần tối màu hoặc phủ vải đen, negative fill ở phía bóng. Tỉ lệ sáng tối thường từ 8:1 trở lên.',
    'Cắt chùm sáng thật gọn bằng snoot, grid, flag và barn door để ánh sáng chỉ rơi lên gương mặt, bàn tay hoặc vật quan trọng.',
    'Chỉ đạo diễn viên theo ánh sáng: đánh dấu chính xác vị trí đứng, hướng nghiêng đầu, để gương mặt nằm trong vùng sáng ở đúng khoảnh khắc.',
    'Với cảnh nến, đuốc: dùng ống kính khẩu lớn (T1.3–T2) hoặc cảm biến nhạy, bổ sung đèn nhỏ màu ấm giấu sau vật thể để khuếch đại nguồn thật.',
    'Ít tiền: một đèn LED nhỏ có snoot làm bằng ống bìa đen, phòng tối, rèm đen, diễn viên mặc trang phục sẫm. Chiaroscuro cần ít đèn nhưng cần nhiều thứ để chặn sáng.',
  ],
  pitfalls: [
    'Tối mà không có hình: bóng đen chiếm khung nhưng vùng sáng không có bố cục, hình ảnh chỉ đơn giản là thiếu sáng.',
    'Mép bóng rơi sai chỗ trên mặt, ví dụ cắt ngang mắt hoặc để mũi đổ bóng che miệng. Kiểm tra từng tư thế của diễn viên trong blocking.',
    'Tràn sáng từ tường và sàn làm vùng đen bị xám, mất độ sâu. Phủ đen bề mặt quanh chủ thể.',
    'Biến thành bản sao tranh cổ: đẹp nhưng tĩnh và trang trí. Ánh sáng phải phục vụ diễn biến kịch, không chỉ tái tạo phong cách.',
  ],
  specs: [
    { label: 'Tỉ lệ sáng tối', value: '8:1 trở lên, vùng tối gần như đen' },
    { label: 'Nguồn chính', value: 'Một key cứng có hướng, từ bên hoặc từ trên một bên' },
    { label: 'Kiểm soát sáng', value: 'Snoot, grid, flag, negative fill, phủ đen bề mặt' },
    { label: 'Cảnh nến', value: 'Ống kính T1.3–T2 hoặc cảm biến nhạy, đèn nhỏ giấu bổ sung' },
  ],
  variants: [
    {
      name: 'Tenebrism',
      text: 'Dạng cực đoan của Caravaggio: nền gần như đen tuyệt đối, một luồng sáng duy nhất làm nổi nhân vật như bị rọi đèn sân khấu.',
    },
    {
      name: 'Chiaroscuro biểu hiện',
      text: 'Bóng đổ lớn, méo mó, đường chéo gay gắt; ánh sáng diễn tả tâm lý hơn là mô tả không gian. Gắn với chủ nghĩa biểu hiện Đức và phim noir.',
    },
    {
      name: 'Chiaroscuro ánh nến',
      text: 'Ánh sáng mềm, ấm từ nến hoặc lửa, rơi nhanh vào bóng tối, gợi tranh Georges de La Tour. Gắn với phim cổ trang quay bằng nguồn sáng thật.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Phòng chiếu tối, các phóng viên bàn về chữ "Rosebud". Họ chỉ hiện ra như những bóng đen cắt ngang luồng sáng từ máy chiếu, người chỉ huy không bao giờ lộ mặt.',
      why: '[[gregg-toland|Gregg Toland]] dùng sáng tối để biến cuộc điều tra thành mê cung: những người đi tìm sự thật về Kane chính họ cũng không có gương mặt.',
    },
    {
      film: 'Ivan the Terrible, Part I',
      year: 1944,
      director: 'Sergei Eisenstein',
      craft: 'Quay phim: Andrei Moskvin (nội cảnh), Eduard Tisse (ngoại cảnh)',
      scene:
        'Trong cung điện, bóng khổng lồ của Sa hoàng Ivan đổ lên tường và vòm trần, lớn hơn nhiều so với chính con người ông.',
      why: 'Ánh sáng nói về quyền lực bằng hình khối: cái bóng là tham vọng và sự hoang tưởng của Ivan, bao trùm cả không gian xung quanh.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Phòng làm việc của Don Vito trong ngày cưới: rèm kéo kín, ánh sáng vàng rơi từ trên xuống, gương mặt nổi lên trên nền gỗ tối, hốc mắt chìm trong bóng.',
      why: 'Đối lập với tiệc cưới ngập nắng bên ngoài, căn phòng sáng tối của [[gordon-willis|Gordon Willis]] là nơi quyền lực thật sự vận hành, khuất khỏi ánh sáng.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Các cảnh đánh bạc và tiệc tối chỉ chiếu bằng nến. Gương mặt nhân vật ấm và mềm, chìm dần vào bóng tối phía sau như tranh thế kỷ 18.',
      why: '[[stanley-kubrick|Kubrick]] dùng ống kính Zeiss khẩu f/0.7 vốn phát triển cho NASA để quay bằng ánh nến thật, cho thấy chiaroscuro có thể sinh ra từ chính nguồn sáng của thời đại được tái hiện.',
    },
    {
      film: 'Caravaggio',
      year: 1986,
      director: 'Derek Jarman',
      craft: 'Quay phim: Gabriel Beristain',
      scene:
        'Hoạ sĩ dàn dựng người mẫu cho các bức tranh của mình trong xưởng tối, một luồng sáng từ trên cao một bên rọi xuống những thân hình và tấm vải.',
      why: 'Phim Anh này tái tạo trực tiếp tenebrism của Caravaggio, biến việc chiếu sáng thành đề tài: xem phim là xem cách ánh sáng tạo ra hình ảnh.',
    },
    {
      film: 'The Lighthouse',
      year: 2019,
      director: 'Robert Eggers',
      craft: 'Quay phim: Jarin Blaschke',
      scene:
        'Hai người gác hải đăng trong căn phòng chật hẹp, gương mặt đầy nếp nhăn được chiếu gắt bởi đèn dầu, xung quanh là bóng đen đặc.',
      why: 'Phim đen trắng tỉ lệ gần vuông, tương phản gay gắt, đưa chiaroscuro tới mức gần như điêu khắc: từng nếp da và giọt mồ hôi đều nổi khối, không gian ngột ngạt dần thành ảo giác.',
    },
  ],
  history:
    'Chiaroscuro hình thành trong hội hoạ Phục hưng Ý: Leonardo da Vinci dùng chuyển sáng tối để tạo khối, rồi đầu thế kỷ 17 Caravaggio đẩy nó tới tenebrism, những nhân vật bừng sáng giữa nền đen. Rembrandt ở Hà Lan và Georges de La Tour ở Pháp tiếp tục truyền thống đó, một người với ánh sáng chân dung nội tâm, một người với ánh nến. Đến thế kỷ 19 và đầu thế kỷ 20, sân khấu với đèn điện có hướng, nhất là các dàn dựng của Max Reinhardt ở Berlin, đưa lối sáng tối này lên sàn diễn.\n\nĐiện ảnh tiếp nhận nó qua [[german-expressionism|chủ nghĩa biểu hiện Đức]] thập niên 1920, nhiều quay phim và đạo diễn từng làm việc trong môi trường sân khấu của Reinhardt. Khi họ di cư sang Hollywood, chiaroscuro đi vào phim kinh dị, rồi trở thành chữ ký của [[film-noir|phim noir]] thập niên 1940. Citizen Kane (1941) và Ivan the Terrible (1944) cho thấy lối sáng tối ấy có thể phục vụ cả sử thi chính trị lẫn chân dung quyền lực.\n\nPhim màu làm chiaroscuro hiếm đi trong hai thập niên, cho đến khi Gordon Willis với The Godfather (1972) và John Alcott với Barry Lyndon (1975) chứng minh nó có chỗ trong phim màu. Ngày nay, phim cổ trang, phim tội phạm và làn sóng phim đen trắng mới tiếp tục dùng nó, với lợi thế cảm biến số cho phép quay ở những vùng sáng cực thấp.',
  milestones: [
    { year: 'khoảng 1600', text: 'Caravaggio phát triển tenebrism ở Rome, đặt nền cho lối sáng tối kịch tính.' },
    { year: '1920s', text: 'Chủ nghĩa biểu hiện Đức đưa chiaroscuro từ sân khấu vào điện ảnh.' },
    { year: '1941', text: 'Citizen Kane kết hợp chiaroscuro với deep focus, ảnh hưởng mạnh tới phim noir.' },
    { year: '1944', text: 'Ivan the Terrible dùng bóng đổ khổng lồ để diễn tả quyền lực và hoang tưởng.' },
    { year: '1972', text: 'The Godfather đưa chiaroscuro vào phim màu chính kịch Hollywood.' },
    { year: '1975', text: 'Barry Lyndon quay cảnh nến bằng ống kính f/0.7, tái hiện sáng tối của hội hoạ thế kỷ 18.' },
  ],
  artistry:
    'Chiaroscuro là nơi điện ảnh gần với hội hoạ nhất. Nó coi khung hình là một bề mặt cần bố cục bằng sáng và tối, và ánh sáng là phương tiện kể chuyện chính chứ không chỉ để nhìn thấy. Những lần dùng hay nhất, từ Toland đến Willis, đều gắn sáng tối với ý nghĩa: ai được ánh sáng, ai bị bóng tối nuốt, và vì sao.\n\nGiới hạn của nó là tính dàn dựng. Khán giả luôn nhận ra bàn tay của quay phim, nên chiaroscuro hợp với phim cách điệu hơn phim tả thực. Nó cũng dễ thành trang trí: một bộ phim chỉ chăm chăm tái tạo tranh Caravaggio sẽ đẹp nhưng bất động. Chiaroscuro hay khi ánh sáng chuyển động cùng kịch, khi nhân vật bước ra hoặc lùi vào bóng tối đúng lúc câu chuyện đổi chiều.',
  ratings: { difficulty: 4, impact: 5, ubiquity: 3, cost: 3 },
  moods: ['mystery', 'power', 'dread', 'elegance', 'tension'],
  related: [
    { id: 'low-key-lighting', note: 'Chiaroscuro là dạng tạo hình, gay gắt nhất của low-key.' },
    { id: 'rembrandt-lighting', note: 'Lối chiếu chân dung lấy tên từ một bậc thầy chiaroscuro, thu gọn nguyên lý vào một gương mặt.' },
    { id: 'split-lighting', note: 'Chia đôi gương mặt sáng tối, một biểu hiện đơn giản của chiaroscuro.' },
    { id: 'hard-vs-soft-light', note: 'Chiaroscuro cổ điển dựa vào nguồn cứng, mép bóng sắc.' },
    { id: 'silhouette', note: 'Điểm cực: chủ thể hoàn toàn thành khối tối trước nền sáng.' },
    { id: 'black-and-white', note: 'Phim đen trắng là môi trường tự nhiên của chiaroscuro, nơi tương phản thay cho màu sắc.' },
  ],
  references: [
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Phim tài liệu về nghệ thuật quay phim, nhiều phân tích về sáng tối trong phim đen trắng và The Godfather.' },
    { title: 'Chiaroscuro', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Chiaroscuro' },
  ],
} satisfies Technique;
