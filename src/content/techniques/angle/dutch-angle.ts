import type { Technique } from '../../types';

export default {
  id: 'dutch-angle',
  category: 'angle',
  name: 'Dutch Angle',
  nameVi: 'Góc máy nghiêng',
  aliases: ['Dutch tilt', 'Canted angle', 'Oblique angle', 'German angle', 'Góc Hà Lan', 'Khung nghiêng'],
  tagline: 'Máy xoay quanh trục ống kính để đường chân trời đổ nghiêng: thế giới trong khung như sắp trượt khỏi chỗ.',
  definition:
    'Dutch angle là góc máy trong đó thân máy bị xoay quanh trục ống kính (trục roll), khiến đường chân trời không còn song song với cạnh dưới của khung. Mức nghiêng thường gặp là 10–30°; dưới 10° là nghiêng kín đáo, trên 40° là cực đoan. Độ cao máy có thể bất kỳ, nhưng dutch angle hay đi cùng góc thấp và ống góc rộng. Trong khung, cột nhà, khung cửa, thân người đều thành đường chéo, sàn nhà dốc về một phía.\n\nĐừng nhầm với [[tilt]], động tác ngước hoặc chúc máy quanh trục ngang, trong đó chân trời vẫn nằm ngang. Cũng khác [[camera-roll]], khi máy xoay liên tục trong lúc quay: dutch angle là độ nghiêng được đặt sẵn và giữ nguyên suốt cú máy.',
  purpose: [
    'Báo hiệu điều bất ổn: con người quen với chân trời nằm ngang, nên một khung nghiêng lập tức cho biết thế giới này đang lệch, dù chưa có gì xảy ra.',
    'Ngoại hiện tâm trí rối loạn: say, sốt, hoang tưởng, mất phương hướng. Khung nghiêng là cách nhìn của một bộ óc không còn giữ được thăng bằng.',
    'Leo thang căng thẳng: tăng dần độ nghiêng qua từng cú máy khiến khán giả thấy cảnh phim trượt dần về phía đổ vỡ.',
    'Năng lượng đồ hoạ: đường chéo động hơn đường ngang và đường dọc, nên khung nghiêng hợp với hành động, MV, phong cách truyện tranh.',
    'Đảo ngược: nghiêng không phải lúc nào cũng đáng sợ. Loạt phim truyền hình Batman thập niên 1960 dùng nó để đùa, và trong một thế giới vốn đã méo, chính khung cân bằng mới gây bất an.',
  ],
  whenToUse: [
    'Khoảnh khắc nhân vật nhận ra mình bị lừa, bị gài, hoặc thực tại quanh họ không như họ tưởng.',
    'Cảnh chủ quan của người say, bị đánh thuốc, vừa tỉnh dậy sau chấn thương.',
    'Cuộc đối đầu sắp nổ: quay hai phía bằng hai khung nghiêng ngược chiều nhau để hai gương mặt như lao vào nhau.',
    'Không gian của phản diện hoặc một thế giới mục ruỗng mà bạn muốn tách khỏi phần còn lại của phim.',
    'Không nên dùng làm phong cách xuyên suốt nếu không có lý do nội tại: sau vài phút, khán giả hết thấy bất an và chỉ còn thấy mỏi cổ.',
  ],
  howTo: [
    'Chọn thiết bị cho trục roll: đầu dutch (trục thứ ba gắn trên đầu fluid), đầu bi, hoặc gimbal cài lệch roll. Không có thì rút ngắn một chân máy, hay cầm tay nghiêng vai.',
    'Chọn mức nghiêng dứt khoát: 5–10° cho cảm giác lệch mơ hồ, 15–25° cho tuyên bố rõ, trên 30° cho đỉnh điểm. Tránh 2–4°, vì trông như quên cân bọt thuỷ.',
    'Chọn bối cảnh có đường thẳng đứng mạnh như cột, khung cửa, toà nhà, mép tường. Trước một bức tường trơn hay bầu trời, khán giả không thấy được độ nghiêng.',
    'Bố cục lại theo đường chéo: đặt nhân vật dọc đường chéo khung, xem lại headroom và khoảng trống trước mặt. Ống 18–35mm kéo dài các đường chéo và làm độ nghiêng rõ hơn.',
    'Với cảnh thoại, quy định hướng nghiêng cho từng nhân vật và giữ nhất quán: A nghiêng trái, B nghiêng phải. Ghi vào shot list để cả hai phía khớp nhau khi dựng.',
    'Lập tiến trình cho cả cảnh hoặc cả phim: bắt đầu cân bằng, nghiêng dần khi áp lực tăng, trả về cân bằng khi nhân vật lấy lại kiểm soát.',
    'Phương án hậu kỳ: quay 4K cho bản dựng 1080p rồi xoay khung khi dựng. Xoay 15° trên khung 16:9 cần phóng khoảng 1,4 lần để không lộ góc đen.',
  ],
  pitfalls: [
    'Nghiêng quá ít nên trông như lỗi cân máy. Đã nghiêng thì ít nhất 8–10°, hoặc cân hẳn.',
    'Nghiêng mọi cú máy: hiệu ứng mất tác dụng sau vài phút và phim bị nhớ vì chính khuyết điểm đó, như trường hợp Battlefield Earth.',
    'Hướng nghiêng đổi lung tung giữa các cú máy của cùng một nhân vật, khiến chuỗi cắt giật mà không tạo nghĩa.',
    'Di chuyển máy khi đang nghiêng mà không tập trước: pan trên đầu máy nghiêng vẽ ra một cung chéo, dolly thì làm sàn trượt lạ. Tập và xem lại trên monitor.',
    'Dùng khung nghiêng để cứu một cảnh thiếu kịch tính. Góc máy chỉ khuếch đại căng thẳng đã có, không tự sinh ra nó.',
  ],
  specs: [
    { label: 'Góc nghiêng (roll)', value: '5–10° kín đáo; 15–30° rõ ràng; trên 40° cực đoan' },
    { label: 'Độ cao máy', value: 'Bất kỳ; hay đi cùng góc thấp ở 0,5–1,2 m' },
    { label: 'Ống kính', value: '18–35mm để kéo dài đường chéo' },
    { label: 'Thiết bị', value: 'Đầu dutch (trục thứ ba), đầu bi, gimbal lệch roll, hoặc hạ một chân máy' },
    { label: 'Hậu kỳ', value: 'Xoay 15° trên khung 16:9 cần phóng khoảng 1,4 lần' },
  ],
  variants: [
    {
      name: 'Nghiêng kín đáo',
      text: 'Lệch 5–10°, thường ở cỡ trung và cận. Khán giả không gọi được tên nhưng thấy cảnh phim hơi sai, hợp với ngờ vực và hoang tưởng âm ỉ.',
    },
    {
      name: 'Nghiêng đối nhau',
      text: 'Hai phía của một cảnh thoại nghiêng ngược chiều. Mỗi cú cắt là một lần hai đường chéo va nhau, kiểu Carol Reed và Spike Lee dùng cho các cuộc đối đầu.',
    },
    {
      name: 'Nghiêng tăng tiến',
      text: 'Độ nghiêng lớn dần theo diễn biến cảnh, hoặc máy xoay vào thế nghiêng ngay trong cú máy. Lúc này dutch angle chuyển thành camera roll.',
    },
    {
      name: 'Nghiêng cộng góc thấp',
      text: 'Máy vừa ngước vừa nghiêng với ống góc rộng, trần nhà và gương mặt cùng đổ. Dạng quen thuộc của phim noir, phim kinh dị Universal và truyện tranh.',
    },
  ],
  examples: [
    {
      film: 'Bride of Frankenstein',
      year: 1935,
      director: 'James Whale',
      craft: 'Quay phim: John J. Mescall',
      scene:
        'Cảnh tạo ra cô dâu trong phòng thí nghiệm. Những cận cảnh nghiêng của Frankenstein và Pretorius nối nhau dồn dập giữa máy móc toé lửa.',
      why: 'Các khung nghiêng ngược chiều cắt nhanh tạo cảm giác cơn cuồng của hai nhà khoa học đang lây sang chính bộ phim. Một ví dụ sớm của Hollywood về lối dùng có hệ thống.',
    },
    {
      film: 'The Third Man',
      year: 1949,
      director: 'Carol Reed',
      craft: 'Quay phim: Robert Krasker',
      scene:
        'Vienna đổ nát sau chiến tranh. Rất nhiều cú máy, từ những gương mặt dân phố nhìn theo Holly Martins tới các con hẻm ban đêm, đều bị đặt nghiêng.',
      why: 'Thành phố bị chia bốn và sống bằng chợ đen không còn mặt phẳng nào đáng tin. Khung nghiêng trở thành trạng thái bình thường của thế giới ấy, và phim thành ví dụ được dẫn nhiều nhất về kỹ thuật này.',
    },
    {
      film: 'Do the Right Thing',
      year: 1989,
      director: 'Spike Lee',
      craft: 'Quay phim: Ernest Dickerson',
      scene:
        'Radio Raheem và Buggin\' Out vào tiệm pizza của Sal đòi treo ảnh người da đen. Hai phía cãi nhau trong những cận cảnh góc rộng nghiêng ngược chiều.',
      why: 'Suốt ngày nóng nhất mùa hè, khung hình đã lệch dần. Tới cuộc đối đầu này, độ nghiêng đạt đỉnh và khán giả hiểu rằng không còn đường quay lại.',
    },
    {
      film: 'Mission: Impossible',
      year: 1996,
      director: 'Brian De Palma',
      craft: 'Quay phim: Stephen H. Burum',
      scene:
        'Ethan Hunt gặp Kittridge trong nhà hàng ở Praha. Khi Ethan hiểu mình bị coi là kẻ phản bội, các cận cảnh hạ thấp và nghiêng dần.',
      why: 'Độ nghiêng tăng theo từng câu thoại, đi cùng nhận thức của nhân vật. Cuộc trò chuyện ngồi yên một chỗ trở nên ngột ngạt như một cảnh rượt đuổi.',
    },
    {
      film: 'Battlefield Earth',
      year: 2000,
      director: 'Roger Christian',
      craft: 'Quay phim: Giles Nuttgens',
      scene:
        'Gần như toàn bộ phim, từ cảnh thoại tới cảnh hành động, đều được quay với khung nghiêng.',
      why: 'Phản ví dụ nổi tiếng nhất. Khi mọi cú máy đều nghiêng, độ nghiêng không còn báo hiệu gì, và giới phê bình coi đây là bài học về việc sao chép hình thức mà không hiểu chức năng.',
    },
    {
      film: 'Slumdog Millionaire',
      year: 2008,
      director: 'Danny Boyle',
      craft: 'Quay phim: Anthony Dod Mantle',
      scene:
        'Lũ trẻ bị cảnh sát đuổi qua các ngõ hẻm khu ổ chuột Mumbai. Máy số nhỏ cầm tay bám theo, nhiều khung nghiêng hẳn về một phía.',
      why: 'Ở đây độ nghiêng không nói về bất an mà về tốc độ và sức sống. Đường chéo làm cuộc chạy như đổ dốc, hợp với nhịp dựng và nhạc.',
    },
  ],
  history:
    'Gốc rễ của khung nghiêng nằm ở [[german-expressionism|chủ nghĩa Biểu hiện Đức]]. Trong The Cabinet of Dr. Caligari (1920), thứ bị nghiêng chủ yếu là bối cảnh: tường xiên, cửa sổ méo, phố vẽ thành đường chéo, còn máy quay phần lớn vẫn cân. Trong thập niên 1920, các nhà làm phim Đức và Xô viết bắt đầu nghiêng chính chiếc máy; Man with a Movie Camera (1929) của Dziga Vertov là một trong những ví dụ sớm được biết đến nhiều nhất. Tên gọi "Dutch" thường được cho là đọc trại từ "Deutsch" (Đức), dù nguồn gốc chính xác không có tài liệu chắc chắn.\n\nKỹ thuật theo các nghệ sĩ di cư và ảnh hưởng của phim Đức sang Hollywood. Dòng phim kinh dị của Universal dùng nó sớm, nổi bật là Bride of Frankenstein (1935), rồi [[film-noir]] thập niên 1940 biến khung nghiêng thành dấu hiệu của một thế giới suy đồi. Đỉnh cao là The Third Man (1949): Carol Reed và Robert Krasker nghiêng máy nhiều đến mức, theo một giai thoại thường được kể, đạo diễn William Wyler gửi tặng Reed một chiếc thước thuỷ để đặt lên máy quay cho lần sau.\n\nTừ thập niên 1960, khung nghiêng tách làm hai nhánh. Nhánh đùa cợt bắt đầu với loạt phim truyền hình Batman (1966), nơi sào huyệt kẻ xấu luôn bị quay lệch. Nhánh nghiêm túc tiếp tục với [[spike-lee|Spike Lee]], [[brian-de-palma|Brian De Palma]], Terry Gilliam, rồi lan khắp MV và phim hành động thập niên 1990. Sau thất bại của Battlefield Earth (2000), nhiều nhà phê bình xem việc lạm dụng nó là dấu hiệu của tay nghề non.',
  milestones: [
    { year: '1920', text: 'The Cabinet of Dr. Caligari dựng cả thế giới bằng đường xiên trong bối cảnh, tiền đề thẩm mỹ của khung nghiêng.' },
    { year: '1929', text: 'Man with a Movie Camera nghiêng hẳn máy quay, một trong những ví dụ sớm được dẫn nhiều nhất.' },
    { year: '1935', text: 'Bride of Frankenstein dùng chuỗi cận cảnh nghiêng trong cảnh phòng thí nghiệm, đưa kỹ thuật vào phim kinh dị Hollywood.' },
    { year: '1949', text: 'The Third Man nghiêng máy xuyên suốt; Robert Krasker đoạt Oscar quay phim đen trắng.' },
    { year: '1966', text: 'Loạt phim truyền hình Batman quay sào huyệt của các phản diện bằng khung nghiêng, mở nhánh dùng với tinh thần đùa cợt.' },
    { year: '1989', text: 'Do the Right Thing dùng khung nghiêng tăng dần theo nhiệt độ và xung đột trong một ngày hè ở Brooklyn.' },
    { year: '2000', text: 'Battlefield Earth nghiêng gần như mọi cú máy và trở thành phản ví dụ kinh điển.' },
  ],
  artistry:
    'Dutch angle là một trong những kỹ thuật lộ liễu nhất: khán giả không cần học cũng thấy khung hình bị đổ. Sự lộ liễu ấy là sức mạnh khi phim cần nói thẳng rằng trật tự đã mất, như Vienna của Carol Reed, và là điểm yếu khi nó thay cho kịch tính thật. Roger Ebert, khi viết về Battlefield Earth, nhận xét đại ý rằng đạo diễn đã học được từ các phim hay rằng người ta đôi khi nghiêng máy, nhưng chưa học được vì sao.\n\nNhững người dùng hay đều coi độ nghiêng là một biến số có tiến trình chứ không phải một kiểu dáng. Spike Lee để nó tăng theo nhiệt độ; De Palma để nó tăng theo nhận thức của nhân vật; Reed giữ nó thường trực nhưng đổi hướng liên tục để mỗi cú cắt là một lần va chạm. Điểm chung: phim của họ vẫn có những khung cân bằng làm mốc. Không có mốc, mắt người xem tự chỉnh lại sau vài phút và độ nghiêng thôi không còn nghĩa.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 3, cost: 1 },
  moods: ['unease', 'tension', 'chaos', 'subjectivity', 'energy'],
  related: [
    { id: 'camera-roll', note: 'Máy xoay quanh trục ống kính ngay trong cú máy; dutch angle là trạng thái nghiêng cố định của cùng trục đó.' },
    { id: 'tilt', note: 'Dễ nhầm tên: tilt là ngước hoặc chúc quanh trục ngang, chân trời vẫn nằm ngang.' },
    { id: 'low-angle', note: 'Cặp đôi quen thuộc: vừa ngước vừa nghiêng làm nhân vật vừa đe doạ vừa chênh vênh.' },
    { id: 'wide-angle-lens', note: 'Ống rộng kéo dài đường chéo và làm độ nghiêng rõ hơn, nhất là ở cận cảnh.' },
    { id: 'diagonal-composition', note: 'Dutch angle là cách nhanh nhất để biến mọi đường ngang dọc trong cảnh thành đường chéo.' },
    { id: 'handheld', note: 'Máy cầm tay nghiêng tự nhiên theo vai người quay; nhiều phim hiện đại kết hợp hai thứ cho cảm giác hỗn loạn.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Có chương riêng về canted shot với phân tích bố cục.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Dutch angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Dutch_angle' },
  ],
} satisfies Technique;
