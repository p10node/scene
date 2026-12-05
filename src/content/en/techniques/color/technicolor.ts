import type { Technique } from '../../../types';

export default {
  id: 'technicolor',
  category: 'color',
  name: 'Technicolor',
  nameVi: 'Technicolor (phim màu ba dải)',
  aliases: ['Three-strip Technicolor', 'Process 4', 'Dye transfer', 'Glorious Technicolor'],
  tagline: 'Three black-and-white negatives behind a prism, pressed back together with dye: the candy-rich reds, greens and blues of classical Hollywood.',
  definition:
    'Technicolor is the name of a company and a series of color film processes, the most famous being the three-strip process (Process 4) that dominated Hollywood color filmmaking from the mid-1930s to the mid-1950s. The Technicolor camera used a prism to split light into three records, red, green and blue, on three separate black-and-white negatives. At the lab, each record was made into a printing matrix that absorbed cyan, magenta or yellow dye and was then pressed in turn onto the release print, a method called dye transfer.\n\nThe result was saturated, dense color that held up over time, unlike the softer and more fade-prone color of later single-strip stocks such as Eastmancolor. Today, the “Technicolor look” refers to a style: vivid primary colors, warm pink skin, deep reds, dense shadows, usually recreated with [[color-grading]] rather than the original process.',
  purpose: [
    'Turning color into spectacle: in the early years, color was a reason to buy a ticket, so musicals, adventure films and costume dramas used Technicolor to make the world look more beautiful than real life.',
    'Separating a dream world from the real one: saturated color has a fairy-tale, idealized quality that suits dreams, myths and musicals.',
    'Steering emotion with large areas of color: a red dress or an orange sky is designed as a dramatic accent, not as incidental color.',
    'Evoking classic cinema: today, emulating Technicolor is the fastest way to take the audience back to the Hollywood of the 1940s and 1950s.',
  ],
  whenToUse: [
    'Musicals, fairy tales and fantasy films that need a vivid, unreal world.',
    'Films set in Hollywood or in the 1930s–1950s that want images made of the very texture of that era.',
    'A transition from a black-and-white or washed-out world into a dream world.',
    'Melodramas that want emotion magnified through costume, set and lighting.',
    'Not suited to films that need a documentary feel or raw realism: Technicolor-style saturation makes a scene look staged.',
  ],
  howTo: [
    'Study the right reference: choose restorations made from dye-transfer prints or original negatives, not old faded TV or DVD versions. Note the characteristics: dense reds and greens, warm pink skin, dense shadows that still hold color.',
    "Design color in preproduction the way Technicolor crews did: choose a few dominant areas of color for each scene, do not let the backdrop compete with the lead's costume, and build a shared palette for sets, costumes and makeup.",
    'Light in the spirit of the era: a clearly directional key light, enough fill that the shadows do not go dead, and a high overall light level. The three-strip process needed a lot of light, so classic Technicolor films were rarely as dark as black-and-white films of the same period.',
    'Grade on the principle of three records: split the image into R, G and B channels, treat them like three color separations and recombine them with a matrix, instead of just raising saturation. An emulation plugin can be a starting point, but build your own nodes to control each channel.',
    'For the two-strip look of the 1920s: keep only an orange-red band and a cyan-green band, and push pure blues toward turquoise, because the two-color process could not reproduce true blue.',
    'Protect skin tones first: high saturation easily makes skin harshly red or orange. Isolate skin with a qualifier, and only then push the color of sets and costumes.',
    'Check on the right display, a DCI-P3 projector or a calibrated monitor, because saturated colors easily exceed the gamut and get clipped on delivery.',
  ],
  pitfalls: [
    'Just maxing out saturation: garish color, orange skin, and none of the rich tonal layering of a dye-transfer print. Work channel by channel and color range by color range.',
    'Using the wrong reference: many older releases of Technicolor films have been regraded or have faded. Use restorations with a clear provenance.',
    'Costumes and sets not designed for dense color: grading cannot turn a messy palette into a deliberate Technicolor composition.',
    'Using it for stories that need realism: fairy-tale color makes violent or social scenes look fake and lose their weight.',
  ],
  specs: [
    { label: 'Three-strip camera', value: 'Beam-splitting prism, three black-and-white negatives running simultaneously' },
    { label: 'Release printing', value: 'Dye transfer: three cyan, magenta and yellow matrices pressed in turn onto the film' },
    { label: 'Three-strip shooting period', value: 'From 1932 to the mid-1950s' },
    { label: 'Modern emulation', value: 'RGB channel-split grading, emulation LUTs, skin tone protection' },
  ],
  variants: [
    {
      name: 'Process 1 (1917)',
      text: 'Two-color additive, requiring a special projector with two filtered lenses. Used only for The Gulf Between (1917) and then abandoned as too complex.',
    },
    {
      name: 'Process 2 (1922)',
      text: 'Two-color subtractive: two layers of film dyed orange-red and blue-green cemented together. The Toll of the Sea (1922) is the representative feature.',
    },
    {
      name: 'Process 3 (1928)',
      text: 'Still two colors, but printed by dye transfer on a single film base, more durable and cheaper. Used for many musicals in the early sound era.',
    },
    {
      name: 'Process 4, three-strip (1932)',
      text: "Three records, red, green and blue, for a full color range. It debuted with Disney's animated Flowers and Trees, followed by the feature Becky Sharp (1935).",
    },
    {
      name: 'Dye transfer from color negative',
      text: 'From the mid-1950s, films were shot on single-strip color negative but release prints were still made with Technicolor dye transfer, keeping the density and durability of the color.',
    },
    {
      name: 'Digital emulation',
      text: 'Grading recreates the characteristics of the two-strip or three-strip process, as in the earlier and later sections of The Aviator (2004).',
    },
  ],
  examples: [
    {
      film: 'Flowers and Trees',
      year: 1932,
      director: 'Burt Gillett',
      scene: 'A Disney Silly Symphonies animated short: the trees and flowers of the forest come alive as characters, shifting from fresh greens to the red glow of fire when a blaze breaks out.',
      why: 'The first film to use three-strip Technicolor and the first to win the Oscar for animated short. Disney halted the black-and-white version already in progress to switch to color, and proved that color itself could be the main attraction.',
    },
    {
      film: 'The Wizard of Oz',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Cinematography: Harold Rosson',
      scene:
        'Dorothy opens the door of the house that has just landed in Oz. The Kansas section before it is printed in sepia brown; through the doorway, Munchkinland appears in three-strip Technicolor with flowers, water and a dazzling yellow brick road.',
      why: "Color becomes the story itself: the dream world is defined by having color. The slippers, silver in the novel, were changed to ruby red to take advantage of Technicolor's power.",
    },
    {
      film: 'Gone with the Wind',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Cinematography: Ernest Haller, Ray Rennahan',
      scene: 'At the end of part one, Scarlett stands in the fields at Tara, silhouetted against a red-orange sunset sky as she vows she will never go hungry again.',
      why: "The sky is painted as densely as an oil painting, turning the character's moment into an icon. The film won Haller and Rennahan the Oscar for color cinematography.",
    },
    {
      film: 'The Red Shoes',
      year: 1948,
      director: 'Michael Powell, Emeric Pressburger',
      craft: 'Cinematography: Jack Cardiff',
      scene:
        'The nearly 17-minute ballet in the middle of the film: Vicky dances in the red shoes through constantly changing painted backdrops, from a fairground to a night street to a surreal void.',
      why: 'Cardiff uses color like painting to take the audience inside the mind of a character being devoured by art. This British film showed that Technicolor was not just beautiful color but an expressive tool.',
    },
    {
      film: 'The Aviator',
      year: 2004,
      director: 'Martin Scorsese',
      craft: 'Cinematography: Robert Richardson',
      scene:
        "The first part of the film, covering Howard Hughes's filmmaking years in the late 1920s, is graded to emulate two-strip Technicolor: color is reduced to orange-red and cyan-green, with almost no true blue. When the story moves into the mid-1930s, the image shifts to a three-strip look.",
      why: 'Scorsese uses the history of color technology as a clock: the audience feels the years passing through the very texture of the films Hughes watched and made.',
    },
  ],
  history:
    "The Technicolor company was founded in 1915 by Herbert Kalmus, Daniel Comstock and W. Burton Wescott; the “Tech” refers to the Massachusetts Institute of Technology (MIT), where Kalmus and Comstock had studied. The two-color processes of the 1920s rendered orange-red and green quite well but could not reproduce blue, so Hollywood used them mainly for some musicals, costume pictures or a few color sequences inserted into black-and-white films.\n\nThe turning point was the three-strip camera in 1932. Walt Disney held exclusive rights for animation for a time, and Flowers and Trees (1932) became the first three-strip film; the live-action short La Cucaracha (1934) and the feature Becky Sharp (1935) followed. The cameras were large and heavy, needed enormous amounts of light and had to be rented along with the company's technicians. Each film also had a “color consultant”, most famously Natalie Kalmus, who supervised the palette of sets and costumes. In 1939, The Wizard of Oz and Gone with the Wind opened the golden age.\n\nIn 1950, Kodak introduced Eastmancolor, a single-strip color stock that could be used in ordinary cameras. The three-strip camera was gradually abandoned by the mid-1950s, but Technicolor kept making release prints by dye transfer for about two more decades; archivists prize these prints for their color stability, while many films printed on single-strip color stock of the same period have faded to pink. Today “Technicolor” is mostly an aesthetic standard recreated with digital grading, as in [[martin-scorsese|Martin Scorsese]]'s The Aviator (2004).",
  milestones: [
    { year: '1915', text: 'Herbert Kalmus, Daniel Comstock and W. Burton Wescott found the Technicolor company.' },
    { year: '1922', text: "The Toll of the Sea uses the two-color subtractive process, one of Hollywood's first color features." },
    { year: '1932', text: "Disney's Flowers and Trees is the first film to use three-strip Technicolor." },
    { year: '1935', text: 'Becky Sharp becomes the first feature shot entirely in three-strip Technicolor.' },
    { year: '1939', text: 'The Wizard of Oz and Gone with the Wind take Technicolor to its peak.' },
    { year: '1950', text: 'Kodak introduces single-strip Eastmancolor, which begins pushing the three-strip camera off the set.' },
    { year: '2004', text: 'The Aviator uses digital grading to emulate both two-strip and three-strip Technicolor.' },
  ],
  artistry:
    "Three-strip Technicolor is one of the technical peaks of classical cinema, and its control was both its strength and its limitation. The company's color advisory department usually demanded harmonious palettes and avoided competing areas of color, so many Hollywood Technicolor films have a correct, safe kind of beauty. The artists who used it most boldly often worked outside that framework: Powell, Pressburger and Jack Cardiff in Britain turned color into inner expression in Black Narcissus and The Red Shoes.\n\nTechnicolor color is now a symbol of glamour and nostalgia, so when emulated it easily becomes visual costume. Its value lies not in saturation but in the design discipline that came with it: every area of color in the frame was chosen. Directors like Scorsese use it most effectively when color carries information about time and the characters' world, not just a classic coat of paint.",
  ratings: { difficulty: 4, impact: 4, ubiquity: 2, cost: 4 },
  moods: ['dreamlike', 'nostalgia', 'elegance', 'romance'],
  related: [
    { id: 'black-and-white', note: 'The norm Technicolor challenged; The Wizard of Oz places the two worlds side by side.' },
    { id: 'color-grading', note: 'The modern tool for recreating the Technicolor look now that the original process has ceased.' },
    { id: 'color-symbolism', note: "Technicolor's tightly controlled palette laid the groundwork for deliberate color codes." },
    { id: 'complementary-color', note: 'Red and green, orange and blue pairs were often combined so saturated colors set each other off.' },
    { id: 'high-key-lighting', note: 'The bright, even lighting style the three-strip process demanded.' },
    { id: 'bleach-bypass', note: 'The opposite direction: retaining silver to drain color, instead of pushing color denser.' },
  ],
  references: [
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'A technical history, with a section on color processes.' },
    { title: "Glorious Technicolor: The Movies' Magic Rainbow", author: 'Fred E. Basten', year: 1980, kind: 'book' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'A documentary on the history of cinematography, with a section on the Technicolor era.' },
    { title: 'Technicolor', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Technicolor' },
  ],
} satisfies Technique;
