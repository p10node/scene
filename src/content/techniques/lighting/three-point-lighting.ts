import type { Technique } from '../../types';

export default {
  id: 'three-point-lighting',
  category: 'lighting',
  name: 'Three-Point Lighting',
  nameVi: 'Ánh sáng ba điểm',
  aliases: ['Three-point lighting', 'Key, fill, back', 'Sơ đồ ba đèn', 'Chiếu sáng ba điểm'],
  tagline: 'Một đèn chính nặn khối gương mặt, một đèn phụ làm mềm bóng, một đèn sau lưng tách người khỏi nền.',
  definition:
    'Three-point lighting là sơ đồ chiếu sáng nền tảng gồm ba nguồn: key light (đèn chính) đặt lệch 30–45° so với trục máy và cao hơn mắt, quyết định hướng sáng và hình dạng bóng; fill light (đèn phụ) đặt ở phía đối diện, yếu và mềm hơn, nâng phần bóng lên để thấy chi tiết; backlight (đèn ngược) đặt sau chủ thể, viền sáng tóc và vai để tách họ khỏi nền. Trong khung hình, gương mặt có khối rõ, một bên sáng hơn bên kia, mắt có điểm sáng và người nổi lên khỏi phông.\n\nĐây là ngữ pháp, không phải một kiểu ánh sáng cố định. Tỉ lệ giữa key và fill (key-to-fill ratio) quyết định không khí: tỉ lệ thấp cho [[high-key-lighting]], tỉ lệ cao đẩy về [[low-key-lighting]]. Các kiểu chân dung như [[rembrandt-lighting]] hay [[butterfly-lighting]] thực chất là những vị trí cụ thể của đèn key trong cùng sơ đồ.',
  purpose: [
    'Nặn khối ba chiều: màn ảnh phẳng, chỉ chênh lệch sáng tối giữa hai bên mặt mới cho mắt người xem cảm giác gò má, sống mũi, quai hàm có độ sâu.',
    'Kiểm soát hoàn toàn: ba nguồn tách biệt cho phép chỉnh từng yếu tố (hướng, độ tương phản, độ tách nền) mà không làm hỏng yếu tố khác.',
    'Đưa gương mặt lên trung tâm: mắt có catchlight, da có chi tiết, người tách khỏi nền, nên khán giả tự nhiên nhìn vào nhân vật.',
    'Giữ liên tục giữa các cú máy: một sơ đồ chuẩn dễ ghi chép và dựng lại khi quay ngược góc, quay bổ sung hay chuyển sang ngày khác.',
  ],
  whenToUse: [
    'Phỏng vấn, phim tài liệu có người nói trước máy, video doanh nghiệp: cần gương mặt rõ, dễ chịu, nhất quán.',
    'Cận cảnh nhân vật trong phim trường hoặc nội cảnh không có nguồn sáng tự nhiên đáng tin cậy.',
    'Điểm xuất phát khi chưa biết bắt đầu từ đâu: dựng đủ ba đèn rồi bớt, dời hoặc tắt từng đèn theo ý đồ.',
    'Phim tái hiện thẩm mỹ studio cổ điển, quảng cáo, chân dung sản phẩm hay ngôi sao.',
    'Không nên áp dụng máy móc trong phim theo lối tả thực: ba đèn không có nguồn hợp lý trong cảnh làm mọi khung hình giống trường quay truyền hình.',
  ],
  howTo: [
    'Xác định nguồn sáng chính trong câu chuyện (cửa sổ, đèn trần, đèn bàn) và đặt key theo hướng đó. Không có nguồn cụ thể thì đặt key lệch 30–45° so với trục máy, cao hơn mắt 30–45°.',
    'Chọn chất sáng cho key: Fresnel 650 W–1 kW trần cho bóng cứng kiểu cổ điển, hoặc đèn LED 300–600 W qua softbox, khung vải 4×4 ft hay 6×6 ft cho bóng mềm hiện đại.',
    'Đặt key ở phía xa của gương mặt (short side, bên mặt quay khỏi máy) để có khối rõ và mặt trông thon; đặt ở phía gần máy (broad side) khi muốn ánh sáng phẳng, cởi mở hơn.',
    'Thêm fill ở phía đối diện, gần trục máy, thấp hơn key. Dùng tấm hắt sáng, xốp trắng hoặc đèn mềm hắt qua tường. Đo bằng incident meter: tỉ lệ 2:1 (chênh 1 stop) cho cảnh sáng sủa, 4:1 (2 stop) cho kịch tính, 8:1 (3 stop) trở lên cho phim đen.',
    'Đặt backlight sau chủ thể, đối diện máy, chiếu xuống khoảng 45°. Cường độ bằng key với tóc sáng, hơn 0,5–1 stop với tóc đen. Khép barn door và dựng flag để không lọt vào ống kính.',
    'Thêm đèn nền (background light) nếu cần tách thêm: một vệt sáng hoặc gradient sau lưng nhân vật, thường tối hơn mặt 1–2 stop.',
    'Kiểm tra trên monitor bằng false color hoặc waveform: da sáng nằm khoảng 60–70 IRE trên key side; quan sát catchlight, bóng mũi và bóng micro boom.',
    'Ít tiền: cửa sổ làm key, tấm xốp trắng hoặc reflector làm fill, một đèn LED nhỏ hoặc đèn bàn sau lưng làm backlight. Ba điểm không bắt buộc phải là ba cây đèn.',
  ],
  pitfalls: [
    'Fill quá mạnh làm mất hết bóng, gương mặt phẳng như ảnh thẻ. Giảm fill hoặc lùi nó ra xa cho tới khi một bên mặt rõ ràng tối hơn.',
    'Nhiều bóng mũi chồng lên nhau vì fill cũng cứng như key. Fill phải mềm hơn key, hoặc là ánh sáng hắt, để không tạo bóng thứ hai.',
    'Backlight vô cớ và quá gắt khiến cảnh trông như chương trình truyền hình. Giảm cường độ hoặc tìm cho nó một nguồn hợp lý trong bối cảnh.',
    'Đổi tỉ lệ key/fill giữa các góc máy của cùng một cảnh làm hỏng liên tục. Ghi lại vị trí và số đo cho mỗi setup.',
    'Coi sơ đồ là công thức cuối cùng: dựng ba đèn rồi dừng lại. Hãy tự hỏi đèn nào thật sự cần và câu chuyện muốn ánh sáng kể điều gì.',
  ],
  specs: [
    { label: 'Key light', value: 'Lệch 30–45° so với trục máy, cao hơn mắt 30–45°' },
    { label: 'Fill light', value: 'Phía đối diện key, gần trục máy, mềm và yếu hơn' },
    { label: 'Backlight', value: 'Sau chủ thể, chiếu xuống khoảng 45°, bằng key đến +1 stop' },
    { label: 'Tỉ lệ key/fill', value: '2:1 sáng sủa, 4:1 kịch tính, 8:1 trở lên cho phim tối' },
    { label: 'Thiết bị tối thiểu', value: '1 đèn mềm, 1 tấm hắt sáng, 1 đèn nhỏ sau lưng' },
  ],
  variants: [
    {
      name: 'Short lighting',
      text: 'Key chiếu vào phía mặt quay khỏi máy, phía gần máy nằm trong bóng. Gương mặt trông thon và góc cạnh hơn, phổ biến trong phim chính kịch.',
    },
    {
      name: 'Broad lighting',
      text: 'Key chiếu vào phía mặt hướng về máy. Phần sáng chiếm diện tích lớn, gương mặt trông đầy đặn và cởi mở, hợp với phim hài và chương trình truyền hình.',
    },
    {
      name: 'Two-point lighting',
      text: 'Bỏ fill, chỉ còn key và backlight, hoặc bỏ backlight khi nền đã đủ tách. Tương phản cao hơn, gần với ánh sáng thật hơn.',
    },
    {
      name: 'Four-point lighting',
      text: 'Thêm đèn nền rọi vào phông hoặc hậu cảnh để tạo chiều sâu, thường gặp trong phỏng vấn và trường quay truyền hình.',
    },
  ],
  examples: [
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Quay phim: Arthur Edeson',
      scene:
        'Các cận cảnh của Ilsa và Rick trong quán: gương mặt được nặn khối bằng key và fill, mắt có catchlight, viền tóc sáng tách khỏi nền quán tối.',
      why: 'Sơ đồ ba đèn ở dạng hoàn chỉnh của hệ thống hãng phim: ánh sáng phục vụ ngôi sao trước tiên, bất kể nguồn sáng thật trong quán nằm ở đâu.',
    },
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene:
        'Lisa xuất hiện lần đầu, cúi xuống hôn Jeff đang ngủ trên xe lăn. Gương mặt Grace Kelly hiện lên mềm mại, sáng đều, nổi khỏi căn phòng chìm trong bóng chiều.',
      why: 'Ánh sáng studio cổ điển được dùng như lời giới thiệu: khán giả nhìn Lisa bằng ánh mắt mê đắm trước khi biết cô là ai.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Don Vito tiếp khách trong phòng làm việc ngày cưới con gái. Ánh sáng chiếu từ trên xuống, gần như không có fill, hốc mắt ông chìm trong bóng tối.',
      why: 'Một phản ví dụ nổi tiếng: [[gordon-willis|Gordon Willis]] bỏ đèn fill và đèn ngược theo công thức, để bóng tối trở thành ý nghĩa của nhân vật thay vì thứ cần xoá đi.',
    },
    {
      film: 'The Artist',
      year: 2011,
      director: 'Michel Hazanavicius',
      craft: 'Quay phim: Guillaume Schiffman',
      scene:
        'Phim đen trắng câm về Hollywood cuối thập niên 1920. Các cận cảnh George Valentin và Peppy Miller được chiếu bằng key cứng, fill vừa phải và backlight rõ trên tóc.',
      why: 'Một bộ phim Pháp tái tạo có chủ ý ngữ pháp ánh sáng studio cổ điển: chính sơ đồ ba điểm làm hình ảnh mang ngay dấu thời đại.',
    },
  ],
  history:
    'Ý tưởng chiếu sáng gương mặt bằng một nguồn chính, một nguồn bù và một nguồn viền có trước điện ảnh, trong nhiếp ảnh chân dung và sân khấu thế kỷ 19. Điện ảnh những năm đầu quay dưới nắng hoặc trong studio mái kính, ánh sáng tán đều và phẳng. Trong thập niên 1910, các quay phim bắt đầu dùng đèn hồ quang có hướng và lối quay ngược nắng kèm tấm phản quang, đặt nền móng cho từng thành phần của sơ đồ.\n\nKhoảng 1927–1928, hai thay đổi kỹ thuật hoàn thiện nó: phim panchromatic nhạy toàn dải màu thay cho phim orthochromatic, và âm thanh đồng bộ buộc các hãng chuyển từ đèn hồ quang ồn sang đèn sợi đốt tungsten. Theo nghiên cứu của Barry Salt, đến đầu thập niên 1930 các hãng [[classical-hollywood|Hollywood cổ điển]] đã chuẩn hoá key, fill và backlight thành quy trình trường quay, với tỉ lệ sáng cụ thể cho từng thể loại.\n\nTruyền hình từ thập niên 1950 tiếp nhận sơ đồ này cho tin tức, phỏng vấn và phim nhiều kỳ, biến nó thành cách nhìn gương mặt quen thuộc nhất của công chúng. Cùng lúc, thế hệ quay phim thập niên 1960–1970 bắt đầu phá nó: ánh sáng hắt, nguồn sáng có thật trong cảnh, và những người như Gordon Willis bỏ hẳn fill. Ngày nay sơ đồ vẫn là bài học đầu tiên của nghề, nhưng thường được dựng bằng nguồn mềm lớn và chỉ là điểm xuất phát.',
  milestones: [
    { year: '1910s', text: 'Đèn hồ quang có hướng và lối quay ngược nắng kèm tấm phản quang xuất hiện, hình thành từng thành phần của sơ đồ.' },
    { year: '1927–1928', text: 'Phim panchromatic và đèn sợi đốt tungsten phổ biến cùng phim nói, các hãng chuẩn hoá cách chiếu sáng trong trường quay.' },
    { year: '1930s', text: 'Key, fill và backlight trở thành quy trình chuẩn của Hollywood cổ điển, nhất là cho cận cảnh ngôi sao.' },
    { year: '1949', text: 'John Alton xuất bản Painting with Light, trình bày chi tiết vai trò của từng đèn.' },
    { year: '1950s', text: 'Truyền hình đưa sơ đồ ba điểm vào tin tức, phỏng vấn và phim nhiều kỳ.' },
    { year: '1972', text: 'The Godfather bỏ fill và đèn ngược theo công thức, mở ra lối chiếu sáng tối và có nguồn hợp lý.' },
  ],
  artistry:
    'Three-point lighting là ngữ pháp hơn là phong cách. Giá trị của nó nằm ở chỗ tách ánh sáng thành các chức năng riêng biệt: hướng, độ tương phản, độ tách nền. Hiểu nó rồi, quay phim có thể bỏ, dời hay đảo từng thành phần một cách có ý thức. Hầu hết các kiểu chiếu sáng có tên, từ Rembrandt đến silhouette, đều là biến thể của sơ đồ này.\n\nĐiểm yếu của nó là sự an toàn. Dùng theo công thức, nó làm mọi gương mặt đều đẹp như nhau và mọi căn phòng đều được chiếu sáng như phim trường, không có nguồn sáng thật nào giải thích. Các quay phim từ thập niên 1970, như Gordon Willis hay [[nestor-almendros|Néstor Almendros]], được nhớ đến một phần vì họ từ chối sơ đồ ấy. Dùng hay nhất là khi người xem không nhận ra ba đèn, chỉ thấy một gương mặt sống trong một không gian có logic ánh sáng riêng.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 2 },
  moods: ['elegance', 'objectivity', 'calm'],
  related: [
    { id: 'backlight', note: 'Ngọn đèn thứ ba của sơ đồ, phụ trách tách chủ thể khỏi nền.' },
    { id: 'high-key-lighting', note: 'Sơ đồ ba điểm với tỉ lệ key/fill thấp và nền sáng.' },
    { id: 'low-key-lighting', note: 'Cùng ba nguồn nhưng fill rất yếu hoặc bỏ hẳn, tỉ lệ tương phản cao.' },
    { id: 'rembrandt-lighting', note: 'Một vị trí cụ thể của key trong sơ đồ: lệch 45°, cao, để lại tam giác sáng trên má tối.' },
    { id: 'butterfly-lighting', note: 'Key đặt cao ngay phía trước mặt, fill từ dưới, tạo bóng nhỏ dưới mũi.' },
    { id: 'motivated-lighting', note: 'Cách làm hiện đại: vẫn dùng các chức năng key, fill, back nhưng gắn chúng vào nguồn sáng có thật trong cảnh.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Lịch sử kỹ thuật chiếu sáng trường quay và quá trình chuẩn hoá key, fill, back.' },
    { title: 'Three-point lighting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Three-point_lighting' },
  ],
} satisfies Technique;
