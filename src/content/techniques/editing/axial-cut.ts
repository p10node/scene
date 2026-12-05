import type { Technique } from '../../types';

export default {
  id: 'axial-cut',
  category: 'editing',
  name: 'Axial Cut',
  nameVi: 'Cắt dọc trục',
  aliases: ['Punch-in', 'Axial cut-in', 'Cắt theo trục ống kính'],
  tagline: 'Máy không đổi hướng, chỉ nhảy thẳng tới gần hơn hoặc lùi xa hơn trên cùng một đường ngắm, như một cú zoom bị cắt mất đoạn giữa.',
  definition:
    'Axial cut (cắt dọc trục) là cú cắt giữa hai cú máy nằm trên cùng một trục ống kính: máy giữ nguyên hướng nhìn, chỉ đổi khoảng cách tới chủ thể hoặc đổi tiêu cự. Trên màn ảnh, chủ thể đột ngột lớn lên (cut-in, punch-in) hoặc nhỏ đi (cut-out) trong khi hướng nhìn gần như không đổi, giống một cú [[dolly-in|đẩy máy]] hay zoom bị lược mất đoạn giữa.\n\nVì góc nhìn không đổi, axial cut chỉ hợp lệ theo [[30-degree-rule|quy tắc 30 độ]] khi cỡ cảnh thay đổi đủ lớn, thường từ hai nấc trở lên; nếu chênh lệch quá nhỏ, nó thành [[jump-cut]]. Làm nhanh và liên tiếp, nó tạo cú nhấn như dấu chấm than; dùng mềm, nó là cách tiến gần chủ thể tiết kiệm hơn đẩy máy. Nó khác với cắt vào cận cảnh thông thường, vốn thường kèm theo một thay đổi góc máy.',
  purpose: [
    'Nhấn mạnh đột ngột: cú nhảy thẳng vào gương mặt hay vật thể như một tiếng hét bằng hình, buộc khán giả chú ý tức thì.',
    'Tái hiện cú sốc nhận thức: hai, ba cú cắt dồn liên tiếp vào một chi tiết mô phỏng ánh mắt nhân vật khựng lại, nhìn kỹ hơn, không tin vào điều mình thấy.',
    'Giữ định hướng khi đổi cỡ cảnh: vì hướng nhìn không đổi, khán giả không phải định vị lại, rất hợp để giới thiệu một nơi chốn từ xa tới gần.',
    'Tiết kiệm thời gian kể: thay cho cú đẩy máy chậm, axial cut đưa khán giả từ toàn cảnh tới chi tiết trong vài giây, tạo nhịp dứt khoát.',
    'Tạo hiệu ứng hài: phim hài dùng cú nhảy thẳng vào mặt nhân vật để nhấn một phản ứng ngớ ngẩn.',
  ],
  whenToUse: [
    'Khoảnh khắc phát hiện kinh hoàng hoặc bất ngờ cần một cú sốc thị giác.',
    'Giới thiệu một địa điểm hay một nhân vật theo kiểu từ xa tới gần mà không muốn dùng dolly hay zoom.',
    'Tăng dần căng thẳng khi nhân vật đứng yên chờ đợi hay quan sát, bằng các cú cắt ngày càng chặt.',
    'Phim hài hoặc phim có nhịp dựng sắc, cần những cú nhấn ngắn.',
    'Không nên dùng khi chênh lệch cỡ cảnh nhỏ: nhảy từ trung cận sang cận một chút trên cùng trục sẽ bị đọc như lỗi jump cut.',
  ],
  howTo: [
    'Đặt máy trên chân ba càng hoặc dolly có đánh dấu vị trí, xác định trục ống kính hướng vào chủ thể và giữ nguyên chiều cao, góc chúc hay ngửa cho mọi cú máy trong chuỗi.',
    'Chọn bậc nhảy đủ lớn: tối thiểu hai nấc cỡ cảnh, ví dụ toàn sang trung, trung sang cận, cận sang đặc tả. Từ một vị trí máy có thể đổi tiêu cự 24mm → 50mm → 100mm; muốn phối cảnh nhất quán hơn thì dời máy lại gần dọc trục với cùng một tiêu cự.',
    'Giữ chủ thể ở cùng vị trí trong khung, thường gần tâm, qua các cú máy để mắt khán giả không phải tìm lại sau mỗi cú cắt.',
    'Nếu chủ thể chuyển động, khớp tư thế ở điểm cắt như khi cắt theo hành động; nếu chủ thể bất động, axial cut càng rõ và càng sắc.',
    'Ở bàn dựng, quyết định nhịp: chuỗi nhảy dồn mỗi cú 6–12 frame cho cú sốc; mỗi cú 2–4 giây cho kiểu tiến vào từ tốn. Nếu quay độ phân giải cao (6K, 8K), có thể crop vào ở hậu kỳ để tạo punch-in, nhưng hạn chế phóng quá khoảng 1,5 lần.',
    'Âm thanh: để chuỗi cắt diễn ra trên một nền tiếng liên tục, không nhạc, làm cú nhảy thêm lạnh; hoặc cho mỗi cú cắt trùng một tiếng nhấn của nhạc.',
  ],
  pitfalls: [
    'Bậc nhảy quá nhỏ: hai khung gần giống nhau tạo jump cut ngoài ý muốn. Tăng chênh lệch cỡ cảnh hoặc đổi thêm góc.',
    'Lệch chiều cao hay hướng máy giữa các cú khiến chủ thể nhảy sang chỗ khác trong khung; đánh dấu trục và kiểm tra bằng hình chồng (overlay) trên monitor.',
    'Punch-in bằng crop kỹ thuật số quá sâu làm hình vỡ và mất nét; quay đủ độ phân giải hoặc thay ống kính.',
    'Lạm dụng: axial cut dồn dập cho mọi khoảnh khắc làm nó mất sức nhấn, giống viết hoa cả đoạn văn.',
  ],
  specs: [
    { label: 'Bậc nhảy cỡ cảnh', value: 'Tối thiểu hai nấc, ví dụ toàn → trung → cận' },
    { label: 'Tiêu cự từ một vị trí', value: 'Ví dụ 24mm → 50mm → 100mm' },
    { label: 'Nhịp chuỗi sốc', value: '6–12 frame mỗi cú' },
    { label: 'Crop kỹ thuật số', value: 'Không quá khoảng 1,5 lần nếu muốn giữ độ nét' },
    { label: 'Góc máy', value: 'Giữ nguyên hướng, chiều cao và góc chúc/ngửa' },
  ],
  variants: [
    {
      name: 'Cut-in dọc trục',
      text: 'Nhảy vào gần hơn trên cùng trục. Dạng phổ biến nhất, dùng cho nhấn mạnh và phát hiện.',
    },
    {
      name: 'Cut-out dọc trục',
      text: 'Nhảy lùi ra xa trên cùng trục, đột ngột để lộ bối cảnh quanh chủ thể. Hợp với cú phát lộ hoặc cảm giác nhân vật bị bỏ lại nhỏ bé.',
    },
    {
      name: 'Chuỗi nhảy dồn',
      text: 'Hai hoặc ba axial cut liên tiếp, mỗi cú rất ngắn, như trong Frankenstein và The Birds. Tạo cú sốc theo từng nhịp.',
    },
    {
      name: 'Punch-in kỹ thuật số',
      text: 'Crop vào hình độ phân giải cao ở hậu kỳ thay vì quay cú máy mới. Phổ biến trong phỏng vấn, vlog, phim tài liệu để nhấn một câu nói hoặc che chỗ cắt thoại.',
    },
  ],
  examples: [
    {
      film: 'Frankenstein',
      year: 1931,
      director: 'James Whale',
      scene:
        'Lần đầu quái vật xuất hiện, nó bước lùi qua cánh cửa rồi chậm rãi quay mặt về phía máy. Whale cắt hai lần liên tiếp dọc trục, từ cỡ trung tới cận rồi đặc tả gương mặt Boris Karloff.',
      why: 'Khán giả không được chuẩn bị bằng một cú đẩy máy từ từ; gương mặt quái vật cứ thế ập vào họ theo hai nhịp. Lần ra mắt trở thành một cú sốc được dàn dựng, và khán giả bị buộc đối diện khuôn mặt ấy mà không có lối thoát.',
    },
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Dựng phim: Akira Kurosawa',
      scene:
        'Khi dân làng tìm tới cối xay nước để xin ý kiến ông già làng, Kurosawa cắt từ cảnh toàn chiếc cối xay bên dòng sông sang cú máy gần hơn vào bánh xe nước đang quay, rồi gần hơn nữa.',
      why: 'Ba cú máy trên cùng trục đưa khán giả vào không gian nhanh và dứt khoát, đồng thời gắn chặt hình ảnh bánh xe nước với ông già làng. Kurosawa dùng axial cut dày nhất ở phần đầu phim để giới thiệu ngôi làng và các nhân vật.',
    },
    {
      film: 'The Birds',
      year: 1963,
      director: 'Alfred Hitchcock',
      craft: 'Dựng phim: George Tomasini',
      scene:
        'Lydia tới trang trại hàng xóm, bước vào phòng ngủ tan hoang và thấy xác người nông dân Dan Fawcett dưới sàn. Hitchcock cắt hai lần liên tiếp thẳng vào gương mặt ông, mỗi lần một gần hơn, cho tới khi hiện rõ hai hốc mắt đã bị chim mổ.',
      why: 'Hai cú nhảy dồn không nhạc mô phỏng ánh mắt khựng lại của Lydia. Khán giả bị kéo tới gần điều kinh hoàng nhanh hơn họ kịp quay đi, và sự im lặng làm cú sốc thêm lạnh.',
    },
    {
      film: 'Jaws',
      year: 1975,
      director: 'Steven Spielberg',
      craft: 'Dựng phim: Verna Fields',
      scene:
        'Cảnh sát trưởng Brody ngồi trên bãi biển đông người, căng mắt nhìn ra biển. Mỗi lần có người đi ngang che kín khung, cú máy tiếp theo trên Brody lại chặt hơn, từ trung cảnh tới cận cảnh.',
      why: 'Những cú tiến vào gần như dọc trục được giấu sau người qua lại nên khán giả không thấy mối nối, chỉ cảm thấy khoảng cách tới nỗi lo của Brody thu hẹp dần. Chuỗi nhảy tiến này dồn căng thẳng cho cú dolly zoom ở cuối cảnh.',
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      director: 'Quentin Tarantino',
      scene:
        'Trong buổi công chiếu ở rạp của Shosanna, giới chóp bu Quốc xã xem Nation\'s Pride, phim tuyên truyền đen trắng về tay súng bắn tỉa Fredrick Zoller một mình hạ hàng loạt lính Mỹ. Đoạn phim trong phim do Eli Roth đạo diễn mượn thẳng bậc thang Odessa: một chiếc xe nôi lăn đi, một người lính Mỹ bị bắn vào mắt, và những cú cắt vào dọc trục nối tiếp nhau như trong phim Xô viết.',
      why: 'David Bordwell gọi đây là một bản nhại Eisenstein đã bị Quốc xã hoá, dùng cả những cú cắt vào dọc trục kiểu Xô viết để tạo lực động. Ngữ pháp dựng phim cách mạng bị đặt vào tay bộ máy tuyên truyền của phe đối nghịch, cho thấy axial cut vẫn mang dấu ấn lịch sử rõ tới mức khán giả hiểu phim có thể nhận ra nó như một trích dẫn.',
    },
  ],
  history:
    'Axial cut là một trong những cách đổi cỡ cảnh sớm nhất của điện ảnh. Thời phim câm, khi máy quay nặng và khó di chuyển trong lúc quay, đưa máy lại gần dọc trục rồi cắt là cách tự nhiên nhất để cho khán giả nhìn rõ hơn một chi tiết. Kỹ thuật này khá phổ biến trong thập niên 1910 và 1920; các nhà làm phim [[soviet-montage|Xô viết]] như Lev Kuleshov và [[sergei-eisenstein|Sergei Eisenstein]] dùng nó để tạo nhịp nhấn trong dựng phim.\n\nKhi hệ thống [[continuity-editing|dựng liên tục]] Hollywood hoàn thiện, cắt vào cận cảnh thường kèm đổi góc để mối nối êm hơn, và axial cut trở nên hiếm, chủ yếu dành cho những cú sốc có chủ đích như lần ra mắt của quái vật trong Frankenstein (1931). Trong khi đó, các đạo diễn Nhật thập niên 1930 như Sadao Yamanaka và Hiroshi Shimizu vẫn dùng nó thường xuyên. [[akira-kurosawa|Akira Kurosawa]] biến axial cut thành một chữ ký từ phim đầu tay Sanshiro Sugata (1943), thường dùng nó thay cho cú đẩy máy hay dissolve; David Bordwell coi đây là một trong những thủ pháp đặc trưng của ông.\n\nVề sau, axial cut xuất hiện rải rác trong phim của Hitchcock, Spielberg, Scorsese, Brian De Palma hay Dario Argento, thường cho những khoảnh khắc phát hiện. Máy quay độ phân giải cao ngày nay cho phép punch-in bằng crop ở hậu kỳ, khiến kiểu cắt này phổ biến trở lại trong video trên mạng, vlog và phim tài liệu phỏng vấn, nơi nó được dùng để nhấn một câu nói hoặc che chỗ cắt thoại.',
  milestones: [
    { year: '1910s–1920s', text: 'Axial cut là cách đổi cỡ cảnh phổ biến trong phim câm, khi máy quay còn khó di chuyển.' },
    { year: '1931', text: 'Frankenstein giới thiệu quái vật bằng hai cú cắt dọc trục liên tiếp vào gương mặt Boris Karloff.' },
    { year: '1943', text: 'Kurosawa dùng axial cut trong phim đầu tay Sanshiro Sugata, khởi đầu một chữ ký phong cách.' },
    { year: '1954', text: 'Seven Samurai dùng chuỗi cắt dọc trục để giới thiệu ngôi làng và chiếc cối xay nước.' },
    { year: '1963', text: 'The Birds dùng hai cú cắt nhảy dồn cho cảnh phát hiện xác người nông dân.' },
    { year: '2010s', text: 'Máy quay 4K trở lên phổ biến kiểu punch-in bằng crop trong video trên mạng và phim tài liệu.' },
  ],
  artistry:
    'Axial cut là cú cắt thẳng thắn nhất về ý đồ: nó không đổi góc nhìn, không giả vờ là một người quan sát mới, nó chỉ nói "nhìn kỹ vào đây". Vì thế nó có sức nhấn hiếm có. Chuỗi cắt trong The Birds thường được nhắc như ví dụ kinh điển về cách dùng dựng phim để tái hiện nhận thức: mắt người không zoom mượt mà, nó khựng lại và tập trung theo từng nhịp, và axial cut bắt chước đúng nhịp ấy.\n\nỞ Kurosawa, axial cut mang một phẩm chất khác: dứt khoát, tiết kiệm, đưa khán giả vào không gian mà không cần một cú đẩy máy chậm rãi. Giới hạn của kỹ thuật nằm ở ranh giới mong manh với jump cut. Chênh lệch cỡ cảnh không đủ hoặc dùng quá dày, cú cắt sẽ bị đọc như lỗi hoặc như mánh video mạng xã hội. Punch-in kỹ thuật số dùng tràn lan trong vlog đã khiến nhiều khán giả coi nó là thói quen che chỗ cắt hơn là một lựa chọn nghệ thuật.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 2, cost: 1 },
  moods: ['revelation', 'dread', 'tension', 'energy'],
  related: [
    { id: 'jump-cut', note: 'Ranh giới gần nhất: axial cut với chênh lệch cỡ cảnh quá nhỏ sẽ thành jump cut.' },
    { id: '30-degree-rule', note: 'Axial cut không đổi góc nên chỉ chấp nhận được theo quy tắc này khi cỡ cảnh thay đổi rõ rệt.' },
    { id: 'dolly-in', note: 'Cùng đưa khán giả lại gần dọc trục, nhưng dolly-in đi liền mạch còn axial cut nhảy cóc.' },
    { id: 'crash-zoom', note: 'Cùng tạo cú nhấn đột ngột; crash zoom làm trong một cú máy, axial cut làm bằng cú cắt.' },
    { id: 'zoom', note: 'Axial cut giữa hai tiêu cự từ cùng một vị trí máy giống một cú zoom bị lược mất đoạn giữa.' },
    { id: 'insert-shot', note: 'Insert cắt vào chi tiết thường từ góc khác; axial cut giữ nguyên hướng nhìn.' },
  ],
  references: [
    { title: 'Kurosawa’s early spring', author: 'David Bordwell', year: 2009, kind: 'article', note: 'Bài trên blog Observations on Film Art bàn về axial cut trong các phim đầu của Kurosawa.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Axial cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Axial_cut' },
  ],
} satisfies Technique;
