import type { Person } from '../../types';

export default {
  id: 'christopher-doyle',
  name: 'Christopher Doyle',
  roles: ['cinematographer'],
  born: 1952,
  country: 'Australia',
  tagline: 'Close handheld camera, saturated neon and smeared motion: images like a feeling that turns into memory the moment it passes.',
  summary:
    "Christopher Doyle (born 1952 in Sydney) left Australia as a sailor, studied Chinese in Taiwan and Hong Kong, took the Chinese name Du Ke Feng, and began shooting features with Edward Yang's That Day, on the Beach (1983). His name is tied to [[wong-kar-wai|Wong Kar-wai]] through a run of films from Days of Being Wild (1990) to 2046 (2004), which helped define the look of 1990s Hong Kong cinema.\n\nDoyle works by intuition and improvisation: Wong Kar-wai's films were often shot before the script was finished, and his camera responds to the actors like a dance partner. He uses a [[handheld]] camera, wide-angle lenses pressed close to faces, neon and saturated color gels, and [[step-printing]] that smears crowds into streaks while the characters stay sharp. The result is an image both raw and romantic, and instantly recognizable.\n\nBeyond Hong Kong, he shot Zhang Yimou's Hero (2002), where each version of the story carries its own [[color-symbolism|symbolic color]], Phillip Noyce's Rabbit-Proof Fence and The Quiet American (2002), and Gus Van Sant's Psycho (1998) and Paranoid Park (2007). His style has been widely imitated in commercials and music videos, to the point that many once-daring traits have become formula.",
  signature: [
    'Step printing for smeared streaks: Chungking Express (1994) and Fallen Angels (1995) were shot at low frame rates with slow shutter speeds and then had frames repeated in printing, smearing crowds and chases into streaks of color while the motion turns jerky.',
    "Wide angles up close: Fallen Angels uses ultra-wide lenses placed right against the actors' faces, distorting them and stretching the distance between lonely characters sharing the same frame.",
    'Alternating color and black and white: Happy Together (1997) moves back and forth between black and white and saturated color, including a shot of Hong Kong upside down as if seen from the other side of the Earth, where the two characters are living in Buenos Aires.',
    'Frames within frames and slow motion: In the Mood for Love (2000) watches the two characters through door gaps, narrow corridors, window bars and mirrors, repeating slow-motion passages of them brushing past each other on the stairs to the noodle stall.',
    'Color by version: Hero (2002) assigns each version of the story its own color of costumes and spaces, red, blue, white, green, so viewers instantly know which account is unfolding.',
  ],
  techniques: [
    {
      id: 'step-printing',
      note: 'Shoots at low frame rates and then repeats frames in printing, creating the signature smears of Chungking Express and Fallen Angels.',
    },
    {
      id: 'handheld',
      note: 'A handheld camera follows the actors through improvised scenes, conveying a cramped city and time rushing by.',
    },
    {
      id: 'wide-angle-lens',
      note: "Wide lenses placed very close to the actors' faces in Fallen Angels distort them and push the background far away.",
    },
    {
      id: 'colored-lighting',
      note: 'The neon, fluorescent tubes and saturated gels of Hong Kong at night are used as emotional material rather than realistic light sources.',
    },
    {
      id: 'slow-motion',
      note: 'In the Mood for Love repeats slow-motion passages over music, turning trips to buy noodles into rituals of repressed longing.',
    },
    {
      id: 'frame-within-frame',
      note: 'Door gaps, panes of glass and narrow corridors enclose the characters in In the Mood for Love, so the viewer always seems to be spying.',
    },
    {
      id: 'color-symbolism',
      note: 'Hero organizes the whole film around blocks of color, each tied to a version of the truth and an emotional state.',
    },
  ],
  keyFilms: [
    {
      film: 'Days of Being Wild',
      year: 1990,
      director: 'Wong Kar-wai',
      note: 'His first film with Wong Kar-wai; a humid, slow 1960 Hong Kong in green tones with long silences.',
    },
    {
      film: 'Chungking Express',
      year: 1994,
      director: 'Wong Kar-wai',
      note: 'Shot quickly during a break in the production of Ashes of Time, together with Andrew Lau; handheld camera, step printing and the lights of a snack bar.',
    },
    {
      film: 'Fallen Angels',
      year: 1995,
      director: 'Wong Kar-wai',
      note: 'Extreme wide angles, neon nights and step printing; often seen as the dark side of Chungking Express.',
    },
    {
      film: 'Happy Together',
      year: 1997,
      director: 'Wong Kar-wai',
      note: 'Buenos Aires in alternating black and white and color, with Iguazu Falls as an image of longing and an unfulfilled promise.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      note: 'Shot with Mark Lee Ping-bing, who completed the remainder after Doyle left the production; narrow corridors, cheongsams and slow motion. Winner of the Technical Grand Prize at Cannes 2000.',
    },
    {
      film: 'Hero',
      year: 2002,
      director: 'Zhang Yimou',
      note: 'A wuxia epic with a palette divided by versions of the story, billowing silk and an army in black against yellow earth.',
    },
  ],
  schools: ['hong-kong-new-wave'],
  references: [
    { title: 'Christopher Doyle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Christopher_Doyle' },
    {
      title: 'Planet Hong Kong: Popular Cinema and the Art of Entertainment',
      author: 'David Bordwell',
      year: 2000,
      kind: 'book',
      note: "An analysis of Hong Kong cinema, with a section on the visual style of Wong Kar-wai's films.",
    },
    { title: 'In the Mood for Love', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/In_the_Mood_for_Love' },
  ],
} satisfies Person;
