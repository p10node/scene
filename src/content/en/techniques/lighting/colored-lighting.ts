import type { Technique } from '../../../types';

export default {
  id: 'colored-lighting',
  category: 'lighting',
  name: 'Colored Lighting',
  nameVi: 'Ánh sáng màu',
  aliases: ['Gel lighting', 'Color gels', 'RGB lighting', 'Neon lighting'],
  tagline: 'Lights tinted red, green, violet or pink: the color is not laid on afterward but falls directly on the face, with direction and shadow.',
  definition:
    "Colored lighting means using sources with a distinct hue to tint the subject and the space at the moment of shooting: color gels on lamps, RGB LEDs, neon, sodium streetlights, billboards. The color has direction and shadow: one side of the face can be red and the other blue, and the character's shadow takes on the color of the opposite source.\n\nUnlike [[color-grading]], where color is added to the whole frame after shooting, colored lighting exists in the space and interacts with smoke, water and skin. Unlike [[color-temperature]], which only ranges across the warm-to-cool whites of natural sources, colored lighting leaves the orange–blue axis behind to use hues that the sun or an ordinary bulb never produce: blood red, poison green, violet, pink.",
  purpose: [
    "Externalizing psychology: the color of the light changes with the character's state, and the audience senses obsession, desire or loss of control before anything is explained.",
    'Breaking with reality: colored light with no natural origin signals a dreamlike, supernatural or nightmarish world.',
    'Identifying the setting: neon, club lights, police lights and sodium lamps instantly tell us we are in a city at night, a bar, a crime scene.',
    'Separating planes of space: a foreground in one color and a background in another create depth, especially when the two colors sit opposite each other on the color wheel.',
    'Carrying symbolism: red for danger and desire, green for the ghostly and toxic, blue for loneliness, can be assigned and repeated throughout a film.',
  ],
  whenToUse: [
    'Settings with real colored sources: neon signs, bars, clubs, karaoke rooms, police lights, screens, sodium lamps.',
    'Horror, giallo, dream films, hallucinations or distorted memories.',
    'Moments when a character crosses a psychological threshold: an obsession becomes reality, an emotion spins out of control.',
    'Music videos, fashion commercials, highly stylized films.',
    'Avoid it when you need accurate skin and costume colors, or when color is added only because it is fashionable, with no storytelling reason.',
  ],
  howTo: [
    'Establish the color logic with the director and production designer: which color belongs to which character, space or state; whether the color is motivated (neon, signs) or entirely subjective.',
    'Choose the tools: Rosco or Lee gels on tungsten or HMI lamps; RGB or RGBWW LEDs with hue and saturation controlled via app or DMX; neon and LED tubes as practicals in frame.',
    'Decide the fate of the skin: keep the key close to white for accurate skin and push the strong colors into the background, rim and fill; or deliberately tint the whole face when you want the character swallowed by the color.',
    'Re-meter and re-expose after gelling: saturated gels can eat several stops. Watch the RGB parade so a single channel, usually red or blue, does not clip and lose detail.',
    "Lock the camera's white balance at a fixed value, for example 3,200K or 5,600K, and turn off auto so the camera does not “correct” the color you just created.",
    'Combine colors: opposing pairs such as red–green, orange–blue and magenta–cyan create conflict; related hues create a unified atmosphere. Add haze from a hazer so the colored light shows as volume in the air.',
    'On a budget: small RGB LEDs, a gel swatch book clipped to a lamp with heat-resistant wooden clothespins, adhesive LED strips on the wall, or shoot at a location with real neon signs.',
  ],
  pitfalls: [
    'Clipped color channels: saturated reds and blues easily exceed the limit of a single channel, and the image breaks into blocks with no detail. Lower the intensity, watch the parade, record log or RAW.',
    'Dead skin: covering the whole face in strong green or blue makes actors look unintentionally ill. Keep one near-white source, or isolate the skin in the grade.',
    'Color without a system: a different color in each scene just because it looks good makes the film feel like a string of music videos. Set color rules and stick to them.',
    "Overusing the fashionable pink–blue neon combination: it dates quickly and lacks identity. Find colors that grow out of the film's own story and setting.",
  ],
  specs: [
    { label: 'Equipment', value: 'Rosco and Lee gels; RGB or RGBWW LEDs; neon; LED tubes' },
    { label: 'Gel light loss', value: 'Saturated gels eat several stops; re-meter after gelling' },
    { label: 'Camera white balance', value: 'Locked at a fixed value, auto turned off' },
    { label: 'Support', value: 'Hazer so the color shows in the air' },
  ],
  variants: [
    {
      name: 'Gels on traditional lamps',
      text: 'Heat-resistant colored film placed in front of a tungsten or HMI lamp. Clean color and a huge range of choices, but it costs output and the sheet has to be swapped for every color change.',
    },
    {
      name: 'RGB LED',
      text: 'Electronic color-mixing fixtures that change hue, saturation and intensity instantly and can be programmed for effects. The main tool of colored lighting since the mid-2010s.',
    },
    {
      name: 'Colored practicals',
      text: 'Neon, signs, sodium lamps and car lights appear in the frame and justify the color. The most natural way to use colored light in a realist film.',
    },
    {
      name: 'Split color',
      text: 'Two different colored sources hitting the face from opposite sides, usually a complementary pair such as red and blue. The face is split in two, suggesting inner conflict.',
    },
  ],
  examples: [
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks',
      scene:
        'Judy, after Scottie has remade her into Madeleine, steps out of the bathroom at the Empire Hotel. She emerges in the green glow of the neon sign outside the window, like a ghost walking out of the fog.',
      why: "Green has been tied to Madeleine throughout the film, from her scarf to her car. The neon is entirely motivated, but its effect is supernatural: the dead woman seems to come back to life before Scottie's eyes.",
    },
    {
      film: 'Blood and Black Lace',
      year: 1964,
      director: 'Mario Bava',
      scene:
        'The models of a Rome fashion house are murdered one by one by a killer in a white mask. The showroom, the corridors and the fitting rooms are flooded with patches of red, green, violet and blue that have no source in the set.',
      why: 'Bava uses completely unrealistic colored light to turn the murders into vivid, cruel paintings. The film is often seen as the template for the Italian giallo.',
    },
    {
      film: 'Suspiria',
      year: 1977,
      director: 'Dario Argento',
      craft: 'Cinematography: Luciano Tovoli',
      scene:
        'The first murder, in a building with a stained-glass ceiling: the victim is attacked in saturated red, blue and green light, then falls through the glass roof into the middle of the lobby.',
      why: 'The dense gel lighting, combined with prints made by the Technicolor dye-transfer process, produces colors that barely seem real. The nightmare here is a nightmare of color, not just of images.',
    },
    {
      film: 'Moonlight',
      year: 2016,
      director: 'Barry Jenkins',
      craft: 'Cinematography: James Laxton',
      scene: 'Little Chiron stands in the hallway watching his mother shout words the audience cannot hear; the doorway behind her glows with an unnatural pink-violet light.',
      why: "The colored light turns a violent memory into a moment half real, half dreamed, the way a child remembers trauma. Color in the film is tied to Chiron's emotions more than to reality.",
    },
  ],
  history:
    "The theater used colored light long before cinema: colored glass, colored silk and then dyed gelatin sheets placed in front of lamps, hence the word “gel” that crews still use even though today's material is polyester or polycarbonate. In the silent era, color came mainly from tinting the film print. When three-strip Technicolor arrived (in cartoons from 1932, in live action from 1935), the system needed enormous amounts of light and the company's color consultants generally restrained harsh blocks of color, so strong colored light rarely appeared.\n\nThe breakthrough came in the late 1950s and early 1960s. [[alfred-hitchcock|Hitchcock]] used green neon in Vertigo (1958) as a motivated source with supernatural meaning. In Italy, Mario Bava turned unrealistic color gels into the style of gothic horror and giallo, and Dario Argento pushed it to the extreme in Suspiria (1977). In the 1980s, [[vittorio-storaro|Vittorio Storaro]] developed a theory of the meaning of each color of light, while urban neon flooded action films and music videos.\n\nIn the 1990s, [[christopher-doyle|Christopher Doyle]] and [[wong-kar-wai|Wong Kar-wai]] turned the neon of Hong Kong into a kind of urban poetry. From the mid-2010s, cheap and precise RGB LEDs let any crew create color instantly, leading to a wave of “neon noir” in independent films, television series and music videos.",
  milestones: [
    { year: '1930s', text: 'Three-strip Technicolor arrives; color consultants generally restrain strong colored light to keep the image “natural”.' },
    { year: '1958', text: "Vertigo uses green neon from a hotel sign to turn Judy into Madeleine's ghost." },
    { year: '1964', text: "Mario Bava's Blood and Black Lace establishes the unrealistic colored lighting style of giallo." },
    { year: '1977', text: 'Suspiria pushes saturated color gels to the extreme and becomes the benchmark for colored light in horror.' },
    { year: '1990s', text: "Wong Kar-wai's films shot by Christopher Doyle turn Hong Kong neon into an emotional language." },
    { year: '2010s', text: 'RGB LEDs become widespread, and colored light becomes a cheap, instant tool for every crew.' },
  ],
  artistry:
    'Colored lighting is where the cinematographer comes closest to the painter: color not only describes the world but expresses feelings about it. The most memorable uses all have a system. The green of Vertigo is not beautiful in itself; it matters because it has been planted since the start of the film and returns exactly when the dead come back to life. The reds and blues of Suspiria describe no actual room, but they create a world whose law is nightmare.\n\nBecause it is so easy to use in the LED era, colored lighting easily becomes decoration. The pink-and-blue neon combination has become the calling card of countless music videos, commercials and self-consciously “stylish” films, so much so that audiences and critics have started to tire of it. The yardstick is still the old question: if you could change the lamp to another color without the scene losing anything, that color has not yet earned its place.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 3, cost: 2 },
  moods: ['dreamlike', 'unease', 'dread', 'romance'],
  related: [
    { id: 'color-temperature', note: 'Color temperature only ranges across warm and cool whites; colored lighting goes beyond that range.' },
    { id: 'color-grading', note: 'Color added after shooting, covering the whole frame; colored lighting creates color on the spot, with direction and shadow.' },
    { id: 'practical-lighting', note: 'Neon, signs and sodium lamps in frame are the most natural way to justify colored light.' },
    { id: 'color-symbolism', note: 'Colored light is the most powerful means of assigning meaning to a color and repeating it throughout a film.' },
    { id: 'complementary-color', note: 'Two sources in opposing colors on the color wheel are the most common colored-lighting combination.' },
    { id: 'low-key-lighting', note: 'Colored light works best in dark spaces, where white light does not dilute the color.' },
  ],
  references: [
    {
      title: "If It's Purple, Someone's Gonna Die",
      author: 'Patti Bellantoni',
      year: 2005,
      kind: 'book',
      note: 'Analyzes the psychological effects of color in film, with many examples of colored lighting.',
    },
    { title: 'Writing with Light', author: 'Vittorio Storaro', kind: 'book', note: "Storaro's book series setting out his theory of the meaning of light and color." },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Color gel', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Color_gel' },
  ],
} satisfies Technique;
