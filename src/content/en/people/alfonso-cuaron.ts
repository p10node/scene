import type { Person } from '../../types';

export default {
  id: 'alfonso-cuaron',
  name: 'Alfonso Cuarón',
  roles: ['director'],
  born: 1961,
  country: 'Mexico',
  tagline: 'Keeps the camera rolling without a cut through chaos, letting history unfold in the background while the characters just try to survive in the foreground.',
  summary:
    'Alfonso Cuarón belongs to the generation of Mexican directors who broke through internationally in the 1990s, and his name is tied to the [[long-take]] of contemporary cinema. With cinematographer [[emmanuel-lubezki|Emmanuel Lubezki]], a friend from film school in Mexico City, he developed a way of shooting in which the camera does not cut, follows characters through real space on wide-angle lenses, and lets everything happen in real time.\n\nWhat sets Cuarón apart is a camera with a will of its own. In Y tu mamá también (2001), the camera sometimes abandons the three leads to wander into the kitchen behind a restaurant or watch a roadside checkpoint; in Children of Men (2006), the collapse of society sits in the background and at the edges of the frame, and no one stops to explain it. Characters and environment carry equal weight, so he favors wide shot sizes and [[deep-focus]], and rarely cuts in to close-ups.\n\nAfter Gravity (2013), where the long take was rebuilt inside a digital environment, he shot Roma (2018) himself: black and white, a large-format 65mm digital camera, mounted on a tripod and panning very slowly through his childhood home. The two films earned him two Academy Awards for Best Director, and Roma added an Oscar for Best Cinematography.',
  signature: [
    "The long take amid chaos: the car ambush in Children of Men runs about four minutes, the camera rotating fully inside the car on a remote rig, with the car rebuilt so the actors could duck out of the camera's path.",
    "A camera that leaves the characters: in Y tu mamá también, the camera drifts away from the three leads' table into the kitchen behind the restaurant, or watches police stopping cars by the roadside, pulling the whole of Mexico into a coming-of-age road movie.",
    'History in the background: Roma places the housekeeper Cleo in a furniture store in the foreground, while the 1971 crackdown on students erupts in the street, seen through the window behind her, all within one deep-focus frame.',
    'Slow pans on a tripod: Roma replaces the character-following camera with long pans sweeping across the rooms of the house, the camera standing in one spot like a patient observer that does not intrude.',
    "Shifting between objective and subjective: Gravity opens with a take of more than ten minutes that moves from a view of the whole Earth to close-ups of the astronauts; later the camera pushes in and slips inside a helmet to become the character's point of view without a cut.",
    'Sound from the point of audition: Gravity drops explosions in the vacuum, keeping only sounds transmitted through contact with the suit, breathing and radio chatter, so disaster unfolds almost in silence.',
  ],
  techniques: [
    {
      id: 'long-take',
      note: "Used to hold the audience in the characters' real time, with no cut to give them a breather. The takes grow longer from film to film, from Y tu mamá también to Gravity.",
    },
    {
      id: 'invisible-cut',
      note: 'The long takes of Children of Men and Gravity are stitched from several shots, the seams hidden in camera moves, objects wiping the frame or digital work.',
    },
    {
      id: 'wide-angle-lens',
      note: 'Wide lenses placed close to the actors hold both the person and the environment in one frame, in keeping with his idea that characters cannot be separated from their social context.',
    },
    {
      id: 'deep-focus',
      note: 'Roma stops down so foreground, midground and background are all sharp, allowing several layers of action to play out at once.',
    },
    {
      id: 'pan',
      note: 'In Roma, slow pans on a tripod, sometimes rotating a full circle around a room, take the place of cutting when introducing the space of the house.',
    },
    {
      id: 'black-and-white',
      note: 'Roma is shot in high-resolution digital black and white, crisp and grain-free, deliberately unlike the nostalgic black and white of old film stock.',
    },
    {
      id: 'tracking-shot',
      note: 'The lateral tracking shot following Cleo as she wades into the sea near the end of Roma, the waves rising around her, shows how a simple camera move can carry an entire climax.',
    },
    {
      id: 'voice-over',
      note: "Y tu mamá también uses an omniscient narrator; each time the voice speaks, the location sound cuts out completely, creating a distance from which to talk about the characters' fates and context.",
    },
  ],
  keyFilms: [
    {
      film: 'Y tu mamá también',
      year: 2001,
      director: 'Alfonso Cuarón',
      note: 'A road movie shot handheld in natural light, mostly in long takes, the camera often leaving the characters to look at life along the road. Cinematography: Emmanuel Lubezki.',
    },
    {
      film: 'Harry Potter and the Prisoner of Azkaban',
      year: 2004,
      director: 'Alfonso Cuarón',
      note: "Brought the long take and wide lenses into a commercial franchise: the camera passes through a mirror in Lupin's classroom and through the castle's clockwork. Cinematography: Michael Seresin.",
    },
    {
      film: 'Children of Men',
      year: 2006,
      director: 'Alfonso Cuarón',
      note: 'Three famous long takes: the opening café bombing, the car ambush, and the battle in Bexhill where blood splatters the lens and the camera keeps rolling. Cinematography: Emmanuel Lubezki.',
    },
    {
      film: 'Gravity',
      year: 2013,
      director: 'Alfonso Cuarón',
      note: 'The actors were filmed inside a box built from LED panels displaying the environment, so the light on their faces matched the computer-generated space. Cinematography: Emmanuel Lubezki.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      note: 'Cuarón served as his own cinematographer: black and white, a large-format digital camera, slow pans and wide shots, with dense surround sound full of street noise. He was the first director to win the cinematography Oscar for his own film.',
    },
  ],
  schools: [],
  references: [
    { title: 'Alfonso Cuarón', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Alfonso_Cuar%C3%B3n' },
    {
      title: 'Children of Men',
      kind: 'wiki',
      url: 'https://en.wikipedia.org/wiki/Children_of_Men',
      note: 'The production section describes how the long takes were achieved.',
    },
    {
      title: 'Road to Roma',
      year: 2020,
      kind: 'film',
      note: 'Behind-the-scenes documentary in which Cuarón explains each visual and sound choice in Roma.',
    },
  ],
} satisfies Person;
