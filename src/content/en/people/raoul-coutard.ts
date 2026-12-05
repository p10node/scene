import type { Person } from '../../types';

export default {
  id: 'raoul-coutard',
  name: 'Raoul Coutard',
  roles: ['cinematographer'],
  born: 1924,
  died: 2016,
  country: 'France',
  tagline: "Handheld camera, still film spliced into rolls, lamps bounced off the ceiling instead of studio lighting: the war photographer's eye behind the French New Wave.",
  summary:
    "Raoul Coutard (1924–2016) never studied cinematography in school. He spent many years in Indochina during and after the war, working as a photographer for the French army and then for the press, and brought back to Paris a habit of working fast and lean with available light. Through producer Georges de Beauregard, he was hired to shoot [[jean-luc-godard|Jean-Luc Godard]]'s Breathless (1960), and the pairing became the defining image of the [[french-new-wave|French New Wave]].\n\nBreathless broke nearly every rule of French cinematography at the time. To shoot streets and interiors without lights, Coutard spliced rolls of fast Ilford still-photography film into motion-picture rolls and push-processed them for extra speed. The camera was [[handheld]]; he sat in a wheelchair pushed by Godard for tracking shots, or hid inside a mail cart to film Jean Seberg and Jean-Paul Belmondo walking along the Champs-Élysées among real passersby. Coarse grain, natural light and the [[jump-cut|jump cuts]] made in the edit made the film look more like reportage than a studio product.\n\nWith Godard he shot more than ten films in the 1960s, moving from grainy black and white to the vivid primary colors of Contempt (1963) and Pierrot le Fou (1965), then to the long lateral [[tracking-shot]] along a traffic jam in Weekend (1967). He also shot Shoot the Piano Player (1960) and Jules and Jim (1962) for François Truffaut, Lola (1961) for Jacques Demy, and Z (1969) for Costa-Gavras. Coutard popularized the practice of aiming lamps at the ceiling for even, soft light like that of a real room, which made shooting faster and let actors move freely. In 1970 he directed Hoa-Binh himself, a film set during the Vietnam War.",
  signature: [
    'Still film for cinema: on Breathless, he spliced rolls of fast still-photography film and push-processed them to shoot without lights, accepting coarse grain as the trace of real streets.',
    'A wheelchair and a mail cart instead of a dolly: Godard pushed Coutard in a wheelchair for tracking shots, while the Champs-Élysées scenes were filmed from a covered mail cart in the middle of the crowds.',
    'Ceiling bounce: aiming lamps at a white ceiling lights the whole room evenly and softly, letting the camera turn in many directions and the actors move freely without tripping over light stands.',
    'Primary colors: Contempt and Pierrot le Fou use pure reds, yellows and blues like blocks of paint, in contrast to the grainy black and white of the early films.',
    'The camera looking back at the audience: the opening of Contempt shows Coutard himself behind the camera on a dolly track, the camera gradually turning toward the lens until it points straight at the viewer.',
    'An endless lateral tracking shot: Weekend features a lateral tracking shot lasting several minutes along a line of stalled cars on a country road, ending at the scene of an accident.',
  ],
  techniques: [
    {
      id: 'handheld',
      note: 'A handheld camera following characters on the street and in cramped apartments, bringing the habits of war reportage into fiction films.',
    },
    {
      id: 'natural-light',
      note: 'Relied on available light and fast stock instead of a studio lighting setup; when more was needed, he bounced lamps off the ceiling.',
    },
    {
      id: 'tracking-shot',
      note: 'From the wheelchair in Breathless to the lateral tracking shot along the traffic jam in Weekend, his camera movement is always tied to real space.',
    },
    {
      id: 'jump-cut',
      note: 'The jump cuts by Godard and editor Cécile Decugis in Breathless are built on the handheld, naturally lit material Coutard shot.',
    },
    {
      id: 'triadic-color',
      note: 'The pure red, yellow and blue palette of Contempt and Pierrot le Fou is a textbook example of a primary triadic color scheme.',
    },
  ],
  keyFilms: [
    {
      film: 'Breathless',
      year: 1960,
      director: 'Jean-Luc Godard',
      note: 'Handheld camera, spliced still-photography film, streets shot without lights; the visual manifesto of the New Wave.',
    },
    {
      film: 'Shoot the Piano Player',
      year: 1960,
      director: 'François Truffaut',
      note: 'Black-and-white widescreen, constantly shifting tone between noir, comedy and tragedy.',
    },
    {
      film: 'Jules and Jim',
      year: 1962,
      director: 'François Truffaut',
      note: 'Handheld camera, the race across the bridge, newsreel footage cut in; light and free like the relationship in the film.',
    },
    {
      film: 'Contempt',
      year: 1963,
      director: 'Jean-Luc Godard',
      note: 'Color widescreen, a white apartment with blocks of red, yellow and blue, and the Villa Malaparte on Capri.',
    },
    {
      film: 'Pierrot le Fou',
      year: 1965,
      director: 'Jean-Luc Godard',
      note: 'Vivid primary colors, colored lights sliding across the windshield, characters speaking straight to the camera.',
    },
    {
      film: 'Weekend',
      year: 1967,
      director: 'Jean-Luc Godard',
      note: 'The long lateral tracking shot along a traffic jam on a country road, one of the most famous shots of the 1960s.',
    },
    {
      film: 'Z',
      year: 1969,
      director: 'Costa-Gavras',
      note: 'A political film shot like reportage, with handheld camera and urgent cutting; Oscar for Best Foreign Language Film.',
    },
  ],
  schools: ['french-new-wave'],
  references: [
    {
      title: 'Everything Is Cinema: The Working Life of Jean-Luc Godard',
      author: 'Richard Brody',
      year: 2008,
      kind: 'book',
    },
    { title: 'Raoul Coutard', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Raoul_Coutard' },
    { title: 'Breathless (1960 film)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Breathless_(1960_film)' },
  ],
} satisfies Person;
