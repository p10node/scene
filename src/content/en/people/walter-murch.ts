import type { Person } from '../../types';

export default {
  id: 'walter-murch',
  name: 'Walter Murch',
  roles: ['editor'],
  born: 1943,
  country: 'United States',
  tagline: 'Picture and sound edited as a single whole: the cut placed on the rhythm of a blink, the sound placed on the rhythm of the mind.',
  summary:
    'Walter Murch (born 1943 in New York) studied film at the University of Southern California alongside George Lucas, co-wrote THX 1138 (1971) and did the sound for American Graffiti (1973). He was a post-production pillar of the [[new-hollywood|New Hollywood]] generation around Francis Ford Coppola: sound for The Godfather (1972), editing and sound for The Conversation (1974), and sound design for Apocalypse Now (1979), often said to be the first film to credit the position of sound designer.\n\nWith The English Patient (1996), he became the first person to win Oscars for both editing and sound mixing on the same film, and it was also the first digitally edited film to win the editing award. He cut Cold Mountain (2003) on Final Cut Pro, a milestone for low-cost editing software in Hollywood. He also re-edited Touch of Evil according to the long memo [[orson-welles|Orson Welles]] had sent to Universal.\n\nHis book In the Blink of an Eye (1995), with its rule of six and its theory of the blink as a natural [[standard-cut|cut]], is a bedside book of the editing profession; his conversations with novelist Michael Ondaatje were published as The Conversations (2002). Murch also directed Return to Oz (1985), the only feature he has directed.',
  signature: [
    'Sound as psychological rhythm: in The Godfather (1972), the screech of an elevated train rises offscreen as Michael sits in the restaurant preparing to shoot, growing louder like the turmoil in his head just before he stands up and fires.',
    "Sound linking images: Apocalypse Now (1979) opens with the beat of helicopter rotors melting into the ceiling fan in a Saigon hotel room, Willard's face superimposed over a jungle burning with napalm.",
    'A tape that changes meaning: The Conversation (1974) replays a recording many times, the layers of noise gradually stripped away, so the meaning of a line shifts with the way the protagonist hears it.',
    'Worldizing: sound is played through speakers in a real space and re-recorded, as with the radio in American Graffiti (1973), so it echoes and breaks up exactly as it would when heard from a passing car.',
    'The rule of six: when forced to choose, Murch puts emotion above story, story above rhythm, and only then eye trace, the two-dimensional plane of the screen and three-dimensional space; a cut that is emotionally right can be allowed to break continuity.',
    'Cutting on the blink: he places the cut at the moment a thought has just closed, when viewers and actors tend to blink, so the cut coincides with the rhythm of thinking.',
  ],
  techniques: [
    {
      id: 'sound-bridge',
      note: 'Sound leads in or carries over a cut to link two spaces, like the helicopter turning into a ceiling fan in Apocalypse Now.',
    },
    {
      id: 'offscreen-sound',
      note: "The unseen train in the restaurant scene of The Godfather turns offscreen sound into Michael's inner state.",
    },
    {
      id: 'diegetic-sound',
      note: 'Worldizing gives diegetic sound the texture of a real space, like the radio music playing from the cars in American Graffiti.',
    },
    {
      id: 'superimposition',
      note: "The opening of Apocalypse Now superimposes Willard's face, a ceiling fan and a burning jungle into a state of delirium.",
    },
    {
      id: 'standard-cut',
      note: 'The blink theory and the rule of six in In the Blink of an Eye are among the most thorough explanations of why a cut works.',
    },
    {
      id: 'continuity-editing',
      note: 'He ranks spatial continuity at the bottom of his priorities, ready to sacrifice it if a cut better serves emotion and story.',
    },
  ],
  keyFilms: [
    {
      film: 'American Graffiti',
      year: 1973,
      director: 'George Lucas',
      note: 'Sound. A nearly continuous radio soundtrack playing from the cars, worldized so it belongs to the space of each scene.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      note: 'Post-production sound; the offscreen train in the restaurant scene is one of the most frequently cited examples of subjective sound.',
    },
    {
      film: 'The Conversation',
      year: 1974,
      director: 'Francis Ford Coppola',
      note: 'Editing and sound; the story of a surveillance expert, where sound is both subject and evidence.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      note: 'Sound design and part of the editing; Oscar for Best Sound. The 70mm release with multichannel surround sound paved the way for the 5.1 standard.',
    },
    {
      film: 'The English Patient',
      year: 1996,
      director: 'Anthony Minghella',
      note: 'Two Oscars, for editing and sound mixing; the flashback structure weaving together several layers of time was cut on an Avid system.',
    },
    {
      film: 'Cold Mountain',
      year: 2003,
      director: 'Anthony Minghella',
      note: 'Oscar nomination for editing; cut on Final Cut Pro, proving that low-cost editing software could handle a major Hollywood film.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      director: 'Orson Welles',
      note: "The 1998 re-edit following Welles's memo, removing the titles and music laid over the opening shot so the scene's own sound leads the way.",
    },
  ],
  schools: ['new-hollywood'],
  references: [
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book' },
    {
      title: 'The Conversations: Walter Murch and the Art of Editing Film',
      author: 'Michael Ondaatje',
      year: 2002,
      kind: 'book',
    },
    {
      title: 'Behind the Seen',
      author: 'Charles Koppelman',
      year: 2005,
      kind: 'book',
      note: 'Follows Murch as he edits Cold Mountain on Final Cut Pro.',
    },
    { title: 'Walter Murch', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Walter_Murch' },
  ],
} satisfies Person;
