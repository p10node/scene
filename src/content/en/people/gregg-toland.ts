import type { Person } from '../../types';

export default {
  id: 'gregg-toland',
  name: 'Gregg Toland',
  roles: ['cinematographer'],
  born: 1904,
  died: 1948,
  country: 'United States',
  tagline: 'Wide lenses, stopped-down apertures, fast stock and arc lights: every plane in sharp focus, from the medicine bottle up front to the door at the back of the room.',
  summary:
    "Gregg Toland entered the business as a teenager in Hollywood, working as a camera assistant before becoming producer Samuel Goldwyn's leading cinematographer in the 1930s. He won the Oscar for black-and-white cinematography for William Wyler's Wuthering Heights (1939) and shot The Grapes of Wrath (1940) for John Ford, where the dark homes of migrant farm families have only a single small light source. But his name is forever linked to Citizen Kane (1941). According to Welles, it was Toland who asked to shoot [[orson-welles|Orson Welles]]'s first feature, and Welles repaid him with a shared title card in the end credits.\n\nToland's greatest contribution was turning [[deep-focus]] into a storytelling language. He combined wide-angle lenses (often a 24mm), deep stops, Kodak Super-XX stock that was faster than the standard of the day, anti-reflective coated lenses and high-powered arc lights to hold focus from right in front of the lens to the back of the room. The result was [[depth-staging]]: foreground, midground and background playing at once, without a cut. Some of the famous frames in Kane were actually created with double exposures or optical compositing, showing that for Toland deep focus was an aesthetic goal, not merely a lens trick.\n\nHe also brought ceilings into the frame with [[low-angle|low angles]] and used backlight and large areas of darkness that 1940s [[film-noir]] inherited directly. After Kane, Toland returned to Wyler for The Little Foxes (1941) and The Best Years of Our Lives (1946), using deep focus more sparingly but still letting several layers of action coexist in one frame. André Bazin made the Welles and Wyler films Toland shot the central examples of his theory of the realism of deep staging. Toland died of a heart condition in 1948, at 44.",
  signature: [
    "Deep focus by stopping down: closing the aperture to around f/8 to f/16 with a wide lens and fast stock, as in the scene where Kane's mother signs the papers indoors while the boy plays in the snow outside the window, all three planes sharp.",
    'Ceilings in the frame: muslin ceilings in Citizen Kane allowed the camera to sit at floor level while still hiding the microphones, breaking the habit of leaving the top of the set open for lights and equipment.',
    'Monumental foregrounds: objects and faces close to a wide lens loom large, shrinking the characters behind them and mapping power relations within the frame without a cut.',
    "A single source and deep darkness: from the farmhouses in The Grapes of Wrath to the reporters' screening room at the start of Citizen Kane, where the projector beam slices through pitch-black silhouettes.",
    'Restrained deep focus: in The Best Years of Our Lives, Homer and Uncle Butch play piano in the foreground while Fred makes a call in a phone booth in the background, with Al standing between, watching both.',
  ],
  techniques: [
    {
      id: 'deep-focus',
      note: 'Combines wide lenses, small apertures, fast stock, coated lenses and arc lights to keep every plane sharp; when optics were not enough, he turned to compositing.',
    },
    {
      id: 'wide-angle-lens',
      note: 'The 24mm was a go-to choice in Citizen Kane, wider than the Hollywood norm of the time, both increasing depth of field and exaggerating distance.',
    },
    {
      id: 'depth-staging',
      note: 'Arranges actors along the depth axis so several actions play in parallel, leaving the audience to choose where to look.',
    },
    {
      id: 'low-angle',
      note: 'Drops the camera to or below floor level to reveal the ceiling, making characters both imposing and pressed down by the space.',
    },
    {
      id: 'low-key-lighting',
      note: 'The large areas of darkness and single sources in The Grapes of Wrath and Citizen Kane anticipate the look of film noir.',
    },
    {
      id: 'silhouette',
      note: 'The reporters in the screening room at the start of Citizen Kane are only black shapes against the projector beam, their identities hidden to keep the focus on the mystery of Rosebud.',
    },
  ],
  keyFilms: [
    {
      film: 'Wuthering Heights',
      year: 1939,
      director: 'William Wyler',
      note: 'Oscar for black-and-white cinematography. Romantic, high-contrast light on the moors and in the gloomy house.',
    },
    {
      film: 'The Grapes of Wrath',
      year: 1940,
      director: 'John Ford',
      note: 'Austere images of migrant farm families during the Great Depression, with many interiors lit by a single weak source.',
    },
    {
      film: 'The Long Voyage Home',
      year: 1940,
      director: 'John Ford',
      note: 'High-contrast light and depth aboard a merchant ship, often seen as a trial run for Citizen Kane.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      note: "Deep focus, low angles showing ceilings, double exposures and contrasty light; Toland's name shares a title card with Welles.",
    },
    {
      film: 'The Little Foxes',
      year: 1941,
      director: 'William Wyler',
      note: 'Deep focus in the parlor holds the whole greedy family in one frame, power relations revealed through where people stand.',
    },
    {
      film: 'The Best Years of Our Lives',
      year: 1946,
      director: 'William Wyler',
      note: 'The bar scene with the piano and phone booth is the classic example of deep focus analyzed by André Bazin.',
    },
  ],
  schools: ['classical-hollywood'],
  references: [
    {
      title: 'Realism for Citizen Kane',
      author: 'Gregg Toland',
      year: 1941,
      kind: 'article',
      note: "Toland's own article in American Cinematographer on the camera techniques of Citizen Kane.",
    },
    { title: 'The Making of Citizen Kane', author: 'Robert L. Carringer', year: 1985, kind: 'book' },
    {
      title: 'What Is Cinema?',
      author: 'André Bazin',
      kind: 'book',
      note: 'Essays on deep focus that use Citizen Kane and The Best Years of Our Lives as examples.',
    },
    { title: 'Gregg Toland', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Gregg_Toland' },
  ],
} satisfies Person;
