import type { Technique } from '../../../types';

export default {
  id: 'monochromatic-color',
  category: 'color',
  name: 'Monochromatic Color Scheme',
  nameVi: 'Phối màu đơn sắc',
  aliases: ['Monochromatic palette', 'Monochrome color'],
  tagline: 'The entire frame uses a single hue, ranging from pale to deep, as if the world had been dipped into one bottle of ink.',
  definition:
    'A monochromatic scheme uses a single hue on the color wheel and varies only its brightness and saturation. A monochromatic green frame can run from near-black green in the shadows to pale, near-white green in the highlights, but contains no true red, yellow or blue. Neutrals such as black, white and gray are usually still allowed.\n\nIt should be distinguished from [[black-and-white|black and white]], which has no hue at all, and from an [[analogous-color|analogous scheme]], where two or three neighboring colors appear together. A monochromatic look can come from three sources, usually combined: production design and costume use only one color family, lighting washes the whole scene with gels or colored lamps, or the grade pulls every hue in one direction. Because color contrast is lost, the frame has to separate its planes through brightness, texture and line.',
  purpose: [
    'A closed world: when everything shares one hue, the audience understands that this place has its own rules, like the green simulated world of The Matrix.',
    'Imposing one emotional state on the whole scene: with no opposing color for the eye to rest on, the feeling of suffocation, enchantment or mourning stretches on with no escape.',
    'Dividing chapters and storylines: one color per section helps the audience follow a complex narrative structure, like the versions of the story in Hero.',
    'Highlighting whatever breaks the rule: after a monochromatic sequence, a single streak of a different color becomes an event.',
    'Pushing the image toward abstraction: less color means less everyday information, so form and light stand out more clearly.',
  ],
  whenToUse: [
    "Spaces that follow unusual rules: dreams, virtual worlds, memories, a character's private hell.",
    'Sequences dominated by a single emotion, such as a night of jealousy, a day of mourning or a fever.',
    'Films with many chapters or many narrators that need color coding to tell them apart.',
    'Settings with a plausible monochromatic light source: a darkroom under red safelight, a sandstorm, fog, sodium lights, a nightclub.',
    'Do not stretch it across a whole film without variation in light, shade and texture: the eye tires and the image flattens after about ten minutes.',
  ],
  howTo: [
    'Choose the hue from the story and write down why: whom this color belongs to, which place, which state. Decide on the moment the rule breaks, if there is one.',
    'Build a value scale: at least three steps of light, mid and dark in the same color for walls, furniture and costume, so the character does not dissolve into the background. Test fabric and paint samples under the real lighting.',
    'Decide the fate of skin: let it sink fully into the overall tone (extreme, darkroom-safelight style) or keep it slightly neutral as an anchor. The second option needs a separate, weak white source for the face.',
    'Lighting: wash the scene with gels or RGB LEDs, or keep the lamps white and let the design carry the color. With no color contrast left, separate planes with backlight, rim light, haze and differences in brightness between layers.',
    'Shoot log or RAW and expose carefully: strong monochromatic light easily clips one color channel (usually red or blue) before the overall waveform shows clipping. Watch the RGB parade while shooting.',
    'In the grading suite: balance first, then use Hue vs Hue to pull neighboring hues onto the main color, Hue vs Sat to reduce stray colors, then push the offset slightly toward the overall tone. On the vectorscope, the signal should gather into a single streak in one direction.',
    'Check readability: switch temporarily to black and white. If the frame still has clear layers, the monochrome will hold up; if it becomes one gray mass, fix the lighting.',
  ],
  pitfalls: [
    'Laying a color wash over normal footage in post: the result is muddy and dirty, and skin is ruined. Beautiful monochrome starts with design and lighting.',
    'Lack of tonal contrast: losing color contrast without compensating with brightness makes the character stick to the background.',
    "Clipped color channels: saturated red or blue light destroys detail in skin and fabric, and it cannot be saved in post. Lower the light's intensity or mix in a little white.",
    'Assigning color by stereotype: washing every scene set in Mexico or South Asia in yellow is a formula that has been heavily criticized for turning an entire region into one dusty tone.',
  ],
  specs: [
    { label: 'Number of hues', value: '1, with a tolerance of about ±15° on the color wheel' },
    { label: 'Variation', value: 'Brightness and saturation; black, white and gray allowed' },
    { label: 'Minimum value scale', value: '3 steps: light, mid, dark' },
    { label: 'Color sources', value: 'Production design and costume, gels or RGB LEDs, grading' },
    { label: 'Grading tools', value: 'Hue vs Hue, Hue vs Sat, offset; check with the vectorscope' },
  ],
  variants: [
    {
      name: 'Monochrome through design',
      text: 'White light, with walls, furniture and costumes all in one color family. Cries and Whispers is the model: red rooms, red carpets, red curtains.',
    },
    {
      name: 'Monochrome through light',
      text: 'A single colored light source dyes every surface, including skin. Suits scenes with a plausible source such as alarm lights, neon or a sandstorm.',
    },
    {
      name: 'Monochrome through grading',
      text: 'Pulling all hues in one direction in post. The most flexible, but it easily turns muddy if the original material is full of color.',
    },
    {
      name: 'Tinting and toning',
      text: 'The monochrome form of the silent era: a whole scene carries one dye color by convention, blue for night, amber for interiors.',
    },
    {
      name: 'Sepia',
      text: 'A warm brown tone that originated in photographic toning, now a familiar signal for the past and memory.',
    },
  ],
  examples: [
    {
      film: 'Le Samouraï',
      year: 1967,
      director: 'Jean-Pierre Melville',
      craft: 'Cinematography: Henri Decaë',
      scene: 'The room of the hitman Jef Costello: gray walls, gray cigarette smoke, a blue-gray trench coat, light as cold as dawn on a bleak day. The only living thing is the bird in its cage.',
      why: "The near-monochrome blue-gray palette brings a color film close to black and white, matching the character's disciplined emptiness. Melville once said he dreamed of making a color film that looked like black and white.",
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      director: 'Ingmar Bergman',
      craft: 'Cinematography: Sven Nykvist',
      scene:
        'In the mansion where Agnes lies dying, the walls, carpets and curtains are all deep crimson; the sisters and the maid move through those rooms in white dresses. Transitions fade into a red screen instead of black.',
      why: 'The enclosing red makes the house feel like the inside of a body. Bergman explained that since childhood he had pictured the inside of the soul as red. Nykvist had to test many times to keep skin correct amid so much red.',
    },
    {
      film: 'The Matrix',
      year: 1999,
      director: 'The Wachowskis',
      craft: 'Cinematography: Bill Pope; production design: Owen Paterson',
      scene: "Every scene inside the simulated world leans green: Neo's office, the interrogation room, the building lobby. Scenes in the real world aboard the Nebuchadnezzar shift to cold blue.",
      why: 'The green recalls old monochrome computer screens, making the audience sense that something about the world is artificial before it is explained. Later, the color alone tells you whether a scene is inside or outside the Matrix.',
    },
    {
      film: 'Hero',
      year: 2002,
      director: 'Zhang Yimou',
      craft: 'Cinematography: Christopher Doyle',
      scene:
        'Each version of the story of the plot to assassinate the King of Qin has its own color: the calligraphy school and the forest in the red version, the duel over the lake in the blue version, then white, green for flashbacks, and black for the Qin court.',
      why: 'Within each chapter, costumes, curtains, scenery and lighting share one hue, so the audience can follow the multilayered narration without captions. Color here does the work of punctuation.',
    },
    {
      film: 'Blade Runner 2049',
      year: 2017,
      director: 'Denis Villeneuve',
      craft: 'Cinematography: Roger Deakins',
      scene: 'K walks into an abandoned Las Vegas. Dust dyes the whole city one orange-red: sky, ground, the giant statues and the character himself differ only in depth of tone.',
      why: 'The dense orange erases the horizon and every landmark, turning the city into a floating zone of memory. The layering in the frame relies only on silhouettes and dusty haze.',
    },
  ],
  history:
    'Monochrome film predates color film. In the silent era, most release prints were tinted or toned: each scene took one dye color by convention, blue for night, amber for interiors, red for fire. Audiences in the 1910s and 1920s were used to watching a film as a chain of monochrome sequences. The practice faded away in the late 1920s.\n\nWhen color film became standard, monochrome returned as a design choice. Antonioni had vegetation and streets repainted to control the color in Red Desert (1964). [[ingmar-bergman|Ingmar Bergman]] and [[sven-nykvist|Sven Nykvist]] enclosed Cries and Whispers (1972) in red rooms. Cinematographers of the 1970s such as [[gordon-willis|Gordon Willis]] laid an amber tone over an entire era in The Godfather.\n\nDigital grading made monochrome easier than ever. The Matrix (1999) tied green to the virtual world, Traffic (2000) split its storylines into separate tones, and Hero (2002) gave each chapter its own color. Since then, laying one tone over a location or a timeline has become a mainstream device, and also a target of criticism when it is used as a label.',
  milestones: [
    { year: '1910s', text: 'Tinting and toning become standard practice: each silent scene carries a color by convention, signaling time and emotion.' },
    { year: '1964', text: "Red Desert: Antonioni has real locations repainted to narrow and control the film's palette." },
    { year: '1972', text: 'Cries and Whispers sets almost the entire story in red rooms; Sven Nykvist wins the Oscar for cinematography.' },
    { year: '1999', text: 'The Matrix uses green for the simulated world and blue for the real one, turning tone into a navigation system.' },
    { year: '2002', text: 'Hero tells each version of its story in a single color covering costume, set and lighting.' },
    { year: '2017', text: 'Blade Runner 2049 builds its Las Vegas sequence from a single orange hue.' },
  ],
  artistry:
    "Monochrome is an extreme choice and therefore full of personality: it declares that the world of the film is not neutral. When the hue grows out of the theme, like Bergman's inner red or the computer green of The Matrix, it becomes what audiences remember about a film longer than the plot. Those who do it well understand that giving up color contrast means paying it back with something else: Nykvist with white dresses against red, [[roger-deakins|Roger Deakins]] with silhouettes and haze.\n\nThe downside is laziness. Since a LUT can dye a whole scene in seconds, monochrome is often used in place of design: muddy images, sickly skin, everything under the same layer of colored mud. Critics are especially harsh about the habit of washing developing countries in yellow in American films, seeing it as prejudice encoded in color. A simple test: if the frame still has good composition, layering and light when the color wash is turned off, the monochrome is being used properly.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 3, cost: 3 },
  moods: ['dreamlike', 'unease', 'isolation', 'melancholy', 'elegance'],
  related: [
    { id: 'analogous-color', note: 'Extends from one color to two or three neighbors: richer in nuance, less suffocating.' },
    { id: 'complementary-color', note: 'The opposite pole of monochrome: two opposing colors create conflict instead of unity.' },
    { id: 'black-and-white', note: 'Has no hue at all; monochrome keeps one color. Both have to separate planes through brightness.' },
    { id: 'color-grading', note: 'The tool that pulls every hue in one direction, best used to finish a design that was already monochrome on set.' },
    { id: 'colored-lighting', note: 'A way to create monochrome at the time of shooting, with gels or colored lamps dyeing the whole scene.' },
    { id: 'color-symbolism', note: 'When one color covers a whole sequence, it almost always carries meaning and needs to be built like a motif.' },
    { id: 'selective-color', note: 'The reverse device: remove all color and keep just one hue on one object.' },
  ],
  references: [
    { title: "If It's Purple, Someone's Gonna Die: The Power of Color in Visual Storytelling", author: 'Patti Bellantoni', year: 2005, kind: 'book' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: "The chapter on color: hue, brightness, saturation and how to control the palette according to the film's structure." },
    { title: 'Monochrome', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Monochrome' },
    { title: 'Film tinting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Film_tinting' },
  ],
} satisfies Technique;
