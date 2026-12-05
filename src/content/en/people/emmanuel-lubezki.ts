import type { Person } from '../../types';

export default {
  id: 'emmanuel-lubezki',
  name: 'Emmanuel Lubezki',
  roles: ['cinematographer'],
  born: 1964,
  country: 'Mexico',
  tagline: 'A camera drifting like a weightless witness through natural light, pressing close to faces on wide lenses and rarely willing to cut.',
  summary:
    "Emmanuel Lubezki (born 1964 in Mexico City), nicknamed Chivo, studied film at UNAM in the same generation as [[alfonso-cuaron|Alfonso Cuarón]] and shot for Cuarón from Sólo con tu pareja (1991) to Gravity (2013). He was the first person to win three consecutive Academy Awards for cinematography: Gravity, Birdman (2014) and The Revenant (2015), the latter two directed by Alejandro González Iñárritu.\n\nThe two great axes of his career are the [[long-take]] and [[natural-light|natural light]]. With Cuarón, the long take keeps the audience trapped in real time, as in the car ambush in Children of Men (2006). With [[terrence-malick|Terrence Malick]] on The New World (2005), The Tree of Life (2011) and the films that followed, a Steadicam or handheld camera drifts around the actors, shooting into the light and tilting up to the sky, the light coming almost solely from the sun.\n\nLubezki pushes technology toward making the camera disappear: Gravity placed the actors inside an LED light box so the light on their faces matched the computer-generated cosmos; Birdman [[invisible-cut|hides its cuts]] so the whole film plays as one continuous shot; The Revenant was shot in natural light with wide lenses close to the faces, at times with the actors' breath fogging the entire lens.",
  signature: [
    'The long take amid chaos: Children of Men (2006) films the car ambush in one continuous shot with a Doggicam rig mounted on a modified car, the camera rotating inside the cabin from character to character; the battle in Bexhill keeps the blood that splatters on the lens.',
    "A drifting camera shooting into the light: in Terrence Malick's films such as The Tree of Life (2011), wide lenses keep moving around the actors, who often stand in front of a low sun so it rims their hair, the grass and the curtains.",
    'Artificial light posing as the cosmos: Gravity (2013) placed the actors in an LED light box displaying pre-rendered images of the Earth and spacecraft, while an industrial robotic arm moved the camera around them.',
    "A film as one shot: Birdman (2014) joins long takes with cuts hidden in darkness, fast movement or walls, as handheld and Steadicam follow the actors through the theater's backstage corridors.",
    "Nature as the light source: The Revenant (2015) was shot largely in story order in Canada and Argentina, mainly with natural light during the hours when the sun is low, with wide lenses placed very close to the actors' faces.",
  ],
  techniques: [
    {
      id: 'long-take',
      note: 'The long take is how he holds the audience in real time, from Children of Men to Gravity and Birdman, often joining several sections with hidden cuts.',
    },
    {
      id: 'natural-light',
      note: 'With Malick and Iñárritu he almost entirely abandons lamps, choosing the time of day and camera direction by the sun instead of building light.',
    },
    {
      id: 'wide-angle-lens',
      note: 'Wide lenses close to the face hold both the person and the environment in frame, making the space around the character part of the emotion.',
    },
    {
      id: 'steadicam',
      note: "Steadicam drifts constantly around the actors in Malick's films and leads the way through the backstage areas in Birdman.",
    },
    {
      id: 'invisible-cut',
      note: 'Birdman and many passages of Children of Men join shots through dark areas, obstructions or fast movement to create the illusion of continuity.',
    },
    {
      id: 'magic-hour',
      note: 'The exteriors of The New World and The Revenant concentrate on the hours when the sun is low and the light is soft and directional.',
    },
    {
      id: 'backlight',
      note: 'Places characters in front of a natural source for rim light and lens flare, an easily recognized mark of his films with Malick.',
    },
  ],
  keyFilms: [
    {
      film: 'Y Tu Mamá También',
      year: 2001,
      director: 'Alfonso Cuarón',
      note: 'A handheld camera follows two young men and a woman on the road, occasionally leaving them to look at Mexican life at the margins of the story.',
    },
    {
      film: 'The New World',
      year: 2005,
      director: 'Terrence Malick',
      note: 'Oscar nomination. Almost purely natural light, the camera moving constantly through the forests, rivers and fields of Virginia.',
    },
    {
      film: 'Children of Men',
      year: 2006,
      director: 'Alfonso Cuarón',
      note: 'Oscar nomination. Long takes inside the car and across the battlefield place the audience in a collapsing world in real time.',
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      director: 'Terrence Malick',
      note: "Oscar nomination. Childhood memories in Texas through a drifting camera, backlight and low angles like a child's eye view.",
    },
    {
      film: 'Gravity',
      year: 2013,
      director: 'Alfonso Cuarón',
      note: 'His first Oscar. An opening shot lasting more than ten minutes, an LED light box and robot-controlled cameras in place of gravity.',
    },
    {
      film: 'Birdman',
      year: 2014,
      director: 'Alejandro González Iñárritu',
      note: "His second Oscar. The whole film is edited to look like a single continuous shot through Broadway's St. James Theatre.",
    },
    {
      film: 'The Revenant',
      year: 2015,
      director: 'Alejandro González Iñárritu',
      note: 'His third Oscar, for a third consecutive year. Natural light, snow, frozen rivers and long takes in the attack at the start of the film.',
    },
  ],
  schools: [],
  references: [
    { title: 'Emmanuel Lubezki', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Emmanuel_Lubezki' },
    { title: 'Children of Men', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Children_of_Men' },
    {
      title: 'American Cinematographer',
      kind: 'article',
      note: 'The magazine of the American Society of Cinematographers (ASC), which has published many interviews with him about shooting his films with Cuarón, Malick and Iñárritu.',
    },
  ],
} satisfies Person;
