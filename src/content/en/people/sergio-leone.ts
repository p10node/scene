import type { Person } from '../../types';

export default {
  id: 'sergio-leone',
  name: 'Sergio Leone',
  roles: ['director'],
  born: 1929,
  died: 1989,
  country: 'Italy',
  tagline: "Stretched the moment before the gunshot: vast desert wides cut straight to extreme close-ups of eyes, with Morricone's music rising in place of dialogue.",
  summary:
    "Sergio Leone, the son of an Italian silent film director, learned his craft through years as an assistant director on Italian productions and Hollywood films shot in Rome, then turned the American western into the distinct language of the spaghetti western. A Fistful of Dollars (1964), an unauthorized remake of [[akira-kurosawa|Akira Kurosawa]]'s Yojimbo that led to a lawsuit, made Clint Eastwood a star and launched the “Dollars” trilogy, shot in Spain and Italy.\n\nLeone's visual thinking rests on extreme contrasts in shot size: [[extreme-wide-shot|extreme wide shots]] on the Techniscope widescreen format cut straight to [[extreme-close-up|extreme close-ups]] of narrowed eyes, a bead of sweat on a brow, a hand hovering over a holster. He drew out the waiting until it became ritual: a gunfight can occupy several minutes of screen time while the actual action takes place in an instant.\n\nEnnio Morricone's music does not merely accompany the image but leads it. For Once Upon a Time in the West (1968), the score was composed in advance and played on set so the actors could move to its rhythm, with each character given a [[leitmotif|musical theme]] of their own. His final film, Once Upon a Time in America (1984), expanded that approach into an epic of memory spanning several decades. From [[quentin-tarantino|Quentin Tarantino]] to Asian action cinema, Leone's drawn-out standoffs and close-ups of eyes have become common grammar.",
  signature: [
    'Wide shot cut to extreme close-up: The Good, the Bad and the Ugly repeatedly jumps from wide shots of the desert or a cemetery to extreme close-ups of eyes, skipping the intermediate shot sizes to create a visual shock.',
    "The three-way duel: the standoff in Sad Hill cemetery at the end of The Good, the Bad and the Ugly cuts at an ever-faster pace between three faces, three hands and three guns while Morricone's The Trio builds to its climax.",
    'Waiting as ritual: at the opening of Once Upon a Time in the West, three gunmen wait for a train at a station for about ten minutes almost without a word, with only the creak of a windmill, water dripping onto a hat and a fly buzzing around a face.',
    'Revelation through camera movement: in Once Upon a Time in the West, after the massacre of the McBain family, the camera circles behind a gunman and then moves in on the face of Henry Fonda, a star used to playing good guys, so the audience realizes who the killer is.',
    "A crane that opens up a whole world: as Jill arrives at Flagstone station in Once Upon a Time in the West, the camera cranes up over the station roof to reveal an entire town under construction while Morricone's theme swells.",
    'Sound that links time: Once Upon a Time in America lets a telephone keep ringing across several scenes and different points in time before someone answers.',
  ],
  techniques: [
    {
      id: 'extreme-close-up',
      note: 'Extreme close-ups of eyes or a finger on a trigger fill the full width of the widescreen frame during gunfights.',
    },
    {
      id: 'extreme-wide-shot',
      note: 'Wide shots of the Almería desert or Monument Valley make people tiny against the landscape, as a counterweight to the extreme close-ups.',
    },
    {
      id: 'aspect-ratio',
      note: 'He shot his westerns in Techniscope, a 2.35:1 widescreen format cheaper than CinemaScope and wide enough to hold a face and the whole horizon in the same frame.',
    },
    {
      id: 'leitmotif',
      note: 'Each character in Once Upon a Time in the West has a Morricone theme; the harmonica tied to the character Harmonica is only explained in the final flashback.',
    },
    {
      id: 'crane-shot',
      note: 'The crane rising over Flagstone station in Once Upon a Time in the West is a classic example of a crane used to open up a world.',
    },
    {
      id: 'arc-shot',
      note: "The camera arcing around a gunman to reveal Henry Fonda's face in Once Upon a Time in the West turns camera movement into a revelation.",
    },
    {
      id: 'diegetic-sound',
      note: 'The opening of Once Upon a Time in the West has almost no score, only amplified sounds from within the scene: the windmill, the dripping water, the fly.',
    },
    {
      id: 'sound-bridge',
      note: 'The telephone ringing through several scenes and points in time in Once Upon a Time in America links memory to the present.',
    },
  ],
  keyFilms: [
    {
      film: 'A Fistful of Dollars',
      year: 1964,
      note: 'Cinematography: Massimo Dallamano. A remake of Yojimbo set in the West that made Clint Eastwood the Man with No Name and launched the spaghetti western wave.',
    },
    {
      film: 'For a Few Dollars More',
      year: 1965,
      note: 'Cinematography: Massimo Dallamano. A musical pocket watch becomes the sound motif that decides the final duel.',
    },
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      note: 'Cinematography: Tonino Delli Colli. A nearly three-hour epic set in the American Civil War, ending with the three-way duel in Sad Hill cemetery.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      note: "Cinematography: Tonino Delli Colli. Morricone's score composed before shooting, the opening at the station and Henry Fonda cast as the villain.",
    },
    {
      film: 'Once Upon a Time in America',
      year: 1984,
      note: 'Cinematography: Tonino Delli Colli. A gangster epic set in New York across several decades with a layered flashback structure; the original US release was cut down and rearranged in chronological order.',
    },
  ],
  schools: [],
  references: [
    { title: 'Sergio Leone: Something to Do with Death', author: 'Christopher Frayling', year: 2000, kind: 'book' },
    {
      title: 'Spaghetti Westerns: Cowboys and Europeans from Karl May to Sergio Leone',
      author: 'Christopher Frayling',
      year: 1981,
      kind: 'book',
    },
    { title: 'Sergio Leone', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Sergio_Leone' },
  ],
} satisfies Person;
