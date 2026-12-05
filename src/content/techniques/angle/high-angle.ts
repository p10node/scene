import type { Technique } from '../../types';

export default {
  id: 'high-angle',
  category: 'angle',
  name: 'High-Angle Shot',
  nameVi: 'Góc máy cao',
  aliases: ['High angle', 'Góc chúc', 'Plongée', 'Down shot'],
  tagline: 'Máy ở trên tầm mắt và chúc xuống: nhân vật thấp lại, mặt đất dâng lên làm nền quanh họ.',
  definition:
    'High-angle là góc máy đặt cao hơn tầm mắt chủ thể và chúc ống kính xuống. Với cận cảnh, chỉ cần máy cao hơn mắt 30–50 cm, chúc 15–20°; với toàn cảnh, máy thường ở 2–6 m trên thang, bục, ban công hoặc cần cẩu, chúc 30–60°. Trong khung, đầu to hơn thân, chân ngắn lại, nhân vật bị ép xuống nền là sàn nhà, mặt đường, mặt nước.\n\nKhi góc chúc tiến tới 90°, đường chân trời biến mất và cú máy thành [[overhead-shot]], một hình ảnh phẳng như bản đồ. Khi máy rời hẳn mặt đất bằng máy bay, trực thăng hay drone và lấy quy mô địa hình, đó là [[aerial-shot]]. High-angle nằm giữa: đủ cao để nhìn xuống, đủ xiên để còn thấy gương mặt và chiều sâu.',
  purpose: [
    'Yếu thế: nhân vật nhỏ lại, phải ngước lên mới gặp ống kính. Đây là quy ước gốc, đối xứng với góc thấp: cao nghĩa là nhìn xuống kẻ lép vế.',
    'Bao quát: từ trên cao, vị trí của từng người, lối thoát, khoảng cách giữa các phe hiện ra rõ ràng. Cảnh hành động và cảnh đông người cần ít nhất một cú như vậy.',
    'Điểm nhìn bề trên: kẻ rình mồi, người giám sát, camera an ninh, hoặc một số phận đang quan sát nhân vật mà họ không hay biết.',
    'Giấu thông tin: nhìn từ trên, vành mũ và đỉnh đầu che gương mặt. Hitchcock dùng cách này trong Psycho để không lộ mặt người mẹ mà không có vẻ cố tình giấu.',
    'Đảo ngược quy ước: góc cao có thể là giải thoát khi nhân vật ngửa mặt đón mưa, là hài khi con người thành những chấm nhỏ lóng ngóng, hoặc là dịu dàng khi máy nhìn xuống một đứa trẻ đang ngủ.',
  ],
  whenToUse: [
    'Khoảnh khắc nhân vật thua cuộc, bị bỏ lại, bị kết án; cắt sang góc cao ngay sau cú đánh để khán giả thấy họ co lại.',
    'Mở đầu một cảnh có địa hình phức tạp (trận đánh, phiên chợ, lớp học) để khán giả nắm sơ đồ trước khi máy đi vào giữa.',
    'Cú máy chủ quan của người đứng trên cao: trên ban công, đầu cầu thang, ô cửa sổ tầng hai.',
    'Khi mặt đất mới là thứ đáng xem: vũng nước, vệt máu, hoa văn gạch, dòng người chảy theo một hướng.',
    'Không nên dùng góc cao nhẹ cho người thấp hoặc cận cảnh chân dung nếu không có ý đồ: nó làm ngắn cổ, to trán và khiến nhân vật trông bị xem thường.',
  ],
  howTo: [
    'Chọn góc chúc theo cỡ cảnh: 15–20° cho cận cảnh, 30–45° cho trung và toàn cảnh. Vượt 60° là bạn đang tiến sang overhead, hãy quyết định rõ muốn loại nào.',
    'Nâng máy: chân máy kéo hết cỡ cộng apple box cho người quay (khoảng 2 m), thang chữ A 2–3 m, giàn giáo 2–4 m, jib hoặc cần cẩu 3–9 m. Tận dụng ban công, cầu thang, cửa sổ tầng trên khi có.',
    'Ống 24–35mm cho thấy rộng mặt đất và phối cảnh dốc xuống; ống 50–85mm từ vị trí cao và xa hơn thì nén nhân vật vào nền. Cận cảnh góc cao nên dùng 75–85mm để mặt không biến dạng.',
    'Coi sàn là hậu cảnh và thiết kế nó: tưới ướt mặt đường để bắt phản chiếu, dọn dây cáp, đánh sáng tạo bóng đổ dài. Kiểm tra bóng của máy và ê-kíp không rơi vào khung.',
    'Dàn diễn viên theo sơ đồ nhìn từ trên: khoảng cách giữa họ đọc rõ hơn nét mặt. Cho nhân vật ngước lên khi cần thấy mắt, ánh sáng trên cao sẽ rơi vào tròng mắt.',
    'Nối với cú ngược lại bằng góc thấp và giữ khớp hướng nhìn: người ở dưới nhìn lên, người ở trên nhìn xuống cùng một độ dốc.',
    'Trên 2 m phải có dây an toàn cho máy và người quay, có người giữ chân thang. Ít tiền: monopod giơ cao, gậy boom gắn máy nhỏ, ban công tầng hai hoặc một drone nhỏ bay thấp 3–5 m.',
  ],
  pitfalls: [
    'Góc chúc 5–10° không chủ ý, do người quay cao hơn diễn viên. Nó không đủ rõ để thành ý đồ mà chỉ làm nhân vật trông lùn và bị coi nhẹ.',
    'Đỉnh đầu và trán chiếm khung, hốc mắt tối vì đèn trên cao. Cho diễn viên ngước cằm hoặc thêm đèn bù thấp để lấy lại ánh mắt.',
    'Sàn bối cảnh chưa được chuẩn bị: băng dính đánh dấu, dây điện, chân đèn đều hiện ra khi máy chúc xuống.',
    'Mặc định góc cao là yếu thế. Một nhân vật bình thản nhìn thẳng lên ống kính có thể đáng sợ hơn bất kỳ góc thấp nào; hãy thử nghĩa của khung hình với đúng diễn xuất của cảnh.',
  ],
  specs: [
    { label: 'Độ cao máy', value: 'Trên mắt 30–50 cm (cận cảnh) đến 2–6 m (toàn cảnh)' },
    { label: 'Góc chúc', value: '15–60°; gần 90° thành overhead' },
    { label: 'Ống kính', value: '24–35mm lấy mặt đất; 50–85mm để nén nhân vật vào nền' },
    { label: 'Thiết bị', value: 'Thang chữ A, giàn giáo, jib, cần cẩu, ban công, drone nhỏ' },
  ],
  examples: [
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      craft: 'Quay phim: Fritz Arno Wagner',
      scene:
        'Cảnh mở đầu: máy nhìn từ trên xuống một sân chung cư, nơi lũ trẻ đứng thành vòng tròn chơi trò đếm loại người với bài vè về kẻ sát nhân.',
      why: 'Những đứa trẻ bị đặt dưới một ánh nhìn mà chúng không biết. Cả bộ phim tiếp tục nhìn thành phố từ trên như một tấm bản đồ săn người.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Quay phim: Gregg Toland',
      scene:
        'Sau những bài điểm báo tệ hại, Susan ngồi dưới sàn giữa đống báo, xin thôi hát. Kane đứng trên, máy nhìn xuống cô từ phía ông và bóng ông phủ kín gương mặt cô.',
      why: 'Góc cao của Susan đi cặp với góc thấp của Kane trong cùng cảnh. Quan hệ thống trị được nói bằng độ dốc của ánh nhìn và một cái bóng, trước khi Kane mở lời.',
    },
    {
      film: 'The 400 Blows',
      year: 1959,
      director: 'François Truffaut',
      craft: 'Quay phim: Henri Decaë',
      scene:
        'Thầy thể dục dẫn lớp chạy bộ qua phố Paris. Máy đặt trên các tầng cao nhìn xuống, học trò lần lượt tách hàng lủi vào ngõ cho tới khi ông thầy chỉ còn vài đứa sau lưng.',
      why: 'Từ trên cao, cuộc đào tẩu thành một hình vẽ chuyển động, buồn cười vì ai cũng thấy trừ ông thầy. Góc cao ở đây phục vụ tiếng cười và tự do chứ không phải sự yếu thế.',
    },
    {
      film: 'The Shawshank Redemption',
      year: 1994,
      director: 'Frank Darabont',
      craft: 'Quay phim: Roger Deakins',
      scene:
        'Andy chui ra khỏi ống cống, đứng giữa suối trong cơn mưa và dang hai tay. Máy nâng lên phía trên, nhìn xuống anh đang ngửa mặt lên trời.',
      why: 'Một trong những lần đảo ngược quy ước nổi tiếng nhất: góc cao không đè nhân vật xuống mà mở khoảng trời cho anh. Khán giả nhìn từ chính nơi cơn mưa rơi xuống.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Quay phim: Hong Kyung-pyo',
      scene:
        'Đêm mưa, ba cha con nhà Kim rời biệt thự nhà Park, chạy xuống hết dãy bậc thang này tới dãy khác về khu bán hầm. Máy đặt trên cao nhìn theo họ đi xuống.',
      why: 'Trục dọc là chủ đề của cả phim. Góc cao cho thấy nước mưa và con người cùng chảy về một hướng: xuống thấp, nơi tầng lớp của họ nằm.',
    },
  ],
  history:
    'Góc cao sớm nhất đến từ địa hình: các nhà quay phim thời sự đầu thế kỷ XX đặt máy trên ban công và cửa sổ để lấy trọn đám rước. Với phim truyện, bước nhảy là Intolerance (1916): D. W. Griffith và quay phim Billy Bitzer dựng một tháp máy có thang nâng chạy trên ray để nhìn xuống rồi hạ dần vào bối cảnh Babylon khổng lồ.\n\nThập niên 1920, điểm nhìn từ trên thành một tuyên bố thẩm mỹ. Rodchenko chụp phố Moskva từ ban công; các đạo diễn Đức thời Weimar như [[fw-murnau|Murnau]] và Fritz Lang dùng góc cao để biến đô thị thành sơ đồ, rõ nhất trong M (1931). Năm 1929, Hollywood chế chiếc cần cẩu máy quay cỡ lớn cho phim Broadway của Pál Fejős, và từ đó [[crane-shot]] đưa góc cao vào ngữ pháp thường ngày của phim ca nhạc, phim sử thi.\n\n[[alfred-hitchcock|Hitchcock]] là người dùng góc cao có tính toán nhất thời kỳ cổ điển: ông nâng máy ở những lúc nhân vật rơi vào khủng hoảng, và trong Psycho (1960) dùng nó để giấu danh tính người mẹ. Từ thập niên 1990, hình ảnh camera giám sát gắn góc cao với sự theo dõi. Jib nhẹ và drone nhỏ khiến nó gần như miễn phí, còn ảnh tự chụp giơ máy cao cho thấy quy ước cũng đổi chiều: với công chúng mạng, góc cao nhẹ là góc làm mặt thon và mắt to.',
  milestones: [
    { year: '1916', text: 'Intolerance dùng tháp máy có thang nâng để quay từ trên xuống bối cảnh Babylon, thường được xem là một trong những cú máy trên cao quy mô lớn đầu tiên của phim truyện Mỹ.' },
    { year: '1929', text: 'Phim Broadway của Pál Fejős được quay với một cần cẩu máy quay cỡ lớn chế riêng, mở thời kỳ góc cao di động trong trường quay.' },
    { year: '1931', text: 'M của Fritz Lang nhìn thành phố từ trên như bản đồ, gắn góc cao với sự săn đuổi và giám sát.' },
    { year: '1941', text: 'Citizen Kane ghép góc cao và góc thấp trong cùng cảnh để vẽ quan hệ thống trị giữa Kane và Susan.' },
    { year: '1960', text: 'Psycho: Hitchcock đặt máy rất cao ở đầu cầu thang để che mặt người mẹ, cho thấy góc cao còn là công cụ giấu thông tin.' },
    { year: '1994', text: 'The Shawshank Redemption dùng góc cao cho khoảnh khắc tự do, thành ví dụ quen thuộc về việc đảo quy ước.' },
  ],
  artistry:
    'Góc cao dễ bị dạy thành công thức "nhìn xuống là yếu", nhưng lịch sử của nó giàu hơn thế. Nó là góc của khoảng cách: khoảng cách của kẻ mạnh với kẻ yếu, của số phận với con người, và cả khoảng cách cần thiết để thấy buồn cười. Truffaut dùng nó để cười với lũ học trò, Lang dùng nó để biến thành phố thành cái bẫy, Bong Joon-ho dùng nó để vẽ giai cấp bằng bậc thang.\n\nĐiểm yếu là sự lạnh lùng. Càng lên cao, gương mặt càng mất, và khán giả càng khó ở cùng nhân vật; một bộ phim lạm dụng góc cao sẽ có vẻ trịch thượng với chính người của nó. Vì thế những đạo diễn dùng hay thường chỉ nâng máy ở vài thời điểm: Hitchcock nói với Truffaut rằng ông giữ những cú máy cao cho lúc cần đổi cỡ hình thật gắt, để cú cắt về cận cảnh ngay sau đó đánh mạnh hơn. Góc cao làm việc tốt nhất khi là một nhịp trong chuỗi, không phải một tư thế cố định.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 2 },
  moods: ['vulnerability', 'isolation', 'objectivity', 'dread'],
  related: [
    { id: 'low-angle', note: 'Đối cực trực tiếp; ghép thành cặp trong cảnh thoại để vạch rõ ai nhìn xuống ai.' },
    { id: 'overhead-shot', note: 'Khi góc chúc đạt 90°, chiều sâu và gương mặt biến mất, khung hình thành đồ hoạ phẳng.' },
    { id: 'aerial-shot', note: 'Góc nhìn từ phương tiện bay, quy mô địa hình; high-angle vẫn gắn với mặt đất và tầm vóc con người.' },
    { id: 'crane-shot', note: 'Cần cẩu là cách phổ biến nhất để đạt góc cao và để chuyển liền mạch từ góc ngang lên góc cao.' },
    { id: 'establishing-shot', note: 'Cú máy thiết lập bối cảnh thường quay từ góc cao để trình bày sơ đồ không gian.' },
    { id: 'point-of-view', note: 'Góc cao hay được hợp thức hoá bằng điểm nhìn của một nhân vật đứng trên ban công hoặc cầu thang.' },
  ],
  references: [
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock giải thích lý do đặt máy cao trong các cảnh cầu thang của Psycho.' },
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'High-angle shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/High-angle_shot' },
  ],
} satisfies Technique;
