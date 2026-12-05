import type { Technique } from '../../../types';

export default {
  id: 'day-for-night',
  category: 'lighting',
  name: 'Day for Night',
  nameVi: 'Quay ngày giả đêm',
  abbr: 'DFN',
  aliases: ['Nuit américaine', 'American night'],
  tagline: 'Shoot in daylight, underexpose and push toward blue: a field at noon becomes a moonlit night.',
  definition:
    'Day for night is the technique of shooting night scenes in broad daylight and turning them into night through underexposure, filters and, these days, mostly color grading. Cinematographers usually pick a time when the sun is low, put it behind or three-quarter behind the subject for a moonlight-like rim, hide or darken the sky, underexpose by about 1.5–2.5 stops and balance the color toward blue. The result is a kind of night in which you can still see the hills all the way to the horizon.\n\nIt differs from true night shooting (night for night), where only the areas reached by lights show up, and from dusk for night, shot in the dozen or so minutes of twilight when the sky still holds some blue light. The French name “nuit américaine”, American night, shows how widespread it once was in Hollywood.',
  purpose: [
    'Showing wide spaces at night: real night reveals only what the lights reach, whereas day for night keeps the whole desert, the coastline, the distant mountains.',
    'Economy and safety: no need for big generators, enormous lamps or night shifts, especially for scenes with vehicles, horses, explosions or water.',
    'Creating a “cinematic” night the audience accepts: a clear, blue night with shadows, more beautiful and easier to read than real night.',
    'Evoking a legendary, slightly unreal quality: a night in which everything remains clear has the feel of a dream or a myth.',
  ],
  whenToUse: [
    'Wide exteriors in places with no power or that cannot be lit: deserts, the sea, grasslands, mountain forests.',
    'Outdoor action scenes with vehicles, horses or explosions, which are difficult and dangerous to shoot at real night.',
    'When the schedule, the budget or labor rules do not allow night shooting.',
    'When you want a night with a legendary quality, where the audience sees more than the human eye actually could.',
    "Avoid it for urban scenes with streetlights and lit windows, or for close shots that need light from lamps: today's digital cameras are sensitive enough to shoot real night.",
  ],
  howTo: [
    'Choose the time and direction: shoot in early morning or late afternoon when the sun is low, behind or three-quarter behind the subject. Backlight gives a moonlight-like rim and hides the front of the actors in shadow; avoid direct midday sun.',
    'Eliminate or darken the sky: compose downward, using hills, trees or cliffs as the background; use polarizers and 0.9–1.2 graduated ND filters. In black and white, a red filter turns a blue sky almost black.',
    'Exposure: on traditional film, underexpose by about 1.5–2.5 stops in camera. On digital, many cinematographers expose normally or even over to keep shadow data, then bring it down in post.',
    'Balance cool: on tungsten film, remove the 85 filter so the image goes blue; on digital, set the white balance to about 3,200K in sunlight or leave it to the color suite.',
    'Kill the signs of daytime: avoid short midday shadows, sunlit dust, birds, kitchen smoke. Car headlights, torches and windows in frame must be switched on and strong enough to still read once the whole image is brought down.',
    'Post: lower the gamma and reduce saturation, since the human eye sees almost no color at night, pull the sky to deep blue with a power window, darken the edges of the frame, and keep a few highlights such as moonlight on water or on a shoulder.',
    'On a budget: shoot backlit in late afternoon, set a tungsten white balance, underexpose by about 2 stops, then finish in DaVinci Resolve; or grab the shot at dusk.',
  ],
  pitfalls: [
    'A bright sky in a “night” scene: the most obvious giveaway. Compose to avoid the sky, use a graduated ND or replace the sky in post.',
    'Crisp, short shadows like those at midday: real moonlight casts shadows too, but short hard shadows at the feet are a sign of daytime. Shoot when the sun is low and backlit.',
    'Pulling down too hard on weak material: the shadows fill with noise and lose detail. Record log or RAW, expose properly and bring it down in the color suite.',
    'Oversaturated blue like stage lighting: the night looks like a swimming pool. Reduce saturation and keep skin tones slightly cool but still alive.',
    'Weak sources in frame: headlights and lanterns look dead after the image is darkened. Boost their intensity on set.',
  ],
  specs: [
    { label: 'Exposure', value: '1.5–2.5 stops under in camera, or brought down in post' },
    { label: 'White balance', value: 'About 3,200K in daylight to push the image blue' },
    { label: 'Filters', value: 'Polarizer, graduated ND; red filter for black and white' },
    { label: 'Sun direction', value: 'Low sun, backlit or three-quarter behind the subject' },
  ],
  variants: [
    {
      name: 'Black-and-white film',
      text: 'Uses a red filter or infrared film to turn a blue sky almost black, combined with underexposure. The common Hollywood approach of the 1930s–1950s.',
    },
    {
      name: 'Photochemical color film',
      text: 'Underexposure and removing the conversion filter to push the image blue, then further color timing at the lab. Harder to make convincing because the sky and skin tones are difficult to control.',
    },
    {
      name: 'Digital and DI',
      text: 'Shoot with full exposure to keep as much data as possible, then create the night entirely in the color suite with power windows, sky keys and selective desaturation. This is the approach of Mad Max: Fury Road.',
    },
    {
      name: 'Infrared hybrid',
      text: 'An infrared camera paired with a color camera on the same rig. The infrared image darkens the sky and keeps the landscape bright and clear, while the color image adds tonal information in post, as in Nope.',
    },
  ],
  examples: [
    {
      film: 'Nosferatu',
      year: 1922,
      director: 'F. W. Murnau',
      craft: 'Cinematography: Fritz Arno Wagner',
      scene:
        "Hutter arrives at Count Orlok's castle as night falls, and many of the film's other night exteriors were shot outdoors in daylight. The original release prints were tinted blue to signal night.",
      why: 'Film stock in the silent era was far too slow to shoot real night, so day for night plus tinting was the only solution. Watch an untinted black-and-white print and the light-fearing vampire seems to be taking a stroll at noon.',
    },
    {
      film: 'Day for Night',
      year: 1973,
      director: 'François Truffaut',
      craft: 'Cinematography: Pierre-William Glenn',
      scene:
        'The director Ferrand, played by Truffaut himself, runs the shoot of “Je vous présente Paméla” at the Victorine studios in Nice: takes repeated over and over, a cat that will not perform, fake facades.',
      why: 'The original title, La Nuit américaine, is taken from this very technique and turns it into a metaphor for all of cinema: an artifice painstakingly crafted so the audience believes it is real.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Cinematography: John Seale; color grading: Eric Whipp',
      scene: 'The convoy drives through the night across desert and marshland. The landscape is deep blue, the sky nearly black, but the vehicles, the people and the horizon remain clearly visible.',
      why: 'The night scenes were shot in broad daylight, overexposed to keep data, then pulled into night in the color suite. Digital day for night keeps the action readable at a very fast cutting pace.',
    },
    {
      film: 'Nope',
      year: 2022,
      director: 'Jordan Peele',
      craft: 'Cinematography: Hoyte van Hoytema',
      scene: 'The night scenes at the Haywood horse ranch in a California desert valley: OJ stands in a dark pasture, yet the distant hills and sky still show clear outlines.',
      why: 'Van Hoytema paired an infrared camera with a color camera to shoot by day and then create night in post. The audience needs to see the wide sky, where the threat is hiding, which real night would not allow.',
    },
  ],
  history:
    "Day for night was born from a technical limitation. The orthochromatic film of the silent era had very low sensitivity, and electric lights powerful enough to illuminate a large exterior barely existed. Filmmakers shot by day and then tinted the release prints blue, a convention audiences immediately read as night.\n\nWhen panchromatic film became standard in the late 1920s, red filters made it possible to darken a blue sky convincingly on black-and-white film. Hollywood Westerns, war films and adventure films used the technique so heavily that the French called it “nuit américaine”. Color made everything harder: the sky could not be blackened with a red filter without ruining skin tones, so color day for night was often criticized as blue and fake.\n\nIn 1973 Truffaut, a key figure of the [[french-new-wave|French New Wave]], named his film about filmmaking after the technique. From the 1980s, faster film stocks and then digital cameras made real night shooting cheaper; Michael Mann's Collateral (2004) shot night-time Los Angeles digitally and showed a kind of night that film could not record. Yet the digital intermediate gave day for night a new life: [[color-grading|color grading]] with sky keys and power windows helped Mad Max: Fury Road (2015) create convincing desert nights, and Nope (2022) used infrared to do what no previous method could.",
  milestones: [
    { year: '1922', text: 'Nosferatu shoots night scenes in daylight and tints them blue, the common practice of the silent era.' },
    { year: '1930s–1950s', text: 'Filters on panchromatic black-and-white film let Hollywood Westerns use day for night heavily; the French call it “nuit américaine”.' },
    { year: '1973', text: 'Truffaut names his film La Nuit américaine after the technique; it wins the Oscar for Best Foreign Language Film.' },
    { year: '2004', text: 'Collateral shoots night-time Los Angeles on digital cameras, showing that real night is no longer prohibitively expensive.' },
    { year: '2015', text: 'Mad Max: Fury Road creates its desert nights entirely in the color suite from overexposed daytime footage.' },
    { year: '2022', text: 'Nope pairs an infrared camera with a color camera to create a night with a wide sky and a clearly visible landscape.' },
  ],
  artistry:
    'Day for night is one of the longest-accepted conventions in cinema. Nobody sees night like that in real life, yet generations of Western audiences believed in those crystal-clear blue moonlit nights. That convention left a lasting legacy: even when shooting real night, many cinematographers still tint moonlight blue, because that is the color of night cinema has taught audiences.\n\nAt its worst, the technique is easy to spot: the sky too bright, the shadows too short, the water as blue as a swimming pool, and B-Westerns once turned it into a joke. Truffaut made that very artifice his subject, and recent films such as Fury Road and Nope show it still has value when filmmakers want the audience to see more than the naked eye can. The question worth asking is not “is it real?” but “does this night need to be so clear?”',
  ratings: { difficulty: 4, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['mystery', 'dreamlike', 'tension', 'isolation'],
  related: [
    { id: 'color-grading', note: 'Modern day for night depends almost entirely on the color suite to bring down exposure, key the sky and push toward blue.' },
    { id: 'color-temperature', note: 'A white balance shifted toward tungsten in daylight is the classic way to push the image blue like a moonlit night.' },
    { id: 'magic-hour', note: 'Shooting at dusk (dusk for night) is a middle ground, with the real blue light of the sky.' },
    { id: 'low-key-lighting', note: 'The end goal of day for night is a low-key image, but reached by taking light away rather than adding it.' },
    { id: 'backlight', note: 'Backlit sun is the key: it creates a moonlight-like rim and hides most of the subject in shadow.' },
    { id: 'black-and-white', note: "Black-and-white film with a red filter was Hollywood's most convincing era of day for night." },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Includes a practical guide to shooting day for night.' },
    { title: 'Day for Night', author: 'François Truffaut', year: 1973, kind: 'film', note: 'A behind-the-scenes film about filmmaking, named after the technique.' },
    { title: 'Day for night', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Day_for_night' },
  ],
} satisfies Technique;
