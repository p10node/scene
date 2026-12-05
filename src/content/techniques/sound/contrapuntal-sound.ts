import type { Technique } from '../../types';

export default {
  id: 'contrapuntal-sound',
  category: 'sound',
  name: 'Contrapuntal Sound',
  nameVi: 'Âm thanh đối vị',
  aliases: ['Audiovisual counterpoint', 'Sound counterpoint', 'Anempathetic sound', 'Ironic music', 'Âm thanh tương phản', 'Nhạc mỉa mai'],
  tagline: 'Một bản nhạc vui tươi vang lên trong lúc bạo lực diễn ra: âm thanh đi ngược hình ảnh để khán giả rùng mình vì độ vênh.',
  definition:
    'Âm thanh đối vị (contrapuntal sound) là âm thanh, thường là nhạc, mang cảm xúc hoặc ý nghĩa trái ngược với hình ảnh nó đi kèm: một ca khúc ngọt ngào trên cảnh tra tấn, một bài hát hoài niệm trên cảnh tận thế, một bài thánh ca trên cảnh ám sát. Thay vì nhân đôi cảm xúc của cảnh như nhạc nền thông thường, âm thanh và hình kéo về hai hướng, và nghĩa của cảnh nằm ở khoảng vênh giữa chúng.\n\nThuật ngữ mượn từ đối âm trong âm nhạc, nơi hai giai điệu độc lập chạy song song. Michel Chion gọi một dạng gần với nó là âm thanh "phi đồng cảm" (anempathetic): âm nhạc hay tiếng động dửng dưng tiếp tục chảy như không hề biết đến bi kịch trên màn hình. Âm thanh đối vị có thể là [[diegetic-sound|nội cảnh]], như bài hát trên radio trong phòng tra tấn, hoặc [[non-diegetic-sound|ngoài truyện]], như nhạc nền người làm phim chọn để bình luận.',
  purpose: [
    'Gây sốc bằng độ vênh: khi tai nghe vui mà mắt thấy kinh hoàng, khán giả không thể ổn định cảm xúc, và bạo lực trở nên khó chịu hơn bất kỳ bản nhạc kinh dị nào.',
    'Mỉa mai và bình luận: âm nhạc biến thành lời phê phán của người kể, chỉ ra sự giả dối, tàn nhẫn hay phi lý của hành động trên màn ảnh.',
    'Diễn tả sự thờ ơ của thế giới: bài hát trên radio vẫn vui khi nhân vật đau khổ, cho thấy cuộc đời không dừng lại vì bi kịch cá nhân.',
    'Phơi bày tâm lý nhân vật: kẻ phạm tội hát hay nhảy theo nhạc trong lúc làm điều ác cho thấy sự bệnh hoạn hoặc khoái cảm của hắn.',
    'Khắc sâu ký ức: sự kết hợp bất ngờ giữa nhạc và hình dễ nhớ đến mức bài hát mang nghĩa mới vĩnh viễn với khán giả.',
  ],
  whenToUse: [
    'Cảnh bạo lực mà bạn muốn khán giả thấy ghê sợ thay vì phấn khích.',
    'Phim châm biếm chính trị, chiến tranh, nơi nhạc lạc quan phơi bày sự phi lý của quyền lực.',
    'Khoảnh khắc mất mát giữa không khí lễ hội, tiệc tùng, khi cuộc sống vẫn tiếp diễn quanh nhân vật.',
    'Xây dựng phản diện có khoái cảm với tội ác qua bài hát hắn yêu thích.',
    'Không nên dùng chỉ để trông sành điệu: nếu độ vênh không mang nghĩa, nó thành mánh khoé quen thuộc của phim tội phạm hậu Tarantino.',
  ],
  howTo: [
    'Xác định nghĩa của độ vênh trước khi chọn nhạc: mỉa mai ai, phơi bày điều gì, hay chỉ là sự dửng dưng của thế giới. Nghĩa quyết định nhạc nên nằm trong truyện hay ngoài truyện.',
    'Nếu nhạc nằm trong truyện, đặt nguồn phát ngay từ kịch bản và phân cảnh (radio, máy hát, ban nhạc), quay với playback để diễn viên phản ứng hoặc nhảy theo, rồi tắt nhạc khi có thoại để thu tiếng sạch.',
    'Xin giấy phép sớm: ca khúc có sẵn cần cả sync license (quyền tác phẩm) và master license (quyền bản ghi). Chuẩn bị phương án thay thế nếu chi phí quá cao.',
    'Ở bàn dựng, để nhạc chạy liên tục theo nhịp riêng thay vì cắt theo hành động; chính sự dửng dưng của nhạc tạo ra đối vị. Tránh để phách nhạc trùng các cú đánh, vốn biến cảnh thành màn trình diễn.',
    'Ở phòng mix, giữ nhạc nội cảnh nghe như phát từ thiết bị (lọc dải tần, đặt đúng vị trí, có vang phòng), và quyết định để tiếng động của bạo lực lẫn vào hay bị nhạc lấn át.',
    'Tính điểm dừng: cắt nhạc đột ngột, để lại im lặng hoặc tiếng động trần trụi, thường là cú đánh cuối cùng của một cảnh đối vị.',
    'Ít tiền: nhạc cổ điển thuộc phạm vi công cộng chỉ cần tự thu hoặc mua quyền bản ghi; hoặc nhờ nhạc sĩ viết một bản nhạc vui mang phong cách thời đại.',
  ],
  pitfalls: [
    'Đối vị vô nghĩa: chọn bài hát vui chỉ vì nó lạ tai, không gắn với nhân vật hay chủ đề, khiến khán giả thấy người làm phim đang khoe.',
    'Cắt hình theo phách nhạc như video ca nhạc làm bạo lực trở nên đẹp và hấp dẫn, ngược với ý định phê phán.',
    'Chọn bài hát đã gắn với một cảnh kinh điển: khán giả nghĩ tới phim kia thay vì phim của bạn.',
    'Lạm dụng: dùng đối vị liên tục suốt phim làm mất sức nặng; một hoặc hai lần ở khoảnh khắc then chốt mạnh hơn nhiều.',
  ],
  specs: [
    { label: 'Nguồn nhạc', value: 'Nội cảnh (radio, máy hát) hoặc nhạc nền tuyển chọn' },
    { label: 'Giấy phép ca khúc', value: 'Sync license và master license' },
    { label: 'Cách dựng', value: 'Nhạc chạy theo nhịp riêng, không cắt theo hành động' },
    { label: 'Kết cảnh', value: 'Thường dừng nhạc đột ngột, để lại im lặng' },
  ],
  variants: [
    {
      name: 'Đối vị nội cảnh',
      text: 'Nhạc phát từ trong truyện, nhân vật nghe và đôi khi hát theo. Gợi sự thờ ơ của thế giới hoặc khoái cảm của kẻ phạm tội.',
    },
    {
      name: 'Đối vị ngoài truyện',
      text: 'Nhạc nền do người làm phim chọn để bình luận, mỉa mai, như một bài hát hoài niệm vang lên trên cảnh tận thế.',
    },
    {
      name: 'Âm thanh phi đồng cảm',
      text: 'Nhạc hoặc tiếng động máy móc tiếp tục đều đặn, dửng dưng trước bi kịch, như tiếng vòi sen vẫn chảy sau vụ giết người trong Psycho mà Chion phân tích.',
    },
    {
      name: 'Đối vị thiêng liêng',
      text: 'Thánh ca, nhạc nhà thờ, nghi lễ tôn giáo đặt trên hành động tội lỗi, đối lập giữa sự thiêng liêng và bạo lực.',
    },
  ],
  examples: [
    {
      film: 'Drunken Angel',
      year: 1948,
      director: 'Akira Kurosawa',
      craft: 'Nhạc: Fumio Hayasaka',
      scene:
        'Gã yakuza Matsunaga, mắc bệnh lao và đang mất dần quyền lực, lang thang trong khu chợ đen. Từ loa phát thanh vang lên bản "Cuckoo Waltz" vui nhộn, tương phản gay gắt với tâm trạng tuyệt vọng của hắn.',
      why: 'Kurosawa kể trong tự truyện rằng ý tưởng đến từ một trải nghiệm riêng: nghe nhạc vui giữa lúc đau buồn khiến nỗi buồn nặng thêm. Bản valse dửng dưng làm sự cô độc của nhân vật tàn nhẫn hơn bất kỳ bản nhạc buồn nào.',
    },
    {
      film: 'Dr. Strangelove',
      year: 1964,
      director: 'Stanley Kubrick',
      scene:
        'Kết phim, hàng loạt vụ nổ hạt nhân nối tiếp nhau trong những đám mây hình nấm, trên nền giọng hát Vera Lynn ngân nga "We\'ll Meet Again", bài hát thời Thế chiến II về lời hẹn đoàn tụ.',
      why: 'Lời hẹn gặp lại ngọt ngào đặt trên cảnh nhân loại tự huỷ diệt là đỉnh cao mỉa mai của bộ phim. Bài hát hoài niệm biến tận thế thành một trò đùa đen tối, đúng giọng châm biếm của Kubrick.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      scene:
        'Michael Corleone làm cha đỡ đầu trong lễ rửa tội cho cháu, lặp lại lời từ bỏ Satan giữa tiếng đàn organ nhà thờ. Phim dựng song song với loạt vụ ám sát những thủ lĩnh gia đình đối địch do Michael ra lệnh.',
      why: 'Âm thanh nghi lễ thiêng liêng chạy liền qua các cảnh giết người, biến lời thề trước Chúa thành lời nói dối lớn nhất của nhân vật. Đối vị giữa thánh lễ và máu đánh dấu khoảnh khắc Michael trở thành Bố già thật sự.',
    },
    {
      film: 'Reservoir Dogs',
      year: 1992,
      director: 'Quentin Tarantino',
      scene:
        'Mr. Blonde bật radio, bài "Stuck in the Middle with You" của Stealers Wheel vang lên, và hắn vừa nhún nhảy theo nhạc vừa tra tấn viên cảnh sát bị trói trên ghế.',
      why: 'Bài hát nội cảnh do chính kẻ tra tấn chọn cho thấy hắn khoái trá với bạo lực. Máy quay lảng đi đúng lúc tàn nhẫn nhất, chỉ để lại nhạc pop vui tai, khiến khán giả tự tưởng tượng điều không được thấy và càng thêm khó chịu.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Nhạc: Jung Jae-il',
      scene:
        'Gia đình Ki-taek dàn dựng một kế hoạch tỉ mỉ để bà giúp việc nhà Park bị đuổi, lợi dụng chứng dị ứng lông đào của bà. Cả trường đoạn trơn tru được dựng trên một bản nhạc phong cách baroque trang trọng.',
      why: 'Âm nhạc trang nghiêm, cổ điển khoác lên một mưu mẹo nhỏ nhen vẻ hoành tráng của một chiến dịch quân sự. Độ vênh vừa gây cười vừa báo trước rằng sự leo thang này sẽ không kết thúc êm đẹp.',
    },
  ],
  history:
    'Ngay khi phim có tiếng ra đời, các nhà làm phim [[soviet-montage|Xô viết]] đã lo ngại rằng âm thanh đồng bộ sẽ biến điện ảnh thành sân khấu ghi hình. Năm 1928, [[sergei-eisenstein|Sergei Eisenstein]], Vsevolod Pudovkin và Grigori Alexandrov ký một tuyên ngôn về phim có tiếng, cho rằng âm thanh chỉ mở ra khả năng nghệ thuật mới khi được dùng không đồng bộ, như một tuyến đối vị với hình ảnh. Pudovkin sau đó thử nghiệm ý tưởng này trong Deserter (1933).\n\nTrong thực hành, đối vị trở thành công cụ quen thuộc của nhiều nền điện ảnh. [[akira-kurosawa|Kurosawa]] cùng nhà soạn nhạc Fumio Hayasaka đặt nhạc vui ngược tâm trạng nhân vật trong Drunken Angel (1948). [[stanley-kubrick|Stanley Kubrick]] biến nó thành chữ ký với Dr. Strangelove (1964) và A Clockwork Orange (1971), nơi Alex vừa hát "Singin\' in the Rain" vừa hành hung một gia đình.\n\nTừ thập niên 1970, ca khúc pop có sẵn trở thành nguồn đối vị chính. Thế hệ [[new-hollywood]] đặt nhạc rock và nhạc pop lên cảnh bạo lực, còn Quentin Tarantino với Reservoir Dogs (1992) biến nhạc pop thập niên 1970 trên cảnh tra tấn thành một mô-típ được bắt chước rộng rãi. Michel Chion hệ thống hoá các trường hợp này dưới khái niệm âm thanh phi đồng cảm, và ngày nay đối vị đã thành một phần ngữ pháp quen thuộc của phim tội phạm, phim chiến tranh và phim châm biếm.',
  milestones: [
    { year: '1928', text: 'Eisenstein, Pudovkin và Alexandrov ký tuyên ngôn về phim có tiếng, đề cao lối dùng âm thanh đối vị với hình.' },
    { year: '1948', text: 'Drunken Angel của Kurosawa đặt bản Cuckoo Waltz vui nhộn trên cảnh nhân vật tuyệt vọng.' },
    { year: '1964', text: 'Dr. Strangelove khép phim bằng bài hát We\'ll Meet Again trên loạt vụ nổ hạt nhân.' },
    { year: '1972', text: 'Lễ rửa tội trong The Godfather được dựng song song với các vụ ám sát, nghi lễ thiêng liêng đối vị với bạo lực.' },
    { year: '1992', text: 'Reservoir Dogs biến nhạc pop vui tai trên cảnh tra tấn thành mô-típ được bắt chước rộng rãi.' },
  ],
  artistry:
    'Âm thanh đối vị là một trong những bằng chứng rõ nhất cho tham vọng của trường phái montage: nghĩa không nằm trong từng thành phần mà sinh ra từ va chạm giữa chúng. Khi thành công, nó tạo ra những cảnh không thể quên và thay đổi vĩnh viễn cách khán giả nghe một bài hát: rất khó nghe "Singin\' in the Rain" hay "Stuck in the Middle with You" mà không nghĩ tới Kubrick và Tarantino.\n\nNhưng sau Reservoir Dogs, nhạc pop vui tai trên cảnh bạo lực đã thành sáo ngữ của cả một thế hệ phim tội phạm, nơi bài hát chỉ để tỏ ra sành điệu. Giới phê bình cũng chỉ ra một nghịch lý: đối vị có thể khiến bạo lực trở nên hấp dẫn và đáng xem lại, ngược với ý định phê phán. Những lần dùng thuyết phục nhất, như lễ rửa tội trong The Godfather hay bản valse trong Drunken Angel, gắn độ vênh với nội tâm nhân vật và chủ đề tác phẩm chứ không chỉ với hiệu ứng.',
  ratings: { difficulty: 3, impact: 5, ubiquity: 3, cost: 3 },
  moods: ['unease', 'dread', 'comedy', 'tension'],
  related: [
    { id: 'diegetic-sound', note: 'Đối vị nội cảnh thường mạnh hơn vì bài hát thuộc thế giới truyện, nghe như chính thế giới đang dửng dưng.' },
    { id: 'non-diegetic-sound', note: 'Nhạc nền thường nhân đôi cảm xúc; âm thanh đối vị là khi nhạc nền đi ngược lại.' },
    { id: 'montage', note: 'Đối vị âm thanh mở rộng lý thuyết montage Xô viết: nghĩa sinh ra từ va chạm giữa các thành phần.' },
    { id: 'cross-cutting', note: 'Âm thanh liên tục chạy qua các tuyến dựng song song, như lễ rửa tội trong The Godfather, tạo đối vị kéo dài.' },
    { id: 'silence', note: 'Cảnh đối vị thường kết bằng việc cắt nhạc đột ngột, để lại im lặng.' },
    { id: 'leitmotif', note: 'Một chủ đề quen thuộc trở lại trong hoàn cảnh trái ngược cũng tạo hiệu ứng đối vị.' },
  ],
  references: [
    { title: 'Film Form', author: 'Sergei Eisenstein', kind: 'book', note: 'Gồm các tiểu luận về montage và tuyên ngôn về phim có tiếng.' },
    { title: 'Audio-Vision: Sound on Screen', author: 'Michel Chion', kind: 'book', note: 'Khái niệm âm thanh phi đồng cảm.' },
    { title: 'Something Like an Autobiography', author: 'Akira Kurosawa', year: 1982, kind: 'book' },
    { title: 'Soviet montage theory', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Soviet_montage_theory' },
  ],
} satisfies Technique;
