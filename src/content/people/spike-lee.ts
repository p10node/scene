import type { Person } from '../types';

export default {
  id: 'spike-lee',
  name: 'Spike Lee',
  roles: ['director'],
  born: 1957,
  country: 'Mỹ',
  tagline:
    'Cho nhân vật trôi về phía máy trên xe dolly, nghiêng khung khi căng thẳng sôi lên và để họ nhìn thẳng vào khán giả mà chất vấn.',
  summary:
    `Spike Lee sinh ở Atlanta, lớn lên ở Brooklyn, học tại Morehouse College rồi trường điện ảnh của Đại học New York (NYU). She's Gotta Have It (1986), một phim đen trắng kinh phí thấp, mở ra làn sóng điện ảnh độc lập của người Mỹ gốc Phi cuối thập niên 1980. Do the Right Thing (1989), câu chuyện một ngày hè oi bức ở khu Bedford-Stuyvesant kết thúc trong bạo loạn, đưa ông thành một trong những tiếng nói chính trị quan trọng nhất của điện ảnh Mỹ.\n\nHình ảnh của Lee dứt khoát và tự ý thức. Cùng nhà quay phim Ernest Dickerson, bạn học từ NYU, ông phát triển bảng màu đỏ, cam cho cái nóng của Do the Right Thing, những [[dutch-angle|góc máy nghiêng]] ngày càng gắt khi căng thẳng tăng, và những đoạn nhân vật [[direct-address|nói thẳng vào ống kính]] trút ra định kiến chủng tộc. Chữ ký dễ nhận ra nhất là [[double-dolly-shot|double dolly shot]]: diễn viên đứng trên xe dolly cùng máy quay, trông như lướt trôi qua thế giới xung quanh.\n\nLee làm việc liên tục ở nhiều thể loại: phim tiểu sử Malcolm X (1992), phim tâm lý 25th Hour (2002), phim cướp ngân hàng Inside Man (2006), phim tài liệu When the Levees Broke (2006) về bão Katrina, và BlacKkKlansman (2018), phim đem về cho ông giải Oscar kịch bản chuyển thể. Ông điều hành hãng 40 Acres and a Mule Filmworks và giảng dạy điện ảnh nhiều năm tại NYU.`,
  signature: [
    'Double dolly shot: nhân vật và máy cùng đặt trên xe dolly nên họ trôi về phía trước trong khi cảnh vật lùi lại; trong Malcolm X, Malcolm lướt trên phố tới Audubon Ballroom, nơi ông bị ám sát, theo tiếng hát Sam Cooke trong "A Change Is Gonna Come".',
    'Góc nghiêng tăng dần: Do the Right Thing dùng dutch angle ngày càng gắt khi cái nóng và xung đột sắc tộc dâng lên, đặc biệt trong các cuộc đối đầu trước tiệm pizza của Sal.',
    'Màn miệt thị nhìn thẳng ống kính: giữa Do the Right Thing, một loạt nhân vật thuộc các cộng đồng khác nhau lần lượt quay vào máy tuôn ra những lời lăng mạ chủng tộc trong các cận cảnh góc rộng, như thể chửi thẳng vào khán giả.',
    'Độc thoại trước gương: trong 25th Hour, Monty nhìn vào gương nhà vệ sinh và trút cơn giận lên từng cộng đồng ở New York, rồi cuối cùng lên chính mình, xen với hình ảnh từng nhóm người được nhắc tới.',
    'Màu như nhiệt độ: Do the Right Thing sơn tường phố bằng tông đỏ, cam, vàng và quay dưới nắng gắt để không khí như bốc hơi.',
    'Âm nhạc như bản sắc: chiếc radio của Radio Raheem phát "Fight the Power" của Public Enemy khắp con phố trong Do the Right Thing, biến bài hát thành tiếng nói của nhân vật và của cả bộ phim.',
  ],
  techniques: [
    {
      id: 'double-dolly-shot',
      note: `Chữ ký lặp lại qua nhiều phim, từ Mo' Better Blues, Malcolm X tới Inside Man và BlacKkKlansman, thường ở khoảnh khắc nhân vật bị cuốn đi bởi số phận.`,
    },
    {
      id: 'dutch-angle',
      note: 'Góc máy nghiêng tăng dần theo nhiệt độ xung đột trong Do the Right Thing, báo hiệu thế giới đang mất cân bằng.',
    },
    {
      id: 'direct-address',
      note: `Nhân vật trả lời như phỏng vấn trong She's Gotta Have It và tuôn lời miệt thị thẳng vào máy trong Do the Right Thing, kéo khán giả vào cuộc tranh luận.`,
    },
    {
      id: 'mirror-shot',
      note: 'Màn độc thoại trước gương trong 25th Hour biến tấm gương thành nơi nhân vật đối diện với định kiến của chính mình.',
    },
    {
      id: 'color-symbolism',
      note: 'Bảng màu nóng đỏ, cam, vàng của Do the Right Thing biến cái nóng mùa hè thành hình ảnh của căng thẳng sắp bùng nổ.',
    },
    {
      id: 'diegetic-sound',
      note: 'Âm nhạc phát ra từ trong cảnh, như radio của Radio Raheem hay đài phát thanh của DJ Mister Señor Love Daddy trong Do the Right Thing, gắn bài hát với nhân vật và khu phố.',
    },
  ],
  keyFilms: [
    {
      film: `She's Gotta Have It`,
      year: 1986,
      note: 'Quay phim Ernest Dickerson. Phim đen trắng kinh phí thấp, nhân vật nói với máy như phỏng vấn, có một đoạn màu duy nhất.',
    },
    {
      film: 'Do the Right Thing',
      year: 1989,
      note: 'Quay phim Ernest Dickerson. Một ngày hè ở Brooklyn qua bảng màu nóng, góc nghiêng và những lời nói thẳng vào máy.',
    },
    {
      film: 'Malcolm X',
      year: 1992,
      note: 'Quay phim Ernest Dickerson. Phim tiểu sử hơn ba giờ với Denzel Washington, cú double dolly ngay trước vụ ám sát.',
    },
    {
      film: '25th Hour',
      year: 2002,
      note: 'Quay phim Rodrigo Prieto. New York sau sự kiện 11/9 qua ngày cuối tự do của một kẻ buôn ma tuý, độc thoại trước gương và đoạn kết tưởng tượng một cuộc đời khác.',
    },
    {
      film: 'Inside Man',
      year: 2006,
      note: 'Quay phim Matthew Libatique. Phim cướp ngân hàng thành công nhất về doanh thu của Lee, xen các đoạn thẩm vấn con tin sau vụ cướp.',
    },
    {
      film: 'BlacKkKlansman',
      year: 2018,
      note: 'Quay phim Chayse Irvin. Câu chuyện thật về viên cảnh sát da đen thâm nhập Ku Klux Klan, kết bằng tư liệu Charlottesville 2017; Oscar kịch bản chuyển thể.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'Do the Right Thing: A Spike Lee Joint',
      author: 'Spike Lee & Lisa Jones',
      year: 1989,
      kind: 'book',
      note: 'Nhật ký sản xuất kèm kịch bản phim.',
    },
    { title: 'Spike Lee: Interviews', author: 'Cynthia Fuchs (biên tập)', year: 2002, kind: 'book' },
    { title: 'Spike Lee', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Spike_Lee' },
  ],
} satisfies Person;
