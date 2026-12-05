import type { Technique } from '../../types';

export default {
  id: 'soft-focus',
  category: 'lens',
  name: 'Soft Focus',
  nameVi: 'Nét mềm',
  aliases: ['Diffusion', 'Soft style', 'Nét dịu', 'Hiệu ứng mờ ảo', 'Vaseline lens'],
  tagline: 'Hình vẫn đúng nét nhưng được phủ một lớp sương mỏng: vùng sáng toả quầng, đường viền dịu lại, làn da mịn như trong mơ.',
  definition:
    'Soft focus là lối làm mềm hình ảnh có chủ đích bằng cách đặt một lớp khuếch tán trên đường đi của ánh sáng: filter diffusion, lưới hoặc tất mỏng căng trước hay sau ống kính, vaseline trên kính, hoặc ống kính có quang sai cầu cố ý. Một phần ánh sáng vẫn hội tụ đúng, phần còn lại bị tán ra quanh nó. Hình giữ được cấu trúc chính nhưng mất chi tiết nhỏ như nếp nhăn, lỗ chân lông; vùng sáng lan thành quầng vào vùng tối; độ tương phản giảm.\n\nĐây không phải hình mất nét: hình mất nét nhoè đều, còn hình nét mềm có một lõi sắc dưới lớp sương. Nó cũng khác [[shallow-focus|lấy nét nông]], nơi mặt phẳng nét sắc hoàn toàn và chỉ phần trước sau nó nhoè. Soft focus tác động lên cả khung và cần vùng sáng mạnh, nhất là [[backlight|ánh sáng ngược]], thì quầng toả mới hiện ra.',
  purpose: [
    'Lý tưởng hoá gương mặt: xoá khuyết điểm trên da, làm dịu đường nét, khiến diễn viên trông trẻ và rạng rỡ hơn. Đây là lý do nó ra đời.',
    'Đánh dấu hồi ức, giấc mơ, tưởng tượng: hình ảnh bớt chi tiết giống cách trí nhớ giữ lại sự việc, có hình dạng mà không có góc cạnh.',
    'Tạo không khí lãng mạn: ánh sáng toả quầng quanh tóc, nến, cửa sổ làm cảnh phim có vẻ ấm và được che chở.',
    'Gợi thời kỳ: phim cổ trang và phim bối cảnh quá khứ dùng nét mềm để hình ảnh giống tranh hoặc ảnh cũ thay vì sắc lạnh như video.',
    'Làm dịu hình ảnh kỹ thuật số: cảm biến độ phân giải cao phơi bày mọi chi tiết da và lớp trang điểm, một chút khuếch tán trả lại sự dễ chịu.',
  ],
  whenToUse: [
    'Cận cảnh nhân vật trong khoảnh khắc yêu, nhớ, mơ, khi muốn khán giả nhìn họ qua cảm xúc của người khác.',
    'Trường đoạn hồi tưởng hoặc tưởng tượng cần tách khỏi hiện tại của phim.',
    'Phim cổ trang, phim về tuổi thơ, phim có chất huyền ảo.',
    'Quay kỹ thuật số độ phân giải cao khi gương mặt diễn viên cần được nâng đỡ.',
    'Không nên dùng cho cảnh cần sự thô ráp, chân thực, hoặc chỉ dùng cho nữ diễn viên trong một cảnh đối thoại: sự lệch chất hình giữa hai phía sẽ lộ rõ.',
  ],
  howTo: [
    'Chọn công cụ khuếch tán. Filter kính có cấp độ, thường từ 1/8 đến 2: loại "mist" làm toả quầng vùng sáng và nâng vùng tối; loại "soft" làm mịn chi tiết mà ít ảnh hưởng tương phản. Lưới và tất cho quầng kiểu cổ điển.',
    'Bắt đầu nhẹ: cấp 1/8 hoặc 1/4 cho cận cảnh. Tiêu cự càng dài và cỡ cảnh càng chặt thì cùng một filter cho hiệu ứng càng mạnh, nên giảm cấp khi vào cận và tăng cấp cho cảnh rộng để các cỡ cảnh khớp nhau.',
    'Dùng lưới sau ống kính: căng một mảnh tất mỏng (loại 10–15 denier) qua mặt sau ống kính, cố định bằng băng dính hoặc vòng cao su. Kiểm tra lại nét vô cực vì lớp vải có thể làm lệch khoảng cách ngàm.',
    'Thiết kế ánh sáng cho quầng: đặt đèn ngược, đèn viền tóc, cửa sổ sáng, nến hoặc đèn thực tế trong khung. Không có vùng sáng mạnh, filter chỉ làm hình xám và đục.',
    'Mở khẩu vừa phải: ở khẩu nhỏ, hoa văn của lưới hoặc filter có thể hiện thành vân trên hình, nhất là khi có nguồn sáng điểm.',
    'Giữ nhất quán: ghi lại loại và cấp filter cho từng cỡ cảnh, từng nhân vật. Quay thử với diễn viên đã trang điểm, xem trên màn hình lớn trước khi quyết định.',
    'Bù phơi sáng và theo dõi tương phản: khuếch tán mạnh nâng vùng tối; nếu cần giữ màu đen sâu, chọn loại filter "black" có hạt đen để hạn chế điều này.',
    'Ít tiền: tất mỏng, một filter UV cũ bôi rất ít vaseline quanh rìa và chừa trong ở giữa, hoặc hà hơi lên kính lọc trước khi bấm máy. Có thể thêm quầng sáng ở hậu kỳ, dễ kiểm soát hơn nhưng không hoàn toàn giống.',
  ],
  pitfalls: [
    'Quá tay: hình đục như phủ sữa, mất hết độ sâu của vùng tối, trông như lỗi kỹ thuật hoặc quảng cáo mỹ phẩm cũ.',
    'Lệch chất hình khi cắt qua lại: cận cảnh nữ chính mờ ảo nối với cận cảnh nam chính sắc nét, quy ước cũ của Hollywood mà khán giả ngày nay thấy ngay.',
    'Hoa văn lưới hiện lên hình khi khép khẩu hoặc khi có đèn chĩa vào ống kính.',
    'Nhầm với mất nét: không kiểm tra nét kỹ vì nghĩ đằng nào cũng mềm, kết quả là hình vừa mềm vừa lệch nét, không cứu được.',
    'Quyết định không đảo ngược: khuếch tán quang học nằm hẳn trong hình gốc; nếu còn phân vân, quay nhẹ rồi tăng ở hậu kỳ.',
  ],
  specs: [
    { label: 'Cấp filter thường dùng', value: '1/8–1/2 cho cận cảnh; 1/2–1 cho cảnh rộng' },
    { label: 'Vật liệu cổ điển', value: 'Lưới, gạc, tất mỏng 10–15 denier, vaseline trên kính' },
    { label: 'Vị trí đặt', value: 'Trước ống kính (matte box) hoặc căng sau ống kính' },
    { label: 'Ánh sáng đi kèm', value: 'Đèn ngược, đèn viền tóc, nguồn sáng thực tế trong khung' },
    { label: 'Tác động phụ', value: 'Giảm tương phản, nâng vùng tối, toả quầng vùng sáng' },
  ],
  variants: [
    {
      name: 'Filter diffusion bằng kính',
      text: 'Kính lọc có hạt hoặc gợn li ti, chia cấp độ chính xác, cho kết quả lặp lại được. Là công cụ chuẩn hiện nay, gồm các dòng thiên về toả quầng và các dòng thiên về làm mịn.',
    },
    {
      name: 'Lưới và tất',
      text: 'Vải mỏng căng trước hoặc sau ống kính. Cho quầng sáng mềm đặc trưng, đôi khi kèm tia chéo nhỏ quanh nguồn sáng. Thủ công, khó lặp lại tuyệt đối.',
    },
    {
      name: 'Vaseline và kính bôi mờ',
      text: 'Bôi chất nhờn lên một tấm kính trước ống, thường chỉ quanh rìa để giữa khung vẫn rõ. Cho phép làm mờ chọn vùng và tạo vệt theo hướng bôi.',
    },
    {
      name: 'Ống kính nét mềm',
      text: 'Ống được thiết kế hoặc chỉnh lại để giữ quang sai cầu, hình có quầng tự nhiên ở khẩu lớn và sắc dần khi khép khẩu. Ống cổ và ống "detuned" hiện đại thuộc nhóm này.',
    },
    {
      name: 'Fog filter và xử lý phim',
      text: 'Filter sương cùng kỹ thuật phơi sáng nhẹ phim trước hoặc sau khi quay (flashing) làm nhạt màu và giảm tương phản toàn hình, phổ biến trong thập niên 1970.',
    },
  ],
  examples: [
    {
      film: 'Broken Blossoms',
      year: 1919,
      director: 'D. W. Griffith',
      craft: 'Quay phim: G. W. Bitzer; cận cảnh nét mềm: Hendrik Sartov',
      scene:
        'Các cận cảnh Lucy do Lillian Gish đóng: gương mặt cô gái bị bạo hành hiện ra mờ ảo, toả sáng nhẹ giữa khu Limehouse tối tăm.',
      why: 'Một trong những phim đầu tiên dùng nét mềm có hệ thống cho cận cảnh. Lớp sương tách Lucy khỏi thế giới tàn nhẫn quanh cô và đặt nền cho quy ước quay ngôi sao nữ suốt nhiều thập niên.',
    },
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Quay phim: Arthur Edeson',
      scene:
        'Ilsa ngồi trong quán của Rick nghe Sam đàn bài hát cũ. Cận cảnh Ingrid Bergman dịu và sáng, mắt long lanh ánh đèn.',
      why: 'Edeson quay Bergman qua lớp khuếch tán với ánh đèn bắt vào mắt, theo đúng quy ước Hollywood cổ điển. Gương mặt cô thành hình ảnh của ký ức mà cả Rick lẫn khán giả không dứt ra được.',
    },
    {
      film: 'McCabe & Mrs. Miller',
      year: 1971,
      director: 'Robert Altman',
      craft: 'Quay phim: Vilmos Zsigmond',
      scene:
        'Thị trấn mỏ Presbyterian Church trong mưa, bùn và tuyết. Cả phim có màu nhạt, vùng tối xám, đường nét mềm như một tấm ảnh cũ đã phai.',
      why: 'Zsigmond dùng filter sương và phơi sáng nhẹ phim âm bản để phá vẻ sắc sảo của phim màu. Miền Tây hiện ra như một ký ức mờ đục thay vì huyền thoại rực rỡ.',
    },
    {
      film: 'Picnic at Hanging Rock',
      year: 1975,
      director: 'Peter Weir',
      craft: 'Quay phim: Russell Boyd',
      scene:
        'Các nữ sinh trong váy trắng nằm nghỉ rồi leo lên núi đá giữa trưa hè. Nắng toả quầng quanh tóc và vải, cảnh vật như rung lên.',
      why: 'Russell Boyd căng vải voan cưới trước ống kính để làm mềm hình. Vẻ mộng mị ấy khiến sự mất tích của các cô gái giống một sự tan biến hơn là một tai nạn.',
    },
    {
      film: 'Superman',
      year: 1978,
      director: 'Richard Donner',
      craft: 'Quay phim: Geoffrey Unsworth',
      scene:
        'Phần Smallville: cậu Clark Kent lớn lên giữa những cánh đồng lúa mì Kansas, rồi từ biệt mẹ nuôi lúc bình minh. Hình ảnh vàng, mềm, ánh sáng lan toả.',
      why: 'Unsworth nổi tiếng với lối quay khuếch tán đậm. Ở đây nó biến tuổi thơ của siêu anh hùng thành một huyền thoại nước Mỹ được nhớ lại, trước khi phim chuyển sang Metropolis sắc nét.',
    },
    {
      film: 'Atonement',
      year: 2007,
      director: 'Joe Wright',
      craft: 'Quay phim: Seamus McGarvey',
      scene:
        'Phần đầu phim, ngày hè năm 1935 ở trang viên nhà Tallis: Cecilia bên đài phun nước, các căn phòng ngập nắng, mọi thứ sáng dịu và hơi mờ.',
      why: 'McGarvey căng tất mỏng sau ống kính cho riêng phần này. Vẻ đẹp mềm mại của ngày hè cho thấy nó được kể lại qua trí nhớ và sự tô vẽ của Briony, tương phản với phần chiến tranh phía sau.',
    },
  ],
  history:
    'Nét mềm đến với điện ảnh từ nhiếp ảnh. Đầu thế kỷ 20, trào lưu ảnh nghệ thuật Pictorialism chuộng hình ảnh mờ ảo như tranh. Cuối thập niên 1910, D. W. Griffith cùng các nhà quay phim Billy Bitzer và Hendrik Sartov đưa lối này vào cận cảnh Lillian Gish trong Broken Blossoms (1919). Sang thập niên 1920, nó thành cả một phong cách của Hollywood: gạc, lưới và kính bôi vaseline phủ lên toàn bộ hình ảnh, tiêu biểu là Sunrise (1927) do Charles Rosher và nhiếp ảnh gia Pictorialist Karl Struss quay.\n\nTrong hệ thống studio của [[classical-hollywood|Hollywood cổ điển]], khuếch tán gắn với ngôi sao nữ. Các nhà quay phim như William Daniels với Greta Garbo, Lee Garmes với Marlene Dietrich tính toán ánh sáng và độ mềm cho từng gương mặt. Thập niên 1940, trào lưu hình ảnh sắc nét của [[gregg-toland|Gregg Toland]] đẩy lùi phong cách mềm toàn diện, nhưng quy ước quay cận cảnh nữ qua lớp khuếch tán còn kéo dài hàng chục năm.\n\nThập niên 1970 mang nét mềm trở lại với nghĩa khác. Vilmos Zsigmond, Geoffrey Unsworth và nhiều người khác dùng filter sương, filter giảm tương phản và kỹ thuật flashing để làm phim màu bớt gắt, tạo vẻ hoài niệm cho McCabe & Mrs. Miller, Cabaret, Superman. Từ thập niên 1980, các dòng filter khuếch tán bằng kính có cấp độ chính xác dần thay vật liệu tự chế. Khi máy quay kỹ thuật số đạt độ phân giải 4K rồi 8K, khuếch tán nhẹ và ống kính cổ được dùng rộng rãi trở lại, lần này để làm dịu hình ảnh quá sắc.',
  milestones: [
    { year: '1919', text: 'Broken Blossoms: Griffith, Bitzer và Sartov dùng nét mềm cho cận cảnh Lillian Gish.' },
    { year: '1927', text: 'Sunrise của F. W. Murnau, do Charles Rosher và Karl Struss quay, là đỉnh cao của phong cách hình ảnh mềm thời phim câm.' },
    { year: '1930s', text: 'Khuếch tán trở thành quy ước cho cận cảnh ngôi sao nữ trong hệ thống studio Hollywood.' },
    { year: '1971', text: 'McCabe & Mrs. Miller: Vilmos Zsigmond kết hợp filter sương và flashing cho một phim viễn Tây phai màu.' },
    { year: '1975', text: 'Picnic at Hanging Rock: Russell Boyd căng vải voan cưới trước ống kính.' },
    { year: '1980s', text: 'Filter khuếch tán bằng kính chia cấp độ phổ biến, thay dần lưới và vaseline tự chế.' },
    { year: '2007', text: 'Atonement dùng tất mỏng căng sau ống kính cho phần ký ức mùa hè 1935.' },
  ],
  artistry:
    'Nét mềm đặt ra một câu hỏi mà mọi kỹ thuật làm đẹp đều gặp: ai đang nhìn, và vì sao họ nhìn như thế? Khi hình ảnh mềm đi vì một nhân vật đang yêu, đang nhớ hoặc đang tự dối mình, nó là điểm nhìn. Atonement là ví dụ rõ: vẻ đẹp mờ ảo của phần đầu hoá ra là văn phong của người kể, và phim dùng chính sự quyến rũ đó để nói về sự không đáng tin của ký ức. Sunrise của [[fw-murnau|Murnau]] dùng nó để biến một câu chuyện làng quê thành ngụ ngôn.\n\nKhi hình ảnh mềm đi chỉ vì hợp đồng của ngôi sao, nó là mỹ phẩm. Quy ước quay nữ diễn viên qua lớp sương còn nam diễn viên thì không đã bị phê bình nữ quyền chỉ ra như một phần của cách điện ảnh cổ điển biến phụ nữ thành hình ảnh để ngắm. Xu hướng hiện tại kín đáo hơn: khuếch tán ở mức khán giả không gọi được tên, chỉ thấy hình ảnh dễ chịu. Thước đo vẫn như cũ: lớp sương thuộc về câu chuyện hay chỉ thuộc về sự phù phiếm.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['romance', 'dreamlike', 'nostalgia', 'intimacy', 'elegance'],
  related: [
    { id: 'shallow-focus', note: 'Dễ nhầm: nét nông giữ một mặt phẳng sắc và làm nhoè phần còn lại, nét mềm làm dịu đều cả khung.' },
    { id: 'backlight', note: 'Ánh sáng ngược cung cấp vùng sáng mạnh để lớp khuếch tán toả quầng.' },
    { id: 'butterfly-lighting', note: 'Cặp đôi kinh điển của cận cảnh ngôi sao Hollywood thập niên 1930: đèn chính cao trước mặt cộng lớp khuếch tán.' },
    { id: 'high-key-lighting', note: 'Tông sáng, ít bóng đổ đi cùng nét mềm trong phim lãng mạn và nhạc kịch.' },
    { id: 'lens-flare', note: 'Cùng làm giảm tương phản và toả sáng, nhưng flare đến từ phản xạ trong ống kính chứ không từ lớp khuếch tán.' },
    { id: 'close-up', note: 'Nét mềm ra đời để phục vụ cận cảnh gương mặt và vẫn được dùng nhiều nhất ở cỡ cảnh này.' },
    { id: 'bokeh', note: 'Filter khuếch tán làm đổi cả hình dạng và độ mịn của các đĩa sáng ngoài vùng nét.' },
  ],
  references: [
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book', note: 'Cẩm nang của một nhà quay phim Hollywood cổ điển, có phần về khuếch tán cho cận cảnh.' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Lịch sử phong cách hình ảnh mềm thập niên 1920 và các công cụ khuếch tán.' },
    { title: 'Visions of Light', year: 1992, kind: 'film' },
    { title: 'Soft focus', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Soft_focus' },
  ],
} satisfies Technique;
