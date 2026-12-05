import type { Technique } from '../../types';

export default {
  id: 'cross-cutting',
  category: 'editing',
  name: 'Cross-Cutting',
  nameVi: 'Dựng song song',
  aliases: ['Crosscutting', 'Parallel editing', 'Intercutting', 'Cắt xen', 'Dựng xen kẽ'],
  tagline: 'Kẻ cướp đang phá cửa, người chồng đang phóng về: hai nơi, một thời điểm, và mỗi cú cắt kéo hai đường dây lại gần nhau hơn.',
  definition:
    'Cross-cutting là cách dựng xen kẽ các cú máy của hai hay nhiều hành động diễn ra ở những nơi khác nhau, thường là cùng lúc. Phim chuyển qua lại giữa các tuyến: nạn nhân trong nhà, kẻ gian ngoài cửa, người cứu đang trên đường tới. Khán giả biết nhiều hơn từng nhân vật vì được đứng ở mọi nơi cùng lúc, và chính khoảng chênh thông tin đó sinh ra hồi hộp.\n\nThuật ngữ thường dùng lẫn với parallel editing (dựng song song), nhưng nhiều sách phân biệt: cross-cutting nối các hành động đồng thời và sẽ hội tụ, còn parallel editing có thể đặt cạnh nhau những tuyến khác thời gian, chỉ liên hệ về ý. Intercutting thường chỉ việc xen kẽ trong một cảnh, như hai đầu một cuộc điện thoại. Khác [[montage]], cross-cutting giữ các tuyến chạy theo thời gian của riêng chúng; khác [[split-screen]], nó cho thấy các tuyến lần lượt chứ không cùng lúc trên một khung.',
  purpose: [
    'Tạo hồi hộp bằng thời gian: hai tuyến tiến về một điểm hẹn, và câu hỏi ai đến trước giữ khán giả ở mép ghế.',
    'Cho khán giả biết nhiều hơn nhân vật: họ thấy mối nguy mà nhân vật chưa thấy, nên mỗi giây chần chừ của nhân vật đều đau.',
    'Tạo đối chiếu và mỉa mai: đặt nghi lễ cạnh tội ác, xa hoa cạnh nghèo khó để hai tuyến bình luận lẫn nhau.',
    'Nén và điều khiển nhịp: mỗi lần rời một tuyến là cơ hội bỏ phần thừa của nó, và rút ngắn dần các cú máy sẽ tăng tốc cả trường đoạn.',
    'Đánh lừa khán giả: vì người xem mặc định các tuyến xen kẽ có liên hệ về không gian, người dựng có thể gài một sự thật bất ngờ.',
  ],
  whenToUse: [
    'Cao trào giải cứu, rượt đuổi hay bom hẹn giờ, khi có hai bên cùng chạy đua với đồng hồ.',
    'Khi muốn hai sự kiện soi chiếu nhau về nghĩa: lễ rửa tội và những vụ ám sát, bữa tiệc và cơn đói.',
    'Phim nhiều tuyến nhân vật hoặc nhiều tuyến thời gian, cần giữ khán giả theo dõi tất cả mà không quên tuyến nào.',
    'Cuộc điện thoại hay liên lạc từ xa, cần thấy phản ứng ở cả hai đầu.',
    'Không nên xen kẽ khi một tuyến chưa đủ sức hút: khán giả sẽ sốt ruột chờ quay lại tuyến kia và mất hứng với cả hai.',
  ],
  howTo: [
    'Từ kịch bản, xác định điểm hội tụ của các tuyến và một đồng hồ chung (bom, tàu đến, kẻ gian phá cửa). Mỗi tuyến cần một mục tiêu rõ để khán giả biết điều gì đang bị đe doạ.',
    'Khi quay, giữ hướng chuyển động nhất quán cho từng tuyến: người cứu luôn đi từ trái sang phải, mục tiêu ở phía bên kia, để khán giả cảm được hai bên đang tiến lại gần nhau.',
    'Cho mỗi tuyến một dấu nhận diện thị giác riêng (màu ánh sáng, địa hình, cỡ cảnh, chất máy) để khán giả không lạc khi cú máy chỉ còn dài 1–2 giây.',
    'Ở bàn dựng, ráp trọn từng tuyến riêng trước rồi mới xen kẽ. Bắt đầu với các khối dài 20–40 giây mỗi tuyến, rồi rút ngắn dần khi tiến tới cao trào, có thể xuống dưới 1 giây mỗi cú.',
    'Chuyển tuyến ở cuối một nhịp hoặc ngay lúc có câu hỏi treo (cánh cửa bắt đầu vỡ, xe chết máy), để khán giả mang câu hỏi đó sang tuyến kia.',
    'Dùng âm thanh để nối: một bản nhạc chạy xuyên các tuyến, hoặc âm thanh cùng loại ở hai nơi (chuông cửa, tiếng súng) để mỗi mối nối có lý do.',
    'Kiểm tra logic thời gian: nếu một tuyến trôi nhanh hơn tuyến kia quá nhiều, khán giả sẽ thấy vô lý. Ghi chú thời gian giả định của từng đoạn khi dựng.',
  ],
  pitfalls: [
    'Mất định hướng: các tuyến giống nhau về không gian, ánh sáng, trang phục khiến khán giả không biết đang ở đâu. Phân biệt rõ bằng màu, địa điểm, cỡ cảnh.',
    'Xen kẽ đều đặn như máy: tuyến A 5 giây, tuyến B 5 giây, lặp lại. Độ dài phải theo kịch tính, không theo công thức.',
    'Một tuyến quá yếu: nếu khán giả chỉ chờ tuyến kia, hãy rút ngắn hoặc bỏ bớt tuyến yếu thay vì cố cân bằng.',
    'Lạm dụng mánh đánh lừa: khán giả đã quen kiểu tưởng hai tuyến cùng một nơi rồi hoá ra không, nên cú lừa cần được gài bằng chi tiết thật, không phải bằng việc giấu thông tin rẻ tiền.',
  ],
  specs: [
    { label: 'Số tuyến', value: '2–3 là phổ biến; từ 4 tuyến trở lên cần dấu nhận diện rất rõ' },
    { label: 'Độ dài khối', value: '20–40 giây mỗi tuyến lúc đầu, rút dần về dưới 1 giây ở cao trào' },
    { label: 'Hướng chuyển động', value: 'Mỗi tuyến giữ một hướng ổn định để thấy các bên tiến lại gần' },
    { label: 'Nối âm thanh', value: 'Nhạc chạy xuyên tuyến hoặc âm thanh cùng loại ở hai nơi' },
  ],
  variants: [
    {
      name: 'Cứu nguy phút chót',
      text: 'Kiểu cổ điển của Griffith: nạn nhân bị vây hãm, người cứu đang trên đường, các cú máy ngắn dần cho tới khi hai tuyến gặp nhau.',
    },
    {
      name: 'Dựng song song ý niệm',
      text: 'Đặt cạnh nhau những tuyến không cùng thời gian hay không gian để chúng bình luận nhau, như bốn câu chuyện ở bốn thời đại trong Intolerance.',
    },
    {
      name: 'Intercutting trong cảnh',
      text: 'Xen kẽ hai đầu của một cuộc điện thoại hay liên lạc từ xa: hai không gian, một cuộc trò chuyện.',
    },
    {
      name: 'Nhiều nhịp thời gian',
      text: 'Các tuyến chạy ở những tốc độ thời gian khác nhau nhưng được xen kẽ như thể đồng thời, như các tầng giấc mơ trong Inception hay ba tuyến trên bộ, trên biển, trên không trong Dunkirk.',
    },
    {
      name: 'Cross-cutting đánh lừa',
      text: 'Khán giả được dẫn để tin hai tuyến cùng một nơi hay sắp hội tụ, rồi cú cắt cuối lật ngược kỳ vọng, như cảnh ngôi nhà trong The Silence of the Lambs.',
    },
  ],
  examples: [
    {
      film: 'The Lonely Villa',
      year: 1909,
      director: 'D. W. Griffith',
      scene:
        'Bọn cướp lừa người chồng rời nhà rồi đột nhập biệt thự, nơi người vợ và các con gái khoá mình trong phòng. Người vợ gọi điện cầu cứu; Griffith xen kẽ ba tuyến: mẹ con cố thủ, bọn cướp phá từng lớp cửa, người chồng vội vã quay về.',
      why: 'Ba tuyến chạy song song với các cú máy ngắn dần biến một câu chuyện đơn giản thành cuộc chạy đua với thời gian. Đây là một trong những ví dụ sớm và rõ nhất của mô hình cứu nguy phút chót mà Griffith dùng lại suốt sự nghiệp.',
    },
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      scene:
        'Cảnh sát và giới tội phạm của thành phố cùng họp bàn cách bắt kẻ giết trẻ em. Lang xen kẽ hai cuộc họp trong hai căn phòng mù khói thuốc, khớp các cú máy đến mức một câu nói hay cử chỉ ở phòng này như được phòng kia hoàn tất.',
      why: 'Dựng song song biến hai phe đối lập thành hai nửa của cùng một bộ máy, gợi ý rằng luật pháp và thế giới ngầm vận hành giống nhau. Cross-cutting ở đây không phục vụ hồi hộp mà phục vụ một luận điểm.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Dựng phim: William Reynolds, Peter Zinner',
      scene:
        'Michael Corleone đứng trong nhà thờ làm cha đỡ đầu cho đứa cháu, đáp lời linh mục rằng anh từ bỏ quỷ dữ. Xen giữa nghi lễ là chuỗi vụ ám sát các ông trùm đối thủ do người của Michael thực hiện cùng lúc.',
      why: 'Lời thề trong sạch và những phát súng xen nhau khiến mỗi tuyến bình luận tuyến kia: Michael chối bỏ quỷ dữ bằng lời đúng lúc trở thành nó bằng hành động. Tiếng đàn organ và lời linh mục chạy xuyên các vụ giết, nối mọi không gian thành một nghi lễ duy nhất.',
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Dựng phim: Craig McKay',
      scene:
        'Đội đặc nhiệm FBI bao vây một ngôi nhà và bấm chuông, trong khi ở nơi khác Jame Gumb nghe chuông cửa nhà mình reo. Lối xen kẽ khiến khán giả tin FBI đang đứng trước cửa nhà hắn, cho tới khi cánh cửa mở ra và người đứng đó là Clarice Starling, một mình.',
      why: 'Người dựng khai thác thói quen của khán giả rằng hai tuyến xen kẽ sẽ hội tụ. Khi cú lừa lộ ra, nỗi sợ đổi hướng ngay lập tức, vì người duy nhất đối mặt với kẻ giết người lại là người không có ai yểm trợ.',
    },
    {
      film: 'Inception',
      year: 2010,
      director: 'Christopher Nolan',
      craft: 'Dựng phim: Lee Smith',
      scene:
        'Ở cao trào, phim xen kẽ các tầng giấc mơ: chiếc xe van rơi khỏi cầu thật chậm, hành lang khách sạn mất trọng lực, pháo đài trên núi tuyết và vùng limbo. Tầng càng sâu thì thời gian trôi càng chậm.',
      why: 'Cross-cutting bị đẩy tới giới hạn: các tuyến không chỉ ở những nơi khác nhau mà còn chạy ở những tốc độ thời gian khác nhau, và cùng phải đạt tới cú hích đồng bộ. Khán giả theo được nhờ mỗi tầng có màu, địa hình và nhịp hành động riêng.',
    },
  ],
  history:
    'Một số phim ngắn Pháp và Mỹ trước năm 1908 đã có những đoạn chuyển qua lại giữa hai tuyến hành động, nhưng lịch sử gắn kỹ thuật này với D. W. Griffith. Trong hàng trăm phim ngắn làm cho hãng Biograph từ 1908 đến 1913, Griffith biến dựng song song thành công thức kịch tính: The Lonely Villa (1909) hay The Lonedale Operator (1911) xen kẽ nạn nhân bị vây hãm với người cứu đang lao tới, cú máy ngắn dần khi hai tuyến gần nhau. Intolerance (1916) đẩy ý tưởng lên mức tham vọng nhất: bốn câu chuyện ở bốn thời đại được xen kẽ và cùng tăng tốc ở cao trào.\n\nCác nhà làm phim [[soviet-montage|Xô viết]] học từ Griffith nhưng chuyển trọng tâm từ hồi hộp sang ý nghĩa: [[sergei-eisenstein|Eisenstein]] trong Strike (1925) xen cảnh công nhân bị thảm sát với cảnh giết bò trong lò mổ. Fritz Lang trong M (1931) dùng dựng song song để so sánh cảnh sát và thế giới ngầm. Từ đó cross-cutting tồn tại ở hai dạng: công cụ tạo hồi hộp và công cụ bình luận.\n\nPhim [[new-hollywood|Hollywood mới]] kết hợp cả hai, như trường đoạn lễ rửa tội trong The Godfather (1972). Truyền hình nhiều tuyến nhân vật biến dựng song song thành cấu trúc mặc định của mỗi tập phim. Những thập niên gần đây, [[christopher-nolan|Christopher Nolan]] thử xen kẽ các tuyến chạy ở nhịp thời gian khác nhau, từ Inception (2010) đến Dunkirk (2017), biến cross-cutting thành cách tổ chức thời gian của cả bộ phim.',
  milestones: [
    { year: 'trước 1908', text: 'Một số phim ngắn Pháp và Mỹ đã chuyển qua lại giữa hai tuyến hành động, nhưng chưa thành hệ thống.' },
    { year: '1909', text: 'The Lonely Villa của Griffith định hình mô hình cứu nguy phút chót với ba tuyến xen kẽ.' },
    { year: '1916', text: 'Intolerance xen kẽ bốn câu chuyện ở bốn thời đại, dựng song song ở quy mô cả bộ phim.' },
    { year: '1925', text: 'Strike của Eisenstein xen cảnh thảm sát công nhân với cảnh lò mổ, dựng song song để tạo ý niệm.' },
    { year: '1972', text: 'The Godfather xen lễ rửa tội với chuỗi ám sát, mẫu mực của cross-cutting mang tính mỉa mai.' },
    { year: '1991', text: 'The Silence of the Lambs dùng cross-cutting để đánh lừa khán giả ở cao trào.' },
    { year: '2017', text: 'Dunkirk xen kẽ ba tuyến kéo dài một tuần, một ngày và một giờ như thể chúng diễn ra song song.' },
  ],
  artistry:
    'Cross-cutting là phát minh đưa điện ảnh vượt khỏi sân khấu: không khán giả nhà hát nào ngồi được ở hai nơi cùng lúc. Nó trao cho người làm phim quyền kiểm soát tuyệt đối thông tin, và vì thế kiểm soát hồi hộp. [[alfred-hitchcock|Hitchcock]] phân biệt bất ngờ với hồi hộp bằng hình ảnh quả bom dưới gầm bàn mà khán giả biết còn nhân vật thì không; cross-cutting là cách trực tiếp nhất để trao cho khán giả hiểu biết ấy.\n\nNhưng sức mạnh đó cũng dễ thành công thức. Mô hình cứu nguy phút chót sớm trở thành khuôn mẫu của phim câm, và phim hành động hiện nay thường xen kẽ ba bốn tuyến cao trào đến mức không tuyến nào kịp đọng lại. Cross-cutting xuất sắc nhất khi các tuyến không chỉ chạy song song mà còn đổi nghĩa cho nhau, như lời từ bỏ quỷ dữ của Michael Corleone vang lên trên những xác người, hoặc khi nó quay sang lừa chính khán giả, như trong The Silence of the Lambs.',
  ratings: { difficulty: 3, impact: 5, ubiquity: 5, cost: 2 },
  moods: ['tension', 'energy', 'revelation', 'objectivity'],
  related: [
    { id: 'montage', note: 'Montage nén một quá trình bằng các mẫu đại diện; cross-cutting giữ thời gian của nhiều tuyến chạy song song.' },
    { id: 'split-screen', note: 'Giải pháp thay thế: hiển thị các tuyến cùng lúc trên một khung thay vì lần lượt.' },
    { id: 'match-cut', note: 'Hay đi cặp: điểm chuyển giữa các tuyến thường được làm mượt bằng một hình dạng, động tác hoặc âm thanh giống nhau.' },
    { id: 'sound-bridge', note: 'Âm thanh chạy xuyên các tuyến, như tiếng đàn organ trong The Godfather, giữ các không gian thành một trường đoạn.' },
    { id: 'continuity-editing', note: 'Cross-cutting ra đời cùng hệ thống dựng liên tục và dựa vào nó để khán giả hiểu các tuyến diễn ra đồng thời.' },
    { id: 'elliptical-editing', note: 'Mỗi lần rời một tuyến là một cơ hội bỏ bớt thời gian của tuyến đó mà khán giả không nhận ra.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock phân biệt bất ngờ và hồi hộp qua ví dụ quả bom dưới gầm bàn.' },
    { title: 'Cross-cutting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cross-cutting' },
  ],
} satisfies Technique;
