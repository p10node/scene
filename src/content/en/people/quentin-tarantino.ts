import type { Person } from '../../types';

export default {
  id: 'quentin-tarantino',
  name: 'Quentin Tarantino',
  roles: ['director'],
  born: 1963,
  country: 'United States',
  tagline: 'Edits like a DJ: shots looking up from a car trunk, long dialogue before a storm of violence, chronology shuffled into chapters.',
  summary:
    "Quentin Tarantino learned cinema by watching films, and once worked as a clerk at a video rental store in Manhattan Beach, California. Reservoir Dogs (1992) and Pulp Fiction (1994), winner of the Palme d'Or, made him the defining figure of 1990s American independent cinema: long dialogue, a tone at once comic and brutal, and a nonlinear structure divided into chapters.\n\nTarantino's films are a mosaic of quotations: B movies, Hong Kong martial arts films, samurai films, the spaghetti westerns of [[sergio-leone|Sergio Leone]], the films of [[jean-luc-godard|Godard]]; his production company even borrowed the name of Band of Outsiders (Bande à part) to call itself A Band Apart. Existing songs are chosen as carefully as part of the script, and he often sets catchy tunes against violence in the manner of [[contrapuntal-sound|contrapuntal sound]]. Editor Sally Menke cut every one of his films from Reservoir Dogs to Inglourious Basterds (2009), stretching dialogue scenes until they were taut as a wire.\n\nFrom Kill Bill (2003) onward, he has worked with cinematographer [[robert-richardson|Robert Richardson]] and pushed further and further toward large-format film: The Hateful Eight (2015) was shot in Ultra Panavision 70 with a 2.76:1 aspect ratio and released with a 70mm roadshow version. He is one of Hollywood's most ardent defenders of celluloid and owns the New Beverly Cinema in Los Angeles, which specializes in screening 35mm prints.",
  signature: [
    'The trunk shot: Reservoir Dogs, Pulp Fiction and Jackie Brown all have shots looking up from inside a car trunk, with the characters bending down to peer into the camera as if at a victim or a piece of merchandise.',
    'Long dialogue as a fuse: in the opening chapter of Inglourious Basterds, SS Colonel Hans Landa questions a French farmer around the kitchen table for nearly twenty minutes before a shot is fired, the tension building with every glass of milk and every pipe.',
    "The camera looking away: in Reservoir Dogs, as Mr. Blonde cuts off a policeman's ear to “Stuck in the Middle with You”, the camera pans off to a blank stretch of wall and lets the music and the screams do the rest.",
    'Scrambled time: Pulp Fiction splits into several interwoven stories and ends at an earlier point in time, so a character who dies midway through the film reappears at the end.',
    "Switching formats mid-fight: the battle at the House of Blue Leaves in Kill Bill: Vol. 1 switches to black and white partway through and then to silhouettes against a blue backdrop, both parodying martial arts films and sidestepping the censors' limits on gore.",
    "The split screen: in Kill Bill: Vol. 1, Elle Driver whistles her way down a hospital corridor in one half of the frame while the other half shows the Bride lying in a coma, recalling De Palma's use of the device.",
  ],
  techniques: [
    {
      id: 'trunk-shot',
      note: 'Practically his personal signature: the camera inside a car trunk looking up, the characters lined up and backlit above as if passing judgment on whatever lies inside.',
    },
    {
      id: 'contrapuntal-sound',
      note: 'The catchy 1970s pop song laid over the torture scene in Reservoir Dogs is the most frequently cited example of contrapuntal sound.',
    },
    {
      id: 'split-screen',
      note: 'The Elle Driver hospital scene in Kill Bill: Vol. 1 splits the frame so the suspense comes from the audience seeing both the threat and the victim.',
    },
    {
      id: 'crash-zoom',
      note: 'Crash zooms in the style of 1970s Hong Kong martial arts films and spaghetti westerns in Kill Bill and Django Unchained.',
    },
    {
      id: 'long-take',
      note: 'The long take following the Bride into the House of Blue Leaves in Kill Bill: Vol. 1, floating between floors and picking up several different characters before the fight.',
    },
    {
      id: 'tracking-shot',
      note: 'At the opening of Jackie Brown, the camera tracks sideways alongside Jackie as she stands on an airport moving walkway, recalling the opening of The Graduate.',
    },
    {
      id: 'aspect-ratio',
      note: 'The Hateful Eight uses the ultra-wide 2.76:1 Ultra Panavision 70 format for a story that mostly unfolds inside a single snowbound inn, keeping many characters in the frame at once.',
    },
    {
      id: 'black-and-white',
      note: 'The switch to black and white in the middle of the fight in Kill Bill: Vol. 1 is both a stylistic quotation and a way to tone down the gore.',
    },
  ],
  keyFilms: [
    {
      film: 'Reservoir Dogs',
      year: 1992,
      note: "Cinematography: Andrzej Sekuła. The heist is never shown, only before and after, told through each character's flashbacks.",
    },
    {
      film: 'Pulp Fiction',
      year: 1994,
      note: "Cinematography: Andrzej Sekuła; Editing: Sally Menke. A nonlinear structure, long dialogue and surf rock; winner of the Palme d'Or.",
    },
    {
      film: 'Jackie Brown',
      year: 1997,
      note: 'Cinematography: Guillermo Navarro. The money exchange at the shopping mall is retold from the points of view of several different characters.',
    },
    {
      film: 'Kill Bill: Vol. 1',
      year: 2003,
      note: 'Cinematography: Robert Richardson. An anime sequence, split screen, a fight that switches to black and white and martial arts crash zooms.',
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      note: 'Cinematography: Robert Richardson; Editing: Sally Menke. Five chapters with dialogue scenes stretched into pure suspense.',
    },
    {
      film: 'The Hateful Eight',
      year: 2015,
      note: "Cinematography: Robert Richardson. Ultra Panavision 70 for a story set almost entirely in one room; Ennio Morricone's score won the Oscar.",
    },
    {
      film: 'Once Upon a Time in Hollywood',
      year: 2019,
      note: 'Cinematography: Robert Richardson. Hollywood in 1969 recreated on film, rewriting the history of the Manson murders in the manner of Inglourious Basterds.',
    },
  ],
  schools: [],
  references: [
    { title: 'Quentin Tarantino: Interviews', author: 'Gerald Peary (ed.)', year: 1998, kind: 'book' },
    {
      title: 'Cinema Speculation',
      author: 'Quentin Tarantino',
      year: 2022,
      kind: 'book',
      note: "Tarantino's essays on the 1970s American films that shaped his taste in cinema.",
    },
    { title: 'Quentin Tarantino', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Quentin_Tarantino' },
  ],
} satisfies Person;
