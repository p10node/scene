/**
 * Title and meta description of every page, following the Google Search Central guidelines:
 * one short title per page that says what the page is; a description that sums the page up in
 * natural sentences, about 150–160 characters, without keyword stuffing.
 *
 * A pure module (no React, no DOM): the app uses it to set <head> on navigation,
 * scripts/prerender.ts uses it to write the static HTML of every address at build time.
 */
import type { Category, Mood } from '../content/taxonomy';
import type { PersonMeta, SchoolMeta, TechniqueMeta } from '../content/types';
import type { Locale, Section } from '../i18n';
import { SITE_NAME, SITE_URL } from '../site';

export interface PageMeta {
  title: string;
  description: string;
  /** A page that should not be indexed (404). */
  noindex?: boolean;
}

export { SITE_NAME, SITE_URL };

/**
 * <meta name="robots"> of every page that should be indexed. The max-* values lift Google's default
 * limits on the result shown for the page: a snippet of any length and a large image preview.
 */
export const ROBOTS_INDEX = 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

const T = (l: Locale, vi: string, en: string) => (l === 'en' ? en : vi);

/** Cuts at a word boundary, at most n characters. */
export function clip(s: string, n = 158): string {
  const t = s.replace(/\[\[([^\]|]+)\|([^\]]*)\]\]/g, '$2').replace(/\[\[([^\]]+)\]\]/g, '$1');
  if (t.length <= n) return t;
  return `${t.slice(0, n - 1).replace(/[\s,.;:]+\S*$/, '')}…`;
}

/** The full title shown on the tab and in search results. */
export const fullTitle = (m: PageMeta) => (m.title.includes(SITE_NAME) ? m.title : `${m.title} · ${SITE_NAME}`);

export function homeMeta(l: Locale): PageMeta {
  return {
    title: T(l, 'Scene · Sổ tay góc máy, cỡ cảnh và kỹ thuật quay phim', 'Scene · A handbook of camera angles, shots and film technique'),
    description: T(
      l,
      'Sổ tay 158 kỹ thuật quay phim: cỡ cảnh, góc máy, chuyển động máy, ống kính, ánh sáng, dựng phim, màu và âm thanh, kèm mô phỏng, cách làm và ví dụ từ phim.',
      '158 filmmaking techniques explained: shot sizes, camera angles, movement, lenses, lighting, editing, colour and sound, with simulations, how-tos and film examples.',
    ),
  };
}

/** The name of a section, as in the menu. */
export const sectionName = (l: Locale, s: Section) =>
  ({
    techniques: T(l, 'Kỹ thuật', 'Techniques'),
    category: T(l, 'Nhóm', 'Groups'),
    lab: T(l, 'Phòng lab', 'Lab'),
    moods: T(l, 'Ý định', 'Intents'),
    timeline: T(l, 'Lịch sử', 'History'),
    schools: T(l, 'Trường phái', 'Movements'),
    people: T(l, 'Tác giả', 'People'),
    films: T(l, 'Phim', 'Films'),
    glossary: T(l, 'Thuật ngữ', 'Glossary'),
    references: T(l, 'Tham khảo', 'References'),
  })[s];

type ListSection = Exclude<Section, 'category'>;

