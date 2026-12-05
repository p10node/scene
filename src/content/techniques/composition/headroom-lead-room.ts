import type { Technique } from '../../types';

export default {
  id: 'headroom-lead-room',
  category: 'composition',
  name: 'Headroom & Lead Room',
  nameVi: 'Khoảng trống đầu và khoảng nhìn',
  aliases: ['Headroom', 'Lead room', 'Nose room', 'Looking room', 'Short-siding', 'Khoảng trống phía trước'],
  tagline: 'Chừa một chút không gian trên đỉnh đầu và nhiều hơn phía trước mặt, để nhân vật có chỗ để thở và nơi để nhìn tới.',
  definition:
    'Headroom là khoảng trống giữa đỉnh đầu nhân vật và mép trên khung hình. Lead room, còn gọi là nose room hay looking room, là khoảng trống phía trước mặt nhân vật theo hướng họ nhìn hoặc di chuyển. Theo quy ước cổ điển, headroom vừa đủ để đầu không chạm mép trên nhưng không thừa tới mức nhân vật bị tụt xuống, và mắt thường nằm gần đường một phần ba trên của khung; lead room luôn rộng hơn khoảng trống phía sau lưng.\n\nHai khoảng trống này là phần ứng dụng chi tiết của [[rule-of-thirds|quy tắc một phần ba]] khi quay người. Phá vỡ chúng có chủ đích là một công cụ biểu đạt: thừa headroom làm nhân vật nhỏ bé, bị đè nén; để nhân vật nhìn về phía mép khung gần (short-siding) với khoảng trống lớn sau lưng tạo cảm giác bị dồn ép, bị theo dõi, hoặc bế tắc.',
  purpose: [
    'Tạo cảm giác cân bằng tự nhiên: mắt người xem chờ đợi khoảng trống phía trước hướng nhìn, đáp ứng điều đó giúp khung hình thoải mái.',
    'Dẫn mắt khán giả theo ánh nhìn: lead room chỉ hướng cho khán giả biết nhân vật quan tâm điều gì ngoài khung.',
    'Gợi chuyển động có đích đến: nhân vật đi về phía khoảng trống trông như đang tiến tới; khoảng trống sau lưng trông như bị bỏ lại.',
    'Khi phá vỡ có chủ đích: thừa headroom diễn tả sự nhỏ bé, cô độc; thiếu lead room diễn tả bế tắc, ngột ngạt, hoặc một mối nguy đang tới từ phía sau.',
  ],
  whenToUse: [
    'Mọi cảnh có người: headroom và lead room là quyết định bố cục mặc định của từng khung hình.',
    'Cảnh đối thoại shot-reverse-shot: lead room nhất quán ở hai phía giúp hai nhân vật như đang nhìn nhau qua cú cắt.',
    'Cảnh nhân vật đi bộ, lái xe, chạy: giữ khoảng trống phía trước theo hướng chuyển động.',
    'Phá quy ước khi muốn nhân vật trông bị đè nén, bế tắc, hoặc muốn khán giả bất an về điều gì phía sau họ.',
  ],
  howTo: [
    'Đặt mắt nhân vật gần đường một phần ba trên của khung ở hầu hết cỡ cảnh; ở cận cảnh chặt, có thể cắt bớt đỉnh đầu thay vì để cằm chạm mép dưới.',
    'Headroom giảm dần khi cỡ cảnh chặt lại: rộng ở toàn cảnh, rất ít ở cận cảnh, và gần như bằng không ở cận cảnh đặc tả.',
    'Lead room: khi nhân vật nhìn hoặc đi sang phải, đặt họ ở phần trái khung; khoảng trống phía trước khoảng hai phần ba chiều ngang.',
    'Trong shot-reverse-shot, giữ lead room đối xứng: người A ở trái nhìn phải, người B ở phải nhìn trái, với lượng khoảng trống như nhau.',
    'Khi nhân vật di chuyển, operator điều chỉnh pan để giữ lead room ổn định suốt cú máy, dẫn trước chuyển động một chút.',
    'Bật lưới một phần ba trên màn hình máy quay; kiểm tra headroom ở tỉ lệ khung cuối cùng, nhất là khi sẽ crop sang 2.39:1.',
  ],
  pitfalls: [
    'Thừa headroom vô tình làm nhân vật tụt xuống, khung trông nghiệp dư: kéo mắt về đường một phần ba trên.',
    'Đỉnh đầu chạm mép trên khung: tạo cảm giác bị ép; hoặc chừa khoảng hở, hoặc cắt hẳn qua trán.',
    'Lead room không nhất quán giữa hai góc đối thoại: hai nhân vật trông như không nhìn nhau.',
    'Quên crop khi đổi tỉ lệ: bố cục cho 16:9 rồi chuyển sang 2.39:1 có thể cắt mất đầu nhân vật.',
  ],
  specs: [
    { label: 'Vị trí mắt', value: 'Gần đường một phần ba trên của khung' },
    { label: 'Lead room', value: 'Khoảng 2/3 chiều ngang khung phía trước hướng nhìn' },
    { label: 'Headroom ở cận cảnh', value: 'Rất ít hoặc cắt qua đỉnh đầu' },
    { label: 'Công cụ', value: 'Lưới một phần ba trên màn hình máy quay' },
  ],
  variants: [
    {
      name: 'Headroom chuẩn',
      text: 'Khoảng trống vừa đủ trên đỉnh đầu, mắt gần đường một phần ba trên. Quy ước mặc định của phim và truyền hình.',
    },
    {
      name: 'Lead room chuẩn',
      text: 'Khoảng trống rộng phía trước hướng nhìn hoặc hướng di chuyển, hẹp phía sau. Dẫn mắt khán giả theo nhân vật.',
    },
    {
      name: 'Short-siding',
      text: 'Nhân vật nhìn về phía mép khung gần, khoảng trống lớn sau lưng. Gợi bế tắc, cô lập, bị theo dõi.',
    },
    {
      name: 'Headroom thừa có chủ đích',
      text: 'Nhân vật đặt thấp trong khung, khoảng trống lớn phía trên. Gợi sự nhỏ bé, bị đè nặng bởi môi trường hay đức tin.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Quay phim: Rudolph Maté',
      scene:
        'Phiên toà xử Jeanne gần như được kể hoàn toàn bằng cận cảnh gương mặt, đặt lệch, sát mép khung trên nền tường trắng trống trơn. Có khung để mắt Jeanne ở một phần ba dưới, phía trên chỉ là tường; có khung xén mất một phần gương mặt, phá bỏ quy ước headroom và lead room.',
      why: 'Những khung hình bất thường tước đi điểm tựa không gian của khán giả, giam Jeanne trong những gương mặt thẩm phán. Cảm giác ngột ngạt và bị dồn ép đến từ chính bố cục.',
    },
    {
      film: 'Elephant',
      year: 2003,
      director: 'Gus Van Sant',
      craft: 'Quay phim: Harris Savides',
      scene:
        'Máy bám sau lưng các học sinh trong những cú máy dài qua hành lang trường học. Khán giả thường thấy gáy nhân vật, không có khoảng nhìn phía trước, không biết điều gì chờ họ ở góc tiếp theo.',
      why: 'Việc tước bỏ lead room khiến khán giả đi cùng nhân vật mà không thấy trước được tương lai, đúng như các học sinh không biết thảm kịch sắp xảy ra.',
    },
    {
      film: 'Ida',
      year: 2013,
      director: 'Paweł Pawlikowski',
      scene:
        'Trong khung 1.37:1 đen trắng, nữ tu trẻ Anna thường được đặt ở đáy khung, đầu gần mép dưới, phía trên là khoảng trống lớn của tường, trần, bầu trời.',
      why: 'Headroom thừa có chủ đích làm nhân vật nhỏ bé, bị đè nặng bởi lịch sử và đức tin. Khoảng trống phía trên như một sự hiện diện vô hình, gánh nặng mà cô mang theo.',
    },
    {
      film: 'Son of Saul',
      year: 2015,
      director: 'László Nemes',
      craft: 'Quay phim: Mátyás Erdély',
      scene:
        'Máy dính sát Saul, một tù nhân trong trại Auschwitz, thường quay cận gương mặt hoặc sau gáy anh trong khung 1.37:1; xung quanh mờ nhoè vì độ sâu trường ảnh rất mỏng.',
      why: 'Không có lead room, không có không gian để nhìn thấy. Khán giả bị giam trong tầm nhìn hẹp của Saul, nỗi kinh hoàng xung quanh chỉ hiện ra lờ mờ ở rìa khung.',
    },
  ],
  history:
    'Các nguyên tắc về khoảng trống quanh chủ thể có nguồn gốc từ hội hoạ chân dung và nhiếp ảnh, nơi người nghệ sĩ từ lâu đã chừa khoảng trống phía trước hướng nhìn để bức tranh cân bằng. Điện ảnh kế thừa chúng từ những năm đầu, và hệ thống [[classical-hollywood|Hollywood cổ điển]] biến chúng thành thói quen sản xuất mặc định: mắt gần đường một phần ba trên, khoảng nhìn rộng hơn khoảng sau lưng.\n\nTruyền hình từ thập niên 1950 hệ thống hoá các quy ước này trong sách hướng dẫn cho operator, kèm vùng an toàn (safe area) vì TV cũ cắt bớt mép hình. Các thuật ngữ headroom, lead room, nose room trở thành từ vựng chuẩn của nghề.\n\nĐiện ảnh nghệ thuật từ lâu đã phá vỡ các quy ước này. Carl Theodor Dreyer trong The Passion of Joan of Arc (1928) đặt gương mặt sát mép khung. Từ thập niên 2000, nhiều phim dùng headroom thừa hoặc short-siding như phong cách chủ đạo, như Ida của Paweł Pawlikowski, và các khung hẹp như Son of Saul tước bỏ hoàn toàn khoảng nhìn để giam khán giả trong tầm mắt nhân vật.',
  milestones: [
    { year: '1928', text: 'The Passion of Joan of Arc phá bỏ quy ước headroom với những cận cảnh lệch, sát mép khung.' },
    { year: '1930s', text: 'Hollywood cổ điển chuẩn hoá headroom và lead room thành thói quen sản xuất.' },
    { year: '1950s', text: 'Truyền hình hệ thống hoá các quy ước kèm vùng an toàn cho màn hình cắt mép.' },
    { year: '2013', text: 'Ida dùng headroom thừa có chủ đích làm phong cách chủ đạo.' },
    { year: '2015', text: 'Son of Saul tước bỏ lead room, giam khán giả trong tầm nhìn nhân vật.' },
  ],
  artistry:
    'Headroom và lead room là ngữ pháp cơ bản nhất của bố cục quay người: khán giả không để ý khi chúng đúng, nhưng cảm thấy ngay khi chúng sai. Giá trị của chúng là tạo cảm giác cân bằng và dẫn mắt theo ánh nhìn nhân vật mà không cần lời giải thích.\n\nChính vì khán giả đã quen với quy ước, việc phá vỡ chúng mang sức biểu đạt lớn. Dreyer, Pawlikowski, Nemes cho thấy khoảng trống có thể là gánh nặng, sự vắng mặt có thể là nỗi sợ. Nhưng short-siding và headroom thừa đã trở thành mốt trong phim và quảng cáo hiện đại, dễ thành sáo khi dùng chỉ để trông "nghệ thuật" mà không gắn với trạng thái nhân vật.',
  ratings: { difficulty: 1, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['isolation', 'unease', 'vulnerability', 'calm'],
  related: [
    { id: 'rule-of-thirds', note: 'Headroom và lead room là ứng dụng chi tiết của quy tắc một phần ba khi quay người.' },
    { id: 'negative-space', note: 'Headroom thừa và short-siding là cách dùng khoảng trống âm để diễn tả cô độc, bế tắc.' },
    { id: 'shot-reverse-shot', note: 'Lead room đối xứng giữa hai góc giúp hai nhân vật như nhìn nhau qua cú cắt.' },
    { id: 'aspect-ratio', note: 'Tỉ lệ khung quyết định lượng khoảng trống phía trên và phía trước nhân vật.' },
    { id: 'center-framing', note: 'Bố cục trung tâm bỏ qua lead room, đặt nhân vật nhìn thẳng hoặc đối xứng.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Lead room', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Lead_room' },
    { title: 'Headroom (photographic framing)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Headroom_(photographic_framing)' },
  ],
} satisfies Technique;
