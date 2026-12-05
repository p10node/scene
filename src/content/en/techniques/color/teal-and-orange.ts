import type { Technique } from '../../../types';

export default {
  id: 'teal-and-orange',
  category: 'color',
  name: 'Teal and Orange',
  nameVi: 'Xanh mòng két và cam',
  aliases: ['Orange and teal', 'Orange-teal look', 'Blockbuster look'],
  tagline: 'Skin pushed toward copper orange, skies, shadows and glass pushed toward teal: the most familiar color formula of the digital-era blockbuster.',
  definition:
    "Teal and orange is a grading look that pushes skin and highlights toward warm orange, and shadows, backgrounds, skies and water toward teal (a cyan leaning slightly green). The reason is biological: the skin of people of every ethnicity sits around the orange region of the vectorscope, and the color opposite orange on the color wheel is teal. Pushing the background toward teal is the fastest way to make an actor's face stand out in every frame.\n\nIn essence, it is a specific case of a [[complementary-color|complementary scheme]], but it differs in that the pair is determined by skin tone rather than by the story, and is applied almost automatically with the split-toning tools of digital [[color-grading|color grading]]. It also differs from the natural warm-cool contrast of [[color-temperature|color temperature]] in degree: the teal here is usually more saturated and greener than real skylight.",
  purpose: [
    'Pushing actors off the background: orange skin against a teal background is maximum color contrast, so the face is always the most prominent thing in the frame.',
    'A commercial “cinematic” feel: audiences are used to this look from trailers and blockbusters, so it immediately signals a big, spectacular product.',
    'Readability at a fast cutting pace: with only two color families and little noise, the eye catches the subject instantly in shots lasting a few frames.',
    'Exaggerating a real contrast: yellow sunlight and blue shade, tungsten indoors and dusk sky outside the window are already a warm-cool pair.',
  ],
  whenToUse: [
    'Action, adventure and science fiction films that need vivid, readable images.',
    'Settings that already have the pair: a desert under a blue sky, a beach at sunset, orange sodium lights in the city night.',
    'Fast-cut action scenes where the subject has to be recognized in an instant.',
    'Commercials, trailers and corporate videos that want the familiar look of big-screen cinema.',
    'Do not apply it by default to every film, especially subtle dramas: burnt orange skin and swimming-pool-blue water make a film date quickly.',
  ],
  howTo: [
    'Prepare on set: production design and costume keep saturated greens, purples and reds out of the frame; choose locations with cool backgrounds such as glass, sea, sky and concrete, and warm sources such as tungsten and sunset.',
    "Let the lighting build the pair: a warm key, for example a daylight unit with 1/4–1/2 CTO, on the skin; fill, background and ambient cooler with daylight or CTB gel. Set the camera's white balance between the two sources.",
    'In the grading suite, balance to neutral first with primaries: black point, white point, remove color casts. Never apply the look to unbalanced footage.',
    'Split toning: push lift or the shadows toward teal and gain or the highlights toward orange, using log wheels to limit the range of influence. Skin usually sits in the mids and highlights, so it naturally leans warm.',
    'Refine the hues: hue vs hue to pull greens and blues toward teal, hue vs saturation to reduce colors outside the pair. Check the vectorscope: the two clusters should sit on opposite sides.',
    'Protect skin: isolate it with a qualifier, keep it on the skin tone line and do not let the orange oversaturate. Skin should look warm, not artificially tanned.',
    'Adjust the strength: lower the intensity of the look node until the audience feels the warm-cool contrast without seeing the formula. Review the whole film continuously to avoid mismatches between scenes.',
  ],
  pitfalls: [
    'Burnt orange skin like a fake tan: pull down saturation in the skin range and check the vectorscope after every look adjustment.',
    'Everything that is not skin turns teal, including vegetation, clothing and objects: the world loses its color and looks artificial. Keep part of the original hues.',
    'Applying the look to every scene regardless of setting: even a cozy dinner gets cold blue shadows. Each scene needs to be judged on its own.',
    'Chasing trends: this look is tightly bound to one period of the blockbuster, and using it without reason makes a film look like a copy.',
  ],
  specs: [
    { label: 'Shadows and background', value: 'Teal, a green-leaning cyan, around 180–200° on the hue wheel, roughly opposite orange' },
    { label: 'Highlights and skin', value: 'Orange, around 30° on the hue wheel' },
    { label: 'Tools', value: 'Log/color wheels, hue vs hue, hue vs sat, qualifier' },
    { label: 'Premise', value: 'Human skin sits around the orange region of the vectorscope' },
  ],
  variants: [
    {
      name: 'Subtle version',
      text: 'Light split toning, with teal only hinted at in the shadows and orange only warming the skin. The audience feels the image has color depth without noticing the formula.',
    },
    {
      name: 'Exaggerated version',
      text: "The whole frame reduced to two saturated color families, copper-orange skin and everything else teal. Associated with Michael Bay's action films and many blockbusters of the mid-2000s.",
    },
    {
      name: 'Motivated version',
      text: 'The pair comes from real light sources in the setting: sodium streetlights and night sky, campfire and moonlight, desert sand and sky. The look is grounded in reality and only amplified in the grading suite.',
    },
  ],
  examples: [
    {
      film: 'Bad Boys II',
      year: 2003,
      director: 'Michael Bay',
      scene: "Cops Mike and Marcus tear through Miami in chases and shootouts. The actors' skin leans orange-brown, while the sky, the sea, car windows and shadows lean teal.",
      why: 'It is often cited as one of the films that defined this look in the DI era. The color pair makes the actors stand out amid chaotic action and creates a glossy, expensive feel, true to the Michael Bay style.',
    },
    {
      film: 'Transformers',
      year: 2007,
      director: 'Michael Bay',
      craft: 'Cinematography: Mitchell Amundsen',
      scene:
        'From the attack on the military base in the Qatar desert to the final battle in Mission City, the action scenes all follow the same formula: copper-orange skin in raking sunlight, with sky, smoke and metal leaning teal.',
      why: 'In frames crammed with metal robots and effects, the color pair keeps the humans prominent. The film became the emblem of the teal and orange look and also the main target of the criticism that followed.',
    },
    {
      film: 'Hugo',
      year: 2011,
      director: 'Martin Scorsese',
      craft: 'Cinematography: Robert Richardson',
      scene: 'Hugo slips through a 1930s Paris train station: inside is the warm yellow-orange light of the station concourse and its shops, outside is a snow-covered city in cold teal.',
      why: "Richardson has said that tests showed mixing warm and cool light, including tungsten units with blue gel in the ceiling, created noticeably stronger 3D depth than a single color tone. The pair therefore serves a fairy-tale palette rather than an action formula: the warmth of the station is the orphan boy's refuge, the cold outside is a world he does not yet belong to.",
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Cinematography: John Seale; colorist: Eric Whipp',
      scene: "Immortan Joe's war convoy chases Furiosa's tanker rig across the desert: blazing orange sand stretches out under a saturated teal sky, with dust rising in orange columns.",
      why: 'Miller pushes the pair to the extreme instead of hiding it, turning a formula derided as tired into a deliberate style. The desert and sky give the look a natural motivation, so it reads as nature exaggerated rather than as an overlay.',
    },
  ],
  history:
    "The contrast between warm and cool existed in nature long before cinema: direct sunlight is yellow, while shade lit by the blue sky leans blue. In the film era, cinematographers created warm-cool pairs with light: tungsten indoors and daylight outside the window, firelight and moonlight. But the lab could only push the whole frame in one direction, so skin and background could not be separated.\n\nThe digital intermediate changed that. After O Brother, Where Art Thou? (2000), the first Hollywood film graded entirely digitally, DI quickly became the default workflow. Tools such as lift, gamma, gain, qualifiers and hue curves made it possible to push the shadows one way and the highlights another in just a few moves. Action films of the mid-2000s, most notably Michael Bay's Bad Boys II (2003) and Transformers (2007), pushed the orange–teal pair to high saturation.\n\nAround 2010, the look had spread so widely that it became a subject of satire: articles and side-by-side comparisons of posters and trailers circulated online, pointing out countless blockbusters sharing the same palette. Later films responded in two ways: restraint, or, like Mad Max: Fury Road (2015), deliberately pushing the look to the extreme until it became a style. As LUT packs sold online and the free DaVinci Resolve spread, teal and orange flooded YouTube videos, weddings and advertising, becoming the default look for countless amateur filmmakers.",
  milestones: [
    { year: '2000', text: 'O Brother, Where Art Thou? opens the DI era, making it possible to split-tone highlights and shadows separately across a whole film.' },
    { year: '2003', text: 'Bad Boys II pushes the orange–teal pair to high saturation in a commercial action film.' },
    { year: '2007', text: 'Transformers becomes the emblem of the teal and orange look in blockbusters.' },
    { year: 'c. 2010', text: 'Articles and poster comparisons circulate online, criticizing the color uniformity of Hollywood films.' },
    { year: '2015', text: 'Mad Max: Fury Road pushes the pair to the extreme, turning the formula into a deliberate style.' },
    { year: '2010s', text: 'Online LUT packs and free grading software bring the look to amateur video, weddings and advertising.' },
  ],
  artistry:
    "Teal and orange rests on a sound visual principle: skin is a warm color, and placing it against its opposite is the most effective way to keep the audience's eye on the face. At its best, as in Hugo or Fury Road, the pair is motivated by the setting and carries meaning: warmth and cold, sand and sky. The audience feels the vibrancy without thinking about the formula.\n\nBut no look of the digital era has been criticized as much. Critics and industry professionals alike see it as the emblem of visual standardization: every blockbuster looks the same, every sky is the same blue, every face the same orange. The problem is not the color pair but its unconditional application, like a button pressed in place of an aesthetic decision. The test is the same as for any other look: if removing it costs the scene no meaning, the look is just makeup.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['energy', 'power', 'awe', 'tension'],
  related: [
    { id: 'complementary-color', note: 'The underlying principle: teal and orange is a specific complementary pair, chosen according to skin tone.' },
    { id: 'color-grading', note: 'The look is a direct product of split-toning tools and hue curves in digital grading.' },
    { id: 'color-temperature', note: 'The warm-cool contrast of natural light sources is the real-world motivation this look amplifies.' },
    { id: 'colored-lighting', note: 'The pair can be created right on set with CTO and CTB gels instead of only in the grading suite.' },
    { id: 'magic-hour', note: 'Golden hour provides warm skin in raking sunlight and blue shadows from the sky, the natural version of this look.' },
  ],
  references: [
    {
      title: 'Color Correction Handbook: Professional Techniques for Video and Cinema',
      author: 'Alexis Van Hurkman',
      year: 2013,
      kind: 'book',
      note: 'Explains where skin tones sit on the vectorscope and how split toning works.',
    },
    { title: "If It's Purple, Someone's Gonna Die", author: 'Patti Bellantoni', year: 2005, kind: 'book' },
    { title: 'Digital intermediate', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Digital_intermediate' },
  ],
} satisfies Technique;
