import type { Person } from '../../types';

export default {
  id: 'thelma-schoonmaker',
  name: 'Thelma Schoonmaker',
  roles: ['editor'],
  born: 1940,
  country: 'United States',
  tagline: 'Cutting to emotional rhythm rather than rules: freeze frames, rapid-fire jump cuts and long takes left whole without a cut.',
  summary:
    "Thelma Schoonmaker (born 1940 in Algiers) met [[martin-scorsese|Martin Scorsese]] in a summer filmmaking course at New York University in the 1960s and edited his first feature, Who's That Knocking at My Door (1967). She edited Woodstock (1970), which earned her an Oscar nomination for editing, but because of union rules she had to wait until Raging Bull (1980) to work with Scorsese again. Since then she has edited every one of his features and won three Academy Awards, for Raging Bull, The Aviator (2004) and The Departed (2006).\n\nSchoonmaker's style serves Scorsese's energy: [[freeze-frame|freeze frames]] with voice-over, rapid-fire [[jump-cut|jump cuts]], frame-rate changes mid-scene, sequences cut to music like music videos. But she is equally known for knowing when not to cut: the Steadicam shot into the Copacabana nightclub in GoodFellas (1990) is left intact, and many dialogue scenes keep long improvised passages whole.\n\nRaging Bull shows most clearly how she uses editing to transform the perception of time: each fight has its own rhythm and cutting pattern, some chopped to pieces, others stretched out in [[slow-motion]] and smoke. She was married to the British director Michael Powell from 1984 until his death in 1990, and has since devoted much effort to restoring and reintroducing the films of Powell and Emeric Pressburger.",
  signature: [
    "Freeze frames with narration: GoodFellas (1990) opens on a freeze frame of Henry Hill's face as his narration begins, and uses freeze frames repeatedly to stop the moments that decide the characters' lives.",
    'A different cut for every fight: the boxing matches in Raging Bull (1980) vary frame rate, shot length and the way sound is joined, so no two fights are alike and the audience feels each punch as the character does.',
    'Knowing when not to cut: the Steadicam shot following Henry and Karen into the Copacabana through the kitchen in GoodFellas is kept in one unbroken run, because the continuity itself expresses the feeling that every door opens for Henry.',
    "The rhythm of panic: Henry's last day in GoodFellas, as he deals drugs while suspecting a helicopter is tailing him, is cut with jump cuts, fast cuts and continuous music so the audience becomes as tense and paranoid as he is.",
    'Split screen: in Woodstock (1970), the enormous mass of 16mm footage was edited into two or three parallel frames, showing the performers on stage and the crowd below at the same time.',
    "The rhythm of excess: The Wolf of Wall Street (2013) uses freeze frames, a character speaking straight to camera and jump cuts to sustain a constant manic rhythm, like the character's own addiction.",
  ],
  techniques: [
    {
      id: 'freeze-frame',
      note: 'Freezes the image while the voice-over continues, as in GoodFellas, so the character can comment on a moment of his own life.',
    },
    {
      id: 'jump-cut',
      note: 'Uses jump cuts to compress time and create instability, from the ending of GoodFellas to The Wolf of Wall Street.',
    },
    {
      id: 'split-screen',
      note: 'Woodstock uses screens split in two or three to present a huge volume of footage and set the stage beside the audience.',
    },
    {
      id: 'slow-motion',
      note: 'Raging Bull inserts slow motion into the fights and into the moments when Jake LaMotta watches other people, turning time into a psychological state.',
    },
    {
      id: 'voice-over',
      note: 'Coordinates character narration with the rhythm of the images, as in GoodFellas and Casino, where the narration of two men interweaves.',
    },
    {
      id: 'montage',
      note: "The color home-movie sequence in Raging Bull sums up Jake's happy years in a string of short images in the middle of a black-and-white film.",
    },
    {
      id: 'cross-cutting',
      note: 'The Departed cross-cuts between the mole inside the police and the undercover cop inside the gang, the two lines gradually colliding.',
    },
  ],
  keyFilms: [
    {
      film: 'Woodstock',
      year: 1970,
      director: 'Michael Wadleigh',
      note: "Oscar nomination for editing. Split screen across the festival's enormous mass of footage; Scorsese also worked on it as assistant director and editor.",
    },
    {
      film: 'Raging Bull',
      year: 1980,
      director: 'Martin Scorsese',
      note: 'Her first Oscar. The fights are cut like nightmares, each with its own rhythm, interspersed with color home movies.',
    },
    {
      film: 'GoodFellas',
      year: 1990,
      director: 'Martin Scorsese',
      note: 'Oscar nomination. Freeze frames, voice-over and a cutting rhythm that accelerates with the addiction, along with the Copacabana Steadicam shot left intact.',
    },
    {
      film: 'Casino',
      year: 1995,
      director: 'Martin Scorsese',
      note: 'Two interweaving narrators, edited like a documentary about how a Las Vegas casino operates.',
    },
    {
      film: 'The Aviator',
      year: 2004,
      director: 'Martin Scorsese',
      note: "Her second Oscar. An epic rhythm across several decades, interspersed with tightly cut passages conveying Howard Hughes's obsessive-compulsive disorder.",
    },
    {
      film: 'The Departed',
      year: 2006,
      director: 'Martin Scorsese',
      note: 'Her third Oscar. Cross-cutting between two double agents, a fast pace and abrupt cuts at moments of violence.',
    },
    {
      film: 'The Irishman',
      year: 2019,
      director: 'Martin Scorsese',
      note: 'Nearly three and a half hours long, with a slower, more somber rhythm than GoodFellas, letting old age and regret gradually take over the story.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    { title: 'Thelma Schoonmaker', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Thelma_Schoonmaker' },
    {
      title: 'The Cutting Edge: The Magic of Movie Editing',
      year: 2004,
      kind: 'film',
      note: 'Documentary about the craft of film editing, featuring an interview with Schoonmaker.',
    },
    {
      title: 'Scorsese on Scorsese',
      author: 'Ian Christie & David Thompson (eds.)',
      kind: 'book',
      note: 'Scorsese talks about the making of each film, including the role of the cutting room.',
    },
  ],
} satisfies Person;
