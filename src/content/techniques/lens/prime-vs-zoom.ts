import type { Technique } from '../../types';

export default {
  id: 'prime-vs-zoom',
  category: 'lens',
  name: 'Prime vs. Zoom Lens',
  nameVi: 'Ống fix và ống zoom',
  aliases: ['Prime lens', 'Zoom lens', 'Ống một tiêu cự', 'Ống đa tiêu cự', 'Ống fix'],
  tagline: 'Ống fix buộc người quay bước chân tới gần hay lùi ra xa; ống zoom cho đổi khung tại chỗ. Hai cách làm việc sinh ra hai kiểu hình ảnh.',
  definition:
    'Ống fix (prime) chỉ có một tiêu cự: 25mm, 50mm, 85mm. Ống zoom thay đổi tiêu cự liên tục trong một dải, ví dụ 24–70mm hay 25–250mm. Vì thiết kế đơn giản hơn, ống fix thường sáng hơn một đến hai stop (T1.3–T2 so với T2.8–T4), nhẹ hơn, ít méo và ít loé hơn. Ống zoom đổi lại bằng tốc độ làm việc: một ống thay cho cả bộ, đổi khung không cần tháo lắp.\n\nKhác biệt thẩm mỹ lớn hơn khác biệt kỹ thuật. Với ống fix, muốn đổi cỡ cảnh phải dời máy, và dời máy là đổi phối cảnh: quan hệ giữa tiền cảnh và hậu cảnh thay đổi. Với ống zoom, người quay đứng yên và chỉ cắt khung chặt hay lỏng hơn, phối cảnh giữ nguyên. Ống zoom còn cho phép đổi tiêu cự ngay trong cảnh, tức cú [[zoom]], một chuyển động quang học mà mắt người không có.',
  purpose: [
    'Ống fix tạo kỷ luật hình ảnh: ít lựa chọn tiêu cự buộc đạo diễn nghĩ kỹ về vị trí máy, và cả bộ phim có phối cảnh nhất quán.',
    'Ống fix mở khẩu lớn: quay được trong ánh sáng yếu và tách nhân vật khỏi nền bằng vùng nét mỏng.',
    'Ống zoom cho phản xạ nhanh: người quay bắt kịp sự kiện không lặp lại, đổi từ toàn cảnh sang cận cảnh trong một giây, là lý do phim tài liệu gắn bó với nó.',
    'Ống zoom tạo cái nhìn dò tìm: khung hình siết dần hoặc nới dần trong cảnh gợi một người quan sát đang chọn thứ để nhìn.',
    'Ống zoom tiết kiệm thời gian: chỉnh khung vài milimet tiêu cự thay vì dời ray, đặc biệt trên cần cẩu, xe, trực thăng, nơi dời máy rất tốn công.',
  ],
  whenToUse: [
    'Chọn ống fix cho phim truyện có thời gian dàn cảnh, cảnh đêm thiếu sáng, cảnh cần phông nhoè, và khi máy phải nhẹ để đặt lên gimbal, Steadicam hoặc cầm tay lâu.',
    'Chọn ống zoom cho phim tài liệu, sự kiện, thể thao, cảnh hành động quay nhiều máy, và mọi tình huống không được quay lại lần hai.',
    'Chọn ống zoom khi cú zoom là một phần của ngôn ngữ phim: zoom chậm kiểu thập niên 1970, crash zoom, dolly zoom.',
    'Chọn ống zoom khi máy đặt ở vị trí khó tiếp cận và việc thay ống mất quá nhiều thời gian.',
    'Không nên dùng ống zoom như cách thay cho việc dời máy trong phim truyện: khung hình sẽ đúng cỡ nhưng phối cảnh không được chọn.',
  ],
  howTo: [
    'Bắt đầu từ câu hỏi về phối cảnh, không phải về thiết bị: cảnh này cần máy đứng gần hay xa nhân vật? Trả lời xong mới chọn tiêu cự, rồi mới chọn loại ống.',
    'Lập bộ ống fix tối thiểu ba tiêu cự. Trên full-frame: 28, 50, 85mm; trên Super 35: 18, 32 hoặc 35, 50mm. Bộ đầy đủ thường có thêm 21 hoặc 24mm và 135mm.',
    'Nếu dùng zoom cho phim truyện, hãy dùng như một "bộ ống fix biến thiên": chọn tiêu cự trước, ghi lại con số, đặt máy theo tiêu cự đó, không vặn zoom để chữa bố cục.',
    'Khi cần zoom trong cảnh, dùng ống zoom điện ảnh parfocal (giữ nét khi đổi tiêu cự) kèm mô-tơ zoom để tốc độ đều; ống zoom máy ảnh thường trôi nét và thở khung.',
    'Tính theo T-stop của ống tối nhất trong bộ: nếu ống zoom là T2.8 thì đặt đèn cho T2.8 để các ống cắt được với nhau mà không lệch độ sâu trường ảnh quá nhiều.',
    'Quay thử cả hai loại trên cùng một cảnh và so màu, độ tương phản, flare; nếu trộn fix với zoom, chọn các ống cùng hãng, cùng đời để dễ khớp màu.',
    'Ít tiền: một ống zoom 24–70mm f/2.8 cho linh hoạt cộng một ống fix 50mm f/1.8 cho cảnh tối là bộ đôi đủ dùng cho phần lớn phim ngắn.',
  ],
  pitfalls: [
    'Đứng một chỗ vặn zoom cho mọi cỡ cảnh: phim thành chuỗi khung hình cùng một phối cảnh, phẳng và thiếu chủ đích.',
    'Tiêu cự trôi giữa các đúp khi dùng zoom mà không ghi lại con số, khiến các cảnh không cắt khớp với nhau.',
    'Mang quá nhiều ống fix rồi mất thời gian thay ống, trong khi ba tiêu cự là đủ cho hầu hết các phim.',
    'Trộn ống fix và ống zoom khác hãng, khác đời khiến màu da và độ tương phản nhảy giữa các cảnh.',
    'Zoom trong cảnh bằng tay với ống không parfocal: nét trôi, khung giật, cú zoom thành lỗi kỹ thuật.',
  ],
  specs: [
    { label: 'Khẩu độ điển hình', value: 'Ống fix T1.3–T2; ống zoom T2.8–T4' },
    { label: 'Bộ fix cơ bản (full-frame)', value: '28, 50, 85mm; mở rộng 21, 35, 135mm' },
    { label: 'Dải zoom phổ biến', value: '24–70mm, 70–200mm; zoom điện ảnh 24–290mm (12×)' },
    { label: 'Khối lượng', value: 'Ống fix điện ảnh khoảng 1–3 kg; ống zoom dải dài có thể trên 10 kg' },
    { label: 'Yêu cầu khi zoom trong cảnh', value: 'Ống parfocal, mô-tơ zoom, đầu máy fluid' },
  ],
  variants: [
    {
      name: 'Lối quay một ống fix',
      text: 'Cả bộ phim dùng đúng một tiêu cự, như Ozu với 50mm hay Call Me by Your Name với 35mm. Sự nhất quán tuyệt đối đổi lấy sự linh hoạt.',
    },
    {
      name: 'Zoom như chuyển động trong cảnh',
      text: 'Tiêu cự thay đổi trong lúc máy chạy: zoom chậm, crash zoom, zoom kết hợp lia. Đây là thứ duy nhất ống fix không làm được.',
    },
    {
      name: 'Zoom như ống fix biến thiên',
      text: 'Dùng ống zoom chất lượng cao để chọn nhanh tiêu cự giữa các cảnh, không bao giờ vặn trong lúc quay. Cách làm phổ biến trên phim trường hiện nay.',
    },
    {
      name: 'Ống varifocal',
      text: 'Ống đổi được tiêu cự nhưng không giữ nét khi đổi, phải lấy nét lại sau mỗi lần chỉnh. Phần lớn ống zoom của máy ảnh thuộc loại này.',
    },
  ],
  examples: [
    {
      film: 'Late Spring',
      year: 1949,
      director: 'Yasujirō Ozu',
      craft: 'Quay phim: Yūharu Atsuta',
      scene:
        'Hai cha con Somiya ngồi xem một vở kịch Nō. Máy đứng yên ở tầm thấp, cắt qua lại giữa gương mặt người cha, người con gái và sân khấu.',
      why: 'Ozu gần như chỉ quay một ống 50mm. Mọi thay đổi cỡ cảnh đến từ việc dời máy, nên khi nụ cười của Noriko tắt dần, không có thủ thuật quang học nào chen vào giữa khán giả và cô.',
    },
    {
      film: 'Death in Venice',
      year: 1971,
      director: 'Luchino Visconti',
      craft: 'Quay phim: Pasqualino De Santis',
      scene:
        'Trong phòng khách khách sạn ở Lido, máy lia chậm qua các nhóm khách, rồi ống zoom siết dần cho tới khi dừng ở cậu thiếu niên Tadzio.',
      why: 'Cú zoom là ánh mắt của Aschenbach: lướt qua đám đông, tìm thấy một gương mặt và không rời đi được nữa. Dời máy lại gần sẽ là hành động, còn zoom chỉ là nhìn.',
    },
    {
      film: 'The Long Goodbye',
      year: 1973,
      director: 'Robert Altman',
      craft: 'Quay phim: Vilmos Zsigmond',
      scene:
        'Marlowe và Eileen Wade nói chuyện trong căn nhà bên bờ biển. Qua khung cửa kính phía sau họ, ống zoom dần siết vào Roger Wade đang đi thẳng ra sóng.',
      why: 'Máy của Altman luôn trôi và zoom nhẹ như một người khách tò mò. Cú zoom để khán giả phát hiện bi kịch ở hậu cảnh trước cả các nhân vật đang mải nói.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Nhiều cảnh mở đầu bằng một chi tiết rồi zoom lùi rất chậm thành một toàn cảnh như tranh sơn dầu. Các cảnh đánh bài dưới ánh nến lại quay bằng ống fix khẩu f/0.7.',
      why: 'Một bộ phim cho thấy cả hai cực: ống zoom dải dài biến nhân vật thành hình nhân nhỏ trong bức tranh số phận, còn ống fix siêu sáng làm được điều không ống zoom nào làm nổi là quay chỉ bằng nến.',
    },
    {
      film: 'Django Unchained',
      year: 2012,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Lần đầu Calvin Candie xuất hiện, anh ta quay người lại và ống kính zoom thốc vào gương mặt đang cười.',
      why: 'Tarantino mượn cú crash zoom của phim cao bồi Ý và phim võ thuật Hồng Kông thập niên 1970 như một câu trích dẫn. Cú zoom thô, lộ liễu vừa giới thiệu phản diện vừa báo trước giọng phim.',
    },
    {
      film: 'Call Me by Your Name',
      year: 2017,
      director: 'Luca Guadagnino',
      craft: 'Quay phim: Sayombhu Mukdeeprom',
      scene:
        'Cảnh cuối: Elio ngồi trước lò sưởi, nhìn vào lửa suốt mấy phút trong khi gia đình dọn bàn phía sau.',
      why: 'Cả phim quay bằng một ống fix 35mm. Không có ống dài để "xoáy" vào nước mắt, máy chỉ ngồi đó ở khoảng cách của một người thân, và sự kiềm chế ấy làm cảnh phim nặng hơn.',
    },
  ],
  history:
    'Ba thập niên đầu của điện ảnh chỉ có ống fix; muốn đổi tiêu cự, người quay xoay mâm gắn ba bốn ống trước máy. Ống đổi tiêu cự xuất hiện lẻ tẻ từ cuối thập niên 1920: phim It (1927) thường được dẫn là một trong những phim Hollywood sớm có cú zoom, và năm 1932 Bell & Howell bán ống Cooke Varo 40–120mm cho máy 35mm. Các ống này tối, nặng, hình mềm, nên phim truyện hầu như không dùng.\n\nSau Thế chiến thứ hai, ống Zoomar của Frank Back đưa zoom vào truyền hình và thể thao. Bước ngoặt cho điện ảnh đến từ Pierre Angénieux: cơ chế bù cơ học năm 1956 giúp ống giữ nét khi đổi tiêu cự, rồi ống 25–250mm năm 1962 cho phim 35mm phủ gần hết các tiêu cự thông dụng. Phim tài liệu [[cinema-verite|cinéma vérité]] lập tức nhận nó, và từ giữa thập niên 1960, zoom tràn vào phim truyện: phim Ý của Visconti và Leone, rồi [[new-hollywood|New Hollywood]] với Robert Altman, người biến cú zoom lơ đãng thành giọng kể. [[stanley-kubrick|Kubrick]] dùng zoom lùi chậm làm cấu trúc hình ảnh của Barry Lyndon (1975).\n\nĐến thập niên 1980, zoom bị coi là dấu vết của một thời và nhường chỗ cho Steadicam cùng ống fix sáng. Ống zoom không biến mất mà đổi vai: các ống hiện đại như Angénieux Optimo 24–290mm (2001) đủ sắc để cắt chung với ống fix, được dùng như bộ ống fix biến thiên trên cần cẩu và xe. Cú zoom lộ liễu trở lại dưới dạng trích dẫn trong phim của [[quentin-tarantino|Tarantino]], Wes Anderson và trong phim truyền hình giả tài liệu.',
  milestones: [
    { year: '1927', text: 'It (với Clara Bow) thường được nhắc đến như một trong những phim Hollywood sớm có cú zoom.' },
    { year: '1932', text: 'Bell & Howell đưa ra ống Cooke Varo 40–120mm, ống zoom thương mại đầu tiên cho máy quay 35mm.' },
    { year: '1946', text: 'Frank Back giới thiệu ống Zoomar, mở đường cho zoom trong truyền hình và tường thuật thể thao.' },
    { year: '1956', text: 'Pierre Angénieux phát triển cơ chế bù cơ học, giúp ống zoom giữ nét chính xác khi đổi tiêu cự.' },
    { year: '1962', text: 'Ống Angénieux 25–250mm cho phim 35mm ra đời, dải zoom 10× đủ thay cả bộ ống fix trong nhiều tình huống.' },
    { year: '1975', text: 'Barry Lyndon dùng cả ống zoom dải dài cho các cú zoom lùi lẫn ống fix Zeiss f/0.7 cho cảnh ánh nến.' },
    { year: '2001', text: 'Angénieux Optimo 24–290mm đánh dấu thế hệ ống zoom điện ảnh đủ chất lượng để cắt chung với ống fix.' },
  ],
  artistry:
    'Tranh luận fix hay zoom thật ra là tranh luận về việc máy quay nên di chuyển trong không gian hay chỉ nên nhìn. Dời máy lại gần một người là hành vi có sức nặng vật lý: phối cảnh đổi, hậu cảnh trượt đi, khán giả cảm thấy mình tiến tới. Zoom vào thì không ai nhúc nhích, chỉ sự chú ý được siết lại. Vì thế các đạo diễn cần sự hiện diện, như [[yasujiro-ozu|Ozu]] hay Bresson, trung thành với một ống fix, còn những người quan tâm tới hành vi nhìn, như Altman, Visconti, Kubrick, thấy ở zoom một công cụ không gì thay được.\n\nZoom mang tiếng xấu vì bị dùng thay cho suy nghĩ: phim rẻ tiền thập niên 1970 zoom vào mọi gương mặt để đỡ một lần dời máy. Ống fix cũng có sự sùng bái riêng, khi "chỉ quay prime" thành khẩu hiệu mà hình ảnh không vì thế có chủ đích hơn. Với ống zoom hiện đại, khác biệt quang học gần như không còn thấy trên màn ảnh. Điều còn lại là kỷ luật: biết vì sao máy đứng ở đây, với tiêu cự này.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 3 },
  moods: ['realism', 'objectivity', 'elegance', 'energy'],
  related: [
    { id: 'zoom', note: 'Kỹ thuật đổi tiêu cự trong cảnh, chỉ ống zoom làm được; bài này bàn về lựa chọn ống, bài kia bàn về cú máy.' },
    { id: 'crash-zoom', note: 'Dạng zoom cực nhanh, lộ liễu, gắn với phim thập niên 1970 và các phim trích dẫn giai đoạn đó.' },
    { id: 'dolly-in', note: 'Lựa chọn của ống fix khi muốn lại gần: dời máy thật, phối cảnh thay đổi theo.' },
    { id: 'dolly-zoom', note: 'Cú máy chỉ có thể làm với ống zoom, kết hợp cả dời máy lẫn đổi tiêu cự.' },
    { id: 'normal-lens', note: 'Ống 50mm fix là hình mẫu của lối quay một tiêu cự.' },
    { id: 'shallow-focus', note: 'Khẩu lớn của ống fix là con đường ngắn nhất tới vùng nét mỏng.' },
    { id: 'handheld', note: 'Máy cầm tay chuộng ống fix nhẹ; riêng phim tài liệu cầm tay lại cần zoom để phản xạ.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Lịch sử ống zoom và mức độ sử dụng qua các thập niên.' },
    { title: 'On the History of Film Style', author: 'David Bordwell', kind: 'book' },
    { title: 'Zoom lens', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Zoom_lens' },
    { title: 'Prime lens', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Prime_lens' },
  ],
} satisfies Technique;
