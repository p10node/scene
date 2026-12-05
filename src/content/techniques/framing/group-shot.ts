import type { Technique } from '../../types';

export default {
  id: 'group-shot',
  category: 'framing',
  name: 'Group Shot',
  nameVi: 'Cảnh nhóm',
  aliases: ['Three-shot', '3-shot', 'Cảnh ba người', 'Ensemble shot', 'Crowd shot', 'Cảnh đám đông'],
  tagline: 'Từ ba người trở lên chung một khung: bố cục trở thành sơ đồ phe phái, thứ bậc và liên minh.',
  definition:
    'Group shot (cảnh nhóm) là khung hình chứa từ ba nhân vật trở lên như một tập thể. Dạng nhỏ nhất là three-shot, ba người trong khung, thường xếp thành hình tam giác. Lớn hơn là cảnh nhóm năm, bảy, mười hai người quanh bàn ăn, phòng họp, chiến hào, và cuối thang là cảnh đám đông, nơi cá nhân tan vào khối người.\n\nKhác với [[two-shot]], nơi quan hệ chỉ là một đường thẳng nối hai người, cảnh nhóm luôn có cấu trúc: ai ở giữa, ai đứng rìa, ai cao hơn, ai tách khỏi số còn lại. Khác với [[master-shot]], vốn là khung bao quát để ghi lại toàn bộ cảnh cho mục đích dựng, cảnh nhóm là một lựa chọn bố cục có thể chặt hoặc rộng, miễn là nhiều người cùng được đọc như một đơn vị. Nó sống nhờ blocking: vị trí và độ cao của từng người phải được xếp để mắt khán giả biết nhìn vào đâu trước.',
  purpose: [
    'Vẽ sơ đồ quan hệ: khoảng cách, nhóm con và hướng nhìn trong khung cho biết ai theo phe ai mà không cần lời giải thích.',
    'Xác lập thứ bậc: người ở đỉnh tam giác, ở giữa khung, hoặc được mọi ánh mắt hướng về là người nắm quyền trong cảnh.',
    'Cho thấy tập thể như một nhân vật: gia đình, băng nhóm, bồi thẩm đoàn, đội quân có diện mạo và tâm trạng chung.',
    'Cô lập một người ngay giữa đám đông: xếp một nhân vật lệch khỏi khối, quay lưng, hoặc khác độ cao là thấy ngay kẻ ngoài cuộc.',
    'Giữ nhiều phản ứng cùng lúc: một câu nói rơi xuống và khán giả thấy năm gương mặt đón nhận theo năm cách.',
  ],
  whenToUse: [
    'Giới thiệu một nhóm lần đầu: băng cướp, đội thám hiểm, gia đình trước bữa ăn.',
    'Cảnh họp, bàn ăn, phiên toà, nơi cán cân quyền lực dịch chuyển giữa nhiều người.',
    'Khoảnh khắc đoàn kết hoặc chia rẽ: cả nhóm cùng bước về một hướng, hoặc khung tách làm hai phe.',
    'Sau một chuỗi single và cận cảnh, cần nhắc khán giả nhớ lại ai đang ở đâu trong phòng.',
    'Không hợp khi cảm xúc then chốt nằm trên một gương mặt; cảnh nhóm quá rộng sẽ làm loãng nó.',
  ],
  howTo: [
    'Xác định trung tâm của cảnh: ai là người khán giả phải nhìn đầu tiên. Xếp mọi thứ khác để dẫn mắt về người đó bằng hướng nhìn, ánh sáng, vị trí giữa khung hoặc khoảng trống xung quanh.',
    'Với ba người, dựng tam giác: hai người gần máy hơn ở hai bên, một người ở sâu phía sau, hoặc ngược lại. Tránh xếp ba người thành một hàng ngang bằng đầu.',
    'Với nhóm đông, tạo nhiều tầng độ cao và độ sâu: người ngồi, người đứng, người tựa bàn, người ở ngưỡng cửa. Chia nhóm lớn thành các cụm hai ba người.',
    'Chọn ống 24–40mm (Super 35) để đủ rộng ở khoảng cách 2,5–4 m trong nội cảnh; hoặc lùi xa 10–20 m và dùng tele 100–200mm để ép các lớp người lại gần nhau như Kurosawa.',
    'Khép khẩu về T5.6–T8 để mọi gương mặt quan trọng đều nét; tăng lượng sáng tương ứng. Kiểm tra từng gương mặt không bị người khác che.',
    'Dùng khung rộng 1.85:1 hoặc 2.39:1 cho nhóm dàn ngang; khung 1.37:1 buộc phải xếp theo chiều sâu và chiều cao.',
    'Tập blocking với đủ diễn viên, đánh dấu chân từng người. Diễn viên phụ và quần chúng cần việc để làm, không đứng nhìn.',
    'Ít tiền: gom nhân vật vào không gian có sẵn tầng bậc như cầu thang, ghế sofa, bậc thềm, để có độ cao khác nhau mà không cần dựng cảnh.',
  ],
  pitfalls: [
    'Xếp hàng ngang như ảnh kỷ yếu: khung phẳng, không có trọng tâm. Đẩy người ra các độ sâu khác nhau và phá sự bằng đầu.',
    'Gương mặt bị che: người phía sau chỉ lộ nửa mặt qua vai người trước. Chỉnh từng vị trí qua monitor, không ước lượng bằng mắt thường.',
    'Mọi người đều sáng và nét như nhau, khán giả không biết nhìn ai. Dùng ánh sáng, màu trang phục hoặc chuyển động để chọn trọng tâm.',
    'Sai trục khi cắt vào: nhóm đông có nhiều trục nhìn chéo nhau, cắt cận dễ làm khán giả lạc. Chọn một trục chính và bám theo nó.',
    'Quần chúng nhìn vào ống kính hoặc diễn giả, hỏng cả lượt quay. Trợ lý đạo diễn phải biên đạo riêng cho hậu cảnh.',
  ],
  specs: [
    { label: 'Ống kính', value: '24–40mm trong nội cảnh; 100–200mm từ xa để ép các lớp người' },
    { label: 'Khẩu độ', value: 'T5.6–T8 để giữ nét nhiều lớp' },
    { label: 'Khoảng cách máy', value: '2,5–4 m với ống rộng; 10–20 m với tele' },
    { label: 'Bố cục cơ bản', value: 'Tam giác cho ba người; nhiều tầng cao thấp cho nhóm đông' },
    { label: 'Tỉ lệ khung', value: '2.39:1 dàn ngang; 1.37:1 xếp sâu và cao' },
  ],
  variants: [
    {
      name: 'Three-shot',
      text: 'Ba người trong khung. Bố cục tam giác cho phép đọc ba quan hệ cùng lúc và rất hợp với tình huống hai chọi một, người hoà giải đứng giữa, hay tam giác tình cảm.',
    },
    {
      name: 'Cảnh nhóm nhỏ',
      text: 'Bốn đến khoảng mười hai người, mỗi người vẫn nhận ra được. Thường gặp quanh bàn ăn, phòng họp, trong xe. Đòi hỏi blocking kỹ nhất vì ai cũng có vai.',
    },
    {
      name: 'Cảnh nhóm kiểu tableau',
      text: 'Cả nhóm dàn thẳng mặt về máy, đối xứng, gần như tạo dáng, gợi tranh vẽ hoặc ảnh gia đình. Wes Anderson dùng thường xuyên; Buñuel dùng để nhại bức Bữa tiệc ly.',
    },
    {
      name: 'Cảnh nhóm theo chiều sâu',
      text: 'Các nhân vật rải từ tiền cảnh đến hậu cảnh, tất cả đều nét nhờ ống rộng và khẩu khép. Gắn với Gregg Toland, William Wyler và Orson Welles.',
    },
    {
      name: 'Cảnh đám đông',
      text: 'Hàng chục đến hàng nghìn người, cá nhân biến mất trong khối. Dùng cho biểu tình, trận đánh, lễ hội, và là sở trường của Eisenstein lẫn sử thi Hollywood.',
    },
  ],
  examples: [
    {
      film: '12 Angry Men',
      year: 1957,
      director: 'Sidney Lumet',
      craft: 'Quay phim: Boris Kaufman',
      scene:
        'Mười hai bồi thẩm viên trong một căn phòng nóng bức. Đầu phim họ được quay trong các khung nhóm rộng từ trên cao; càng về sau máy càng hạ thấp và ống kính càng dài, khung nhóm chật dần.',
      why: 'Lumet kể trong sách Making Movies rằng ông chủ ý đổi tiêu cự và độ cao máy để căn phòng như co lại. Cảnh nhóm cho thấy rõ từng lần cán cân bỏ phiếu dịch chuyển.',
    },
    {
      film: 'Viridiana',
      year: 1961,
      director: 'Luis Buñuel',
      craft: 'Quay phim: José F. Aguayo',
      scene:
        'Đám ăn mày chiếm ngôi nhà, mở tiệc rồi dàn hàng sau chiếc bàn dài để chụp ảnh. Khung hình đóng băng thành một bản nhại bức Bữa tiệc ly của Leonardo da Vinci.',
      why: 'Một khung nhóm kiểu tableau đủ để chuyển cả cảnh hỗn loạn thành lời báng bổ sắc lạnh. Bố cục vay từ hội hoạ làm khán giả nhận ra nguồn gốc ngay lập tức.',
    },
    {
      film: 'High and Low',
      year: 1963,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Asakazu Nakai, Takao Saito',
      scene:
        'Nửa đầu phim gần như chỉ diễn ra trong phòng khách của Gondo: doanh nhân, vợ, tài xế và các thám tử được xếp thành nhiều cụm trên khung TohoScope rộng trong lúc chờ điện thoại của kẻ bắt cóc.',
      why: 'Mỗi lần ai đó bước một bước, bố cục cả nhóm đổi nghĩa: ai đứng cạnh Gondo, ai quay lưng lại ông. Kurosawa kể chuyện đạo đức bằng vị trí của người trong khung.',
    },
    {
      film: 'Reservoir Dogs',
      year: 1992,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Andrzej Sekuła',
      scene:
        'Sau bữa sáng ở quán ăn, cả băng mặc vest đen, cà vạt đen bước ra bãi xe trong chuyển động chậm trên nền bài Little Green Bag.',
      why: 'Khung nhóm biến tám người vừa cãi nhau chuyện tiền boa thành một khối thống nhất, ngầu và nguy hiểm, ngay trước khi phim cho thấy khối đó tan rã thế nào.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Quay phim: Hong Kyung-pyo',
      scene:
        'Gia đình bốn người nhà Kim ngồi chen nhau trong căn bán hầm, cùng gấp hộp pizza theo một video hướng dẫn trên điện thoại.',
      why: 'Bốn người vừa khít một khung chật cho thấy cùng lúc cái nghèo và sự gắn bó của họ. Về sau, khi họ xâm nhập nhà Park, phim hiếm khi cho cả bốn chung khung một cách thoải mái như vậy nữa.',
    },
  ],
  history:
    'Điện ảnh bắt đầu bằng cảnh nhóm. Những phim đầu tiên của anh em Lumière năm 1895 ghi lại công nhân rời nhà máy, hành khách trên sân ga, và suốt hai thập niên đầu, phim truyện được quay như sân khấu: cả nhóm diễn viên trong một khung rộng. Thập niên 1910, các đạo diễn châu Âu như Louis Feuillade phát triển nghệ thuật dàn cảnh nhóm theo chiều sâu rất tinh vi, trong lúc Hollywood đi theo hướng cắt nhỏ không gian.\n\nCảnh đám đông trở thành tuyên ngôn với [[soviet-montage|trường phái dựng phim Xô viết]]: trong Strike và Battleship Potemkin (1925), [[sergei-eisenstein|Eisenstein]] coi quần chúng là nhân vật chính. Đầu thập niên 1940, ống kính rộng, phim nhạy hơn và đèn mạnh hơn cho phép [[gregg-toland|Gregg Toland]] quay [[deep-focus|lấy nét sâu]], nhờ đó Welles và Wyler xếp nhiều người từ tiền cảnh tới hậu cảnh trong một khung nét toàn bộ.\n\nCinemaScope năm 1953 mở thêm chiều ngang, và các đạo diễn như Kurosawa, Preminger, Minnelli học cách rải nhóm người khắp khung rộng. Từ thập niên 1980, xu hướng cắt nhanh và quay chặt làm nghệ thuật dàn cảnh nhóm thưa dần trong phim thương mại, nhưng nó vẫn được giữ bởi Spielberg, Wes Anderson, Bong Joon-ho và nhiều đạo diễn Đông Á như Hou Hsiao-hsien, Hirokazu Kore-eda.',
  milestones: [
    { year: '1895', text: 'Anh em Lumière quay Workers Leaving the Lumière Factory: phim đầu tiên đã là một cảnh nhóm.' },
    { year: '1910s', text: 'Louis Feuillade và các đạo diễn châu Âu hoàn thiện lối dàn cảnh nhóm theo chiều sâu trong khung tĩnh.' },
    { year: '1925', text: 'Battleship Potemkin đưa đám đông lên làm nhân vật tập thể.' },
    { year: '1941–1946', text: 'Citizen Kane và The Best Years of Our Lives dùng lấy nét sâu để giữ nhiều người ở nhiều lớp trong một khung.' },
    { year: '1953', text: 'CinemaScope mở rộng khung hình, thúc đẩy lối dàn nhóm theo chiều ngang.' },
    { year: '1957', text: '12 Angry Men kể trọn một phim qua sự biến đổi của các khung nhóm trong một căn phòng.' },
  ],
  artistry:
    'Cảnh nhóm là nơi đạo diễn lộ rõ tay nghề dàn cảnh nhất. David Bordwell, trong các nghiên cứu về lịch sử phong cách phim, coi khả năng điều khiển sự chú ý của khán giả qua vị trí, chuyển động và hướng nhìn của nhiều diễn viên trong một khung là một truyền thống lớn song song với dựng phim. Kênh Every Frame a Painting từng phân tích Kurosawa và Bong Joon-ho như những bậc thầy của truyền thống này: không ai đứng yên vô cớ, mỗi lần đổi chỗ là một lần đổi nghĩa.\n\nGiới hạn của cảnh nhóm là thời gian và công sức. Xếp tám người sao cho ai cũng thấy mặt, ai cũng có việc làm, ánh sáng phủ đủ, tốn hơn nhiều so với quay tám single. Vì thế nó dễ bị thay bằng coverage an toàn, và khi xuất hiện thì hay rơi vào hai kiểu sáo: hàng ngang anh hùng bước chậm về phía máy, hoặc bức ảnh gia đình đối xứng. Cả hai vẫn hiệu quả khi có lý do, nhưng đã được nhại nhiều đến mức phải dùng với sự tự ý thức.',
  ratings: { difficulty: 4, impact: 3, ubiquity: 4, cost: 3 },
  moods: ['power', 'tension', 'comedy', 'objectivity', 'isolation'],
  related: [
    { id: 'two-shot', note: 'Bậc ngay dưới: thêm người thứ ba là quan hệ chuyển từ đường thẳng sang tam giác.' },
    { id: 'master-shot', note: 'Dễ nhầm. Master là khung bao quát phục vụ dựng; cảnh nhóm là lựa chọn bố cục, có thể chặt và có thể là cả cảnh.' },
    { id: 'depth-staging', note: 'Cách tổ chức cảnh nhóm phổ biến nhất: rải người theo nhiều lớp từ gần đến xa.' },
    { id: 'deep-focus', note: 'Điều kiện kỹ thuật để mọi lớp người trong cảnh nhóm cùng nét.' },
    { id: 'planimetric-composition', note: 'Cảnh nhóm kiểu tableau xếp mọi người trên một mặt phẳng song song với máy.' },
    { id: 'wide-shot', note: 'Cỡ cảnh thường dùng cho nhóm đông; cảnh nhóm nói về số người, wide shot nói về độ rộng.' },
    { id: 'aspect-ratio', note: 'Tỉ lệ khung quyết định nhóm được dàn ngang hay xếp sâu.' },
  ],
  references: [
    { title: 'On the History of Film Style', author: 'David Bordwell', year: 1997, kind: 'book', note: 'Lịch sử dàn cảnh nhiều nhân vật theo chiều sâu.' },
    { title: 'Making Movies', author: 'Sidney Lumet', year: 1995, kind: 'book', note: 'Lumet giải thích chiến lược ống kính và độ cao máy của 12 Angry Men.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'Các mẫu dàn cảnh cho ba người và nhóm đông.' },
    { title: 'Every Frame a Painting', kind: 'video', note: 'Các tiểu luận video về blocking nhóm của Kurosawa và Bong Joon-ho.' },
    { title: 'Blocking (stage)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Blocking_(stage)' },
  ],
} satisfies Technique;
