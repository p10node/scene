import type { Person } from '../../types';

export default {
  id: 'brian-de-palma',
  name: 'Brian De Palma',
  roles: ['director'],
  born: 1940,
  country: 'United States',
  tagline: 'Turns looking into obsession: split screens, split-diopter lenses holding two planes in focus, a camera circling the voyeur.',
  summary:
    'Brian De Palma began with satirical independent films in late-1960s New York, including Greetings (1968) with Robert De Niro, then became one of the leading directors of the [[new-hollywood|New Hollywood]] alongside Scorsese, Spielberg, Lucas and Coppola. From Sisters (1972) and Obsession (1976) to Dressed to Kill (1980), he engaged openly with [[alfred-hitchcock|Alfred Hitchcock]], borrowing structures, scenes and the obsession with voyeurism, but pushing them to a level of technical display Hitchcock never attempted.\n\nFor De Palma, the act of looking is itself the subject. He uses the [[split-screen]] so the audience can follow two spaces at once, the [[split-diopter]] so a face close to the camera and a distant detail are equally sharp, and long takes and slow motion to stretch a moment into an entire sequence. His camera often takes the position of a voyeur, making the audience complicit in that gaze.\n\nCommercial films such as Scarface (1983), The Untouchables (1987) and Mission: Impossible (1996) showed that this toolkit could serve a mass audience, while Blow Out (1981) is often seen as his personal peak: a B-movie sound man reconstructs, from audio tape and photographs, an accident that is really an assassination. The documentary De Palma (2015) by Noah Baumbach and Jake Paltrow is his own extended account of each of his films.',
  signature: [
    "The split screen: in Carrie, the prom breaks into two halves of the frame, Carrie's face on one side and the chaos she unleashes on the other; Sisters uses split screen to tell a murder from two sides at once.",
    'The split-diopter lens: in Blow Out, Carrie and many other films, a split diopter keeps a face in the foreground and a detail in the background equally sharp, the two halves of the frame separated by a soft blurred band.',
    'The spinning camera: in Blow Out, when Jack discovers every tape has been erased, the camera pans 360 degrees around the studio for several continuous revolutions, following his panic; at the prom in Carrie, the camera spins around Carrie and Tommy as they dance.',
    'Slow motion stretching the climax: the Union Station sequence in The Untouchables, recalling the Odessa Steps in Battleship Potemkin, shows a baby carriage rolling down the steps through gunfire in slow motion.',
    'The wordless long take: the museum sequence in Dressed to Kill runs several minutes with almost no dialogue, following a woman and a strange man through the galleries using only glances and footsteps.',
    "The voyeur's point of view: Blow Out opens with a B horror film within the film, the camera adopting the point of view of a killer peering through dormitory windows, parodying the slasher genre itself.",
  ],
  techniques: [
    {
      id: 'split-screen',
      note: 'A familiar tool from Sisters and Carrie to Dressed to Kill: two halves of the frame let the audience see the watcher and the watched at the same time.',
    },
    {
      id: 'split-diopter',
      note: 'Perhaps the director most associated with the split diopter: two widely separated planes held in focus at once, creating unnatural depth and tension between foreground and background.',
    },
    {
      id: 'arc-shot',
      note: 'The camera circling around characters, from the dancing couple in Carrie to the multiple 360-degree pans in the studio in Blow Out.',
    },
    {
      id: 'slow-motion',
      note: 'Slow motion to draw out the climax, as at the prom in Carrie and in the shootout on the station steps in The Untouchables.',
    },
    {
      id: 'long-take',
      note: 'The showpiece long take: Snake Eyes opens with a shot lasting several minutes that follows its protagonist through a casino and arena, with the cuts carefully hidden.',
    },
    {
      id: 'point-of-view',
      note: "The stalker's point of view, as in the film-within-a-film that opens Blow Out, puts the audience in the position of an accomplice to the voyeur.",
    },
  ],
  keyFilms: [
    {
      film: 'Sisters',
      year: 1972,
      note: 'Music: Bernard Herrmann. Split screen becomes a primary storytelling tool for the first time, opening his public dialogue with Hitchcock.',
    },
    {
      film: 'Carrie',
      year: 1976,
      note: 'Cinematography: Mario Tosi. A Stephen King adaptation; the prom with slow motion, a spinning camera and split screen as Carrie takes her revenge.',
    },
    {
      film: 'Dressed to Kill',
      year: 1980,
      note: 'Cinematography: Ralf D. Bode. The wordless museum sequence and overlapping layers of voyeurism.',
    },
    {
      film: 'Blow Out',
      year: 1981,
      note: 'Cinematography: Vilmos Zsigmond. A sound man reconstructs a crime from audio tape; the 360-degree pan in the studio and the finale beneath fireworks.',
    },
    {
      film: 'Scarface',
      year: 1983,
      note: 'Cinematography: John A. Alonzo. The story of a Miami drug lord in an excessive style, with color and violence pushed to the extreme.',
    },
    {
      film: 'The Untouchables',
      year: 1987,
      note: 'Cinematography: Stephen H. Burum. The slow-motion train station sequence recalls the Odessa Steps in Battleship Potemkin.',
    },
    {
      film: 'Mission: Impossible',
      year: 1996,
      note: 'Cinematography: Stephen H. Burum. The near-silent break-in to the CIA computer vault at Langley, with Tom Cruise suspended on cables.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    { title: 'De Palma', author: 'Noah Baumbach & Jake Paltrow', year: 2015, kind: 'film' },
    { title: 'The De Palma Cut', author: 'Laurent Bouzereau', year: 1988, kind: 'book' },
    { title: 'Brian De Palma', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Brian_De_Palma' },
  ],
} satisfies Person;
