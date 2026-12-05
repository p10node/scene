import type { Technique } from '../../types';

export default {
  id: 'bullet-time',
  category: 'movement',
  name: 'Bullet Time',
  nameVi: 'Bullet time (thời gian ngưng đọng)',
  aliases: ['Time-slice', 'Frozen moment', 'Hiệu ứng Matrix'],
  tagline: 'Thời gian gần như đứng lại, viên đạn lơ lửng giữa không trung, còn máy quay vẫn bay vòng quanh khoảnh khắc ấy.',
  definition:
    'Bullet time là hiệu ứng tách chuyển động của máy quay khỏi dòng thời gian của cảnh: hành động chậm lại tới mức gần như đóng băng, trong khi điểm nhìn vẫn di chuyển quanh chủ thể với tốc độ bình thường. Cách làm kinh điển là xếp một dãy dài máy ảnh tĩnh theo một đường cong quanh diễn viên, kích hoạt đồng loạt hoặc lần lượt cách nhau vài phần nghìn giây, rồi ghép các ảnh thành chuỗi khung hình, nội suy thêm khung ở giữa và thay nền bằng kỹ xảo.\n\nKhác với [[slow-motion]], vốn quay bằng một máy tốc độ cao nên điểm nhìn không thể di chuyển nhanh hơn hành động, bullet time cho phép máy bay vòng 180° hay 360° trong một phần giây của thời gian truyện. Nó cũng khác [[arc-shot]] thông thường ở chỗ cú vòng không cần một máy vật lý di chuyển: chuyển động là ảo, sinh ra từ việc chuyển lần lượt qua từng máy trong dãy.',
  purpose: [
    'Phô bày năng lực siêu nhiên: nhân vật né đạn, bay người, nhìn thấy điều người thường không thấy; thời gian như bẻ cong quanh họ.',
    'Kéo dài một khoảnh khắc quyết định: cú đá, vụ nổ, giọt nước được giữ lại để khán giả chiêm ngưỡng từ mọi phía.',
    'Mô tả nhận thức bị gia tốc: thế giới chậm lại vì tâm trí nhân vật nhanh lên, như trong cơn adrenaline hay khi họ vừa có khả năng đặc biệt.',
    'Tạo cảnh trình diễn: bullet time là khoảnh khắc sinh ra để khán giả kinh ngạc và nhớ lâu, thường là hình ảnh chủ đạo của trailer.',
  ],
  whenToUse: [
    'Khoảnh khắc đỉnh điểm của cảnh hành động, khi nhân vật vượt qua giới hạn vật lý.',
    'Phim giả tưởng, khoa học viễn tưởng, siêu anh hùng có luật thế giới cho phép bẻ cong thời gian.',
    'Quảng cáo và video ca nhạc cần một hình ảnh đặc trưng, dễ nhớ.',
    'Nhại lại hoặc trích dẫn The Matrix trong phim hài.',
    'Không nên dùng trong phim hiện thực; hiệu ứng gắn chặt với The Matrix nên dễ bị đọc là nhại hoặc lỗi thời.',
  ],
  howTo: [
    'Previz trước: dựng đường đi của máy trong phần mềm 3D, xác định góc vòng (90–360°), thời lượng trên màn hình và tốc độ thời gian trong truyện.',
    'Lắp dãy máy: từ vài chục đến hơn một trăm máy ảnh tĩnh hoặc máy quay nhỏ trên giá cong theo đường previz, căn chỉnh bằng laser để mọi ống kính cùng nhắm vào một điểm.',
    'Dựng nền và ánh sáng: diễn viên trên phông xanh lá hoặc xanh lam, treo cáp nếu cần bay; ánh sáng phải đẹp từ mọi hướng vì máy nhìn từ nhiều phía cùng lúc.',
    'Kích hoạt bằng máy tính: bấm đồng loạt cho khoảnh khắc đóng băng hoàn toàn, hoặc lệch nhau vài mili giây để hành động vẫn nhích chậm. Có thể đặt máy quay phim ở hai đầu dãy để nối vào chuyển động thường.',
    'Hậu kỳ: căn khớp và ổn định ảnh, nội suy khung hình giữa các máy để chuyển động mượt, thay nền bằng phông dựng từ ảnh hoặc CGI, thêm viên đạn, sóng không khí, mảnh vỡ.',
    'Phương án ít tiền: dãy 12–24 máy ảnh hoặc điện thoại kích hoạt đồng thời cho một cú vòng ngắn; hoặc dựng toàn bộ bằng CGI từ dữ liệu quét 3D diễn viên.',
  ],
  pitfalls: [
    'Nhại The Matrix ngoài ý muốn: tư thế ngả người né đạn đã thành biểu tượng, gần như mọi bản sao đều bị đọc là trích dẫn hoặc trò đùa.',
    'Chuyển động giật do khoảng cách giữa các máy quá lớn hoặc nội suy kém; tăng mật độ máy ở đoạn vòng chậm nhất.',
    'Lệch ánh sáng, màu giữa các máy làm hình nhấp nháy; dùng cùng loại máy, cùng ống kính và cân màu kỹ trước khi quay.',
    'Dùng không có lý do trong luật của thế giới phim: khoảnh khắc đóng băng làm gãy nhịp và khán giả mất cảm giác nguy hiểm.',
  ],
  specs: [
    { label: 'Số máy trong dãy', value: 'Vài chục tới hơn một trăm máy ảnh tĩnh' },
    { label: 'Góc vòng', value: '90–360° quanh chủ thể' },
    { label: 'Thời lượng trên màn hình', value: 'Khoảng 2–8 giây' },
    { label: 'Bối cảnh', value: 'Phông xanh, ánh sáng đều từ mọi phía' },
    { label: 'Hậu kỳ', value: 'Nội suy khung, thay nền, CGI đạn và mảnh vỡ' },
  ],
  variants: [
    {
      name: 'Đóng băng hoàn toàn',
      text: 'Mọi máy bấm cùng một khoảnh khắc; điểm nhìn vòng quanh một cảnh bất động như tượng điêu khắc.',
    },
    {
      name: 'Bullet time chuyển động chậm',
      text: 'Các máy kích hoạt lệch nhau rất ít, hành động vẫn nhích chậm trong lúc máy vòng quanh. Đây là kiểu của cảnh né đạn trong The Matrix.',
    },
    {
      name: 'Điện ảnh ảo',
      text: 'Dựng hoàn toàn bằng CGI từ dữ liệu quét diễn viên, cho phép máy bay tự do không bị giới hạn bởi dãy máy, như trận "Burly Brawl" trong The Matrix Reloaded (2003).',
    },
    {
      name: 'Volumetric capture',
      text: 'Dàn máy quét quanh người ghi lại dữ liệu ba chiều, sau đó chọn điểm nhìn tuỳ ý ở hậu kỳ; dùng trong kỹ xảo, phát sóng thể thao và thực tế ảo.',
    },
  ],
  examples: [
    {
      film: 'The Matrix',
      year: 1999,
      director: 'Lana Wachowski, Lilly Wachowski',
      craft: 'Quay phim: Bill Pope; kỹ xảo: John Gaeta',
      scene:
        'Trên sân thượng, Neo ngả người ra sau né loạt đạn của một đặc vụ. Thời gian gần như ngừng lại, những viên đạn để lại vệt sóng trong không khí, còn máy bay vòng quanh Neo.',
      why: 'Hiệu ứng biến khoảnh khắc Neo bắt đầu vượt qua luật của Ma trận thành hình ảnh: thời gian không còn trói buộc anh. Cảnh phim góp phần đưa The Matrix tới giải Oscar hiệu ứng hình ảnh và định hình thẩm mỹ phim hành động cuối thập niên 1990.',
    },
    {
      film: 'Shrek',
      year: 2001,
      director: 'Andrew Adamson, Vicky Jenson',
      scene:
        'Công chúa Fiona bị nhóm Merry Men vây quanh. Cô bật người lên không, khung hình đóng băng giữa chừng trong khi máy vòng quanh, Fiona thản nhiên chỉnh lại tóc rồi mới tung cú đá hạ cả nhóm.',
      why: 'Chỉ hai năm sau The Matrix, bullet time đã đủ nổi tiếng để thành đối tượng nhại trong một phim hoạt hình gia đình. Cảnh phim cho thấy một kỹ thuật biến từ đột phá thành trích dẫn nhanh tới mức nào.',
    },
    {
      film: 'The Matrix Reloaded',
      year: 2003,
      director: 'Lana Wachowski, Lilly Wachowski',
      craft: 'Kỹ xảo: John Gaeta',
      scene:
        'Trận "Burly Brawl": Neo chiến đấu với hàng trăm bản sao của đặc vụ Smith trong một sân trong. Nhiều đoạn được dựng hoàn toàn bằng diễn viên số, máy bay tự do quanh trận đấu.',
      why: 'Nhóm kỹ xảo chuyển từ dãy máy ảnh vật lý sang điện ảnh ảo, máy quay không còn bị giới hạn bởi đường đặt máy. Cảnh phim cũng bị chê trông giả như trò chơi điện tử, cho thấy giới hạn của công nghệ thời đó.',
    },
    {
      film: 'Deadpool',
      year: 2016,
      director: 'Tim Miller',
      craft: 'Quay phim: Ken Seng',
      scene:
        'Phần chữ chạy mở đầu: máy trôi chậm xuyên qua một vụ va chạm xe trên đường cao tốc đang đóng băng giữa chừng, lướt qua những nhân vật lơ lửng và đồ vật bay trong khoang xe.',
      why: 'Biến thể khoảnh khắc đóng băng được dùng để gây cười: những dòng giới thiệu ê-kíp đầy mỉa mai nằm trên đồ vật trong cảnh, nhại chính công thức phim siêu anh hùng.',
    },
  ],
  history:
    'Ý tưởng nhìn một khoảnh khắc từ nhiều góc có từ cuối thế kỷ 19: năm 1878, Eadweard Muybridge xếp một hàng máy ảnh dọc đường đua để chụp ngựa phi, rồi về sau dùng nhiều máy chụp cùng một khoảnh khắc từ các vị trí khác nhau. Từ đầu thập niên 1980, nghệ sĩ người Anh Tim Macmillan thử nghiệm dãy máy pinhole xếp vòng tròn, và phát triển hệ thống "time-slice" vào thập niên 1990. Video ca nhạc và quảng cáo giữa thập niên 1990, như clip "Like a Rolling Stone" của The Rolling Stones do Michel Gondry đạo diễn, đưa các biến thể của hiệu ứng tới khán giả đại chúng.\n\nThe Matrix (1999) của anh chị em Wachowski kết hợp dãy máy ảnh tĩnh, nội suy khung hình bằng máy tính và nền CGI thành một hệ thống hoàn chỉnh, và phổ biến cái tên "bullet time". Nhóm kỹ xảo do John Gaeta dẫn dắt dùng mô phỏng máy tính để thiết kế đường đặt máy, căn chỉnh bằng laser, rồi kích hoạt máy lần lượt. Phim đoạt Oscar hiệu ứng hình ảnh, và hiệu ứng lập tức bị sao chép, nhại lại trong phim, quảng cáo và trò chơi điện tử như Max Payne (2001).\n\nThe Matrix Reloaded (2003) đẩy kỹ thuật sang điện ảnh ảo, dựng cảnh từ diễn viên số. Sau làn sóng bắt chước đầu thập niên 2000, bullet time nhanh chóng bị coi là sáo và chủ yếu xuất hiện dưới dạng nhại. Di sản lâu dài của nó nằm ở công nghệ: các dàn máy quét ba chiều dùng trong phát sóng thể thao, kỹ xảo và thực tế ảo đều kế thừa nguyên lý tách điểm nhìn khỏi thời gian.',
  milestones: [
    { year: '1878', text: 'Eadweard Muybridge dùng dãy máy ảnh dọc đường đua để phân tích chuyển động của ngựa phi.' },
    { year: '1980s', text: 'Tim Macmillan thử nghiệm dãy máy pinhole xếp vòng tròn, tiền thân của time-slice.' },
    { year: '1990s', text: 'Video ca nhạc và quảng cáo, trong đó có clip "Like a Rolling Stone" của Michel Gondry, phổ biến các biến thể time-slice.' },
    { year: '1999', text: 'The Matrix hoàn thiện và phổ biến bullet time, đoạt Oscar hiệu ứng hình ảnh.' },
    { year: '2001', text: 'Shrek nhại cảnh Matrix; trò chơi Max Payne biến bullet time thành cơ chế chơi.' },
    { year: '2003', text: 'The Matrix Reloaded chuyển sang điện ảnh ảo với diễn viên số.' },
  ],
  artistry:
    'Bullet time là ví dụ điển hình về một kỹ thuật vừa ra đời đã chạm đỉnh. Trong The Matrix, nó không chỉ là kỹ xảo mà là một ý tưởng triết học được hình ảnh hoá: nếu thế giới là một chương trình, thì thời gian và điểm nhìn cũng chỉ là dữ liệu có thể tách rời. Cảnh né đạn hiệu quả vì nó trùng với khoảnh khắc nhân vật bắt đầu nhìn thấu luật lệ của thế giới mình.\n\nNhưng chính vì gắn chặt với một bộ phim, bullet time gần như không thể dùng lại mà không bị đọc là trích dẫn. Chỉ trong vài năm, nó xuất hiện trong phim hài, hoạt hình, quảng cáo nước ngọt, và từ đột phá thành sáo ngữ của thời đại. Giá trị bền vững của nó nằm ở gợi ý rằng máy quay có thể tồn tại ngoài thời gian của câu chuyện, một ý tưởng còn sống trong những cảnh siêu tốc như của Quicksilver trong X-Men: Days of Future Past (2014) hay những khoảnh khắc đóng băng dùng để gây cười.',
  ratings: { difficulty: 5, impact: 5, ubiquity: 1, cost: 5 },
  moods: ['awe', 'power', 'dreamlike', 'energy'],
  related: [
    { id: 'slow-motion', note: 'Làm chậm thời gian bằng một máy tốc độ cao; bullet time thêm chuyển động máy độc lập quanh khoảnh khắc chậm.' },
    { id: 'arc-shot', note: 'Cú vòng quanh chủ thể; bullet time là phiên bản ảo, vòng trong một phần giây của thời gian truyện.' },
    { id: 'freeze-frame', note: 'Đóng băng cả khung hình; bullet time đóng băng hành động nhưng điểm nhìn vẫn di chuyển.' },
    { id: 'speed-ramping', note: 'Hay đi kèm: tốc độ thường chuyển vào bullet time rồi tăng tốc trở lại.' },
    { id: 'motion-control', note: 'Cùng là kỹ thuật máy quay điều khiển bằng máy tính phục vụ kỹ xảo tổng hợp.' },
  ],
  references: [
    { title: 'The Matrix Revisited', year: 2001, kind: 'film', note: 'Phim tài liệu hậu trường, gồm cách thực hiện các cảnh bullet time.' },
    { title: 'Bullet time', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Bullet_time' },
    { title: 'The Matrix', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/The_Matrix' },
  ],
} satisfies Technique;
