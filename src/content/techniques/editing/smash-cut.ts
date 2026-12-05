import type { Technique } from '../../types';

export default {
  id: 'smash-cut',
  category: 'editing',
  name: 'Smash Cut',
  nameVi: 'Cắt sốc',
  aliases: ['Cắt đập', 'Cắt tương phản', 'Gilligan cut (biến thể hài)'],
  tagline: 'Tiếng hét vừa lên tới đỉnh thì hình đổi phắt sang một buổi sáng yên ả, không cho khán giả lấy một giây chuẩn bị.',
  definition:
    'Smash cut là cú cắt đột ngột giữa hai cảnh tương phản mạnh, đặt vào đúng khoảnh khắc khán giả không chờ đợi: giữa một câu nói, ở đỉnh một tiếng hét, hoặc ngay khi cảnh đang lắng xuống. Tương phản có thể nằm ở âm lượng (ồn sang im lặng), nhịp (hỗn loạn sang tĩnh), cảm xúc (kinh hoàng sang bình thường) hoặc ý nghĩa (một lời hứa sang cảnh lời hứa bị phá).\n\nVề thao tác, smash cut chỉ là một cú [[standard-cut|cắt thẳng]]; điều làm nên nó là vị trí và độ chênh giữa hai bên mối nối. Nó khác [[match-cut]] ở chỗ không dựa vào sự giống nhau mà vào sự đối nghịch, và khác [[jump-cut]] ở chỗ nối hai cảnh khác nhau chứ không phải hai khoảnh khắc trong cùng một khung. Trong kịch bản Mỹ, nó thường được ghi rõ bằng chỉ dẫn SMASH CUT TO để báo rằng cú chuyển phải gây giật mình.',
  purpose: [
    'Gây sốc tức thì: không có chuyển tiếp nên hệ thần kinh khán giả bị dội một cú, như bị đánh thức đột ngột.',
    'Gây cười bằng tương phản: nhân vật vừa tuyên bố chắc nịch rằng sẽ không làm gì đó, cú cắt đưa ta tới cảnh họ đang làm chính điều ấy.',
    'Kéo khán giả ra khỏi giấc mơ hay ảo giác: cắt từ cơn ác mộng sang nhân vật bật dậy trên giường, hoặc từ mộng tưởng về thực tại trần trụi.',
    'Nhấn mạnh hậu quả: cắt thẳng từ quyết định sang kết quả, bỏ qua quá trình, để cái giá phải trả hiện ra tàn nhẫn.',
    'Ngắt nhịp và đánh thức sự chú ý: sau một trường đoạn dài, cú cắt sốc báo hiệu một chương mới đã bắt đầu.',
  ],
  whenToUse: [
    'Ngay ở đỉnh của một cảnh căng thẳng, khi muốn khán giả chưa kịp thở đã bị ném sang hoàn cảnh khác.',
    'Kết thúc giấc mơ, ác mộng, hồi tưởng hay ảo giác.',
    'Tình huống hài dựa trên sự trái ngược giữa lời nói và hành động.',
    'Kết phim đột ngột bằng cú cắt về đen, để khán giả lơ lửng.',
    'Không nên dùng liên tục: tác dụng phụ thuộc vào độ bất ngờ, và smash cut thứ năm trong một phim chỉ còn là tiếng ồn.',
  ],
  howTo: [
    'Xác định hai thái cực từ kịch bản: cảnh trước kết ở đâu (tiếng hét, câu nói, khoảng lặng) và cảnh sau mở ở trạng thái đối nghịch nào. Ghi rõ SMASH CUT TO để cả đoàn biết.',
    'Quay cảnh trước sao cho có điểm cắt sắc: hành động hoặc âm thanh tăng dần tới đỉnh. Quay khung mở đầu của cảnh sau ổn định, không có chuyển động máy vội, để tương phản rõ.',
    'Ở bàn dựng, cắt cảnh trước sớm hơn cảm giác tự nhiên vài frame, ngay trước hoặc đúng đỉnh âm thanh, khi khán giả còn đang chờ phần tiếp theo.',
    'Âm thanh quyết định một nửa tác dụng: cắt tiếng gọn cùng hình, không fade. Nếu cảnh sau yên tĩnh, để nó yên thật (chỉ một lớp room tone mỏng); nếu ồn, mở thẳng ở mức lớn.',
    'Tăng tương phản bằng các yếu tố khác: màu, độ sáng, cỡ cảnh, nhịp. Cận cảnh tối và hỗn loạn sang toàn cảnh sáng và tĩnh dội mạnh hơn hai cảnh cùng kiểu hình.',
    'Với smash cut hài, giữ nhịp thật chặt: câu nói cuối vừa dứt là cắt, và khung đầu của cảnh sau phải đọc được trong chưa đầy một giây.',
    'Thử với người chưa xem cảnh: nếu họ không giật mình hoặc không cười, cú cắt cần đến sớm hơn hoặc độ tương phản cần lớn hơn.',
  ],
  pitfalls: [
    'Báo trước quá rõ: nhạc dâng, máy đẩy vào, diễn viên chậm lại khiến khán giả đoán được cú cắt, và cú sốc biến mất.',
    'Âm thanh không sắc: để tiếng cảnh trước tràn qua mối nối hoặc fade nhẹ làm cú cắt mất lực. Smash cut cần hình và tiếng đổi cùng lúc.',
    'Lạm dụng mẫu tỉnh giấc từ ác mộng: khán giả đã quen tới mức đoán trước được, nên cần một biến tấu hoặc một lý do kịch tính rõ ràng.',
    'Tương phản không đủ: hai cảnh na ná nhau về nhịp và âm lượng chỉ tạo ra một cú cắt thường, không ai giật mình.',
  ],
  specs: [
    { label: 'Độ dài chuyển cảnh', value: '0 frame, không hiệu ứng, không fade tiếng' },
    { label: 'Điểm cắt', value: 'Đúng hoặc ngay trước đỉnh của âm thanh hay hành động' },
    { label: 'Chênh lệch âm lượng', value: 'Càng lớn càng mạnh, ví dụ từ tiếng hét sang room tone' },
    { label: 'Ghi chú kịch bản', value: 'SMASH CUT TO:' },
  ],
  variants: [
    {
      name: 'Smash cut kinh dị',
      text: 'Cắt từ cao điểm kinh hoàng sang một khoảnh khắc yên tĩnh, thường là nhân vật bật dậy khỏi cơn ác mộng, hoặc ngược lại từ yên tĩnh sang kinh hoàng.',
    },
    {
      name: 'Gilligan cut',
      text: 'Biến thể hài: nhân vật khẳng định chắc chắn sẽ không làm điều gì đó, cú cắt đưa ta tới cảnh họ đang làm đúng điều ấy. Tên gọi lấy từ loạt phim truyền hình Gilligan\'s Island (1964–1967), nơi mẹo này lặp đi lặp lại.',
    },
    {
      name: 'Cắt về đen',
      text: 'Hình và tiếng biến mất tức thì thành màn hình đen, thường dùng để kết phim hoặc kết một hồi bằng một cú hẫng.',
    },
    {
      name: 'Smash cut âm thanh',
      text: 'Từ êm dịu sang tiếng ồn cực lớn, hoặc ngược lại, trong khi phần hình có thể thay đổi ít hơn nhiều.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Dựng phim: Robert Wise',
      scene:
        'Kane hấp hối thì thầm "Rosebud", quả cầu tuyết rơi khỏi tay vỡ tan, cô y tá bước vào phủ khăn lên thi thể, tất cả trong không khí tĩnh lặng như mơ. Ánh sáng nơi khung cửa sổ tắt dần, màn hình chìm vào bóng tối, rồi phim cắt thẳng sang đoạn phim thời sự "News on the March" với nhạc hiệu ầm ĩ và giọng bình luận vang dội.',
      why: 'Cú chuyển kéo khán giả từ một cái chết riêng tư, gần như thơ, sang bộ máy truyền thông ồn ào tóm tắt đời một con người trong vài phút. Sự tương phản đặt ra câu hỏi trung tâm của phim: hình ảnh công chúng nói được gì về con người thật.',
    },
    {
      film: 'Carrie',
      year: 1976,
      director: 'Brian De Palma',
      craft: 'Dựng phim: Paul Hirsch',
      scene:
        'Cảnh cuối, Sue chậm rãi bước trong ánh sáng dịu như mơ, mang hoa đến đặt nơi nhà Carrie từng đứng. Một bàn tay đầy máu bất ngờ thò lên từ đống đổ nát chộp lấy tay cô, rồi phim cắt sang Sue gào thét trên giường, tỉnh dậy từ cơn ác mộng.',
      why: 'Khán giả vừa được ru vào cảm giác mọi chuyện đã kết thúc thì bị giật hai lần liên tiếp: bàn tay, rồi cú cắt sang một thực tại vẫn còn hoảng loạn. Cảnh này thành khuôn mẫu cho kiểu kết phim kinh dị bằng một cú sốc cuối cùng.',
    },
    {
      film: 'Funny Games',
      year: 1997,
      director: 'Michael Haneke',
      scene:
        'Một gia đình khá giả lái xe tới nhà nghỉ bên hồ, chơi trò đoán tên những bản nhạc opera đang phát. Giữa chừng, nhạc cổ điển bị thay phắt bằng thứ nhạc gào thét của nhóm Naked City, và dòng tên phim màu đỏ cỡ lớn phủ lên khung hình.',
      why: 'Cú đổi âm thanh tàn nhẫn báo trước cả bộ phim: sự yên bình tư sản sắp bị bạo lực xé toạc mà không có lời giải thích. Haneke dùng cú cắt như một đòn tấn công thẳng vào khán giả, chứ không chỉ vào nhân vật.',
    },
    {
      film: 'No Country for Old Men',
      year: 2007,
      director: 'Joel Coen, Ethan Coen',
      craft: 'Dựng phim: Roderick Jaynes (bút danh của anh em Coen)',
      scene:
        'Cảnh cuối, Ed Tom Bell đã nghỉ hưu ngồi bên bàn bếp, kể cho vợ nghe hai giấc mơ về người cha đã khuất. Ông dừng lại ở câu "rồi tôi tỉnh dậy", và phim cắt ngay về màn hình đen.',
      why: 'Khán giả chờ một cao trào hay một lời giải cho cuộc truy đuổi, nhưng nhận một cú cắt về đen giữa không khí lặng lẽ. Sự hẫng hụt chính là ý nghĩa: thế giới không còn một trật tự mà người như Ed Tom có thể hiểu.',
    },
  ],
  history:
    'Ý tưởng dùng va chạm giữa hai hình để gây sốc có từ lý thuyết montage [[soviet-montage|Xô viết]] thập niên 1920, khi [[sergei-eisenstein|Eisenstein]] coi xung đột giữa các cú máy là động lực của điện ảnh. Nhưng smash cut theo nghĩa hiện nay gắn với phim có tiếng: chỉ khi có âm thanh đồng bộ, độ chênh từ ồn ào sang im lặng mới trở thành chất liệu. Citizen Kane (1941) là một trong những ví dụ sớm nổi tiếng, khi cái chết lặng lẽ của Kane bị nối thẳng vào đoạn phim thời sự ầm ĩ.\n\nTrong [[classical-hollywood|Hollywood cổ điển]], chuyển cảnh giữa các trường đoạn chủ yếu bằng dissolve và fade, nên một cú cắt thẳng giữa hai cảnh tự nó đã có sức giật. Khi [[french-new-wave|Làn sóng mới Pháp]] rồi [[new-hollywood|Hollywood mới]] bỏ dần chuyển cảnh quang học trong thập niên 1960 và 1970, cắt thẳng thành mặc định, và smash cut phải dựa vào độ tương phản cực lớn mới còn hiệu lực. Phim kinh dị thập niên 1970 và 1980 biến nó thành công cụ chuẩn, nhất là mẫu tỉnh giấc từ ác mộng.\n\nChỉ dẫn SMASH CUT TO trở nên quen thuộc trong kịch bản Mỹ, còn truyền hình hài phổ biến biến thể mà người hâm mộ gọi là Gilligan cut. Ngày nay smash cut có mặt khắp nơi, từ phim nghệ thuật như Funny Games (1997) đến phim hài của những người như [[edgar-wright|Edgar Wright]], và trong nhịp cắt của video ngắn trên mạng.',
  milestones: [
    { year: '1920s', text: 'Eisenstein coi xung đột giữa các cú máy là động lực của điện ảnh, nền lý thuyết cho cú cắt tương phản.' },
    { year: '1941', text: 'Citizen Kane nối cái chết lặng lẽ của Kane với đoạn phim thời sự ầm ĩ.' },
    { year: '1964–1967', text: 'Gilligan\'s Island lặp đi lặp lại mẹo cắt từ lời từ chối sang hành động, về sau cho tên biến thể hài Gilligan cut.' },
    { year: '1976', text: 'Carrie kết phim bằng cú cắt từ ác mộng sang tỉnh giấc, khuôn mẫu cho phim kinh dị về sau.' },
    { year: '1997', text: 'Funny Games mở đầu bằng cú đổi phắt từ nhạc opera sang nhạc gào thét.' },
    { year: '2007', text: 'No Country for Old Men khép phim bằng cú cắt về đen ngay sau câu "rồi tôi tỉnh dậy".' },
  ],
  artistry:
    'Smash cut là kỹ thuật dựng đơn giản nhất về thao tác nhưng đòi hỏi cảm giác nhịp tinh nhất: vài frame sớm hay muộn quyết định đó là cú sốc hay chỉ là một chuyển cảnh vụng. Giá trị của nó nằm ở việc khai thác thẳng hệ thần kinh khán giả: kỳ vọng được xây lên rồi bị đập vỡ trong một phần hai mươi tư giây. Ở tay những người như Haneke hay anh em Coen, cú cắt còn mang theo một thái độ: thế giới không báo trước cho ta những bước ngoặt của nó.\n\nVì quá hiệu quả, smash cut cũng thuộc nhóm kỹ thuật bị lạm dụng nhiều nhất. Phim kinh dị dùng cảnh tỉnh giấc từ ác mộng tới mức khán giả cười thay vì sợ, còn phim hài và trailer chặt cảnh nào cũng như một cú đập. Smash cut chỉ giữ được sức nặng khi phần còn lại của phim đã cho khán giả đủ thời gian để tin vào một nhịp điệu, rồi mới phá vỡ nó.',
  ratings: { difficulty: 2, impact: 5, ubiquity: 3, cost: 1 },
  moods: ['revelation', 'comedy', 'chaos', 'dread'],
  related: [
    { id: 'standard-cut', note: 'Về thao tác là một cú cắt thẳng; khác ở vị trí và độ tương phản giữa hai bên mối nối.' },
    { id: 'match-cut', note: 'Đối cực: match cut nối nhờ sự giống nhau, smash cut nối nhờ sự đối nghịch.' },
    { id: 'jump-cut', note: 'Cùng gây giật, nhưng jump cut nằm trong một khung, smash cut nhảy sang cảnh khác.' },
    { id: 'fade', note: 'Đối lập: fade báo trước và làm dịu chuyển cảnh, smash cut tước bỏ mọi sự chuẩn bị.' },
    { id: 'silence', note: 'Cú cắt từ tiếng ồn sang im lặng hay ngược lại là một trong những dạng smash cut mạnh nhất.' },
    { id: 'contrapuntal-sound', note: 'Smash cut âm thanh thường dựa vào một âm thanh trái ngược hẳn với không khí của hình.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book' },
    { title: 'Smash cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Smash_cut' },
  ],
} satisfies Technique;
