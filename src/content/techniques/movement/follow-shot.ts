import type { Technique } from '../../types';

export default {
  id: 'follow-shot',
  category: 'movement',
  name: 'Follow Shot',
  nameVi: 'Cú máy bám theo',
  aliases: ['Following shot', 'Leading shot', 'Bám lưng', 'Theo chân'],
  tagline: 'Máy dính sau gáy hoặc lùi trước mặt nhân vật ở một khoảng cách không đổi, họ đi đâu máy theo đó.',
  definition:
    'Follow shot là cú máy di chuyển cùng một chủ thể đang chuyển động, giữ khoảng cách và cỡ cảnh gần như không đổi, sao cho nhân vật luôn ở vị trí ổn định trong khung còn bối cảnh trôi qua. Máy có thể đi phía sau, nhìn qua vai hay gáy nhân vật; đi phía trước và lùi dần, nhìn vào mặt họ (leading shot); hoặc đi song song bên cạnh. Phương tiện có thể là dolly, Steadicam, máy cầm tay, xe hay drone.\n\nFollow shot là một dạng cụ thể của [[tracking-shot]]: tracking là mọi chuyển động máy trên mặt phẳng, còn follow shot được định nghĩa bởi việc khoá vào một chủ thể và để họ dẫn đường. Khác với [[point-of-view]], khán giả không nhìn bằng mắt nhân vật mà nhìn nhân vật từ rất gần, như một người đồng hành vô hình. Khi máy đi sau lưng, khán giả thấy điều nhân vật sắp đối diện cùng lúc với họ, nhưng không đọc được rõ phản ứng trên gương mặt.',
  purpose: [
    'Tạo sự đồng hành: khán giả đi cùng nhân vật từng bước, chia sẻ hành trình và nhịp sống của họ.',
    'Giữ bí ẩn và hồi hộp: máy sau gáy cho thấy không gian phía trước cùng lúc với nhân vật, không ai biết điều gì chờ ở góc rẽ.',
    'Nhấn quyết tâm hoặc áp lực: nhân vật lao về phía trước, máy bám không rời, gợi một người bị dồn ép hoặc đang theo đuổi mục tiêu.',
    'Cho thấy quan hệ giữa nhân vật và không gian: đi qua hành lang, chiến hào, nhà máy, khán giả hiểu thế giới bao quanh họ.',
    'Tạo sự quan sát gần gũi: phong cách của phim hiện thực, máy theo nhân vật mà không giải thích, không can thiệp.',
  ],
  whenToUse: [
    'Nhân vật bước vào một không gian quan trọng: sàn đấu, chiến trường, hộp đêm, nơi làm việc.',
    'Cảnh rượt đuổi hoặc chạy trốn cần bám sát nhân vật.',
    'Phim hiện thực xã hội muốn quan sát đời sống thường ngày của nhân vật một cách liên tục.',
    'Cảnh mở đầu giới thiệu nhân vật qua cách họ di chuyển trong thế giới của mình.',
    'Không nên giữ máy sau lưng quá lâu khi khán giả cần đọc cảm xúc trên mặt nhân vật.',
  ],
  howTo: [
    'Chọn vị trí: sau lưng (mạnh về hồi hộp, đồng hành), trước mặt lùi dần (mạnh về cảm xúc, quyết tâm), bên cạnh (nhấn không gian trôi qua).',
    'Chọn phương tiện: Steadicam hoặc gimbal cho đường đi phức tạp; dolly trên ray cho đường thẳng chính xác; cầm tay cho chất hiện thực; xe hoặc drone cho tốc độ cao.',
    'Giữ khoảng cách 1–3 m với ống 25–40mm. Ống rộng sát lưng nhân vật tạo cảm giác ở ngay sau họ; ống dài từ xa làm phẳng không gian và gợi cảm giác bị theo dõi.',
    'Đặt nhân vật ổn định trong khung, thường ở chính giữa hoặc trên đường một phần ba, lấy đầu và vai làm mốc; người quay giữ nhịp bước khớp với diễn viên.',
    'Lên lộ trình và mốc dừng: đường đi, cửa cần mở, người qua lại, chỗ nhân vật quay lại hay dừng để máy vòng ra trước.',
    'Với leading shot, cần một grip dẫn đường cho người quay đi lùi; tập để diễn viên giữ tốc độ đều, không dồn sát máy.',
    'Phương án ít tiền: cầm tay với ống rộng, bước bằng gót chân; hoặc ngồi trên xe lăn, xe đẩy được kéo trước diễn viên.',
  ],
  pitfalls: [
    'Sau gáy quá lâu: khán giả mất kết nối với cảm xúc nhân vật. Xen những khoảnh khắc nhân vật quay đầu hoặc máy vòng ra trước.',
    'Khoảng cách dao động thất thường vì người quay không giữ được nhịp; tập với diễn viên và thống nhất tốc độ đi.',
    'Đường đi không có mục đích: theo nhân vật qua những không gian vô nghĩa chỉ làm cảnh dài thêm.',
    'Rung, nảy dọc khi chạy với Steadicam hoặc gimbal; dùng xe điện, xe quay hoặc drone cho tốc độ cao.',
  ],
  specs: [
    { label: 'Cự ly', value: '1–3 m tới nhân vật' },
    { label: 'Ống kính', value: '25–40mm' },
    { label: 'Thiết bị', value: 'Steadicam, gimbal, dolly, cầm tay, xe hoặc drone' },
    { label: 'Vị trí máy', value: 'Sau lưng, trước mặt (đi lùi) hoặc song song' },
  ],
  variants: [
    {
      name: 'Bám sau lưng',
      text: 'Máy sau gáy hoặc qua vai nhân vật, khán giả thấy không gian phía trước cùng lúc với họ. Công thức quen thuộc của anh em Dardenne và Gus Van Sant.',
    },
    {
      name: 'Leading shot',
      text: 'Máy đi lùi trước mặt nhân vật, giữ gương mặt họ trong khung; mạnh về cảm xúc và quyết tâm, như cảnh Dax đi dọc chiến hào trong Paths of Glory.',
    },
    {
      name: 'Bám song song',
      text: 'Máy đi ngang bên cạnh, bối cảnh trôi qua như phông nền; hay dùng cho cảnh chạy hoặc vừa đi vừa trò chuyện.',
    },
    {
      name: 'Bám từ xa',
      text: 'Máy theo nhân vật ở cự ly lớn bằng ống dài hoặc drone, gợi cảm giác có ai đó đang theo dõi họ.',
    },
  ],
  examples: [
    {
      film: 'Paths of Glory',
      year: 1957,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: Georg Krause',
      scene:
        'Đại tá Dax đi dọc chiến hào trước giờ tấn công. Máy lùi trước mặt ông, giữ ông ở giữa khung trong khi binh lính mệt mỏi, đất bùn và tiếng pháo nổ trôi qua hai bên.',
      why: 'Chuyển động lùi đều đặn cho thấy Dax như một người không thể dừng lại, bị cuốn vào cỗ máy chiến tranh. Hai bên chiến hào là những gương mặt mà ông sắp phải đưa vào cõi chết.',
    },
    {
      film: 'Rosetta',
      year: 1999,
      director: 'Jean-Pierre Dardenne, Luc Dardenne',
      craft: 'Quay phim: Alain Marcoen',
      scene:
        'Mở đầu: Rosetta bị đuổi việc, lao qua các hành lang và cửa của nhà máy, giằng co với quản đốc. Máy cầm tay bám sát sau gáy cô, gần như không bao giờ rời.',
      why: 'Khán giả bị giữ sát cơ thể giận dữ của Rosetta mà không có khoảng lùi để phán xét. Phim đoạt Cành cọ vàng tại Cannes 1999 và biến kiểu quay bám lưng thành chữ ký của anh em Dardenne.',
    },
    {
      film: 'Elephant',
      year: 2003,
      director: 'Gus Van Sant',
      craft: 'Quay phim: Harris Savides',
      scene:
        'Máy Steadicam theo sau lưng từng học sinh qua các hành lang dài của trường trong một ngày tưởng như bình thường; các lộ trình giao nhau và được lặp lại từ những góc khác nhau.',
      why: 'Những cú bám lưng kéo dài, lặng lẽ tạo cảm giác thường nhật đến đáng sợ trước thảm kịch. Khán giả đi theo nhân vật mà không đọc được suy nghĩ của họ, đúng với sự bất lực trước câu hỏi vì sao bạo lực xảy ra.',
    },
    {
      film: 'The Wrestler',
      year: 2008,
      director: 'Darren Aronofsky',
      craft: 'Quay phim: Maryse Alberti',
      scene:
        'Randy "The Ram" đi qua hành lang hậu trường ra sàn đấu, và trong một cảnh khác đi qua lối sau của siêu thị tới quầy bán thịt nguội, trong khi tiếng đám đông hò reo vang lên rồi tắt lịm đúng lúc ông bước ra quầy. Máy theo sát lưng ông ở cả hai lần.',
      why: 'Cùng một cách quay cho sàn đấu và quầy thịt nguội khiến khán giả thấy cả hào quang đã qua lẫn sự sa sút hiện tại của nhân vật. Lối bám lưng gợi rõ phong cách của anh em Dardenne.',
    },
    {
      film: 'Son of Saul',
      year: 2015,
      director: 'László Nemes',
      craft: 'Quay phim: Mátyás Erdély',
      scene:
        'Saul, một tù nhân trong đội Sonderkommando ở Auschwitz, đi qua phòng thay đồ, phòng hơi ngạt và lò thiêu. Máy bám sát vai và gáy anh trong khung hình hẹp gần vuông, mọi thứ xung quanh nằm ngoài vùng nét.',
      why: 'Bám theo một người mà không cho thấy rõ những gì anh thấy, phim tránh biến tội ác thành cảnh tượng. Khán giả chủ yếu nghe và thoáng thấy, sự kinh hoàng nằm ở rìa khung hình.',
    },
  ],
  history:
    'Máy quay đi theo một người đang di chuyển xuất hiện ngay khi máy rời khỏi chân cố định. Thời phim câm, máy được đặt trên xe, tàu hoặc các bệ có bánh để theo nhân vật; F. W. Murnau và quay phim Karl Freund cho máy chuyển động tự do trong The Last Laugh (1924). Ở Hollywood cổ điển, dolly và ray cho phép những cú máy lùi trước mặt diễn viên đang vừa đi vừa nói, trở thành thủ pháp tiêu chuẩn của dàn cảnh. [[stanley-kubrick|Kubrick]] dùng dolly lùi dọc chiến hào trong Paths of Glory (1957), một trong những leading shot nổi tiếng nhất.\n\nMáy cầm tay nhẹ của thập niên 1960 và phong trào [[cinema-verite]] biến cú bám theo thành ngôn ngữ của quan sát: người quay đi theo chính trị gia, ca sĩ, người lao động trong đời thực. Steadicam (1975) mang lại sự liền mạch cho những cú bám theo dài, như cảnh Jake LaMotta đi từ phòng thay đồ ra sàn đấu trong Raging Bull (1980) hay Copacabana trong Goodfellas (1990).\n\nCuối thập niên 1990, anh em Dardenne với Rosetta (1999) định hình kiểu bám sau gáy cầm tay, gần như dính vào nhân vật, rồi lan rộng trong phim hiện thực xã hội châu Âu và phim độc lập Mỹ, từ Elephant (2003) tới The Wrestler (2008). Son of Saul (2015) đẩy nguyên lý này tới cực hạn, bám vào một người suốt cả phim. Ngày nay gimbal và drone khiến follow shot trở thành một trong những cú máy phổ biến nhất, từ phim truyện tới vlog.',
  milestones: [
    { year: '1924', text: 'The Last Laugh giải phóng máy khỏi chân cố định, mở đường cho những cú máy di chuyển theo nhân vật.' },
    { year: '1957', text: 'Paths of Glory dùng dolly lùi dọc chiến hào, một leading shot kinh điển.' },
    { year: '1960s', text: 'Máy cầm tay nhẹ và cinéma vérité biến cú bám theo thành ngôn ngữ quan sát tài liệu.' },
    { year: '1980', text: 'Raging Bull theo LaMotta từ phòng thay đồ ra sàn đấu bằng Steadicam.' },
    { year: '1999', text: 'Rosetta của anh em Dardenne định hình phong cách bám sau gáy cầm tay.' },
    { year: '2015', text: 'Son of Saul bám sát một nhân vật suốt cả phim với khung hẹp và vùng nét nông.' },
  ],
  artistry:
    'Follow shot đặt ra một câu hỏi đạo đức tinh tế: máy đứng ở đâu so với nhân vật. Khi đi sau lưng, nó từ chối cho khán giả đọc gương mặt, và vì thế từ chối phán xét; nó chỉ cho thấy người này đang đi về đâu, mang bao nhiêu sức nặng trên vai. Anh em Dardenne biến điều đó thành phương pháp: máy là một người đồng hành kiên nhẫn, không giải thích, không thương hại. Son of Saul dùng cùng nguyên lý để kể về Auschwitz mà không biến nó thành cảnh tượng.\n\nNhưng khi trở thành phong cách phổ biến, cú bám sau gáy dễ thành công thức của "phim nghệ thuật", một dấu hiệu hiện thực có sẵn thay vì lựa chọn có lý do. Leading shot lùi trước mặt nhân vật cũng dễ thành sáo trên truyền hình, nơi nhân vật vừa đi vừa nói không ngừng. Follow shot hay nhất luôn làm rõ quan hệ: ai dẫn, ai theo, và khán giả được phép biết bao nhiêu về người họ đang đi cùng.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['intimacy', 'tension', 'realism', 'subjectivity'],
  related: [
    { id: 'tracking-shot', note: 'Khái niệm rộng hơn, mọi chuyển động máy trên mặt phẳng; follow shot là tracking khoá vào một chủ thể.' },
    { id: 'steadicam', note: 'Phương tiện phổ biến nhất cho cú bám theo qua nhiều không gian.' },
    { id: 'handheld', note: 'Bám theo cầm tay là chữ ký của anh em Dardenne và phim hiện thực xã hội.' },
    { id: 'point-of-view', note: 'POV nhìn bằng mắt nhân vật; follow shot nhìn nhân vật từ sau lưng hoặc trước mặt.' },
    { id: 'over-the-shoulder', note: 'Bám sau lưng thường dùng khung qua vai để khán giả thấy cả nhân vật lẫn hướng nhìn của họ.' },
    { id: 'long-take', note: 'Cú bám theo thường kéo dài thành long take khi nhân vật đi qua nhiều không gian.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: `The Filmmaker's Eye`, author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Tracking shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Tracking_shot' },
  ],
} satisfies Technique;
