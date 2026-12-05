import type { School } from '../types';

export default {
  id: 'german-expressionism',
  name: 'German Expressionism',
  nameVi: 'Chủ nghĩa Biểu hiện Đức',
  period: '1919–1933',
  region: 'Đức (Cộng hoà Weimar)',
  tagline: 'Phông vẽ méo, bóng đổ sắc cạnh và máy quay chao đảo biến nỗi sợ trong đầu nhân vật thành kiến trúc.',
  summary:
    'Chủ nghĩa Biểu hiện Đức là dòng phim của thời Cộng hoà Weimar, khởi đầu với The Cabinet of Dr. Caligari (1920). Thay vì ghi lại thế giới như mắt thường thấy, các nhà làm phim bóp méo nó theo trạng thái tâm lý của nhân vật: nhà nghiêng, cửa sổ hình thoi, phố hẹp như vết nứt, bóng người to hơn người. Hình ảnh không mô tả hiện thực mà phơi ra nỗi sợ, cơn điên và dục vọng.\n\nCốt lõi thẩm mỹ là kiểm soát tuyệt đối trong trường quay. Bối cảnh, phục trang, diễn xuất và ánh sáng được thiết kế như một bức tranh thống nhất; người Đức gọi đó là Stimmung, tức không khí của khung hình. Ánh sáng cứng, tương phản gắt theo lối [[chiaroscuro]] trở thành công cụ kể chuyện chính, còn bóng đổ đóng vai nhân vật.\n\nGiữa thập niên 1920, trọng tâm chuyển từ phông vẽ sang chuyển động máy. Trong The Last Laugh (1924), [[fw-murnau|F. W. Murnau]] và quay phim Karl Freund tháo máy khỏi chân, buộc lên ngực, đặt lên xe đạp, để ống kính say, ngã và mơ cùng nhân vật. "Máy quay được cởi trói" (entfesselte Kamera) là đóng góp bền nhất của trường phái cho ngôn ngữ điện ảnh.',
  context:
    'Thua trận năm 1918, nước Đức bị cô lập. Lệnh cấm nhập phim nước ngoài ban hành từ 1916 kéo dài tới cuối năm 1920, tạo một thị trường nội địa khép kín đúng lúc hãng UFA (thành lập 1917 với hậu thuẫn của chính phủ) gom các xưởng phim về một mối. Lạm phát phi mã khiến phim Đức rẻ khi xuất khẩu, và các nhà sản xuất như Erich Pommer nhận ra phim cách điệu, khác hẳn Hollywood, là cách gây chú ý ở nước ngoài. Ngân sách eo hẹp cũng góp phần: ở Caligari, bóng đổ và vệt sáng được vẽ thẳng lên phông vải, cách làm thường được giải thích là vừa rẻ, vừa tiết kiệm điện, vừa hợp chủ ý tạo hình.\n\nNguồn thẩm mỹ đến từ hội hoạ Biểu hiện (các nhóm Die Brücke, Der Blaue Reiter) và sân khấu của Max Reinhardt, nơi nhiều diễn viên, đạo diễn của phong trào học cách dùng luồng sáng hẹp trên nền tối. Xã hội Weimar đầy bất ổn, từ ký ức chiến hào tới khủng hoảng chính trị, cho các câu chuyện về bạo chúa, kẻ mộng du, kẻ song trùng một lớp nghĩa thời sự. Phong trào tàn dần khi Hollywood kéo nhân tài đi từ giữa thập niên 1920 (Murnau sang Fox năm 1926), và chấm dứt khi Đức Quốc xã nắm quyền năm 1933, đẩy Fritz Lang, Billy Wilder, Robert Siodmak cùng nhiều người khác sang lưu vong.',
  traits: [
    'Bối cảnh dựng hoàn toàn trong trường quay, cố ý méo mó: tường nghiêng, phối cảnh sai, đường nét nhọn và chéo, không có góc vuông nào yên ổn.',
    'Ánh sáng tương phản gắt, nguồn sáng cứng đặt thấp hoặc đặt bên, tạo vùng tối lớn và bóng đổ dài lên tường; có phim vẽ luôn bóng lên phông.',
    'Bóng đổ thay cho nhân vật: bóng Nosferatu leo cầu thang, bóng bàn tay vươn tới nạn nhân, hành động xảy ra bằng hình bóng trước khi bằng thân thể.',
    'Diễn xuất cách điệu, cử chỉ giật và gãy góc, trang điểm đậm, cơ thể diễn viên hoà vào đường nét của bối cảnh.',
    'Máy quay chủ quan và di động: khung hình nhoè, chao đảo, chồng mờ để diễn tả say rượu, ảo giác, giấc mơ.',
    'Kể chuyện qua khung truyện lồng, người kể không đáng tin, nhân vật song trùng, bạo chúa thôi miên và đám đông bị điều khiển.',
    'Hiệu ứng làm ngay trong máy và trên trường quay: chồng hình, phim âm bản, mô hình thu nhỏ, gương Schüfftan ghép diễn viên vào mô hình.',
  ],
  techniques: [
    { id: 'chiaroscuro', note: 'Nền tảng của phong cách: mảng sáng hẹp trên nền đen, ranh giới sáng tối sắc, dùng để chia khung hình và báo hiệu hiểm hoạ.' },
    { id: 'low-key-lighting', note: 'Gần như không có đèn bù; gương mặt và bối cảnh chìm một nửa trong bóng, vùng tối chiếm phần lớn khung.' },
    { id: 'silhouette', note: 'Nhân vật hiện thành hình bóng đen trên tường hoặc trong khung cửa, kinh điển nhất là bóng ma cà rồng trong Nosferatu.' },
    { id: 'dutch-angle', note: 'Sự chênh vênh ban đầu nằm ở bối cảnh nghiêng chứ chưa ở máy nghiêng; các đạo diễn chịu ảnh hưởng về sau chuyển nó thành góc máy nghiêng.' },
    { id: 'point-of-view', note: 'The Last Laugh cho máy nhìn bằng mắt người gác cửa say rượu: hình nhoè, xoay, méo qua thấu kính.' },
    { id: 'tracking-shot', note: 'Máy quay "cởi trói" của Karl Freund đi theo nhân vật qua sảnh khách sạn trên xe đẩy, xe đạp, dây treo, mở đường cho chuyển động máy hiện đại.' },
    { id: 'superimposition', note: 'Chồng hình ngay trong máy để tạo hồn ma, giấc mơ, cơn mê sảng, như giấc mơ trong The Last Laugh và ảo giác của Freder trong Metropolis.' },
    { id: 'iris-shot', note: 'Caligari mở và khép phần lớn các cảnh bằng vòng iris, cô lập một gương mặt giữa màn hình đen.' },
    { id: 'high-angle', note: 'Fritz Lang dùng góc cao nhìn xuống sân chung cư và phố xá trong M, biến thành phố thành mê cung giăng bẫy con người.' },
  ],
  keyFilms: [
    {
      film: 'The Cabinet of Dr. Caligari',
      year: 1920,
      director: 'Robert Wiene',
      note: 'Phim mở đầu phong trào. Ba hoạ sĩ Hermann Warm, Walter Reimann và Walter Röhrig vẽ toàn bộ thị trấn lên phông vải với phối cảnh méo và bóng đổ sơn sẵn; cái kết lật lại rằng tất cả là lời kể của một bệnh nhân tâm thần.',
    },
    {
      film: 'The Golem: How He Came into the World',
      year: 1920,
      director: 'Paul Wegener & Carl Boese',
      note: 'Khu ghetto Praha do kiến trúc sư Hans Poelzig thiết kế như một khối đất sét vặn xoắn; Karl Freund chiếu sáng từng khoảng hẹp trong bóng tối.',
    },
    {
      film: 'Nosferatu',
      year: 1922,
      director: 'F. W. Murnau',
      note: 'Mang chất Biểu hiện ra ngoại cảnh thật. Quay phim Fritz Arno Wagner dùng phim âm bản cho khu rừng ma và quay tua nhanh cho cỗ xe của bá tước; cảnh bóng Orlok leo cầu thang thành hình mẫu của phim kinh dị.',
    },
    {
      film: 'The Last Laugh',
      year: 1924,
      director: 'F. W. Murnau',
      note: 'Gần như không dùng bảng chữ. Máy quay của Karl Freund di chuyển tự do và nhập vào điểm nhìn của người gác cửa bị giáng chức, chứng minh hình ảnh câm có thể kể trọn một tâm lý.',
    },
    {
      film: 'Metropolis',
      year: 1927,
      director: 'Fritz Lang',
      note: 'Đỉnh cao quy mô của UFA: thành phố tương lai dựng bằng mô hình và kỹ thuật gương của Eugen Schüfftan, đám đông được xếp thành khối hình học. Chi phí khổng lồ của phim góp phần đẩy hãng vào khủng hoảng.',
    },
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      note: 'Phim nói đầu tiên của Lang, đưa ánh sáng Biểu hiện vào truyện tội phạm đô thị. Kẻ sát nhân được nhận ra qua tiếng huýt sáo ngoài khung hình, một trong những mô-típ âm thanh dẫn truyện sớm nhất.',
    },
  ],
  people: ['fw-murnau'],
  otherFigures: [
    'Robert Wiene — đạo diễn The Cabinet of Dr. Caligari',
    'Fritz Lang — đạo diễn Metropolis, M, loạt phim Dr. Mabuse',
    'Karl Freund — quay phim The Golem, The Last Laugh, Metropolis; sau sang Hollywood',
    'Fritz Arno Wagner — quay phim Nosferatu, M',
    'Carl Mayer — biên kịch Caligari (cùng Hans Janowitz), The Last Laugh',
    'Hermann Warm — hoạ sĩ thiết kế bối cảnh Caligari',
    'Erich Pommer — nhà sản xuất của Decla và UFA',
    'Eugen Schüfftan — quay phim, tác giả kỹ thuật gương Schüfftan',
    'Lotte Eisner — nhà phê bình, tác giả The Haunted Screen',
  ],
  legacy:
    'Làn sóng di cư sang Hollywood mang theo cả một cách chiếu sáng. Karl Freund quay Dracula (1931) rồi đạo diễn The Mummy (1932), đặt nền cho phim kinh dị của Universal. Thập niên 1940, Lang, Siodmak, Wilder cùng các quay phim gốc châu Âu đưa bóng tối, bóng mành cửa và góc máy bất an vào truyện trinh thám Mỹ, thành thứ sau này gọi là [[film-noir|phim noir]]. [[alfred-hitchcock|Alfred Hitchcock]] làm việc tại xưởng UFA giữa thập niên 1920, quan sát Murnau quay The Last Laugh, và về sau nhắc tới điện ảnh Đức thời này như một ảnh hưởng quyết định. [[orson-welles|Orson Welles]] nối dài di sản ấy trong Citizen Kane (1941).\n\nNgày nay dấu vết Biểu hiện hiện diện ở mọi bộ phim dùng bối cảnh để diễn tả tâm lý: từ Gotham của Tim Burton, Blade Runner (1982) với thành phố nối thẳng từ Metropolis, tới phim kinh dị dùng bóng đổ thay cho quái vật. Bài học cốt lõi vẫn nguyên giá trị: ánh sáng và không gian không chỉ để nhìn rõ, mà để khán giả cảm được điều nhân vật không nói ra.',
  references: [
    { title: 'The Haunted Screen: Expressionism in the German Cinema and the Influence of Max Reinhardt', author: 'Lotte H. Eisner', year: 1952, kind: 'book' },
    { title: 'From Caligari to Hitler: A Psychological History of the German Film', author: 'Siegfried Kracauer', year: 1947, kind: 'book' },
    { title: 'Film History: An Introduction', author: 'Kristin Thompson & David Bordwell', kind: 'book', note: 'Chương về điện ảnh Đức thập niên 1920 trình bày rõ bối cảnh kinh tế của phong trào.' },
    { title: 'German Expressionism', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/German_Expressionism' },
  ],
} satisfies School;
