import type { Technique } from '../../../types';

export default {
  id: 'analogous-color',
  category: 'color',
  name: 'Analogous Colors',
  nameVi: 'Phối màu tương đồng',
  aliases: ['Analogous color scheme'],
  tagline: 'Red, orange and yellow sliding into one another like a flame: neighboring hues on the color wheel weave a single atmosphere.',
  definition:
    'An analogous scheme uses two to four colors that sit next to each other on the color wheel, such as yellow–orange–red or blue–cyan–green. Usually one color dominates, the neighbors serve as transitional hues, and everything is further separated by brightness and saturation. The result is a harmonious frame with little conflict, where the viewer feels an atmosphere before registering individual objects.\n\nAn analogous scheme differs from a [[monochromatic-color|monochromatic scheme]], which uses a single hue at many levels of light and dark, and it is the opposite of a [[complementary-color|complementary scheme]], where colors from opposite sides of the wheel collide. Because it lacks color contrast, an analogous palette has to rely on contrast of brightness, texture and composition to lead the eye.',
  purpose: [
    'A unified atmosphere: the whole frame sinks into one color family, so the audience feels the emotional temperature of the scene immediately.',
    'Evoking a world or an era: an amber and brown range suggests memory and the past, a blue-green range suggests the sea, coldness or the future.',
    'Calm and stillness: with little color conflict the eye can rest, which suits contemplative, intimate or melancholy scenes.',
    'Suffocation: when the color family is saturated and fills the frame, like dense orange or toxic green, the space turns thick and offers no way out.',
    'A ground for an accent: a small detail in a color outside the family becomes extremely prominent against an analogous background.',
  ],
  whenToUse: [
    'When a whole scene or section of the film needs a clear emotional temperature: warm, nostalgic, cold, suffocating.',
    'Period pieces, flashbacks and memories that call for amber, brown and faded yellow.',
    'Natural settings that are already analogous: autumn forests, deserts, the sea, firelight, sunset.',
    'When you want to divide the film into chapters, each with its own color family.',
    'Avoid it when the subject needs to be separated from the background by color and the lighting cannot provide enough contrast: the character will blend into the background.',
  ],
  howTo: [
    'Choose the dominant color family in the color script: define the main color and one or two neighbors, plus the limits of the range. Do not go beyond a quarter of the color wheel.',
    'Keep production design and costume within the family: walls, furniture, fabrics and props are all chosen to the palette, and opposing colors are removed from the frame.',
    'Let the lighting reinforce the family: tungsten and CTO gel for a warm range, daylight and CTB or cyan gel for a cool range. A little haze helps the colors blend.',
    'Build contrast with brightness and saturation instead of hue: keep faces at least one stop brighter than the background, with the background darker and less saturated.',
    'In the grading suite, use hue vs hue to pull stray hues back into the main family, for example pulling grass green toward yellow, and desaturate colors that fall outside the range.',
    'Check on the vectorscope: the color points should cluster within a narrow wedge on one side, while skin tones still sit near the skin tone line.',
    'Low-budget option: shoot in natural locations that already have the palette, such as an autumn forest or golden hour, pick costumes in the same family and do a light grade in post.',
  ],
  pitfalls: [
    'The character melts into the background because costume, skin and walls share the same color and brightness: separate them with rim light, brightness or saturation.',
    'A monotonous film when the entire running time stays in one unchanging color family: let the palette evolve, or save room for a few rare accents.',
    'Pushing too hard in the grade stains skin with the color family, sickly yellow or corpse green: isolate skin with a qualifier.',
    'Sliding unintentionally from analogous into monochromatic: the image loses color depth. Keep at least two distinguishable hues.',
  ],
  specs: [
    { label: 'Position on the color wheel', value: '2–4 adjacent colors within about 90°' },
    { label: 'Typical warm range', value: 'Yellow, orange, red, amber, brown' },
    { label: 'Typical cool range', value: 'Green, cyan, blue' },
    { label: 'Grading tools', value: 'Hue vs hue, hue vs sat, vectorscope' },
  ],
  variants: [
    {
      name: 'Warm analogous',
      text: 'Yellow, orange, red and shades of brown and amber. Suggests fire, sunlight, memory, nostalgia or oppressive heat.',
    },
    {
      name: 'Cool analogous',
      text: 'Green, cyan, blue. Suggests the sea, forests, night, distance, coldness or a technological world.',
    },
    {
      name: 'Analogous with an accent',
      text: 'One color family covers almost the entire frame, with a single small detail in an opposing color to catch the eye. It combines the harmony of an analogous scheme with the pull of a complementary one.',
    },
  ],
  examples: [
    {
      film: 'Gone with the Wind',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Cinematography: Ernest Haller, Ray Rennahan',
      scene:
        'Rhett Butler drives a wagon carrying Scarlett, Melanie and a newborn baby through a burning Atlanta. The whole frame blazes with the red, orange and yellow of the fire, and the characters are reduced to silhouettes.',
      why: 'The warm analogous range of the fire fills the Technicolor screen, turning the collapse of the South into a spectacle that is both magnificent and terrifying. The film earned Haller and Rennahan the Oscar for color cinematography.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Gordon Willis',
      scene: 'The Corleone family interiors: dark wood offices, yellow lamps, skin tinged amber, brown and black clothing. Even the light outside the windows leans yellow like an old photograph.',
      why: 'The yellow, amber and brown range evokes a bygone time and the warmth of family, but it is also as thick as a room with no exit. This look has been imitated in countless films about the past.',
    },
    {
      film: 'Hero',
      year: 2002,
      director: 'Zhang Yimou',
      craft: 'Cinematography: Christopher Doyle',
      scene: 'Flying Snow and Moon, both dressed in red, fight in a forest of blazing yellow leaves. As the duel ends, the entire forest turns a deep blood red.',
      why: 'Red, orange and yellow sit side by side on the color wheel and create a fused spectacle in which the characters and nature seem made of the same material. The shift from yellow to red shows a death without a drop of blood.',
    },
    {
      film: 'Her',
      year: 2013,
      director: 'Spike Jonze',
      craft: 'Cinematography: Hoyte van Hoytema',
      scene: 'Theodore in his coral-red shirts walks through a near-future Los Angeles full of peach, pale orange and warm red, with blue almost entirely absent.',
      why: 'The soft, warm palette creates a future that is gentle rather than cold, fitting a story about loneliness and the longing for connection. The absence of cool colors makes the world look pleasant but slightly closed in.',
    },
    {
      film: 'Blade Runner 2049',
      year: 2017,
      director: 'Denis Villeneuve',
      craft: 'Cinematography: Roger Deakins',
      scene: 'K walks into an abandoned Las Vegas. The entire space is drowned in dense orange haze, from saffron yellow to reddish brown, with giant statues looming dimly through the dust.',
      why: 'A single color family covering the frame creates the feeling of a dead, poisoned, unbreathable world. The contrast with the cold gray Los Angeles of the earlier sections makes the trip feel like stepping onto another planet.',
    },
  ],
  history:
    "Analogous color has deep roots in painting, from the brown and gold landscapes of classical painting to Whistler's blue-green Nocturnes in the 19th century. It is the most natural way to create atmosphere: firelight, sunsets, the sea and forests are already analogous ranges.\n\nIn Technicolor cinema, analogous schemes came mostly from production design and spectacles such as fire and sunsets, like the burning of Atlanta in Gone with the Wind (1939). By the 1970s, [[gordon-willis|Gordon Willis]] and other [[new-hollywood]] cinematographers were using lab techniques to pull an entire film toward a warm range, like the amber of The Godfather, starting a tradition of using analogous tones to evoke the past.\n\nThe digital intermediate turned the analogous scheme into a choice that could be applied scene by scene. O Brother, Where Art Thou? (2000) pulled all the green of the vegetation toward faded yellow. Asian cinema in the early 2000s also exploited it heavily: Zhang Yimou's Hero (2002) divides the film into chapters, each with its own color family. Today analogous schemes underpin most looks in film and advertising, especially when filmmakers want the audience to “feel” a scene before they “see” it.",
  milestones: [
    { year: '1939', text: 'Gone with the Wind uses the red, orange and yellow of firelight in the burning of Atlanta, one of the most famous color spectacles of the Technicolor era.' },
    { year: '1972', text: 'The Godfather pulls the whole film toward yellow, amber and brown, setting the standard for the nostalgic look.' },
    { year: '2000', text: 'O Brother, Where Art Thou? uses a digital intermediate to pull green toward faded yellow across the entire film.' },
    { year: '2002', text: 'Hero divides the film into chapters by color family, including a duel in a forest of yellow leaves that turns red.' },
    { year: '2013', text: 'Her builds a future from a warm palette with blue almost entirely absent.' },
  ],
  artistry:
    "Analogous color is the art of atmosphere. It does not grab the eye the way a complementary scheme does, but it seeps quietly into the viewer's emotions and gives the whole scene a temperature. The works that use it best often treat harmony as a layer of meaning: the warmth of the Corleone family is at the same time its suffocation, and the gentleness of the future in Her is at the same time its insularity.\n\nThe weakness of an analogous scheme is that it easily becomes monotonous and lets characters sink into the background. It also hardens into formula: faded yellow for every film about the past, teal for every film about the future. Skilled filmmakers let the palette evolve with the story, or hold back one detail outside the family for an important moment, so that the harmony is broken at the right time.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 2 },
  moods: ['calm', 'nostalgia', 'melancholy', 'intimacy', 'dreamlike'],
  related: [
    { id: 'complementary-color', note: 'The opposite: colors from opposite ends of the wheel that collide, instead of neighboring colors that blend.' },
    { id: 'monochromatic-color', note: 'The closest relative: a single hue at many levels of light and dark, narrower than an analogous scheme.' },
    { id: 'triadic-color', note: 'Three colors evenly spaced on the wheel, far more vivid and varied.' },
    { id: 'color-temperature', note: 'The warm or cool range of an analogous scheme often originates in the color temperature of the light.' },
    { id: 'color-grading', note: 'The grading suite is where stray hues are pulled back into the main family.' },
    { id: 'magic-hour', note: 'Natural golden hour creates a warm analogous range across the whole frame.' },
  ],
  references: [
    { title: "If It's Purple, Someone's Gonna Die", author: 'Patti Bellantoni', year: 2005, kind: 'book' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: "The concepts of color affinity and contrast within a film's visual structure." },
    { title: 'Analogous colors', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Analogous_colors' },
  ],
} satisfies Technique;
