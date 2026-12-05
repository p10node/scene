import type { Technique } from '../../types';

export default {
  id: 'direct-address',
  category: 'framing',
  name: 'Direct Address',
  nameVi: 'Phá vỡ bức tường thứ tư',
  aliases: ['Breaking the fourth wall', 'Fourth-wall break', 'Camera look', 'Nhìn thẳng ống kính'],
  tagline: 'Nhân vật quay sang ống kính và nói, hoặc chỉ nhìn, thẳng vào người đang xem: bức tường vô hình giữa phim và khán giả biến mất.',
  definition:
    'Direct address (phá vỡ bức tường thứ tư) là lúc nhân vật trong phim nhìn thẳng vào ống kính và thừa nhận sự có mặt của khán giả: nói với họ, bình luận, giải thích, đe doạ, hoặc chỉ nhìn họ không nói gì. Trong khung hình, ánh mắt diễn viên hướng đúng vào tâm ống kính, nên khi chiếu lên, nhân vật như nhìn vào mắt từng người xem. Hiệu ứng mạnh chính vì phim truyện thông thường cấm diễn viên nhìn vào máy.\n\nDirect address khác [[voice-over|lời kể ngoài hình]]: người kể bằng voice-over không hiện diện trong khung lúc nói, còn direct address là nhân vật đang ở trong cảnh quay sang nói với ta. Nó cũng khác [[point-of-view|cảnh điểm nhìn]], nơi nhân vật nhìn vào ống kính vì ống kính đóng vai một nhân vật khác; trong direct address, người được nhìn là chính khán giả.',
  purpose: [
    'Tạo đồng loã: nhân vật kéo khán giả về phe mình, chia sẻ bí mật, đùa cợt sau lưng các nhân vật khác.',
    'Tạo khoảng cách phê phán: theo tinh thần sân khấu của Bertolt Brecht, việc thừa nhận khán giả nhắc rằng đây là một tác phẩm được dựng lên, buộc người xem suy nghĩ thay vì chìm đắm.',
    'Gây cười: ánh mắt bất lực nhìn vào máy sau một tình huống trớ trêu là một trong những nhịp hài cổ điển nhất.',
    'Tạo thân mật và thú nhận: một gương mặt nói thẳng với ta như với người bạn duy nhất được tin cậy.',
    'Gây sức ép, buộc tội: ánh nhìn trực diện biến khán giả thành người bị chất vấn, kẻ đồng phạm hay mục tiêu.',
  ],
  whenToUse: [
    'Phim có người kể chuyện là nhân vật chính, cần dẫn khán giả qua một câu chuyện phức tạp hoặc đáng ngờ.',
    'Hài kịch, nhất là khi một nhân vật tỉnh táo đứng giữa thế giới phi lý.',
    'Khoảnh khắc buộc khán giả nhìn lại vai trò người xem của mình, như trước hoặc giữa cảnh bạo lực.',
    'Cái kết mở: một ánh nhìn vào máy để lại câu hỏi cho khán giả thay vì câu trả lời.',
    'Tránh dùng khi phim đang xây sự nhập tâm liên tục mà chưa có quy ước phá tường từ trước; một lần phá tường lạc lõng sẽ làm khán giả bật ra khỏi câu chuyện.',
  ],
  howTo: [
    'Xác lập quy ước sớm: nếu phim sẽ phá tường nhiều lần, làm điều đó ngay trong mười phút đầu để khán giả chấp nhận luật chơi.',
    'Cho diễn viên nhìn đúng tâm ống kính, không phải viền loa che nắng hay người quay. Dán một dấu nhỏ ngay sát tròng kính, hoặc dùng thiết bị chiếu hình qua gương bán phản kiểu teleprompter hay Interrotron để họ nhìn vào một gương mặt mà vẫn trúng ống kính.',
    'Ống 32–50mm (Super 35), máy ngang tầm mắt, cách diễn viên 1–2 m cho cảm giác trò chuyện tự nhiên; ống rộng đặt sát mặt biến lời nói thành áp đảo hoặc hài hước.',
    'Thoại trực tiếp cần nhịp riêng: diễn viên nói như với một người cụ thể, có ngắt nghỉ như chờ phản hồi, không đọc như độc thoại sân khấu.',
    'Chọn cách vào và ra: nhân vật quay đầu từ cảnh sang máy ngay trong cú máy, hoặc cắt sang một khung chính diện riêng. Một cú dolly hay tracking theo nhân vật vừa đi vừa nói giữ được nhịp năng động.',
    'Phương án ít tiền: máy cố định, diễn viên nói thẳng vào ống, dựng xen với cảnh truyện; cách này đủ cho phim ngắn và phim tài liệu kiểu talking head.',
  ],
  pitfalls: [
    'Ánh mắt lệch vài độ khỏi tâm ống kính khiến khán giả cảm thấy nhân vật nhìn qua vai mình, hiệu ứng mất hẳn.',
    'Dùng để thuyết minh những gì hình ảnh đã cho thấy: phá tường chỉ để giải thích làm phim nặng nề.',
    'Phá tường một lần duy nhất không có tiền đề, khán giả không biết đó là ý đồ hay sơ suất.',
    'Lạm dụng tính dí dỏm: nháy mắt với khán giả quá thường xuyên khiến câu chuyện mất sức nặng, nhân vật thành người dẫn chương trình.',
  ],
  specs: [
    { label: 'Hướng nhìn', value: 'Đúng tâm ống kính' },
    { label: 'Ống kính', value: '32–50mm cho trò chuyện; ống rộng sát mặt để áp đảo' },
    { label: 'Khoảng cách', value: '1–2 m, máy ngang tầm mắt' },
    { label: 'Thiết bị hỗ trợ', value: 'Dấu nhìn trên ống kính, teleprompter hoặc Interrotron' },
  ],
  variants: [
    {
      name: 'Lời nói trực tiếp',
      text: 'Nhân vật nói thành câu với khán giả, như người dẫn chuyện có mặt ngay trong cảnh. Kiểu của Annie Hall hay The Wolf of Wall Street.',
    },
    {
      name: 'Ánh nhìn câm',
      text: 'Không lời, chỉ một ánh nhìn vào máy, thường ở cuối cảnh hoặc cuối phim, để lại câu hỏi cho người xem.',
    },
    {
      name: 'Lời bên lề',
      text: 'Một câu ngắn đá sang khán giả giữa cảnh, thừa hưởng lối aside của sân khấu. Phổ biến trong hài kịch.',
    },
    {
      name: 'Phỏng vấn giả tài liệu',
      text: 'Nhân vật ngồi nói với máy như trong phim tài liệu (talking head), quy ước của phim và truyền hình mockumentary.',
    },
    {
      name: 'Phá tường bằng chất liệu phim',
      text: 'Nhân vật không chỉ nhìn khán giả mà can thiệp vào chính bộ phim: tua lại, bình luận về cấu trúc truyện, như trong Funny Games.',
    },
  ],
  examples: [
    {
      film: 'The Great Train Robbery',
      year: 1903,
      director: 'Edwin S. Porter',
      scene:
        'Một cảnh đứng riêng mà các rạp có thể đặt ở đầu hoặc cuối phim: tên cướp (Justus D. Barnes) ở cỡ trung cận chĩa súng thẳng vào ống kính và bóp cò.',
      why: 'Phát súng không thuộc câu chuyện nào; nó có mặt để khán giả giật mình. Đây là ví dụ tiêu biểu của điện ảnh thời kỳ đầu, khi nhìn và tác động thẳng vào người xem còn là chuyện bình thường.',
    },
    {
      film: 'The 400 Blows',
      year: 1959,
      director: 'François Truffaut',
      craft: 'Quay phim: Henri Decaë',
      scene:
        'Antoine trốn khỏi trại giáo dưỡng, chạy một mạch tới bờ biển. Cậu lội xuống mép nước, quay lại nhìn thẳng vào máy, và hình ảnh dừng lại.',
      why: 'Ánh nhìn không lời trao cho khán giả câu hỏi mà phim không trả lời: cậu bé này rồi sẽ đi đâu. Khung hình đóng băng biến ánh mắt ấy thành một lời chất vấn kéo dài mãi.',
    },
    {
      film: 'Annie Hall',
      year: 1977,
      director: 'Woody Allen',
      craft: 'Quay phim: Gordon Willis',
      scene:
        'Phim mở đầu bằng Alvy Singer đứng trước một nền trơn, nói thẳng với khán giả về tuổi tác và chuyện tình vừa đổ vỡ. Về sau, khi xếp hàng ở rạp chiếu phim, anh quay sang than phiền với khán giả về gã đàn ông phía sau.',
      why: 'Lời nói trực tiếp biến phim thành một cuộc tâm sự, tự nhận mình là hồi tưởng chủ quan và đầy thiên kiến. Khán giả được mời làm người nghe, và cũng là người phán xét Alvy.',
    },
    {
      film: 'Do the Right Thing',
      year: 1989,
      director: 'Spike Lee',
      craft: 'Quay phim: Ernest Dickerson',
      scene:
        'Giữa phim, một chuỗi nhân vật thuộc các cộng đồng khác nhau lần lượt nhìn thẳng vào ống kính, tuôn ra những lời miệt thị chủng tộc nhắm vào cộng đồng khác, cho tới khi người dẫn chương trình phát thanh Señor Love Daddy hô dừng lại.',
      why: 'Khán giả không được đứng ngoài: mỗi lời thù hận đều nhắm thẳng vào người xem. Spike Lee dùng phá tường như một tấm gương xã hội, buộc khán giả nhận ra những định kiến quen thuộc đến mức thành phản xạ.',
    },
    {
      film: 'Funny Games',
      year: 1997,
      director: 'Michael Haneke',
      craft: 'Quay phim: Jürgen Jürges',
      scene:
        'Paul, một trong hai kẻ tra tấn một gia đình nhỏ, nhiều lần quay sang nháy mắt và hỏi khán giả. Khi người vợ giành được khẩu súng và bắn chết đồng bọn của hắn, Paul cầm điều khiển từ xa tua ngược chính bộ phim.',
      why: 'Haneke biến phá tường thành bản cáo trạng: khán giả bị chỉ mặt là kẻ đồng loã muốn bạo lực tiếp diễn. Cú tua lại tước luôn sự giải toả mà phim thể loại thường hứa hẹn.',
    },
    {
      film: 'The Wolf of Wall Street',
      year: 2013,
      director: 'Martin Scorsese',
      craft: 'Quay phim: Rodrigo Prieto',
      scene:
        'Jordan Belfort vừa đi qua sàn giao dịch vừa nói với khán giả, bắt đầu giải thích một thương vụ phát hành cổ phiếu rồi bỏ ngang vì cho rằng khán giả chẳng cần hiểu.',
      why: 'Lời nói trực tiếp đặt khán giả vào vị trí những người bị Jordan mê hoặc: hắn quyến rũ ta y như quyến rũ nhà đầu tư. Sự đồng loã đó khiến bộ phim khó chịu đúng như ý đồ.',
    },
  ],
  history:
    'Việc diễn viên nói thẳng với khán giả có từ sân khấu cổ: dàn đồng ca trong bi kịch Hy Lạp, lời độc thoại và lời bên lề trong kịch Shakespeare. Khái niệm "bức tường thứ tư", bức tường vô hình ngăn sân khấu với khán phòng, thường được gắn với Denis Diderot ở thế kỷ 18 và trở thành nền tảng của sân khấu hiện thực thế kỷ 19.\n\nĐiện ảnh thời kỳ đầu, thứ mà nhà nghiên cứu Tom Gunning gọi là "điện ảnh của những điểm hấp dẫn", không ngại nhìn vào máy: diễn viên cúi chào, ra hiệu, tên cướp trong The Great Train Robbery (1903) bắn thẳng vào khán giả. Khi lối kể liên tục của [[classical-hollywood|Hollywood cổ điển]] định hình, nhìn vào ống kính bị coi là lỗi, chỉ phim hài được miễn: Oliver Hardy nhìn máy đầy ngán ngẩm, Groucho Marx tung lời bên lề cho khán giả.\n\nThập niên 1960 biến phá tường thành tuyên ngôn. [[french-new-wave|Làn sóng mới Pháp]] dùng nó để phá ảo giác: Michel trong Breathless (1960) nói với khán giả khi đang lái xe, và [[jean-luc-godard|Godard]] về sau cho nhân vật diễn thuyết thẳng vào máy theo tinh thần Brecht. Phim Anh như Tom Jones (1963), Alfie (1966) dùng nó để tạo đồng loã. Từ Annie Hall (1977), direct address thành công cụ quen thuộc của phim hài và phim có người kể chuyện, rồi lan sang truyền hình với các loạt mockumentary, House of Cards và Fleabag.',
  milestones: [
    { year: '1903', text: 'Tên cướp trong The Great Train Robbery chĩa súng bắn thẳng vào khán giả.' },
    { year: '1930s', text: 'Phim hài của Laurel & Hardy và anh em Marx giữ lại ánh nhìn vào máy khi phim truyện đã cấm nó.' },
    { year: '1959', text: 'The 400 Blows kết thúc bằng ánh nhìn của Antoine vào máy và một khung hình đóng băng.' },
    { year: '1977', text: 'Annie Hall mở đầu bằng lời độc thoại nói thẳng vào máy của Alvy Singer.' },
    { year: '1989', text: 'Do the Right Thing dùng chuỗi lời miệt thị nói thẳng vào ống kính như một tấm gương xã hội.' },
    { year: '1997', text: 'Funny Games biến phá tường thành sự buộc tội khán giả, kèm cú tua ngược chính bộ phim.' },
    { year: '2013', text: 'The Wolf of Wall Street và loạt House of Cards bản Mỹ đưa direct address vào dòng chính.' },
  ],
  artistry:
    'Direct address là cú phá luật có sức nặng nhất trong ngữ pháp điện ảnh, vì toàn bộ hệ thống kể chuyện cổ điển dựa trên quy ước rằng nhân vật không biết mình đang bị nhìn. Một ánh mắt vào ống kính lập tức đổi quan hệ: khán giả không còn là người vô hình đứng xem, mà thành người được nói tới, được mời mọc hoặc bị chất vấn. Truffaut dùng nó để để lại một câu hỏi, [[spike-lee|Spike Lee]] dùng nó để buộc khán giả nhìn vào định kiến, Haneke dùng nó để buộc tội chính nhu cầu xem bạo lực.\n\nNhưng sức mạnh đó mòn đi rất nhanh khi lặp lại. Trong nhiều phim và loạt truyền hình gần đây, nhân vật nháy mắt với khán giả đã thành một thói quen dí dỏm hơn là một sự kiện, và lời nói trực tiếp thường bị dùng để thuyết minh những gì kịch bản không biết cách cho thấy. Direct address đáng giá nhất khi nó thay đổi điều gì đó trong quan hệ giữa phim và người xem, chứ không chỉ để nhân vật trông thông minh hơn câu chuyện của chính họ.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 2, cost: 1 },
  moods: ['intimacy', 'comedy', 'unease', 'subjectivity'],
  related: [
    { id: 'voice-over', note: 'Cùng là lời nói với khán giả, nhưng voice-over vắng mặt trong khung còn direct address nhìn thẳng vào ta.' },
    { id: 'point-of-view', note: 'Nhân vật nhìn vào ống kính trong POV là nhìn một nhân vật khác; trong direct address là nhìn khán giả.' },
    { id: 'freeze-frame', note: 'Hay đi cặp ở cái kết: ánh nhìn vào máy bị đóng băng, như The 400 Blows.' },
    { id: 'close-up', note: 'Cỡ cảnh làm ánh nhìn trực diện mạnh nhất, gương mặt như ở ngay trước mặt người xem.' },
    { id: 'mirror-shot', note: 'Nói với gương đưa ánh mắt sát ống kính, một dạng phá tường gián tiếp.' },
    { id: 'profile-shot', note: 'Đối cực: cảnh nghiêng tránh hoàn toàn ánh mắt của khán giả.' },
  ],
  references: [
    { title: 'The Cinema of Attractions: Early Film, Its Spectator and the Avant-Garde', author: 'Tom Gunning', year: 1986, kind: 'article', note: 'Khái niệm điện ảnh của những điểm hấp dẫn, nơi người diễn thừa nhận khán giả.' },
    { title: 'Brecht on Theatre', author: 'Bertolt Brecht (John Willett biên dịch)', year: 1964, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Fourth wall', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Fourth_wall' },
  ],
} satisfies Technique;
