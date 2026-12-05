import type { Technique } from '../../../types';

export default {
  id: 'golden-ratio',
  category: 'composition',
  name: 'Golden Ratio',
  nameVi: 'Tỉ lệ vàng',
  aliases: ['Golden mean', 'Golden section', 'Divine proportion', 'Phi grid'],
  tagline: 'Divide the frame at a ratio of about 1 : 1.618 instead of into thirds, so the point of interest sits a little closer to the center.',
  definition:
    'The golden ratio (symbol φ) is a ratio of roughly 1.618: a line divided so that the whole is to the longer part as the longer part is to the shorter. Applied to the frame, it produces the phi grid: two vertical and two horizontal lines placed at about 38.2% and 61.8% of the width and height, pulled slightly toward the center compared with the lines of the [[rule-of-thirds|rule of thirds]]. Another form is the golden spiral: a curve drawn through a sequence of nested squares, used to lead the eye from the edge of the frame to a point of interest.\n\nThe rule of thirds is often described as an easy-to-remember approximation of the golden ratio, although historically the two rules developed independently. The difference between the two grids is only about 5% of the frame width, so in cinematic practice the golden ratio is rarely a measuring formula and more a suggestion of asymmetrical balance: place the subject off center, but not too far.',
  purpose: [
    'Asymmetrical balance: a moderately off-center subject feels natural and dynamic without pulling the eye too close to the edge of the frame.',
    "Lead the eye along a curve: the golden spiral arranges elements along a line that gradually coils toward the point of interest, so the viewer's eye travels a loop before settling.",
    "Evoke classical order: in the audience's imagination the ratio is tied to traditional architecture and painting, so it suggests harmony and formality.",
    'Organize time: some filmmakers, most notably Eisenstein, used the golden ratio to place turning points in the structure of a scene or a whole film.',
  ],
  whenToUse: [
    'Static, contemplative frames where the audience has time to explore the whole composition: landscapes, interiors, portraits.',
    'When the rule of thirds pushes the subject too far from the center, especially in a very wide 2.39:1 frame.',
    'Designing posters, key frames and title cards that need a deliberate sense of balance.',
    'Structuring a scene or a short film: place the turning point at around 62% of the running time.',
    'Avoid measuring mechanically on the monitor in a dynamic scene; the actors keep moving and the composition changes every second.',
  ],
  howTo: [
    'Turn on a phi grid or golden spiral overlay on the monitor if the device supports it; if not, mark the screen with thin tape at 38% and 62% of the width and height.',
    "Place the character's eyes or the main point of interest on an intersection of the phi grid. On a frame 1920 pixels wide, the two vertical lines fall at roughly pixels 733 and 1187.",
    "Use the golden spiral for wide shots: arrange leading lines such as a road, a coastline or a staircase along the large curve, and put the point of interest at the spiral's center.",
    'Rotate or flip the spiral to match the scene: it has eight orientations (four corners, two directions of coil); choose the one where the curve opens toward the side with the most space.',
    'For time structure, measure the planned length of the scene and place the turning beat around the 62% mark: in a 5-minute scene, the turning point falls at about 3 minutes 5 seconds.',
    'Treat the grid as a checking tool at the storyboard stage and in post (cropping, reframing), not as a mandatory rule every time you place the camera.',
  ],
  pitfalls: [
    'Drawing a spiral over a frame after the shoot and declaring that every beautiful composition follows the golden ratio: the spiral is flexible enough to “fit” almost anything.',
    'Measuring down to the pixel when the difference from the thirds grid is only a few percent, wasting time on set on something the audience will never notice.',
    'Ignoring other elements of composition such as eyelines, light and dark contrast and color, which pull the eye far more strongly than geometric position.',
    'Believing exaggerated claims about the golden ratio in nature, ancient architecture or masterpieces of painting; mathematicians have shown many such claims to be unfounded.',
  ],
  specs: [
    { label: 'Ratio', value: 'φ ≈ 1.618 (1 : 0.618)' },
    { label: 'Phi grid lines', value: 'About 38.2% and 61.8% of the width and height' },
    { label: 'Compared with thirds', value: 'About 5% of the frame width closer to the center' },
    { label: 'Frame ratios near φ', value: '16:10 (1.6) and 1.66:1 are close to φ but not equal' },
  ],
  variants: [
    {
      name: 'Phi grid',
      text: 'Two vertical and two horizontal lines at 38.2% and 61.8%. Used like the rule of thirds, but with the intersections closer to the center.',
    },
    {
      name: 'Golden spiral',
      text: 'A curve running through a sequence of nested squares inside a golden rectangle, used to arrange elements along a line that coils toward the point of interest.',
    },
    {
      name: 'Golden triangle',
      text: 'One diagonal of the frame plus two perpendicular lines dropped onto it from the other two corners, dividing the frame into similar triangles; suits diagonal composition.',
    },
    {
      name: 'Golden ratio in time',
      text: 'Placing the turning point of a scene or a film at about 61.8% of the running time. Eisenstein is the best-known figure to have analyzed editing along these lines.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Cinematography: Eduard Tisse',
      scene:
        'The film is divided into five parts, moving from the mutiny over the maggot-ridden meat soup to the confrontation with the fleet. In writings from the late 1930s, Eisenstein argued that the major turning points, within each part and across the whole film, fall near the golden section points.',
      why: 'This is a rare case of a major director analyzing his own work by the golden ratio, and applying it to time rather than space. It shows that the golden ratio can be a tool for organizing rhythm, although the precision of his measurements is still debated.',
    },
    {
      film: 'Donald in Mathmagic Land',
      year: 1959,
      director: 'Hamilton Luske',
      scene:
        'An unseen narrator guides Donald Duck through a land of mathematics, where he discovers the golden rectangle in the facade of the Parthenon, in buildings, in paintings and even in the human body, with grid lines appearing over the images.',
      why: "Disney's educational film brought the golden ratio to millions of viewers and linked it to the beauty of architecture and painting. Appealing illustrations like these helped create the popular belief that the golden ratio is everywhere.",
    },
    {
      film: 'Pi',
      year: 1998,
      director: 'Darren Aronofsky',
      craft: 'Cinematography: Matthew Libatique',
      scene:
        'The mathematician Max Cohen searches for a hidden pattern in the stock market. He sees spirals everywhere, like cream swirling in a cup of coffee, and believes they are traces of a numerical order lying behind the world.',
      why: "Pi does not use the golden ratio for composition; it turns it into the character's obsession: the belief that everything beautiful and true follows a single number. The film questions that very belief, something worth remembering for anyone who treats the golden ratio as a secret formula.",
    },
    {
      film: 'The Da Vinci Code',
      year: 2006,
      director: 'Ron Howard',
      craft: 'Cinematography: Salvatore Totino',
      scene:
        "The body of the Louvre's curator is found with a sequence of numbers written on the floor. Sophie Neveu recognizes it as a scrambled Fibonacci sequence, and the reordered numbers become a bank account code leading to the next clue.",
      why: 'The ratio between consecutive Fibonacci numbers converges on φ, and the film turns that connection into a detective puzzle. It shows that in popular culture the golden ratio usually carries an air of mysticism rather than serving as a composition tool.',
    },
  ],
  history:
    "Euclid described the ratio around 300 BC as division “in extreme and mean ratio” in the Elements. In 1509, the mathematician Luca Pacioli published De divina proportione (On the Divine Proportion), with illustrations of polyhedra by Leonardo da Vinci. The name “golden section” only became widespread in 19th-century Germany, when theorists such as Adolf Zeising held it to be a universal aesthetic law of nature and art. In the 20th century, the architect Le Corbusier built his Modulor system of proportions on the golden ratio and the dimensions of the human body.\n\nIn cinema, [[sergei-eisenstein|Eisenstein]] was one of the few directors to write openly about the golden ratio, mainly for temporal structure and turning points in editing rather than for the composition of individual frames. In cinematography practice, the golden ratio exists alongside the rule of thirds, which is simpler and easier to remember, and many textbooks mention it only as a variant.\n\nFrom the 2000s, photo editing software, monitors and phone apps added phi grid and golden spiral overlays, and online analysis videos took to laying spirals over frames from famous films. At the same time, mathematicians such as Mario Livio showed that many claims about the golden ratio in the Parthenon, in Leonardo's paintings or in innate human aesthetic preference lack evidence.",
  milestones: [
    { year: 'c. 300 BC', text: 'Euclid defines division in extreme and mean ratio in the Elements.' },
    { year: '1509', text: 'Luca Pacioli publishes De divina proportione, with illustrations by Leonardo da Vinci.' },
    { year: '1854', text: 'Adolf Zeising declares the golden section a universal aesthetic law, launching many later myths.' },
    { year: '1925', text: "Battleship Potemkin is released; Eisenstein later analyzes the film's structure by the golden ratio." },
    { year: '1948', text: 'Le Corbusier publishes the Modulor system of proportions, based on the golden ratio.' },
    { year: '1959', text: 'Donald in Mathmagic Land popularizes the golden rectangle for a mass audience.' },
    { year: '2002', text: 'Mario Livio publishes The Golden Ratio, debunking many exaggerated claims about φ.' },
  ],
  artistry:
    'The real value of the golden ratio in cinema lies in the idea behind it rather than in the number: asymmetrical balance, an order that feels natural rather than rigid. At that level, it teaches cinematographers the same lesson as the rule of thirds, only with the points of interest slightly closer to the center, suiting frames that need more stability and formality than a strongly off-center composition or [[center-framing|center framing]].\n\nThe problem is that the golden ratio carries a thick layer of myth. Videos that overlay spirals on famous frames are almost always made after the fact, and since the spiral can be rotated, flipped and scaled at will, nearly any frame “fits”. There is little documentation showing cinematographers placing the camera by φ; they work from a feel for balance, eyelines and light. Using the golden ratio as a suggestion at the storyboard stage or when cropping in post is useful; treating it as the secret of every beautiful composition confuses coincidence with cause.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 2, cost: 1 },
  moods: ['elegance', 'calm'],
  related: [
    { id: 'rule-of-thirds', note: 'A close and more common relative: the thirds lines sit about 5% of the frame width farther from the center than the phi lines.' },
    { id: 'center-framing', note: 'The opposite: the subject placed dead center, symmetry instead of off-center balance.' },
    { id: 'diagonal-composition', note: 'The golden triangle is one way of organizing a diagonal composition by the golden ratio.' },
    { id: 'leading-lines', note: 'The golden spiral is a kind of curved leading line that carries the eye to the point of interest.' },
    { id: 'aspect-ratio', note: 'Some frame ratios such as 16:10 or 1.66:1 are close to φ, but no cinema standard is based on it.' },
    { id: 'negative-space', note: 'The phi grid determines how much empty space remains around an off-center subject.' },
  ],
  references: [
    {
      title: "The Golden Ratio: The Story of Phi, the World's Most Astonishing Number",
      author: 'Mario Livio',
      year: 2002,
      kind: 'book',
      note: 'The history of the golden ratio and the myths surrounding it.',
    },
    { title: 'Nonindifferent Nature', author: 'Sergei Eisenstein', kind: 'book', note: 'A collection of essays that includes an analysis of the structure of Battleship Potemkin.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book' },
    { title: 'Golden ratio', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Golden_ratio' },
  ],
} satisfies Technique;
