import type { Technique } from '../../types';

export default {
  id: 'superimposition',
  category: 'editing',
  name: 'Superimposition',
  nameVi: 'Chồng hình',
  aliases: ['Double exposure', 'Multiple exposure', 'Phơi sáng kép', 'Surimpression', 'Overlay'],
  tagline: 'Hai hình ảnh cùng chiếm một khung, cái này trong suốt trên cái kia, như ký ức nổi lên giữa hiện tại hay một bóng ma đứng giữa phòng.',
  definition:
    'Superimposition (chồng hình) là kỹ thuật đặt hai hay nhiều hình ảnh lên cùng một khung và hiển thị đồng thời, mỗi hình trong suốt một phần để hình kia lộ qua. Trên phim nhựa, nó được tạo bằng phơi sáng kép (double exposure): quay một cảnh, tua phim lại rồi quay tiếp cảnh thứ hai lên cùng đoạn phim; hoặc in chồng hai cuộn phim bằng máy in quang học. Ngày nay chỉ cần đặt hai lớp hình với độ mờ và chế độ hoà trộn trong phần mềm.\n\nKhác với [[dissolve]], nơi hai hình chỉ chồng lấn thoáng qua trong lúc chuyển cảnh, chồng hình được giữ lâu và tự nó là nội dung: hai hình được đọc như một ý. Khác với [[split-screen|chia màn hình]], các hình không chiếm vùng riêng mà xuyên vào nhau. Chồng hình thường diễn tả những gì không thể quay trực tiếp: hồn ma, ký ức, giấc mơ, ý nghĩ, hay sợi dây nối con người với một nơi chốn.',
  purpose: [
    'Hiển thị cái vô hình: hồn ma, linh hồn rời xác, giọng nói trong đầu có được hình hài trong suốt, cùng tồn tại với thế giới thật.',
    'Đặt nội tâm lên thực tại: gương mặt nhân vật chồng lên cảnh vật cho thấy họ đang nghĩ về điều gì, đang nhìn thế giới qua ký ức nào.',
    'Tạo liên tưởng ẩn dụ: hai hình bị buộc đọc cùng nhau, như con người và cỗ máy, thành phố và cám dỗ, sinh ra nghĩa thứ ba.',
    'Nén thời gian và không gian: nhiều lớp hình chồng lên nhau gói cả một hành trình hay nhịp sống đô thị vào một khung duy nhất.',
    'Tạo không khí mơ màng hoặc hỗn loạn: các lớp hình trôi qua nhau làm mờ ranh giới giữa tỉnh và mơ.',
  ],
  whenToUse: [
    'Cảnh siêu nhiên: hồn ma, ảo ảnh, linh hồn.',
    'Hồi tưởng, ám ảnh, giấc mơ, trạng thái say thuốc hay mê sảng.',
    'Đoạn mở đầu hoặc montage cần nén nhiều hình ảnh vào một không khí chung.',
    'Khi cần một ẩn dụ thị giác mạnh mà cắt dựng sẽ làm nó quá hiển nhiên hoặc quá rời rạc.',
    'Không nên dùng chồng hình chỉ để làm đẹp: các lớp không có quan hệ ý nghĩa sẽ thành nhoè nhoẹt kiểu video ca nhạc.',
  ],
  howTo: [
    'Thiết kế quan hệ sáng tối giữa các lớp: chồng hình hoạt động như ánh sáng cộng lại, vùng sáng của lớp này hiện rõ trên vùng tối của lớp kia. Đặt chủ thể của lớp thứ hai vào vùng tối của lớp thứ nhất.',
    'Quay lớp chồng trên nền đen nếu cần hình rõ ràng như hồn ma: diễn viên mặc trang phục sáng, có đèn ven, đứng trước phông nhung đen, để khi chồng lên chỉ có nhân vật hiện ra.',
    'Phơi sáng kép trong máy (máy phim, hoặc máy ảnh số có chế độ multiple exposure): giảm phơi sáng mỗi lớp khoảng 1 stop để tổng không cháy sáng, ghi lại vị trí khung để lớp sau khớp đúng chỗ.',
    'Ở hậu kỳ, đặt lớp trên với độ mờ 30–60% hoặc dùng chế độ hoà trộn Screen, Add, Lighten; Screen cho cảm giác gần nhất với phơi sáng kép trên phim.',
    'Dùng mask và keyframe để lớp chồng chỉ xuất hiện ở vùng mong muốn và hiện dần, tránh phủ đều toàn khung.',
    'Chỉnh màu riêng từng lớp trước khi gộp và kiểm tra trên nhiều màn hình: chồng hình dễ làm giảm tương phản và đục màu.',
    'Dùng âm thanh dẫn dắt: chọn tiếng của lớp nào làm chính, hoặc trộn hai nền âm để khẳng định hai thế giới đang cùng tồn tại.',
  ],
  pitfalls: [
    'Hai lớp cùng sáng và nhiều chi tiết, kết quả là mảng xám đục không đọc được; thiết kế để vùng sáng của lớp này rơi vào vùng tối của lớp kia.',
    'Phơi sáng kép không giảm sáng mỗi lớp nên tổng hình cháy trắng; trừ khoảng 1 stop mỗi lớp hoặc dùng chế độ hoà trộn phù hợp.',
    'Dùng chồng hình như hiệu ứng mặc định cho mọi hồi tưởng, phim có cảm giác cũ kỹ và sến; cân nhắc cắt thẳng hoặc đổi màu.',
    'Lớp chồng rung lắc hoặc lệch tỉ lệ so với lớp nền khi chúng cần tương tác; cố định máy, khớp tiêu cự và vị trí, hoặc tracking ở hậu kỳ.',
  ],
  specs: [
    { label: 'Độ mờ lớp chồng', value: '30–60%, hoặc chế độ hoà trộn Screen/Add' },
    { label: 'Phơi sáng kép trong máy', value: 'Giảm khoảng 1 stop cho mỗi lớp' },
    { label: 'Nền cho lớp chồng', value: 'Phông đen, chủ thể sáng, có đèn ven' },
    { label: 'Thời lượng', value: 'Từ vài giây tới cả một trường đoạn' },
  ],
  variants: [
    {
      name: 'Phơi sáng kép trong máy',
      text: 'Hai lớp được ghi lên cùng một đoạn phim ngay khi quay, đòi hỏi tính toán vị trí và phơi sáng chính xác. Cách làm của thời phim câm.',
    },
    {
      name: 'Chồng hình siêu nhiên',
      text: 'Nhân vật quay trên nền đen được chồng lên cảnh thật, hiện ra trong suốt như hồn ma. Kiểu của The Phantom Carriage.',
    },
    {
      name: 'Chồng gương mặt lên cảnh vật',
      text: 'Gương mặt hoặc ánh mắt nhân vật nằm mờ trên cảnh họ đang nghĩ tới hay đang ở trong, đặt nội tâm lên thế giới bên ngoài.',
    },
    {
      name: 'Chồng nhiều lớp',
      text: 'Ba, bốn lớp hình hoặc nhiều hơn chồng lên nhau tạo nhịp dồn dập, thường cho đô thị, chiến tranh, cơn mê sảng.',
    },
  ],
  examples: [
    {
      film: 'The Phantom Carriage',
      year: 1921,
      director: 'Victor Sjöström',
      craft: 'Quay phim: Julius Jaenzon',
      scene:
        'Cỗ xe của Thần Chết đi thu nhặt linh hồn, trong suốt, lướt qua thế giới người sống; linh hồn David Holm đứng dậy khỏi thân xác mình đang nằm trên nền đất. Các lớp hình được phơi sáng nhiều lần ngay trong máy quay.',
      why: 'Chồng hình cho thế giới siêu nhiên một vẻ vật chất kỳ lạ: hồn ma không phải hình vẽ mà là con người thật, chỉ trong suốt. Kỹ xảo của Jaenzon thường được đánh giá là đỉnh cao của phơi sáng kép thời phim câm.',
    },
    {
      film: 'Sunrise',
      year: 1927,
      director: 'F. W. Murnau',
      craft: 'Quay phim: Charles Rosher, Karl Struss',
      scene:
        'Người đàn ông bị người phụ nữ thành phố xúi giết vợ. Khi anh trằn trọc, hình bóng mờ của ả hiện lên chồng quanh anh, vòng tay ôm lấy anh, như ý nghĩ cám dỗ không chịu buông.',
      why: 'Phim câm không có lời thoại nội tâm; chồng hình làm thay việc đó, cho khán giả thấy trực tiếp sức kéo của cám dỗ. Murnau dùng chồng hình như ngôn ngữ của tâm trí chứ không chỉ là kỹ xảo.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Dựng phim: George Tomasini',
      scene:
        'Cảnh cuối: Norman ngồi một mình trong phòng giam, giọng của "mẹ" vang lên trong đầu. Gương mặt anh khẽ mỉm cười, và trong khoảnh khắc ngắn ngủi, hộp sọ của bà Bates mờ mờ chồng lên mặt anh trước khi hình chuyển sang chiếc xe được kéo lên khỏi đầm lầy.',
      why: 'Chồng hình thoáng qua tới mức nhiều người không chắc mình vừa thấy gì, đúng như bản chất của một nhân cách đã bị chiếm giữ. Hai gương mặt trong một khung là lời giải bằng hình cho toàn bộ bí ẩn của phim.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Dựng phim: Richard Marks, Walter Murch, Gerald B. Greenberg, Lisa Fruchtman',
      scene:
        'Mở phim: rừng cọ bùng cháy trong bom napalm, trực thăng lướt qua, chồng lên gương mặt lộn ngược của Willard nằm trong phòng khách sạn ở Sài Gòn; hình và tiếng cánh quạt trần hoà vào cánh quạt trực thăng.',
      why: 'Các lớp hình đặt chiến tranh vào ngay trong đầu nhân vật trước khi anh ra trận: Willard nằm ở Sài Gòn nhưng tâm trí vẫn ở trong rừng. Chồng hình nén cả chấn thương lẫn không khí ảo giác của phim vào vài phút đầu.',
    },
    {
      film: 'Mulholland Drive',
      year: 2001,
      director: 'David Lynch',
      scene:
        'Mở phim: các cặp nhảy jitterbug quay cuồng trên nền tím, rồi hình Betty rạng rỡ cùng một cặp vợ chồng già hiện lên chồng mờ, sáng loá trên cảnh nhảy.',
      why: 'Ngay từ những khung hình đầu, chồng hình báo hiệu một thế giới mà ranh giới giữa mơ ước và thực tại đã nhoè đi. Vẻ sáng chói, giả tạo như đèn sân khấu gợi giấc mơ Hollywood mà phim sẽ lật tẩy.',
    },
  ],
  history:
    'Chồng hình là một trong những kỹ xảo lâu đời nhất của điện ảnh, kế thừa từ nhiếp ảnh "ảnh ma" thế kỷ 19, khi các thợ ảnh phơi sáng kép để tạo hình người trong suốt. Chỉ vài năm sau khi điện ảnh ra đời, George Albert Smith ở Anh đã dùng phơi sáng kép để tạo hồn ma trong The Corsican Brothers (1898), còn Georges Méliès biến phơi sáng nhiều lần thành nền tảng cho các phim ảo thuật, nơi một người có thể xuất hiện nhiều lần trong cùng một khung.\n\nThời phim câm, chồng hình làm thay lời thoại nội tâm. Điện ảnh Thụy Điển với The Phantom Carriage (1921) và [[german-expressionism|Biểu hiện Đức]] dùng nó cho thế giới siêu nhiên và tâm trí; [[fw-murnau|F. W. Murnau]] đưa nó tới độ tinh tế trong Sunrise (1927). Ở Liên Xô, Dziga Vertov chồng nhiều lớp hình trong Man with a Movie Camera (1929) để tạo nhịp sống đô thị dồn dập. Hollywood thập niên 1930–1940 dùng chồng hình dày đặc trong các đoạn montage, với Slavko Vorkapich là chuyên gia nổi tiếng nhất: tít báo, đồng hồ, trang lịch, đường ray chồng lên nhau để nén thời gian.\n\nTừ thập niên 1950, chồng hình bị coi là cũ và lộ liễu trong phim hiện thực, nhưng vẫn là công cụ của những phim muốn đi vào tâm trí: Psycho (1960), Persona (1966) của [[ingmar-bergman|Ingmar Bergman]], Apocalypse Now (1979). Thời kỹ thuật số, chồng hình chỉ còn là việc đặt hai lớp trong phần mềm, dễ tới mức nó tràn ngập video ca nhạc, quảng cáo, đoạn mở đầu phim truyền hình; trong phim truyện, nó được dùng tiết chế hơn, chủ yếu cho giấc mơ, ký ức và trạng thái phân ly.',
  milestones: [
    { year: '1898', text: 'George Albert Smith dùng phơi sáng kép tạo hồn ma trong The Corsican Brothers.' },
    { year: '1921', text: 'The Phantom Carriage của Victor Sjöström đưa chồng hình siêu nhiên lên đỉnh cao kỹ thuật của thời phim câm.' },
    { year: '1927', text: 'Sunrise của Murnau dùng chồng hình để diễn tả cám dỗ và ý nghĩ của nhân vật.' },
    { year: '1929', text: 'Man with a Movie Camera chồng nhiều lớp hình để tạo nhịp sống đô thị.' },
    { year: '1930s', text: 'Các đoạn montage Hollywood dùng chồng hình như công cụ nén thời gian.' },
    { year: '1960', text: 'Psycho kết bằng hộp sọ bà Bates thoáng chồng lên gương mặt Norman.' },
    { year: '1979', text: 'Apocalypse Now mở đầu bằng chồng hình gương mặt Willard với rừng cháy và trực thăng.' },
  ],
  artistry:
    'Chồng hình là cách điện ảnh nói "đồng thời" theo nghĩa sâu nhất: không phải hai nơi cùng lúc như dựng song song, mà hai thực tại trong cùng một không gian. Vì thế nó là ngôn ngữ tự nhiên cho tâm trí, ký ức và cõi siêu nhiên, những thứ vốn vẫn chồng lên đời sống hằng ngày của con người. Các nhà làm phim câm như Sjöström và Murnau hiểu rất rõ điều này: với họ, chồng hình là một dạng thơ.\n\nNhưng chồng hình cũng là kỹ thuật dễ thành sáo bậc nhất. Gương mặt người yêu cũ mờ mờ trên bầu trời, ký ức trôi qua cửa kính xe là những hình ảnh khán giả đã thấy quá nhiều lần. Phần mềm dựng khiến nó dễ tới mức thường được dùng thay cho suy nghĩ. Những lần dùng còn giữ được sức mạnh có chung một điểm: hai lớp hình thật sự đối thoại với nhau và mang một nghĩa mà không lớp nào tự mình có, như hộp sọ trên gương mặt Norman Bates hay chiến tranh trong đầu Willard.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 2, cost: 1 },
  moods: ['dreamlike', 'subjectivity', 'mystery', 'dread', 'nostalgia'],
  related: [
    { id: 'dissolve', note: 'Dissolve là chồng hình thoáng qua để chuyển cảnh; chồng hình giữ hai lớp cùng tồn tại như một nội dung.' },
    { id: 'split-screen', note: 'Cùng đặt nhiều hình trong một khung, nhưng split screen chia vùng tách bạch còn chồng hình cho chúng xuyên vào nhau.' },
    { id: 'montage', note: 'Các đoạn montage cổ điển của Hollywood thường được xây bằng nhiều lớp chồng hình.' },
    { id: 'match-cut', note: 'Cùng nối hai hình bằng hình dạng hay ý nghĩa; match cut đặt chúng nối tiếp, chồng hình đặt chúng cùng lúc.' },
    { id: 'voice-over', note: 'Thường đi cặp: lời nội tâm trên âm thanh, hình ảnh nội tâm trên lớp chồng.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Lịch sử kỹ thuật phơi sáng kép và in quang học.' },
    { title: 'Multiple exposure', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Multiple_exposure' },
  ],
} satisfies Technique;
