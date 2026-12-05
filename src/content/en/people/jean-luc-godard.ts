import type { Person } from '../../types';

export default {
  id: 'jean-luc-godard',
  name: 'Jean-Luc Godard',
  roles: ['director'],
  born: 1930,
  died: 2022,
  country: 'France, Switzerland',
  tagline: 'Broke the rules of classical editing right at the cutting table: jump cuts mid-line, characters looking into the camera, music cut off midway.',
  summary:
    "Jean-Luc Godard wrote criticism for Cahiers du cinéma before picking up a camera, and his Breathless (1960) became the visual manifesto of the [[french-new-wave|French New Wave]]. With cinematographer [[raoul-coutard|Raoul Coutard]], he shot in the streets of Paris with a handheld camera and available light, pushed Coutard in a wheelchair to get tracking shots, and then in the editing room cut chunks out of the middle of shots rather than dropping whole scenes. Those [[jump-cut|jump cuts]], often said to have come about partly because the first cut ran too long, turned rupture into a style.\n\nGodard thought like a critic with a camera: each film tells a story while also commenting on how cinema tells stories. Characters [[direct-address|speak straight into the lens]], title cards interrupt scenes, music swells and then cuts out, and blocks of primary red, blue and yellow cover walls, clothes and cars. He does not hide the filmmaking apparatus but exposes it so the audience stays aware that they are watching something constructed, an approach often compared to Brecht's alienation effect in theater.\n\nFrom the late 1960s, Godard left the commercial system to make political films as part of a collective, then turned to video and essays in images such as Histoire(s) du cinéma (1988–1998). As late as Goodbye to Language (2014) he was still experimenting, this time with 3D. Much of what later independent cinema treated as freedom, from jump cuts in music videos to characters breaking the fourth wall, has a precedent in his films.",
  signature: [
    "Jump cuts within a scene: in Breathless, as Michel drives and talks to Patricia beside him, shots of the back of her head jump repeatedly across different moments while his voice continues, shattering classical editing's illusion of continuous time.",
    'Looking straight into the lens: at the very start of Breathless, Michel turns to address the audience while driving; in Pierrot le Fou, Ferdinand turns to talk to the viewer and Marianne asks who he is talking to.',
    "Fractured sound: Michel Legrand's music in Vivre sa vie keeps starting up and then cutting off mid-phrase; in Band of Outsiders, three characters in a café agree to keep a minute of silence and the film's entire soundtrack disappears with them, though the actual silence lasts only about 36 seconds.",
    'Backs to the camera: the opening scene of Vivre sa vie keeps the camera behind Nana and Paul at the bar for their whole conversation, their faces only glimpsed in the mirror in front of them.',
    'The tracking shot as satire: in Week End, the camera tracks slowly sideways along a traffic jam for several minutes, past honking horns, quarrels and overturned cars, until it reaches the bloody accident at the head of the line.',
    'Color as painted blocks: Contempt and Pierrot le Fou use saturated red, blue and yellow on clothes, walls, doors and cars, detaching color from its descriptive function so it becomes a formal signal.',
  ],
  techniques: [
    {
      id: 'jump-cut',
      note: 'Turned the jump cut from a continuity error into a style in Breathless: cutting out the middle of a continuous shot so time lurches forward without a change of angle.',
    },
    {
      id: 'direct-address',
      note: 'Characters speak to the audience, recite slogans or answer interview questions in front of the lens in Pierrot le Fou, Masculin Féminin and 2 or 3 Things I Know About Her.',
    },
    {
      id: 'handheld',
      note: 'Coutard carried a light but noisy Éclair Cameflex through the streets of Paris in Breathless, so most of the dialogue had to be dubbed afterward; the shake was the price of reportage-like immediacy.',
    },
    {
      id: 'tracking-shot',
      note: 'From the wheelchair carrying Coutard in Breathless to the long lateral tracks along the traffic jam in Week End and along the supermarket checkouts in Tout Va Bien (1972).',
    },
    {
      id: 'long-take',
      note: 'The apartment quarrel in Contempt runs about half an hour; the camera follows the couple from room to room, at one point panning back and forth between the two as they sit on either side of a lamp.',
    },
    {
      id: 'natural-light',
      note: 'He favored available light and fast film stock, even in the nearly half-hour hotel room sequence in Breathless; Coutard later became known for bouncing lights off the ceiling to imitate natural light.',
    },
    {
      id: 'silence',
      note: 'The “minute of silence” in Band of Outsiders, which actually lasts about 36 seconds, strips away all sound, including ambience, turning a pause into a deliberate sound edit.',
    },
  ],
  keyFilms: [
    {
      film: 'Breathless',
      year: 1960,
      note: 'Cinematography: Raoul Coutard. Handheld camera, available light, post-dubbed dialogue and jump cuts made it the emblem of the New Wave.',
    },
    {
      film: 'Vivre sa vie',
      year: 1962,
      note: "Cinematography: Raoul Coutard. Twelve short tableaux about a young woman drifting into prostitution, with restrained staging and the scene of Nana weeping at Dreyer's The Passion of Joan of Arc.",
    },
    {
      film: 'Contempt',
      year: 1963,
      note: 'Cinematography: Raoul Coutard. Widescreen, saturated color, Fritz Lang playing himself; the nearly half-hour apartment sequence dissects a marriage falling apart.',
    },
    {
      film: 'Pierrot le Fou',
      year: 1965,
      note: 'Cinematography: Raoul Coutard. Primary colors, characters addressing the audience and a structure that splinters between crime film, musical and essay.',
    },
    {
      film: 'Week End',
      year: 1967,
      note: 'Cinematography: Raoul Coutard. The tracking shot along the traffic jam and an apocalyptic vision of consumer society, ending with a title card declaring the end of cinema.',
    },
    {
      film: 'Histoire(s) du cinéma',
      year: 1998,
      note: 'An eight-part video essay series made between 1988 and 1998, layering images, text and sound from hundreds of films to rewrite film history through images themselves.',
    },
    {
      film: 'Goodbye to Language',
      year: 2014,
      note: 'A 3D film with shots that split apart: the two lenses diverge so each eye sees a different image before they merge again; winner of the Jury Prize at Cannes.',
    },
  ],
  schools: ['french-new-wave'],
  references: [
    { title: 'Everything Is Cinema: The Working Life of Jean-Luc Godard', author: 'Richard Brody', year: 2008, kind: 'book' },
    {
      title: 'Godard on Godard',
      author: 'Jean-Luc Godard (ed. Tom Milne)',
      year: 1972,
      kind: 'book',
      note: "A collection of Godard's criticism and interviews from his Cahiers du cinéma years.",
    },
    { title: 'Jean-Luc Godard', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Jean-Luc_Godard' },
  ],
} satisfies Person;
