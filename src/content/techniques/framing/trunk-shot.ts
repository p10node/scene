import type { Technique } from '../../types';

export default {
  id: 'trunk-shot',
  category: 'framing',
  name: 'Trunk Shot',
  nameVi: 'Cảnh từ cốp xe',
  aliases: ['Trunk POV', 'Boot shot', 'Góc máy từ cốp xe'],
  tagline: 'Máy nằm dưới đáy cốp xe nhìn lên những gương mặt đang cúi xuống, đóng khung bởi nắp cốp và bầu trời phía sau.',
  definition:
    'Trunk shot (cảnh từ cốp xe) là cú máy đặt bên trong cốp ô tô, nhìn ngược lên những nhân vật đứng bên ngoài khi nắp cốp mở ra. Khung hình gần như luôn giống nhau: một hoặc vài người cúi nhìn xuống, ánh sáng hắt từ trên, mép cốp và nắp cốp tạo thành một khung bao quanh họ, hậu cảnh là bầu trời hoặc đèn đường. Góc máy thấp và ống kính rộng làm các nhân vật trông cao lớn, áp đảo.\n\nVề bản chất, đây là [[point-of-view|cảnh điểm nhìn]] của thứ nằm trong cốp, thường là một nạn nhân, một cái xác, một túi tiền hay kho vũ khí, kết hợp với [[low-angle|góc máy thấp]]. Nó khác một góc thấp thông thường ở chỗ khán giả bị nhốt vào một vị trí cụ thể và bất lực. Kỹ thuật gắn chặt với [[quentin-tarantino|Quentin Tarantino]] đến mức nhiều người coi nó là chữ ký của ông.',
  purpose: [
    'Đặt khán giả vào vị trí bị khống chế: nhìn từ đáy cốp lên, ta ở chỗ của nạn nhân hay món hàng, còn những người đứng trên nắm toàn quyền.',
    'Phô diễn quyền lực và đe doạ: góc thấp, ống rộng làm nhân vật cao to, gương mặt họ chiếm khung trong lúc cân nhắc số phận thứ nằm dưới.',
    'Tạo [[frame-within-frame|khung trong khung]] tự nhiên: mép cốp và nắp cốp gom các nhân vật vào một hình chữ nhật, gọn gàng cho cảnh nhóm.',
    'Tạo nhịp hài đen: những câu chuyện vặt vãnh diễn ra ngay trên đầu một nạn nhân biến bạo lực thành thứ quen thuộc đến lạnh người.',
    'Phát lộ: khoảnh khắc nắp cốp mở ra cũng là lúc khán giả biết thứ gì đang được chở theo.',
  ],
  whenToUse: [
    'Phim tội phạm, phim gangster: cảnh mở cốp để lấy vũ khí, kiểm tra con tin, nhét một cái xác.',
    'Khi muốn khán giả cảm thấy vị trí của nạn nhân mà không cần cho thấy gương mặt nạn nhân.',
    'Cảnh nhóm cần một khung gọn và có cá tính cho nhiều người cùng nhìn xuống một thứ.',
    'Hài kịch nhại phim hành động, nơi khung hình quen thuộc gợi lại cả một thể loại.',
    'Tránh dùng nếu phim không có lý do để nhìn từ trong cốp: nó dễ thành một trích dẫn phong cách Tarantino rỗng nghĩa.',
  ],
  howTo: [
    'Chọn ống rộng 14–24mm (Super 35) để lấy trọn nắp cốp mở và các gương mặt trong một khung ở khoảng cách chỉ 0,8–1,2 m.',
    'Đặt máy sát đáy cốp, hướng lên gần như thẳng đứng, kê trên túi cát hoặc hi-hat. Máy nhỏ như mirrorless hay máy hành động dễ nhét vừa cốp hơn máy điện ảnh cỡ lớn.',
    'Nếu cốp quá chật, cân nhắc cốp giả: bộ nắp và thành cốp đặt trên giá ở trường quay, hoặc tháo tấm sàn cốp để hạ máy thấp hơn.',
    'Blocking: diễn viên đứng sát mép cốp, cúi người, nhìn vào một mốc cụ thể dưới đáy cốp (vị trí nạn nhân hoặc đồ vật), không nhìn vào ống kính trừ khi muốn họ nói thẳng với khán giả.',
    'Ánh sáng: ban ngày lấy bầu trời làm nền, thêm tấm hắt hoặc đèn mềm từ trong cốp hắt lên mặt để gương mặt không chìm tối; ban đêm thêm một đèn nhỏ mô phỏng bóng đèn cốp.',
    'Lấy nét vào mắt diễn viên gần nhất; khép khẩu T4–T5.6 để những gương mặt đứng lệch nhau vài chục centimet đều nét.',
    'Phương án ít tiền: điện thoại hoặc máy hành động gắn chắc dưới đáy cốp, quay khung rộng rồi crop lại ở hậu kỳ.',
  ],
  pitfalls: [
    'Gương mặt tối thành bóng đen vì nền trời quá sáng. Đo sáng cho da mặt và bổ sung đèn hoặc tấm hắt từ dưới lên.',
    'Méo hình quá mức khi đặt ống siêu rộng sát mặt diễn viên, nhân vật thành biếm hoạ ngoài ý muốn.',
    'Lộ máy, dây cáp hoặc tay người quay ở mép cốp. Kiểm tra khung qua màn hình phụ vì người quay không thể nhìn qua kính ngắm.',
    'Dùng như một mánh trích dẫn: trunk shot nhại Tarantino đã quá quen, đặt sai chỗ sẽ kéo khán giả ra khỏi câu chuyện.',
  ],
  specs: [
    { label: 'Ống kính', value: '14–24mm (Super 35)' },
    { label: 'Khoảng cách tới mặt', value: '0,8–1,2 m' },
    { label: 'Hướng máy', value: 'Ngửa lên từ đáy cốp, gần như thẳng đứng' },
    { label: 'Thiết bị', value: 'Túi cát hoặc hi-hat, máy nhỏ, màn hình phụ; tuỳ chọn cốp giả' },
  ],
  variants: [
    {
      name: 'Trunk shot cổ điển',
      text: 'Nắp cốp mở, các nhân vật cúi nhìn xuống thứ được chở theo. Kiểu Tarantino dùng trong Reservoir Dogs và Pulp Fiction.',
    },
    {
      name: 'Trong cốp',
      text: 'Máy nằm cùng các nhân vật bị nhốt trong cốp tối, khung chật và gần. Out of Sight dùng nó cho một cảnh tình cảm hơn là đe doạ.',
    },
    {
      name: 'Góc nhìn từ mặt đất',
      text: 'Cùng ngữ pháp nhưng không có cốp: máy nằm ở vị trí người bị khống chế dưới đất, nhìn lên kẻ đứng trên, như cảnh kết Inglourious Basterds.',
    },
    {
      name: 'Góc nhìn từ vật chứa',
      text: 'Họ hàng của trunk shot: máy đặt trong tủ lạnh, lò nướng, tủ đồ, hộp thư và nhìn ra khi cửa mở. Phổ biến trong quảng cáo và phim hài.',
    },
  ],
  examples: [
    {
      film: 'Reservoir Dogs',
      year: 1992,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Andrzej Sekuła',
      scene:
        'Mr. Blonde dẫn Mr. White và Mr. Pink ra xe để cho họ xem "món quà": một viên cảnh sát bị trói trong cốp. Máy nhìn từ trong cốp lên ba gã đàn ông đang cúi xuống.',
      why: 'Ngay từ phim đầu tay, Tarantino dùng góc cốp xe để đặt khán giả vào chỗ của nạn nhân. Ba gương mặt bàn tán phía trên báo trước sự tàn bạo sắp diễn ra trong nhà kho.',
    },
    {
      film: 'Pulp Fiction',
      year: 1994,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Andrzej Sekuła',
      scene:
        'Jules và Vincent mở cốp xe lấy súng trước khi lên căn hộ thu hồi chiếc va li cho ông trùm. Máy nằm trong cốp, nhìn lên hai gã sát thủ mặc vest đen đang nói chuyện phiếm.',
      why: 'Khung hình gói trọn tông giọng của phim: bạo lực được chuẩn bị giữa những câu chuyện tầm phào. Đây là trunk shot thường được nhắc tới đầu tiên mỗi khi nói về kỹ thuật này.',
    },
    {
      film: 'Jackie Brown',
      year: 1997,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Guillermo Navarro',
      scene:
        'Ordell thuyết phục Beaumont chui vào cốp xe để "phục kích" giúp hắn trong một phi vụ. Cả cuộc mặc cả được quay từ trong cốp, máy nhìn ngược lên hai người đứng bên mép cốp, Ordell vừa cười vừa dỗ dành.',
      why: 'Khán giả ở sẵn chỗ của Beaumont nên linh cảm điều anh ta chưa dám tin: chuyến đi này không có đường về. Góc máy biến vẻ thân thiện của Ordell thành lời đe doạ.',
    },
    {
      film: 'Out of Sight',
      year: 1998,
      director: 'Steven Soderbergh',
      craft: 'Quay phim: Elliot Davis',
      scene:
        'Vượt ngục xong, Jack Foley bắt cóc nữ cảnh sát liên bang Karen Sisco và cả hai bị nhét chung vào cốp xe. Trong bóng tối chật chội, họ nằm sát nhau trò chuyện về những bộ phim cũ.',
      why: 'Soderbergh lấy không gian quen thuộc của phim tội phạm và đổi nghĩa nó: thay vì đe doạ, chiếc cốp thành nơi thân mật bất đắc dĩ, nơi mối quan hệ của hai người bắt đầu.',
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      director: 'Quentin Tarantino',
      craft: 'Quay phim: Robert Richardson',
      scene:
        'Cảnh kết: Aldo Raine và Utivich ghì Hans Landa xuống đất trong rừng. Máy đặt ở vị trí của Landa, nhìn ngược lên khi Aldo khắc dấu chữ thập ngoặc lên trán hắn rồi cúi nhìn thẳng vào ống kính.',
      why: 'Không có chiếc xe nào, nhưng ngữ pháp vẫn là của trunk shot: kẻ bại nằm dưới, kẻ thắng đứng trên nhìn xuống. Tarantino để khán giả nhận cái nhìn cuối của Aldo như chính mình là người bị đánh dấu.',
    },
  ],
  history:
    'Không ai xác định chắc chắn trunk shot xuất hiện lần đầu khi nào; góc máy từ trong một vật chứa nhìn ra đã có rải rác trong phim tội phạm từ trước. Nhưng cái tên và vị thế của nó gắn với Tarantino. Trong Reservoir Dogs (1992), ông đặt máy vào cốp xe của Mr. Blonde, rồi lặp lại trong Pulp Fiction (1994) và Jackie Brown (1997), biến một giải pháp góc máy thành chữ ký nhận ra ngay.\n\nSức hút của nó đi cùng làn sóng phim tội phạm độc lập Mỹ thập niên 1990. Nhiều phim chịu ảnh hưởng Tarantino bắt chước cả lối thoại tầm phào lẫn cú máy cốp xe, và đến cuối thập niên, khung hình này đã đủ quen để Steven Soderbergh đảo nghĩa nó trong Out of Sight (1998). Bản thân Tarantino tiếp tục biến tấu, như góc nhìn từ mặt đất ở cảnh kết Inglourious Basterds (2009).\n\nVới máy phim 35mm cồng kềnh, đặt máy vừa một chiếc cốp thật không dễ, nên các đoàn phim có thể phải tính tới cốp giả hoặc tháo một phần thân xe. Máy kỹ thuật số nhỏ gọn, máy hành động và điện thoại từ thập niên 2010 khiến góc nhìn từ bên trong vật chứa trở nên rẻ và phổ biến: cốp xe, tủ lạnh, lò nướng, máy giặt đều thành chỗ đặt máy trong quảng cáo, video ca nhạc và phim hài.',
  milestones: [
    { year: '1992', text: 'Reservoir Dogs có trunk shot đầu tiên của Tarantino, nhìn lên ba gã cướp từ cốp xe của Mr. Blonde.' },
    { year: '1994', text: 'Pulp Fiction đưa khung hình Jules và Vincent nhìn vào cốp xe thành hình ảnh quen thuộc với đại chúng.' },
    { year: '1997', text: 'Jackie Brown lặp lại kỹ thuật, khẳng định nó là chữ ký của Tarantino.' },
    { year: '1998', text: 'Out of Sight đặt máy vào trong cốp cùng hai nhân vật, đổi nghĩa không gian đe doạ thành thân mật.' },
    { year: '2009', text: 'Inglourious Basterds chuyển ngữ pháp trunk shot xuống mặt đất ở cảnh kết.' },
    { year: '2010s', text: 'Máy hành động và điện thoại khiến góc nhìn từ bên trong vật chứa thành thủ pháp phổ biến của quảng cáo và video mạng.' },
  ],
  artistry:
    'Trunk shot là ví dụ hiếm hoi về một góc máy được định danh gần như hoàn toàn bởi một đạo diễn. Ở Tarantino, nó vận hành trên hai tầng: bề mặt là một khung hình ngầu, có tính đồ hoạ, gói gọn nhóm nhân vật trong một hình chữ nhật; bên dưới là một vị trí đạo đức khó chịu, vì khán giả luôn ở chỗ của kẻ bị nhốt, bị bàn tán, bị định đoạt. Sự pha trộn giữa sành điệu và tàn nhẫn đó chính là giọng điệu của phim ông.\n\nVì quá gắn với một tác giả, trunk shot nhanh chóng thành dấu hiệu trích dẫn. Khi phim khác dùng nó, khán giả nghĩ tới Tarantino trước khi nghĩ tới câu chuyện, và nhiều lần bắt chước chỉ còn là tư thế. Những biến tấu đáng giá là những lần đổi được nghĩa của khung hình: Soderbergh biến chiếc cốp thành nơi thân mật, Tarantino tự mình đưa góc nhìn đó ra khỏi chiếc xe. Câu hỏi nên đặt ra trước mỗi trunk shot: ai, hoặc thứ gì, đang nằm ở vị trí của máy.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['vulnerability', 'power', 'tension', 'comedy', 'dread'],
  related: [
    { id: 'low-angle', note: 'Nền tảng của trunk shot: máy thấp nhìn lên làm nhân vật áp đảo.' },
    { id: 'point-of-view', note: 'Trunk shot là POV của thứ nằm trong cốp, thường là nạn nhân hoặc món hàng.' },
    { id: 'worms-eye-view', note: 'Cực hạn của góc thấp; trunk shot là một dạng nhìn từ dưới lên có khung cụ thể.' },
    { id: 'frame-within-frame', note: 'Mép cốp và nắp cốp tạo khung phụ gom các nhân vật lại.' },
    { id: 'wide-angle-lens', note: 'Ống rộng cần để lấy trọn nắp cốp và các gương mặt ở cự ly gần, đồng thời làm họ cao lớn.' },
    { id: 'group-shot', note: 'Trunk shot thường là một cảnh nhóm: nhiều người cùng cúi nhìn một thứ.' },
  ],
  references: [
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'The Filmmaker\'s Eye', author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Quentin Tarantino', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Quentin_Tarantino', note: 'Tiểu sử và phong cách của đạo diễn gắn liền với kỹ thuật này.' },
  ],
} satisfies Technique;
