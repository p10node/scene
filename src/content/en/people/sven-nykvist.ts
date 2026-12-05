import type { Person } from '../../types';

export default {
  id: 'sven-nykvist',
  name: 'Sven Nykvist',
  roles: ['cinematographer'],
  born: 1922,
  died: 2006,
  country: 'Sweden',
  tagline: "Fewer lamps, softer light: winter windows, faces up close and the deep red rooms of Ingmar Bergman's films.",
  summary:
    "Sven Nykvist (1922–2006) was the cinematographer linked with [[ingmar-bergman|Ingmar Bergman]] for nearly three decades. After a partial collaboration on Sawdust and Tinsel (1953), he became Bergman's principal cinematographer from The Virgin Spring (1960) on, and shot most of his major films: Winter Light (1963), Persona (1966), Cries and Whispers (1972), Fanny and Alexander (1982). The last two earned Nykvist two Academy Awards for cinematography.\n\nNykvist's thinking was reductive. He gradually abandoned the multi-point lighting of the studio in search of light with a reason, soft and diffused, bounced off the ceiling, walls or reflector boards as if it came from a window. While preparing Winter Light, he and Bergman sat in a country church watching the light change from morning to afternoon so they could recreate it; the film has almost no sunshine, only an even gray light like the pastor's dwindling faith. [[natural-light|Natural light]] and [[motivated-lighting|motivated lighting]] became the foundation of that style.\n\nThat restrained light served the face. Bergman and Nykvist built their films around sustained [[close-up|close-ups]], as in Persona, where the faces of Liv Ullmann and Bibi Andersson finally merge into one. Cries and Whispers went the opposite way: deep red interiors and fades to red turn color into a [[color-symbolism|symbolic]] language. From the 1970s, Nykvist worked internationally: The Sacrifice (1986) for [[andrei-tarkovsky|Andrei Tarkovsky]], The Unbearable Lightness of Being (1988) for Philip Kaufman, many films for Woody Allen, and even mainstream Hollywood films such as Sleepless in Seattle (1993).",
  signature: [
    'Gray winter light: Winter Light recreates the even, almost shadowless light of a country church, holding that grayness throughout the film like a state of mind.',
    'Soft bounced light: instead of direct lamps, light bounced off ceilings, walls or reflector boards to create large, soft sources like a window.',
    'The close-up as landscape: faces fill the whole frame in Persona and Cries and Whispers, lit minimally so every small movement of the facial muscles can be read.',
    "Faces merging into one: the composite of half of Liv Ullmann's face and half of Bibi Andersson's in Persona is one of the most quoted images of modern cinema.",
    'Red as inner life: Cries and Whispers covers walls, curtains and carpets in deep red and uses fades to red instead of fades to black between sequences.',
    'The final long take: in The Sacrifice, the burning house was filmed in a single continuous shot; on the first take the camera jammed, so the crew had to rebuild the entire house to shoot it again.',
  ],
  techniques: [
    {
      id: 'natural-light',
      note: 'Observed and recreated the real light of a location, like the winter light in the church of Winter Light.',
    },
    {
      id: 'motivated-lighting',
      note: 'Every light source has to have a reason in the scene, usually a window, simulated with large, soft bounced light.',
    },
    {
      id: 'hard-vs-soft-light',
      note: 'Favors soft light diffused off reflective surfaces over direct lamps, reducing harsh shadows on faces.',
    },
    {
      id: 'close-up',
      note: "Sustained close-ups are the center of Bergman's films; Nykvist lit so the face tells the story on its own without technique intruding.",
    },
    {
      id: 'color-symbolism',
      note: 'The deep red of Cries and Whispers is used as an image of inner life and death.',
    },
    {
      id: 'long-take',
      note: 'The continuous shot of the burning house in The Sacrifice, which had to be filmed twice because the camera jammed the first time.',
    },
  ],
  keyFilms: [
    {
      film: 'The Virgin Spring',
      year: 1960,
      director: 'Ingmar Bergman',
      note: "Nykvist's first film as Bergman's principal cinematographer; Swedish natural light in a medieval tale.",
    },
    {
      film: 'Winter Light',
      year: 1963,
      director: 'Ingmar Bergman',
      note: 'The even gray light of a winter church, studied directly on location.',
    },
    {
      film: 'Persona',
      year: 1966,
      director: 'Ingmar Bergman',
      note: "Close-ups of two women's faces, summer light on the island and the famous composite face.",
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      director: 'Ingmar Bergman',
      note: 'Oscar for Best Cinematography. Deep red interiors, white costumes and fades to red.',
    },
    {
      film: 'Fanny and Alexander',
      year: 1982,
      director: 'Ingmar Bergman',
      note: "His second cinematography Oscar. The warmth of the Ekdahl family contrasts with the coldness of the bishop's house.",
    },
    {
      film: 'The Sacrifice',
      year: 1986,
      director: 'Andrei Tarkovsky',
      note: 'The long take of the burning house, reshot after the camera jammed on the first attempt.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'Light Keeps Me Company',
      author: 'Carl-Gustaf Nykvist',
      year: 2000,
      kind: 'film',
      note: 'Documentary about Sven Nykvist made by his son.',
    },
    {
      title: 'Images: My Life in Film',
      author: 'Ingmar Bergman',
      kind: 'book',
      note: 'Bergman looks back on each of his films, with many passages on light and his work with Nykvist.',
    },
    { title: 'Sven Nykvist', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Sven_Nykvist' },
  ],
} satisfies Person;
