import type { Technique } from '../../../types';

export default {
  id: 'color-temperature',
  category: 'color',
  name: 'Color Temperature',
  nameVi: 'Nhiệt độ màu',
  aliases: ['Kelvin', 'White balance', 'Correlated color temperature (CCT)'],
  tagline: 'The Kelvin scale measures whether light leans orange or blue: a candle at 1,900K glows warm, shade under a blue sky at 8,000K bites cold.',
  definition:
    'Color temperature is a number that measures the tint of a white light source, expressed in kelvins (K). The lower the number, the more orange-red the light; the higher, the bluer: a candle is about 1,900K, studio tungsten 3,200K, noon sun and HMI lamps about 5,600K, an overcast sky 6,500K and up. The paradox to remember is that what we call warm color actually has a low color temperature.\n\nThe human eye adapts on its own, so a sheet of white paper still looks white under any source. Film stock and sensors do not: you have to tell them which source counts as white, which is white balance. Any source that deviates from that point shows up as color in the image. Color temperature is therefore both a parameter that has to match and an expressive tool. The warm-cool difference between a desk lamp and moonlight through a window differs from [[colored-lighting|colored lighting]] in that the eye still accepts it as natural light.',
  purpose: [
    'Signaling time and place: low orange light means dawn, sunset, fire or oil lamps; blue light means dusk, moonlight, screens or overcast skies. The audience reads the time of day without a clock in the frame.',
    'Separating warm and cool to create depth: a warm character against a cool background stands out from the backdrop even when the two layers are almost equally bright.',
    'Setting the emotional temperature: warm suggests safety, intimacy and nostalgia; cool suggests distance, sterility and threat. Shift the same room by 2,000K and you shift its mood.',
    'Distinguishing two worlds: indoors and outdoors, past and present, two storylines can be separated by kelvins alone.',
    'Keeping skin right: wrong white balance makes skin look sickly blue or jaundiced, and the audience loses trust in the image before they know why.',
  ],
  whenToUse: [
    'Night interiors: keep desk lamps, candles and fireplaces warm and let the moonlight or streetlight outside the window be cooler, and the frame immediately has two layers of space.',
    'Scenes that move through the day: pale blue early morning, neutral noon, yellow-orange late afternoon, with no caption needed.',
    'Films with two geographic or temporal storylines that need to be recognized immediately after a cut.',
    'Realistic scenes in offices, supermarkets and hospitals: keep the pale green cast of fluorescent tubes if you want a cold, lifeless feeling.',
    'Avoid mixing sources when you need accurate, consistent skin, as in beauty commercials or interviews: bring every light to the same temperature.',
  ],
  howTo: [
    'List every light source on location and its temperature: candle 1,900K, household incandescent bulb about 2,700K, tungsten 3,200K, HMI and sunlight 5,600K, overcast sky 6,500–7,500K, shade under a blue sky 8,000K and up. Measure with a color meter if you have one; otherwise shoot a gray card to compare.',
    'Set white balance to a fixed Kelvin value, never auto, because the camera will shift between shots. Tungsten interiors at 3,200K, day exteriors at 5,600K. For an image warmer than reality, set a number higher than the source; for cooler, set it lower.',
    'Match sources with gel when you need it clean: CTO (orange) on windows or on HMIs to bring daylight down to tungsten, CTB (blue) on tungsten units to bring them up to daylight. Gels come in 1/8, 1/4, 1/2 and full; full CTB costs about 1.5 stops of light.',
    'Mix sources on purpose: use a 3,200K desk lamp as the key in the room, 5,600K light outside the window, and set the camera to about 4,300K. Both colors show, one side warm and one cool, neither too extreme.',
    'Check the green-magenta axis: fluorescent tubes and cheap LEDs often have a green cast. Use minus green gel, adjust tint in camera, or choose fixtures with a CRI/TLCI of 95 or higher.',
    "Coordinate with production design and costume: white walls and white shirts take on the full color of the source, while dark walls swallow some of it. Choose practical bulbs of the right temperature instead of leaving the homeowner's bulbs in place.",
    'Shoot log or RAW and shoot a gray card at the head of every setup. In the grading suite, first balance the gray card to neutral on the RGB parade, then push warm or cool with temperature, tint or offset.',
    'Low budget: buy tunable 2,700–6,500K LED bulbs for existing fixtures, turn off all mixed-color ceiling lights, and shoot close to dusk to get a natural blue background through the window.',
  ],
  pitfalls: [
    'Leaving white balance on auto: color drifts between shots and even within a single pan, which is very hard to match in post.',
    "Accidentally mixing sources: one forgotten overhead fluorescent puts a green cast on half the actor's face. Turn off, flag or gel every uncontrolled source.",
    'Neutralizing every scene completely: balancing candles and sunsets to neutral white erases the very atmosphere you needed to keep.',
    'Overusing the deep blue night convention: real moonlight is close to neutral and very dim. Blue pushed too far looks like stage lighting.',
    'Forgetting that gel costs light: you put full CTB on a small tungsten unit and only then discover it is not bright enough. Calculate the light loss in advance.',
  ],
  specs: [
    { label: 'Candles, oil lamps', value: 'About 1,800–2,000K' },
    { label: 'Studio tungsten', value: '3,200K' },
    { label: 'Daylight, HMI', value: 'About 5,600K' },
    { label: 'Overcast sky, shade', value: '6,500K to over 8,000K' },
    { label: 'Conversion gels', value: 'CTO (down to warm), CTB (up to cool): 1/8, 1/4, 1/2, full' },
    { label: 'Shift unit', value: 'Mired = 1,000,000 / K; 3,200K ≈ 313, 5,600K ≈ 179' },
  ],
  variants: [
    {
      name: 'Neutral balance',
      text: 'Every source is brought to the same temperature and the camera is set to that number. White reads white and skin is accurate. The starting point for commercials, interviews and films that need accurate color.',
    },
    {
      name: 'Warm and cool in the same frame',
      text: 'Two sources at different temperatures are present together, with the camera set somewhere in between. The most common way to give a night scene depth: warm interior lights, cool light outside the window.',
    },
    {
      name: 'Overall shift',
      text: 'Deliberately setting the white balance off from the source so the whole frame leans warm or cool, for example shooting tungsten-balanced film in daylight without a filter to get a blue cast.',
    },
    {
      name: 'Uncorrected mixed sources',
      text: "Keeping the real location's mix of fluorescent, sodium, neon and incandescent light as it is. Once considered a mistake, it is now the signature of many urban night films.",
    },
  ],
  examples: [
    {
      film: 'All That Heaven Allows',
      year: 1955,
      director: 'Douglas Sirk',
      craft: 'Cinematography: Russell Metty',
      scene: "In Ron's converted mill house, a large picture window opens onto a snow-covered forest gone blue at dusk, while inside the fireplace and lamps cast orange light on Cary's face.",
      why: "Sirk and Metty put warm and cool in the same frame to tell the story of the character's choice: the warmth of a new life against the coldness of small-town gossip. The color of the light does the work of dialogue.",
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott',
      scene: 'The card games and suppers at night are lit only by real candles, shot through a Zeiss 50mm f/0.7 lens. Faces, white powder and silk glow yellow-orange against a dark brown background.',
      why: 'Keeping the very low color temperature of candlelight instead of balancing it to white makes the 18th century look like its own oil paintings, and sets it completely apart from the cool, soft gray day scenes through the windows.',
    },
    {
      film: 'Chungking Express',
      year: 1994,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle, Andrew Lau',
      scene:
        'The late-night snack bar, the corridors of Chungking Mansions and the convenience store are shot with available light: green-tinged fluorescent, neon and incandescent bulbs mixed together, with no source filtered back to standard.',
      why: 'What textbooks call a color balance mistake becomes material: Hong Kong appears exactly as it feels at two in the morning, cramped, hot and lonely in the middle of a crowd.',
    },
    {
      film: 'Eyes Wide Shut',
      year: 1999,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Larry Smith',
      scene:
        "The Harfords' apartment and Ziegler's party are lit by desk lamps and warm yellow Christmas lights, with the film push-processed so the lights glow. Through many of the windows lies a deep blue.",
      why: "The extreme warm-cool contrast makes the film's New York feel more like a dream than a real city: inside is a false safe zone, outside the window is something cold and unknown.",
    },
    {
      film: 'Traffic',
      year: 2000,
      director: 'Steven Soderbergh',
      craft: 'Cinematography: Steven Soderbergh (credited as Peter Andrews)',
      scene:
        "Judge Wakefield's storyline was shot on tungsten-balanced film without a conversion filter, so every scene leans cold blue. The Mexico storyline was shot through a tobacco filter, leaning yellow-brown.",
      why: 'This is the most direct application of a white balance offset: using 3,200K stock in daylight to get blue, turning a technical mistake into a navigation system that guides the audience through three storylines.',
    },
    {
      film: 'Collateral',
      year: 2004,
      director: 'Michael Mann',
      craft: 'Cinematography: Dion Beebe, Paul Cameron',
      scene:
        'A taxi drives through the Los Angeles night. Digital cameras capture the orange-tinged sky from sodium lights reflecting off the clouds, the green fluorescent light inside the cab and the cold blue glass towers.',
      why: "Film stock of that time struggled to see the city at night the way the eye sees it. Mann kept the city's real mix of light sources, and that very impurity became the film's visual identity.",
    },
  ],
  history:
    'The scale is named after William Thomson, Lord Kelvin, who proposed the absolute temperature scale in 1848. Late 19th-century physics showed that a heated black body glows in colors that change with temperature, from red through white to blue; the color temperature of a light source is the temperature an ideal black body would have to reach to produce the same tint.\n\nIn the black-and-white era, cinematographers only needed to know which part of the spectrum their stock was sensitive to. Color film forced them to reckon with kelvins. Three-strip Technicolor cameras needed huge amounts of light from carbon arc lamps, whose tint was close to daylight. After Eastmancolor arrived in 1950, negative stocks were gradually made in two color balances, daylight and 3,200K tungsten, along with conversion filters (85 for shooting tungsten stock outdoors, 80A for the reverse) and CTO and CTB gels for lamps. In the late 1960s, Osram developed the HMI lamp at the request of German television: a 5,600K source about four times as efficient as incandescent.\n\nThroughout the studio era, mixing sources was considered a mistake. From the 1970s, cinematographers who worked a lot on real locations began keeping warm-cool differences as a choice. Digital cameras turned white balance into a number that can be adjusted after shooting when recording RAW, and bicolor and RGB LEDs made it possible to dial in kelvins on each individual fixture.',
  milestones: [
    { year: '1848', text: 'Lord Kelvin proposes the absolute temperature scale, later used to describe the color of light sources.' },
    { year: '1950', text: 'Eastman Color Negative is introduced; within a few years color negative comes in both daylight-balanced and tungsten-balanced versions.' },
    { year: 'Late 1960s', text: 'Osram develops the HMI lamp, a high-efficiency daylight-balanced source that gradually replaces the carbon arc.' },
    { year: '1975', text: "Barry Lyndon shoots its night scenes entirely by candlelight, keeping the source's orange-yellow tint." },
    { year: '2004', text: 'Collateral uses digital cameras to capture the mixed light of Los Angeles at night.' },
    { year: '2007', text: 'The RED One records RAW, turning white balance into metadata that can be changed in post.' },
    { year: '2015', text: 'ARRI SkyPanel and the generation of color-tunable LEDs allow color temperature to be adjusted from 2,800K to 10,000K on a single fixture.' },
  ],
  artistry:
    "The warm-cool axis is cinema's most basic color contrast because it already exists in everyday life: fire and darkness, sun and shade. [[vittorio-storaro|Vittorio Storaro]] built an entire philosophy around the conflict between natural and artificial light; [[stanley-kubrick|Stanley Kubrick]] showed in Barry Lyndon and Eyes Wide Shut that simply staying faithful to the real temperature of the sources in a scene is already a style. The subtlest uses are often tied to [[practical-lighting|practical lights]] and [[magic-hour|golden hour]], when Kelvin differences happen naturally and the cinematographer only has to avoid destroying them.\n\nThe limit lies in convention. Blue for night, honey gold for flashbacks and orange for deserts have become signals the audience reads too quickly to feel anything. The generation of cinematographers who embrace mixed sources, like [[christopher-doyle|Christopher Doyle]], or Michael Mann's night films, go the other way: they let the city appear with its messy tangle of light. The common lesson is that correct white balance is not necessarily good white balance.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['intimacy', 'isolation', 'nostalgia', 'realism', 'unease'],
  related: [
    { id: 'color-grading', note: 'Refines warm and cool in post; with RAW the white balance can be changed, but mixed sources in the same frame can no longer be separated.' },
    { id: 'magic-hour', note: 'The time when natural color temperature changes fastest, from orange-gold with the sun low to blue at dusk.' },
    { id: 'practical-lighting', note: 'Lights visible in the frame are usually warmer than the main source, the most natural excuse for warm-cool contrast.' },
    { id: 'colored-lighting', note: 'Goes beyond the Kelvin axis: saturated colored gels or LEDs that the eye no longer reads as white light.' },
    { id: 'day-for-night', note: 'Relies on pulling white balance toward blue and lowering exposure so day scenes read as night.' },
    { id: 'teal-and-orange', note: 'A grading look that exaggerates the warm-cool pair of color temperature.' },
    { id: 'natural-light', note: 'Shooting with natural light means accepting and exploiting color temperature as it changes throughout the day.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Chapter on color and controlling color temperature on set.' },
    { title: "Set Lighting Technician's Handbook", author: 'Harry C. Box', kind: 'book', note: 'Tables of gels, conversion filters and light source types.' },
    { title: 'Visions of Light', author: 'Arnold Glassman, Todd McCarthy, Stuart Samuels', year: 1992, kind: 'film' },
    { title: 'Color temperature', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Color_temperature' },
  ],
} satisfies Technique;
