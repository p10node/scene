import type { Technique } from '../../types';

export default {
  id: 'two-shot',
  category: 'framing',
  name: 'Two Shot',
  nameVi: 'Cảnh đôi',
  abbr: '2S',
  aliases: ['2-shot', 'Two-shot', 'Cảnh hai người', 'Fifty-fifty', 'Plan à deux'],
  tagline: 'Hai người trong một khung: khoảng cách giữa họ kể câu chuyện trước khi ai kịp mở lời.',
  definition:
    'Two shot (cảnh đôi) là khung hình chứa hai nhân vật với trọng lượng gần ngang nhau, cả hai đều đọc được nét mặt hoặc dáng người. Cỡ cảnh có thể từ toàn thân đến cận, nhưng phổ biến nhất là [[medium-shot|trung cảnh]] từ thắt lưng trở lên. Hai người có thể đứng đối mặt nhìn nghiêng (kiểu fifty-fifty), đứng cạnh nhau cùng nhìn về một hướng, hoặc xếp lớp trước sau theo chiều sâu.\n\nĐiểm khác biệt với [[over-the-shoulder]] là cả hai nhân vật đều là chủ thể, không ai chỉ làm tiền cảnh. Khác với cặp [[single-shot|single]] cắt qua lại, two shot giữ nguyên không gian và thời gian thật giữa hai người: khán giả thấy cùng lúc câu nói và phản ứng, thấy ai nghiêng về phía ai, ai lùi lại, và khoảng trống giữa họ rộng hay hẹp.',
  purpose: [
    'Cho thấy quan hệ thay vì kể về nó: khoảng cách, độ cao thấp, hướng vai của hai người trong cùng một khung là thông tin trực tiếp về tình cảm và quyền lực.',
    'Giữ hành động và phản ứng đồng thời: khán giả tự chọn nhìn ai, không bị cú cắt chỉ định, nên cảnh có cảm giác đang thật sự xảy ra.',
    'Tôn nhịp diễn đôi: thoại nhanh, ngắt lời, chồng tiếng trong hài kịch chỉ sống khi hai diễn viên diễn cùng lúc trong một lượt quay.',
    'Tạo sự gắn kết hoặc ngột ngạt: hai người bị nhốt chung khung có thể là một cặp, cũng có thể là hai kẻ không thoát được nhau.',
    'Tiết kiệm: một khung đôi tốt thay được hai single và phần lớn master, giảm số lần dời máy.',
  ],
  whenToUse: [
    'Cảnh mà quan hệ giữa hai người là chủ đề: tỏ tình, chia tay, mặc cả, hai người bạn đồng hành.',
    'Hài kịch và thoại đối đáp nhanh, nơi nhịp nằm trong diễn xuất chứ không nằm trong dựng.',
    'Cảnh đi bộ hoặc ngồi xe: hai người cùng nhìn về phía trước, máy lùi hoặc gắn trên nắp ca-pô.',
    'Khoảnh khắc sau cao trào, khi cần để hai nhân vật ở lại với nhau trong im lặng.',
    'Tránh dùng khi một trong hai gương mặt cần được đọc thật kỹ; lúc đó hãy cắt sang single.',
  ],
  howTo: [
    'Quyết định hình dạng quan hệ trước: đối mặt nhìn nghiêng (đối đầu hoặc thân mật), cạnh nhau (đồng hành), hay xếp lớp trước sau (một người giấu mặt với người kia nhưng không giấu với khán giả).',
    'Chọn tiêu cự 35–50mm (Super 35) cho two shot trung cảnh ở khoảng cách 2–3 m. Ống tele 85–135mm đặt xa 5–8 m sẽ ép hai người sát lại nhau; ống 24–28mm đặt gần làm khoảng cách giữa họ rộng ra.',
    'Đặt độ cao máy ngang ngực đến ngang mắt. Hai diễn viên chênh chiều cao nhiều thì cho người cao ngồi, tựa, hoặc dùng bục kê (apple box) cho người thấp.',
    'Dàn hai gương mặt ở hai độ sâu khác nhau thì khép khẩu về T4–T5.6 hoặc xoay trục máy để cả hai cùng nằm trong vùng nét; nếu không, chủ động chọn người nét và rack focus theo thoại.',
    'Mở góc diễn viên về phía máy: thay vì đứng thẳng mặt nhau, mỗi người xoay ra khoảng 30–45 độ để thấy được cả hai mắt.',
    'Biên đạo chuyển động trong khung: ai tiến, ai lùi, ai quay lưng ở câu nào. Two shot kéo dài cần thay đổi bên trong để khỏi tĩnh.',
    'Ít tiền, ít thời gian: quay two shot như một master ngắn, sau đó chỉ quay thêm single cho đoạn quan trọng nhất.',
  ],
  pitfalls: [
    'Hai người đứng thẳng hàng, mặt đối mặt, khán giả chỉ thấy hai cái tai. Mở góc diễn viên hoặc dời máy lệch về phía người quan trọng hơn.',
    'Khoảng trống giữa hai người quá rộng trên khung 2.39:1 làm mắt người xem bật qua bật lại như xem quần vợt; kéo họ gần lại hoặc xếp lớp theo chiều sâu.',
    'Một người nét, một người nhòe không chủ ý vì khẩu mở lớn. Kiểm tra vùng nét trên monitor ở đúng tiêu cự quay.',
    'Giữ two shot quá lâu ở khoảnh khắc cần cận mặt, cảm xúc bị loãng. Biết lúc nào phải cắt vào.',
    'Two shot và các single không khớp vị trí tay, ly nước, hướng đầu khiến không cắt xen được; cần người giám sát liên tục ghi chép.',
  ],
  specs: [
    { label: 'Ống kính', value: '35–50mm cho trung cảnh; 85–135mm khi muốn ép hai người sát nhau' },
    { label: 'Khoảng cách máy', value: '2–3 m với ống 35–50mm' },
    { label: 'Khẩu độ', value: 'T4–T5.6 nếu hai gương mặt lệch độ sâu' },
    { label: 'Cỡ cảnh thường dùng', value: 'Trung cảnh, cowboy shot, trung cận' },
    { label: 'Tỉ lệ khung', value: '1.85:1 và 2.39:1 hợp với hai người ngang hàng' },
  ],
  variants: [
    {
      name: 'Fifty-fifty',
      text: 'Hai người đối mặt, máy nhìn ngang nên cả hai đều ở góc nghiêng, chia đôi khung. Hợp với đối đầu, mặc cả, nụ hôn. Nhược điểm là mỗi gương mặt chỉ thấy một nửa.',
    },
    {
      name: 'Two shot cạnh nhau',
      text: 'Hai người vai kề vai, cùng hướng về máy hoặc cùng nhìn ra xa. Thường gặp trong xe hơi, ghế băng, quầy bar, cảnh đi bộ có máy lùi trước mặt.',
    },
    {
      name: 'Two shot xếp lớp',
      text: 'Một người gần máy, một người phía sau, cả hai cùng quay mặt về ống kính. Người phía trước không thấy phản ứng của người phía sau nhưng khán giả thấy cả hai. Kiểu khung này hay gặp trong phim truyền hình dài tập (soap opera) của Mỹ và thường được gọi là two shot west.',
    },
    {
      name: 'Two shot chặt',
      text: 'Cận cảnh hai gương mặt sát nhau, thường bằng ống tele. Dành cho thân mật hoặc đe doạ ở cự ly gần.',
    },
    {
      name: 'Two shot phát triển',
      text: 'Bắt đầu là single hoặc qua vai, rồi một người bước vào khung hoặc máy dịch chuyển để thành two shot mà không cần cắt.',
    },
  ],
  examples: [
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Quay phim: Arthur Edeson',
      scene:
        'Cuộc chia tay ở sân bay trong sương: Rick và Ilsa đứng sát nhau trong khung đôi chặt, vành mũ của hai người gần chạm nhau, trước khi phim cắt vào từng cận cảnh.',
      why: 'Khung đôi giữ hai người như một cặp đúng vào lúc họ sắp rời nhau. Khi phim chuyển sang single, khán giả cảm được cuộc chia ly qua chính cách chia khung.',
    },
    {
      film: 'Persona',
      year: 1966,
      director: 'Ingmar Bergman',
      craft: 'Quay phim: Sven Nykvist',
      scene:
        'Alma và Elisabet xuất hiện trong những khung đôi cận, một gương mặt nhìn nghiêng chồng lên một gương mặt nhìn thẳng, có lúc hai khuôn mặt như nhập làm một.',
      why: 'Bergman và Nykvist dùng two shot không để tả quan hệ giữa hai người mà để xoá ranh giới giữa họ, đúng với chủ đề hoà lẫn bản ngã của phim.',
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: 'Quay phim: Robert Surtees',
      scene:
        'Cảnh cuối: Benjamin và Elaine ngồi cạnh nhau ở băng ghế sau xe buýt sau khi bỏ trốn khỏi đám cưới. Máy giữ khung đôi trong lúc nụ cười của hai người tắt dần.',
      why: 'Không cắt, không thoại. Vì cả hai ở chung khung mà không nhìn nhau, khán giả thấy rõ hai người đang cùng lúc nhận ra họ chưa biết phải làm gì tiếp theo.',
    },
    {
      film: 'Pulp Fiction',
      year: 1994,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Andrzej Sekuła',
      scene:
        'Jules và Vincent mặc vest đen, vừa đi dọc hành lang chung cư vừa tán gẫu chuyện mát-xa chân trước khi gõ cửa; máy lùi trước mặt và theo sau họ trong các khung đôi dài.',
      why: 'Hai sát thủ được giới thiệu như một cặp bài trùng qua nhịp đi và nhịp thoại chung. Khung đôi để câu chuyện phiếm chạy liền mạch, tạo tương phản với bạo lực sắp tới.',
    },
    {
      film: 'Before Sunrise',
      year: 1995,
      director: 'Richard Linklater',
      craft: 'Quay phim: Lee Daniel',
      scene:
        'Jesse và Céline đứng trong buồng nghe nhạc chật hẹp của một tiệm đĩa ở Vienna. Suốt bài hát, mỗi người lén nhìn người kia rồi quay đi đúng lúc ánh mắt sắp chạm nhau.',
      why: 'Toàn bộ cảnh là trò đuổi bắt ánh mắt, chỉ tồn tại được khi cả hai ở trong một khung không cắt. Dựng bằng single sẽ giết chết sự đồng thời đó.',
    },
    {
      film: 'Lost in Translation',
      year: 2003,
      director: 'Sofia Coppola',
      craft: 'Quay phim: Lance Acord',
      scene:
        'Bob và Charlotte ngồi cạnh nhau ở quầy bar khách sạn Tokyo, rồi về sau nằm cạnh nhau trên giường nói chuyện đến khi thiếp đi.',
      why: 'Hai người lạc lõng tìm thấy nhau, và phim thể hiện điều đó bằng cách dần cho họ chung khung. Khoảng cách vài chục centimet giữa họ không bao giờ khép hẳn.',
    },
  ],
  history:
    'Cảnh đôi có từ khi máy quay còn đứng yên trước sân khấu, nhưng nó trở thành một cỡ cảnh có tên khi lối dựng liên tục của Hollywood chia nhỏ không gian vào thập niên 1910. Giới phê bình Pháp về sau gọi kiểu khung lấy nhóm nhân vật từ đầu gối trở lên, rất thông dụng ở Hollywood những năm 1930–1940, là plan américain. Thời [[classical-hollywood|Hollywood cổ điển]], two shot là xương sống của cảnh thoại: các phim hài đối đáp như His Girl Friday (1940) của Howard Hawks để hai ngôi sao bắn thoại chồng lên nhau trong cùng một khung.\n\nNăm 1953, CinemaScope kéo khung hình rộng gấp đôi. Cận cảnh đơn trở nên khó xử lý, còn khung đôi và khung nhóm lại vừa vặn, nên thập niên 1950 chứng kiến nhiều cảnh thoại dàn ngang trên màn ảnh rộng. Truyền hình thì phát triển một biến thể riêng cho phim bộ quay nhiều máy: hai diễn viên cùng quay mặt về ống kính, người trước người sau.\n\nTừ thập niên 1980, nhịp dựng nhanh và thói quen quay coverage bằng single khiến two shot kéo dài hiếm đi trong phim thương mại. Nó trở thành lựa chọn có chủ đích của những đạo diễn tin vào diễn xuất đôi: Richard Linklater với bộ ba Before, Jim Jarmusch, hay các nhà làm phim [[slow-cinema|điện ảnh chậm]].',
  milestones: [
    { year: '1910s', text: 'Lối dựng liên tục hình thành, two shot trở thành bậc trung gian giữa khung toàn và cận cảnh.' },
    { year: '1930s–1940s', text: 'Hollywood dùng khung nhóm từ gối trở lên dày đặc, giới phê bình Pháp gọi là plan américain.' },
    { year: '1940', text: 'His Girl Friday của Howard Hawks cho thấy thoại chồng tiếng tốc độ cao sống nhờ khung đôi.' },
    { year: '1953', text: 'CinemaScope ra mắt, khung rộng khuyến khích dàn hai người ngang hàng thay vì cắt cận.' },
    { year: '1966', text: 'Persona biến two shot cận thành hình ảnh hai bản ngã hoà vào nhau.' },
    { year: '1995', text: 'Before Sunrise mở đầu bộ ba phim dựng gần như hoàn toàn trên các khung đôi dài.' },
  ],
  artistry:
    'André Bazin đề cao những khung hình giữ nguyên tính liên tục của không gian và để khán giả tự chọn điểm nhìn, và two shot là hình thức khiêm tốn nhất của lý tưởng đó. Một khung đôi tốt chứa cả hành động lẫn phản ứng, nên nó trung thực hơn dựng cắt: diễn viên không thể được cứu ở phòng dựng, sự ăn ý phải có thật trước ống kính. Vì vậy các đạo diễn coi trọng diễn xuất, từ Hawks đến Linklater, đều tin dùng nó.\n\nGiới hạn của two shot là nó chia đều sự chú ý. Khi câu chuyện cần đứng hẳn về một người, khung đôi trở nên lưng chừng. Nó cũng dễ thành lười: hai người ngồi sofa, máy đặt ngay trước mặt, không ai di chuyển. Những khung đôi được nhớ lâu luôn có một ý hình ảnh rõ ràng, chẳng hạn hai gương mặt chồng lên nhau của Bergman hay băng ghế xe buýt của Mike Nichols, nơi cách sắp hai thân người trong khung chính là điều bộ phim muốn nói.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['intimacy', 'romance', 'comedy', 'tension', 'realism'],
  related: [
    { id: 'single-shot', note: 'Single tách từng người; two shot giữ họ chung không gian. Chuyển giữa hai kiểu là cách đơn giản nhất để nói quan hệ vừa đổi.' },
    { id: 'over-the-shoulder', note: 'Cũng có hai người trong khung nhưng một người chỉ là tiền cảnh quay lưng; two shot coi cả hai là chủ thể.' },
    { id: 'group-shot', note: 'Thêm người thứ ba là thành three-shot, bài toán bố cục chuyển từ đường thẳng sang tam giác.' },
    { id: 'shot-reverse-shot', note: 'Phương án thay thế cho two shot trong cảnh thoại: chia hai người ra hai khung và cắt qua lại.' },
    { id: 'master-shot', note: 'Trong cảnh chỉ có hai nhân vật, two shot rộng thường kiêm luôn vai trò master.' },
    { id: 'profile-shot', note: 'Two shot kiểu fifty-fifty thực chất là hai góc nghiêng đối nhau.' },
    { id: 'depth-staging', note: 'Two shot xếp lớp trước sau là một dạng dàn cảnh theo chiều sâu.' },
  ],
  references: [
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'Hệ thống các mẫu dàn cảnh cho hai nhân vật.' },
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Lập luận ủng hộ việc giữ nguyên không gian thay vì chia cắt bằng dựng.' },
    { title: 'Two shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Two_shot' },
  ],
} satisfies Technique;
