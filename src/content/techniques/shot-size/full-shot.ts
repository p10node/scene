import type { Technique } from '../../types';

export default {
  id: 'full-shot',
  category: 'shot-size',
  name: 'Full Shot',
  nameVi: 'Toàn cảnh',
  abbr: 'FS',
  aliases: ['Full-figure shot', 'Full body shot', 'Toàn thân', 'Plan moyen'],
  tagline: 'Cơ thể nhân vật vừa khít chiều cao khung, từ đỉnh đầu đến gót giày, không thừa không thiếu.',
  definition:
    'Full shot đóng khung nhân vật trọn vẹn từ đầu đến chân, và cơ thể họ chiếm gần hết chiều cao khung hình: phía trên đầu chừa một khoảng nhỏ, phía dưới chừa một dải đất mỏng dưới bàn chân. Điểm mấu chốt là không cắt gì cả. Nếu mép dưới chạm vào mắt cá chân, khung hình sẽ trông như cắt nhầm, nên luôn giữ đủ hai bàn chân và mặt đất họ đứng.\n\nSo với [[wide-shot]], môi trường ở đây chỉ còn là nền, cơ thể mới là nội dung: trang phục, dáng đứng, cách nhân vật chiếm chỗ. So với [[medium-wide-shot]], vốn cắt quanh đầu gối, full shot giữ lại đôi chân, thứ quyết định với vũ đạo, võ thuật và hài hình thể. Gương mặt đã đủ lớn để nhận ra biểu cảm chính nhưng chưa đủ để đọc chi tiết.',
  purpose: [
    'Cho cơ thể diễn: dáng đi, tư thế, khoảng cách giữa hai bàn chân nói về nhân vật nhanh hơn lời thoại.',
    'Chứng thực hành động: khi thấy cả người từ đầu đến chân trong một cú máy, khán giả tin rằng diễn viên thật sự nhảy, đánh, ngã.',
    'Giới thiệu nhân vật qua trang phục và hình khối: bộ đồ, vũ khí, đạo cụ cầm tay hiện đủ trong một khung.',
    'So sánh các nhân vật: đặt hai ba người cạnh nhau ở cỡ toàn thân làm lộ ngay khác biệt về tầm vóc, tư thế và địa vị.',
  ],
  whenToUse: [
    'Vũ đạo và nhạc kịch: bước chân là một nửa điệu nhảy.',
    'Võ thuật, đấu kiếm, hành động tay đôi, khi muốn khán giả theo được đòn thế thay vì chỉ thấy nhịp cắt.',
    'Lần đầu nhân vật xuất hiện trong bộ trang phục mang tính biểu tượng.',
    'Hài hình thể và các khoảnh khắc ngượng ngùng, khi cả cơ thể lúng túng mới gây cười.',
    'Không nên dùng cho khoảnh khắc nội tâm tinh tế: mắt và miệng còn quá nhỏ trong khung.',
  ],
  howTo: [
    'Canh khung: chừa khoảng trên đầu bằng khoảng 5–8% chiều cao khung và một dải đất dưới chân. Không bao giờ để mép dưới cắt ngang mắt cá hay bàn chân.',
    'Với cảm biến Super 35 và một người cao khoảng 1,7 m: ống 35mm đặt cách chừng 5 m, ống 50mm cách chừng 7,5 m, ống 24mm cách chừng 3,5 m.',
    'Đặt máy ngang hông đến ngang ngực (1–1,3 m), trục ống kính song song mặt đất. Máy ngang mắt mà chúc xuống sẽ làm chân ngắn lại và đầu to ra.',
    'Tránh ống rộng hơn 24mm ở cự ly gần nếu không muốn biến dạng. Ống 35–50mm cho tỉ lệ cơ thể tự nhiên nhất.',
    'Với cảnh nhảy hoặc đánh nhau: đánh dấu vùng diễn trên sàn, giữ khung rộng hơn sải tay của diễn viên một chút, cho máy di chuyển theo họ bằng dolly hoặc Steadicam thay vì cắt.',
    'Chiếu sáng cả thân người: nguồn sáng chính đặt cao và xa để độ sáng từ đầu tới chân không chênh quá một stop.',
    'Dọn mặt sàn và hậu cảnh: ở cỡ này mọi thứ quanh chân nhân vật (dây cáp, dấu băng dính, bóng đổ của đoàn) đều lọt vào hình.',
  ],
  pitfalls: [
    'Cắt mất bàn chân hoặc cắt đúng mắt cá, khung hình trông như lỗi. Hoặc lấy đủ chân, hoặc tiến hẳn lên cỡ trung cảnh rộng và cắt ở giữa bắp chân hay giữa đùi.',
    'Đặt máy cao rồi chúc xuống khiến cơ thể bị dồn ngắn. Hạ máy xuống ngang hông.',
    'Khung thừa quá nhiều hai bên với khung ngang 2.39:1, nhân vật lọt thỏm. Dùng thêm người, đạo cụ hoặc kiến trúc để cân bằng.',
    'Quay hành động ở cỡ toàn thân nhưng vẫn cắt mỗi giây một lần, tự xoá lợi thế lớn nhất của cỡ cảnh này.',
  ],
  specs: [
    { label: 'Điểm cắt', value: 'Không cắt: đủ từ đỉnh đầu đến bàn chân' },
    { label: 'Tỉ lệ nhân vật', value: 'Khoảng 80–90% chiều cao khung' },
    { label: 'Ống kính', value: '24–50mm (Super 35)' },
    { label: 'Khoảng cách', value: '3,5–7,5 m với một người đứng' },
    { label: 'Độ cao máy', value: '1–1,3 m, trục ống kính nằm ngang' },
  ],
  examples: [
    {
      film: 'Top Hat',
      year: 1935,
      director: 'Mark Sandrich',
      craft: 'Quay phim: David Abel',
      scene:
        'Fred Astaire và Ginger Rogers nhảy "Cheek to Cheek" trong phòng khiêu vũ. Máy lùi và trượt theo hai người, luôn giữ họ trọn từ đầu đến chân.',
      why: 'Astaire đòi quay các điệu nhảy toàn thân với rất ít cú cắt. Khán giả thấy điệu nhảy như một màn diễn thật, không phải thứ được ghép ở bàn dựng.',
    },
    {
      film: 'Singin\' in the Rain',
      year: 1952,
      director: 'Stanley Donen, Gene Kelly',
      craft: 'Quay phim: Harold Rosson',
      scene:
        'Don Lockwood nhảy một mình dưới mưa trên vỉa hè, đạp vào vũng nước, đu lên cột đèn. Máy theo anh ở cỡ toàn thân gần suốt bài hát.',
      why: 'Niềm vui của nhân vật nằm ở đôi chân và chiếc ô. Cỡ toàn thân để cả cơ thể, con phố và làn mưa cùng tham gia điệu nhảy.',
    },
    {
      film: 'Police Story',
      year: 1985,
      director: 'Jackie Chan',
      scene:
        'Trận đánh trong trung tâm thương mại ở cuối phim: Thành Long đánh qua các quầy kính, mỗi đòn và mỗi cú ngã đều thấy trọn trong khung.',
      why: 'Khung đủ rộng, máy đứng yên và ít cắt cho thấy cả đòn đánh lẫn phản ứng trong một hình. Khán giả biết diễn viên tự làm tất cả.',
    },
    {
      film: 'Kill Bill: Vol. 1',
      year: 2003,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Ở House of Blue Leaves, Cô Dâu trong bộ đồ vàng đứng giữa vòng vây của nhóm Crazy 88, kiếm cầm ngang, trước khi trận đấu nổ ra.',
      why: 'Cỡ toàn thân phô ra bộ đồ vàng viền đen, thanh kiếm và thế đứng, đồng thời nhắc lại cách phim võ hiệp Hồng Kông và phim kiếm sĩ Nhật giới thiệu cao thủ.',
    },
    {
      film: 'La La Land',
      year: 2016,
      director: 'Damien Chazelle',
      craft: 'Quay phim: Linus Sandgren',
      scene:
        'Mia và Sebastian nhảy "A Lovely Night" trên đồi nhìn xuống Los Angeles lúc hoàng hôn, quay một cú máy dài.',
      why: 'Phim cố ý quay như nhạc kịch thập niên 1950: thấy cả người, không cắt. Sự vụng về nhẹ của hai diễn viên vì thế trở nên thật và dễ mến.',
    },
  ],
  history:
    'Trong thập niên đầu của điện ảnh, full shot hay rộng hơn là lựa chọn gần như duy nhất. Máy quay đứng ở vị trí khán giả nhà hát, diễn viên hiện từ đầu đến chân, còn dư khoảng trên đầu và dưới chân. Cắt bớt cơ thể bị coi là sai: người xem trả tiền để thấy cả diễn viên. Khoảng 1909–1910, các hãng Mỹ, nổi bật là Vitagraph, bắt đầu đưa máy lại gần hơn, cắt nhân vật ở quãng đầu gối đến hông. Người Pháp gọi kiểu khung này là "plan américain", và từ đó full shot không còn là mặc định.\n\nNó sống tiếp ở những thể loại lấy cơ thể làm trung tâm. Chaplin và Keaton giữ khung toàn thân cho hài hình thể. Sang thời phim nói, Fred Astaire nổi tiếng với yêu cầu quay các điệu nhảy toàn thân, ít cắt, và các phim nhạc kịch của RKO, MGM đi theo chuẩn đó suốt thập niên 1930–1950.\n\nĐiện ảnh võ thuật Hồng Kông từ thập niên 1970 kế thừa nguyên tắc này: khung đủ rộng, cú máy đủ dài để chứng minh võ công là thật. Sau hai thập niên phim hành động Hollywood chuộng máy rung và cắt nhanh, loạt John Wick (từ 2014) quay lại với khung rộng và đòn thế rõ ràng, một lần nữa khẳng định giá trị của việc cho thấy cả cơ thể.',
  milestones: [
    { year: '1895–1908', text: 'Thời kỳ khung sân khấu: diễn viên luôn hiện toàn thân, máy không tiến lại gần.' },
    { year: 'khoảng 1909–1910', text: 'Các hãng Mỹ đưa máy lại gần, cắt nhân vật quanh đầu gối. Khung toàn thân mất vị trí mặc định.' },
    { year: '1930s', text: 'Fred Astaire đòi quay vũ đạo toàn thân với rất ít cú cắt trong các phim nhạc kịch của RKO.' },
    { year: '1970s–1980s', text: 'Phim võ thuật Hồng Kông chuẩn hoá khung toàn thân, cú máy dài cho các màn đấu.' },
    { year: '2014', text: 'John Wick đưa khung rộng, đòn thế rõ ràng trở lại phim hành động Hollywood.' },
  ],
  artistry:
    'Full shot là cỡ cảnh trung thực nhất với diễn viên hình thể. Nó không cho người dựng cơ hội gian lận: không ghép được diễn viên đóng thế bằng cú cắt, không giấu được bước nhảy hụt. Vì thế các nghệ sĩ kiểm soát trọn màn diễn của mình như Astaire, Gene Kelly, Keaton hay Thành Long đều bảo vệ nó. Phê bình thường coi đây là thước đo sự tự tin: phim nào dám để hành động diễn ra trong khung toàn thân là phim tin vào người diễn.\n\nNhược điểm là khoảng cách cảm xúc. Ở cỡ này gương mặt chỉ chiếm một phần nhỏ khung, nên một phim chỉ dùng full shot sẽ lạnh và giống sân khấu quay lại. [[wes-anderson|Wes Anderson]] khai thác chính sự lạnh đó: ông đặt nhân vật đứng thẳng giữa khung, toàn thân, nhìn về phía máy như búp bê trong hộp, và biến sự cứng nhắc thành giọng điệu riêng.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 2 },
  moods: ['energy', 'comedy', 'objectivity', 'elegance'],
  related: [
    { id: 'wide-shot', note: 'Rộng hơn một nấc: nhân vật nhỏ lại, môi trường chiếm phần lớn khung.' },
    { id: 'medium-wide-shot', note: 'Hẹp hơn một nấc: cắt quanh đầu gối, mất đôi chân nhưng gương mặt rõ hơn.' },
    { id: 'cowboy-shot', note: 'Cắt giữa đùi, sinh ra từ việc đưa máy lại gần hơn khung toàn thân của thời phim câm.' },
    { id: 'long-take', note: 'Cặp đôi quen thuộc của vũ đạo và võ thuật: toàn thân và không cắt.' },
    { id: 'center-framing', note: 'Đặt nhân vật toàn thân chính giữa khung là kiểu giới thiệu nhân vật quen thuộc của Wes Anderson.' },
    { id: 'group-shot', note: 'Cỡ toàn thân là cỡ thuận tiện nhất để xếp nhiều người cùng một khung.' },
  ],
  references: [
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book', note: 'Phân loại cỡ cảnh và quy tắc điểm cắt trên cơ thể.' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Số liệu về việc máy quay tiến gần diễn viên trong giai đoạn 1907–1913.' },
    { title: 'Every Frame a Painting: Jackie Chan, How to Do Action Comedy', author: 'Tony Zhou, Taylor Ramos', year: 2014, kind: 'video' },
    { title: 'Shot (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shot_(filmmaking)' },
  ],
} satisfies Technique;
