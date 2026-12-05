import type { Technique } from '../../../types';

export default {
  id: 'black-and-white',
  category: 'color',
  name: 'Black and White',
  nameVi: 'Phim đen trắng',
  abbr: 'B&W',
  aliases: ['Monochrome', 'Noir et blanc', 'Black-and-white cinematography'],
  tagline: 'Strip away every hue and keep only the light: the world rewritten on a gray scale from deep black to white.',
  definition:
    'Black and white is an image that records only brightness, not hue: everything in the frame is translated into a continuous gray scale from deep black to white. A red dress and a green wall of the same brightness merge into the same gray, so the cinematographer has to think in light and shadow, contrast and surface texture rather than in color.\n\nUntil the mid-1960s, most feature films were still shot in black and white because color stock was expensive and needed a lot of light. Today it is an aesthetic choice: shooting on black-and-white negative, using a monochrome sensor, or shooting in color and converting during [[color-grading]]. Black and white differs from a [[monochromatic-color|monochromatic color scheme]], which still keeps one dominant hue, and from [[selective-color]], where one area of color is preserved against a gray background.',
  purpose: [
    'Focusing attention on form and faces: with no color to distract, the viewer reads line, light and expression more clearly.',
    'Pushing the image away from everyday reality: a colorless world is already an abstraction, placing the story in the realm of memory, dream or fable.',
    'Evoking a bygone era: audiences associate black and white with archival photographs, newsreels and classic cinema, so it automatically carries a historical or nostalgic tone.',
    'Making light-and-shadow contrast the main storytelling material: cast shadows, backlight and deep blacks take on the work that color usually does.',
    'Reducing the sensationalism of violence: blood turns black, and brutal scenes look more like documentary than spectacle.',
  ],
  whenToUse: [
    "Period films that want to evoke the photographic texture of the era's archival images.",
    'Psychological dramas or auteur films that need to focus attention on faces, gestures and composition.',
    'Flashbacks, dreams or a world entirely separate from the rest when the main film is in color.',
    'Low-budget projects with locations and costumes that clash in color: black and white unifies everything into one tonal palette.',
    'Do not choose it just to look “artistic”: if the story needs color to distinguish characters, time or emotion, black and white takes that tool away.',
  ],
  howTo: [
    "Decide in preproduction and test early: shoot black-and-white stills of locations, costumes and the actors' skin tones. Two colors with different hues but the same brightness (red and green are the classic pair) become the same patch of gray, so the subject must be separated from the background by brightness, not by color.",
    'Design sets by tonal value: mark each surface on a gray scale of about 10 steps, dress the lead in tones that contrast with the wall behind, and emphasize surface textures like wood, stone and rough fabric, because texture takes over the role of color.',
    'Light to separate planes: use backlight or rim light to separate hair and shoulders from the background, create shadow areas deliberately, and use a key/fill ratio of 4:1 to 8:1 for a dramatic mood. Put a black-and-white LUT on the set monitors so the whole crew sees what the audience will see.',
    'Control tones with color filters when shooting black-and-white film: yellow (#8) darkens a blue sky slightly, orange (#21) and red (#25) turn the sky nearly black and make clouds pop, green (#11) darkens skin and lips. When shooting digitally, do the equivalent with a channel mixer in post.',
    "Choose the capture method: shooting color RAW or log and converting in the grade gives the most control; cameras that record only black and white, such as RED's Monochrome versions, have no Bayer filter and are therefore sharper and more sensitive; Kodak Double-X 5222 film stock gives a characteristic grain and tonality.",
    'Grading: set the black point and white point first, then shape the midtones with curves. Mix the R, G and B channels before desaturating rather than simply pulling saturation to zero, and add a little grain so smooth gray areas do not look like video.',
    'Low-budget option: turn on a black-and-white picture profile on a mirrorless camera or phone just for monitoring, while still recording color to convert in post. The channel mixer in the free version of DaVinci Resolve can replace an entire set of color filters.',
  ],
  pitfalls: [
    'Just pulling saturation to zero: the image is muddy gray, lacking a true black and white point. Convert with a channel mixer or a dedicated black-and-white tool, then rebuild the contrast.',
    'The subject sinks into the background because it shares the same brightness despite a different color. Check on a black-and-white monitor on set, without waiting for the grading suite.',
    'Flat lighting out of color-film habit: with no color to create depth, the image becomes flat. It needs more backlight, more shadow areas and more contrast than you are used to.',
    'Treating black and white as a nostalgic filter laid over everything: audiences notice immediately when the choice is not tied to the theme. You must be able to answer the question “what does the story gain by losing color?”',
  ],
  specs: [
    { label: 'Film stock', value: 'Kodak Eastman Double-X 5222, EI 250 daylight' },
    { label: 'Tonal filters', value: 'Yellow #8, orange #21, red #25, green #11' },
    { label: 'Monitoring', value: 'Black-and-white LUT on monitors and viewfinder' },
    { label: 'Lighting ratio', value: 'Key/fill 4:1 to 8:1 for a dramatic mood' },
    { label: 'Post', value: 'Channel mixer before desaturating, rebuild contrast, add light grain' },
  ],
  variants: [
    {
      name: 'High-contrast black and white',
      text: 'Deep blacks, harsh whites and few midtone grays, often paired with low-key lighting. The signature of film noir and films that need a threatening atmosphere.',
    },
    {
      name: 'Soft gray black and white',
      text: 'A wide gray scale, low contrast and gentle light, close to documentary photography. Suits realist films and films that want calm, observational restraint.',
    },
    {
      name: 'Tinting and toning',
      text: 'In the silent era, many release prints were tinted section by section: blue for night scenes, amber for interiors, red for fire. Toning replaces the silver with a colored compound, as with sepia brown.',
    },
    {
      name: 'Orthochromatic emulation',
      text: 'Early film stock was not sensitive to red, so skin and lips came out dark and skies a bleached white. The Lighthouse (2019) used a custom-made filter on black-and-white film to recreate this look.',
    },
    {
      name: 'Monochrome sensor',
      text: 'A digital camera that drops the Bayer color filter, so each pixel records only brightness. The image is sharper and more sensitive, but it cannot be converted back to color or channel-mixed in post.',
    },
  ],
  examples: [
    {
      film: 'Rashomon',
      year: 1950,
      director: 'Akira Kurosawa',
      craft: 'Cinematography: Kazuo Miyagawa',
      scene:
        'The woodcutter carries his axe deep into the forest. The camera follows him beneath the canopy as sunlight through the leaves casts patches of light and shadow running across his body and the axe blade; Miyagawa points the camera straight at the sun through the foliage.',
      why: 'Without color, the forest becomes a constantly moving map of light and shade, matching a story in which the truth shifts with each telling. The light itself becomes a character.',
    },
    {
      film: 'The Third Man',
      year: 1949,
      director: 'Carol Reed',
      craft: 'Cinematography: Robert Krasker',
      scene: 'Night in Vienna. Holly Martins is standing in the street when a window lights up, throwing light into a dark doorway and revealing the smiling face of Harry Lime, a cat at his feet.',
      why: 'Wet pavement, long shadows and harsh contrast turn the postwar city into a moral labyrinth. Krasker won the Oscar for black-and-white cinematography for this film.',
    },
    {
      film: 'Raging Bull',
      year: 1980,
      director: 'Martin Scorsese',
      craft: 'Cinematography: Michael Chapman',
      scene:
        'The opening titles: Jake LaMotta in a hooded robe warms up alone in the ring, shot in slow motion through the ropes, over the intermezzo from Cavalleria rusticana. Midway through the film, home movies shot in color cut in and then give way to black and white again.',
      why: 'Black and white sets the film apart from the colorful boxing movies of its time and places it in the texture of 1940s–1950s sports press photography. The lone color home-movie sequence makes the rest feel even harsher.',
    },
    {
      film: 'Ida',
      year: 2013,
      director: 'Paweł Pawlikowski',
      craft: 'Cinematography: Łukasz Żal, Ryszard Lenczewski',
      scene:
        "Anna, a novice nun, travels with her aunt to find her parents' grave in the Polish countryside of the 1960s. The 4:3 frame is static, and the characters are often pushed to the bottom edge, with a gray sky or a blank wall filling most of the frame above them.",
      why: 'Black and white and the vast empty space above the characters evoke the weight of history pressing down on small human beings. The film won the Oscar for foreign language film, the first for Polish cinema.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Cinematography: Alfonso Cuarón',
      scene:
        'The opening: the camera looks down at the tiled floor of a passageway in the house as waves of soapy water wash across it, reflecting a patch of sky and an airplane passing overhead. Cleo, the housekeeper, is mopping the floor.',
      why: "Shot on the large-format digital ARRI Alexa 65, Cuarón's black and white is crisp and clear, with no fake vintage grain. It is memory seen through a modern eye, intimate yet distanced.",
    },
  ],
  history:
    "For the first half century, black and white was not a choice but a technical limitation. Early orthochromatic stock was not sensitive to red: lips and rosy cheeks printed dark and blue skies turned bleached white, so actors had to wear makeup in special tones. Panchromatic stock, sensitive to the full spectrum, appeared in the early 1920s and had become standard by the end of that decade, giving a more natural gray scale. Many silent release prints were also tinted section by section to signal day, night or fire.\n\nThe golden age of black and white ran from the 1930s to the 1950s: [[gregg-toland|Gregg Toland]] with deep focus in Citizen Kane (1941), [[film-noir]] with its harsh shadows, [[italian-neorealism|Italian Neorealism]] with its real streets, [[kazuo-miyagawa|Kazuo Miyagawa]] with sunlight piercing the forest in Rashomon (1950). From 1939 to 1966 the Academy almost every year gave separate cinematography awards for black-and-white and color films. As color stock became cheaper and color television spread, black and white quickly became rare from the late 1960s, and in 1967 the two categories were merged into one.\n\nFrom then on, choosing black and white became a statement. The Last Picture Show (1971), Raging Bull (1980), Schindler's List (1993), Ida (2013), Roma (2018) and The Lighthouse (2019) use it to evoke history, memory or a harsh world. Digital cameras have made the choice cheaper, and some films have even released a black-and-white version after the color one, such as the “Black & Chrome” edition of Mad Max: Fury Road and the black-and-white version of Parasite.",
  milestones: [
    { year: '1920s', text: 'Panchromatic stock gradually replaces orthochromatic stock, giving a more natural gray scale for skin and sky.' },
    { year: '1939', text: 'The Academy begins giving separate cinematography awards for black-and-white and color films.' },
    { year: '1941', text: "Orson Welles and Gregg Toland's Citizen Kane pushes light-and-shadow contrast and deep focus to unprecedented levels." },
    { year: '1967', text: 'The two cinematography categories are merged into one, acknowledging that color has become the standard.' },
    { year: '1993', text: "Schindler's List proves that a black-and-white film can still be a blockbuster and win the Oscar for cinematography." },
    { year: '2018', text: 'Roma, shot in black and white on a large-format digital camera, wins Alfonso Cuarón the Oscar for cinematography.' },
  ],
  artistry:
    'Black and white forces filmmakers to speak with the most basic elements of the image: light, shadow, line, texture. There is no color left to hide a weak composition or a flatly lit frame, which is why it is often considered the toughest school of cinematography. In the best films, that abstraction creates a deliberate distance: Ida and Roma do not recreate the past as it was in color, but as we remember it through old photographs.\n\nThe limitation of black and white is that it is easily read as an “art film” or “period film” label. Distributors are often wary because mainstream audiences see black and white as old, and using it just to look classy easily turns into affectation. The convincing choices, from [[akira-kurosawa|Kurosawa]] to [[alfonso-cuaron|Cuarón]], treat the gray scale as a complete palette, designed from costume and set to lighting, not as color taken away at the last minute.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 2, cost: 2 },
  moods: ['nostalgia', 'realism', 'melancholy', 'elegance'],
  related: [
    { id: 'monochromatic-color', note: 'Still keeps one dominant hue; black and white drops hue entirely and keeps only brightness.' },
    { id: 'selective-color', note: 'Preserves one area of color against a black-and-white background to emphasize a detail.' },
    { id: 'technicolor', note: 'The opposite extreme of the classical era: saturated, vivid color competing with black and white from the 1930s.' },
    { id: 'low-key-lighting', note: 'The classic partner of high-contrast black and white in film noir.' },
    { id: 'chiaroscuro', note: 'Strong light-and-shadow contrast becomes the main modeling tool once color is gone.' },
    { id: 'color-grading', note: 'The stage where black-and-white conversion and toning happen when shooting digitally.' },
  ],
  references: [
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book', note: 'A lighting manual by a film noir master, written for the black-and-white era.' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'A documentary on the history of cinematography, with much of it devoted to the black-and-white era.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Black and white', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Black_and_white' },
  ],
} satisfies Technique;
