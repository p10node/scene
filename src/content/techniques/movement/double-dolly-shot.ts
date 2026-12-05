import type { Technique } from '../../types';

export default {
  id: 'double-dolly-shot',
  category: 'movement',
  name: 'Double Dolly Shot',
  nameVi: 'Cú máy hai dolly',
  aliases: ['Double dolly', 'Spike Lee shot', 'Floating shot', 'Cú máy Spike Lee'],
  tagline: 'Nhân vật trôi về phía trước như không cần bước đi, trong khi phố xá lướt qua phía sau như trong một giấc mơ.',
  definition:
    'Double dolly shot là cú máy trong đó cả máy quay lẫn diễn viên cùng được đặt trên dolly, có thể chung một dolly hoặc hai dolly chạy song song trên ray. Khi dolly di chuyển, diễn viên đứng yên trên bệ nhưng trôi qua không gian cùng tốc độ với máy: họ giữ nguyên vị trí và cỡ cảnh trong khung, còn bối cảnh và người xung quanh trượt đi phía sau. Nhân vật trông như đang lướt, bị cuốn đi chứ không bước bằng chân mình.\n\nKỹ thuật này gắn liền với [[spike-lee|Spike Lee]] tới mức thường được gọi là "Spike Lee shot". Khác với [[follow-shot]] hay [[tracking-shot]] thông thường, nơi diễn viên tự đi và cơ thể nhấp nhô theo bước chân, double dolly xoá nhịp bước, tạo một chuyển động phi tự nhiên. Khác với [[snorricam]], máy không gắn vào người diễn viên nên khung hình vẫn êm và ổn định, nhưng cảm giác nhân vật tách khỏi thế giới thì tương tự.',
  purpose: [
    'Diễn tả trạng thái tách rời: nhân vật trôi qua thế giới như không còn thuộc về nó, vì bị sốc, mê đắm hay bị số phận cuốn đi.',
    'Ngoại hiện định mệnh: chuyển động không do nhân vật tự quyết, như thể họ bị kéo về phía một điều không tránh được.',
    'Phá vỡ hiện thực có chủ ý: hiệu ứng lộ liễu nhắc khán giả rằng đây là điện ảnh, một phát biểu của tác giả.',
    'Đánh dấu khoảnh khắc chuyển hoá: đặt ở điểm ngoặt cảm xúc, khi nhân vật bước sang một trạng thái mới.',
  ],
  whenToUse: [
    'Nhân vật vừa nhận một tin chấn động và đi trong trạng thái mụ mị.',
    'Nhân vật đang đi tới một kết cục định mệnh mà họ biết hoặc linh cảm.',
    'Khoảnh khắc mê đắm, phê thuốc, hoặc trạng thái tinh thần khác thường.',
    'Dùng ít, ở khoảnh khắc then chốt; ngoài phim Spike Lee, nó rất dễ bị đọc là trích dẫn.',
  ],
  howTo: [
    'Đặt ray dolly dài 10–30 m dọc đường đi của nhân vật, trên nền phẳng để chuyển động êm.',
    'Phương án một dolly: máy và diễn viên trên cùng một bệ lớn, diễn viên đứng ở đầu bệ. Phương án hai dolly: hai dolly song song hoặc nối tiếp, đẩy đồng tốc.',
    'Cố định diễn viên an toàn: bệ đứng có tay vịn khuất khung hoặc đai giữ hông; khung từ ngực hoặc thắt lưng trở lên để giấu bệ và chân.',
    'Chọn ống 25–50mm, cự ly 1,5–3 m; chọn bối cảnh có người qua lại hoặc nhiều chi tiết để chuyển động nền đọc rõ.',
    'Chỉ đạo diễn viên: giữ yên phần thân dưới nhưng diễn bằng gương mặt và thân trên; nhân vật thường nhìn thẳng về phía trước.',
    'Dàn quần chúng đi bộ với tốc độ bình thường, cùng hoặc ngược chiều, để làm nổi bật sự khác thường của nhân vật.',
    'Phương án ít tiền: xe lăn, xe đẩy hàng hoặc ván trượt lớn chở cả người quay và diễn viên, kéo bằng tay trên mặt đường phẳng.',
  ],
  pitfalls: [
    'Lộ bệ dolly hoặc chân diễn viên trong khung làm hiệu ứng thành vụng về; luôn kiểm tra mép dưới khung.',
    'Dùng không có lý do cảm xúc: hiệu ứng quá lạ mắt nên đặt sai chỗ dễ thành buồn cười.',
    'Diễn viên lắc lư hoặc mất thăng bằng khi dolly tăng tốc; tăng tốc và hãm thật mềm.',
    'Lặp lại như thói quen: ngay cả với phim Spike Lee, giới phê bình đôi khi chê kỹ thuật bị dùng như một dấu ký thuần tuý.',
  ],
  specs: [
    { label: 'Thiết bị', value: 'Một dolly bệ lớn hoặc hai dolly đồng tốc, ray thẳng' },
    { label: 'Chiều dài ray', value: '10–30 m' },
    { label: 'Ống kính', value: '25–50mm' },
    { label: 'Khung hình', value: 'Từ ngực hoặc thắt lưng trở lên để giấu bệ' },
    { label: 'Ê-kíp', value: '1–2 dolly grip, người quay, focus puller' },
  ],
  variants: [
    {
      name: 'Một dolly',
      text: 'Máy và diễn viên chung một bệ, chuyển động đồng bộ tuyệt đối, dễ kiểm soát nhất.',
    },
    {
      name: 'Hai dolly',
      text: 'Máy và diễn viên trên hai dolly riêng, cho phép thay đổi khoảng cách hoặc góc giữa họ trong lúc di chuyển.',
    },
    {
      name: 'Trôi giữa đám đông',
      text: 'Nhân vật trôi về phía trước trong khi người xung quanh đi bộ bình thường, nhấn sự tách rời khỏi thế giới.',
    },
    {
      name: 'Nhiều nhân vật cùng trôi',
      text: 'Hai hay nhiều diễn viên cùng đứng trên bệ và trôi trong một khung, như cặp nhân vật ở cuối BlacKkKlansman.',
    },
  ],
  examples: [
    {
      film: 'Malcolm X',
      year: 1992,
      director: 'Spike Lee',
      craft: 'Quay phim: Ernest Dickerson',
      scene:
        'Ngày cuối cùng, Malcolm trên đường tới phòng hội Audubon, nơi ông sẽ bị ám sát. Ông trôi dọc vỉa hè New York, gương mặt bình thản, trong khi bài "A Change Is Gonna Come" của Sam Cooke vang lên.',
      why: 'Cú máy biến cảm giác định mệnh thành chuyển động: Malcolm không bước đi mà bị cuốn về phía cái chết ông đã linh cảm. Đây là cú double dolly được nhắc tới nhiều nhất trong sự nghiệp Spike Lee.',
    },
    {
      film: '25th Hour',
      year: 2002,
      director: 'Spike Lee',
      craft: 'Quay phim: Rodrigo Prieto',
      scene:
        'Đêm cuối trước khi Monty vào tù, ba cú double dolly nối nhau: Jacob (Philip Seymour Hoffman), cô học trò Mary (Anna Paquin) và Monty (Edward Norton, quay từ sau lưng) lần lượt trôi đi như bị cuốn theo.',
      why: 'Mỗi nhân vật đều đang ở ngưỡng một quyết định sai lầm hoặc một mất mát. Ba cú máy liền nhau biến đêm chia tay thành một trạng thái mộng du, nơi không ai thật sự làm chủ bước đi của mình.',
    },
    {
      film: 'Inside Man',
      year: 2006,
      director: 'Spike Lee',
      craft: 'Quay phim: Matthew Libatique',
      scene:
        'Sau khi Dalton Russell dường như vừa giết một con tin, thám tử Keith Frazier (Denzel Washington) trôi về phía trước trong cơn hoảng loạn và giận dữ, khung hình khoá chặt vào gương mặt anh.',
      why: 'Giữa một phim cướp ngân hàng thương mại, cú máy đột ngột đưa khán giả vào trạng thái nội tâm của Frazier: cơn giận như nhấc anh khỏi mặt đất và đẩy anh đi.',
    },
    {
      film: 'BlacKkKlansman',
      year: 2018,
      director: 'Spike Lee',
      craft: 'Quay phim: Chayse Irvin',
      scene:
        'Ron Stallworth và Patrice nghe tiếng gõ cửa trong căn hộ. Hai người rút súng, cùng trôi dọc hành lang về phía cửa sổ, nơi họ nhìn thấy một cây thập giá đang cháy giữa những bóng áo trùm KKK.',
      why: 'Câu chuyện tưởng đã khép lại bỗng bị lịch sử kéo trở về. Cú double dolly đưa hai nhân vật trôi về phía mối đe doạ không bao giờ biến mất, mở đường cho đoạn kết bằng tư liệu thời sự.',
    },
  ],
  history: `Không rõ ai là người đầu tiên đặt diễn viên lên dolly cùng máy quay; những cú máy diễn viên đứng trên bệ trượt để tạo cảm giác lướt có thể đã xuất hiện rải rác trước đó. Nhưng chính Spike Lee và quay phim Ernest Dickerson biến nó thành một chữ ký tác giả, bắt đầu từ Mo' Better Blues (1990). Ở cú máy đầu tiên ấy, chính Lee trong vai Giant còn nhún vai lên xuống như đang bước đi, điều về sau ông tự chê là màu mè kiểu phim sinh viên và bỏ hẳn, để nhân vật gần như đứng yên cho cảm giác trôi được trọn vẹn.\n\nTừ đó, phần lớn phim của Lee đều có ít nhất một cú double dolly: Jungle Fever (1991), Malcolm X (1992), Crooklyn (1994), He Got Game (1998), Summer of Sam (1999), Bamboozled (2000), 25th Hour (2002), Inside Man (2006), Red Hook Summer (2012), BlacKkKlansman (2018), Da 5 Bloods (2020). Lee làm việc với nhiều quay phim khác nhau, từ Dickerson tới Rodrigo Prieto, Matthew Libatique, Chayse Irvin, nhưng nguyên lý của cú máy không đổi.\n\nVì gắn chặt với một tác giả, double dolly hiếm khi được dùng ở nơi khác mà không bị coi là trích dẫn Spike Lee. Nó trở thành ví dụ tiêu biểu trong các lớp điện ảnh về cách một kỹ thuật đơn giản, rẻ có thể thành chữ ký cá nhân khi được dùng nhất quán và có chủ đích.`,
  milestones: [
    { year: '1990', text: `Mo' Better Blues: Spike Lee và Ernest Dickerson lần đầu dùng double dolly.` },
    { year: '1992', text: 'Malcolm X: cú trôi trên đường tới phòng hội Audubon trở thành double dolly nổi tiếng nhất.' },
    { year: '2002', text: '25th Hour dùng ba cú double dolly liền nhau trong đêm cuối của Monty.' },
    { year: '2006', text: 'Inside Man đưa kỹ thuật vào một phim thương mại lớn với Denzel Washington.' },
    { year: '2018', text: 'BlacKkKlansman khép lại bằng cú double dolly của Ron và Patrice.' },
  ],
  artistry:
    'Double dolly là một kỹ thuật hiếm hoi được định nghĩa bởi một tác giả hơn là bởi một thể loại hay thời kỳ. Ở Spike Lee, nó không đơn thuần là hiệu ứng mà là cách nói rằng có những khoảnh khắc nhân vật không còn làm chủ thân thể mình: Malcolm bị cuốn về cái chết, Frazier bị cơn giận nhấc khỏi mặt đất, Ron và Patrice bị lịch sử kéo về phía cửa sổ. Sự lộ liễu của nó, nhân vật rõ ràng không bước đi, là chủ ý: nó phá vỡ hiện thực đúng lúc cảm xúc vượt khỏi hiện thực.\n\nGiới phê bình chia rẽ về kỹ thuật này. Người hâm mộ coi nó là một trong những chữ ký thị giác đặc sắc nhất của điện ảnh Mỹ đương đại; người chê cho rằng Lee đôi khi dùng nó theo thói quen, ở những cảnh không đủ sức nặng, khiến hiệu ứng thành vụng về hoặc buồn cười. Bài học từ nó vượt ra ngoài Spike Lee: một kỹ thuật rẻ và đơn giản có thể trở thành tiếng nói riêng nếu gắn với một cách nhìn nhất quán về nhân vật.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 1, cost: 2 },
  moods: ['dreamlike', 'subjectivity', 'isolation', 'dread'],
  related: [
    { id: 'tracking-shot', note: 'Dolly trên ray thông thường, diễn viên tự bước; double dolly đặt cả diễn viên lên bệ.' },
    { id: 'follow-shot', note: 'Cùng giữ nhân vật ổn định trong khung khi di chuyển, nhưng follow shot giữ nhịp bước tự nhiên.' },
    { id: 'snorricam', note: 'Cũng khoá nhân vật trong khung còn thế giới trôi đi, nhưng bằng cách gắn máy lên người và kèm rung lắc.' },
    { id: 'dolly-in', note: 'Phần dolly của kỹ thuật; ở double dolly, khoảng cách giữa máy và nhân vật không đổi.' },
    { id: 'dolly-zoom', note: 'Một hiệu ứng "sai vật lý" khác dùng để ngoại hiện cú sốc nội tâm.' },
  ],
  references: [
    { title: 'Spike Lee', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Spike_Lee' },
    { title: 'Camera dolly', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_dolly' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
  ],
} satisfies Technique;
