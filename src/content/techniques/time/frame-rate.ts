import type { Technique } from '../../types';

export default {
  id: 'frame-rate',
  category: 'time',
  name: 'Frame Rate',
  nameVi: 'Tốc độ khung hình',
  abbr: 'fps',
  aliases: ['Frames per second', 'Cadence', 'Khung hình/giây', 'HFR'],
  tagline: 'Hai mươi bốn bức ảnh mỗi giây: con số thoả hiệp của thập niên 1920 đã thành nhịp thở quen thuộc của điện ảnh.',
  definition:
    'Frame rate (tốc độ khung hình) là số khung hình được ghi hoặc phát trong một giây, đơn vị fps. Điện ảnh dùng chuẩn 24 fps từ thời phim nói; truyền hình hệ PAL (châu Âu, Việt Nam) dùng 25 hoặc 50 fps, hệ NTSC (Mỹ, Nhật) dùng 29,97 hoặc 59,94 fps. Mỗi giá trị cho một cảm giác chuyển động riêng: 24 fps có độ nhoè và độ giật nhẹ mà khán giả gắn với "chất điện ảnh", còn 48 hay 60 fps cho hình mượt, sắc như truyền hình trực tiếp hay trò chơi điện tử.\n\nCần tách hai khái niệm: fps quay (capture) và fps phát (playback). Khi hai giá trị bằng nhau, chuyển động diễn ra như thật; quay cao hơn fps phát tạo [[slow-motion]], quay thấp hơn tạo [[fast-motion]]. Frame rate luôn đi cùng [[shutter-angle|góc màn trập]], thông số quyết định mỗi khung nhoè bao nhiêu.',
  purpose: [
    'Xác định "chất" của hình ảnh: 24 fps gợi điện ảnh, 30 và 60 fps gợi truyền hình, tin tức, thể thao; khán giả cảm nhận sự khác biệt dù không gọi được tên.',
    'Điều khiển thời gian: chênh lệch giữa fps quay và fps phát là nền tảng của mọi hiệu ứng nhanh, chậm, tua thời gian.',
    'Tăng độ rõ khi chuyển động nhanh: fps cao giảm nhoè và giật khi máy lia, hữu ích cho 3D, thể thao và cảnh hành động.',
    'Gợi thời đại và chất liệu: chuyển động giật của phim câm hay nhịp vẽ "on twos" của hoạt hình là tín hiệu thẩm mỹ có thể dùng có chủ đích.',
  ],
  whenToUse: [
    '24 fps (23,976 cho video) cho phim truyện, phim ngắn, quảng cáo muốn chất điện ảnh.',
    '25 fps cho dự án phát sóng ở các nước hệ PAL như Việt Nam, hoặc khi quay dưới điện lưới 50 Hz mà muốn tránh nhấp nháy đơn giản nhất.',
    '48–60 fps hoặc cao hơn cho thể thao, trò chơi, 3D, thực tế ảo, hoặc khi cần làm chậm nhẹ ở hậu kỳ.',
    'Đổi fps giữa các cảnh khi muốn mỗi phần phim có cảm giác chuyển động khác, như Avatar: The Way of Water.',
    'Không nên chọn fps cao cho phim truyện chỉ vì máy hỗ trợ: khán giả quen 24 fps thường thấy hình "giống phim truyền hình".',
  ],
  howTo: [
    'Chốt fps dự án ngay từ tiền kỳ theo nơi phát hành: rạp chiếu (DCP) 24 fps, truyền hình PAL 25 fps, nền tảng trực tuyến chấp nhận nhiều chuẩn. Mọi máy chính, máy phụ và đồ hoạ phải theo cùng fps này.',
    'Kiểm tra điện lưới: Việt Nam dùng 50 Hz. Quay 25 fps với màn trập 1/50 giây là an toàn; quay 24 fps thì đặt màn trập 172,8° (1/50 giây) để đèn không nhấp nháy.',
    'Tách fps quay khỏi fps dự án cho từng cú máy cần đổi tốc độ, và ghi rõ trên báo cáo máy (camera report) cú nào quay 48, 120 hay 12 fps để phòng dựng không đặt sai.',
    'Giữ góc màn trập 180° làm mặc định theo fps quay, và chỉ thay đổi khi có chủ đích.',
    'Ở 24 fps, kiểm soát tốc độ lia để tránh giật hình (strobing): vật thể nên mất vài giây trở lên để đi ngang khung; tham khảo bảng tốc độ lia trong American Cinematographer Manual.',
    'Không trộn fps khi chưa chuyển đổi: đưa footage 30 fps vào timeline 24 fps sẽ bỏ khung không đều và gây giật. Chuyển 24 sang 25 fps bằng cách tăng tốc khoảng 4% thì phải chỉnh lại cao độ âm thanh.',
    'Với hoạt hình, chọn nhịp vẽ: "on ones" (24 hình mỗi giây) cho chuyển động mượt, "on twos" (12 hình) cho nhịp quen thuộc của hoạt hình vẽ tay, "on threes" cho phong cách tiết kiệm hoặc giật có chủ đích.',
  ],
  pitfalls: [
    'Quay nhầm 30 fps cho dự án 24 fps, hoặc ngược lại, vì để mặc định của máy. Kiểm tra cài đặt mỗi đầu ngày quay.',
    'Nhấp nháy đèn do không khớp điện lưới, chỉ phát hiện khi xem trên màn hình lớn. Quay thử dưới mọi loại đèn có trong cảnh.',
    'Lia nhanh ở 24 fps gây giật hình khó chịu. Lia chậm hơn, bám theo chủ thể, hoặc giữ đủ độ nhoè bằng màn trập.',
    'Chọn fps cao chỉ vì "nét hơn": như The Hobbit cho thấy, nhiều khán giả thấy 48 fps làm bối cảnh và hoá trang lộ vẻ dàn dựng.',
    'Duyệt hình trên TV bật chế độ làm mượt chuyển động (motion smoothing): TV nội suy khung, biến phim 24 fps thành vẻ ngoài fps cao và đánh lừa đánh giá của bạn.',
  ],
  specs: [
    { label: 'Điện ảnh', value: '24 fps (video: 23,976)' },
    { label: 'Truyền hình PAL', value: '25/50 fps (Việt Nam, châu Âu)' },
    { label: 'Truyền hình NTSC', value: '29,97/59,94 fps (Mỹ, Nhật)' },
    { label: 'HFR', value: '48, 60, 120 fps' },
    { label: 'Phim 35mm ở 24 fps', value: '90 feet mỗi phút (16 khung mỗi foot)' },
    { label: 'Màn trập ở điện 50 Hz', value: '172,8° ở 24 fps; 180° ở 25 fps' },
  ],
  variants: [
    {
      name: 'Tốc độ phim câm',
      text: 'Khoảng 16–20 fps và không thống nhất, nhìn chung tăng dần qua thập niên 1920; máy quay tay nên tốc độ có thể dao động ngay trong một cảnh.',
    },
    {
      name: '24 fps',
      text: 'Chuẩn điện ảnh từ thời phim nói, đủ cho chuyển động liền mạch và âm thanh quang học chất lượng mà vẫn tiết kiệm phim.',
    },
    {
      name: '25 và 30 fps',
      text: 'Chuẩn truyền hình gắn với điện lưới 50 Hz và 60 Hz; khi có truyền hình màu, NTSC chuyển sang 29,97 fps vì lý do tương thích kỹ thuật.',
    },
    {
      name: 'HFR (high frame rate)',
      text: '48, 60, 120 fps cho hình mượt và rõ, giảm nhoè trong 3D. Các thử nghiệm như The Hobbit, Billy Lynn hay Gemini Man đều gây tranh cãi.',
    },
    {
      name: 'Frame rate thay đổi',
      text: 'Đổi fps giữa các cảnh trong cùng một phim, ví dụ 48 fps cho cảnh dưới nước và hành động, 24 fps cho cảnh thoại.',
    },
    {
      name: 'Hoạt hình on ones, twos, threes',
      text: 'Số hình vẽ thực sự mỗi giây trong phim 24 fps; nhịp vẽ trở thành công cụ biểu đạt, như trong Spider-Man: Into the Spider-Verse.',
    },
  ],
  examples: [
    {
      film: 'Workers Leaving the Lumière Factory',
      year: 1895,
      director: 'Louis Lumière',
      scene:
        'Cổng nhà máy Lumière ở Lyon mở ra, công nhân, phần lớn là phụ nữ, ùa ra đường trong chưa đầy một phút. Máy Cinématographe quay tay ở khoảng 16 fps.',
      why: 'Chiếu ở tốc độ gốc, chuyển động tự nhiên; chiếu ở 24 fps, mọi người trông vội vã, giật cục. Đây là lý do nhiều khán giả hiện đại tưởng phim câm vốn chạy nhanh.',
    },
    {
      film: 'Oklahoma!',
      year: 1955,
      director: 'Fred Zinnemann',
      craft: 'Quay phim: Robert Surtees',
      scene: `Từ cảnh mở đầu, khi Curly cưỡi ngựa qua cánh đồng ngô và hát "Oh, What a Beautiful Mornin'", mỗi cảnh được quay hai lần: bản Todd-AO 70mm ở 30 fps cho rạp chiếu đặc biệt và bản CinemaScope 35mm ở 24 fps cho rạp thường.`,
      why: 'Todd-AO chọn 30 fps để hình mượt và ít nhấp nháy trên màn ảnh cong khổng lồ, một trong những thử nghiệm tốc độ cao sớm nhất của Hollywood. Chi phí và sự phức tạp khiến chuẩn này sớm quay về 24 fps.',
    },
    {
      film: 'The Hobbit: An Unexpected Journey',
      year: 2012,
      director: 'Peter Jackson',
      craft: 'Quay phim: Andrew Lesnie',
      scene:
        'Bilbo cùng đoàn người lùn rời Shire, băng qua núi non và hang động của bọn yêu tinh; ở các rạp HFR, toàn bộ phim được chiếu 3D ở 48 fps.',
      why: 'Hình mượt và rõ hơn hẳn, nhất là khi máy lia trong 3D, nhưng nhiều khán giả và nhà phê bình chê trông như phim truyền hình hay cảnh hậu trường, vì độ rõ làm lộ bối cảnh và hoá trang.',
    },
    {
      film: `Billy Lynn's Long Halftime Walk`,
      year: 2016,
      director: 'Ang Lee',
      craft: 'Quay phim: John Toll',
      scene:
        'Người lính trẻ Billy Lynn cùng đồng đội được đưa lên sân khấu giờ nghỉ giữa trận bóng bầu dục, xen với hồi ức chiến trường Iraq. Phim quay ở 120 fps, 4K, 3D.',
      why: 'Ang Lee muốn độ rõ cực cao đặt khán giả vào tâm trí Billy, nơi pháo hoa sân vận động gợi tiếng súng. Rất ít rạp chiếu được đúng định dạng, và kết quả gây tranh cãi lớn về vẻ "quá thật".',
    },
    {
      film: 'Spider-Man: Into the Spider-Verse',
      year: 2018,
      director: 'Bob Persichetti, Peter Ramsey, Rodney Rothman',
      scene:
        'Phần lớn phim được hoạt hình "on twos": mỗi hình vẽ giữ hai khung trên nền 24 fps, khiến chuyển động của Miles Morales và thế giới quanh cậu có nhịp giật nhẹ như trang truyện tranh chuyển động.',
      why: 'Thay vì đuổi theo độ mượt, các nhà làm phim chọn nhịp hình thấp để hình ảnh dựng bằng máy tính mang cảm giác vẽ tay. Frame rate trở thành lựa chọn thẩm mỹ chứ không chỉ là thông số kỹ thuật.',
    },
    {
      film: 'Avatar: The Way of Water',
      year: 2022,
      director: 'James Cameron',
      craft: 'Quay phim: Russell Carpenter',
      scene:
        'Các cảnh dưới nước, bay lượn và hành động được chiếu ở 48 fps, còn nhiều cảnh thoại chuyển về 24 fps, ngay trong cùng một bộ phim 3D.',
      why: 'Cameron dùng HFR có chọn lọc: độ mượt ở nơi cần độ rõ và sự đắm chìm, chất điện ảnh quen thuộc ở nơi cần cảm xúc. Cách làm lai này tránh được phần nào lời chê "giống truyền hình" mà The Hobbit vấp phải.',
    },
  ],
  history: `Thời phim câm không có tốc độ chuẩn. Cinématographe của anh em Lumière quay khoảng 16 fps, và trong ba thập niên sau, tốc độ quay tay dao động từ khoảng 16 tới hơn 20 fps tuỳ người quay, tuỳ hãng. Người chiếu phim cũng tự điều chỉnh tốc độ máy chiếu, thường chạy nhanh hơn để rút ngắn suất chiếu. Để tránh nhấp nháy, máy chiếu dùng màn trập hai hoặc ba cánh, chiếu mỗi khung hai hay ba lần.\n\nPhim nói cuối thập niên 1920 buộc tốc độ phải cố định, vì âm thanh ghi trên phim chỉ đúng cao độ khi phim chạy đều. 24 fps, tức 90 feet phim 35mm mỗi phút, trở thành chuẩn: đủ nhanh cho chất lượng âm thanh quang học, đủ chậm để tiết kiệm phim. Truyền hình chọn tốc độ theo điện lưới, 25 fps ở các nước 50 Hz và 30 fps ở các nước 60 Hz; khi có màu, NTSC đổi thành 29,97 fps.\n\nNhững thử nghiệm tốc độ cao xuất hiện định kỳ: Todd-AO quay 30 fps cho Oklahoma! (1955), Douglas Trumbull phát triển hệ thống Showscan 60 fps trên phim 70mm. Kỷ nguyên số khiến HFR dễ thực hiện hơn: The Hobbit (2012) chiếu 48 fps, Ang Lee đẩy lên 120 fps với Billy Lynn's Long Halftime Walk (2016) và Gemini Man (2019), James Cameron trộn 24 và 48 fps trong Avatar: The Way of Water (2022). Dù vậy, 24 fps vẫn là chuẩn của điện ảnh, phần lớn vì khán giả đã gắn nhịp chuyển động ấy với cảm giác "đang xem phim".`,
  milestones: [
    { year: '1895', text: 'Cinématographe của anh em Lumière quay và chiếu ở khoảng 16 fps.' },
    { year: 'Cuối thập niên 1920', text: 'Phim nói chuẩn hoá 24 fps, tức 90 feet phim 35mm mỗi phút.' },
    { year: '1953', text: 'Truyền hình màu NTSC ở Mỹ chuyển sang 29,97 fps để tương thích với máy thu đen trắng.' },
    { year: '1955', text: 'Oklahoma! quay bản Todd-AO ở 30 fps song song với bản 24 fps.' },
    { year: '2012', text: 'The Hobbit: An Unexpected Journey phát hành bản 3D 48 fps, gây tranh cãi về vẻ "giống truyền hình".' },
    { year: '2016', text: `Billy Lynn's Long Halftime Walk của Ang Lee quay ở 120 fps, 4K, 3D.` },
    { year: '2022', text: 'Avatar: The Way of Water đổi giữa 48 và 24 fps tuỳ cảnh trong cùng một phim.' },
  ],
  artistry:
    'Frame rate là lựa chọn ít được bàn tới nhất nhưng ảnh hưởng tới mọi khung hình. 24 fps không phải con số hoàn hảo về kỹ thuật mà là một thoả hiệp kinh tế của thập niên 1920. Sau gần một thế kỷ, chính độ nhoè và độ giật nhẹ của nó trở thành dấu hiệu nhận diện của điện ảnh, một lớp màn mỏng ngăn giữa khán giả và thế giới trên màn ảnh, khiến hình ảnh mang chất hư cấu hơn là tư liệu.\n\nCác thử nghiệm HFR cho thấy hình rõ hơn không đồng nghĩa với cảm xúc mạnh hơn: nhiều khán giả thấy 48 hay 120 fps lột bỏ lớp màn ấy, khiến diễn xuất và bối cảnh trông như hậu trường. Ở chiều ngược lại, Into the Spider-Verse chứng minh nhịp hình thấp có thể là một lựa chọn biểu đạt mạnh. Những người làm phim tinh tế nhất coi frame rate là một phần của phong cách, như [[christopher-nolan|Nolan]] khi giữ phim nhựa 24 fps hay Cameron khi trộn tốc độ theo từng cảnh, chứ không phải thông số mặc định của máy.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['realism', 'nostalgia', 'energy', 'dreamlike'],
  related: [
    { id: 'shutter-angle', note: 'Cặp thông số không tách rời: fps quyết định số khung, màn trập quyết định mỗi khung nhoè bao nhiêu.' },
    { id: 'slow-motion', note: 'Quay fps cao hơn fps phát để kéo giãn thời gian.' },
    { id: 'fast-motion', note: 'Quay fps thấp hơn fps phát để nén thời gian.' },
    { id: 'time-lapse', note: 'Trường hợp fps quay cực thấp, từng khung cách nhau hàng giây tới hàng giờ.' },
    { id: 'step-printing', note: 'Thay đổi tốc độ bằng lặp hoặc bỏ khung sau khi quay.' },
    { id: 'speed-ramping', note: 'Thay đổi tốc độ liên tục ngay trong một cú máy.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'American Cinematographer Manual', kind: 'book', note: 'Có bảng tốc độ lia máy và thông số fps, màn trập.' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Bàn về tốc độ quay và chiếu thời phim câm.' },
    { title: 'Frame rate', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Frame_rate' },
  ],
} satisfies Technique;
