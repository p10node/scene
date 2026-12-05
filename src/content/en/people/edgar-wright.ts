import type { Person } from '../../types';

export default {
  id: 'edgar-wright',
  name: 'Edgar Wright',
  roles: ['director'],
  born: 1974,
  country: 'United Kingdom',
  tagline: 'Visual comedy: cuts as fast as gunshots, whip pans snapping on the drum hit, every movement locked to the beat.',
  summary:
    "Edgar Wright (born 1974 in Poole, England) came from British television: the sitcom Spaced (1999–2001), written by Simon Pegg and Jessica Hynes and directed by him, brought the language of action and horror films to the most mundane situations of two flatmates in London. The Three Flavours Cornetto trilogy of Shaun of the Dead (2004), Hot Fuzz (2007) and The World's End (2013) expanded that formula: an American genre (zombies, buddy-cop action, science fiction) dropped into a small, familiar English setting.\n\nWright is one of the few comedy directors who tells jokes with the camera and the editing bench themselves. A trivial action like pouring a pint, opening a door or filling in paperwork is chopped into a string of extremely short close [[insert-shot|insert shots]] with exaggerated sound effects; [[whip-pan|whip pans]] and [[crash-zoom|crash zooms]] link scenes in place of conventional transitions; details are planted early and paid off right on time. Tony Zhou analyzed this approach in the Every Frame a Painting video Edgar Wright - How to Do Visual Comedy (2014), contrasting it with many American comedies that rely mostly on actors improvising in a static frame.\n\nFrom Scott Pilgrim vs. the World (2010) on, he has worked with cinematographer Bill Pope and editor Paul Machliss. Baby Driver (2017) takes the musical idea as far as it can go: car chases, gunshots, even the characters' footsteps are choreographed to the songs Baby hears in his earbuds, so [[diegetic-sound|diegetic sound]] doubles as the cutting rhythm; Machliss edited on set to check the sync. Last Night in Soho (2021), shot with Chung Chung-hoon, moves into psychological horror with [[mirror-shot|mirror]] tricks and the red and blue neon of 1960s Soho.",
  signature: [
    "High-speed close-up montages: everyday actions chopped into a few sub-second inserts with whooshing sound, like Nicholas Angel's transfer and check-in sequences in Hot Fuzz.",
    'Repetition with variation: Shaun of the Dead uses the same long take twice as Shaun walks to the corner shop; the second time the neighborhood is full of zombies and he fails to notice.',
    'Staging to music: the opening credits of Baby Driver are a long take following Baby on a coffee run, every step matched to Harlem Shuffle, the lyrics appearing as graffiti on the street walls.',
    'Whip pans and crash zooms as punctuation: the camera snaps or zooms straight into a character with a sound effect, used like an exclamation mark in a joke.',
    'Comic-book imagery: Scott Pilgrim vs. the World splits the frame and inserts onomatopoeic text and video-game effects right within the shot.',
    "Mirror tricks: Last Night in Soho has Eloise and Sandie swap places through mirrors and in a dance partner's arms during the Café de Paris dance scene, much of it staged practically on set.",
  ],
  techniques: [
    {
      id: 'insert-shot',
      note: 'Ultra-short close inserts of trivial actions are his number one signature, turning tedium into comic rhythm.',
    },
    {
      id: 'whip-pan',
      note: 'Whip pans link two spaces or two moments in time, often with a whoosh, in place of a cut or a dissolve.',
    },
    {
      id: 'crash-zoom',
      note: "Crash zooms into a character's face, borrowed from action and martial arts films, used for emphasis and for laughs.",
    },
    {
      id: 'long-take',
      note: 'The long take to the shop in Shaun of the Dead and the coffee run in Baby Driver show he knows when to stop cutting.',
    },
    {
      id: 'diegetic-sound',
      note: "In Baby Driver, music playing from Baby's earbuds is both diegetic sound and a rhythmic map for the performances and the edit.",
    },
    {
      id: 'split-screen',
      note: 'Scott Pilgrim vs. the World splits the screen like comic-book panels to show several reactions at once.',
    },
    {
      id: 'mirror-shot',
      note: 'Last Night in Soho uses mirrors to connect two characters in two eras, turning the reflection into a doorway between present and past.',
    },
  ],
  keyFilms: [
    {
      film: 'Shaun of the Dead',
      year: 2004,
      note: 'Cinematography: David M. Dunlap. Editing: Chris Dickens. A zombie comedy in London with a repeated long take and setups that pay off with precision.',
    },
    {
      film: 'Hot Fuzz',
      year: 2007,
      note: 'Cinematography: Jess Hall. Editing: Chris Dickens. The language of American action cinema, with crash zooms, slow motion and rapid-fire close-ups, applied to an English village.',
    },
    {
      film: 'Scott Pilgrim vs. the World',
      year: 2010,
      note: 'Cinematography: Bill Pope. Comics and video games become grammar: split frames, onomatopoeic text, fights staged like game levels.',
    },
    {
      film: "The World's End",
      year: 2013,
      note: 'Cinematography: Bill Pope. A twelve-pub crawl turns into a robot invasion movie, closing the Cornetto trilogy.',
    },
    {
      film: 'Baby Driver',
      year: 2017,
      note: 'Cinematography: Bill Pope. Editing: Paul Machliss and Jonathan Amos. Action choreographed to music, Oscar-nominated for Best Film Editing.',
    },
    {
      film: 'Last Night in Soho',
      year: 2021,
      note: 'Cinematography: Chung Chung-hoon. Mirrors, red and blue neon, and two eras layered over each other in Soho.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'Edgar Wright - How to Do Visual Comedy',
      author: 'Tony Zhou',
      year: 2014,
      kind: 'video',
      note: 'Every Frame a Painting video on how Wright gets laughs through framing and cutting.',
    },
    { title: 'Edgar Wright', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Edgar_Wright' },
    { title: 'Baby Driver', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Baby_Driver' },
  ],
} satisfies Person;
