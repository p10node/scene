import type { Technique } from '../../types';

export default {
  id: 'cutaway',
  category: 'framing',
  name: 'Cutaway',
  nameVi: 'Cảnh cắt xen',
  aliases: ['Cutaway shot', 'Cut-away', 'B-roll', 'Cảnh xen'],
  tagline: 'Cú cắt rời khỏi hành động chính để nhìn sang một thứ khác, rồi quay lại như chưa hề rời đi.',
  definition:
    'Cutaway (cảnh cắt xen) là một cú máy chen vào giữa dòng hành động chính, cho thấy một thứ không nằm trong trọng tâm của cảnh: chiếc đồng hồ trên tường, đám đông bên ngoài, một người ở nơi khác, một hình ảnh ẩn dụ. Sau cutaway, phim thường quay lại đúng hành động ban đầu. Cảnh xen có thể thuộc cùng không gian với cảnh chính hoặc ở một nơi hoàn toàn khác, và có thể dài vài khung hình hay vài chục giây.\n\nCutaway hay bị nhầm với [[insert-shot]]. Insert phóng to một chi tiết nằm ngay trong hành động, như lá thư trong tay nhân vật hay ngón tay bóp cò, còn cutaway rời hẳn hành động để nhìn sang thứ khác. Nó cũng khác [[cross-cutting]]: dựng song song luân phiên hai tuyến hành động ngang hàng, còn cutaway chỉ là một nhịp tạt ngang rồi trở về. [[reaction-shot|Cảnh phản ứng]] là kiểu cutaway phổ biến nhất.',
  purpose: [
    'Giấu cú cắt: chèn một hình ảnh khác giữa hai đoạn của cùng một cú máy giúp rút gọn, bỏ lỗi diễn hay ghép hai lượt quay mà không lộ [[jump-cut]].',
    'Nén hoặc kéo giãn thời gian: khi phim quay lại sau cutaway, khán giả chấp nhận rằng thời gian đã trôi, dù màn ảnh chỉ vắng hành động chính vài giây.',
    'Bổ sung ngữ cảnh: cho thấy thứ nhân vật không để ý, như quả bom dưới gầm bàn hay đám đông đang kéo đến, đặt khán giả vào thế biết nhiều hơn nhân vật.',
    'Bình luận và ẩn dụ: đặt một hình ảnh ngoài truyện cạnh hành động để buộc khán giả so sánh, như cách montage Xô viết đặt cảnh lò mổ cạnh cuộc thảm sát.',
    'Gây cười: cutaway tới một tưởng tượng, một hồi ức, một lời giải thích phi lý phá vỡ dòng chảy để tạo bất ngờ.',
  ],
  whenToUse: [
    'Khi cần rút ngắn một đoạn thoại hay hành động dài mà chỉ có một cú máy liên tục.',
    'Khi thời gian là áp lực của cảnh: đồng hồ, hạn chót, tiếng đếm ngược.',
    'Phỏng vấn tài liệu: chèn hình minh hoạ (B-roll) để che chỗ cắt câu trả lời và cho khán giả thấy điều nhân vật đang kể.',
    'Phim có người kể chuyện: cắt sang ví dụ, hồi ức, tưởng tượng để minh hoạ một ý ngắn rồi trở lại.',
    'Tránh dùng khi cảnh đang dồn cảm xúc liên tục: một cutaway sai chỗ làm xì hơi sức căng mà một cú máy dài đã tích lại.',
  ],
  howTo: [
    'Lập danh sách cutaway từ khâu phân cảnh: những thứ trong bối cảnh có thể chèn (đồng hồ, cửa sổ, người qua đường, đồ vật) và những hình ảnh ngoài bối cảnh mà kịch bản cần.',
    'Quay cutaway cùng ngày, cùng sơ đồ ánh sáng với cảnh chính nếu nó thuộc cùng không gian, để màu và hướng sáng khớp khi chèn.',
    'Giữ mỗi cutaway ít nhất 5–10 giây khi quay, kể cả khi trên màn chỉ dùng 1–2 giây, để nhà dựng có chỗ chọn điểm vào và điểm ra.',
    'Tôn trọng hướng nhìn và hướng chuyển động: nếu cutaway là thứ nhân vật nhìn thấy, đặt máy theo hướng nhìn của họ; nếu là xe cộ hay đám đông, giữ hướng màn ảnh nhất quán với trục của cảnh.',
    'Ở bàn dựng, đặt cutaway ở chỗ ý câu vừa trọn; để âm thanh cảnh chính chạy liền qua cutaway giúp cú tạt ngang không làm đứt mạch.',
    'Phim tài liệu và tin tức: sau phỏng vấn, quay thêm cận tay, vật dụng, nơi chốn nhân vật nhắc tới và cảnh phóng viên lắng nghe.',
    'Phương án ít tiền: điện thoại hoặc máy thứ hai quay chi tiết bối cảnh trong lúc máy chính quay cảnh thoại; ánh sáng có sẵn thường đủ cho những cutaway ngắn.',
  ],
  pitfalls: [
    'Cutaway không liên quan, chỉ để che cú cắt, khiến khán giả thắc mắc vì sao máy lại nhìn sang đó. Mỗi cảnh xen nên mang thông tin hoặc cảm xúc.',
    'Lệch liên tục: đồng hồ trong cutaway chỉ giờ khác với lời thoại, trời đã tối trong khi cảnh chính còn nắng.',
    'Sai hướng màn ảnh khiến cutaway như ở một nơi khác hoặc nhân vật như nhìn sai phía.',
    'Lạm dụng khiến cảnh vụn, nhịp mất đà; trong phim hài, cutaway lặp lại theo công thức sẽ hết bất ngờ.',
  ],
  specs: [
    { label: 'Thời lượng trên màn', value: '1–3 giây khi che cắt; dài hơn khi mang ý nghĩa riêng' },
    { label: 'Độ dài khi quay', value: 'Tối thiểu 5–10 giây mỗi cảnh xen' },
    { label: 'Âm thanh', value: 'Thường giữ âm cảnh chính chạy qua để nối mạch' },
    { label: 'Thiết bị', value: 'Như cảnh chính; máy phụ hoặc điện thoại cho chi tiết' },
  ],
  variants: [
    {
      name: 'Cutaway che cắt',
      text: 'Chèn để giấu chỗ nối giữa hai lượt quay hoặc chỗ rút gọn thoại. Khán giả không được phép để ý đến nó.',
    },
    {
      name: 'Cutaway thời gian',
      text: 'Đồng hồ, tờ lịch, ngọn nến cháy dần: những hình ảnh đánh dấu thời gian trôi hoặc áp lực của hạn chót.',
    },
    {
      name: 'Cutaway ẩn dụ',
      text: 'Hình ảnh ngoài thế giới truyện đặt cạnh hành động để tạo so sánh, theo tinh thần montage trí tuệ của Eisenstein.',
    },
    {
      name: 'Cutaway hài',
      text: 'Tạt sang một hồi ức, tưởng tượng hay ví dụ phi lý rồi quay lại ngay. Loạt hoạt hình Family Guy biến nó thành công thức.',
    },
    {
      name: 'B-roll',
      text: 'Trong phim tài liệu và tin tức, hình minh hoạ phủ lên tiếng phỏng vấn, vừa che chỗ cắt vừa cho thấy điều đang được kể.',
    },
  ],
  examples: [
    {
      film: 'Strike',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Quay phim: Eduard Tisse',
      scene:
        'Đoạn kết: binh lính nổ súng đàn áp công nhân đình công. Xen giữa những cảnh thảm sát là những cảnh một con bò bị giết thịt trong lò mổ.',
      why: 'Con bò không thuộc thế giới của câu chuyện; nó có mặt để biến cuộc thảm sát thành một lò mổ người. Đây là một trong những ví dụ sớm và nổi tiếng nhất của cutaway ẩn dụ.',
    },
    {
      film: 'High Noon',
      year: 1952,
      director: 'Fred Zinnemann',
      craft: 'Quay phim: Floyd Crosby',
      scene:
        'Cảnh sát trưởng Will Kane đi khắp thị trấn tìm người giúp trước khi chuyến tàu chở kẻ thù đến lúc mười hai giờ trưa. Phim liên tục cắt sang những chiếc đồng hồ trong quán, văn phòng và nhà ga.',
      why: 'Thời gian câu chuyện gần trùng với thời lượng phim, và mỗi lần cắt sang đồng hồ là một lần nhắc khán giả áp lực đang dồn lại. Cutaway biến thời gian thành kẻ thù thứ hai của Kane.',
    },
    {
      film: 'Amélie',
      year: 2001,
      director: 'Jean-Pierre Jeunet',
      craft: 'Quay phim: Bruno Delbonnel',
      scene:
        'Một tối nhìn xuống Paris, Amélie tự hỏi lúc này có bao nhiêu người đang đạt khoái cảm. Phim lập tức cắt sang loạt cặp đôi ở khắp thành phố, rồi quay về gương mặt cô đang mỉm cười.',
      why: 'Cutaway trả lời câu hỏi trong đầu nhân vật bằng hình ảnh, ngắn và nhẹ nhõm, đúng với giọng kể tinh nghịch của phim. Những cú tạt ngang kiểu này đưa khán giả vào trí tưởng tượng của Amélie.',
    },
    {
      film: 'The Big Short',
      year: 2015,
      director: 'Adam McKay',
      craft: 'Quay phim: Barry Ackroyd',
      scene:
        'Khi câu chuyện chạm tới các khái niệm tài chính như trái phiếu thế chấp, phim cắt sang những người nổi tiếng giải thích chúng trực tiếp cho khán giả, như Margot Robbie ngồi trong bồn tắm hay đầu bếp Anthony Bourdain trong bếp.',
      why: 'Cutaway được dùng như lời chú giải: phim tự thừa nhận phần kiến thức khô khan và giải quyết nó bằng một cú tạt ngang cố ý gây cười, rồi trở lại câu chuyện khi khán giả đã đủ hiểu.',
    },
  ],
  history:
    'Cutaway gần như sinh ra cùng nghề dựng. Khi phim thoát khỏi lối một cảnh một cú máy vào đầu thế kỷ 20, người làm phim nhận ra có thể rời hành động chính để cho thấy một thứ khác rồi quay lại mà khán giả vẫn theo được, và chấp nhận cả việc thời gian bị lược đi trong lúc vắng mặt. Thập niên 1920, [[soviet-montage|các nhà montage Xô viết]] đẩy cutaway thành công cụ lý luận: [[sergei-eisenstein|Eisenstein]] xen cảnh lò mổ vào cuộc thảm sát trong Strike (1925) và đặt con công máy mạ vàng cạnh Kerensky trong October (1928).\n\n[[classical-hollywood|Hollywood cổ điển]] dùng cutaway theo hướng ngược lại: làm cho nó vô hình. Hệ thống coverage của các studio luôn yêu cầu quay thêm cảnh xen để nhà dựng có thể rút gọn, đổi thứ tự, che lỗi diễn và kiểm soát nhịp mà không lộ chỗ nối. Truyền hình và phim tài liệu biến nó thành thói quen sản xuất: phỏng vấn một máy cần cảnh xen và "noddy" để cắt câu trả lời.\n\nTừ năm 1960, các phim của Làn sóng mới Pháp như Breathless chủ động bỏ cảnh xen che cắt, để cú nhảy hình lộ ra như một tuyên bố phong cách. Ở chiều khác, phim hài và hoạt hình biến cutaway thành tiết mục: Family Guy (từ 1999) xây cả lối hài trên những cú tạt ngang phi lý. Ngày nay, video trên mạng thường thay cutaway che cắt bằng jump cut, còn phim truyện dùng cutaway nhiều nhất như một lời chú giải có chủ ý.',
  milestones: [
    { year: '1925', text: 'Strike xen cảnh lò mổ vào cuộc thảm sát công nhân, một trong những cutaway ẩn dụ nổi tiếng sớm nhất.' },
    { year: '1928', text: 'October của Eisenstein đặt con công máy mạ vàng cạnh Kerensky để giễu sự phù phiếm quyền lực.' },
    { year: '1952', text: 'High Noon dùng cutaway tới đồng hồ để biến thời gian gần như thực thành áp lực kịch tính.' },
    { year: '1960', text: 'Breathless để lộ jump cut thay vì che bằng cảnh xen, thách thức thói quen dựng liền mạch.' },
    { year: '1999', text: 'Family Guy ra mắt và biến cutaway hài thành thương hiệu của hoạt hình truyền hình.' },
    { year: '2015', text: 'The Big Short dùng cutaway người nổi tiếng để giải thích thuật ngữ tài chính trực tiếp cho khán giả.' },
  ],
  artistry:
    'Phần lớn cutaway trong lịch sử điện ảnh là công cụ thuần kỹ thuật, và nó tốt nhất khi không ai nhận ra: một cảnh xen đúng chỗ trao cho nhà dựng quyền kiểm soát thời gian, nhịp và diễn xuất mà khán giả không hề biết. Nhưng cutaway cũng là một trong những cách rõ nhất để người làm phim lên tiếng. Từ con bò trong Strike tới những cú tạt ngang của Amélie, mỗi lần phim rời câu chuyện là một lần nó nói với khán giả: hãy so sánh, hãy nhớ, hãy nghĩ.\n\nGiới hạn của cutaway nằm ở việc nó chia cắt không gian và thời gian. Những nhà lý luận đề cao hiện thực như André Bazin xem sự chia cắt ấy là can thiệp vào sự việc, và chuộng cú máy dài giữ nguyên toàn vẹn. Cutaway ẩn dụ dễ thành lên lớp nếu hình ảnh quá lộ liễu; cutaway hài lặp lại nhiều lần dễ thành công thức. Cutaway đáng nhớ thường là cutaway chỉ có thể nằm đúng ở chỗ đó, và khi phim quay lại, cảnh chính đã mang một nghĩa khác.',
  ratings: { difficulty: 1, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['tension', 'comedy', 'objectivity', 'revelation'],
  related: [
    { id: 'insert-shot', note: 'Dễ nhầm nhất: insert phóng to chi tiết trong hành động, cutaway rời hành động để nhìn sang thứ khác.' },
    { id: 'reaction-shot', note: 'Kiểu cutaway phổ biến nhất: tạt sang gương mặt người chứng kiến.' },
    { id: 'cross-cutting', note: 'Dựng song song hai tuyến ngang hàng; cutaway chỉ là một nhịp tạt ngang rồi trở về.' },
    { id: 'jump-cut', note: 'Thứ mà cutaway che cắt dùng để giấu; bỏ cảnh xen là để lộ jump cut.' },
    { id: 'continuity-editing', note: 'Hệ thống dựng liền mạch dựa nhiều vào cảnh xen để kiểm soát nhịp và thời gian.' },
    { id: 'montage', note: 'Cutaway ẩn dụ là một nhánh của montage trí tuệ Xô viết.' },
    { id: 'elliptical-editing', note: 'Cutaway là cách cổ điển để lược bỏ thời gian mà không lộ khoảng trống.' },
  ],
  references: [
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Film Form', author: 'Sergei Eisenstein', kind: 'book', note: 'Lý luận về montage trí tuệ và hình ảnh ẩn dụ.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Cutaway (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cutaway_(filmmaking)' },
  ],
} satisfies Technique;
