import type { Technique } from '../../../types';

export default {
  id: 'triadic-color',
  category: 'color',
  name: 'Triadic Colors',
  nameVi: 'Phối màu bộ ba',
  aliases: ['Triadic color scheme'],
  tagline: 'Red, yellow and blue together as in a Mondrian painting: three colors evenly spaced on the color wheel, vivid yet balanced.',
  definition:
    "A triadic scheme uses three colors spaced about 120 degrees apart on the color wheel, forming an equilateral triangle. The most familiar triad is red–yellow–blue, the three primaries of the painter's wheel; the secondary triad is orange–green–purple. On the RGB light wheel, the corresponding triads are red–green–blue or cyan–magenta–yellow. Because no pair is directly opposite, a triad is vivid without the harsh clash of a [[complementary-color|complementary scheme]].\n\nIn film, a triad rarely appears at equal intensity. Usually one color dominates and the other two act as accents, or all three are desaturated. When all three are kept highly saturated, the image immediately evokes comics, toys, pop art and musicals, quite unlike the gentle harmony of an [[analogous-color|analogous scheme]].",
  purpose: [
    'Energy and playfulness: three saturated primaries suggest childhood, toys, comics and festivals, and the audience steps into a world that is not quite realistic.',
    'Balanced vibrancy: three evenly spaced colors pull the eye around the frame without any one dominating, keeping the image lively but not as glaring as a complementary pair.',
    'Distinguishing three sides or three characters: assigning each color to a force helps the audience follow crowded scenes, especially battle scenes.',
    'A statement of style: the primary triad is a sign of deliberate staging, showing that the filmmaker is not pretending to reflect reality.',
  ],
  whenToUse: [
    "Comic book adaptations, children's films, musicals and performative comedies.",
    'Scenes with three forces or three characters that need to be told apart at a glance.',
    "Films with a pop art spirit, self-aware about cinema's artificiality.",
    'When you want a vivid but orderly world, unlike the chaos of many random colors.',
    'Avoid it for realist dramas or scenes that need subtlety, unless it is very heavily desaturated.',
  ],
  howTo: [
    'Choose the triad and the role of each color in the color script: which color takes up most of the frame, which ones are accents, and which character or force each color belongs to.',
    'Production design and costume carry out the triad on real objects: costumes, vehicles, banners, walls. A triad lives on solid, flat, easily recognizable areas of color.',
    'Keep the background neutral or within one of the three colors so the triad is not diluted by a fourth color; white, black and gray are safe background colors.',
    'Light for faithful color: keep the lighting close to white, avoid strongly colored light that skews the triad, and meter carefully so the red and blue channels do not clip.',
    'In the grading suite, use hue vs hue to place the three colors at evenly spaced positions and hue vs sat to reduce colors outside the triad; check on the vectorscope, where the three clusters should form a triangle.',
    'Low-budget option: choose three costume pieces or props in exactly the three primaries against a white, gray or beige background. That is enough to create a clear triadic effect.',
  ],
  pitfalls: [
    'Three colors equal in area and saturation: the image looks like a test chart and tires the eye. Choose one main color and two secondary ones.',
    "A fourth color creeping in and breaking the triad: sweep the frame, especially extras' costumes and background objects.",
    'An unintentionally childish image: a saturated primary triad pulls the film toward animation and toys. Desaturate if you do not want that tone.',
    'Skin looking out of place among three saturated colors: skin is not part of the triad, so it needs to stay natural and be lit carefully.',
  ],
  specs: [
    { label: 'Position on the color wheel', value: 'Three colors 120° apart' },
    { label: "Painter's triads (RYB)", value: 'Red–yellow–blue; orange–green–purple' },
    { label: 'Light triads (RGB)', value: 'Red–green–blue; cyan–magenta–yellow' },
    { label: 'Suggested background', value: 'White, black, gray or one of the three colors' },
  ],
  variants: [
    {
      name: 'Primary triad',
      text: 'Saturated red, yellow and blue. Suggests comics, Mondrian, pop art and toys. The strongest and most recognizable.',
    },
    {
      name: 'Secondary triad',
      text: 'Orange, green and purple. Less common, giving a strange, slightly surreal feeling, often found in fantasy films and color-saturated horror.',
    },
    {
      name: 'Desaturated triad',
      text: 'The three colors are lightened or darkened, such as brick red, mustard yellow and slate blue. It keeps the balanced structure of the triad but with subtlety, suiting films that do not want to be too vivid.',
    },
  ],
  examples: [
    {
      film: 'The Wizard of Oz',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Cinematography: Harold Rosson',
      scene: 'Dorothy in her blue gingham dress and red ruby slippers steps onto the spiraling yellow brick road in the middle of dazzling Munchkinland.',
      why: "The three primaries on the character herself and the road she walks create the visual emblem of the entire film. After the sepia-toned black-and-white opening in Kansas, Technicolor's saturated triad declares that we have entered fairyland.",
    },
    {
      film: 'Pierrot le Fou',
      year: 1965,
      director: 'Jean-Luc Godard',
      craft: 'Cinematography: Raoul Coutard',
      scene: 'At the end of the film, Ferdinand paints his face blue, wraps red and yellow sticks of dynamite around his head and lights the fuse on the Mediterranean shore.',
      why: 'Godard uses the three primaries throughout the film like pop art, and the final moment piles all three onto one person. The unreal vibrancy makes the death both tragic and absurd, true to the spirit of the New Wave.',
    },
    {
      film: 'Ran',
      year: 1985,
      director: 'Akira Kurosawa',
      scene:
        "The armies of Lord Hidetora's three sons carry banners in three colors: Taro yellow, Jiro red, Saburo blue. In the battle scenes, the streams of banners pour into one another across the fields.",
      why: 'In crowded battle scenes shot from a distance, the primary triad lets the audience see instantly which side is advancing and which is falling apart. The color also turns the family civil war into a coldly ordered painting.',
    },
    {
      film: 'Dick Tracy',
      year: 1990,
      director: 'Warren Beatty',
      craft: 'Cinematography: Vittorio Storaro; production design: Richard Sylbert',
      scene: 'Detective Tracy in a blazing yellow coat and hat walks through a city whose palette is strictly limited to bold, flat colors like a comic strip page.',
      why: 'The palette limited to primaries recreates the feel of a newspaper comic strip. The film won the Oscar for art direction, proof that color can be an entire visual concept.',
    },
    {
      film: 'The Life Aquatic with Steve Zissou',
      year: 2004,
      director: 'Wes Anderson',
      craft: 'Cinematography: Robert Yeoman',
      scene: "Zissou's team aboard the Belafonte: pale blue uniforms, red knit caps, and a yellow mini submarine waiting to be lowered into the sea.",
      why: "The primary triad turns the expedition into a set of toys, both endearing and slightly ridiculous. The red caps reference Jacques Cousteau's expeditions, lifting the image into a nostalgic tribute.",
    },
  ],
  history:
    "The red–yellow–blue triad has a long history in painters' color theory, where the three are considered primaries that cannot be mixed from other colors. In the early 20th century, the De Stijl group and Piet Mondrian made them the language of abstract painting, with blocks of red, yellow and blue within a grid of black lines. Newspaper comics were printed in primary inks with Ben-Day dots, and 1960s pop art took that very aesthetic as its material.\n\nIn cinema, three-strip Technicolor, with its ability to reproduce saturated primaries, was natural ground for the triad. The Wizard of Oz (1939) used red, yellow and blue on the character herself and on the road. In the 1960s, [[jean-luc-godard|Jean-Luc Godard]] brought the spirit of pop art into the [[french-new-wave|New Wave]] with films saturated in primaries such as Pierrot le Fou (1965). In Japan, [[akira-kurosawa|Kurosawa]] used the triad to distinguish the armies in Ran (1985).\n\nFrom the 1990s, the triad became a hallmark of comic book adaptations and of directors with a graphic style such as [[wes-anderson|Wes Anderson]]. The digital intermediate makes it possible to fine-tune each color in the triad, but a triadic scheme still depends mainly on production design and costume, because the colors have to exist on real objects.",
  milestones: [
    { year: '1920s', text: 'Piet Mondrian and the De Stijl group make the red, yellow and blue triad the language of abstract art.' },
    { year: '1939', text: 'The Wizard of Oz uses the blue dress, red slippers and yellow road as the visual emblem of a Technicolor film.' },
    { year: '1965', text: "Godard's Pierrot le Fou brings pop art's primary-color aesthetic into the New Wave." },
    { year: '1985', text: 'Ran assigns three primaries to three armies, turning the triad into a storytelling tool in battle scenes.' },
    { year: '1990', text: 'Dick Tracy limits its palette to the bold colors of comics and wins the Oscar for art direction.' },
  ],
  artistry:
    'The triadic scheme is the scheme of confidence. It does not hide like an analogous scheme or fight like a complementary one; it displays all three primaries in a balanced order. Used well, as by Godard or Kurosawa, it turns the image into a statement: this is cinema, this is painting, not a window onto the world.\n\nThat is exactly why it is hard to use in realist films, and why without a reason it easily makes a film look childish or like a toy commercial. Many comic book adaptations use the triad as a coat of paint with no system of meaning underneath. The best practitioners tie each color to a character or a force, keep the background neutral so the triad can breathe, and know that the power of the three primaries lies in restraint, not in filling the frame.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['energy', 'comedy', 'dreamlike', 'nostalgia'],
  related: [
    { id: 'complementary-color', note: 'Two opposite colors instead of three evenly spaced ones; harsher contrast, less balance.' },
    { id: 'analogous-color', note: 'Opposite in spirit: neighboring colors give gentle harmony instead of the vibrancy of a triad.' },
    { id: 'color-symbolism', note: 'A triad comes into its own when each color is assigned to a specific character or force.' },
    { id: 'technicolor', note: 'A color system able to reproduce saturated primaries, natural ground for a triadic scheme.' },
    { id: 'center-framing', note: 'Directors with a graphic style often combine a color triad with symmetrical, frontal composition.' },
  ],
  references: [
    { title: "If It's Purple, Someone's Gonna Die", author: 'Patti Bellantoni', year: 2005, kind: 'book' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'The section on hue and color structure in film.' },
    { title: 'Color scheme', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Color_scheme', note: 'Types of color schemes, including the triadic scheme.' },
  ],
} satisfies Technique;
