import type { Technique } from '../../../types';

export default {
  id: 'high-key-lighting',
  category: 'lighting',
  name: 'High-Key Lighting',
  nameVi: 'Ánh sáng tông sáng',
  aliases: ['High key', 'Flat lighting'],
  tagline: 'A frame flooded with light, shadows faint, faces and rooms equally clear, as if there were nothing to hide.',
  definition:
    'High-key lighting is a low-contrast approach: the fill is nearly as strong as the key, the background and the space are lit generously, and most of the frame sits in the bright and middle tones. Shadows exist but are faint, soft and small; there are almost no areas of deep black. The key-to-fill ratio typically runs from 1:1 to 2:1, a difference of no more than 1 stop.\n\nThe name comes from “key” in the sense of the dominant tonality of an image, not just the key light: a high-key image is one where bright tones predominate. It is the direct opposite of [[low-key-lighting]], where darkness fills most of the frame. High-key does not mean blown out: the highlights still hold detail, only the range between the brightest and darkest areas is compressed.',
  purpose: [
    'Signaling a safe world: there are no dark corners for danger to hide in, so the audience relaxes and is ready to laugh.',
    'Prioritizing clarity: every expression, movement and prop reads, which suits physical comedy, musicals and commercials.',
    'Creating an innocent, clear or idealized feel: the film world looks clean and fresh, as in a memory or a pleasant dream.',
    'Subverting expectations: used for dystopia or horror, sterile brightness turns cold because there is nowhere left to hide.',
  ],
  whenToUse: [
    'Comedies, family films, musicals, multi-camera sitcoms.',
    'Cosmetics, fashion and product commercials, where detail and color must be clean.',
    'Happy flashbacks, dreams, visions of paradise, or sterile medical, laboratory and futuristic spaces.',
    'Daylight horror, when you want the fear to come from everything being exposed.',
    'Avoid it for scenes that need mystery, tension or intimacy: even light erases depth and modeling.',
  ],
  howTo: [
    'Start with a large, soft key: a 600 W–1.2 kW LED through a 6×6 ft or 8×8 ft frame of diffusion, or bounced off a white ceiling. The larger the source relative to the subject, the softer the shadows.',
    'Bring the fill up close to the key, at a ratio of 1:1 to 2:1. You can place the fill right on the camera axis, use a large bead board, or bounce light across the whole ceiling.',
    'Light the background equal to or about 0.5–1 stop brighter than the face. White or pale backgrounds help the bright tonality spread across the frame.',
    'For multi-camera scenes or actors who move a lot, hang soft lights from the overhead grid (space lights, tubes, LED panels) so every position is well lit without relighting.',
    'Take incident readings at several points in the playing area: the difference between positions should be no more than 0.5 stop. On the waveform, most of the signal sits in the upper half, with skin around 65–75 IRE.',
    'Keep some modeling: still place the key off axis and add a light backlight, so the image is bright without going flat like an ID photo.',
    'Coordinate with production design and costume: light-colored walls, furniture and clothes shape the tonality as much as the lamps do.',
    'On a low budget: shoot near a large window with sheer curtains and bounce in more with white bead board; outdoors, choose a thin overcast sky or open shade.',
  ],
  pitfalls: [
    'A flat image with no modeling, the face looking pasted onto the background. Keep the key off axis and at least half a stop above the fill.',
    "Blown-out skin and white backgrounds with lost detail. Meter the brightest area, keep it below the camera's clipping point, and check with false color.",
    'Multiple overlapping shadows from using several hard lights instead of one large soft source.',
    'An image that looks cheap, like 1990s television, when high-key is used out of convenience rather than intent. Add depth through color, composition or a slight gradient on the background.',
  ],
  specs: [
    { label: 'Key-to-fill ratio', value: '1:1 to 2:1 (no more than 1 stop difference)' },
    { label: 'Light source', value: 'Large soft sources: 6×6–8×8 ft diffusion frames, space lights, LED panels' },
    { label: 'Background', value: 'Equal to or 0.5–1 stop brighter than the face' },
    { label: 'Waveform', value: 'Most of the signal in the upper half, skin at 65–75 IRE' },
  ],
  variants: [
    {
      name: 'Comedy and musical high-key',
      text: 'The classic look of comedies, Hollywood musicals and sitcoms: bright, warm, saturated color, every actor clearly visible in every position.',
    },
    {
      name: 'Sterile high-key',
      text: 'All-white spaces and directionless light, used for dystopian futures, hospitals, laboratories. Cleanliness becomes coldness.',
    },
    {
      name: 'Fashion high-key',
      text: 'A controlled blown-out white background, the face lit frontally with a large soft source. The look of cosmetics commercials and music videos.',
    },
  ],
  examples: [
    {
      film: "Singin' in the Rain",
      year: 1952,
      director: 'Gene Kelly, Stanley Donen',
      craft: 'Cinematography: Harold Rosson',
      scene:
        'The musical numbers on the soundstage and in the living room, such as the three characters dancing all over the house early in the morning: the space floods with light, shadows are faint, the Technicolor vivid.',
      why: "Even light lets the camera follow the dancers' full bodies in any position, and that very brightness says this is a world of pure joy.",
    },
    {
      film: 'Playtime',
      year: 1967,
      director: 'Jacques Tati',
      craft: 'Cinematography: Jean Badal, Andréas Winding',
      scene: 'Monsieur Hulot gets lost among the offices and glass lobbies of a modern Paris, where every surface is evenly lit, cool gray and reflective.',
      why: 'Shadowless light exposes the entire wide composition so the audience can find the gags scattered across the frame for themselves, while turning the modern city into a soulless space.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Geoffrey Unsworth',
      scene: 'The interiors of the space station and the Discovery: white corridors, light glowing evenly from walls and ceilings, astronauts moving through a space with almost no shadows.',
      why: "Here high-key isn't cheerful but emotionless. The world is clean, comfortable and completely devoid of warmth, fitting a future controlled by machines.",
    },
    {
      film: 'THX 1138',
      year: 1971,
      director: 'George Lucas',
      scene: 'THX is imprisoned in a vast white void with no walls and no ceiling. People and objects float against absolute white.',
      why: 'High-key at its extreme: with no shadows and no horizon, the space loses every point of orientation and becomes a prison.',
    },
    {
      film: 'The Truman Show',
      year: 1998,
      director: 'Peter Weir',
      craft: 'Cinematography: Peter Biziou',
      scene: 'Everyday life in the town of Seahaven: sunny streets, green lawns, spotless houses lit like a television show.',
      why: "The perfect brightness is the first clue that Truman's world is fake. Light with no hidden corners matches a life monitored every second.",
    },
    {
      film: 'Midsommar',
      year: 2019,
      director: 'Ari Aster',
      craft: 'Cinematography: Pawel Pogorzelski',
      scene: 'A midsummer festival in a Swedish commune where the sun barely sets. Horrifying rituals take place amid flower meadows, white clothing and overwhelming daylight.',
      why: 'The film inverts horror convention: there is no darkness to hide in, and the fear comes from having to see everything clearly. High-key becomes a feeling of exposure.',
    },
  ],
  history:
    'The earliest films were high-key by default: film stock had low sensitivity, so glass-roofed studios and open-air stages made the most of diffuse light. When the studios moved onto enclosed soundstages, bright, even lighting became the norm for the comedies and romances of [[classical-hollywood|classical Hollywood]], while the dark approach was reserved for horror and crime films.\n\nThree-strip Technicolor from the mid-1930s reinforced the trend. The beam-splitter cameras needed enormous amounts of light, and the studios wanted audiences to see vivid color, so color films, especially musicals, were almost always high-key. In 1951, Karl Freund designed the lighting system for I Love Lucy, shot with three cameras simultaneously in front of a studio audience: the light had to be even enough for every angle. That model shaped the look of the sitcom for decades.\n\nFrom the late 1960s, directors began to exploit the dark side of brightness: 2001: A Space Odyssey and THX 1138 used high-key for emotionless futures. In the 21st century, high-key both dominates commercials and social media video and has become a tool for subverting convention, in daylight horror like Midsommar and in deliberately artificial worlds like Barbie (2023).',
  milestones: [
    { year: '1900s–1910s', text: 'Glass-roofed studios and open-air stages produce diffuse, flat, bright images.' },
    { year: '1930s', text: 'Three-strip Technicolor requires large amounts of light; musicals and color films become tied to high-key.' },
    { year: '1951', text: 'Karl Freund lights I Love Lucy for three simultaneous cameras, setting the standard for the TV sitcom.' },
    { year: '1968', text: '2001: A Space Odyssey uses evenly lit white interiors to evoke an emotionless future.' },
    { year: '1971', text: 'THX 1138 pushes high-key to the extreme with an endless white space.' },
    { year: '2019', text: 'Midsommar uses overwhelming daylight as the setting for a horror film.' },
  ],
  artistry:
    "High-key is often seen as the default choice, even a lazy one: the light of sitcoms, news and laundry detergent ads. Critics rarely praise it the way they praise the dark tonality of film noir, because its strength is understated. Used well, it gives the audience total clarity and lets performance, choreography and composition speak for themselves, as in the MGM musicals or Jacques Tati's detail-packed wide frames.\n\nThe most memorable uses are those where high-key says the opposite of its usual meaning. In 2001, THX 1138, The Truman Show and Midsommar, brightness becomes a sign of control, artifice or exposure. Its limit is depth: without shadows, faces lose their modeling and spaces lose their layers, so good cinematographers always keep a little direction and contrast in the light to stop the image from going flat.",
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 3 },
  moods: ['comedy', 'calm', 'objectivity', 'unease'],
  related: [
    { id: 'low-key-lighting', note: 'The direct opposite: a high contrast ratio with darkness predominating.' },
    { id: 'three-point-lighting', note: 'High-key is usually a three-point setup with the fill pushed up close to the key.' },
    { id: 'hard-vs-soft-light', note: 'High-key almost always uses large soft sources so shadows have no hard edges.' },
    { id: 'butterfly-lighting', note: 'A face-lighting style that often accompanies high-key in commercials and fashion portraiture.' },
    { id: 'natural-light', note: 'An overcast sky or open shade is natural high-key, no lamps needed.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Distinguishes high-key and low-key in the chapter on mise-en-scène.' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book' },
    { title: 'High-key lighting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/High-key_lighting' },
  ],
} satisfies Technique;
