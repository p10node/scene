import type { Person } from '../../types';

export default {
  id: 'wong-kar-wai',
  name: 'Wong Kar-wai',
  roles: ['director'],
  born: 1958,
  country: 'Hong Kong',
  tagline: 'Time smearing in neon light: step printing streaks crowds into blurs, slow motion moves to a waltz, frames squeezed narrow by doorways.',
  summary:
    "Wong Kar-wai was born in Shanghai, moved to Hong Kong with his family at the age of five, studied graphic design and then wrote for television and film before directing As Tears Go By (1988). He belongs to the second generation of the [[hong-kong-new-wave|Hong Kong New Wave]], and from Days of Being Wild (1990) he began long collaborations with cinematographer [[christopher-doyle|Christopher Doyle]] and with production designer and editor William Chang Suk-ping.\n\nWong is famous for shooting without a finished script, writing dialogue on the day and discovering the story during production, which sometimes stretches over years. His images are about mood more than plot: [[step-printing|step printing]] makes crowds flow into streaks of color around a nearly motionless character in Chungking Express, [[slow-motion|slow motion]] is tied to a recurring piece of music in In the Mood for Love, and neon, rain and mirrors turn Hong Kong into a labyrinth of memory.\n\nWong's characters are always counting time, missing appointments and living with a love that has passed; his technique gives that obsession visual form. Happy Together (1997) won him Best Director at Cannes, and In the Mood for Love (2000) regularly appears on lists of the greatest films of all time, with a clear influence on how cinema, music videos and fashion advertising use color, slow motion and music.",
  signature: [
    'Step printing that smears motion: Chungking Express and Fallen Angels were shot at low frame rates with a slow shutter and then printed with each frame repeated, turning movement into a jerky blur, as when a cop drinks coffee at a counter while the crowd rushes past.',
    "Slow motion set to a musical theme: in In the Mood for Love, each time Mrs. Chan and Mr. Chow pass each other on the way to the noodle stall, the film slows down to Shigeru Umebayashi's Yumeji's Theme, repeated like a ritual of longing.",
    'Frames within frames: In the Mood for Love films the two characters through door gaps, window frames and the cracks between cramped rented rooms, as if the audience were spying on them, with the frame squeezed narrow like the gossip closing in around them.',
    "Neon and wide-angle lenses: Fallen Angels and Chungking Express are drenched in the green, red and yellow lights of Hong Kong at night, with many shots taken on wide-angle lenses pressed close to the actors' faces.",
    "Time counted minute by minute: in Days of Being Wild, Yuddy makes Su Lizhen watch a clock with him for one minute before three o'clock on the afternoon of April 16, 1960, and that minute becomes a memory neither can escape.",
    'Narration about expiration dates: Chungking Express and Fallen Angels weave together the inner voices of several characters, full of numbers and dates, like Cop 223 collecting cans of pineapple that expire on May 1 to measure his heartbreak.',
  ],
  techniques: [
    {
      id: 'step-printing',
      note: 'He turned an old optical printing trick into a signature: crowds and lights flowing into streaks in Chungking Express and Fallen Angels.',
    },
    {
      id: 'slow-motion',
      note: 'Slow motion tied to repeated music in In the Mood for Love, drawing out the moments when the two pass each other.',
    },
    {
      id: 'handheld',
      note: 'Doyle shot handheld, sometimes running through crowds with a wide-angle lens, on Chungking Express, a film made quickly while Ashes of Time was still in post-production.',
    },
    {
      id: 'frame-within-frame',
      note: 'Doorframes, windows and narrow corridors in In the Mood for Love and 2046 trap the characters and put the audience in the position of a voyeur.',
    },
    {
      id: 'colored-lighting',
      note: 'Neon and saturated colored light in Fallen Angels, Chungking Express and 2046 give Hong Kong nights a dreamlike atmosphere.',
    },
    {
      id: 'voice-over',
      note: 'The inner voices of multiple narrators in Chungking Express, Fallen Angels and 2046 speak of time, memory and missed encounters.',
    },
    {
      id: 'leitmotif',
      note: "Yumeji's Theme in In the Mood for Love and “California Dreamin'” in Chungking Express are repeated until they become the characters' state of mind.",
    },
  ],
  keyFilms: [
    {
      film: 'Days of Being Wild',
      year: 1990,
      note: 'Cinematography: Christopher Doyle. His first collaboration with Doyle; 1960s Hong Kong, rain, clocks and Leslie Cheung as a reckless young man.',
    },
    {
      film: 'Chungking Express',
      year: 1994,
      note: 'Cinematography: Christopher Doyle and Andrew Lau. Two love stories of two cops, with step printing and handheld camera in the streets of Tsim Sha Tsui.',
    },
    {
      film: 'Fallen Angels',
      year: 1995,
      note: 'Cinematography: Christopher Doyle. A companion piece to Chungking Express, with close wide-angle lenses, neon light and motorcycle rides at night.',
    },
    {
      film: 'Happy Together',
      year: 1997,
      note: 'Cinematography: Christopher Doyle. A gay couple in Buenos Aires, alternating black and white with color, and Iguazu Falls; Best Director at Cannes.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      note: "Cinematography: Christopher Doyle and Mark Lee Ping-bing. Cheongsams, narrow corridors, slow motion and Yumeji's Theme.",
    },
    {
      film: '2046',
      year: 2004,
      note: 'Cinematography: Christopher Doyle, Kwan Pung-leung and Lai Yiu-fai. A loose sequel to In the Mood for Love in widescreen, interwoven with an imagined science fiction future.',
    },
  ],
  schools: ['hong-kong-new-wave'],
  references: [
    { title: 'Wong Kar-wai: Auteur of Time', author: 'Stephen Teo', year: 2005, kind: 'book' },
    {
      title: 'Planet Hong Kong: Popular Cinema and the Art of Entertainment',
      author: 'David Bordwell',
      year: 2000,
      kind: 'book',
      note: "Includes an analysis of Wong Kar-wai's style in the context of Hong Kong cinema.",
    },
    { title: 'Wong Kar-wai', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Wong_Kar-wai' },
  ],
} satisfies Person;
