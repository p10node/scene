import type { Technique } from '../../types';

export default {
  id: 'jump-cut',
  category: 'editing',
  name: 'Jump Cut',
  nameVi: 'Cắt nhảy',
  aliases: ['Jump-cut', 'Cú cắt nhảy', 'Cắt nhảy cóc'],
  tagline: 'Cùng một người, cùng một góc máy, nhưng sau một cú cắt họ đã dịch sang chỗ khác, như vừa bị bỏ mất vài giây đời mình.',
  definition:
    'Jump cut là cú cắt giữa hai cú máy quay cùng một chủ thể từ gần như cùng vị trí máy, cùng cỡ cảnh, nhưng cách nhau một quãng thời gian. Vì khung hình gần như không đổi, mắt khán giả so được hai hình và thấy ngay chỗ khác: nhân vật đột ngột đổi tư thế, điếu thuốc ngắn lại, phố xá sau lưng nhảy sang chỗ khác. Kết quả là một cú "giật" thấy rõ, như thể cuộn phim bị mất vài đoạn.\n\n[[continuity-editing|Dựng liên tục]] cổ điển coi đây là lỗi, và [[30-degree-rule|quy tắc 30 độ]] tồn tại chính để tránh nó. Jump cut cố ý làm ngược lại: để lộ mối nối, nhắc khán giả rằng thời gian vừa bị cắt xén. Nó khác [[match-cut]] ở chỗ match cut nối hai cảnh khác nhau bằng sự giống nhau, còn jump cut nối hai khoảnh khắc của cùng một cảnh và phô ra sự đứt quãng. Một họ hàng gần là [[axial-cut]], cắt tiến hoặc lùi dọc trục ống kính, thường được xem như một dạng jump cut.',
  purpose: [
    'Nén thời gian một cách lộ liễu: bỏ đi những đoạn chờ, đoạn lặp mà không cần chuyển cảnh, đồng thời cho khán giả thấy rõ thời gian đã trôi.',
    'Phá ảo giác liền mạch: chỗ nối lộ ra nhắc người xem rằng họ đang xem một bộ phim được dựng, tinh thần mà [[french-new-wave|Làn sóng mới Pháp]] theo đuổi.',
    'Ngoại hiện trạng thái tâm lý đứt gãy: căng thẳng, mất ngủ, say, hoảng loạn, khi thời gian trong đầu nhân vật vỡ thành từng mảnh.',
    'Tạo năng lượng và nhịp: chuỗi jump cut liên tiếp trên nền nhạc hay lời thoại cho cảm giác dồn dập, bồn chồn, trẻ trung.',
    'Gây sốc thị giác: vài cú nhảy liên tiếp dọc trục ống kính đập hình ảnh vào mắt khán giả theo từng nấc.',
  ],
  whenToUse: [
    'Nhân vật làm một việc lặp đi lặp lại kéo dài (chờ đợi, dọn dẹp, tập luyện) và bạn muốn khán giả cảm được độ dài mà không phải xem hết.',
    'Độc thoại hoặc nói trước máy cần bỏ những chỗ ấp úng, chấp nhận cú giật như một phong cách.',
    'Khoảnh khắc nhân vật mất kiểm soát hoặc tách khỏi thực tại: say, sốc, ngay sau một quyết định lớn.',
    'Phim có tinh thần tự do, cố ý thô ráp, nơi sự gọn gàng của dựng liên tục sẽ làm phim trông quá trơn.',
    'Không nên dùng trong cảnh cần khán giả đắm vào một mạch cảm xúc liền, như một màn diễn xúc động dài: cú giật sẽ kéo họ ra khỏi cảnh.',
  ],
  howTo: [
    'Quyết định từ kịch bản phân cảnh: jump cut cố ý cần khung giống nhau, nên đặt máy trên chân máy cố định, giữ cùng tiêu cự và độ cao, đánh dấu vị trí chân máy trên sàn bằng băng dính.',
    'Quay một take dài liên tục hoặc nhiều take ngắn với cùng khung. Cho diễn viên đổi tư thế, vị trí, đạo cụ giữa các đoạn đủ rõ để cú nhảy đọc được là chủ ý chứ không phải lỗi.',
    'Ở bàn dựng, xếp các đoạn theo thứ tự thời gian rồi cắt bỏ phần giữa. Mỗi mảnh thường dài 0,5–3 giây; mảnh càng ngắn, cảm giác thời gian càng vỡ.',
    'Chọn điểm cắt ở chỗ thay đổi rõ nhất (đổi tư thế, đổi hướng nhìn). Nếu hai khung chỉ lệch rất ít, cú cắt trông như máy bị rung.',
    'Quyết định âm thanh: giữ nhạc hoặc lời thoại chạy liền dưới các cú nhảy để giữ mạch cảm xúc, hoặc cắt cả tiếng theo hình để tăng độ đứt gãy.',
    'Với video nói trước máy, có thể phóng to 10–20% ở mảnh sau để cú nhảy bớt gắt, hoặc giữ nguyên khung để nhịp nhanh và thô hơn.',
    'Xem lại ở tốc độ thật: một chuỗi jump cut hay có nhịp riêng như phách nhạc. Mảnh nào lệch nhịp thì kéo dài hoặc rút ngắn vài frame.',
  ],
  pitfalls: [
    'Jump cut ngoài ý muốn do thiếu coverage, khi hai take cùng góc buộc phải nối nhau. Luôn quay thêm cutaway hoặc một cỡ cảnh khác để có đường lui.',
    'Dùng chỉ để che lời thoại vụng hoặc diễn xuất yếu mà không có lý do phong cách: khán giả đọc nó là cẩu thả.',
    'Lạm dụng tới mức mất tác dụng: cả phim nhảy liên tục thì cú nhảy thôi gây chú ý, chỉ còn gây mệt.',
    'Hai khung lệch quá ít, vài centimet, trông như lỗi rung máy. Thay đổi phải đủ lớn để thấy là thời gian đã trôi.',
  ],
  specs: [
    { label: 'Góc máy', value: 'Giữ nguyên hoặc lệch dưới 30 độ, cùng cỡ cảnh' },
    { label: 'Thiết bị', value: 'Chân máy cố định, đánh dấu vị trí trên sàn' },
    { label: 'Độ dài mỗi mảnh', value: '0,5–3 giây trong chuỗi nhảy nhịp nhanh' },
    { label: 'Âm thanh', value: 'Nhạc hoặc thoại chạy liền dưới hình, hoặc cắt theo hình để tăng đứt gãy' },
  ],
  variants: [
    {
      name: 'Jump cut thời gian',
      text: 'Khung cố định, nhân vật xuất hiện ở các vị trí, tư thế khác nhau; mỗi cú cắt nhảy qua vài phút hoặc vài giờ. Dùng để nén một quãng chờ hay một quá trình lặp lại.',
    },
    {
      name: 'Jump cut trong lời thoại',
      text: 'Cắt bỏ những đoạn giữa các câu của cùng một người trong khung không đổi. Godard dùng trong Breathless; ngày nay là ngữ pháp mặc định của vlog và video nói trước máy.',
    },
    {
      name: 'Jump cut dọc trục',
      text: 'Vài cú cắt liên tiếp tiến lại gần chủ thể dọc trục ống kính, thời gian gần như liền mạch. Nhấn một chi tiết bằng từng nấc giật, như ba cú cắt vào gương mặt xác chết trong The Birds.',
    },
    {
      name: 'Jump cut theo nhịp',
      text: 'Chuỗi cú nhảy ngắn khớp phách nhạc hoặc nhịp lời nói, phổ biến trong video ca nhạc từ thập niên 1980 và trong quảng cáo.',
    },
  ],
  examples: [
    {
      film: 'Breathless',
      year: 1960,
      director: 'Jean-Luc Godard',
      craft: 'Dựng phim: Cécile Decugis',
      scene:
        'Michel lái chiếc xe mui trần qua phố Paris, vừa lái vừa kể những điều anh thích ở Patricia. Máy đặt sau lưng cô, khung gần như không đổi, nhưng cứ vài giây phố xá quanh cô lại nhảy sang một đoạn khác.',
      why: 'Lời tán tỉnh của Michel gần như liền mạch trong khi hình bị cắt vụn, nên khán giả nghe một mạch mà thấy thời gian đứt quãng. Cú cắt thô bạo hợp với nhân vật bốc đồng và với tinh thần làm phim nhanh, rẻ, phá luật của cả bộ phim.',
    },
    {
      film: 'The Birds',
      year: 1963,
      director: 'Alfred Hitchcock',
      craft: 'Dựng phim: George Tomasini',
      scene:
        'Lydia Brenner đến trang trại hàng xóm, bước vào phòng ngủ và thấy xác người nông dân bị chim mổ mất mắt. Hitchcock nối ba cú máy tĩnh, mỗi cú gần hơn cú trước, cắt dọc trục ống kính vào gương mặt xác chết.',
      why: 'Mỗi cú cắt bỏ đi một quãng khoảng cách chứ không bỏ thời gian, như một cú giật mình lặp lại ba lần. Khán giả bị kéo tới gần chi tiết khủng khiếp nhanh hơn họ muốn, đúng phản xạ sốc của nhân vật.',
    },
    {
      film: 'Breaking the Waves',
      year: 1996,
      director: 'Lars von Trier',
      craft: 'Dựng phim: Anders Refn',
      scene:
        'Suốt phim, máy cầm tay bám sát Bess trong nhà thờ, bên bờ biển, cạnh giường bệnh của chồng cô. Nhiều cảnh bị cắt bỏ những quãng ở giữa ngay trong cùng một góc máy, nên hình giật liên tục.',
      why: 'Jump cut cộng với máy cầm tay cho cảm giác phim tài liệu, thô ráp và gần gũi. Sự vụng về cố ý của hình ảnh khiến đức tin và những cơn xúc động của Bess trông thật hơn, không giống một vở kịch được dàn dựng chỉn chu.',
    },
    {
      film: 'The Royal Tenenbaums',
      year: 2001,
      director: 'Wes Anderson',
      craft: 'Dựng phim: Dylan Tichenor',
      scene:
        'Richie đứng trước gương phòng tắm, tự cắt tóc và cạo bộ râu đã để nhiều năm, trên nền ca khúc "Needle in the Hay" của Elliott Smith. Hình nhảy từng nấc: tóc ngắn dần, râu biến mất, gương mặt cũ lộ ra, ngay trước khi anh tìm cách tự sát.',
      why: 'Các cú nhảy nén vài phút thành vài chục giây nhưng vẫn giữ khung cố định, lạnh lùng. Sự đứt quãng khiến khán giả có cảm giác Richie đang cắt bỏ từng phần con người cũ, và nhịp dựng lặng lẽ làm khoảnh khắc ấy càng đau.',
    },
  ],
  history:
    'Tổ tiên kỹ thuật của jump cut là "cú cắt thay thế" của Georges Méliès cuối thập niên 1890: dừng máy, thay đổi vật trong khung rồi quay tiếp, để người biến mất hay hoá thành vật khác. Theo lời Méliès kể lại, ông phát hiện mẹo này khi máy quay bị kẹt lúc đang quay đường phố Paris. Nhưng ở Méliès, cú nhảy được giấu đi như một trò ảo thuật, chưa phải để phô bày mối nối.\n\nKhi dựng liên tục thành chuẩn ở Hollywood từ thập niên 1910, mọi cú cắt khiến chủ thể nhảy trong khung bị coi là lỗi; người dựng chèn cutaway hoặc đổi cỡ cảnh để che. Phải đến Breathless (1960) của [[jean-luc-godard|Jean-Luc Godard]], jump cut mới thành tuyên ngôn. Giai thoại thường được kể là bản dựng đầu quá dài, và thay vì bỏ hẳn từng cảnh, Godard cắt bớt ngay bên trong các cú máy. Dù thực hư thế nào, giới phê bình thời đó gọi lối dựng ấy là thô bạo, cẩu thả, rồi nhanh chóng bắt chước nó.\n\nSau Làn sóng mới, jump cut đi vào phim [[new-hollywood|Hollywood mới]], phim tài liệu, rồi video ca nhạc thập niên 1980. Từ giữa thập niên 2000, YouTube biến nó thành ngữ pháp mặc định của video nói trước máy: người làm vlog cắt bỏ mọi chỗ ngập ngừng, và khán giả trẻ quen với cú giật đến mức không còn để ý. Một thứ từng bị coi là lỗi đã trở thành cách thông thường để nói chuyện với máy quay.',
  milestones: [
    { year: 'khoảng 1896', text: 'Georges Méliès dùng cú cắt thay thế để làm người và vật biến mất, tổ tiên kỹ thuật của jump cut.' },
    { year: '1910s', text: 'Dựng liên tục Hollywood coi cú nhảy trong khung là lỗi cần che bằng cutaway hoặc đổi cỡ cảnh.' },
    { year: '1960', text: 'Breathless của Jean-Luc Godard biến jump cut thành tuyên ngôn phong cách của Làn sóng mới Pháp.' },
    { year: '1963', text: 'The Birds dùng ba cú nhảy dọc trục ống kính vào gương mặt xác chết, cho thấy kỹ thuật này phục vụ được cả phim kinh dị Hollywood.' },
    { year: '1980s', text: 'Video ca nhạc dùng jump cut theo phách nhạc như một chất liệu nhịp điệu.' },
    { year: '2005–2010s', text: 'YouTube và vlog biến jump cut thành ngữ pháp mặc định của video nói trước máy.' },
  ],
  artistry:
    'Jump cut là ví dụ rõ nhất cho việc một "lỗi" trở thành ngôn ngữ. Giá trị của nó nằm ở sự thành thật: nó không giả vờ rằng thời gian trên màn ảnh liền như đời thật, và buộc khán giả nhận ra bàn tay người làm phim. Với Godard, điều đó gắn với một thái độ: điện ảnh không cần xin phép quy tắc. Với Hitchcock trong The Birds, cùng cú nhảy ấy lại phục vụ trọn vẹn cho cảm xúc, chứng tỏ kỹ thuật này không thuộc riêng phe phá cách.\n\nGiới hạn của nó cũng nằm ở chính độ lộ liễu. Khi mọi video trên mạng đều nhảy liên tục, jump cut mất khả năng gây sốc và chỉ còn là cách tiết kiệm thời gian. Những lần dùng được nhớ lâu là khi cú nhảy mang nghĩa: sự bồn chồn của Michel, nỗi tuyệt vọng của Richie, cơn hoảng của Lydia. Khi chỉ dùng để giấu một câu thoại hỏng, khán giả cảm được sự cẩu thả dù không gọi được tên.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['energy', 'unease', 'chaos', 'subjectivity'],
  related: [
    { id: 'standard-cut', note: 'Cú cắt nền tảng; jump cut là cắt thẳng giữa hai khung quá giống nhau nên mối nối lộ ra.' },
    { id: '30-degree-rule', note: 'Quy tắc sinh ra để tránh jump cut ngoài ý muốn: hai cú máy nối nhau phải chênh ít nhất 30 độ hoặc đổi cỡ cảnh.' },
    { id: 'axial-cut', note: 'Họ hàng gần: cắt tiến hoặc lùi dọc trục ống kính, đổi cỡ cảnh mà giữ nguyên hướng nhìn.' },
    { id: 'elliptical-editing', note: 'Cùng mục đích bỏ bớt thời gian, nhưng dựng tỉnh lược thường giấu chỗ bỏ, còn jump cut phô nó ra.' },
    { id: 'continuity-editing', note: 'Hệ thống quy ước mà jump cut cố ý vi phạm.' },
    { id: 'montage', note: 'Chuỗi jump cut nén thời gian gần với montage, nhưng giữ nguyên một khung và một không gian.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Jump cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Jump_cut' },
  ],
} satisfies Technique;
