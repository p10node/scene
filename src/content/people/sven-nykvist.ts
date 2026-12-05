import type { Person } from '../types';

export default {
  id: 'sven-nykvist',
  name: 'Sven Nykvist',
  roles: ['cinematographer'],
  born: 1922,
  died: 2006,
  country: 'Thụy Điển',
  tagline:
    'Ít đèn hơn, ánh sáng mềm hơn: cửa sổ mùa đông, gương mặt gần sát và căn phòng đỏ thẫm trong phim của Ingmar Bergman.',
  summary:
    'Sven Nykvist (1922–2006) là nhà quay phim gắn với [[ingmar-bergman|Ingmar Bergman]] suốt gần ba thập kỷ. Sau lần hợp tác một phần ở Sawdust and Tinsel (1953), ông trở thành nhà quay phim chính của Bergman từ The Virgin Spring (1960), rồi quay hầu hết các phim quan trọng của ông: Winter Light (1963), Persona (1966), Cries and Whispers (1972), Fanny and Alexander (1982). Hai phim sau cùng mang về cho Nykvist hai giải Oscar quay phim.\n\nTư duy của Nykvist là giản lược. Ông bỏ dần lối chiếu sáng nhiều điểm của trường quay để tìm thứ ánh sáng có lý do, mềm và khuếch tán, hắt từ trần, tường hoặc tấm phản quang như thể đến từ cửa sổ. Khi chuẩn bị Winter Light, ông và Bergman ngồi trong một nhà thờ nông thôn quan sát ánh sáng thay đổi từ sáng tới chiều để tái tạo nó; phim gần như không có nắng, chỉ một thứ ánh sáng xám đều như chính đức tin đang cạn của vị mục sư. [[natural-light|Ánh sáng tự nhiên]] và [[motivated-lighting|ánh sáng có nguồn]] trở thành nền móng cho phong cách ấy.\n\nThứ ánh sáng tiết chế đó phục vụ gương mặt. Bergman và Nykvist xây phim quanh những [[close-up|cận cảnh]] kéo dài, như trong Persona, nơi gương mặt Liv Ullmann và Bibi Andersson cuối cùng nhập làm một. Cries and Whispers đi theo hướng ngược lại: nội thất đỏ thẫm và những lần mờ sang đỏ biến màu thành ngôn ngữ [[color-symbolism|biểu tượng]]. Từ thập niên 1970, Nykvist làm việc quốc tế: The Sacrifice (1986) cho [[andrei-tarkovsky|Andrei Tarkovsky]], The Unbearable Lightness of Being (1988) cho Philip Kaufman, nhiều phim của Woody Allen, và cả phim Hollywood phổ thông như Sleepless in Seattle (1993).',
  signature: [
    'Ánh sáng xám mùa đông: Winter Light dựng lại thứ ánh sáng đều, gần như không bóng của một nhà thờ nông thôn, giữ độ xám ấy suốt phim như một trạng thái tinh thần.',
    'Ánh sáng hắt mềm: thay đèn chiếu thẳng bằng ánh sáng dội từ trần, tường hoặc tấm phản quang để có nguồn sáng lớn, mềm như từ cửa sổ.',
    'Cận cảnh làm phong cảnh: gương mặt chiếm trọn khung trong Persona và Cries and Whispers, chiếu sáng tối giản để mọi chuyển động nhỏ của cơ mặt đều đọc được.',
    'Gương mặt nhập làm một: hình ghép hai nửa gương mặt Liv Ullmann và Bibi Andersson trong Persona là một trong những hình ảnh được trích dẫn nhiều nhất của điện ảnh hiện đại.',
    'Màu đỏ như nội tâm: Cries and Whispers phủ tường, rèm, thảm bằng sắc đỏ thẫm và dùng mờ sang đỏ thay cho mờ sang đen giữa các trường đoạn.',
    'Cú máy dài cuối cùng: trong The Sacrifice, căn nhà bốc cháy được quay trong một cú máy liền; lần quay đầu máy bị kẹt nên ê-kíp phải dựng lại cả căn nhà để quay lần nữa.',
  ],
  techniques: [
    {
      id: 'natural-light',
      note: 'Quan sát và tái tạo ánh sáng thật của địa điểm, như ánh sáng mùa đông trong nhà thờ của Winter Light.',
    },
    {
      id: 'motivated-lighting',
      note: 'Mọi nguồn sáng phải có lý do trong cảnh, thường là cửa sổ, được mô phỏng bằng ánh sáng hắt lớn và mềm.',
    },
    {
      id: 'hard-vs-soft-light',
      note: 'Ưu tiên ánh sáng mềm, khuếch tán từ bề mặt phản xạ thay vì đèn chiếu trực tiếp, giảm bóng gắt trên gương mặt.',
    },
    {
      id: 'close-up',
      note: 'Cận cảnh kéo dài là trung tâm phim Bergman; Nykvist chiếu sáng để gương mặt tự kể chuyện mà không bị kỹ thuật chen vào.',
    },
    {
      id: 'color-symbolism',
      note: 'Màu đỏ thẫm trong Cries and Whispers được dùng như hình ảnh của nội tâm và cái chết.',
    },
    {
      id: 'long-take',
      note: 'Cú máy liền căn nhà bốc cháy trong The Sacrifice, phải quay hai lần vì máy kẹt ở lần đầu.',
    },
  ],
  keyFilms: [
    {
      film: 'The Virgin Spring',
      year: 1960,
      director: 'Ingmar Bergman',
      note: 'Phim đầu tiên Nykvist làm nhà quay phim chính cho Bergman; ánh sáng thiên nhiên Thụy Điển trong câu chuyện thời trung cổ.',
    },
    {
      film: 'Winter Light',
      year: 1963,
      director: 'Ingmar Bergman',
      note: 'Ánh sáng xám đều của nhà thờ mùa đông, được nghiên cứu trực tiếp tại chỗ.',
    },
    {
      film: 'Persona',
      year: 1966,
      director: 'Ingmar Bergman',
      note: 'Cận cảnh hai gương mặt phụ nữ, ánh sáng mùa hè trên đảo và hình ghép gương mặt nổi tiếng.',
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      director: 'Ingmar Bergman',
      note: 'Giải Oscar quay phim. Nội thất đỏ thẫm, trang phục trắng và chuyển cảnh mờ sang đỏ.',
    },
    {
      film: 'Fanny and Alexander',
      year: 1982,
      director: 'Ingmar Bergman',
      note: 'Giải Oscar quay phim thứ hai. Sự ấm áp của gia đình Ekdahl tương phản với vẻ lạnh lẽo trong nhà vị giám mục.',
    },
    {
      film: 'The Sacrifice',
      year: 1986,
      director: 'Andrei Tarkovsky',
      note: 'Cú máy dài căn nhà bốc cháy, phải quay lại sau khi máy kẹt ở lần đầu.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'Light Keeps Me Company',
      author: 'Carl-Gustaf Nykvist',
      year: 2000,
      kind: 'film',
      note: 'Phim tài liệu về Sven Nykvist do con trai ông thực hiện.',
    },
    {
      title: 'Images: My Life in Film',
      author: 'Ingmar Bergman',
      kind: 'book',
      note: 'Bergman nhìn lại từng phim của mình, nhiều đoạn bàn về ánh sáng và công việc cùng Nykvist.',
    },
    { title: 'Sven Nykvist', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Sven_Nykvist' },
  ],
} satisfies Person;
