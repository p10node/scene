import type { Person } from '../types';

export default {
  id: 'terrence-malick',
  name: 'Terrence Malick',
  roles: ['director'],
  born: 1943,
  country: 'Mỹ',
  tagline:
    'Quay thiên nhiên như lời cầu nguyện: máy lướt dưới ánh chạng vạng, giọng thì thầm ngoài hình, dựng phim nhảy giữa ký ức như dòng ý thức.',
  summary:
    'Terrence Malick học triết học ở Harvard và Oxford, dịch một tiểu luận của Heidegger sang tiếng Anh và dạy triết tại MIT trước khi theo học Viện Phim Mỹ (AFI). Hai phim đầu, Badlands (1973) và Days of Heaven (1978), đưa ông thành gương mặt bí ẩn của [[new-hollywood|Tân Hollywood]]; sau đó ông vắng bóng hai mươi năm cho tới The Thin Red Line (1998). Từ The Tree of Life (2011), phim đoạt Cành cọ Vàng, nhịp làm phim của ông dày hơn và phong cách tự do hơn.\n\nTư duy hình ảnh của Malick dựa vào ánh sáng tự nhiên và coi thiên nhiên là một chủ thể. Days of Heaven, do [[nestor-almendros|Néstor Almendros]] quay, ghi nhiều cảnh ngoại trong khoảng [[magic-hour|giờ vàng]] ngắn ngủi quanh hoàng hôn, khi bầu trời là nguồn sáng mềm duy nhất. Nhân vật ít kể chuyện bằng thoại mà bằng [[voice-over|giọng nội tâm]], có khi như thơ, có khi lạc đề, đặt bên dưới hình ảnh cỏ lay, côn trùng, nắng xuyên qua lá.\n\nTừ The New World (2005), Malick hợp tác với [[emmanuel-lubezki|Emmanuel Lubezki]] theo một bộ nguyên tắc tự đặt: hầu như chỉ dùng ánh sáng tự nhiên, ống kính góc rộng, máy cầm tay hoặc Steadicam luôn chuyển động, ưu tiên ngược sáng. Ông quay rất nhiều tư liệu rồi tìm ra bộ phim trong phòng dựng qua nhiều tháng, có khi nhiều năm, khiến kết cấu phim mang tính liên tưởng hơn là tuyến tính. Phong cách ấy được tôn sùng và cũng bị nhại nhiều, nhất là hình ảnh nhân vật xoay người giữa đồng cỏ lúc chiều tà.',
  signature: [
    'Giờ vàng làm nguồn sáng: Days of Heaven quay nhiều cảnh trong khoảng thời gian ngắn sau khi mặt trời lặn, khi ánh sáng trời mềm, gần như không đổ bóng, khiến cánh đồng lúa mì trong phim như một bức tranh.',
    'Lời kể ngây thơ đối nghịch: trong Badlands, Holly kể về chuyến chạy trốn giết người với giọng bình thản như đọc tạp chí tình cảm; trong Days of Heaven, giọng cô bé Linda nhìn mọi chuyện qua hiểu biết non nớt, tạo khoảng cách giữa lời và hình.',
    'Giọng thì thầm như cầu nguyện: The Thin Red Line và The Tree of Life đan xen giọng nội tâm của nhiều nhân vật, thường là những câu hỏi gửi tới Chúa hay thiên nhiên, thay cho thoại dẫn truyện.',
    'Máy quay không đứng yên: từ The New World, Lubezki bám theo nhân vật bằng Steadicam và máy cầm tay với ống góc rộng, lượn quanh họ, ngước lên tán cây và bầu trời, ngược hướng mặt trời.',
    'Thiên nhiên chen vào bạo lực: giữa trận đánh trên đồi cỏ Guadalcanal trong The Thin Red Line, máy rời người lính để dừng lại ở cỏ cao, một con chim non bị thương, ánh nắng xuyên qua tán lá.',
    'Từ vũ trụ tới gia đình: The Tree of Life đặt câu chuyện một gia đình Texas thập niên 1950 cạnh trường đoạn dài về sự hình thành vũ trụ và sự sống, có Douglas Trumbull tham gia thực hiện bằng hiệu ứng thực với chất lỏng và hoá chất thay vì chủ yếu dùng CGI.',
  ],
  techniques: [
    {
      id: 'magic-hour',
      note: 'Days of Heaven là ví dụ kinh điển của quay giờ vàng; Almendros đoạt Oscar quay phim với phim này.',
    },
    {
      id: 'natural-light',
      note: 'Gần như loại bỏ đèn trường quay, kể cả nội cảnh, chấp nhận vùng tối sâu và cửa sổ cháy sáng để giữ cảm giác sống thật.',
    },
    {
      id: 'backlight',
      note: 'Ưu tiên quay ngược sáng, mặt trời sau lưng nhân vật tạo viền sáng quanh tóc, cỏ và chói loá ống kính.',
    },
    {
      id: 'voice-over',
      note: 'Giọng kể của Holly trong Badlands, của Linda trong Days of Heaven, rồi những lời thì thầm nhiều giọng từ The Thin Red Line trở đi.',
    },
    {
      id: 'steadicam',
      note: 'Máy luôn chuyển động trên Steadicam trong các phim cùng Lubezki, lượn quanh diễn viên như một người quan sát vô hình.',
    },
    {
      id: 'wide-angle-lens',
      note: 'Ống góc rộng đặt sát diễn viên, giữ trọn bầu trời và mặt đất trong cùng khung, đặc biệt từ The Tree of Life.',
    },
    {
      id: 'elliptical-editing',
      note: 'Dựng phim lược bỏ, nhảy giữa thời điểm và ký ức, để cảm xúc và liên tưởng nối các cảnh thay cho quan hệ nhân quả.',
    },
  ],
  keyFilms: [
    {
      film: 'Badlands',
      year: 1973,
      note: 'Phim đầu tay về cặp đôi trẻ chạy trốn sau chuỗi giết người, lời kể dửng dưng của Holly đặt trên phong cảnh đồng bằng rộng lớn.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      note: 'Quay phim Néstor Almendros, đoạt Oscar quay phim. Giờ vàng, đồng lúa mì, đàn châu chấu và giọng kể của cô bé Linda.',
    },
    {
      film: 'The Thin Red Line',
      year: 1998,
      note: 'Quay phim John Toll. Trận Guadalcanal thành bài suy tưởng nhiều giọng kể về cái chết và thiên nhiên.',
    },
    {
      film: 'The New World',
      year: 2005,
      note: 'Quay phim Emmanuel Lubezki. Câu chuyện Pocahontas và John Smith quay gần như hoàn toàn bằng ánh sáng tự nhiên, máy luôn chuyển động.',
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      note: 'Quay phim Emmanuel Lubezki. Ký ức tuổi thơ ở Texas đặt cạnh lịch sử vũ trụ; đoạt Cành cọ Vàng.',
    },
    {
      film: 'A Hidden Life',
      year: 2019,
      note: 'Quay phim Jörg Widmer. Người nông dân Áo Franz Jägerstätter từ chối phục vụ quân đội Đức Quốc xã, quay bằng ống góc rộng giữa núi đồi.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    {
      title: 'A Man with a Camera',
      author: 'Néstor Almendros',
      year: 1984,
      kind: 'book',
      note: 'Hồi ký nghề của Almendros, có phần về quá trình quay Days of Heaven.',
    },
    {
      title: 'The Cinema of Terrence Malick: Poetic Visions of America',
      author: 'Hannah Patterson (biên tập)',
      year: 2003,
      kind: 'book',
    },
    { title: 'Terrence Malick', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Terrence_Malick' },
  ],
} satisfies Person;
