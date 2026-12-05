import type { Technique } from '../../types';

export default {
  id: 'pan',
  category: 'movement',
  name: 'Pan',
  nameVi: 'Lia máy ngang',
  aliases: ['Panning', 'Panorama shot', 'Panoramique', 'Lia ngang', 'Pano'],
  tagline: 'Chân máy đứng yên, đầu máy xoay trái phải như một người quay đầu nhìn theo chuyển động hoặc quét qua căn phòng.',
  definition:
    'Pan là chuyển động xoay máy quanh trục thẳng đứng trong khi chân máy đứng nguyên một chỗ. Tên gọi rút từ chữ panorama. Trong khung, cảnh vật trượt ngang từ mép này sang mép kia, nhưng vì điểm đặt máy không đổi nên phối cảnh không đổi: vật gần và vật xa trôi qua khung cùng một tốc độ, không lớp nào vượt lớp nào.\n\nĐó là chỗ phân biệt pan với [[tracking-shot]], nơi cả thân máy rời chỗ và tiền cảnh trôi nhanh hơn hậu cảnh. Pan là quay đầu nhìn, tracking là bước đi. Cùng kiểu xoay tại chỗ nhưng theo trục ngang, ngẩng lên cúi xuống, thì gọi là [[tilt]]. Khi cú lia nhanh tới mức hình ảnh tan thành vệt nhoè, nó thành [[whip-pan]] với chức năng hoàn toàn khác.',
  purpose: [
    'Đi theo hành động: giữ một chủ thể đang di chuyển trong khung mà không phải cắt, khán giả theo được trọn quãng đường và tốc độ thật của nhân vật.',
    'Khảo sát không gian: quét chậm qua một căn phòng, một chiến trường, một đám đông để khán giả tự dựng bản đồ nơi chốn trước khi câu chuyện bắt đầu.',
    'Nối hai điểm chú ý trong cùng thời gian thật: lia từ người nói sang người nghe, từ nguyên nhân sang hậu quả, giữ nguyên quan hệ không gian mà cú cắt sẽ làm đứt.',
    'Phát lộ thông tin: cú lia dừng ở thứ nhân vật chưa thấy hoặc khán giả chưa ngờ, biến việc xoay máy thành một câu trả lời.',
    'Nhìn đi chỗ khác: lia khỏi hành động đúng lúc căng nhất để phần còn lại xảy ra ngoài khung, trong tai và trí tưởng tượng của người xem.',
  ],
  whenToUse: [
    'Nhân vật đi ngang qua khung và bạn muốn giữ họ ở cùng cỡ cảnh mà không cần dựng ray.',
    'Mở cảnh ở địa điểm mới, cần cho khán giả biết ai đứng đâu, cửa ở đâu, mối nguy đến từ hướng nào.',
    'Cảnh thoại nhiều người quanh bàn, khi lia theo lời nói giữ được nhịp tự nhiên hơn cắt qua lại.',
    'Cảnh rượt đuổi quay bằng ống tele: lia bám chủ thể làm nền nhoè thành vệt, tốc độ tăng lên rõ rệt.',
    'Không nên lia khi không có gì dẫn mắt: không chuyển động, không ánh nhìn, không âm thanh gọi máy sang. Cú lia vô cớ làm khán giả nhận ra người quay.',
  ],
  howTo: [
    'Xác định động cơ cho cú lia: một người di chuyển, một ánh mắt, một tiếng động ngoài khung. Máy xoay sau động cơ nửa nhịp thì trông như phản ứng, xoay trước thì trông như dẫn dắt.',
    'Chốt khung đầu và khung cuối như hai bố cục hoàn chỉnh rồi mới nghĩ tới đoạn giữa. Tập với diễn viên để biết chính xác góc xoay, thường 30–90°.',
    'Cân chân máy thật phẳng bằng bọt thuỷ ở bát cầu. Chân máy lệch thì đường chân trời nghiêng dần trong lúc lia và không sửa được ở hậu kỳ nếu không cắt khung.',
    'Chỉnh lực cản (drag) của đầu fluid vừa đủ nặng để chuyển động đều. Đứng sẵn ở tư thế của khung cuối rồi vặn người về khung đầu, xoay bằng hông và vai chứ không bằng cổ tay.',
    'Giữ tốc độ an toàn ở 24 fps, màn trập 180°: một vật nên mất ít nhất 5–7 giây để đi hết bề ngang khung, nếu không hình sẽ giật (judder). Ống càng dài thì cùng một góc xoay càng trông nhanh.',
    'Khi lia bám người, để khoảng trống phía trước mặt họ nhiều hơn phía sau, và giữ khoảng trống đó ổn định suốt cú máy.',
    'Giữ tĩnh 2–3 giây ở đầu và cuối để bàn dựng có điểm cắt. Tăng tốc và giảm tốc mềm, dừng một lần đúng khung, không rà lại.',
    'Ít tiền: đầu fluid loại nhỏ, móc một sợi dây thun vào cần pan và kéo bằng dây để chuyển động đều hơn; hoặc dùng gimbal ở chế độ chỉ bám trục pan.',
  ],
  pitfalls: [
    'Giật hình do lia ở tốc độ lưng chừng: chậm hẳn lại, hoặc nhanh hẳn thành whip pan, hoặc bám một chủ thể để mắt khán giả có điểm neo trong khi nền nhoè.',
    'Lia qua lia lại không chủ đích như tưới vườn: mỗi cú lia nên có một điểm đến và chỉ đi một chiều.',
    'Vượt quá điểm dừng rồi sửa ngược lại: lộ ngay sự lúng túng. Đánh dấu mốc ở khung cuối và tập cho tới khi phanh đúng.',
    'Đường chân trời nghiêng dần vì chân máy chưa cân, hoặc các đường dọc xiên đi do rolling shutter của cảm biến CMOS khi lia nhanh.',
    'Dùng pan thay cho việc di chuyển máy: lia từ một điểm cố định cho hình phẳng hơn tracking vì không có thị sai. Nếu cảnh cần cảm giác đi vào không gian thì phải dời máy.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Chân máy với đầu fluid hoặc đầu bánh răng (geared head)' },
    { label: 'Tốc độ an toàn ở 24 fps', value: 'Vật thể mất từ 5–7 giây trở lên để đi hết bề ngang khung' },
    { label: 'Góc xoay', value: 'Thường 30–90°; 360° cho cú lia trọn vòng' },
    { label: 'Ống kính', value: 'Rộng tới trung bình dễ lia; từ 85mm trở lên cần đầu máy nặng, drag cao' },
    { label: 'Ê-kíp máy', value: '1 operator; thêm focus puller khi lia bằng ống tele' },
  ],
  variants: [
    {
      name: 'Follow pan',
      text: 'Lia bám một chủ thể đang di chuyển. Với ống tele, chủ thể gần như đứng yên trong khung còn hậu cảnh trượt thành vệt, cho cảm giác tốc độ rất mạnh.',
    },
    {
      name: 'Survey pan',
      text: 'Lia khảo sát chậm qua không gian, thường theo ánh nhìn của một nhân vật vừa bước vào. Nhịp lia cho biết họ thong thả, cảnh giác hay choáng ngợp.',
    },
    {
      name: 'Lia 360°',
      text: 'Máy xoay trọn một hoặc nhiều vòng quanh trục. Cả ê-kíp và đèn phải giấu khỏi mọi hướng, nên thường quay với ánh sáng có sẵn trong bối cảnh.',
    },
    {
      name: 'Reframe pan',
      text: 'Cú lia rất nhỏ để giữ bố cục khi diễn viên đổi tư thế. Khán giả hầu như không nhận ra, và đây là kiểu pan phổ biến nhất trong phim kể chuyện cổ điển.',
    },
  ],
  examples: [
    {
      film: 'Stagecoach',
      year: 1939,
      director: 'John Ford',
      craft: 'Quay phim: Bert Glennon',
      scene:
        'Từ trên cao, máy nhìn cỗ xe ngựa nhỏ xíu băng qua thung lũng. Rồi máy lia nhanh sang bên và dừng ở nhóm chiến binh Apache đang đứng trên mỏm đá nhìn xuống.',
      why: 'Một cú lia cho khán giả biết điều hành khách trên xe chưa biết, và cho thấy khoảng cách thật giữa con mồi với kẻ săn. Cắt dựng sẽ nói được thông tin nhưng không cho thấy cùng một không gian.',
    },
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Quay phim: Asakazu Nakai',
      scene:
        'Trong trận đánh cuối dưới mưa, các máy quay gắn ống tele đứng xa và lia bám kỵ binh cướp phi qua làng, bám các samurai lao trong bùn.',
      why: 'Ống tele nén không gian, cú lia giữ người và ngựa trong khung còn hàng rào, mái nhà quét qua thành vệt. Khán giả cảm được tốc độ và sự hỗn loạn mà vẫn theo được ai đang ở đâu.',
    },
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      director: 'Sergio Leone',
      craft: 'Quay phim: Tonino Delli Colli',
      scene:
        'Tuco chạy vòng quanh nghĩa trang Sad Hill tìm ngôi mộ chôn vàng. Ống tele lia bám anh ngày càng nhanh, hàng nghìn cây thánh giá sau lưng nhoè thành một dải quay tròn theo nhạc Morricone.',
      why: 'Cú lia biến lòng tham thành cơn chóng mặt. Nhân vật giữ nguyên trong khung nhưng thế giới quanh hắn tan ra, đúng trạng thái của một kẻ sắp chạm tay vào kho báu.',
    },
    {
      film: 'Blow Out',
      year: 1981,
      director: 'Brian De Palma',
      craft: 'Quay phim: Vilmos Zsigmond',
      scene:
        'Jack về phòng làm việc và phát hiện toàn bộ băng ghi âm đã bị xoá sạch. Máy đặt giữa phòng xoay liên tục nhiều vòng trong khi anh lao từ máy này sang giá băng khác.',
      why: 'Cú lia vòng tròn không có điểm dừng diễn tả đúng cơn hoảng loạn: nhìn hướng nào cũng chỉ thấy tiếng rít của băng trắng. Căn phòng từng là nơi Jack kiểm soát mọi thứ nay quay cuồng quanh anh.',
    },
    {
      film: 'It Follows',
      year: 2014,
      director: 'David Robert Mitchell',
      craft: 'Quay phim: Mike Gioulakis',
      scene:
        'Jay và bạn vào trường cũ tra hồ sơ. Máy đặt giữa hành lang lia chậm trọn vòng; mỗi lần khung quét qua dãy cửa kính, có một bóng người đang đi thẳng về phía họ, gần hơn lần trước.',
      why: 'Phim dạy khán giả rằng mối nguy luôn đi bộ tới từ một hướng nào đó. Cú lia 360° thản nhiên buộc người xem tự canh gác thay cho nhân vật và chờ khung hình quay lại hướng đáng sợ.',
    },
  ],
  history:
    'Những cú lia đầu tiên xuất hiện ngay trong thập niên đầu của điện ảnh, khi phim thời sự muốn ôm trọn một quang cảnh rộng hơn khung hình, và nhiều phim mang luôn chữ Panorama trong nhan đề. Năm 1897, nhà làm phim Anh Robert W. Paul cho chế một đầu máy xoay được để quay trọn đoàn diễu hành mừng lễ Kim cương của Nữ hoàng Victoria. Đến The Great Train Robbery (1903), Edwin S. Porter đã lia theo băng cướp khi chúng nhảy khỏi đầu tàu chạy về phía bầy ngựa: cú lia bắt đầu phục vụ kể chuyện.\n\nThời [[classical-hollywood|Hollywood cổ điển]], máy quay nặng nằm trên đầu bánh răng với hai tay quay, và cú lia nhỏ chỉnh khung theo diễn viên trở thành thao tác vô hình xuất hiện trong gần như mọi cảnh. Năm 1946, Eric Miller ở Úc đăng ký sáng chế đầu fluid dùng chất lỏng nhớt để hãm chuyển động; ở Mỹ, Chadwell O\'Connor phát triển loại đầu tương tự. Từ đó một người có thể lia mượt bằng một tay cầm.\n\nNửa sau thế kỷ, [[akira-kurosawa|Akira Kurosawa]] ghép pan với ống tele để tạo tốc độ, phim tài liệu trực tiếp lia cầm tay giữa những người đang nói, và [[brian-de-palma|Brian De Palma]] biến cú lia 360° thành chữ ký. Ngày nay đầu điều khiển từ xa và gimbal làm cú lia dễ hơn bao giờ hết, nhưng giới hạn giật hình ở 24 fps vẫn y nguyên.',
  milestones: [
    { year: '1897', text: 'Robert W. Paul dùng đầu máy xoay để lia theo đoàn diễu hành lễ Kim cương của Nữ hoàng Victoria.' },
    { year: '1903', text: 'The Great Train Robbery: máy lia theo băng cướp rời đoàn tàu, một trong những cú lia kể chuyện sớm.' },
    { year: '1946', text: 'Eric Miller đăng ký sáng chế đầu fluid, nền tảng của mọi cú lia mượt bằng chân máy về sau.' },
    { year: '1954', text: 'Seven Samurai: Kurosawa quay nhiều máy với ống tele, lia bám hành động để nền nhoè thành vệt.' },
    { year: '1981', text: 'Blow Out: cú lia 360° nhiều vòng của De Palma trong phòng thu bị xoá sạch băng.' },
    { year: '2018', text: 'Roma của Alfonso Cuarón dùng các cú lia chậm trên định dạng 65mm làm nhịp kể chính của cả bộ phim.' },
  ],
  artistry:
    'Pan là chuyển động máy gần với cái nhìn của con người nhất: ta đứng một chỗ và quay đầu. Vì thế nó ít gây chú ý, giữ được thời gian và không gian liền mạch, và là công cụ tự nhiên của những đạo diễn muốn quan sát hơn là can thiệp. [[alfonso-cuaron|Alfonso Cuarón]] dựng Roma trên những cú lia chậm qua căn nhà, để gia đình và người giúp việc trôi vào rồi trôi ra khỏi khung như ký ức.\n\nGiới hạn của pan cũng nằm ở chính sự đứng yên đó. Không đổi vị trí thì không đổi phối cảnh, nên một cú lia dài có thể phẳng như xem qua ống nhòm, và nhiều người làm phim lia chỉ vì chưa nghĩ ra chỗ đặt máy tốt hơn. Cú lia được nhớ lâu thường có một điểm đến làm thay đổi ý nghĩa của điểm xuất phát, hoặc đi cùng một ống tele và một chủ thể đang chạy, khi sự đứng yên của máy làm nổi bật tốc độ của mọi thứ còn lại.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['objectivity', 'realism', 'revelation', 'tension'],
  related: [
    { id: 'tilt', note: 'Cùng là xoay máy tại chỗ nhưng theo trục dọc: ngẩng lên, cúi xuống. Hai chuyển động hay kết hợp thành đường chéo.' },
    { id: 'whip-pan', note: 'Pan nhanh tới mức nhoè hình, dùng làm chuyển cảnh hoặc nhấn nhịp thay vì cho khán giả đọc không gian.' },
    { id: 'tracking-shot', note: 'Dễ nhầm nhất: tracking dời cả thân máy nên có thị sai giữa các lớp cảnh, pan chỉ xoay nên không có.' },
    { id: 'static-shot', note: 'Pan là máy tĩnh được phép quay đầu; chân máy vẫn không rời chỗ.' },
    { id: 'follow-shot', note: 'Bám nhân vật có thể bằng lia tại chỗ hoặc bằng máy đi theo; lia giữ khán giả ở vị trí người đứng xem.' },
    { id: 'reveal-shot', note: 'Pan là cách rẻ nhất để phát lộ: xoay khung tới thông tin đang nằm ngay ngoài mép hình.' },
    { id: 'telephoto-lens', note: 'Ống tele phóng đại tốc độ lia và làm nhoè nền, công thức quay hành động của Kurosawa và Leone.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: `The Five C's of Cinematography`, author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Panning (camera)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Panning_(camera)' },
  ],
} satisfies Technique;
