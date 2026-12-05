import type { Person } from '../../types';

export default {
  id: 'vittorio-storaro',
  name: 'Vittorio Storaro',
  roles: ['cinematographer'],
  born: 1940,
  country: 'Italy',
  tagline: "Writing with light: each color a psychological state, each character's life told through a gradually shifting spectrum.",
  summary:
    "Vittorio Storaro (born 1940 in Rome) is one of the few cinematographers who sees himself as a co-author of the film and has built an entire theoretical system for the craft. He studied at the Centro Sperimentale di Cinematografia, rose to prominence with Bernardo Bertolucci on The Spider's Stratagem and The Conformist (1970), and went on to win three Academy Awards for cinematography for Apocalypse Now (1979), Reds (1981) and The Last Emperor (1987).\n\nStoraro's visual thinking revolves around the conflict between [[chiaroscuro|light and darkness]] and the psychological meaning of each color, drawing in part on Goethe's Theory of Colours. For him light is not just for seeing clearly but for telling: in The Conformist, streaks of light and shadow carve up the face of a character who is hiding from himself; in The Last Emperor, the palette changes with each stage of Puyi's life. Writing with Light is also the title of the three-volume work he published on this theory.\n\nStoraro uses [[colored-lighting|colored light]] more boldly than most of his Hollywood peers: orange fire and colored smoke in Apocalypse Now, lights changing color within a single shot in Francis Ford Coppola's One from the Heart (1982). He also proposed the 2:1 [[aspect-ratio]] called Univisium as a common standard for cinema and television, and moved to digital capture with Woody Allen's Café Society (2016).",
  signature: [
    "Light and dark as inner conflict: in The Conformist (1970), the conversation about Plato's cave in Professor Quadri's office is staged with the window light itself and the shadows of figures cast on the wall, turning a philosophical metaphor into an image.",
    'A face emerging from darkness: in Apocalypse Now (1979), Colonel Kurtz mostly appears only in fragments, the top of his head and one side of his face touched by light from above in the middle of an almost completely dark room.',
    "Color by stage of life: The Last Emperor (1987) opens Puyi's childhood in the Forbidden City with warm reds, oranges and yellows; other colors appear one by one as he grows up and encounters the outside world, with green tied to his tutor Reginald Johnston.",
    "Changing the lights within a shot: One from the Heart (1982) was shot entirely on Zoetrope's soundstages, the light shifting in intensity and color mid-scene like stage lighting, so the rebuilt Las Vegas changes mood with the characters' feelings.",
    'Warm light as a prison: Last Tango in Paris (1972) floods the empty apartment with warm orange tones pouring through the windows, making the two strangers seem both intimate and trapped in a space outside of time.',
  ],
  techniques: [
    {
      id: 'color-symbolism',
      note: "Assigns meaning to each color according to the character's journey, most clearly in The Last Emperor; for Storaro color is a language with its own grammar.",
    },
    {
      id: 'colored-lighting',
      note: 'Uses colored gels and colored smoke as dramatic material in Apocalypse Now and One from the Heart, without needing a realistic justification for each source.',
    },
    {
      id: 'chiaroscuro',
      note: 'Strong contrast between light and dark to express inner conflict, from The Conformist to the Kurtz scenes in Apocalypse Now.',
    },
    {
      id: 'top-lighting',
      note: "Light from above touches only the top of Marlon Brando's head and part of his face, keeping the rest in darkness so Kurtz seems more a legend than a man.",
    },
    {
      id: 'low-key-lighting',
      note: "Many interiors keep only a small pool of light within a large mass of darkness, guiding the viewer's eye exactly where it needs to look.",
    },
    {
      id: 'aspect-ratio',
      note: 'Proposed the 2:1 ratio (Univisium) as a common standard for theatrical films and television, reconciling widescreen with the home screen.',
    },
  ],
  keyFilms: [
    {
      film: 'The Conformist',
      year: 1970,
      director: 'Bernardo Bertolucci',
      note: 'Fascist-era architecture, window light and shadows slicing up the frame; often cited as a visual inspiration for the New Hollywood generation of directors.',
    },
    {
      film: 'Last Tango in Paris',
      year: 1972,
      director: 'Bernardo Bertolucci',
      note: "An empty Paris apartment in warm orange light, the camera moving slowly and gently around two characters who do not know each other's names.",
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      note: 'His first cinematography Oscar. Napalm fire, colored smoke and the darkness around Kurtz pit natural and artificial light against each other.',
    },
    {
      film: 'Reds',
      year: 1981,
      director: 'Warren Beatty',
      note: 'His second Oscar; an epic about journalist John Reed and the Russian Revolution with a muted palette far more restrained than Apocalypse Now.',
    },
    {
      film: 'One from the Heart',
      year: 1982,
      director: 'Francis Ford Coppola',
      note: 'Las Vegas rebuilt entirely on soundstages, the light changing color mid-scene like a stage musical.',
    },
    {
      film: 'The Last Emperor',
      year: 1987,
      director: 'Bernardo Bertolucci',
      note: "His third Oscar. The first Western film allowed to shoot inside the Forbidden City, its palette following the stages of Puyi's life.",
    },
  ],
  schools: [],
  references: [
    {
      title: 'Writing with Light (Scrivere con la luce)',
      author: 'Vittorio Storaro',
      kind: 'book',
      note: 'A three-volume work setting out his theory of light, color and the elements of cinema.',
    },
    {
      title: 'Visions of Light',
      year: 1992,
      kind: 'film',
      note: 'Documentary on the history of cinematography, featuring an interview with Storaro.',
    },
    { title: 'Vittorio Storaro', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Vittorio_Storaro' },
  ],
} satisfies Person;
