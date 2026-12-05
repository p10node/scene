import type { Person } from '../../types';

export default {
  id: 'paul-thomas-anderson',
  name: 'Paul Thomas Anderson',
  roles: ['director'],
  born: 1970,
  country: 'United States',
  tagline: 'A Steadicam that rushes after an entire ensemble, then stops dead before a single face and holds it uncomfortably long.',
  summary:
    "Paul Thomas Anderson grew up in the San Fernando Valley, California, and emerged in the mid-1990s with Hard Eight (1996) and Boogie Nights (1997). His first two films show him learning directly from the [[new-hollywood|New Hollywood]] generation: [[long-take|long takes]] on [[steadicam|Steadicam]] weaving through crowds in the manner of [[martin-scorsese|Martin Scorsese]], large ensembles and interwoven storylines in the manner of Robert Altman, pop songs driving the pace of scenes. Magnolia (1999) pushed this approach to its limit: more than three hours long, with many lives in the Valley running in parallel and the camera constantly pushing in on characters' faces to music by Jon Brion and Aimee Mann.\n\nWith There Will Be Blood (2007), his style changed direction. The camera became slower and stiller, wide frames set people against the landscape, Jonny Greenwood's music replaced pop songs, and the opening of the film has almost no dialogue. Robert Elswit, who shot his films from Hard Eight to Inherent Vice (2014) except for The Master, won the Oscar for cinematography for it. The Master (2012) was shot by Mihai Mălaimare Jr., largely on 65mm film, but put the weight of the large format into close-ups of faces rather than landscapes.\n\nAnderson has stayed loyal to film in the digital age and increasingly handles the cinematography himself: Phantom Thread (2017) credits no director of photography, Licorice Pizza (2021) credits him as co-cinematographer with Michael Bauman, and One Battle After Another (2025) was shot in VistaVision with Bauman behind the camera. What unites every period is respect for performance: the camera moves to follow the actors' energy, then stops completely when a face is strong enough to hold the whole scene.",
  signature: [
    'The Steadicam shot that introduces a whole world: Boogie Nights opens with an unbroken shot that descends from a sign to the street and then enters a nightclub, introducing the main characters one by one before the first cut.',
    "Pushing in with the music: in Magnolia, slow, steady dolly-ins move toward characters' faces as the music swells, turning the climaxes of several storylines into a shared rhythm.",
    "A wordless opening: There Will Be Blood begins with about fifteen minutes almost without dialogue, only the sound of picks, breathing and Jonny Greenwood's music, letting Daniel Plainview's body tell the story.",
    "Light and color as emotional states: Punch-Drunk Love (2002) uses anamorphic lenses with streaks of flare cutting across the frame, washes of color filling the image and abstract interludes by the artist Jeremy Blake to convey Barry Egan's anxiety.",
    'Large format for faces: The Master was shot mostly on 65mm but kept a 1.85:1 ratio, devoting the detail of large-format film to the face-to-face close-ups between Freddie Quell and Lancaster Dodd.',
    'Running with the characters: Licorice Pizza repeatedly uses long tracking shots following Gary and Alana as they run through the streets, preserving the full energy of youth instead of breaking it into pieces.',
  ],
  techniques: [
    {
      id: 'steadicam',
      note: 'Steadicam for long takes weaving through crowds in Boogie Nights and Magnolia, linking many characters in one continuous movement.',
    },
    {
      id: 'long-take',
      note: 'He prefers to hold scenes in a single shot, especially early in his career, to give actors continuous space and time.',
    },
    {
      id: 'dolly-in',
      note: 'The slow push-in on a face is a familiar move in Magnolia, often synced to the score to build emotion.',
    },
    {
      id: 'anamorphic-lens',
      note: "Punch-Drunk Love exploits the horizontal flares and characteristic distortion of anamorphic lenses as part of the character's psychology.",
    },
    {
      id: 'lens-flare',
      note: "The flares in Punch-Drunk Love are kept deliberately, like the protagonist's dizzy spells.",
    },
    {
      id: 'close-up',
      note: "The Master builds an entire interrogation sequence from alternating close-ups, so every blink of Joaquin Phoenix's eyes becomes an event.",
    },
    {
      id: 'tracking-shot',
      note: 'From the nightclub corridors of Boogie Nights to the street runs of Licorice Pizza, the camera travels with the characters instead of waiting for them.',
    },
  ],
  keyFilms: [
    {
      film: 'Boogie Nights',
      year: 1997,
      note: 'Cinematography: Robert Elswit. The opening Steadicam shot in the nightclub and an epic structure about the adult film industry in the Valley in the late 1970s.',
    },
    {
      film: 'Magnolia',
      year: 1999,
      note: 'Cinematography: Robert Elswit. An ensemble film of more than three hours, dolly-ins timed to music and the rain of frogs at the end.',
    },
    {
      film: 'Punch-Drunk Love',
      year: 2002,
      note: "Cinematography: Robert Elswit. A romantic comedy that uses color, anamorphic flares and pent-up sound to convey the character's inner panic.",
    },
    {
      film: 'There Will Be Blood',
      year: 2007,
      note: "Cinematography: Robert Elswit, Oscar for cinematography. Desert landscapes, a burning oil derrick and Jonny Greenwood's score.",
    },
    {
      film: 'The Master',
      year: 2012,
      note: 'Cinematography: Mihai Mălaimare Jr. Shot largely on 65mm film, with the weight of the format concentrated in face-to-face close-ups.',
    },
    {
      film: 'Phantom Thread',
      year: 2017,
      note: 'No credited director of photography; Anderson and his crew handled it themselves. Soft light, 35mm grain and the unhurried rhythm of a 1950s London fashion house.',
    },
  ],
  schools: [],
  references: [
    { title: 'Paul Thomas Anderson: Masterworks', author: 'Adam Nayman', year: 2020, kind: 'book' },
    { title: 'Paul Thomas Anderson', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Paul_Thomas_Anderson' },
    { title: 'There Will Be Blood', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/There_Will_Be_Blood' },
  ],
} satisfies Person;