/** max: the length of the description, cut at a word boundary (search results show about 160 characters). */
export function sectionMeta(l: Locale, s: ListSection, max = 160): PageMeta {
  const m: Record<ListSection, [string, string, string, string]> = {
    techniques: [
      'Kỹ thuật quay phim: cỡ cảnh, góc máy, chuyển động, ánh sáng',
      'Danh sách 158 kỹ thuật quay phim chia theo 11 nhóm, từ cỡ cảnh, góc máy, chuyển động máy đến ánh sáng, dựng phim và âm thanh. Lọc theo nhóm, độ khó, độ phổ biến.',
      'Filmmaking techniques: shot sizes, angles, movement, lighting',
      'All 158 filmmaking techniques in 11 groups, from shot sizes, camera angles and movement to lighting, editing and sound. Filter by group, difficulty or how common they are.',
    ],
    lab: [
      'Thử đặt máy: xem cỡ cảnh và góc máy thay đổi thế nào',
      'Kéo thanh trượt để đổi tiêu cự, khoảng cách, độ cao máy và xem ngay cỡ cảnh, góc máy, loại ống kính tương ứng trên một khung ngắm 3D.',
      'Camera lab: see how shot size and angle change',
      'Drag the sliders to change focal length, distance and camera height, and see the matching shot size, camera angle and lens type in a 3D viewfinder.',
    ],
    moods: [
      'Chọn kỹ thuật quay theo cảm xúc muốn tạo',
      'Muốn khán giả thấy căng thẳng, cô độc, choáng ngợp hay thân mật? Chọn một cảm xúc để xem các cỡ cảnh, góc máy, ánh sáng và cách dựng thường được dùng.',
      'Choose filmmaking techniques by the feeling you want',
      'Want the audience to feel tension, isolation, awe or intimacy? Pick a feeling to see the shot sizes, angles, lighting and editing most often used to create it.',
    ],
    timeline: [
      'Lịch sử kỹ thuật điện ảnh qua 92 mốc',
      'Từ những tấm ảnh ngựa phi của Muybridge đến máy quay số: 92 mốc phát minh, bộ phim và phong trào đã thay đổi cách điện ảnh nhìn và kể chuyện.',
      'A history of film technique in 92 milestones',
      "From Muybridge's galloping horse to digital cameras: 92 inventions, films and movements that changed how cinema sees and tells stories.",
    ],
    schools: [
      'Các trường phái và phong trào điện ảnh',
      'Biểu hiện Đức, dựng phim Xô viết, Hiện thực mới Ý, Làn sóng mới Pháp và các phong trào khác: bối cảnh ra đời, đặc điểm hình ảnh và kỹ thuật gắn với từng phong trào.',
      'Film movements and schools',
      'German Expressionism, Soviet montage, Italian Neorealism, the French New Wave and more: where each movement came from, how to recognise it and its signature techniques.',
    ],
    people: [
      'Đạo diễn, quay phim, dựng phim tiêu biểu',
      '42 đạo diễn, nhà quay phim và người dựng phim đã định hình ngôn ngữ điện ảnh, cùng những kỹ thuật gắn với tên tuổi và các phim then chốt của họ.',
      'Directors, cinematographers and editors',
      '42 directors, cinematographers and editors who shaped film language, with the techniques tied to their names and their key films.',
    ],
    films: [
      'Phân tích cảnh phim theo kỹ thuật quay',
      'Gần 400 bộ phim được dùng làm ví dụ, mỗi phim kèm cảnh cụ thể, kỹ thuật được dùng và lý do nó hiệu quả. Lọc theo thập niên, tên phim hoặc đạo diễn.',
      'Film scenes analysed by technique',
      'Nearly 400 films used as examples, each with the scene, the technique it uses and why it works. Filter by decade, title or director.',
    ],
    glossary: [
      'Thuật ngữ quay phim và dựng phim Anh – Việt',
      '226 thuật ngữ người làm phim dùng hằng ngày trên phim trường và trong phòng dựng, giải thích ngắn gọn, kèm cách gọi tiếng Việt và liên kết tới kỹ thuật liên quan.',
      'Film set and editing glossary',
      '226 terms filmmakers use every day on set and in the edit, briefly explained with their Vietnamese names and links to related techniques.',
    ],
    references: [
      'Sách và tài liệu tham khảo về quay phim',
      'Sách, phim tài liệu và bài viết được dẫn trên Scene, gộp lại và xếp theo số bài trích dẫn: nơi bắt đầu nếu muốn học sâu hơn về quay phim và dựng phim.',
      'Books and references on cinematography',
      'Books, documentaries and articles cited on Scene, merged and ranked by how often they are cited: a place to start if you want to go deeper into cinematography and editing.',
    ],
  };
  const [tv, dv, te, de] = m[s];
  return { title: T(l, tv, te), description: clip(T(l, dv, de), max) };
}

/** The first title option that is short enough (Google usually shows about 60 characters). */
const fit = (...options: string[]) => options.find((o) => o.length <= 58) ?? options[options.length - 1];

export function techniqueMeta(l: Locale, t: TechniqueMeta): PageMeta {
  const vi = t.nameVi.replace(/\s*\([^)]*\)/g, '');
  return {
    title:
      l === 'en'
        ? fit(`${t.name}: what it is and when to use it`, `${t.name}: what it is and how to use it`, `${t.name} explained`)
        : fit(`${vi} (${t.name}) là gì, khi nào dùng`, `${vi} (${t.name}) là gì`, `${vi} là gì, khi nào dùng`, `${vi} là gì`),
    description: clip(t.tagline),
  };
}

export function categoryMeta(l: Locale, c: Category): PageMeta {
  return {
    title: T(l, `${c.nameVi} trong điện ảnh: ${c.ids.length} kỹ thuật`, `${c.name} in film: ${c.ids.length} techniques`),
    description: clip(T(l, c.description, c.en.description)),
  };
}

export function moodMeta(l: Locale, m: Mood): PageMeta {
  return {
    title: T(l, `Kỹ thuật quay tạo cảm giác ${m.label.toLowerCase()}`, `Filmmaking techniques for ${m.en.label.toLowerCase()}`),
    description: clip(
      T(
        l,
        `${m.intent} Các cỡ cảnh, góc máy, chuyển động, ánh sáng và cách dựng thường được dùng cho cảm giác này, xếp theo mức tác động.`,
        `${m.en.intent} The shot sizes, angles, movement, lighting and editing most often used for this feeling, ranked by impact.`,
      ),
    ),
  };
}

export function schoolMeta(l: Locale, s: SchoolMeta): PageMeta {
  return {
    title: l === 'en' ? fit(`${s.name}: history, style and techniques`, `${s.name}: history and style`, s.name) : fit(`${s.nameVi} (${s.name})`, `${s.nameVi}: lịch sử và phong cách`, s.nameVi),
    description: clip(s.tagline),
  };
}

export function personMeta(l: Locale, p: PersonMeta): PageMeta {
  return {
    title: T(l, `${p.name}: phong cách và kỹ thuật`, `${p.name}: style and techniques`),
    description: clip(p.tagline),
  };
}

export function notFoundMeta(l: Locale): PageMeta {
  return {
    title: T(l, 'Không tìm thấy trang', 'Page not found'),
    description: T(l, 'Đường dẫn này không trỏ tới trang nào trên Scene.', 'This address does not lead to any page on Scene.'),
    noindex: true,
  };
}
