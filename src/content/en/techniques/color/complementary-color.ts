import type { Technique } from '../../../types';

export default {
  id: 'complementary-color',
  category: 'color',
  name: 'Complementary Colors',
  nameVi: 'Phối màu bổ túc',
  aliases: ['Complementary color scheme'],
  tagline: 'Two colors from opposite sides of the color wheel placed side by side: a yellow dress blazes against a purple sky, a red wall makes a green wrap glow like jade.',
  definition:
    "A complementary scheme uses two colors that sit opposite each other on the color wheel. On the painter's wheel (with red, yellow and blue as primaries), the classic pairs are red–green, blue–orange and yellow–purple. On the RGB light wheel used in displays and the grading suite, the pairs are red–cyan, green–magenta and blue–yellow. Placed side by side, complementary colors make each other glow as intensely as possible; mixed together, they cancel out into gray.\n\nIn film, a complementary scheme rarely splits the frame in half: one color takes up most of the space, the other appears in a small area on a character or an object, and the viewer's eye is pulled straight to it. It differs from an [[analogous-color|analogous scheme]], which uses neighboring colors to create harmony, and from a [[triadic-color|triadic scheme]] with three evenly spaced colors. [[teal-and-orange]] is an industrialized variant of the complementary scheme, tightly bound to skin tone.",
  purpose: [
    'The strongest color contrast: a subject in the complement of the background separates from it even when the two are nearly equal in brightness.',
    'Dramatizing conflict: assigning each color to a side, a world or a state makes the opposition in the story visible as opposition on the surface of the image.',
    'Guiding the eye: a small patch of the complementary color within a wide single-color background becomes the strongest point of attraction in the frame, stronger even than brightness.',
    'Energy and heightened emotion: vivid, lively images that suit musicals, fairy tales, romantic comedies and climactic moments.',
    'Distinguishing storylines across cuts: two storylines in two complementary colors let the audience orient themselves instantly when the film changes scene.',
  ],
  whenToUse: [
    'When a character needs to stand out instantly in a crowded frame or a wide space.',
    'Films with two worlds, two storylines or two opposing forces that need to be distinguished visually.',
    'Musicals, fairy tales and theatrical films that want vivid, deliberate images.',
    "Scenes where a character's emotion clashes with the environment: passion amid coldness, danger amid peace.",
    'Avoid using two complementary colors at equal saturation and equal area: the image becomes garish, cheap and tiring to watch.',
  ],
  howTo: [
    'Lock the pair in the color script with the director, production designer and costume designer: which color is the ground, which is the accent, and which character or meaning each one belongs to. The two colors should not occupy equal areas.',
    "Production design and costume act first: paint walls and choose props, fabrics and vehicles to the palette; remove stray colors from the frame such as signage, parked cars and extras' clothing.",
    'Lighting can create a complementary pair: a warm key of about 3,200K for skin with a cool background or ambient of about 5,600K or higher; or use gels and RGB LEDs for red–green or magenta–cyan pairs.',
    'Check on the vectorscope on set and in the grade: the two color clusters should sit roughly symmetrically across the center. If one cluster is off, the pair is not truly opposite.',
    'In the grading suite, balance to neutral first, then use hue vs hue to pull neighboring hues onto the ground color, and hue vs saturation to reduce third colors that dilute the main pair.',
    'Adjust the saturation ratio: usually desaturate the ground color so the accent glows more, and keep skin on the skin tone line even when the whole frame leans toward one color.',
    'Low-budget option: choose a location that already has a dominant color, such as a blue wall, a field or a dusk sky, then dress the character in the complementary color.',
  ],
  pitfalls: [
    'Two colors with equal area and equal saturation: the frame looks like a flag, with no point of emphasis. Let one color be the ground and the other the accent.',
    'Letting a third color creep in: a red car in an orange–blue scene ruins the whole color system. Sweep the frame before shooting.',
    'Skin dragged along: pushing the whole frame toward one color turns skin green or purple. Isolate skin with a qualifier in the grade.',
    'Repeating one complementary pair in every scene just because it catches the eye: the audience grows used to it and the image loses its force. Change the intensity, change the pair, or let the colors evolve with the story.',
  ],
  specs: [
    { label: 'Position on the color wheel', value: '180° apart' },
    { label: "Painter's pairs (RYB)", value: 'Red–green, blue–orange, yellow–purple' },
    { label: 'Light pairs (RGB)', value: 'Red–cyan, green–magenta, blue–yellow' },
    { label: 'Grading tools', value: 'Vectorscope, hue vs hue, hue vs sat, qualifier' },
  ],
  variants: [
    {
      name: 'Direct complementary',
      text: 'One pair of opposite colors in the same frame: the ground in one color, a character or object in the other. The strongest contrast and the easiest to read.',
    },
    {
      name: 'Split complementary',
      text: 'One main color combined with the two colors on either side of its opposite, such as blue with yellow-orange and red-orange. Still contrasting, but softer and more varied (split-complementary).',
    },
    {
      name: 'Complementary through light',
      text: 'The pair is created by two light sources rather than objects: warm sun and cool shade, tungsten indoors and blue skylight outside the window.',
    },
    {
      name: 'Structural complementary',
      text: 'The two colors do not share a frame but are assigned to two storylines or two parts of the film. The opposition emerges through the cut.',
    },
  ],
  examples: [
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks',
      scene: "Scottie first sees Madeleine at Ernie's restaurant, where all four walls are covered in deep red wallpaper. She passes by in a black dress with an emerald-green wrap.",
      why: 'The green, complementary to the red background, makes Madeleine rise out of the crowd like an apparition. Red and green then become the two poles of the entire film: desire and the ghost.',
    },
    {
      film: 'Traffic',
      year: 2000,
      director: 'Steven Soderbergh',
      craft: 'Cinematography: Steven Soderbergh (credited as Peter Andrews)',
      scene: 'The Mexico storyline leans yellow-brown like tobacco smoke, harsh and grainy. The storyline of the judge in Ohio and Washington is cold, blue and clean.',
      why: 'Three storylines intercut constantly, and the yellow–blue pair lets the audience know where they are from the very first frame after a cut. The colors also carry meaning: the chaotic heat of the drug-producing region against the coldness of the government machine.',
    },
    {
      film: 'Amélie',
      year: 2001,
      director: 'Jean-Pierre Jeunet',
      craft: 'Cinematography: Bruno Delbonnel',
      scene:
        'Amélie in her deep red apartment, in the warm yellow light of the Deux Moulins café, on Montmartre streets tinged with green. The whole neighborhood seems re-dyed in saturated red and green.',
      why: "The red–green pair, pushed hard in the digital grade, creates a fairy-tale Paris, unlike the real city but true to the way Amélie sees the world. This palette became the film's signature.",
    },
    {
      film: 'La La Land',
      year: 2016,
      director: 'Damien Chazelle',
      craft: 'Cinematography: Linus Sandgren',
      scene: 'Mia in a yellow dress and Sebastian tap dance on a hillside road overlooking Los Angeles as the dusk sky turns purple-blue.',
      why: 'Yellow and purple are a classic complementary pair, making Mia blaze against the darkening sky. The color pulls the dance toward the classic Hollywood musical, where the image does not need to pretend to be reality.',
    },
  ],
  history:
    'The theory of complementary colors took shape in 19th-century painting and science. Goethe described the complementary afterimage in his Theory of Colours (1810). The chemist Michel Eugène Chevreul, while working at the Gobelins tapestry works, published the law of simultaneous contrast in 1839: two complementary colors placed side by side make each other more vivid. Impressionist and Post-Impressionist painters applied it directly, as Van Gogh did with red and green in The Night Café (1888).\n\nCinema inherited that thinking when color film arrived. In the Technicolor era, color had to be designed through production design and costume, and directors like [[alfred-hitchcock|Hitchcock]] used complementary pairs as a system of meaning, most clearly the red and green of Vertigo (1958). Because color could only be controlled through staging and photochemical printing, complementary schemes of that period were built mainly on objects and light.\n\nThe digital intermediate shifted the balance from 2000 on. Traffic (2000) and Amélie (2001) showed that an entire storyline or an entire city could be pushed toward a color pair in the grading suite. Digital [[color-grading|color grading]] also produced the most common complementary pair of the 21st century: the orange of skin and the teal of the background. Today the complementary scheme is both a basic tool and a habit criticized for overuse.',
  milestones: [
    { year: '1810', text: 'Goethe publishes his Theory of Colours, describing the complementary afterimage.' },
    { year: '1839', text: 'Chevreul publishes the law of simultaneous contrast, the scientific foundation of the complementary scheme.' },
    { year: '1888', text: 'Van Gogh paints The Night Café, using red and green to express the terrible passions of humanity.' },
    { year: '1958', text: "Vertigo builds a red–green system as the backbone of the film's meaning." },
    { year: '2000', text: 'Traffic separates storylines with yellow and blue, proving that a complementary scheme can work across the cut.' },
    { year: '2001', text: 'Amélie pushes the red–green pair across the whole film with digital grading, opening the era of palettes designed in the DI.' },
  ],
  artistry:
    "The complementary scheme is the most powerful and also the bluntest tool in the filmmaker's palette. It works because it exploits the visual system directly: the eye is pulled toward the point of greatest color contrast. The films that use it memorably all give each color a meaning and keep it: the red and green of Vertigo, the yellow and blue of Traffic. Then color is not just beautiful, it tells the story.\n\nIts limitation is obviousness. A saturated complementary pair splitting the frame evenly easily makes a film look like an advertising poster. The orange–teal pair that spread through blockbusters from the mid-2000s is the clearest illustration of how a sound principle can turn into a uniform formula. Skilled practitioners usually show restraint: desaturating one side, letting the accent appear only rarely, or letting the pair change with the character's journey.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['tension', 'energy', 'romance', 'dreamlike'],
  related: [
    { id: 'analogous-color', note: 'The opposite way of thinking: neighboring colors for harmony instead of opposing colors for conflict.' },
    { id: 'triadic-color', note: 'Extends to three evenly spaced colors on the wheel, vivid but more balanced.' },
    { id: 'teal-and-orange', note: 'A specific complementary pair tied to skin tone, industrialized in blockbusters of the DI era.' },
    { id: 'color-symbolism', note: 'A complementary scheme comes into its own when each color is given a consistent meaning throughout the film.' },
    { id: 'color-grading', note: 'The grading suite is where the pair is refined, rebalanced and applied across the whole film.' },
    { id: 'colored-lighting', note: 'Two opposing colored light sources are a way to create a complementary pair right on set.' },
  ],
  references: [
    { title: "If It's Purple, Someone's Gonna Die", author: 'Patti Bellantoni', year: 2005, kind: 'book', note: 'Analyzes the impact of color in film, with many examples of opposing color pairs.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'The chapter on color covers contrast and affinity of hue.' },
    { title: 'Complementary colors', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Complementary_colors' },
  ],
} satisfies Technique;
