import type { Person } from '../types';

export default {
  id: 'paul-thomas-anderson',
  name: 'Paul Thomas Anderson',
  roles: ['director'],
  born: 1970,
  country: 'Mỹ',
  tagline:
    'Máy quay lao theo cả một dàn nhân vật bằng Steadicam rồi khựng lại trước một gương mặt duy nhất, giữ lâu tới mức khó chịu.',
  summary:
    'Paul Thomas Anderson lớn lên ở San Fernando Valley, California, và nổi lên giữa thập niên 1990 với Hard Eight (1996) và Boogie Nights (1997). Hai phim đầu cho thấy ông học trực tiếp từ thế hệ [[new-hollywood|New Hollywood]]: những [[long-take|cú máy dài]] bằng [[steadicam|Steadicam]] len qua đám đông kiểu [[martin-scorsese|Martin Scorsese]], dàn nhân vật đông và các mạch truyện đan xen kiểu Robert Altman, nhạc pop đẩy nhịp cảnh. Magnolia (1999) đưa lối này tới cực điểm: hơn ba tiếng phim, nhiều số phận ở Valley chạy song song, máy liên tục đẩy vào gương mặt nhân vật theo nhạc của Jon Brion và Aimee Mann.\n\nTừ There Will Be Blood (2007), phong cách đổi hướng. Máy chậm và tĩnh hơn, khung rộng đặt con người trước cảnh quan, âm nhạc của Jonny Greenwood thay cho nhạc pop, và đoạn mở phim gần như không có lời thoại. Robert Elswit, người quay các phim của ông từ Hard Eight tới Inherent Vice (2014) trừ The Master, giành Oscar quay phim với phim này. The Master (2012) do Mihai Mălaimare Jr. quay, phần lớn trên phim nhựa 65mm, nhưng dồn sức nặng của định dạng lớn vào những cận cảnh gương mặt hơn là phong cảnh.\n\nAnderson trung thành với phim nhựa giữa thời kỹ thuật số và ngày càng tự tay đảm nhận khâu hình ảnh: Phantom Thread (2017) không ghi tên đạo diễn hình ảnh, Licorice Pizza (2021) ghi ông đồng quay phim với Michael Bauman, còn One Battle After Another (2025) quay bằng định dạng VistaVision với Bauman đứng máy. Điểm chung của mọi giai đoạn là sự tôn trọng diễn xuất: máy chuyển động để bám năng lượng của diễn viên, rồi dừng hẳn khi một gương mặt đủ sức giữ cả cảnh.',
  signature: [
    'Cú Steadicam giới thiệu cả thế giới: Boogie Nights mở đầu bằng một cú máy liền hạ từ biển hiệu xuống đường rồi đi vào hộp đêm, lần lượt giới thiệu các nhân vật chính trước khi có cú cắt đầu tiên.',
    'Đẩy máy theo nhạc: trong Magnolia, những cú dolly-in chậm và đều tiến vào gương mặt nhân vật khi nhạc dâng lên, biến cao trào của nhiều mạch truyện thành một nhịp chung.',
    'Mở phim không lời: There Will Be Blood bắt đầu bằng khoảng mười lăm phút gần như không thoại, chỉ có tiếng cuốc, hơi thở và âm nhạc của Jonny Greenwood, để thân thể Daniel Plainview kể chuyện.',
    'Ánh sáng và màu như trạng thái cảm xúc: Punch-Drunk Love (2002) dùng ống anamorphic với những vệt lóe sáng cắt ngang khung, mảng màu tràn hình và các đoạn hoạ tiết trừu tượng của hoạ sĩ Jeremy Blake để thể hiện nỗi bất an của Barry Egan.',
    'Định dạng lớn cho gương mặt: The Master quay chủ yếu trên 65mm nhưng giữ tỉ lệ 1.85:1, dành độ chi tiết của phim nhựa khổ lớn cho các cận cảnh đối mặt giữa Freddie Quell và Lancaster Dodd.',
    'Chạy cùng nhân vật: Licorice Pizza nhiều lần dùng những cú tracking dài theo Gary và Alana chạy qua phố, giữ trọn năng lượng tuổi trẻ thay vì cắt nhỏ.',
  ],
  techniques: [
    {
      id: 'steadicam',
      note: 'Dùng Steadicam cho các cú máy dài len qua đám đông trong Boogie Nights và Magnolia, nối nhiều nhân vật trong một chuyển động liền.',
    },
    {
      id: 'long-take',
      note: 'Ưa giữ cảnh trong một cú máy, đặc biệt ở giai đoạn đầu sự nghiệp, để diễn viên có không gian và thời gian liền mạch.',
    },
    {
      id: 'dolly-in',
      note: 'Đẩy máy chậm vào gương mặt là động tác quen thuộc trong Magnolia, thường khớp với nhạc nền để dồn cảm xúc.',
    },
    {
      id: 'anamorphic-lens',
      note: 'Punch-Drunk Love tận dụng vệt lóe ngang và độ méo đặc trưng của ống anamorphic như một phần tâm lý nhân vật.',
    },
    {
      id: 'lens-flare',
      note: 'Vệt lóe sáng trong Punch-Drunk Love được giữ lại có chủ ý, như những cơn choáng váng của nhân vật chính.',
    },
    {
      id: 'close-up',
      note: 'The Master dựng cả trường đoạn thẩm vấn bằng cận cảnh luân phiên, để từng cái chớp mắt của Joaquin Phoenix thành sự kiện.',
    },
    {
      id: 'tracking-shot',
      note: 'Từ hành lang hộp đêm trong Boogie Nights tới những cuộc chạy trên phố trong Licorice Pizza, máy đi cùng nhân vật thay vì đứng chờ họ.',
    },
  ],
  keyFilms: [
    {
      film: 'Boogie Nights',
      year: 1997,
      note: 'Quay phim Robert Elswit. Cú Steadicam mở đầu trong hộp đêm và cấu trúc sử thi về ngành phim người lớn ở Valley cuối thập niên 1970.',
    },
    {
      film: 'Magnolia',
      year: 1999,
      note: 'Quay phim Robert Elswit. Phim chùm dài hơn ba tiếng, những cú dolly-in theo nhạc và cơn mưa ếch ở đoạn cuối.',
    },
    {
      film: 'Punch-Drunk Love',
      year: 2002,
      note: 'Quay phim Robert Elswit. Hài lãng mạn dùng màu sắc, vệt lóe anamorphic và âm thanh dồn nén để diễn tả cơn hoảng loạn bên trong nhân vật.',
    },
    {
      film: 'There Will Be Blood',
      year: 2007,
      note: 'Quay phim Robert Elswit, giải Oscar quay phim. Cảnh quan sa mạc, giếng dầu bốc cháy và nhạc Jonny Greenwood.',
    },
    {
      film: 'The Master',
      year: 2012,
      note: 'Quay phim Mihai Mălaimare Jr. Phần lớn quay trên phim 65mm, sức nặng định dạng dồn vào những cận cảnh đối mặt.',
    },
    {
      film: 'Phantom Thread',
      year: 2017,
      note: 'Không ghi tên đạo diễn hình ảnh; Anderson cùng ê-kíp tự đảm nhận. Ánh sáng mềm, hạt phim 35mm và nhịp chậm của một xưởng may London thập niên 1950.',
    },
  ],
  schools: [],
  references: [
    { title: 'Paul Thomas Anderson: Masterworks', author: 'Adam Nayman', year: 2020, kind: 'book' },
    { title: 'Paul Thomas Anderson', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Paul_Thomas_Anderson' },
    { title: 'There Will Be Blood', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/There_Will_Be_Blood' },
  ],
} satisfies Person;
