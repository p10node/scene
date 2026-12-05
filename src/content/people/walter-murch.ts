import type { Person } from '../types';

export default {
  id: 'walter-murch',
  name: 'Walter Murch',
  roles: ['editor'],
  born: 1943,
  country: 'Mỹ',
  tagline:
    'Dựng hình và âm thanh như một thể thống nhất: cú cắt đặt đúng nhịp chớp mắt, tiếng động đặt đúng nhịp tâm lý.',
  summary:
    'Walter Murch (sinh năm 1943 tại New York) học điện ảnh ở Đại học Nam California cùng George Lucas, đồng viết THX 1138 (1971) và làm âm thanh cho American Graffiti (1973). Ông là trụ cột hậu kỳ của thế hệ [[new-hollywood|New Hollywood]] quanh Francis Ford Coppola: âm thanh cho The Godfather (1972), dựng và âm thanh cho The Conversation (1974), thiết kế âm thanh cho Apocalypse Now (1979), thường được cho là phim đầu tiên ghi danh vị trí sound designer.\n\nVới The English Patient (1996), ông trở thành người đầu tiên đoạt Oscar cả dựng phim lẫn hoà âm cho cùng một phim, và đó cũng là phim dựng bằng hệ thống kỹ thuật số đầu tiên thắng giải dựng phim. Cold Mountain (2003) được ông dựng trên Final Cut Pro, một cột mốc cho phần mềm dựng giá rẻ ở Hollywood. Ông cũng dựng lại Touch of Evil theo bản ghi nhớ dài [[orson-welles|Orson Welles]] từng gửi hãng Universal.\n\nCuốn In the Blink of an Eye (1995) của ông, với quy tắc sáu và lý thuyết coi chớp mắt là một [[standard-cut|cú cắt]] tự nhiên, là sách gối đầu của nghề dựng; các cuộc trò chuyện của ông với nhà văn Michael Ondaatje được in thành The Conversations (2002). Murch cũng đạo diễn Return to Oz (1985), phim truyện duy nhất ông làm đạo diễn.',
  signature: [
    'Âm thanh như nhịp tâm lý: trong The Godfather (1972), tiếng tàu điện trên cao rít lên ngoài khung hình khi Michael ngồi trong nhà hàng chuẩn bị nổ súng, lớn dần như cơn giằng xé trong đầu nhân vật ngay trước khi anh đứng dậy bắn.',
    'Âm thanh nối hình ảnh: Apocalypse Now (1979) mở đầu bằng tiếng cánh quạt trực thăng hoà vào tiếng quạt trần trong phòng khách sạn ở Sài Gòn, gương mặt Willard chồng lên khu rừng cháy napalm.',
    'Băng ghi âm đổi nghĩa: The Conversation (1974) lặp lại một đoạn ghi âm nhiều lần, các lớp nhiễu được gỡ dần, để nghĩa của một câu thoại thay đổi theo cách nhân vật nghe nó.',
    'Worldizing: âm thanh được phát qua loa trong không gian thật rồi thu lại, như tiếng radio trong American Graffiti (1973), để nó vang và vỡ đúng như khi nghe từ một chiếc xe chạy ngang.',
    'Quy tắc sáu: khi phải chọn, Murch ưu tiên cảm xúc hơn câu chuyện, câu chuyện hơn nhịp, rồi mới tới hướng nhìn của mắt, mặt phẳng màn hình và không gian ba chiều; một cú cắt đúng cảm xúc có thể chấp nhận sai liền mạch.',
    'Cắt theo chớp mắt: ông đặt điểm cắt ở khoảnh khắc một ý nghĩ vừa khép lại, khi người xem và diễn viên có xu hướng chớp mắt, để cú cắt trùng với nhịp tư duy.',
  ],
  techniques: [
    {
      id: 'sound-bridge',
      note: 'Âm thanh dẫn trước hoặc kéo dài qua cú cắt để nối hai không gian, như tiếng trực thăng biến thành quạt trần trong Apocalypse Now.',
    },
    {
      id: 'offscreen-sound',
      note: 'Tiếng tàu điện không thấy trong cảnh nhà hàng của The Godfather biến âm thanh ngoài khung thành trạng thái nội tâm của Michael.',
    },
    {
      id: 'diegetic-sound',
      note: 'Worldizing làm cho âm thanh trong truyện mang chất liệu của không gian thật, như nhạc radio phát từ những chiếc xe trong American Graffiti.',
    },
    {
      id: 'superimposition',
      note: 'Phần mở đầu Apocalypse Now chồng gương mặt Willard, quạt trần và rừng cháy thành một trạng thái mê sảng.',
    },
    {
      id: 'standard-cut',
      note: 'Lý thuyết chớp mắt và quy tắc sáu trong In the Blink of an Eye là một trong những cách giải thích kỹ nhất về việc vì sao một cú cắt đúng.',
    },
    {
      id: 'continuity-editing',
      note: 'Ông xếp liền mạch không gian ở cuối thang ưu tiên, sẵn sàng hy sinh nó nếu cú cắt phục vụ cảm xúc và câu chuyện tốt hơn.',
    },
  ],
  keyFilms: [
    {
      film: 'American Graffiti',
      year: 1973,
      director: 'George Lucas',
      note: 'Âm thanh. Nền nhạc radio gần như liên tục phát từ những chiếc xe, được xử lý bằng worldizing để thuộc về không gian của từng cảnh.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      note: 'Âm thanh hậu kỳ; tiếng tàu ngoài khung hình trong cảnh nhà hàng là một trong những ví dụ được trích dẫn nhiều nhất về âm thanh chủ quan.',
    },
    {
      film: 'The Conversation',
      year: 1974,
      director: 'Francis Ford Coppola',
      note: 'Dựng phim và âm thanh; câu chuyện về một chuyên gia nghe lén, nơi âm thanh vừa là đề tài vừa là bằng chứng.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      note: 'Thiết kế âm thanh và tham gia dựng phim; Oscar âm thanh. Bản trình chiếu 70mm với âm thanh vòm nhiều kênh mở đường cho chuẩn 5.1.',
    },
    {
      film: 'The English Patient',
      year: 1996,
      director: 'Anthony Minghella',
      note: 'Hai giải Oscar, dựng phim và hoà âm; cấu trúc hồi tưởng đan xen nhiều tầng thời gian được dựng trên hệ thống Avid.',
    },
    {
      film: 'Cold Mountain',
      year: 2003,
      director: 'Anthony Minghella',
      note: 'Đề cử Oscar dựng phim; dựng trên Final Cut Pro, chứng minh phần mềm dựng giá rẻ đủ sức cho một phim lớn của Hollywood.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      director: 'Orson Welles',
      note: 'Bản dựng lại năm 1998 theo bản ghi nhớ của Welles, bỏ phần chữ và nhạc chồng lên cú máy mở đầu để âm thanh trong cảnh dẫn dắt.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book' },
    {
      title: 'The Conversations: Walter Murch and the Art of Editing Film',
      author: 'Michael Ondaatje',
      year: 2002,
      kind: 'book',
    },
    {
      title: 'Behind the Seen',
      author: 'Charles Koppelman',
      year: 2005,
      kind: 'book',
      note: 'Theo chân Murch dựng Cold Mountain trên Final Cut Pro.',
    },
    { title: 'Walter Murch', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Walter_Murch' },
  ],
} satisfies Person;
