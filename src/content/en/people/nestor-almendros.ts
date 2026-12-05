import type { Person } from '../../types';

export default {
  id: 'nestor-almendros',
  name: 'Néstor Almendros',
  roles: ['cinematographer'],
  born: 1930,
  died: 1992,
  country: 'Spain, Cuba',
  tagline: 'Light that looks as if no one set a lamp: sun through a window, firelight, and the minutes after sunset waited for day after day.',
  summary:
    "Néstor Almendros (born 1930 in Barcelona, died 1992 in New York) grew up in Cuba, made documentaries there after the revolution and moved to France in the early 1960s. He became the cinematographer closely tied to Éric Rohmer, from La Collectionneuse (1967) and My Night at Maud's (1969) to Pauline at the Beach (1983), and to François Truffaut on many films, starting with The Wild Child (1970).\n\nBuilding on the approach of [[raoul-coutard|Raoul Coutard]], Almendros bounced lamps off ceilings and walls so interior light was soft and directional like sunlight from a window, using very little equipment. He treated [[natural-light|natural light]] and motivated sources as the standard, rejecting the glossy three-point lighting of the studio. His professional memoir, A Man with a Camera, records in detail how he lit each film and remains a valuable practical resource.\n\nIn the United States, [[terrence-malick|Terrence Malick]]'s Days of Heaven (1978) won him an Oscar: many exteriors were shot during the brief [[magic-hour]] after sunset, and night scenes relied on firelight and oil lamps. He was also nominated for Kramer vs. Kramer (1979), The Blue Lagoon (1980) and Sophie's Choice (1982). In his final years he co-directed documentaries denouncing the persecution of gay people and dissidents in Cuba, such as Improper Conduct (1984).",
  signature: [
    "Bounced light: instead of pointing lamps straight at the scene, he bounced them off a white ceiling or wall to create a soft, even, directional source, as in the apartments and guesthouses of Rohmer's films, where viewers can hardly tell any lamps were used.",
    "The window as key source: interiors are lit from the direction of a real window, accepting that the depths of the room fall into darkness, as in the snowy-season conversations of My Night at Maud's (1969).",
    'Waiting for magic hour: many exteriors in Days of Heaven (1978) were shot in the short window after the sun had set, when the whole sky becomes a giant soft source that leaves no hard shadows.',
    'Fire as a light source: the night scenes of Days of Heaven rely on firelight and oil lamps as the main sources, including the burning of the wheat field.',
    'Silent-film imagery: The Wild Child (1970) is shot in black and white and uses irises to open and close scenes, evoking early cinema in keeping with a story set at the end of the eighteenth century.',
  ],
  techniques: [
    {
      id: 'natural-light',
      note: 'Treats daylight and real sources as the starting point; lamps only supplement them, following the direction of the natural source.',
    },
    {
      id: 'magic-hour',
      note: 'Days of Heaven is the classic example: the crew waited for the brief window of light after sunset to film soft, shadowless scenes in the wheat fields.',
    },
    {
      id: 'practical-lighting',
      note: 'Oil lamps, candles and fire in the frame are both props and real light sources, most notably in the night scenes of Days of Heaven.',
    },
    {
      id: 'motivated-lighting',
      note: 'Every light source needs a reason in the setting, usually a window; he kept unmotivated backlight and fill to a minimum.',
    },
    {
      id: 'hard-vs-soft-light',
      note: 'Light bounced off ceilings and walls creates large soft sources, in place of the harsh direct lamps of studio lighting.',
    },
    {
      id: 'black-and-white',
      note: "My Night at Maud's and The Wild Child show his ability to build texture and depth with the gray scale alone.",
    },
    {
      id: 'iris-shot',
      note: "Truffaut used irises in The Wild Child as a nod to silent film; Almendros's black-and-white images made the choice feel natural.",
    },
  ],
  keyFilms: [
    {
      film: "My Night at Maud's",
      year: 1969,
      director: 'Éric Rohmer',
      note: 'Black and white, snow and the interiors of Clermont-Ferrand; the long conversation in the apartment is lit as if only the room lamps were on.',
    },
    {
      film: "Claire's Knee",
      year: 1970,
      director: 'Éric Rohmer',
      note: 'Summer around Lake Annecy, natural outdoor light as the backdrop for a film made almost entirely of conversation.',
    },
    {
      film: 'The Wild Child',
      year: 1970,
      director: 'François Truffaut',
      note: 'His first film with Truffaut, shot in black and white, using irises to recall the grammar of silent film.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      note: 'Oscar for Best Cinematography. Magic hour, firelight and wheat fields in Alberta (Canada); Haskell Wexler shot part of the film when Almendros had to return to France to work with Truffaut.',
    },
    {
      film: 'Kramer vs. Kramer',
      year: 1979,
      director: 'Robert Benton',
      note: 'Oscar nomination. Restrained, nearly invisible lighting in a New York apartment that keeps the performances at the center.',
    },
    {
      film: "Sophie's Choice",
      year: 1982,
      director: 'Alan J. Pakula',
      note: 'Oscar nomination. The concentration camp flashbacks are pale and cold, set completely apart from the warm present in Brooklyn.',
    },
  ],
  schools: ['french-new-wave'],
  references: [
    {
      title: 'A Man with a Camera',
      author: 'Néstor Almendros',
      year: 1984,
      kind: 'book',
      note: 'English edition of his professional memoir Un homme à la caméra (1980), describing how he lit each film.',
    },
    {
      title: 'Improper Conduct',
      year: 1984,
      kind: 'film',
      note: 'Documentary Almendros co-directed with Orlando Jiménez Leal about the persecution of gay people in Cuba.',
    },
    { title: 'Néstor Almendros', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/N%C3%A9stor_Almendros' },
  ],
} satisfies Person;
