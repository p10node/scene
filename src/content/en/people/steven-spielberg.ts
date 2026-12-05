import type { Person } from '../../types';

export default {
  id: 'steven-spielberg',
  name: 'Steven Spielberg',
  roles: ['director'],
  born: 1946,
  country: 'United States',
  tagline: 'Hides technique behind emotion: discreet long takes in place of cutting, backlight streaming through smoke, faces turned upward in wonder.',
  summary:
    "Steven Spielberg is one of the highest-grossing directors in history, and his Jaws (1975) is often regarded as the first summer blockbuster. Coming out of television with Duel (1971), a film about a driver pursued by a truck, he belonged to the [[new-hollywood|New Hollywood]] generation but looked back to classical cinema: clear storytelling, strong emotion, technique in the service of a mass audience.\n\nSpielberg's technique is famous for not showing. He often stages an entire dialogue scene in a single [[long-take|long take]] that the audience never notices, moving actors between shot sizes instead of cutting. When the mechanical shark in Jaws kept breaking down, he was forced to hide it and let the audience feel the threat through an underwater [[point-of-view|point of view]] and John Williams' two-note motif, a reluctant choice that became a classic lesson in the power of what is not seen.\n\nFrom Schindler's List (1993) onward, he has worked steadily with cinematographer Janusz Kamiński: near-documentary black and white and handheld camera, then the desaturated, stuttering images created with a narrow shutter in Saving Private Ryan (1998). For nearly fifty years, John Williams has scored almost all of his films, and the pair's [[leitmotif|musical themes]] have become an inseparable part of the viewing experience.",
  signature: [
    'The self-effacing long take: many dialogue scenes, from Jaws to his later films, are staged in a single shot, with actors moving toward and away from the camera to create their own close-ups, medium shots and wide shots without a cut.',
    'The dolly zoom on the beach: in Jaws, as Chief Brody witnesses a shark attack, the camera moves and the lens zooms in opposite directions so his face stays the same size while the beach behind him warps.',
    "The predator's point of view: Jaws shoots many scenes from underwater looking up at swimmers' legs, with John Williams' two-note motif, so the shark is present without needing to appear.",
    'Backlight and smoke: Close Encounters of the Third Kind and E.T. place strong light sources behind the characters, shining through smoke or the gap of a doorway, turning light into a sign of approaching wonder.',
    "The world at a child's eye level: E.T. places the camera at the children's height, and adults other than the mother are mostly seen only from the waist down until near the end of the film.",
    "A streak of color in black and white: the little girl's red coat during the liquidation of the Kraków ghetto in Schindler's List is the only color in the sequence, so that Schindler and the audience alike see one human being amid a crowd of victims.",
  ],
  techniques: [
    {
      id: 'long-take',
      note: 'Discreet long takes in place of cutting: actors move within the frame to create different shot sizes, with the storytelling so seamless the audience does not notice.',
    },
    {
      id: 'dolly-zoom',
      note: 'The dolly zoom on Chief Brody at the beach in Jaws is one of the most famous examples after Vertigo.',
    },
    {
      id: 'point-of-view',
      note: "The shark's underwater point of view in Jaws stands in for the animal itself, putting the audience in the predator's position.",
    },
    {
      id: 'leitmotif',
      note: "The shark's two notes in Jaws and the five notes used to communicate with the aliens in Close Encounters, both by John Williams, take a direct part in the plot.",
    },
    {
      id: 'backlight',
      note: 'Strong light behind the characters, often through smoke or mist, creates rim light and a sense of mystery in Close Encounters and E.T.',
    },
    {
      id: 'selective-color',
      note: "The red coat in Schindler's List, colored in post-production, is the classic example of selective color in a black-and-white film.",
    },
    {
      id: 'reaction-shot',
      note: "Close-ups of characters gazing upward, eyes wide, before the audience sees what they see; Kevin B. Lee's video essay calls this “The Spielberg Face”.",
    },
    {
      id: 'shutter-angle',
      note: 'Saving Private Ryan shoots much of the Omaha landing with a narrow shutter so every frame is crisp and cold, with spray and debris moving in a staccato judder like wartime newsreel footage.',
    },
  ],
  keyFilms: [
    {
      film: 'Jaws',
      year: 1975,
      note: 'Cinematography: Bill Butler; Editing: Verna Fields; Music: John Williams. The shark rarely appears, with the underwater point of view and the dolly zoom on the beach.',
    },
    {
      film: 'Close Encounters of the Third Kind',
      year: 1977,
      note: 'Cinematography: Vilmos Zsigmond. Light flooding through a door gap, the mothership like a giant chandelier and five musical notes as a language of contact.',
    },
    {
      film: 'Raiders of the Lost Ark',
      year: 1981,
      note: 'Cinematography: Douglas Slocombe. A fast-paced adventure inspired by 1930s serials; Indiana Jones is introduced in shadow, only his silhouette and hat visible.',
    },
    {
      film: 'E.T. the Extra-Terrestrial',
      year: 1982,
      note: "Cinematography: Allen Daviau. The camera at a child's eye level, smoke and backlight, the bicycle flying across the moon.",
    },
    {
      film: "Schindler's List",
      year: 1993,
      note: 'Cinematography: Janusz Kamiński. Black and white, extensive handheld shooting and the single red coat; it won Spielberg his first Oscar for directing.',
    },
    {
      film: 'Saving Private Ryan',
      year: 1998,
      note: 'Cinematography: Janusz Kamiński. Some twenty-five minutes of the Omaha landing with handheld camera, a narrow shutter and desaturated color; his second Oscar for directing.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    { title: 'Steven Spielberg: A Biography', author: 'Joseph McBride', year: 1997, kind: 'book' },
    { title: 'The Cinema of Steven Spielberg: Empire of Light', author: 'Nigel Morris', year: 2007, kind: 'book' },
    {
      title: 'Every Frame a Painting',
      author: 'Tony Zhou & Taylor Ramos',
      kind: 'video',
      note: "A video essay channel with an episode analyzing the discreet long takes (oners) in Spielberg's films.",
    },
    { title: 'Steven Spielberg', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Steven_Spielberg' },
  ],
} satisfies Person;
