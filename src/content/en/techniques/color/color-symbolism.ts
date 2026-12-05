import type { Technique } from '../../../types';

export default {
  id: 'color-symbolism',
  category: 'color',
  name: 'Color Symbolism',
  nameVi: 'Biểu tượng màu sắc',
  aliases: ['Color motif', 'Color coding'],
  tagline: 'A color repeated until it carries meaning on its own: green is illusion, red is death drawing near.',
  definition:
    'Color symbolism means assigning a color a stable meaning within the world of a film, then repeating and transforming that color to tell the story. A character always tied to green, a red that appears only when the supernatural touches real life, or each chapter of a film with its own dominant color: the audience gradually learns this “vocabulary”, often without realizing they are learning it.\n\nThe meaning of a color is not fixed in advance. Red can be passion, violence, danger or luck depending on the culture and on the film; the film itself establishes meaning through repetition. Color symbolism differs from [[color-grading]], which sets the overall tone of a scene, and from color schemes such as [[complementary-color]], which deal with visual harmony rather than meaning.',
  purpose: [
    "Tying a character to a visual sign: the audience senses a person's presence and influence even when they are not in the frame.",
    'Foreshadowing and setup: a color that recurs before each turn of events makes the audience increasingly uneasy whenever it appears.',
    "Tracking an inner journey: the color intensifies, fades or disappears along with the character's change.",
    "Organizing the film's structure: each chapter, each version of the truth or each period has its own color, helping the audience orient themselves.",
    'Conveying theme without dialogue: color speaks of passion, mourning or guilt while the characters stay silent.',
  ],
  whenToUse: [
    'Films with a central character who needs to be identified by a recurring sign.',
    'Films with multiple storylines or multiple versions of the truth that need to be distinguished visually.',
    'Psychological dramas and horror films that need to plant signals the audience feels before understanding them.',
    'Auteur films with a clear theme that want to repeat it through images rather than dialogue.',
    'Do not mechanically apply a ready-made color dictionary such as “red means danger”: the meaning has to be built by the film, otherwise it becomes mere illustration.',
  ],
  howTo: [
    "Choose 1–3 meaningful colors and spell out the meaning of each one based on the film's theme and characters, not on a generic color chart.",
    'Build a color script: a strip of thumbnails covering the entire film scene by scene, marking where the color appears, peaks and disappears. It is a familiar tool in animation studios and works well for live action.',
    "Hand it to production design and costume: the meaningful color goes into clothing, props, walls and vehicles. At the same time, remove it from places where it carries no meaning, including signage, cars parked in the background and extras' clothing.",
    'Use light to bring the color in at the right moment: neon, practicals or colored gels can wash a character in color when needed, like the green neon glow in Vertigo.',
    'In the grade, protect the target color with a qualifier and slightly desaturate the colors near it, so the meaningful color is always the most prominent in the frame.',
    'Let the meaning evolve with the story: a color tied to happiness in act one can become a sign of loss in act three. A symbol that stands still easily becomes a label.',
    'Screen it for people who have not read the script: if they feel the color system without being able to name it, the level is usually right; if they point it out on first viewing, it may be too obvious.',
  ],
  pitfalls: [
    "The target color shows up everywhere unintentionally, diluting its meaning. Check backgrounds, extras' costumes and props in every scene.",
    'Explaining the symbol in dialogue: once a character states what the color means, the metaphor loses its power.',
    "Using one culture's color meanings for an audience from another culture without rebuilding them: white is tied to funerals in many Asian countries but to weddings in the West.",
    'Too many meaningful colors: beyond three, the audience can no longer follow and the system turns into noise.',
  ],
  specs: [
    { label: 'Number of meaningful colors', value: '1–3 colors per film' },
    { label: 'Preproduction tools', value: 'Color script, palettes for characters, sets and costumes' },
    { label: 'Color carriers', value: 'Costume, props, sets, practical lights, colored gels' },
    { label: 'Grading', value: 'Qualifier to protect the target color, hue vs saturation curve for the rest' },
  ],
  variants: [
    { name: 'Character color', text: "A color that follows one person, like Madeleine's green in Vertigo, appearing in her clothing, her car and even the lighting." },
    { name: 'Signal color', text: 'A color that foreshadows events, like the red that appears whenever the world of the dead touches young Cole in The Sixth Sense.' },
    { name: 'Chapter color', text: 'Each part of the film has a dominant color, like the versions of the story in Hero, helping the audience follow the structure by eye.' },
    { name: 'Thematic color', text: 'One color covering the whole film, tied to its central theme, like blue in Three Colors: Blue or red in Cries and Whispers.' },
    { name: 'Shifting color', text: "The meaning of the color changes with the character's journey: the same hue means different things at the beginning and the end of the film." },
  ],
  examples: [
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks',
      scene:
        "Scottie first sees Madeleine at Ernie's restaurant, her green wrap standing out against the red walls. Later, Judy steps out of the hotel bathroom and stands in a halo of green neon light from the sign outside, like Madeleine's ghost.",
      why: 'Green becomes the sign of the Madeleine illusion that Scottie is obsessed with recovering. When Judy is bathed in the green glow, the audience sees that the illusion has been completely recreated, and also understands how false it is.',
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      director: 'Ingmar Bergman',
      craft: 'Cinematography: Sven Nykvist',
      scene:
        'Three sisters and a maid in a manor house where Agnes is dying of cancer. The walls, carpets and curtains are all deep crimson, and many scenes end with a fade to red instead of to black.',
      why: 'The all-enveloping red turns the house into a living body, where pain, desire and death are inseparable. Nykvist won the Oscar for cinematography for this film.',
    },
    {
      film: 'Three Colors: Blue',
      year: 1993,
      director: 'Krzysztof Kieślowski',
      craft: 'Cinematography: Sławomir Idziak',
      scene:
        "Julie loses her husband and daughter in a car accident. Blue follows her: the blue crystal mobile she takes from her daughter's room, the blue glow of the swimming pool where she swims alone at night.",
      why: 'Blue is both memory and a grief she cannot escape. In the trilogy, each film is tied to a color of the French flag and an ideal; Blue is tied to liberty, the painful liberty of someone who has lost everything.',
    },
    {
      film: 'The Sixth Sense',
      year: 1999,
      director: 'M. Night Shyamalan',
      craft: 'Cinematography: Tak Fujimoto',
      scene:
        'Cole, the boy who sees dead people, and the psychologist Malcolm. Red is almost absent from the film, appearing only at moments tied to the other world: a red balloon, a red doorknob, the red fabric tent where Cole hides.',
      why: 'The audience learns the signal without anyone explaining it. When they learn the truth at the end, they can look back at the whole story through each appearance of red.',
    },
    {
      film: 'Hero',
      year: 2002,
      director: 'Zhang Yimou',
      craft: 'Cinematography: Christopher Doyle',
      scene:
        'Nameless tells the King of Qin how he defeated three assassins. Each version of the story, including the one the king deduces himself, has a dominant color such as red, blue, green or white, covering costumes, sets and lighting.',
      why: 'Color separates the layers of narration and truth, while giving each version its own emotion. The audience follows a complex structure by eye alone.',
    },
  ],
  history:
    "Color carried meaning long before cinema, in religious painting, heraldry and theater. In the silent era, tinted release prints already had fairly common conventions: blue for night scenes, amber for lamplit interiors, red for fire. That was color symbolism at a crude level, assigning an entire sequence to a single state.\n\nWhen three-strip Technicolor arrived, color became something designed area by area. Natalie Kalmus, head of the company's color advisory department, wrote the essay “Color Consciousness” (1935) on the emotional associations of color. But it was [[alfred-hitchcock|Hitchcock]] with Vertigo (1958) and Michelangelo Antonioni with Red Desert (1964), his first color film, who showed that color could carry a meaning established by the film itself; Antonioni was famous for having entire sets repainted so the palette reflected the characters' psychology.\n\nFrom the 1970s, auteurs built increasingly tight color systems: [[ingmar-bergman|Ingmar Bergman]] drenched Cries and Whispers (1972) in red, Krzysztof Kieślowski named the Three Colors trilogy (1993–1994) after the colors of the French flag, and Zhang Yimou divided Hero (2002) into color chapters. Patti Bellantoni's book If It's Purple, Someone's Gonna Die (2005) systematized the color associations in film, and the animation studio's color script became a familiar tool in live action as well.",
  milestones: [
    { year: '1910s–1920s', text: 'Silent release prints are tinted by convention: blue for night, amber for interiors, red for fire.' },
    { year: '1935', text: "Technicolor's Natalie Kalmus writes the essay “Color Consciousness” on the emotional associations of color." },
    { year: '1958', text: 'Vertigo ties green to the Madeleine illusion, one of the classic character color systems.' },
    { year: '1964', text: "Red Desert, Antonioni's first color film, uses color to express the character's unstable psychology." },
    { year: '1972', text: "Bergman's Cries and Whispers drenches the whole space in red and uses fades to red." },
    { year: '1993', text: 'Three Colors: Blue opens the trilogy that uses the colors of the French flag as its thematic structure.' },
    { year: '2002', text: "Zhang Yimou's Hero divides the versions of its story into color chapters." },
  ],
  artistry:
    'Color symbolism is where cinema comes closest to painting and poetry: a hue, repeated long enough, can bear a meaning that dialogue cannot reach. Its power lies in the audience feeling before understanding. The green in Vertigo or the red in The Sixth Sense works almost unconsciously on first viewing, then opens up a whole layer of meaning on a second.\n\nThe limitation of the technique is that it easily turns into a puzzle game. Popular criticism loves hunting for the “meaning” of every color, and some films respond with overly obvious systems, reducing color to a footnote on the theme. The best practitioners, from Hitchcock and Bergman to [[wong-kar-wai|Wong Kar-wai]], let color carry meaning while remaining beautiful in itself and always shifting, so the audience can never read it like a lookup table.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['mystery', 'revelation', 'romance', 'dread', 'melancholy'],
  related: [
    { id: 'color-grading', note: 'Sets the overall tone of a scene; color symbolism picks one specific hue to carry meaning.' },
    { id: 'selective-color', note: 'The extreme form: strip color from everything so one meaningful color stands alone.' },
    { id: 'complementary-color', note: "Helps the meaningful color stand out against an opposing background, like Madeleine's green wrap against the red walls." },
    { id: 'monochromatic-color', note: 'When one color covers a whole scene or chapter, as in the sections of Hero.' },
    { id: 'colored-lighting', note: 'Brings the symbolic color in at exactly the right moment, like the green neon in Vertigo.' },
    { id: 'technicolor', note: 'The era when color began to be deliberately designed area by area.' },
  ],
  references: [
    { title: "If It's Purple, Someone's Gonna Die", author: 'Patti Bellantoni', year: 2005, kind: 'book', note: 'Systematizes the psychological associations of each color across many films.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Includes a chapter on color as a visual component that can be controlled and developed.' },
    { title: 'Color Consciousness', author: 'Natalie Kalmus', year: 1935, kind: 'article' },
    { title: 'Color symbolism', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Color_symbolism' },
  ],
} satisfies Technique;
