import type { Technique } from '../../types';

export default {
  id: 'voice-over',
  category: 'sound',
  name: 'Voice-over',
  nameVi: 'Lời dẫn',
  abbr: 'V.O.',
  aliases: ['Narration', 'Voiceover', 'Off-screen narration', 'Lời bình', 'Lời kể', 'Thuyết minh'],
  tagline: 'Một giọng nói vang lên trên hình ảnh mà không phát ra từ miệng ai trong cảnh: người kể chuyện, hồi ức hoặc ý nghĩ thầm kín.',
  definition:
    'Lời dẫn (voice-over, ghi V.O. trên kịch bản) là giọng nói được nghe trên hình ảnh nhưng không phát ra từ một người đang nói trong không gian của cảnh. Đó có thể là nhân vật kể lại chuyện của mình từ một thời điểm về sau, ý nghĩ thầm kín mà nhân vật không nói thành lời, hoặc một người kể chuyện đứng hoàn toàn ngoài câu chuyện. Giọng thường được thu gần, khô và đặt chính giữa, như đang nói thẳng vào tai khán giả.\n\nLời dẫn khác [[offscreen-sound|thoại ngoài khung]] (O.S.): thoại O.S. vang lên trong cảnh, từ một người có mặt mà máy không quay tới, còn V.O. không thuộc về khoảnh khắc đang diễn ra. Khác với [[direct-address]], nhân vật không nhìn vào ống kính; giọng nói và hình ảnh tách rời, và khoảng cách giữa điều được kể với điều được thấy chính là nơi lời dẫn tạo ra nghĩa.',
  purpose: [
    'Đưa khán giả vào đầu nhân vật: lời dẫn ngôi thứ nhất cho nghe những suy nghĩ, phán xét, cảm xúc mà diễn xuất và hình ảnh không nói hết.',
    'Nén thời gian và thông tin: vài câu kể có thể tóm cả năm tháng, giới thiệu hàng loạt nhân vật hay bối cảnh mà không cần dàn dựng.',
    'Tạo giọng điệu: giọng kể lạnh lùng, châm biếm, hoài niệm hay ngây thơ quyết định khán giả nhìn câu chuyện bằng con mắt nào.',
    'Tạo khoảng cách hoặc mỉa mai: khi điều được kể không khớp với điều được thấy, khán giả nhận ra người kể đang tự lừa mình hoặc nói dối.',
    'Định khung câu chuyện: lời kể từ tương lai biến mọi sự kiện thành hồi tưởng, thường gieo cảm giác định mệnh ngay từ đầu.',
  ],
  whenToUse: [
    'Chuyển thể văn học mà giọng văn của người kể là linh hồn tác phẩm.',
    'Phim noir, phim tội phạm, phim tự truyện kể lại từ góc nhìn của người đã đi qua mọi chuyện.',
    'Khi cần một người kể không đáng tin: hình ảnh âm thầm phản bác lời nói.',
    'Phim tài liệu và phim tiểu luận, nơi giọng người làm phim dẫn dắt suy tư.',
    'Không nên dùng để chữa một bản dựng rối hay giải thích những gì hình đã cho thấy; lời dẫn thêm vào phút cuối để cứu phim thường lộ rõ.',
  ],
  howTo: [
    'Viết lời dẫn như một tầng văn bản riêng, không lặp lại điều hình đã nói. Đọc to cùng bản dựng để kiểm tra nhịp: mỗi câu cần khoảng trống cho hình thở.',
    'Thu lời dẫn tạm (scratch) bằng giọng đạo diễn, người dựng hoặc diễn viên ngay từ bản dựng thô, để ước lượng thời lượng và chỉnh câu chữ trước buổi thu chính.',
    'Thu chính trong phòng thu khô (booth hoặc ADR stage) bằng micro condenser màng lớn kiểu Neumann U 87, hoặc bằng chính loại shotgun dùng ở trường quay nếu muốn giọng khớp với thoại. Khoảng cách 15–30 cm, có pop filter, ghi 24-bit/48 kHz.',
    'Cho diễn viên xem hình khi thu và thu nhiều cách đọc: thầm thì, kể chuyện, mệt mỏi. Lời dẫn nói nhỏ, sát micro thường thân mật hơn giọng diễn cho xa.',
    'Ở bàn dựng, đặt lời dẫn vào khoảng trống giữa các câu thoại và các điểm nhấn hình. Câu kể có thể đi trước hình một nhịp để dẫn dắt, hoặc đi sau để bình luận.',
    'Ở phòng mix, giữ lời dẫn ở kênh giữa, khô, không mang reverb của không gian cảnh để tách khỏi thế giới truyện; nâng nhẹ dải 2–5 kHz cho rõ chữ, hạ nhạc và nền 3–6 dB dưới giọng.',
    'Ít tiền: một tủ quần áo treo kín quần áo là phòng thu khô tạm chấp nhận được; đặt micro hơi chếch khỏi miệng để tránh tiếng bật hơi.',
  ],
  pitfalls: [
    'Kể lại điều đang thấy: câu "tôi bước vào căn phòng" trên hình nhân vật bước vào phòng. Lời dẫn phải thêm điều hình không có.',
    'Lời dẫn thêm sau để cứu bản dựng rối: khán giả cảm nhận được sự vá víu. Nếu buộc phải dùng, viết lại thành một giọng nhất quán xuyên suốt phim.',
    'Giọng thu có tiếng phòng, khác chất với các cảnh, nghe như phát từ loa ngoài. Thu ở không gian khô và giữ chuỗi micro thống nhất qua các buổi thu.',
    'Lời dẫn dày đặc, lấp hết mọi khoảng lặng khiến hình mất quyền kể. Chừa cho phim những đoạn không lời.',
  ],
  specs: [
    { label: 'Ký hiệu kịch bản', value: 'V.O. (voice-over); O.S. cho thoại ngoài khung' },
    { label: 'Micro', value: 'Condenser màng lớn hoặc shotgun, cách miệng 15–30 cm' },
    { label: 'Phòng thu', value: 'Khô, thời gian vang rất ngắn, tiếng ồn nền thấp' },
    { label: 'Vị trí trong mix', value: 'Kênh giữa, khô, rõ hơn thoại cảnh một chút' },
  ],
  variants: [
    {
      name: 'Lời dẫn ngôi thứ nhất',
      text: 'Nhân vật kể lại chuyện của mình, thường từ một thời điểm về sau. Phổ biến trong phim noir và phim tự truyện như Goodfellas.',
    },
    {
      name: 'Người kể toàn tri',
      text: 'Giọng nói đứng ngoài câu chuyện và biết mọi thứ, như người kể của Barry Lyndon hay Amélie. Tạo giọng điệu văn chương, đôi khi mỉa mai.',
    },
    {
      name: 'Độc thoại nội tâm',
      text: 'Ý nghĩ của nhân vật trong lúc sự việc diễn ra, như những trang nhật ký của Travis Bickle trong Taxi Driver.',
    },
    {
      name: 'Lời bình tư liệu',
      text: 'Giọng dẫn của phim tài liệu, từ lối "voice of God" quyền uy của phim thời sự thập niên 1930 tới giọng chủ quan, phân vân của phim tiểu luận.',
    },
    {
      name: 'Nhiều người kể',
      text: 'Lời dẫn chuyển giữa các nhân vật, như Henry và Karen trong Goodfellas, hoặc giọng của nhiều người lính trong The Thin Red Line.',
    },
  ],
  examples: [
    {
      film: 'Double Indemnity',
      year: 1944,
      director: 'Billy Wilder',
      scene:
        'Walter Neff, nhân viên bảo hiểm đang bị thương, loạng choạng vào văn phòng lúc nửa đêm và đọc lời thú tội vào máy ghi âm cho đồng nghiệp Keyes. Lời kể của anh dẫn khán giả vào toàn bộ câu chuyện dưới dạng hồi tưởng.',
      why: 'Ngay từ đầu khán giả biết Neff đã thất bại, nên hồi hộp không nằm ở kết cục mà ở việc anh sa ngã thế nào. Giọng kể chua chát, đầy hối hận trở thành khuôn mẫu cho lời dẫn trong phim noir.',
    },
    {
      film: 'Diary of a Country Priest',
      year: 1951,
      director: 'Robert Bresson',
      scene:
        'Vị linh mục trẻ ở một xứ đạo miền quê Pháp ghi nhật ký. Phim cho thấy ông viết, nghe giọng ông đọc lời nhật ký, rồi thấy chính sự việc được kể, nhiều khi lặp lại cùng một thông tin.',
      why: 'Sự trùng lặp giữa chữ, giọng và hình không thừa mà tạo ra một nhịp suy tư như nghi thức. André Bazin viết một bài phân tích nổi tiếng về phim, coi đó là lối chuyển thể trung thành với tinh thần tiểu thuyết của Georges Bernanos.',
    },
    {
      film: 'Taxi Driver',
      year: 1976,
      director: 'Martin Scorsese',
      scene:
        'Travis Bickle lái taxi xuyên đêm New York, giọng anh đọc những trang nhật ký đầy ghê tởm về thành phố và về nỗi cô đơn của chính mình.',
      why: 'Lời dẫn đưa khán giả vào thẳng tâm trí một người ngày càng mất kết nối với thực tại. Vì chỉ nghe Travis, khán giả bị giam trong logic của anh, và bạo lực cuối phim đáng sợ chính vì nó có lý trong đầu nhân vật.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      scene:
        'Cô bé Linda kể lại mùa gặt lúa mì ở Texas năm 1916, khi anh trai cô và người yêu anh dính vào mối tình tay ba với chủ trang trại. Giọng cô ngô nghê, lạc đề, nói về ngày tận thế và những điều không liên quan tới cảnh đang thấy.',
      why: 'Khoảng cách giữa giọng trẻ con và bi kịch người lớn tạo nên chất thơ và nỗi buồn. Lời kể, phần lớn ghi sau khi quay và dựa nhiều vào ứng tác của Linda Manz, cho thấy lời dẫn có thể là một lớp cảm xúc song song chứ không phải lời giải thích.',
    },
    {
      film: 'Amélie',
      year: 2001,
      director: 'Jean-Pierre Jeunet',
      scene:
        'Người kể chuyện giới thiệu từng nhân vật bằng danh sách những điều họ thích và không thích. Amélie thích nhúng tay vào bao hạt ngũ cốc, gõ vỡ lớp đường cháy của crème brûlée, ném đá lia thia trên kênh Saint-Martin.',
      why: 'Giọng kể toàn tri, nhanh, đầy chi tiết vụn vặt tạo giọng điệu cổ tích hiện đại. Lời dẫn không đi sâu vào tâm lý mà dựng thế giới bằng những sở thích nhỏ, khiến khán giả quý nhân vật ngay lập tức.',
    },
  ],
  history:
    'Trước khi có phim nói, vai trò người kể chuyện do dòng chữ chèn (intertitle) và đôi khi là người thuyết minh đứng trong rạp đảm nhiệm, như các benshi ở Nhật Bản. Khi âm thanh đến, giọng dẫn xuất hiện trước hết trong phim tư liệu và phim thời sự: loạt The March of Time từ năm 1935 phổ biến lối giọng nam trầm, quyền uy mà người trong nghề gọi là "voice of God".\n\nTrong phim truyện, lời dẫn nở rộ ở Hollywood thập niên 1940. Rebecca (1940) của [[alfred-hitchcock|Hitchcock]] mở đầu bằng giọng nữ chính kể giấc mơ trở lại Manderley; phim noir chuyển thể tiểu thuyết trinh thám viết ở ngôi thứ nhất của James M. Cain hay Raymond Chandler mang theo giọng kể chua chát của chúng, như Double Indemnity và Murder, My Sweet (1944). Ở châu Âu, Bresson biến lời dẫn thành phương tiện nội tâm, còn [[french-new-wave|Làn sóng mới]] chơi đùa với nó: [[jean-luc-godard|Godard]] tự thì thầm lời bình trong Two or Three Things I Know About Her (1967).\n\nThập niên 1970, [[terrence-malick|Terrence Malick]] với Badlands và Days of Heaven biến lời dẫn thành lớp thơ chạy song song với hình. Cũng có những trường hợp lời dẫn bị coi là vết vá: bản chiếu rạp của Blade Runner (1982) có lời dẫn do hãng phim yêu cầu, bị gỡ bỏ trong bản Director\'s Cut năm 1992. Các sách dạy biên kịch thường khuyên tránh lời dẫn, nhưng những phim như Goodfellas, Amélie hay Adaptation (2002) cho thấy nó vẫn là công cụ mạnh khi được viết như một giọng văn thật sự.',
  milestones: [
    { year: '1935', text: 'Loạt phim thời sự The March of Time phổ biến lối giọng dẫn quyền uy được gọi là "voice of God".' },
    { year: '1940', text: 'Rebecca mở đầu bằng lời kể của nữ chính, một trong những lời dẫn nổi tiếng nhất của Hollywood cổ điển.' },
    { year: '1944', text: 'Double Indemnity và Murder, My Sweet xác lập lối lời dẫn hồi tưởng ngôi thứ nhất của phim noir.' },
    { year: '1951', text: 'Diary of a Country Priest dùng lời nhật ký như nhịp nội tâm; André Bazin viết bài phân tích nổi tiếng về phim.' },
    { year: '1978', text: 'Days of Heaven biến lời kể ứng tác của một cô bé thành lớp thơ chạy song song với hình ảnh.' },
    { year: '1992', text: 'Bản Director\'s Cut của Blade Runner gỡ bỏ lời dẫn hãng phim áp đặt, khơi lại tranh luận về giá trị của lời dẫn.' },
  ],
  artistry:
    'Lời dẫn là công cụ kể chuyện bị nghi ngờ nhiều nhất. Nhiều giáo trình biên kịch coi nó là lối tắt của người không biết kể bằng hình; Adaptation (2002) còn chế giễu điều đó khi để nhân vật thầy dạy biên kịch Robert McKee chê lời dẫn, ngay trong một bộ phim dùng lời dẫn của chính nhân vật chính. Lời chê có cơ sở: lời dẫn dễ thành cái nạng, giải thích điều hình đã nói, hoặc được thêm vào phút cuối để cứu một bản dựng rối.\n\nNhưng ở tay người giỏi, lời dẫn tạo ra thứ chỉ điện ảnh có: hai dòng kể chạy song song, chữ và hình, có thể đồng điệu hoặc mâu thuẫn. Billy Wilder dùng nó để gieo định mệnh, Bresson để mở cửa vào tâm hồn, Malick để làm thơ, Scorsese để kẻ phạm tội tự biện hộ trong khi hình ảnh tố cáo hắn. Một lời dẫn hay có giọng riêng như một nhân vật, và luôn nói điều khán giả không thể tự thấy.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['subjectivity', 'nostalgia', 'intimacy', 'melancholy'],
  related: [
    { id: 'non-diegetic-sound', note: 'Lời của người kể đứng ngoài truyện là âm thanh ngoài truyện; lời dẫn của nhân vật nằm ở ranh giới hai tầng.' },
    { id: 'offscreen-sound', note: 'Dễ nhầm: thoại O.S. vang lên trong cảnh từ một người ngoài khung, còn V.O. không thuộc khoảnh khắc đang diễn ra.' },
    { id: 'direct-address', note: 'Cả hai đều nói với khán giả, nhưng trong direct address nhân vật nhìn vào ống kính và nói ngay trong cảnh.' },
    { id: 'point-of-view', note: 'Lời dẫn ngôi thứ nhất thường đi cùng cú máy chủ quan để khán giả vừa nhìn vừa nghĩ như nhân vật.' },
    { id: 'sound-bridge', note: 'Lời dẫn thường vắt qua các cú cắt, nối những cảnh rời rạc thành một mạch kể.' },
    { id: 'montage', note: 'Lời dẫn hay đi cùng montage để tóm một quãng thời gian dài trong vài câu.' },
  ],
  references: [
    { title: 'Invisible Storytellers: Voice-Over Narration in American Fiction Film', author: 'Sarah Kozloff', year: 1988, kind: 'book' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Gồm bài phân tích Diary of a Country Priest và phong cách của Bresson.' },
    { title: 'The Voice in Cinema', author: 'Michel Chion', kind: 'book' },
    { title: 'Voice-over', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Voice-over' },
  ],
} satisfies Technique;
