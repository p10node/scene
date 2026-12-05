import type { Technique } from '../../types';

export default {
  id: 'medium-close-up',
  category: 'shot-size',
  name: 'Medium Close-Up',
  nameVi: 'Trung cận',
  abbr: 'MCU',
  aliases: ['Bust shot', 'Head and shoulders', 'Cận trung', 'Plan rapproché poitrine'],
  tagline: 'Từ giữa ngực trở lên: gương mặt đã là trọng tâm, nhưng vai và một mảng bối cảnh vẫn còn đó.',
  definition:
    'Medium close-up đóng khung nhân vật từ khoảng giữa ngực, ngang túi áo sơ mi, lên tới đỉnh đầu. Gương mặt chiếm phần lớn sự chú ý, vai và phần trên của ngực làm đế cho khung, hậu cảnh còn thấy được nhưng thường đã nhòe. Joseph V. Mascelli mô tả cỡ này là khung cắt ở khoảng giữa thắt lưng và vai, đủ chặt để đọc biểu cảm mà vẫn giữ nhân vật trong một không gian.\n\nNó hẹp hơn [[medium-shot]] một nấc: đôi tay đã rời khỏi khung, cử chỉ nhường chỗ cho ánh mắt và khẩu hình. Nó rộng hơn [[close-up]], vốn chỉ còn đầu và một phần cổ. Vì đứng giữa hai cỡ đó, trung cận là cỡ cảnh làm việc chăm chỉ nhất của phim thoại và truyền hình: bản tin, phỏng vấn, cảnh đối đáp hai chiều phần lớn đều nằm ở đây.',
  purpose: [
    'Đọc được cảm xúc mà chưa xâm phạm: khán giả thấy rõ ánh mắt, cái nhíu mày, khoé miệng, nhưng vẫn còn một khoảng đệm để nhân vật không bị soi.',
    'Giữ nhân vật trong bối cảnh: vai và một mảng hậu cảnh cho biết họ đang ở đâu, mặc gì, ánh sáng nơi đó thế nào.',
    'Tạo nhịp đối đáp mượt: cặp trung cận hai chiều cho phép cắt qua lại liên tục mà không giật, vì khung đủ gần để thấy phản ứng và đủ rộng để không mất phương hướng.',
    'Tạo cảm giác được nói chuyện trực tiếp: đây là cỡ của bản tin và phỏng vấn, nên khi nhân vật nhìn gần trục ống kính ở trung cận, khán giả thấy như lời nói hướng về mình.',
  ],
  whenToUse: [
    'Phần lõi của cảnh thoại, sau khi trung cảnh đã giới thiệu vị trí các nhân vật.',
    'Phỏng vấn, lời khai, độc thoại, khi lời nói và nét mặt quan trọng ngang nhau.',
    'Cảnh phản ứng: nhân vật nghe một tin, nhìn một sự việc, và khán giả cần thấy họ tiếp nhận nó ra sao.',
    'Khi màn hình nhỏ (điện thoại, truyền hình) hoặc khung dọc khiến trung cảnh trở nên quá xa.',
    'Không nên dùng khi cử chỉ tay hay đạo cụ là trọng tâm: trung cận cắt mất đôi tay, hành động sẽ diễn ra ngoài khung.',
  ],
  howTo: [
    'Đặt mép dưới khung quanh giữa ngực hoặc ngang túi áo. Tránh cắt đúng nách hoặc đúng đường vai, vì cơ thể sẽ trông như bị chặt cụt.',
    'Với cảm biến Super 35: ống 50mm cách chừng 1,8–2 m, ống 85mm cách chừng 3 m. Ống dài làm gương mặt thon, nền nhòe và gọn; ống 35mm đặt gần làm mũi to, nền rộng, chỉ dùng khi muốn nhân vật hơi méo, bất an.',
    'Đặt máy ngang mắt hoặc thấp hơn vài phân. Giữ mắt quanh đường một phần ba trên, khoảng trống trên đầu chỉ còn một dải mỏng.',
    'Chừa khoảng nhìn (lead room) về phía nhân vật đang hướng mắt. Trong cảnh đối đáp, đặt hai người ở hai nửa khung đối xứng để giữ trục.',
    'Khẩu T2–T2.8 tách gương mặt khỏi nền. Kéo nét vào mắt gần ống kính hơn; ở 85mm khẩu T2, độ sâu trường ảnh chỉ còn vài chục phân, diễn viên ngả người là mất nét.',
    'Ánh sáng: key light mềm lệch 30–45 độ, cao hơn mắt một chút; nền tối hơn mặt khoảng 1–2 stop hoặc thêm đèn viền để tách khối vai khỏi hậu cảnh.',
    'Quay hai chiều thì giữ nguyên tiêu cự, khoảng cách và độ cao máy cho cả hai diễn viên để hai khung khớp cỡ khi dựng.',
    'Ít tiền: một ống 50mm f/1.8 trên máy ảnh, đặt người cách tường nền ít nhất 2 m để nền nhòe và không dính bóng đổ.',
  ],
  pitfalls: [
    'Cắt đúng nách hoặc ngang vai làm khung trông cụt. Hạ mép dưới xuống ngang túi áo, hoặc nâng lên để thành cận cảnh hẳn.',
    'Thừa khoảng trên đầu, mắt rơi xuống giữa khung, nhân vật trông lọt thỏm. Nâng khung để chỉ còn một dải mỏng phía trên tóc.',
    'Hai chiều đối đáp lệch cỡ: một bên trung cận, bên kia gần cận, khán giả vô thức thấy một người quan trọng hơn. Ghi lại khoảng cách và tiêu cự cho từng chiều.',
    'Dùng như cỡ mặc định cho mọi cảnh thoại, nhất là trên truyền hình. Phim thành một chuỗi cái đầu biết nói, không gian và cơ thể biến mất.',
  ],
  specs: [
    { label: 'Điểm cắt', value: 'Giữa ngực, ngang túi áo' },
    { label: 'Ống kính', value: '50–85mm (Super 35)' },
    { label: 'Khoảng cách', value: '1,8–3 m' },
    { label: 'Độ cao máy', value: 'Ngang mắt hoặc thấp hơn vài phân' },
    { label: 'Khẩu độ', value: 'T2–T2.8' },
  ],
  variants: [
    {
      name: 'Trung cận chính diện',
      text: 'Nhân vật nhìn gần trục ống kính hoặc thẳng vào ống kính, như người dẫn bản tin hay người được phỏng vấn. Lời nói như hướng thẳng tới khán giả.',
    },
    {
      name: 'Trung cận lệch trục',
      text: 'Nhân vật nhìn ra ngoài khung về phía người đối diện, đặt lệch về một bên khung. Là cỡ chuẩn của cặp đối đáp hai chiều.',
    },
    {
      name: 'Trung cận qua vai',
      text: 'Có một mảng vai hoặc gáy người đối diện ở tiền cảnh. Chặt hơn trung cảnh qua vai, giữ quan hệ không gian mà vẫn tập trung vào gương mặt.',
    },
  ],
  examples: [
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Quay phim: Robert Burks',
      scene:
        'Jeff, bó bột một chân, ngồi xe lăn bên cửa sổ căn hộ và quan sát hàng xóm bên kia sân. Phim liên tục cắt giữa khung trung cận gương mặt anh và những gì anh nhìn thấy.',
      why: 'Hitchcock thường lấy kiểu dựng này để giải thích hiệu ứng Kuleshov: cùng một gương mặt James Stewart, ý nghĩa đổi theo hình ảnh được cắt kề bên. Trung cận đủ gần để đọc phản ứng nhỏ nhất mà vẫn giữ Jeff trong căn phòng giam chân anh.',
    },
    {
      film: 'Winter Light',
      year: 1963,
      director: 'Ingmar Bergman',
      craft: 'Quay phim: Sven Nykvist',
      scene:
        'Märta, cô giáo yêu mục sư Tomas, đọc lá thư cô viết cho anh. Phim không minh hoạ lá thư: Ingrid Thulin nhìn thẳng vào ống kính và nói hết nội dung trong một cú máy dài nhiều phút.',
      why: 'Khung trung cận chính diện gạt bỏ mọi thứ khác, đặt khán giả vào chỗ của người đọc thư, người buộc phải nghe một lời thú nhận mà anh không muốn nhận. Không có cú cắt nào giải thoát cho cả hai.',
    },
    {
      film: 'The Fog of War',
      year: 2003,
      director: 'Errol Morris',
      scene:
        'Robert McNamara, cựu Bộ trưởng Quốc phòng Mỹ, kể lại các quyết định của mình, trong đó có chiến tranh Việt Nam. Ông nhìn thẳng vào ống kính nhờ Interrotron, thiết bị chiếu hình đạo diễn lên tấm kính đặt trước ống kính.',
      why: 'Trung cận chính diện khiến McNamara nói thẳng với khán giả chứ không với ai đó ngoài khung. Lời giải thích và tự bào chữa của ông vì thế khó né tránh hơn, cả với ông lẫn với người xem.',
    },
    {
      film: 'Good Night, and Good Luck.',
      year: 2005,
      director: 'George Clooney',
      craft: 'Quay phim: Robert Elswit',
      scene:
        'Edward R. Murrow ngồi trước máy quay truyền hình CBS, điếu thuốc trên tay, đọc bài bình luận chỉ trích thượng nghị sĩ Joseph McCarthy. Phim đen trắng giữ đúng khung bản tin thập niên 1950.',
      why: 'Trung cận là ngôn ngữ của truyền hình thời ấy, nên mỗi lần Murrow lên sóng, khán giả vừa xem phim vừa như xem chương trình gốc. Khung hình cố định, điềm tĩnh làm lời lẽ của ông thêm sức nặng.',
    },
    {
      film: 'The King\'s Speech',
      year: 2010,
      director: 'Tom Hooper',
      craft: 'Quay phim: Danny Cohen',
      scene:
        'Bertie ngồi trên chiếc sofa trong phòng khám của Lionel Logue, trước bức tường loang lổ. Máy đẩy anh ra sát mép khung, phần lớn khung hình để trống cho mảng tường.',
      why: 'Cỡ cảnh vẫn là trung cận quen thuộc, nên sự lệch tâm càng lộ rõ. Nhân vật bị dồn vào góc khung, đúng với cảm giác của một người có điều muốn nói mà không nói được thành lời.',
    },
  ],
  history:
    'Cỡ trung cận ra đời cùng lối dựng phân tích. Khi các đạo diễn Mỹ thập niên 1910 bắt đầu chia một cảnh thành toàn, trung và cận, họ cần những nấc trung gian để cú cắt không quá đột ngột. Khung từ ngực trở lên trở thành nấc thường gặp trong cảnh tình cảm và cảnh đối thoại, nơi diễn viên phim câm phải truyền cảm xúc bằng gương mặt trước khi thẻ chữ xuất hiện.\n\nPhim có tiếng từ cuối thập niên 1920 làm trung cận phổ biến hơn nữa. Khán giả cần thấy miệng nói khớp lời, và cặp trung cận hai chiều trở thành cách quay cảnh thoại chuẩn của [[classical-hollywood|Hollywood cổ điển]]. Các ngôi sao được chiếu sáng riêng ở cỡ này, với key light mềm và đèn viền tách mái tóc khỏi nền.\n\nTruyền hình biến trung cận thành cỡ mặc định. Màn hình nhỏ và độ phân giải thấp của TV thập niên 1950 khiến toàn cảnh khó đọc, nên bản tin, talk show và phim truyền hình dựa vào khung đầu và vai. Thói quen ấy quay ngược lại điện ảnh khi phim được làm để chiếu trên cả hai loại màn hình.\n\nTừ thập niên 2000, điện thoại và video trực tuyến lại kéo cỡ cảnh chung về phía trung cận và cận. Song song, một số đạo diễn dùng chính sự quen thuộc ấy để phá cách: Errol Morris cho người được phỏng vấn nhìn thẳng vào ống kính, Tom Hooper đẩy nhân vật lệch hẳn khỏi tâm khung trong The King\'s Speech.',
  milestones: [
    { year: '1910s', text: 'Lối dựng phân tích hình thành ở Mỹ; khung từ ngực trở lên thành nấc trung gian giữa trung cảnh và cận cảnh.' },
    { year: '1927', text: 'Phim có tiếng ra đời; cặp trung cận hai chiều dần thành cách quay cảnh thoại chuẩn.' },
    { year: '1950s', text: 'Truyền hình phổ biến ở Mỹ, khung đầu và vai thành chuẩn của bản tin và phỏng vấn.' },
    { year: '1963', text: 'Winter Light giữ Ingrid Thulin trong một trung cận chính diện suốt màn độc thoại đọc thư dài nhiều phút.' },
    { year: '2003', text: 'The Fog of War đưa lối phỏng vấn nhìn thẳng ống kính qua Interrotron tới khán giả rộng rãi và đoạt Oscar phim tài liệu.' },
  ],
  artistry:
    'Trung cận là cỡ cảnh của sự lắng nghe. Nó đủ gần để diễn xuất nhỏ đọc được, nhưng chưa gần đến mức gương mặt thành một phong cảnh như ở cận cảnh. Diễn viên điện ảnh thường được đánh giá chính ở cỡ này: một cái liếc mắt, một nhịp thở trước câu thoại là đủ, không cần cử chỉ tay hay giọng lớn.\n\nĐiểm yếu của trung cận là nó quá tiện. Truyền hình và phim làm vội dùng nó như lối quay mặc định, cắt qua lại giữa hai cái đầu biết nói cho tới hết cảnh, khiến không gian và cơ thể biến mất. Những lần dùng đáng nhớ thường đi kèm một lựa chọn rõ ràng: Bergman bắt khán giả đối mặt trực diện với một gương mặt trong nhiều phút, Hooper đẩy nhân vật ra sát mép khung, Hitchcock biến gương mặt im lặng của Stewart thành tấm gương phản chiếu mọi thứ anh nhìn thấy.',
  ratings: { difficulty: 1, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['intimacy', 'realism', 'tension'],
  related: [
    { id: 'medium-shot', note: 'Rộng hơn một nấc: cắt quanh thắt lưng, giữ được đôi tay và cử chỉ.' },
    { id: 'close-up', note: 'Hẹp hơn một nấc: chỉ còn đầu và cổ, bối cảnh gần như biến mất.' },
    { id: 'over-the-shoulder', note: 'Trung cận qua vai là khung đối đáp quen thuộc nhất trong phim thoại.' },
    { id: 'shot-reverse-shot', note: 'Cặp trung cận hai chiều là xương sống của chuỗi đối đáp.' },
    { id: 'reaction-shot', note: 'Cỡ hay dùng nhất cho cảnh phản ứng, đủ gần để đọc nét mặt.' },
    { id: 'direct-address', note: 'Khi nhân vật nhìn thẳng vào ống kính, trung cận là cỡ thường gặp nhất, thừa hưởng từ bản tin truyền hình.' },
  ],
  references: [
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book', note: 'Định nghĩa các cỡ cảnh, trong đó có medium close-up.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock bàn về Rear Window và cách dựng gương mặt người nhìn với cảnh được nhìn.' },
    { title: 'Close-up', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Close-up' },
  ],
} satisfies Technique;
