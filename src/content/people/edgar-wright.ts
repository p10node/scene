import type { Person } from '../types';

export default {
  id: 'edgar-wright',
  name: 'Edgar Wright',
  roles: ['director'],
  born: 1974,
  country: 'Anh',
  tagline:
    'Hài bằng hình: cú cắt nhanh như súng nổ, máy lia ngoắt theo trống, mọi chuyển động khớp từng nhịp nhạc.',
  summary:
    `Edgar Wright (sinh 1974 ở Poole, Anh) đến từ truyền hình Anh: sitcom Spaced (1999–2001) do Simon Pegg và Jessica Hynes viết, ông đạo diễn, đã đem ngôn ngữ phim hành động và kinh dị vào những tình huống đời thường nhất của hai người thuê chung nhà ở London. Bộ ba Three Flavours Cornetto gồm Shaun of the Dead (2004), Hot Fuzz (2007) và The World's End (2013) mở rộng công thức đó: một thể loại Mỹ (xác sống, cảnh sát hành động, khoa học viễn tưởng) đặt vào khung cảnh nước Anh nhỏ bé, quen thuộc.\n\nWright là một trong số ít đạo diễn hài kể chuyện cười bằng chính máy quay và bàn dựng. Một hành động tầm thường như rót bia, mở cửa, làm thủ tục được chẻ thành chuỗi [[insert-shot|cảnh chèn]] cận cực ngắn đi kèm tiếng động phóng đại; [[whip-pan|lia ngoắt]] và [[crash-zoom|zoom giật]] nối các cảnh thay cho chuyển cảnh thông thường; chi tiết được cài sớm rồi trả về đúng lúc. Tony Zhou phân tích lối làm này trong video Edgar Wright - How to Do Visual Comedy (2014) của kênh Every Frame a Painting, đối chiếu với nhiều phim hài Mỹ chủ yếu dựa vào diễn viên ứng biến trong khung tĩnh.\n\nTừ Scott Pilgrim vs. the World (2010), ông làm việc với nhà quay phim Bill Pope và nhà dựng Paul Machliss. Baby Driver (2017) đẩy ý tưởng âm nhạc tới tận cùng: rượt xe, tiếng súng, cả bước chân nhân vật được dàn dựng khớp với các bài hát Baby nghe trong tai nghe, tức [[diegetic-sound|âm thanh trong truyện]] đồng thời là nhịp dựng; Machliss dựng ngay tại trường quay để kiểm tra độ khớp. Last Night in Soho (2021), quay cùng Chung Chung-hoon, chuyển sang kinh dị tâm lý với trò [[mirror-shot|gương soi]] và ánh neon đỏ xanh của Soho thập niên 1960.`,
  signature: [
    'Chuỗi cận cảnh tốc độ cao: hành động thường ngày chẻ thành vài cảnh chèn dưới một giây kèm tiếng vút, như các đoạn Nicholas Angel chuyển công tác và làm thủ tục trong Hot Fuzz.',
    'Lặp lại có biến tấu: Shaun of the Dead dùng hai lần cùng một cú máy dài theo Shaun đi bộ ra cửa hàng góc phố; lần thứ hai khu phố đã đầy xác sống mà anh không hề nhận ra.',
    'Dàn dựng theo nhạc: đoạn danh đề của Baby Driver là một cú máy dài theo Baby đi mua cà phê, từng bước chân khớp bài Harlem Shuffle, lời bài hát hiện lên như hình vẽ trên tường phố.',
    'Lia ngoắt và zoom giật làm dấu câu: máy quay ngoắt hoặc zoom thẳng vào nhân vật kèm hiệu ứng âm thanh, dùng như dấu chấm than trong một câu chuyện cười.',
    'Hình ảnh truyện tranh: Scott Pilgrim vs. the World chia khung, chèn chữ tượng thanh và hiệu ứng trò chơi điện tử ngay trong cảnh quay.',
    'Trò gương soi: Last Night in Soho để Eloise và Sandie hoán đổi qua gương và trong vòng tay bạn nhảy ở cảnh khiêu vũ tại Café de Paris, phần lớn dàn dựng ngay trên trường quay.',
  ],
  techniques: [
    {
      id: 'insert-shot',
      note: 'Cảnh chèn cận cực ngắn cho những hành động vặt vãnh là chữ ký số một, biến việc nhàm chán thành nhịp hài.',
    },
    {
      id: 'whip-pan',
      note: 'Lia ngoắt nối hai không gian hoặc hai thời điểm, thường kèm tiếng vút, thay cho cú cắt hay chuyển cảnh mờ.',
    },
    {
      id: 'crash-zoom',
      note: 'Zoom giật vào gương mặt nhân vật mượn từ phim hành động và phim võ thuật, dùng để nhấn mạnh và gây cười.',
    },
    {
      id: 'long-take',
      note: 'Cú máy dài ra cửa hàng trong Shaun of the Dead và đoạn mua cà phê trong Baby Driver cho thấy ông biết dừng cắt đúng lúc.',
    },
    {
      id: 'diegetic-sound',
      note: 'Trong Baby Driver, nhạc phát từ tai nghe của Baby vừa là âm thanh trong truyện vừa là bản đồ nhịp cho diễn xuất và dựng phim.',
    },
    {
      id: 'split-screen',
      note: 'Scott Pilgrim vs. the World chia màn hình như các ô truyện tranh để kể nhiều phản ứng cùng lúc.',
    },
    {
      id: 'mirror-shot',
      note: 'Last Night in Soho dùng gương để nối hai nhân vật ở hai thời đại, biến hình phản chiếu thành cánh cửa giữa hiện tại và quá khứ.',
    },
  ],
  keyFilms: [
    {
      film: 'Shaun of the Dead',
      year: 2004,
      note: 'Quay phim David M. Dunlap, dựng phim Chris Dickens. Hài xác sống ở London với cú máy dài lặp lại và những chi tiết cài cắm trả về chính xác.',
    },
    {
      film: 'Hot Fuzz',
      year: 2007,
      note: 'Quay phim Jess Hall, dựng phim Chris Dickens. Ngôn ngữ phim hành động Mỹ với zoom giật, quay chậm và chuỗi cận cảnh dồn dập áp vào làng quê Anh.',
    },
    {
      film: 'Scott Pilgrim vs. the World',
      year: 2010,
      note: 'Quay phim Bill Pope. Truyện tranh và trò chơi điện tử thành ngữ pháp: chia khung, chữ tượng thanh, trận đấu như màn chơi.',
    },
    {
      film: 'The World\'s End',
      year: 2013,
      note: 'Quay phim Bill Pope. Cuộc nhậu xuyên mười hai quán rượu biến thành phim xâm lăng người máy, khép lại bộ ba Cornetto.',
    },
    {
      film: 'Baby Driver',
      year: 2017,
      note: 'Quay phim Bill Pope, dựng phim Paul Machliss và Jonathan Amos. Hành động dàn dựng theo nhạc, đề cử Oscar dựng phim.',
    },
    {
      film: 'Last Night in Soho',
      year: 2021,
      note: 'Quay phim Chung Chung-hoon. Gương soi, neon đỏ xanh và hai thời đại chồng lên nhau ở Soho.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'Edgar Wright - How to Do Visual Comedy',
      author: 'Tony Zhou',
      year: 2014,
      kind: 'video',
      note: 'Video của kênh Every Frame a Painting về cách Wright tạo tiếng cười bằng khung hình và cú cắt.',
    },
    { title: 'Edgar Wright', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Edgar_Wright' },
    { title: 'Baby Driver', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Baby_Driver' },
  ],
} satisfies Person;
