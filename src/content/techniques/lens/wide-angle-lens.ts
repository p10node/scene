import type { Technique } from '../../types';

export default {
  id: 'wide-angle-lens',
  category: 'lens',
  name: 'Wide-Angle Lens',
  nameVi: 'Ống kính góc rộng',
  aliases: ['Wide lens', 'Short lens', 'Ống wide', 'Ống tiêu cự ngắn'],
  tagline: 'Ôm trọn căn phòng trong một khung và phóng đại mọi thứ ở gần máy: mũi to ra, hành lang dài thêm, bước chân nhanh hơn.',
  definition:
    'Ống kính góc rộng là ống có tiêu cự ngắn hơn ống tiêu chuẩn, tức dưới khoảng 35mm trên cảm biến full-frame (dưới khoảng 24mm trên Super 35), cho góc nhìn ngang từ 54 độ trở lên. Dưới 18mm full-frame thường gọi là siêu rộng. Trong khung hình, ống rộng thu được nhiều không gian, giữ nét sâu, và làm khoảng cách giữa tiền cảnh với hậu cảnh trông xa hơn thực tế.\n\nCần hiểu đúng nguyên nhân: tiêu cự chỉ quyết định góc nhìn, còn phối cảnh do khoảng cách từ máy tới vật quyết định. Vì ống rộng thu quá nhiều thứ, người quay phải đưa máy lại rất gần để chủ thể đủ lớn, và chính khoảng cách gần đó làm vật ở gần phình to, vật ở xa teo nhỏ. Khác với [[fisheye-lens|ống mắt cá]], ống góc rộng thông thường là loại rectilinear: đường thẳng vẫn thẳng, chỉ bị kéo dãn về phía mép khung.',
  purpose: [
    'Gắn nhân vật với môi trường: gương mặt và căn phòng cùng nằm trong một khung, cùng nét, nên khán giả đọc được con người qua nơi họ sống.',
    'Phóng đại chiều sâu: tiền cảnh lớn, hậu cảnh nhỏ khiến không gian trông rộng và sâu hơn, trần nhà và sàn nhà trở thành các đường hút mắt.',
    'Tăng cảm giác tốc độ: vật tiến lại hoặc rời xa máy đổi kích thước rất nhanh, một bước chân trông như một cú lao.',
    'Biến dạng để gây bất an hoặc gây cười: mặt người quay sát bằng ống rộng bị kéo dài mũi, lùi tai, hợp với nhân vật méo mó, hoang tưởng hay lố bịch.',
    'Đặt khán giả vào giữa sự việc: máy phải đứng sát diễn viên nên người xem có cảm giác đang ở trong cảnh chứ không quan sát từ xa.',
  ],
  whenToUse: [
    'Không gian hẹp cần thấy đủ: buồng lái, xe hơi, phòng trọ, hành lang, nơi không thể lùi máy thêm.',
    'Cảnh dàn dựng theo chiều sâu, nhiều lớp hành động từ sát máy tới cuối phòng cần cùng nét.',
    'Cú máy dài cầm tay hoặc Steadicam bám theo nhân vật: ống rộng che rung tốt và giữ nét dễ hơn.',
    'Góc thấp tôn quyền lực hoặc sự đe doạ, khi muốn nhân vật choán khung và trần nhà đè xuống.',
    'Không nên dùng cho cận cảnh cần gương mặt đẹp, tự nhiên: dưới 28mm full-frame ở khoảng cách dưới 1 m, mặt sẽ méo thấy rõ.',
  ],
  howTo: [
    'Chọn tiêu cự theo mức biến dạng chấp nhận được: 28–35mm full-frame (18–24mm Super 35) trông tự nhiên; 18–24mm bắt đầu thấy không gian dãn; dưới 18mm là hiệu ứng rõ rệt.',
    'Đưa máy lại gần thay vì đứng xa: đặt tiền cảnh cách ống kính 0,3–1 m để tạo lớp gần, nếu không khung hình sẽ chỉ là một cảnh rộng trống trải.',
    'Giữ máy cân bằng khi muốn kiến trúc đứng thẳng: chỉ cần chúc hoặc ngước vài độ là các đường dọc đổ vào nhau. Ngược lại, chủ động ngước máy ở độ cao 0,5–1 m để tận dụng hiệu ứng đó cho góc thấp.',
    'Đặt gương mặt gần tâm khung. Càng ra mép, đầu người càng bị kéo dãn theo chiều ngang, nhất là dưới 21mm.',
    'Tận dụng độ sâu trường ảnh: ở 24mm full-frame, khẩu f/8, lấy nét khoảng 2,5 m thì mọi thứ từ khoảng 1,2 m tới vô cực đều nét, phù hợp blocking cho diễn viên đi từ xa lại sát máy.',
    'Kiểm soát ánh sáng và thiết bị: góc nhìn rộng dễ lọt đèn, chân đèn, boom và bóng máy. Giấu đèn trên trần, dùng đèn có sẵn trong cảnh, kiểm tra bốn mép khung trước mỗi đúp.',
    'Ít tiền: ống 16–35mm f/4 hoặc một ống fix 24mm cũ là đủ; camera chính của điện thoại vốn đã tương đương 24–26mm.',
  ],
  pitfalls: [
    'Nghĩ rằng ống rộng tự làm méo: đứng xa rồi quay rộng chỉ cho một khung phẳng, nhân vật nhỏ xíu. Hiệu ứng chỉ xuất hiện khi máy ở gần chủ thể.',
    'Cận mặt bằng ống quá rộng mà không chủ đích: mũi to, trán dô, khán giả thấy nhân vật kỳ quặc dù cảnh không yêu cầu.',
    'Đường chân trời và cột nhà nghiêng ngả vì máy lệch vài độ; dùng bọt thuỷ hoặc đường lưới trên monitor.',
    'Lia nhanh bằng ống siêu rộng làm mép khung dãn ra co lại, gây chóng mặt; lia chậm hoặc thay bằng di chuyển máy.',
    'Khung hình loãng: thu được nhiều quá nên không có điểm nhấn. Luôn cần một vật hoặc một người ở lớp gần.',
  ],
  specs: [
    { label: 'Tiêu cự (full-frame)', value: '18–35mm; dưới 18mm là siêu rộng' },
    { label: 'Tiêu cự (Super 35)', value: 'Khoảng 12–24mm' },
    { label: 'Góc nhìn ngang', value: 'Khoảng 54° (35mm) đến 100° (15mm) trên full-frame' },
    { label: 'Khoảng cách tới chủ thể', value: '0,3–1,5 m để thấy rõ hiệu ứng phối cảnh' },
    { label: 'Khẩu độ hay dùng', value: 'f/5.6–f/11 khi cần nét sâu' },
  ],
  variants: [
    {
      name: 'Rộng vừa (28–35mm full-frame)',
      text: 'Gần với cảm giác nhìn tự nhiên, ít méo, là tiêu cự kể chuyện quen thuộc của phim tài liệu và phim thoại quay trong nhà.',
    },
    {
      name: 'Rộng (18–24mm)',
      text: 'Không gian dãn rõ, trần và sàn cùng vào khung. Đây là vùng tiêu cự của Citizen Kane và phần lớn phim Terry Gilliam.',
    },
    {
      name: 'Siêu rộng (dưới 18mm)',
      text: 'Biến dạng mạnh ở mép khung, gương mặt gần máy méo như tranh biếm hoạ. Hợp với ảo giác, hài đen, cảnh hành động cầm tay sát diễn viên.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Trong toà soạn Inquirer sau thất bại bầu cử, Kane và Leland nói chuyện giữa căn phòng ngổn ngang. Máy đặt sát sàn, ống rộng ngước lên, trần nhà hiện rõ phía trên hai người.',
      why: 'Ống rộng khép khẩu sâu cho phép giữ nét từ người đứng sát máy tới cuối phòng, còn góc thấp làm Kane vừa đồ sộ vừa bị chính không gian của mình đè xuống.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      director: 'Orson Welles',
      craft: 'Quay phim: Russell Metty',
      scene:
        'Đại uý Hank Quinlan xuất hiện, bước ra khỏi xe trong một khung hình quay từ dưới lên bằng ống rất rộng. Thân hình ông ta choán gần hết khung.',
      why: 'Welles dùng ống 18,5mm sát diễn viên để biến cơ thể Quinlan thành một khối phì nộn, méo mó. Sự mục ruỗng đạo đức của nhân vật hiện ra ngay ở hình dáng.',
    },
    {
      film: 'A Clockwork Orange',
      year: 1971,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Băng của Alex xông vào nhà nhà văn Alexander. Máy cầm tay với ống cực rộng bám sát các gương mặt đeo mặt nạ, căn phòng vặn vẹo theo từng chuyển động.',
      why: 'Ống siêu rộng khiến bạo lực trông như một trò diễn quái đản, đúng với cách Alex nhìn thế giới. Khán giả bị kéo vào giữa cảnh mà không có khoảng cách an toàn.',
    },
    {
      film: 'Brazil',
      year: 1985,
      director: 'Terry Gilliam',
      craft: 'Quay phim: Roger Pratt',
      scene:
        'Sam Lowry đi qua các văn phòng của Bộ Thông tin: hành lang hun hút, bàn giấy và ống dẫn chen kín khung, các gương mặt quan chức dí sát ống kính.',
      why: 'Gilliam quay ống rộng nhiều đến mức ống 14mm được dân trong nghề gọi đùa là "The Gilliam". Không gian phình ra và con người méo đi tạo nên thế giới quan liêu nghẹt thở của phim.',
    },
    {
      film: 'Fallen Angels',
      year: 1995,
      director: 'Wong Kar-wai',
      craft: 'Quay phim: Christopher Doyle',
      scene:
        'Cảnh mở đầu: cô cộng sự ngồi hút thuốc sát ống kính, bàn tay run, còn gã sát thủ ngồi lùi phía sau. Ống siêu rộng khiến anh ta trông xa tít dù hai người gần như chạm vai.',
      why: 'Ống rộng đặt thật gần làm hai người ở cạnh nhau mà như cách xa hàng mét: thân mật về vị trí máy, cô độc về phối cảnh, đúng chủ đề của phim.',
    },
    {
      film: 'The Revenant',
      year: 2015,
      director: 'Alejandro González Iñárritu',
      craft: 'Quay phim: Emmanuel Lubezki',
      scene:
        'Hugh Glass bò lết sau khi bị gấu tấn công. Máy nằm cách mặt Leonardo DiCaprio vài chục centimet, hơi thở của anh làm mờ kính trước của ống kính, rừng tuyết mở ra phía sau.',
      why: 'Ống rộng cho thấy cùng lúc nỗi đau trên gương mặt và sự mênh mông lạnh lẽo của thiên nhiên. Khoảng cách máy cực gần khiến khán giả cảm nhận cơ thể nhân vật chứ không chỉ nhìn.',
    },
  ],
  history:
    'Trong ba thập niên đầu của điện ảnh, ống 50mm là ống mặc định, 35mm đã bị coi là rộng. Ống ngắn hơn có độ sáng kém, mép ảnh tối và mềm, nên chỉ được dùng khi buộc phải thu một bối cảnh lớn. Cuối thập niên 1930, lớp tráng phủ chống phản xạ và phim nhạy sáng hơn giúp ống rộng trở nên khả dụng trong trường quay.\n\n[[gregg-toland|Gregg Toland]] là người biến nó thành phong cách. Trong Citizen Kane (1941), ông dùng ống khoảng 24mm khép khẩu sâu, kết hợp [[deep-focus|lấy nét sâu]] và góc thấp có trần nhà. [[orson-welles|Orson Welles]] đi xa hơn với ống 18,5mm trong Touch of Evil (1958). Năm 1950, Pierre Angénieux giới thiệu thiết kế Retrofocus, cho phép làm ống tiêu cự ngắn mà vẫn chừa đủ khoảng trống phía sau cho gương lật của máy phản xạ, mở đường cho thế hệ ống rộng nhẹ và rẻ hơn.\n\nThập niên 1960–1970, ống cực rộng như Kinoptik 9,8mm đi cùng máy cầm tay. Stanley Kubrick dùng nó trong A Clockwork Orange, rồi kết hợp ống rộng với Steadicam trong The Shining (1980). Sang thập niên 1980–1990, Terry Gilliam, anh em Coen, Jean-Pierre Jeunet và [[wong-kar-wai|Vương Gia Vệ]] dùng ống rộng sát mặt như một chữ ký. Từ thập niên 2010, [[emmanuel-lubezki|Emmanuel Lubezki]] phổ biến lối quay ống 12–21mm bám sát diễn viên trong các cú máy dài, còn điện thoại và camera hành động khiến góc rộng thành cách nhìn mặc định của video đời thường.',
  milestones: [
    { year: '1941', text: 'Citizen Kane: Gregg Toland dùng ống khoảng 24mm khép khẩu sâu, đưa góc rộng và trần nhà vào ngôn ngữ Hollywood.' },
    { year: '1950', text: 'Pierre Angénieux giới thiệu thiết kế Retrofocus, nền tảng của ống góc rộng cho máy có gương phản xạ.' },
    { year: '1958', text: 'Touch of Evil: theo lời chính Orson Welles, gần như mọi cảnh đều quay bằng ống 18,5mm, đẩy biến dạng phối cảnh thành phong cách.' },
    { year: '1971', text: 'A Clockwork Orange: Kubrick cầm tay ống cực rộng Kinoptik 9,8mm cho các cảnh bạo lực.' },
    { year: '1985', text: 'Brazil: Terry Gilliam dùng ống 14mm thường xuyên đến mức nó mang biệt danh "The Gilliam".' },
    { year: '2015', text: 'The Revenant: Lubezki quay gần như toàn bộ phim bằng ống 12–21mm, ánh sáng tự nhiên, máy sát diễn viên.' },
  ],
  artistry:
    'Ống góc rộng là công cụ của những nhà làm phim tin vào không gian. Nó buộc đạo diễn phải dàn cảnh theo chiều sâu, buộc thiết kế mỹ thuật phải dựng đủ bốn bức tường và cả trần nhà, và trả lại một hình ảnh mà khán giả có thể tự đưa mắt khám phá. André Bazin ca ngợi lối quay của Welles và Toland chính vì nó giữ được sự liền mạch của không gian thay vì băm nhỏ bằng dựng phim.\n\nGiới hạn của ống rộng nằm ở gương mặt. Dùng sát mặt, nó dễ biến nhân vật thành biếm hoạ, và khi cả bộ phim đều méo thì sự méo mó hết còn nghĩa. Những người dùng hay nhất đều có lý do rõ ràng: Welles dùng cho quyền lực và sự mục nát, Gilliam cho thế giới phi lý, Vương Gia Vệ cho sự cô độc giữa đám đông, Lubezki cho trải nghiệm cơ thể. Lối quay ống rộng sát mặt trong các cú máy dài từng mới mẻ vào giữa thập niên 2010, nay đã thành công thức của phim "uy tín" và cần được cân nhắc lại như mọi lựa chọn khác.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['awe', 'unease', 'energy', 'power', 'isolation'],
  related: [
    { id: 'telephoto-lens', note: 'Đối cực: tele buộc máy lùi xa nên không gian bị nén, còn ống rộng kéo máy lại gần nên không gian dãn ra.' },
    { id: 'normal-lens', note: 'Mốc trung tính để so sánh: không dãn, không nén, phối cảnh gần với cảm nhận của mắt.' },
    { id: 'fisheye-lens', note: 'Bước tiếp theo về độ rộng, nhưng chấp nhận uốn cong đường thẳng thay vì giữ chúng thẳng.' },
    { id: 'deep-focus', note: 'Ống rộng khép khẩu là cách dễ nhất để có nét sâu; hai kỹ thuật gần như luôn đi cùng nhau.' },
    { id: 'low-angle', note: 'Góc thấp cộng ống rộng phóng đại vóc dáng nhân vật và đưa trần nhà vào khung.' },
    { id: 'dolly-zoom', note: 'Đầu rộng của cú dolly zoom chính là hiệu ứng dãn không gian của ống góc rộng.' },
    { id: 'depth-staging', note: 'Dàn dựng nhiều lớp theo chiều sâu cần ống rộng để các lớp cùng vào khung và cùng nét.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Chương về quang học và phối cảnh ống kính.' },
    { title: 'The Filmmaker\'s Eye: The Language of the Lens', author: 'Gustavo Mercado', year: 2019, kind: 'book' },
    { title: 'On the History of Film Style', author: 'David Bordwell', kind: 'book', note: 'Phân tích lối dàn cảnh chiều sâu của Welles, Wyler và Toland.' },
    { title: 'Wide-angle lens', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Wide-angle_lens' },
  ],
} satisfies Technique;
