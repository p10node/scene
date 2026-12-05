import type { Technique } from '../../types';

export default {
  id: '180-degree-rule',
  category: 'composition',
  name: '180-Degree Rule',
  nameVi: 'Quy tắc 180 độ',
  aliases: ['Axis of action', 'Line of action', 'Trục hành động', 'Quy tắc trục', 'Règle des 180 degrés'],
  tagline: 'Một đường thẳng vô hình nối hai nhân vật; máy ở yên một phía để người bên trái luôn nhìn sang phải và ngược lại.',
  definition:
    'Quy tắc 180 độ là nguyên tắc giữ máy quay ở cùng một phía của trục hành động, đường thẳng tưởng tượng nối hai nhân vật đang đối thoại hoặc chạy dọc hướng chuyển động. Chừng nào mọi vị trí máy nằm trong nửa vòng tròn 180 độ ở một phía của trục, nhân vật A luôn ở bên trái và nhìn sang phải, nhân vật B luôn ở bên phải và nhìn sang trái, xe chạy từ trái sang phải sẽ tiếp tục chạy như vậy qua các cú cắt.\n\nKhi máy vượt trục (crossing the line), hướng nhìn và hướng chuyển động bị lật trên màn hình: hai người đang nói chuyện bỗng như cùng nhìn về một phía, đoàn quân đang tiến bỗng như quay đầu. Quy tắc này là xương sống của [[continuity-editing|dựng phim liên tục]], đặc biệt của [[shot-reverse-shot]] và [[eyeline-match]], giúp khán giả giữ được bản đồ không gian mà không phải để ý tới nó.',
  purpose: [
    'Giữ bản đồ không gian ổn định: khán giả biết ai ở đâu, ai nhìn ai, kể cả khi chưa từng thấy toàn cảnh.',
    'Làm cú cắt vô hình: khi hướng nhìn và hướng chuyển động nhất quán, khán giả không nhận ra cú cắt và tập trung vào câu chuyện.',
    'Giữ hướng hành trình: nhân vật luôn đi theo một hướng trên màn hình cho cảm giác tiến về đích; đổi hướng báo hiệu quay về hoặc đổi chiều số phận.',
    'Khi cố ý vượt trục: tạo hỗn loạn, mất phương hướng, hoặc đánh dấu bước ngoặt trong quan hệ giữa hai nhân vật.',
  ],
  whenToUse: [
    'Mọi cảnh đối thoại dựng bằng shot-reverse-shot, nhất là khi quay nhiều góc và nhiều take.',
    'Cảnh rượt đuổi, hành quân, đua xe cần khán giả biết ai đuổi ai và về hướng nào.',
    'Cảnh nhiều nhân vật quanh bàn: chọn trục theo cặp nhân vật đang nói và đổi trục có chủ đích.',
    'Cố ý vượt trục khi muốn khán giả mất phương hướng, hoặc khi quan hệ quyền lực giữa hai nhân vật đảo chiều.',
  ],
  howTo: [
    'Vẽ sơ đồ từ trên xuống: đặt nhân vật, kẻ trục hành động qua hai người, đánh dấu nửa vòng tròn được phép đặt máy.',
    'Quay master shot trước để xác lập không gian, rồi quay các góc over-the-shoulder và cận cảnh trong cùng nửa vòng tròn.',
    'Giữ hướng nhìn nhất quán: người bên trái nhìn sang phải khung, người bên phải nhìn sang trái; mắt diễn viên nhìn gần mép ống kính phía tương ứng.',
    'Muốn vượt trục mà không gây rối, dùng một trong các cách: máy di chuyển qua trục trong cùng một cú máy, chèn một cú máy nằm ngay trên trục (nhân vật nhìn thẳng ống kính hoặc đi thẳng về phía máy), hoặc để nhân vật di chuyển tạo trục mới.',
    'Với cảnh chuyển động, xác định hướng đi trên màn hình (trái sang phải hay ngược lại) cho cả chặng đường và ghi vào kịch bản phân cảnh.',
    'Script supervisor (thư ký trường quay) ghi lại vị trí trục và hướng nhìn cho mỗi setup để giữ nhất quán qua các ngày quay.',
  ],
  pitfalls: [
    'Vượt trục vô tình khi đổi setup giữa ngày quay: dùng sơ đồ trên giấy và có script supervisor kiểm tra.',
    'Cảnh nhiều nhân vật không xác định rõ trục cho từng cặp: hướng nhìn rối, khán giả không biết ai nói với ai.',
    'Đổi hướng di chuyển giữa hai cú máy rượt đuổi: kẻ đuổi và người bị đuổi trông như đang chạy về phía nhau.',
    'Tuân thủ máy móc tới mức hình ảnh nhàm chán: quy tắc phục vụ sự rõ ràng, không cấm sáng tạo khi có lý do.',
  ],
  specs: [
    { label: 'Phạm vi đặt máy', value: 'Nửa vòng tròn 180° ở một phía của trục' },
    { label: 'Cách vượt trục hợp lệ', value: 'Máy di chuyển qua trục, cú máy trên trục, nhân vật đổi vị trí' },
    { label: 'Người kiểm soát', value: 'Đạo diễn, quay phim, script supervisor' },
    { label: 'Công cụ', value: 'Sơ đồ từ trên xuống (floor plan), kịch bản phân cảnh' },
  ],
  variants: [
    {
      name: 'Trục đối thoại',
      text: 'Đường thẳng nối hai nhân vật đang nói chuyện. Giữ hướng nhìn nhất quán trong shot-reverse-shot.',
    },
    {
      name: 'Trục chuyển động',
      text: 'Đường thẳng dọc hướng di chuyển của nhân vật hoặc phương tiện. Giữ hướng đi trên màn hình nhất quán qua các cú cắt.',
    },
    {
      name: 'Vượt trục có chủ đích',
      text: 'Cố ý đặt máy sang phía bên kia trục để tạo cảm giác mất phương hướng hoặc báo hiệu quan hệ giữa hai nhân vật thay đổi.',
    },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujirō Ozu',
      craft: 'Quay phim: Yūharu Atsuta',
      scene:
        'Trong các cảnh hai vợ chồng già ngồi trò chuyện với con cái, Ozu thường đặt máy ở các góc vượt trục, nên hai người đối thoại có lúc cùng nhìn về một hướng trên màn hình.',
      why: 'Ozu dựng không gian 360 độ thay cho nửa vòng tròn của Hollywood. Thay vì giấu cú cắt, ông để khán giả cảm nhận từng góc nhìn như một khung tranh riêng, tạo nhịp điệu điềm tĩnh và khách quan đặc trưng.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Quay phim: John Alcott',
      scene:
        'Jack nói chuyện với người quản gia Grady trong phòng vệ sinh màu đỏ. Nhiều phân tích chỉ ra rằng ngay sau khi Grady xưng tên, phim cắt sang một góc ở phía bên kia trục khiến hai người đổi chỗ trên màn hình, và cảnh còn vượt trục thêm khi Grady bắt đầu lộ bản chất.',
      why: 'Vượt trục làm khán giả mất định hướng mà không biết vì sao, đúng lúc thế giới của Jack bắt đầu lật ngược. Kỹ thuật được dùng như tín hiệu ngầm của sự bất thường.',
    },
    {
      film: 'Heat',
      year: 1995,
      director: 'Michael Mann',
      craft: 'Quay phim: Dante Spinotti',
      scene:
        'Thám tử Hanna và tên cướp McCauley ngồi đối diện nhau trong quán ăn. Cảnh dựng bằng shot-reverse-shot qua vai, máy giữ chặt một phía của trục suốt cuộc đối thoại.',
      why: 'Sự nhất quán tuyệt đối của trục đặt hai người như hai cực đối xứng: cùng cỡ cảnh, cùng góc, nhìn thẳng vào nhau. Khán giả cảm nhận sự ngang hàng của hai đối thủ chỉ qua cách dựng hình.',
    },
    {
      film: 'The Lord of the Rings: The Two Towers',
      year: 2002,
      director: 'Peter Jackson',
      craft: 'Quay phim: Andrew Lesnie',
      scene:
        'Sméagol tranh cãi với nhân cách Gollum của chính mình. Cảnh được dựng như một cuộc đối thoại shot-reverse-shot giữa hai người, mỗi nhân cách nhìn về một hướng khác nhau trên màn hình.',
      why: 'Phim dùng chính ngữ pháp của quy tắc 180 độ để tạo ra hai nhân vật từ một diễn viên. Khán giả đọc cảnh như cuộc đối thoại thật và cảm nhận sự chia rẽ bên trong nhân vật.',
    },
  ],
  history:
    'Quy tắc 180 độ hình thành cùng với ngôn ngữ dựng phim liên tục trong thập niên 1910, khi các nhà làm phim Mỹ bắt đầu chia một cảnh thành nhiều cú máy và nhận ra rằng hướng nhìn, hướng chuyển động phải nhất quán để khán giả không bị lạc. Đến thập niên 1920, hệ thống [[classical-hollywood|Hollywood cổ điển]] đã chuẩn hoá nó thành thói quen sản xuất: master shot, rồi các góc qua vai và cận cảnh trong cùng một phía của trục.\n\nThời phim nói, khi đối thoại chiếm trung tâm, quy tắc trở thành nền tảng của shot-reverse-shot. Các sách giáo khoa nghề như "The Five C\'s of Cinematography" (1965) của Joseph V. Mascelli hệ thống hoá nó cho các thế hệ sau.\n\nNgay trong thời cổ điển, có những đạo diễn đi ngược. [[yasujiro-ozu|Ozu]] dựng không gian theo vòng tròn 360 độ, vượt trục thường xuyên mà vẫn giữ cảnh mạch lạc. Các nhà làm phim [[french-new-wave|Làn sóng mới Pháp]] phá bỏ quy tắc như một tuyên ngôn. Ngày nay quy tắc 180 độ vẫn là mặc định trong phim thương mại, và việc vượt trục có chủ đích trở thành công cụ biểu đạt quen thuộc.',
  milestones: [
    { year: '1910s', text: 'Dựng phim liên tục hình thành ở Mỹ, hướng nhìn và hướng chuyển động bắt đầu được giữ nhất quán qua các cú cắt.' },
    { year: '1920s', text: 'Hollywood cổ điển chuẩn hoá quy trình master shot và shot-reverse-shot trong cùng một phía của trục.' },
    { year: '1953', text: 'Tokyo Story của Ozu vượt trục thường xuyên, xây dựng không gian 360 độ.' },
    { year: '1965', text: 'Joseph V. Mascelli hệ thống hoá quy tắc trục trong "The Five C\'s of Cinematography".' },
    { year: '2002', text: 'The Two Towers dùng shot-reverse-shot để dựng cuộc đối thoại giữa hai nhân cách của Gollum.' },
  ],
  artistry:
    'Quy tắc 180 độ là ngữ pháp vô hình của điện ảnh: khán giả không biết nó tồn tại cho tới khi nó bị phá vỡ. Giá trị của nó là giải phóng sự chú ý: khi không phải lo ai ở đâu, khán giả tập trung trọn vẹn vào gương mặt và lời thoại. Gần như mọi phim thương mại hiện nay vẫn tuân theo nó.\n\nChính vì quá quen, vượt trục trở thành một công cụ biểu đạt mạnh. Ozu cho thấy quy tắc không phải chân lý, rằng có thể xây dựng một thế giới mạch lạc theo cách khác. Kubrick và nhiều đạo diễn dùng việc vượt trục như tín hiệu ngầm của sự bất thường. Giới hạn là tuân thủ máy móc: quy tắc là phương tiện cho sự rõ ràng, không phải mục đích, và cảnh phim tuân thủ hoàn hảo vẫn có thể nhàm chán.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['objectivity', 'realism', 'chaos', 'unease'],
  related: [
    { id: 'shot-reverse-shot', note: 'Kỹ thuật dựng đối thoại phụ thuộc hoàn toàn vào quy tắc 180 độ để giữ hướng nhìn nhất quán.' },
    { id: 'eyeline-match', note: 'Khớp hướng nhìn giữa các cú cắt chỉ hoạt động khi máy ở cùng một phía của trục.' },
    { id: 'continuity-editing', note: 'Quy tắc 180 độ là trụ cột của hệ thống dựng phim liên tục.' },
    { id: '30-degree-rule', note: 'Quy tắc đi cặp: 180 độ giới hạn phía đặt máy, 30 độ yêu cầu đổi góc đủ lớn giữa hai cú máy liên tiếp.' },
    { id: 'over-the-shoulder', note: 'Góc qua vai là cách phổ biến nhất để xác lập trục trong cảnh đối thoại.' },
    { id: 'master-shot', note: 'Master shot xác lập không gian và trục trước khi chia nhỏ thành các góc gần.' },
  ],
  references: [
    { title: `The Five C's of Cinematography`, author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: '180-degree rule', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/180-degree_rule' },
  ],
} satisfies Technique;
