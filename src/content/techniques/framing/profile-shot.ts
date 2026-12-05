import type { Technique } from '../../types';

export default {
  id: 'profile-shot',
  category: 'framing',
  name: 'Profile Shot',
  nameVi: 'Cảnh nghiêng',
  aliases: ['Profile', 'Side profile', 'Góc nghiêng 90 độ'],
  tagline: 'Gương mặt quay vuông góc với ống kính, mũi chỉ về mép khung: ta thấy nhân vật nhưng không gặp được ánh mắt họ.',
  definition:
    'Profile shot (cảnh nghiêng) là khung hình quay nhân vật từ đúng một bên, trục nhìn của họ vuông góc với trục ống kính. Gương mặt hiện ra như đường viền trên đồng xu: trán, sống mũi, môi, cằm in lên nền, chỉ thấy một mắt, và mắt đó nhìn ra khỏi khung chứ không về phía máy. Cảnh nghiêng có thể ở mọi cỡ, từ cận cảnh một gương mặt tới toàn cảnh người đi ngang khung.\n\nPhần lớn khung hình trong phim truyện đặt nhân vật ở góc ba phần tư: lệch khỏi ống kính vừa đủ để khán giả đọc được cả hai mắt. Cảnh nghiêng đẩy góc đó tới cực hạn, nên nó luôn có cảm giác xa cách hơn, trang trọng hơn hoặc lạnh hơn. Nó khác [[over-the-shoulder]], nơi máy đứng sau một người để nhìn vào mặt người kia, và là đối cực của [[direct-address]], nơi nhân vật nhìn thẳng vào ống kính. Hai gương mặt nghiêng đối nhau trong cùng khung tạo thành kiểu [[two-shot]] cân bằng thường gọi là "50-50".',
  purpose: [
    'Giữ khoảng cách: không có ánh mắt hướng về khán giả, nhân vật trở thành đối tượng để quan sát hơn là người để đồng cảm trực tiếp.',
    'Tạo vẻ trang trọng, biểu tượng: đường viền gương mặt gợi chân dung trên tiền xu, huân chương, tranh Phục Hưng, biến nhân vật thành hình tượng.',
    'Giấu một nửa: chỉ thấy một bên mặt, khán giả không đọc trọn được nhân vật nghĩ gì, hợp với nhân vật bí ẩn hoặc đang che giấu.',
    'Dựng thế đối đầu cân bằng: hai gương mặt nghiêng ở hai mép khung cho thấy hai lực ngang nhau, không ai được máy ưu ái.',
    'Nhấn hướng chuyển động và hướng nhìn: mũi và ánh mắt chỉ rõ nhân vật đang hướng về đâu, nhất là khi họ đi, chạy, lái xe ngang khung.',
  ],
  whenToUse: [
    'Cảnh đối đầu hoặc thương lượng giữa hai người ngang sức, cần giữ cả hai trong một khung.',
    'Giới thiệu một nhân vật như hình tượng: vị vua, người tình lý tưởng, kẻ bí ẩn.',
    'Nhân vật chìm trong suy nghĩ, nhìn ra cửa sổ hay đường chân trời, không giao tiếp với ai.',
    'Cảnh lái xe, đi bộ, chạy song song với máy trên dolly hoặc xe quay.',
    'Không nên dùng cho khoảnh khắc khán giả cần đọc trọn cảm xúc; khi đó góc ba phần tư hay chính diện hiệu quả hơn.',
  ],
  howTo: [
    'Đặt máy vuông góc với hướng nhìn của diễn viên. Cho diễn viên nhìn vào một mốc cụ thể ngoài khung, như dấu băng dính hay đầu bạn diễn, để đầu không trôi dần về phía máy.',
    'Dùng ống 50–100mm (Super 35) cho cận nghiêng để đường mũi và cằm không bị méo; ống rộng đặt gần sẽ phóng to mũi và làm gương mặt kém đẹp.',
    'Chừa khoảng trống phía trước mặt (nose room) rộng hơn phía sau gáy, nhân vật chiếm khoảng một phần ba khung ở phía đối diện hướng nhìn; cố tình đảo ngược nếu muốn cảm giác bị dồn.',
    'Chọn nền tách bạch với đường viền gương mặt: nền tối sau gương mặt sáng hoặc ngược lại. Một đèn ven đặt sau lưng diễn viên, lệch về phía máy, làm đường nét nổi lên.',
    'Muốn đẩy hẳn về hình bóng, đo sáng cho nền và để gương mặt chìm tối thành silhouette.',
    'Với hai người nghiêng đối mặt, đặt họ ở hai mép khung, máy ngang tầm mắt, ống 35–50mm để giữ khoảng cách thật giữa họ.',
    'Phương án ít tiền: cửa sổ bên cạnh diễn viên làm nguồn sáng chính, một tấm vải đen phía đối diện để tăng tương phản cho đường viền.',
  ],
  pitfalls: [
    'Diễn viên quay dần về phía máy theo phản xạ, khung trượt sang góc ba phần tư nửa vời. Đánh dấu mốc nhìn thật rõ.',
    'Thiếu khoảng trống trước mặt khiến nhân vật như đâm vào mép khung khi không có ý đồ.',
    'Nền cùng tông với da làm mất đường viền, cảnh nghiêng chỉ còn là một gương mặt khó đọc.',
    'Dùng quá nhiều cảnh nghiêng trong cảnh thoại cần đồng cảm khiến khán giả bị đẩy ra ngoài, không vào được nhân vật.',
  ],
  specs: [
    { label: 'Góc so với trục nhìn', value: '90 độ; khoảng 60–80 độ là bán nghiêng' },
    { label: 'Ống kính', value: '50–100mm cho cận nghiêng; 35–50mm cho hai người' },
    { label: 'Khoảng trống trước mặt', value: 'Khoảng 2/3 bề ngang khung ở phía nhân vật nhìn' },
    { label: 'Ánh sáng', value: 'Đèn ven hoặc nền tương phản để tách đường viền' },
  ],
  variants: [
    {
      name: 'Cận nghiêng',
      text: 'Một gương mặt nghiêng lấp khung, đường viền là chủ thể. Hay dùng cho khoảnh khắc trang trọng, suy tư hoặc để lý tưởng hoá nhân vật.',
    },
    {
      name: 'Hai người nghiêng (50-50)',
      text: 'Hai gương mặt đối nhau ở hai mép khung, khoảng giữa để trống. Cho thế cân bằng, phổ biến trong cảnh đối đầu và cảnh tình cảm.',
    },
    {
      name: 'Hình bóng nghiêng',
      text: 'Gương mặt tối hoàn toàn trên nền sáng, chỉ còn đường viền. Đẩy nhân vật về phía biểu tượng hoặc ẩn danh.',
    },
    {
      name: 'Profil perdu',
      text: 'Thuật ngữ hội hoạ chỉ góc gương mặt quay đi quá 90 độ, chỉ còn thấy đường má và hàng mi. Gợi sự xa cách, như nhân vật đang rời khỏi ta.',
    },
    {
      name: 'Nghiêng chuyển động',
      text: 'Máy chạy song song với nhân vật đang đi, chạy hay lái xe, giữ họ nghiêng trong khung suốt chặng di chuyển.',
    },
  ],
  examples: [
    {
      film: 'Ivan the Terrible, Part I',
      year: 1944,
      director: 'Sergei Eisenstein',
      craft: 'Quay phim: Eduard Tisse, Andrei Moskvin',
      scene:
        'Cuối phần một, Ivan rời Moskva tới Aleksandrova Sloboda và chờ dân chúng đến cầu xin ông trở lại. Gương mặt nghiêng khổng lồ với chòm râu nhọn của ông chiếm trọn một bên khung, trong khi đoàn người uốn thành một dải dài trên tuyết ở hậu cảnh.',
      why: 'Bố cục đặt nhà cầm quyền và đám đông lên hai thang đo khác hẳn nhau: cái đầu nghiêng như hình trên đồng tiền, dân chúng nhỏ như kiến. Cảnh nghiêng biến Ivan thành biểu tượng quyền lực, đúng với tính chất tượng đài của phim.',
    },
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene:
        'Ở nhà hàng Ernie, Scottie lần đầu thấy Madeleine. Khi cô đi ngang và dừng lại ngay sau lưng anh, gương mặt cô hiện thành một cận nghiêng trên nền tường đỏ, ánh sáng trên đường viền như sáng dần lên.',
      why: 'Scottie không dám nhìn thẳng, và khán giả cũng chỉ được thấy Madeleine như một bức chân dung nghiêng: đẹp, xa và không với tới. Cảnh nghiêng dựng sẵn nhân vật như một hình ảnh lý tưởng chứ không phải con người thật, đúng với bản chất câu chuyện.',
    },
    {
      film: 'Vivre sa vie',
      year: 1962,
      director: 'Jean-Luc Godard',
      craft: 'Quay phim: Raoul Coutard',
      scene:
        'Phần chữ đầu phim chạy trên gương mặt Nana (Anna Karina) trong bóng tối, lần lượt nghiêng trái, chính diện rồi nghiêng phải, gợi bộ ảnh hồ sơ.',
      why: 'Trước khi câu chuyện bắt đầu, khán giả đã được đặt vào vị trí người quan sát một đối tượng. Những khung nghiêng lạnh lùng báo trước cách bộ phim nhìn số phận Nana: chăm chú nhưng giữ khoảng cách.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Geoffrey Unsworth',
      scene:
        'Dave và Frank chui vào khoang tàu con để bàn chuyện ngắt kết nối HAL, tin rằng máy tính không nghe thấy. Qua ô cửa kính, khung hình chuyển qua lại giữa đôi môi của hai gương mặt nghiêng, theo đúng cái nhìn đọc khẩu hình của HAL.',
      why: 'Cảnh nghiêng ở đây là điểm nhìn của kẻ rình mò: HAL không cần âm thanh, chỉ cần đôi môi chuyển động trên đường viền gương mặt. Khán giả phát hiện bí mật bị lộ cùng lúc với cỗ máy.',
    },
    {
      film: 'Portrait of a Lady on Fire',
      year: 2019,
      director: 'Céline Sciamma',
      craft: 'Quay phim: Claire Mathon',
      scene:
        'Marianne được thuê vẽ chân dung cưới của Héloïse mà không cho cô biết, nên phải giả làm bạn đi dạo. Trên những vách đá lộng gió ở Bretagne, máy ưu tiên gương mặt nghiêng của Héloïse, có lúc hai người đứng sát nhau đến mức Marianne không thể nhìn thẳng vào cô.',
      why: 'Mathon nói việc quay "ngôn ngữ của ánh nhìn" giữa hai người phụ nữ là một trong những chủ đề chính của công việc, và các cú máy đôi được dàn dựng chính xác tới từng milimet vị trí gương mặt. Cảnh nghiêng là thứ Marianne lén ghi nhớ để vẽ lại, nên khán giả nhìn Héloïse bằng chính ánh mắt của người hoạ sĩ.',
    },
  ],
  history:
    'Cảnh nghiêng có tổ tiên lâu đời hơn điện ảnh rất nhiều. Đồng tiền La Mã khắc chân dung hoàng đế nhìn nghiêng; hội hoạ Phục Hưng sơ kỳ ưa chân dung nghiêng, như bộ đôi chân dung Công tước và Nữ công tước xứ Urbino của Piero della Francesca. Thế kỷ 18 có nghệ thuật cắt hình bóng nhìn nghiêng. Trong mọi truyền thống đó, góc nghiêng gắn với sự trang trọng, ký ức và quyền lực.\n\nĐiện ảnh thời kỳ đầu thừa hưởng thói quen sân khấu: diễn viên đứng chéo về phía khán giả để lộ mặt, và khi lối dựng liên tục hình thành, góc ba phần tư thành chuẩn. Cảnh nghiêng được dành cho những hiệu ứng riêng. [[sergei-eisenstein|Eisenstein]] dùng nó để tạc nhân vật như tượng đài trong Ivan the Terrible; Hitchcock dùng nó để biến nhân vật nữ thành ảo ảnh trong Vertigo; các đạo diễn Làn sóng mới Pháp dùng nó để giữ khoảng cách phân tích với nhân vật.\n\nTừ thập niên 1960, khi [[planimetric-composition|bố cục mặt phẳng]] lan rộng trong điện ảnh hiện đại châu Âu và sau này ở những đạo diễn như Wes Anderson, cảnh nghiêng trở thành một phần của lối dàn cảnh trực diện, vuông góc. Trong phim truyền hình và quảng cáo đương đại, hai người nghiêng đối mặt là cách quen thuộc để giữ trọn một cảnh thoại hai người trong một khung duy nhất.',
  milestones: [
    { year: 'khoảng 1472–1475', text: 'Piero della Francesca vẽ bộ đôi chân dung nghiêng Công tước và Nữ công tước xứ Urbino, mẫu mực của chân dung nghiêng Phục Hưng.' },
    { year: '1944', text: 'Ivan the Terrible, Part I khép lại bằng gương mặt nghiêng khổng lồ của Ivan trước đoàn người trên tuyết.' },
    { year: '1946', text: 'Notorious dựng nụ hôn dài nổi tiếng bằng hai gương mặt nghiêng áp sát trong một cú máy.' },
    { year: '1958', text: 'Vertigo giới thiệu Madeleine bằng một cận nghiêng trên nền tường đỏ.' },
    { year: '1962', text: 'Vivre sa vie mở đầu bằng chân dung Anna Karina nghiêng trái, chính diện, nghiêng phải.' },
    { year: '1968', text: '2001: A Space Odyssey dùng hai gương mặt nghiêng làm điểm nhìn đọc khẩu hình của HAL.' },
  ],
  artistry:
    'Sức mạnh của cảnh nghiêng nằm ở thứ nó lấy đi. Khi ánh mắt nhân vật không còn hướng về phía ta, sợi dây đồng cảm trực tiếp bị cắt, và gương mặt trở thành một hình khối, một đường viền, một hình ảnh. Những người dùng hay nhất đều tận dụng sự chuyển hoá đó: Eisenstein biến người thành tượng đài, Hitchcock biến người phụ nữ thành ảo ảnh mà Scottie và khán giả cùng ngắm, [[jean-luc-godard|Godard]] biến nhân vật thành đối tượng của một cuộc khảo sát.\n\nGiới hạn của nó cũng chính là sự xa cách ấy. Cảnh nghiêng kéo dài trong một cảnh thoại cảm xúc dễ làm khán giả lạc ra ngoài, và cận nghiêng đẹp đẽ với đèn ven đã thành công thức của quảng cáo nước hoa và video ca nhạc. Cảnh nghiêng có giá trị nhất khi nó có lý do trong câu chuyện: nhân vật không thể, không dám hoặc không muốn đối diện, và khán giả được đặt đúng vào vị trí của kẻ chỉ được nhìn từ bên cạnh.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 3, cost: 1 },
  moods: ['isolation', 'mystery', 'elegance', 'objectivity', 'power'],
  related: [
    { id: 'over-the-shoulder', note: 'Cảnh qua vai nhìn vào mặt người đối diện; cảnh nghiêng nhìn ngang qua cả hai người, không ưu ái ai.' },
    { id: 'two-shot', note: 'Hai người nghiêng đối mặt là một dạng two-shot cân bằng, hay gọi là 50-50.' },
    { id: 'direct-address', note: 'Đối cực: cảnh nghiêng tránh hẳn ánh mắt, nhìn thẳng ống kính trao ánh mắt cho khán giả.' },
    { id: 'silhouette', note: 'Đẩy cảnh nghiêng tới cực hạn: chỉ còn đường viền tối trên nền sáng.' },
    { id: 'planimetric-composition', note: 'Bố cục vuông góc với mặt phẳng nền thường đặt nhân vật nghiêng hẳn hoặc chính diện.' },
    { id: 'headroom-lead-room', note: 'Khoảng trống trước mặt quyết định cảnh nghiêng trông thoáng hay bị dồn ép.' },
  ],
  references: [
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Shot (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shot_(filmmaking)' },
  ],
} satisfies Technique;
