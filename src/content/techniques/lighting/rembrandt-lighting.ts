import type { Technique } from '../../types';

export default {
  id: 'rembrandt-lighting',
  category: 'lighting',
  name: 'Rembrandt Lighting',
  nameVi: 'Ánh sáng Rembrandt',
  aliases: ['Rembrandt light', 'Lasky lighting', 'Ánh sáng tam giác', 'Short lighting 45°'],
  tagline: 'Đèn chính đặt cao lệch một bên, để lại trên má tối một tam giác sáng nhỏ ngay dưới mắt.',
  definition:
    'Rembrandt lighting là kiểu chiếu sáng chân dung trong đó key light đặt lệch khoảng 45° so với trục máy và cao hơn đầu khoảng 30–45°, chiếu chéo xuống. Một bên mặt sáng; bên kia chìm trong bóng, chỉ còn một mảng sáng hình tam giác trên gò má, kẹp giữa bóng mũi và bóng má. Dấu hiệu nhận biết: tam giác không rộng hơn mắt, không dài quá mũi, và mắt bên tối vẫn có catchlight.\n\nNó nằm giữa hai kiểu khác: dời key về gần trục máy và cao lên thì bóng mũi nhỏ lại thành [[butterfly-lighting]]; dời key sang hẳn 90° thì tam giác biến mất, mặt chia đôi thành [[split-lighting]]. Tên gọi lấy từ hoạ sĩ Hà Lan Rembrandt van Rijn, người thường vẽ chân dung với ánh sáng từ cửa sổ cao một bên.',
  purpose: [
    'Nặn khối mà vẫn giữ sự sống: một bên mặt tối cho chiều sâu và kịch tính, tam giác sáng giữ con mắt bên tối không bị mất, nên khán giả vẫn đọc được biểu cảm.',
    'Tạo vẻ nghiêm trang, trầm tư: kiểu sáng này gắn với tranh chân dung cổ điển, gợi nhân vật có chiều sâu nội tâm, có quá khứ.',
    'Gợi giằng co vừa phải: nửa mặt trong bóng nói rằng nhân vật có phần chưa lộ ra, nhưng không cực đoan như chia đôi sáng tối.',
    'Tự nhiên một cách có kiểm soát: nó giống ánh sáng từ một cửa sổ cao, nên trông có nguồn hợp lý mà vẫn đẹp.',
  ],
  whenToUse: [
    'Cận cảnh chính kịch: nhân vật suy nghĩ, thú nhận, đối diện một quyết định.',
    'Phim cổ trang, phim tiểu sử, cảnh trong phòng có cửa sổ cao hoặc ánh nến từ một phía.',
    'Phỏng vấn tài liệu muốn có chiều sâu hơn ánh sáng phẳng thông thường.',
    'Chân dung nhân vật nam hoặc nhân vật uy quyền trong phim mang tính cổ điển.',
    'Không nên dùng khi cần gương mặt trẻ trung, rạng rỡ, không tì vết: bóng làm nổi rõ kết cấu da và nếp nhăn.',
  ],
  howTo: [
    'Cho diễn viên xoay mặt hơi lệch khỏi máy, khoảng 15–30°. Đặt key ở phía mặt quay khỏi máy (short side) để phía gần máy rơi vào bóng.',
    'Đặt key lệch khoảng 45° so với trục máy, nâng cao hơn đầu 0,5–1 m để chùm sáng chiếu xuống 30–45°.',
    'Điều chỉnh từng chút cho tới khi bóng mũi nối với bóng má, khép lại thành tam giác trên má tối. Tam giác nên chạm tới mắt và không dài quá chóp mũi.',
    'Chọn chất sáng: Fresnel trần cho tam giác sắc nét kiểu kinh điển; softbox 60–90 cm hoặc khung vải 4×4 ft đặt gần cho chuyển sáng tối mềm, hiện đại hơn.',
    'Fill tuỳ không khí: không fill hoặc negative fill cho tỉ lệ 8:1 kịch tính; tấm hắt sáng yếu cho 3:1 đến 4:1, đủ để thấy chi tiết trong bóng.',
    'Kiểm tra catchlight ở cả hai mắt; nếu mắt bên tối không có điểm sáng, hạ key xuống một chút hoặc xoay mặt diễn viên về phía đèn.',
    'Ít tiền: đặt diễn viên cạnh cửa sổ, lệch khoảng 45°, chặn nửa dưới cửa sổ bằng bìa đen để ánh sáng đến từ trên cao. Đây chính là cách Rembrandt có được ánh sáng của mình.',
  ],
  pitfalls: [
    'Tam giác không khép: bóng mũi và bóng má không nối với nhau, thành kiểu loop lighting thông thường. Dời key xa hơn sang bên hoặc nâng cao thêm.',
    'Tam giác quá nhỏ, mắt bên tối mất catchlight, gương mặt trông như hốc mắt trống. Hạ key hoặc xoay đầu diễn viên vào đèn.',
    'Diễn viên quay đầu khỏi mốc khi diễn, tam giác biến mất hoặc rơi sai chỗ. Đánh dấu hướng nhìn và dùng nguồn mềm hơn để hiệu ứng ít nhạy với chuyển động.',
    'Dùng nguồn cứng cho làn da nhiều nếp: bóng làm nổi rõ từng vết. Chuyển sang nguồn mềm lớn, đặt gần.',
  ],
  specs: [
    { label: 'Góc key ngang', value: 'Khoảng 45° so với trục máy, ở phía mặt quay khỏi máy' },
    { label: 'Độ cao key', value: 'Cao hơn đầu, chiếu xuống 30–45°' },
    { label: 'Tỉ lệ key/fill', value: '3:1 đến 8:1 tuỳ mức kịch tính' },
    { label: 'Dấu hiệu', value: 'Tam giác sáng trên má tối, không rộng hơn mắt' },
  ],
  variants: [
    {
      name: 'Rembrandt cứng',
      text: 'Fresnel trần, mép bóng sắc, tam giác rõ nét. Kiểu của phim đen trắng cổ điển và chân dung nhiếp ảnh trường quay.',
    },
    {
      name: 'Rembrandt mềm',
      text: 'Nguồn mềm lớn đặt gần, chuyển sáng tối mượt, tam giác loang nhẹ. Phổ biến trong phim và phỏng vấn tài liệu hiện đại.',
    },
    {
      name: 'Loop lighting',
      text: 'Key dời gần trục máy hơn, khoảng 30°, bóng mũi thành một vòng nhỏ không chạm bóng má. Bước trung gian giữa butterfly và Rembrandt, dễ chịu và phổ biến trong chân dung.',
    },
  ],
  examples: [
    {
      film: 'The Cheat',
      year: 1915,
      director: 'Cecil B. DeMille',
      craft: 'Quay phim: Alvin Wyckoff',
      scene:
        'Các cảnh trong căn phòng của Tori, nơi nhân vật được chiếu bằng nguồn sáng có hướng từ một bên, nửa gương mặt và không gian xung quanh chìm trong bóng.',
      why: 'Thời mà phim thường được chiếu sáng phẳng và đều, lối "Lasky lighting" của DeMille và Wyckoff dùng ánh sáng một phía để kịch tính hoá, đặt nền cho cách gọi "Rembrandt lighting" trong điện ảnh.',
    },
    {
      film: 'Rembrandt',
      year: 1936,
      director: 'Alexander Korda',
      craft: 'Quay phim: Georges Périnal',
      scene:
        'Charles Laughton trong vai hoạ sĩ, giữa những căn phòng mà bối cảnh của Vincent Korda và ánh sáng của Périnal dựng theo nguyên lý tranh Rembrandt: ánh sáng phương bắc rọi từ cao một bên, gương mặt và đôi tay nổi lên giữa nền tối.',
      why: 'Phim Anh dựa trực tiếp vào hội hoạ của Rembrandt để dựng hình, cho thấy kiểu chiếu sáng mang tên ông có thể kể về tuổi già, cô đơn và chiều sâu nội tâm của một con người.',
    },
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Quay phim: Arthur Edeson',
      scene:
        'Đêm khuya sau giờ đóng cửa, Rick trong bộ tuxedo trắng ngồi rót rượu một mình chờ Ilsa. Gương mặt Bogart được chiếu bằng key cứng đặt lệch một bên, tương phản cao, bóng đổ đậm. Trong khi đó Ilsa thường được chiếu từ phía trái mà Ingrid Bergman ưa thích, qua lớp gauze, với catchlight lấp lánh trong mắt.',
      why: 'Hollywood cổ điển chiếu sáng nam và nữ theo hai quy ước: bóng tối và khối góc cạnh cho người đàn ông mang vết thương, ánh sáng lý tưởng hoá cho người phụ nữ.',
    },
    {
      film: 'Nightwatching',
      year: 2007,
      director: 'Peter Greenaway',
      craft: 'Quay phim: Reinier van Brummelen',
      scene:
        'Rembrandt và những người dân quân đặt vẽ bức Đội tuần đêm, dàn cảnh trên những bối cảnh mang tính sân khấu chìm trong bóng tối. Mỗi khung hình là một hoạt cảnh, nhân vật được bày và chiếu sáng giống cách chính Rembrandt chiếu sáng người mẫu của mình.',
      why: 'Greenaway biến ánh sáng của Rembrandt thành ngôn ngữ của cả bộ phim: ai được chiếu sáng, ai bị giấu đi, cũng chính là câu hỏi mà phim đặt ra về bức tranh.',
    },
  ],
  history:
    'Rembrandt van Rijn (1606–1669) thường vẽ chân dung và chân dung tự hoạ dưới ánh sáng từ một cửa sổ cao một bên, để nửa mặt chìm trong bóng và một mảng sáng nhỏ trên má tối. Thế kỷ 19, các xưởng ảnh chân dung với cửa sổ mái hướng bắc tái tạo đúng kiểu sáng này, và nó trở thành một trong những sơ đồ chuẩn của nhiếp ảnh chân dung.\n\nTrong điện ảnh, cái tên thường được gắn với Cecil B. DeMille và quay phim Alvin Wyckoff tại hãng Lasky khoảng năm 1915. Theo giai thoại DeMille kể trong hồi ký, khi đối tác Samuel Goldwyn xem The Warrens of Virginia (1915) và lo rằng chủ rạp sẽ chỉ trả nửa giá vì chỉ thấy nửa gương mặt diễn viên, ông đáp đó là "Rembrandt lighting"; Goldwyn liền đổi giọng, cho rằng chủ rạp sẽ phải trả gấp đôi. Dù chi tiết có thể được tô vẽ, lối ánh sáng một phía đầy kịch tính của DeMille và Wyckoff, còn gọi là Lasky lighting, là một trong những ví dụ sớm về chiếu sáng có hướng trong phim Mỹ.\n\nKhi [[classical-hollywood|Hollywood cổ điển]] chuẩn hoá [[three-point-lighting]], Rembrandt trở thành một vị trí quen thuộc của đèn key, đặc biệt cho nam diễn viên và cảnh chính kịch. Ngày nay nó là lựa chọn mặc định của nhiều quay phim cho phỏng vấn tài liệu và cận cảnh trầm tư, thường bằng nguồn mềm lớn thay cho Fresnel trần.',
  milestones: [
    { year: '1630s–1660s', text: 'Rembrandt vẽ chân dung với ánh sáng cửa sổ cao một bên, tạo mảng sáng tam giác trên má tối.' },
    { year: '1800s', text: 'Các xưởng ảnh chân dung dùng cửa sổ mái tái tạo kiểu sáng này, chuẩn hoá nó trong nhiếp ảnh.' },
    { year: '1915', text: 'DeMille và Alvin Wyckoff phổ biến lối chiếu sáng một phía tại hãng Lasky, gắn với cái tên "Rembrandt lighting".' },
    { year: '1930s', text: 'Hollywood cổ điển đưa Rembrandt vào bộ quy ước chiếu sáng ngôi sao, nhất là nam diễn viên.' },
    { year: '2000s', text: 'Nguồn mềm lớn và LED biến Rembrandt mềm thành lựa chọn phổ biến cho phỏng vấn và cận cảnh chính kịch.' },
  ],
  artistry:
    'Rembrandt lighting được ưa chuộng vì nó cân bằng hai đòi hỏi đối lập: kịch tính và dễ đọc. Nửa mặt trong bóng cho khối và chiều sâu, tam giác sáng giữ lại con mắt, cửa sổ tâm hồn. Nó gợi hội hoạ mà không phô trương, trông có nguồn hợp lý mà vẫn được điêu khắc, nên phù hợp với phần lớn phim chính kịch.\n\nChính sự phổ biến ấy là giới hạn. Trong phỏng vấn tài liệu và video doanh nghiệp, Rembrandt mềm trên nền tối đã thành công thức, đến mức mọi chuyên gia trên màn hình trông giống nhau. Kiểu sáng này cũng mang theo quy ước giới tính cũ của Hollywood, bóng tối cho nam và ánh sáng mềm cho nữ, điều mà nhiều quay phim hiện đại cố ý phá bỏ. Dùng tốt là khi vị trí đèn đến từ không gian của cảnh, một cửa sổ, một ngọn đèn, chứ không chỉ từ thói quen.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['melancholy', 'intimacy', 'mystery', 'elegance'],
  related: [
    { id: 'split-lighting', note: 'Dời key sang 90° thì tam giác biến mất, gương mặt chia đôi sáng tối.' },
    { id: 'butterfly-lighting', note: 'Dời key về sát trục máy và nâng cao thì bóng chỉ còn một vệt nhỏ dưới mũi.' },
    { id: 'chiaroscuro', note: 'Truyền thống hội hoạ sinh ra kiểu sáng này; Rembrandt là một trong những bậc thầy của nó.' },
    { id: 'three-point-lighting', note: 'Rembrandt là một vị trí cụ thể của đèn key trong sơ đồ ba điểm.' },
    { id: 'natural-light', note: 'Một cửa sổ đặt lệch 45° và chặn nửa dưới là cách tự nhiên nhất để có Rembrandt.' },
    { id: 'low-key-lighting', note: 'Rembrandt không fill là một dạng low-key cho chân dung.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Bàn về Lasky lighting và chiếu sáng có hướng trong phim Mỹ thập niên 1910.' },
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book' },
    { title: 'Rembrandt lighting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Rembrandt_lighting' },
  ],
} satisfies Technique;
