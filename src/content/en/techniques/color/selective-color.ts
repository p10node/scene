import type { Technique } from '../../../types';

export default {
  id: 'selective-color',
  category: 'color',
  name: 'Selective Color',
  nameVi: 'Màu chọn lọc',
  aliases: ['Color splash', 'Partial color', 'Spot color'],
  tagline: "The whole frame is gray, only a coat, a flag or a column of smoke keeps its color, and the viewer's eye cannot leave it.",
  definition:
    "Selective color is a frame that is nearly black and white or drained of almost all color, in which only one object, one character or one detail keeps its color. The viewer's eye is immediately drawn to that single patch of color, because it breaks the rule the rest of the image is following.\n\nThe technique takes two main forms: a colored detail appearing in a black-and-white frame, like the red coat in Schindler's List, or a whole color sequence inserted into a black-and-white film. Selective color differs from [[color-symbolism]] in that it does not just assign meaning to a color, it also strips color from everything else; it also differs from [[colored-lighting|colored lighting]], which dyes the entire space rather than isolating an object.",
  purpose: [
    'Pointing out what matters most: when only one thing has color, the audience cannot look anywhere else, and that detail becomes the emotional or moral center of the scene.',
    'Giving a collective tragedy a face: one specific person is singled out from an anonymous crowd, making a shared pain personal.',
    "Signaling life or awakening: color appearing gradually can mark a character's new emotion, desire or awareness.",
    'A graphic style: combined with high-contrast black and white, a few bold patches of color turn the frame into a comic book page or a poster.',
    'Planting a clue: the only color in the scene can be plot information that the audience and the characters both have to notice.',
  ],
  whenToUse: [
    'Moments when a character or the audience needs to pick out one person or object in a chaotic world.',
    'Comic book adaptations or films with a strongly graphic style.',
    "Films whose arc is about change, with color spreading along the character's journey.",
    'Black-and-white films that need a clue or symbol completely set apart from the rest.',
    'Do not use it repeatedly in one film just because it looks good: each repetition reduces the weight of the one before.',
  ],
  howTo: [
    'Choose exactly one detail and be able to say why it, and not something else, keeps its color. Specify in the storyboard which shots have color and where the color appears and disappears.',
    'Always shoot in color, even when most of the film is black and white: converting and isolating color in post gives far more control than painting color onto a black-and-white image.',
    'Design the target hue to stand apart from the rest of the frame: a red coat against a blue-gray set is far easier to isolate than a red coat against brick walls and skin. Red and orange are very close to skin tones, so the surrounding sets and costumes need to be neutral.',
    'In the grade, use an HSL qualifier to select the target hue, soften the edges of the selection, combine it with a tracked power window for moving objects, then invert the selection to desaturate everything else.',
    'Treat the black-and-white part like a real black-and-white film: convert with a channel mixer and rebuild the contrast, and only then balance the saturation and brightness of the color patch so it stands out without looking fake.',
    'Check every frame at the edges of the object, especially where there is motion blur, hair or smoke: a flickering selection or a color fringe is the most visible flaw. For difficult shots, rotoscope frame by frame or shoot on green screen.',
    'Low-budget option: the free version of DaVinci Resolve has all the qualifiers and tracking you need; keep the shot static and give the target object a pure color to reduce the processing work.',
  ],
  pitfalls: [
    'The selection bleeds into skin or objects of a similar tone, creating stray spots of color. Control the palette in preproduction instead of trying to fix it in post.',
    'Selection edges jitter and flare with movement. Make time for rotoscoping, or keep camera movement simple on the color shots.',
    'Using it like the “color splash” effect of wedding photos: if the colored detail carries no meaning, the technique immediately looks cheap.',
    'Repeating it too often: the fifth patch of color no longer grabs attention the way the first one did.',
  ],
  specs: [
    { label: 'Grading tools', value: 'HSL qualifier, tracked power window, rotoscope' },
    { label: 'Capture', value: 'Always shoot color (RAW or log), desaturate in post' },
    { label: 'Target color', value: 'One saturated hue, separate from skin tone and a neutral background' },
    { label: 'When to design it', value: 'Preproduction: storyboard, sets, costumes' },
  ],
  variants: [
    {
      name: 'A single colored detail',
      text: "A single object in color within a black-and-white frame, like the red coat in Schindler's List or the pink smoke in High and Low.",
    },
    {
      name: 'Multiple graphic color spots',
      text: 'A few bold patches of color on an extremely high-contrast black-and-white ground, like red lips, a red dress and yellow skin in Sin City. The color works like a second ink pass.',
    },
    {
      name: 'Spreading color',
      text: 'Color appears and spreads as the story unfolds, like the black-and-white town gradually gaining color in Pleasantville.',
    },
    {
      name: 'A color sequence in a black-and-white film',
      text: 'An entire sequence switches to color, like the home movies in Raging Bull or the closing section with the icons in Andrei Rublev.',
    },
    {
      name: 'Hand coloring',
      text: 'In the silent era, individual frames were colored by hand or through stencils, sometimes on just one object, like the flag in Battleship Potemkin.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Cinematography: Eduard Tisse',
      scene: 'After the mutiny, the sailors raise a flag up the mast. In the first release prints, the flag was hand-painted red on every frame of the black-and-white film.',
      why: 'The only red in the entire film turns the flag into a symbol of revolution, standing out in a gray world like a shout. Audiences of the time had never seen an object burst into color on its own like that.',
    },
    {
      film: 'High and Low',
      year: 1963,
      director: 'Akira Kurosawa',
      craft: 'Cinematography: Asakazu Nakai, Takao Saitō',
      scene: 'The police wait for the kidnapper to destroy the ransom briefcase, which has been treated with a chemical. From a chimney in the black-and-white city, a column of pink smoke rises.',
      why: "The color is the clue: the audience sees it at the same moment as the detectives. The film's only moment of color is both a turning point in the investigation and a visual jolt.",
    },
    {
      film: 'Rumble Fish',
      year: 1983,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Stephen H. Burum',
      scene: 'Rusty James and his older brother, the Motorcycle Boy, stand in front of a fish tank in a pet store. In the black-and-white world, the Siamese fighting fish appear in red and blue.',
      why: "The Motorcycle Boy is colorblind and sees life like a black-and-white photograph; the caged, aggressive fighting fish are an image of himself. Color places them at the center of the film's meaning.",
    },
    {
      film: "Schindler's List",
      year: 1993,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Janusz Kamiński',
      scene:
        'During the liquidation of the Kraków ghetto, Oskar Schindler looks down from a hill and sees a little girl in a red coat walking through the chaotic crowd. Later, he recognizes that red coat on a cart of corpses.',
      why: 'The red coat turns an anonymous number into a specific child, and marks the moment Schindler can no longer look away. Color is used as an awakening conscience.',
    },
    {
      film: 'Pleasantville',
      year: 1998,
      director: 'Gary Ross',
      craft: 'Cinematography: John Lindley',
      scene:
        'Two teenage siblings are sucked into a black-and-white 1950s sitcom. As the townspeople begin to experience desire, anger and curiosity, first a rose, then a face, then the whole town gradually gains color.',
      why: 'Color becomes a metaphor for individual freedom, and its gradual spread creates conflict with those who want to keep the town black and white forever.',
    },
    {
      film: 'Sin City',
      year: 2005,
      director: 'Robert Rodriguez, Frank Miller',
      craft: 'Cinematography: Robert Rodriguez',
      scene:
        'A night city in extremely high-contrast black and white, with rain as white as pen strokes. Only a few details have color: red lips and a red dress, blue eyes, the sickly yellow skin of the Yellow Bastard.',
      why: "The film was shot almost entirely on green screen with digital cameras to recreate Frank Miller's comic pages. Color marks desire, blood and evil like a second ink pass.",
    },
  ],
  history:
    "The idea of coloring part of an image dates back to the silent era. Besides tinting entire sequences in one color, many studios colored individual objects by hand or through stencils, such as Pathé's Pathécolor system. The first release of [[sergei-eisenstein|Sergei Eisenstein]]'s Battleship Potemkin (1925) had a hand-painted red flag, one of the most famous examples of a single object carrying color.\n\nIn the black-and-white era, the technique was rare because it required complex and expensive optical printing. [[akira-kurosawa|Akira Kurosawa]] used it as a clue in High and Low (1963), while many black-and-white films inserted an entire color sequence, like the ending of Andrei Rublev (1966). Francis Ford Coppola built Rumble Fish (1983) around colored fish in a black-and-white world.\n\nThe digital era turned selective color from a feat into a tool. Schindler's List (1993) used the red coat as its moral center; Pleasantville (1998) was one of the first films to use digital color processing on a large scale, with thousands of shots scanned and color separated area by area; Sin City (2005) pushed the technique into a graphic language. Today any grading software can do it in minutes, making the technique both accessible and prone to cliché, especially in advertising and wedding photography.",
  milestones: [
    { year: 'Early 1900s', text: 'Pathé and other European studios color individual objects on film by hand and with stencils.' },
    { year: '1925', text: 'The flag in Battleship Potemkin is hand-painted red on black-and-white film.' },
    { year: '1963', text: "Kurosawa's High and Low uses a column of pink smoke as its only colored clue." },
    { year: '1993', text: "The red coat in Schindler's List becomes the most famous example of the technique." },
    { year: '1998', text: 'Pleasantville uses digital color processing to let color spread through an entire black-and-white town.' },
    { year: '2005', text: 'Sin City combines green screen, high-contrast black and white and a few spots of color into a comic book style.' },
  ],
  artistry:
    "Selective color is a technique of scarcity: it is only powerful when color is the exception. In the best films, the single patch of color carries an irreplaceable narrative or moral weight, like Kurosawa's pink smoke or [[steven-spielberg|Spielberg]]'s red coat. The sense of a rule being broken makes audiences remember that moment forever, even after they have forgotten most of the rest of the film.\n\nFor the same reason its limitation is clear: the technique is instantly visible and cannot be hidden. Some critics argue that the red coat in Schindler's List is too direct, turning collective suffering into a facile symbol; others consider that its very strength. When used purely as decoration, like the “color splash” trend in wedding photos and advertising, selective color turns into cliché faster than almost any other color effect.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 2, cost: 2 },
  moods: ['revelation', 'melancholy', 'dreamlike', 'mystery'],
  related: [
    { id: 'black-and-white', note: 'The necessary ground for the technique: color only stands out once everything else has lost its color.' },
    { id: 'color-symbolism', note: 'The patch of color that is kept almost always carries symbolic meaning.' },
    { id: 'color-grading', note: 'The main stage of execution in the digital era: qualifiers, tracking and rotoscoping.' },
    { id: 'monochromatic-color', note: 'A milder variant: the background is brought to one dominant hue instead of black and white so another color can stand out.' },
    { id: 'colored-lighting', note: 'Dyes the entire space with light, the opposite of isolating a single object.' },
  ],
  references: [
    { title: "If It's Purple, Someone's Gonna Die", author: 'Patti Bellantoni', year: 2005, kind: 'book', note: 'Analyzes the psychological impact of color in film.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Film colorization', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Film_colorization', note: 'The history of film coloring, from hand painting and stencils to digital processing.' },
  ],
} satisfies Technique;
