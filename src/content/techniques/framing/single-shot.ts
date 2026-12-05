import type { Technique } from '../../types';

export default {
  id: 'single-shot',
  category: 'framing',
  name: 'Single Shot',
  nameVi: 'Cảnh đơn',
  aliases: ['Single', 'Clean single', 'Dirty single', 'Cảnh một người', 'One-shot'],
  tagline: 'Chỉ một người trong khung: mọi sự chú ý, và mọi sức nặng của cảnh, dồn lên một gương mặt.',
  definition:
    'Single shot (cảnh đơn) là khung hình chỉ lấy một nhân vật làm chủ thể, ở bất kỳ cỡ cảnh nào từ [[medium-shot|trung cảnh]] đến [[close-up|cận cảnh]]. Trong một cảnh thoại, single là lớp coverage chặt nhất: sau master và two-shot, mỗi diễn viên được quay riêng một lượt để người dựng có thể chọn chính xác ai chiếm màn ảnh ở từng câu thoại, từng cái chớp mắt.\n\nCó hai dạng. Clean single là khung sạch, không dính bất kỳ phần cơ thể nào của bạn diễn. Dirty single để lọt một mảng vai, tóc hay bàn tay mờ của người đối diện ở mép khung, nhưng mảng đó nhỏ và nhòe hơn nhiều so với [[over-the-shoulder]]. Khác với [[two-shot]], single không cho thấy quan hệ giữa hai người trong cùng một không gian, mà buộc khán giả tự ráp quan hệ đó qua hướng nhìn và cú cắt.',
  purpose: [
    'Dồn sự chú ý: không còn ai khác để nhìn, khán giả đọc được từng chuyển động nhỏ trên mặt diễn viên, kể cả khi họ im lặng.',
    'Tách nhân vật khỏi nhau: hai người ngồi cùng bàn nhưng mỗi người một khung sạch tạo cảm giác họ không còn chung một thế giới.',
    'Trao quyền cho người dựng: single cho phép cắt bỏ câu thoại, đổi nhịp, ghép lượt diễn tốt nhất của từng người mà không lo sai khớp.',
    'Định điểm nhìn của cảnh: nhân vật được nhiều single hơn, chặt hơn, sát trục ống kính hơn là người mà khán giả đứng về phía.',
    'Tạo bậc thang cảm xúc: giữ cảnh ở two-shot hoặc dirty single rồi mới chuyển sang clean single khi câu chuyện chạm điểm quan trọng nhất.',
  ],
  whenToUse: [
    'Khoảnh khắc quyết định, thú nhận, tin dữ: lúc điều quan trọng diễn ra bên trong một người chứ không phải giữa hai người.',
    'Cảnh thoại mà hai nhân vật đang xa nhau về cảm xúc: dùng clean single cho cả hai để khung hình tự nói về khoảng cách.',
    'Dùng dirty single khi muốn giữ sự gắn kết, hơi ấm hoặc sức ép của người đối diện mà vẫn tập trung vào một gương mặt.',
    'Phỏng vấn tài liệu và độc thoại: một người, một khung, không gì chen vào.',
    'Không nên quay cả cảnh bằng single chặt nếu không gian và vị trí các nhân vật chưa được giới thiệu; khán giả sẽ mất phương hướng.',
  ],
  howTo: [
    'Quay master và two-shot trước để chốt blocking, vị trí tay, hướng nhìn. Single quay sau cùng, khi diễn viên đã thuộc nhịp cảnh.',
    'Chọn tiêu cự 50–100mm (Super 35). Ống 85mm ở khoảng 1,5–2 m cho cận cảnh ít méo, nền mềm; ống 35–40mm đặt gần 0,8–1 m cho cảm giác thân mật, hơi xâm lấn.',
    'Đặt máy ngang tầm mắt diễn viên và sát trục hướng nhìn: bạn diễn đứng ngay cạnh matte box để ánh mắt chỉ lệch ống kính vài độ. Ánh mắt càng sát trục, khán giả càng thấy gần.',
    'Quyết định clean hay dirty rồi giữ nhất quán cho cả hai phía. Dirty single cần bạn diễn ngồi đúng chỗ, lấn 10–15% bề ngang khung, hoàn toàn ngoài vùng nét.',
    'Khớp hai single đối nhau: cùng tiêu cự, cùng khoảng cách, cùng độ cao, góc lệch trục đối xứng. Ghi lại số đo ngay tại hiện trường.',
    'Chừa lead room về phía nhân vật nhìn và giữ headroom ổn định giữa các cỡ cảnh.',
    'Bạn diễn phải đứng diễn thật ngoài khung, không để diễn viên nhìn vào miếng băng dính. Ít tiền, một máy: quay hết phía có ánh sáng khó trước rồi mới xoay máy.',
  ],
  pitfalls: [
    'Hai single không khớp cỡ và góc: người to người nhỏ, người nhìn sát trục người nhìn lệch xa, cảnh thoại cắt qua lại bị khập khiễng.',
    'Dirty nửa vời: mảng vai lúc có lúc không giữa các lượt quay vì bạn diễn xê dịch, người dựng không thể cắt xen.',
    'Lạm dụng single chặt từ đầu cảnh, đến cao trào không còn cỡ nào chặt hơn để leo thang.',
    'Sai hướng nhìn do vượt trục: hai nhân vật cùng nhìn về một phía màn ảnh, trông như không nói với nhau. Kiểm tra [[180-degree-rule|quy tắc 180 độ]] trước khi dời máy.',
  ],
  specs: [
    { label: 'Ống kính', value: '50–100mm (Super 35); 85mm là lựa chọn kinh điển cho cận cảnh' },
    { label: 'Khoảng cách máy', value: '1–2,5 m tuỳ tiêu cự và cỡ cảnh' },
    { label: 'Độ cao máy', value: 'Ngang tầm mắt diễn viên, lệch trục hướng nhìn 5–20 độ' },
    { label: 'Phần lấn của dirty single', value: 'Khoảng 10–15% bề ngang khung, ngoài vùng nét' },
    { label: 'Thứ tự quay', value: 'Master, two-shot, OTS, rồi single' },
  ],
  variants: [
    {
      name: 'Clean single',
      text: 'Khung sạch, chỉ một người. Cho cảm giác tách biệt, tập trung, đôi khi lạnh. Dễ dựng nhất vì không có chi tiết nào của bạn diễn cần khớp.',
    },
    {
      name: 'Dirty single',
      text: 'Một mảng vai, gáy hoặc tóc của người đối diện nhòe ở mép khung. Giữ được sự hiện diện của người kia và chiều sâu tiền cảnh, nhưng đòi hỏi khớp vị trí qua từng lượt quay.',
    },
    {
      name: 'Single trực diện',
      text: 'Máy đặt gần như ngay trên trục hướng nhìn, nhân vật nhìn sát hoặc thẳng ống kính. Ozu và Jonathan Demme dùng kiểu này để đặt khán giả vào chỗ người nghe.',
    },
    {
      name: 'Single trong cú máy dài',
      text: 'Không cắt sang ai khác: máy ở lại với một người suốt cả đoạn độc thoại hay bài hát, để diễn xuất diễn ra trọn vẹn theo thời gian thực.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Quay phim: Rudolph Maté',
      scene:
        'Phiên toà xử Jeanne gần như chỉ gồm các cận cảnh đơn: gương mặt Renée Falconetti không trang điểm trên nền tường trắng, xen với từng gương mặt quan toà quay từ dưới lên.',
      why: 'Dreyer không cho Jeanne và các quan toà chung khung, nên cô hoàn toàn đơn độc trước họ. Bộ phim là minh chứng sớm rằng một chuỗi single có thể gánh cả một tác phẩm.',
    },
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujiro Ozu',
      craft: 'Quay phim: Yuharu Atsuta',
      scene:
        'Trong các cảnh trò chuyện giữa ông bà Hirayama và con cái, mỗi người nói trong một khung đơn sạch, máy đặt thấp, nhân vật nhìn gần như thẳng vào ống kính.',
      why: 'Không có vai ai chen vào tiền cảnh, mỗi câu nói thường ngày được đặt riêng ra như một bức chân dung. Khán giả ngồi vào đúng chỗ của người nghe.',
    },
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      director: 'Sergio Leone',
      craft: 'Quay phim: Tonino Delli Colli',
      scene:
        'Cuộc đấu súng tay ba ở nghĩa trang Sad Hill: sau các toàn cảnh, phim cắt luân phiên giữa single của ba người, mỗi vòng chặt hơn, từ ngang hông đến bàn tay rồi chỉ còn đôi mắt.',
      why: 'Ba người đứng chung một vòng tròn nhưng không bao giờ chung khung ở đoạn cuối. Single chặt dần cùng nhạc Morricone kéo dài vài giây thực tế thành mấy phút nghẹt thở.',
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Quay phim: Tak Fujimoto',
      scene:
        'Các cuộc gặp giữa Clarice Starling và Hannibal Lecter qua vách kính: hai clean single cận, Lecter nhìn thẳng vào ống kính, Clarice nhìn lệch đi một chút.',
      why: 'Khán giả bị Lecter soi trực diện đúng như Clarice bị soi. Chênh lệch nhỏ về hướng nhìn giữa hai single đủ nói ai đang kiểm soát cuộc trò chuyện.',
    },
    {
      film: 'Les Misérables',
      year: 2012,
      director: 'Tom Hooper',
      craft: 'Quay phim: Danny Cohen',
      scene:
        'Fantine hát I Dreamed a Dream: máy cầm tay giữ một cận cảnh đơn của Anne Hathaway gần như suốt bài, giọng hát thu trực tiếp tại hiện trường.',
      why: 'Không cắt đi đâu, không có ai khác trong khung, bài hát thành một lời tự thú không có lối thoát. Cảnh quay cũng cho thấy rủi ro của single kéo dài: mọi thứ đặt cược vào một lượt diễn.',
    },
  ],
  history:
    'Những năm đầu, phim quay cả cảnh trong một khung rộng như nhìn lên sân khấu, và việc tách riêng một người ra khỏi nhóm còn bị xem là kỳ quặc. Từ khoảng 1908 đến giữa thập niên 1910, các nhà làm phim Mỹ, nổi bật là D. W. Griffith ở hãng Biograph, dần đưa máy lại gần diễn viên và cắt vào từng người. Đến cuối thập niên 1910, lối dựng liên tục của [[classical-hollywood|Hollywood cổ điển]] đã định hình: cảnh mở bằng khung rộng rồi phân tích dần xuống các khung đơn.\n\nKhi phim có tiếng, hệ thống studio chuẩn hoá quy trình coverage: master, two-shot, qua vai, rồi single cho từng ngôi sao. Single cận còn là công cụ của hệ thống ngôi sao, nơi gương mặt diễn viên được chiếu sáng và chăm chút riêng. Năm 1953, CinemaScope tạm thời làm lung lay thói quen đó: các ống anamorphic đời đầu làm mặt người bè ra khi quay gần, nên nhiều đạo diễn giữ máy xa và xếp nhiều người trong khung rộng.\n\nTruyền hình, với màn ảnh nhỏ và lịch quay gấp, đẩy single cận lên thành cỡ cảnh mặc định. Từ thập niên 1980, điện ảnh đại chúng đi theo hướng mà David Bordwell gọi là intensified continuity: cắt nhanh hơn, khung chặt hơn, cảnh thoại dựa nhiều vào single và qua vai thay vì dàn cảnh nhiều người trong một khung.',
  milestones: [
    { year: 'khoảng 1908–1915', text: 'Phim Mỹ, đặc biệt các phim Biograph của D. W. Griffith, bắt đầu cắt từ khung rộng vào từng nhân vật riêng lẻ.' },
    { year: '1928', text: 'The Passion of Joan of Arc dựng gần như toàn bộ phiên toà bằng cận cảnh đơn.' },
    { year: '1930s–1940s', text: 'Hệ thống studio Hollywood chuẩn hoá coverage: master, two-shot, qua vai, single.' },
    { year: '1953', text: 'CinemaScope ra mắt; ống anamorphic đời đầu làm méo mặt khi quay gần khiến single cận bị hạn chế một thời gian.' },
    { year: '1950s–1960s', text: 'Truyền hình đưa single cận thành cỡ cảnh chủ lực của phim bộ và phỏng vấn.' },
    { year: '1991', text: 'The Silence of the Lambs phổ biến lại kiểu single trực diện, nhân vật nhìn thẳng ống kính trong cảnh thoại.' },
  ],
  artistry:
    'Single là đơn vị nhỏ nhất của nghệ thuật kể chuyện bằng gương mặt. Béla Balázs từng coi cận cảnh gương mặt là phát hiện riêng của điện ảnh, và những phim như The Passion of Joan of Arc cho thấy một chuỗi khung đơn có thể mang sức nặng tinh thần mà sân khấu không với tới. Chọn clean hay dirty cũng là một quyết định về nghĩa: các quay phim thường để cảnh bắt đầu bằng dirty single khi hai người còn gắn với nhau và chuyển sang clean đúng lúc quan hệ rạn vỡ.\n\nMặt trái là sự dễ dãi. Quay single cho mọi người rồi để phòng dựng quyết định là cách an toàn nhất, và cũng là lý do nhiều cảnh thoại trông giống hệt nhau: hai cái đầu nói qua lại, không gian biến mất. Bordwell phê bình xu hướng này làm nghèo nghệ thuật dàn cảnh. Những người dùng single hay nhất, như Ozu, Demme hay Leone, đều coi nó là lựa chọn có chủ ý về vị trí của khán giả, không phải phần còn lại của danh sách coverage.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['intimacy', 'isolation', 'vulnerability', 'subjectivity'],
  related: [
    { id: 'two-shot', note: 'Đối lập trực tiếp: two-shot cho thấy quan hệ trong một khung, single tách từng người ra và để cú cắt nối họ lại.' },
    { id: 'over-the-shoulder', note: 'Dirty single là bản nhẹ của qua vai: phần lấn của người đối diện nhỏ hơn và mờ hơn, trọng tâm vẫn là một người.' },
    { id: 'close-up', note: 'Cỡ cảnh hay đi cùng single nhất; single nói về số người trong khung, close-up nói về độ chặt.' },
    { id: 'shot-reverse-shot', note: 'Hai single đối nhau cắt qua lại tạo thành cấu trúc cảnh thoại cơ bản.' },
    { id: 'reaction-shot', note: 'Phần lớn cảnh phản ứng là một single của người đang nghe hoặc đang nhìn.' },
    { id: 'eyeline-match', note: 'Vì hai người không chung khung, hướng nhìn là thứ duy nhất nối hai single với nhau.' },
    { id: 'master-shot', note: 'Master giới thiệu không gian và blocking trước khi cảnh được chia nhỏ thành các single.' },
  ],
  references: [
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'Các mẫu dàn cảnh thoại và cách phối hợp single, qua vai, two-shot.' },
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'The Way Hollywood Tells It', author: 'David Bordwell', year: 2006, kind: 'book', note: 'Phân tích intensified continuity và sự lấn át của single trong phim đương đại.' },
    { title: 'Shot (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shot_(filmmaking)' },
  ],
} satisfies Technique;
