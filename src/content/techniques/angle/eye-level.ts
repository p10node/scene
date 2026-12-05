import type { Technique } from '../../types';

export default {
  id: 'eye-level',
  category: 'angle',
  name: 'Eye-Level Shot',
  nameVi: 'Góc máy ngang tầm mắt',
  aliases: ['Eye-level angle', 'Level angle', 'Góc ngang', 'Góc trung tính'],
  tagline: 'Ống kính đặt ngang mắt nhân vật, trục máy song song mặt đất: khán giả gặp họ như gặp một người ngang hàng.',
  definition:
    'Eye-level là góc máy đặt ống kính ngang tầm mắt chủ thể và giữ trục quang học song song với mặt đất, không chúc, không ngước. Với người lớn đang đứng, ống kính nằm ở khoảng 1,5–1,7 m; với người ngồi là 1,1–1,2 m; với trẻ em hay con vật, máy hạ theo mắt của chúng. Chuẩn đo là mắt nhân vật, không phải mắt người cầm máy.\n\nTrong khung, đường chân trời chạy ngang tầm mắt nhân vật, các đường thẳng đứng không hội tụ, gương mặt không bị phối cảnh kéo dài hay nén lại. [[low-angle]] và [[high-angle]] áp lên nhân vật một quan hệ trên dưới; eye-level thì đặt khán giả ngang hàng với họ. Nó cũng khác [[shoulder-level]], vốn thấp hơn 20–30 cm và khiến máy hơi ngước lên vài độ.',
  purpose: [
    'Trung tính: không có phối cảnh trên dưới nên khung hình không bình luận gì về nhân vật, khán giả tự rút ra phán xét từ lời thoại và diễn xuất.',
    'Ngang hàng và đồng cảm: ta nhìn nhân vật như nhìn người ngồi đối diện, khoảng cách tâm lý ngắn nhất trong các góc máy.',
    'Tạo đường cơ sở: khi phần lớn phim ở eye-level, một cú hạ máy hay nâng máy 20 cm cũng đủ thành tín hiệu. Không có nền trung tính thì các góc khác mất nghĩa.',
    'Cảm giác chân thực: đây là độ cao con người quen nhìn nhau ngoài đời, nên cảnh phim ít dấu vết dàn dựng, gần với tư liệu.',
    'Đối diện trực tiếp: khi nhân vật nhìn sát hoặc thẳng vào ống kính ở tầm mắt, khán giả bị đẩy vào vị trí người đang được nói chuyện cùng.',
  ],
  whenToUse: [
    'Cảnh đối thoại mà hai bên đang ngang cơ, chưa ai thắng thế, và bạn muốn giữ lá bài góc máy cho bước ngoặt phía sau.',
    'Phỏng vấn, phim tài liệu, video nói trước máy: đặt ống kính đúng tầm mắt người nói để người xem không thấy bị nhìn xuống hay phải ngước lên.',
    'Cảnh thân mật, thú nhận, chia tay, nơi mọi biến dạng phối cảnh trên gương mặt đều làm hỏng sự tin cậy.',
    'Phim về trẻ em hoặc loài vật: hạ máy xuống tầm mắt của chúng để thế giới người lớn hiện ra đúng như chúng thấy.',
    'Không nên dùng cho mọi cú máy chỉ vì chân máy đang dựng sẵn ở độ cao đó; eye-level phải là lựa chọn, không phải mặc định do lười.',
  ],
  howTo: [
    'Đo tầm mắt diễn viên ở đúng tư thế họ diễn (đứng, ngồi, quỳ) rồi chỉnh chân máy sao cho tâm ống kính trùng độ cao đó. Người đứng: 1,5–1,7 m; ngồi ghế: 1,1–1,2 m; trẻ 6 tuổi đứng: khoảng 1,0–1,1 m.',
    'Cân bọt thuỷ cho đầu máy, khoá trục tilt ở 0°. Nếu phải tilt quá 3–5° để lấy đủ đầu nhân vật thì máy đang sai độ cao, hãy nâng hoặc hạ chân thay vì tilt.',
    'Chọn ống 35–50mm cho trung cảnh ở khoảng cách 1,5–3 m, 75–100mm cho cận cảnh. Tránh ống rộng hơn 28mm ở cự ly dưới 1 m vì mặt sẽ phồng.',
    'Hai diễn viên chênh chiều cao: lấy tầm mắt của người mà cảnh thuộc về, hoặc cho người thấp đứng lên apple box (10–20 cm) để giữ cả hai trong một trục ngang.',
    'Trong shot/reverse shot, giữ cùng độ cao và cùng khoảng cách cho hai phía; lệch 10 cm là mắt hai người không còn gặp nhau khi dựng.',
    'Khi vác máy lên vai, ống kính thường thấp hơn mắt 15–20 cm. Muốn đúng eye-level thì kê đệm vai cao hơn, dùng Easyrig hoặc cầm máy trước ngực nâng lên.',
    'Phương án ít tiền: chân máy ảnh thường là đủ. Quay bằng điện thoại thì kê lên chồng sách tới đúng tầm mắt, đừng để máy trên mặt bàn ngước lên.',
  ],
  pitfalls: [
    'Đặt máy theo tầm mắt người quay thay vì nhân vật: quay phim cao 1,8 m bấm máy cho diễn viên 1,55 m sẽ vô tình tạo góc cao nhẹ suốt cả cảnh.',
    'Cả phim chỉ có eye-level ở cỡ trung: hình ảnh phẳng, giống quay phủ cho truyền hình. Giữ eye-level làm nền nhưng lên kế hoạch cho những chỗ rời khỏi nó.',
    'Đường chân trời hoặc mép bàn, bậu cửa cắt ngang cổ hay mắt nhân vật. Dịch máy vài xăng-ti-mét hoặc đổi vị trí diễn viên để đường ngang không chém qua mặt.',
    'Hai phía của cảnh thoại lệch độ cao máy, một bên thành góc thấp nhẹ, một bên góc cao nhẹ, vô tình nói rằng một người đang lép vế.',
  ],
  specs: [
    { label: 'Độ cao máy', value: 'Đứng 1,5–1,7 m; ngồi 1,1–1,2 m; trẻ em khoảng 1,0 m' },
    { label: 'Góc chúc/ngước', value: '0° (sai lệch cho phép dưới 3–5°)' },
    { label: 'Ống kính', value: '35–50mm trung cảnh; 75–100mm cận cảnh' },
    { label: 'Thiết bị', value: 'Chân máy tiêu chuẩn, đầu fluid có bọt thuỷ, apple box để bù chiều cao' },
  ],
  variants: [
    {
      name: 'Eye-level khách quan',
      text: 'Máy ngang mắt nhưng đứng lệch trục nhìn 20–45°, nhân vật nhìn ra ngoài khung. Đây là kiểu quay phủ phổ biến nhất cho cảnh thoại.',
    },
    {
      name: 'Eye-level đối diện',
      text: 'Máy nằm sát hoặc trùng trục nhìn, nhân vật nhìn gần như thẳng vào ống kính. Kiểu Jonathan Demme hay dùng cho cận cảnh, biến khán giả thành người đối thoại.',
    },
    {
      name: 'Eye-level của trẻ em hoặc con vật',
      text: 'Máy hạ xuống 0,5–1,1 m theo mắt chủ thể nhỏ. Với nhân vật đó vẫn là góc ngang, nhưng người lớn xung quanh bị cắt ở thắt lưng và trở nên xa lạ.',
    },
  ],
  examples: [
    {
      film: '12 Angry Men',
      year: 1957,
      director: 'Sidney Lumet',
      craft: 'Quay phim: Boris Kaufman',
      scene:
        'Mười hai bồi thẩm tranh luận quanh chiếc bàn dài trong phòng kín. Ở phần giữa phim, máy nằm ngang tầm mắt những người đang ngồi.',
      why: 'Lumet kể trong sách Making Movies rằng ông chia phim làm ba: phần đầu quay từ trên tầm mắt, phần giữa ngang tầm mắt, phần cuối từ dưới tầm mắt với ống kính dài dần. Eye-level là điểm bản lề, lúc khán giả ngồi hẳn vào bàn trước khi căn phòng siết lại.',
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Quay phim: Tak Fujimoto',
      scene:
        'Clarice gặp Hannibal Lecter lần đầu qua vách kính buồng giam. Cận cảnh hai người đều ở ngang tầm mắt, Lecter nhìn gần như thẳng vào ống kính.',
      why: 'Không có góc cao hay thấp nào bảo vệ khán giả. Ta đứng đúng chỗ Clarice đứng và bị Lecter soi xét bằng một ánh nhìn ngang hàng, lịch sự và không chớp.',
    },
    {
      film: 'Before Sunrise',
      year: 1995,
      director: 'Richard Linklater',
      craft: 'Quay phim: Lee Daniel',
      scene:
        'Jesse và Céline đứng sát nhau trong buồng nghe nhạc của một tiệm đĩa ở Vienna. Máy đứng yên ngang tầm mắt, mỗi người lén nhìn người kia rồi quay đi.',
      why: 'Khung hình không can thiệp gì nên toàn bộ kịch tính nằm ở những cái liếc hụt nhau. Góc ngang cho khán giả cảm giác đang đứng cùng buồng với họ.',
    },
    {
      film: 'A Separation',
      year: 2011,
      director: 'Asghar Farhadi',
      craft: 'Quay phim: Mahmoud Kalari',
      scene:
        'Cảnh mở đầu: Nader và Simin ngồi cạnh nhau trước toà, trình bày lý do ly hôn và nói thẳng về phía máy. Vị thẩm phán chỉ có giọng nói.',
      why: 'Máy ngang tầm mắt nằm đúng chỗ thẩm phán ngồi. Khán giả bị giao vai người phân xử ngay từ phút đầu và không được nghiêng về bên nào bằng góc máy.',
    },
    {
      film: 'Moonlight',
      year: 2016,
      director: 'Barry Jenkins',
      craft: 'Quay phim: James Laxton',
      scene:
        'Ở phần ba, Chiron tìm đến quán ăn nơi Kevin làm bếp. Có những cận cảnh nhân vật nhìn thẳng vào ống kính đặt ngang tầm mắt.',
      why: 'Sau nhiều năm nhân vật né tránh ánh nhìn của người khác, cái nhìn ngang và trực diện trở thành khoảnh khắc được thấy và được thừa nhận.',
    },
  ],
  history:
    'Điện ảnh bắt đầu ở độ cao này vì lý do thực dụng. Máy quay những năm 1890–1900 nằm trên chân gỗ, người quay đứng tay quay manivelle, nên ống kính ở khoảng ngực đến mắt người đứng và khung hình giống tầm nhìn của một khán giả ngồi giữa rạp hát. Theo khảo sát của Barry Salt, quanh 1909–1910 hãng Vitagraph ở Mỹ kéo máy lại gần diễn viên và hạ xuống ngang ngực, trong khi nhiều hãng châu Âu vẫn giữ máy ở tầm mắt và đứng xa hơn. Độ cao máy từ đó thành một biến số có thể chọn.\n\nHệ thống dựng liền mạch của [[classical-hollywood|Hollywood cổ điển]] biến eye-level thành mặc định cho cảnh thoại, vì [[shot-reverse-shot]] và [[eyeline-match]] chỉ khớp khi hai phía cùng độ cao. Howard Hawks là đại diện rõ nhất cho quan niệm đặt máy ngang tầm mắt và không để khán giả nhận ra máy quay. Những người phá chuẩn, như Welles với máy sát sàn hay Ozu với máy thấp, đều được định nghĩa bằng khoảng cách của họ tới mặc định này.\n\nSau chiến tranh, [[italian-neorealism|Tân hiện thực Ý]] và phim tài liệu trực tiếp gắn góc ngang với tư thế nhân chứng. Năm 1957, Sidney Lumet dùng nó như một nấc trong kế hoạch ống kính của 12 Angry Men. Năm 1982, Spielberg quay phần lớn E.T. ở tầm mắt trẻ em, nhắc rằng câu hỏi thật sự là ngang mắt ai. Ngày nay, lời khuyên đầu tiên cho người quay phỏng vấn hay video nói trước máy vẫn là đặt ống kính ngang mắt.',
  milestones: [
    { year: '1895', text: 'Anh em Lumière quay những phim đầu tiên bằng Cinématographe đặt trên chân máy ở tầm người đứng; góc ngang là điểm xuất phát của điện ảnh.' },
    { year: 'khoảng 1910', text: 'Theo Barry Salt, Vitagraph hạ máy xuống ngang ngực và đưa máy lại gần diễn viên, tách khỏi thói quen châu Âu giữ máy ở tầm mắt.' },
    { year: '1930s–1940s', text: 'Hollywood cổ điển chuẩn hoá eye-level cho cảnh thoại; Howard Hawks trở thành cái tên gắn liền với lối quay ngang tầm mắt, không phô máy.' },
    { year: '1957', text: '12 Angry Men dùng eye-level làm nấc giữa trong tiến trình hạ dần độ cao máy để căn phòng ngày càng ngột ngạt.' },
    { year: '1982', text: 'E.T. the Extra-Terrestrial đặt máy ở tầm mắt trẻ em trong phần lớn thời lượng, người lớn thường chỉ hiện từ thắt lưng trở xuống.' },
    { year: '1991', text: 'The Silence of the Lambs phổ biến kiểu cận cảnh ngang mắt với ánh nhìn gần như thẳng vào ống kính.' },
  ],
  artistry:
    'Eye-level thường bị coi là không có phong cách, nhưng chính sự vắng mặt của bình luận là một lập trường. Các đạo diễn tin vào diễn viên và lời thoại, từ Hawks đến Linklater và Farhadi, chọn góc ngang vì nó buộc cảnh phim tự đứng vững: không có phối cảnh nào nói hộ rằng ai mạnh, ai yếu, ai đáng thương. Với họ, nâng hay hạ máy vô cớ là một kiểu nói dối nhỏ.\n\nGiới hạn của nó cũng nằm ở đó. Một bộ phim chỉ quay ngang mắt, cỡ trung, dễ trượt thành quay phủ vô hồn, và nhiều nhà phê bình dùng chính chữ "trung tính" để chê thứ hình ảnh không dám chọn. Những lần eye-level được nhớ lâu đều có một quyết định rõ đằng sau: ngang mắt ai, nhìn lệch hay nhìn thẳng, và khi nào thì rời khỏi nó. Cận cảnh đối diện của Demme hay cảnh trước toà của Farhadi cho thấy góc máy bình thường nhất có thể thành góc máy khó chịu nhất khi nó không cho khán giả đường lùi.',
  ratings: { difficulty: 1, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['realism', 'objectivity', 'intimacy', 'calm'],
  related: [
    { id: 'low-angle', note: 'Hạ máy và ngước lên: nhân vật to ra, có uy thế. Eye-level là mốc để đo độ lệch này.' },
    { id: 'high-angle', note: 'Nâng máy và chúc xuống: nhân vật nhỏ lại. Thường dùng đối lập với eye-level để đánh dấu lúc nhân vật mất thế.' },
    { id: 'shoulder-level', note: 'Thấp hơn eye-level 20–30 cm, tạo góc ngước rất nhẹ; dễ nhầm nhưng cho cảm giác nhân vật vững hơn một chút.' },
    { id: 'shot-reverse-shot', note: 'Cặp cú máy thoại chỉ khớp khi hai phía cùng độ cao máy, và eye-level là độ cao an toàn nhất.' },
    { id: 'eyeline-match', note: 'Hướng nhìn giữa hai cú máy khớp nhau dễ nhất khi cả hai đều đặt ngang tầm mắt.' },
    { id: 'direct-address', note: 'Nhân vật nhìn thẳng ống kính gần như luôn được quay ở eye-level để ánh nhìn rơi đúng vào khán giả.' },
  ],
  references: [
    { title: 'The Five C\'s of Cinematography', author: 'Joseph V. Mascelli', year: 1965, kind: 'book', note: 'Chương về góc máy phân loại level angle, high angle, low angle và cách chọn độ cao máy.' },
    { title: 'Making Movies', author: 'Sidney Lumet', year: 1995, kind: 'book', note: 'Lumet mô tả kế hoạch độ cao máy và ống kính của 12 Angry Men.' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Số liệu về độ cao và khoảng cách máy ở các hãng phim thập niên 1900–1910.' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
