import type { Person } from '../../types';

export default {
  id: 'christopher-nolan',
  name: 'Christopher Nolan',
  roles: ['director'],
  born: 1970,
  country: 'United Kingdom / United States',
  tagline: 'A director who treats time as something to cut, reverse and layer, then shoots it all on large-format IMAX film.',
  summary:
    'Christopher Nolan is a rare case in twenty-first-century cinema: big budgets, mass audiences, and yet narrative structure is the most experimental part of his films. From Memento (2000), told backwards in segments, to Dunkirk (2017), which braids together timelines lasting a week, a day and an hour, he treats the order and speed of time as raw material for the edit rather than a given. His main tool is [[cross-cutting]]: several lines of action running at once, bound by music and sound into a single escalating rhythm.\n\nVisually, Nolan stays loyal to celluloid and large formats. The Dark Knight (2008) was the first major feature to shoot some sequences with IMAX 65mm cameras; from Interstellar (2014) on he has worked with cinematographer [[hoyte-van-hoytema|Hoyte van Hoytema]] and pushed the share of IMAX footage ever higher. He prefers to do things for real in front of the lens: the rotating hallway in Inception is an actual revolving set, and the semi truck in The Dark Knight was really flipped on a Chicago street.\n\nCritics often fault his films as cold and heavy on expository dialogue. But few deny that he has kept a place for film stock, the giant screen and nonlinear storytelling in the middle of mainstream commercial cinema.',
  signature: [
    'Time structure as plot: Memento interleaves two lines, a color line that moves backwards scene by scene and a black-and-white line that moves forward, meeting at the end of the film; Dunkirk braids three timelines, a week on the beach, a day at sea, an hour in the air.',
    "Escalating cross-cutting: the climax of Inception cuts between dream levels, each running slower than the one above, so the van's fall off the bridge on the first level stretches across the entire sequence.",
    'IMAX 65mm for narrative features: from roughly half an hour of IMAX footage in The Dark Knight to Oppenheimer, shot entirely on large-format film, including 65mm black-and-white stock that Kodak manufactured for IMAX cameras for the first time.',
    'In-camera effects: the rotating hotel corridor in Inception, the truck flip in The Dark Knight, and a real Boeing 747 crashing into a hangar in Tenet instead of miniatures or computer-generated imagery.',
    "Sound as a countdown clock: Hans Zimmer's score for Dunkirk is built on a ticking watch and the Shepard tone, an illusion of pitch that seems to rise endlessly, keeping the pressure on across all three timelines.",
  ],
  techniques: [
    {
      id: 'cross-cutting',
      note: 'The backbone of most of his films: several spatial and temporal lines run in parallel and converge at the climax, like the dream levels of Inception or the land, sea and air of Dunkirk.',
    },
    {
      id: 'aspect-ratio',
      note: 'Changes aspect ratio within the film: IMAX scenes open up to 1.43:1 on IMAX screens while the rest play in a wider format. The frame growing taller signals a large-scale sequence.',
    },
    {
      id: 'reverse-motion',
      note: 'Memento opens with a shot run in reverse, a Polaroid fading instead of developing. Tenet builds its entire action concept on people and objects moving backwards in the same frame as people moving forward.',
    },
    {
      id: 'black-and-white',
      note: 'Uses black and white to separate narrative lines: the forward-moving line in Memento, and the line centered on Lewis Strauss in Oppenheimer.',
    },
    {
      id: 'aerial-shot',
      note: 'Dunkirk mounted IMAX cameras on real aircraft to film dogfights over the Channel, keeping the actual horizon and water in frame instead of a greenscreen.',
    },
    {
      id: 'handheld',
      note: 'With Hoyte van Hoytema he put IMAX cameras on the shoulder for the spacecraft interiors in Interstellar and on the beach in Dunkirk, something rarely done before because the cameras are heavy and loud.',
    },
  ],
  keyFilms: [
    {
      film: 'Memento',
      year: 2000,
      director: 'Christopher Nolan',
      note: "Told backwards to mirror the protagonist's short-term memory loss: the audience lacks information about what just happened, just as he does. Cinematography: Wally Pfister.",
    },
    {
      film: 'The Dark Knight',
      year: 2008,
      director: 'Christopher Nolan',
      note: 'The first time a major feature shot several sequences with IMAX cameras, opening with the bank heist. Cinematography: Wally Pfister.',
    },
    {
      film: 'Inception',
      year: 2010,
      director: 'Christopher Nolan',
      note: 'Cross-cuts across several dream levels where time runs at different speeds; the fight in the rotating hallway was shot on a real revolving set.',
    },
    {
      film: 'Interstellar',
      year: 2014,
      director: 'Christopher Nolan',
      note: 'His first film with Hoyte van Hoytema. Space imagery was projected onto large screens outside the spacecraft windows right on set instead of greenscreen, so real light fell on the actors.',
    },
    {
      film: 'Dunkirk',
      year: 2017,
      director: 'Christopher Nolan',
      note: 'Three timelines, very little dialogue, shot largely on IMAX 65mm. Editing: Lee Smith.',
    },
    {
      film: 'Oppenheimer',
      year: 2023,
      director: 'Christopher Nolan',
      note: "The color line follows Oppenheimer's subjective point of view, the black-and-white line follows Strauss; the IMAX frame is used for facial close-ups as much as for wide shots. Editing: Jennifer Lame.",
    },
  ],
  schools: [],
  references: [
    {
      title: 'The Nolan Variations: The Movies, Mysteries, and Marvels of Christopher Nolan',
      author: 'Tom Shone',
      year: 2020,
      kind: 'book',
    },
    {
      title: 'Side by Side',
      author: 'Christopher Kenneally',
      year: 2012,
      kind: 'film',
      note: 'Documentary about the shift from film to digital; Nolan is one of the voices defending celluloid.',
    },
    { title: 'Christopher Nolan', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Christopher_Nolan' },
  ],
} satisfies Person;
