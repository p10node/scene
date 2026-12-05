import type { Person } from '../../types';

export default {
  id: 'akira-kurosawa',
  name: 'Akira Kurosawa',
  roles: ['director', 'editor'],
  born: 1910,
  died: 1998,
  country: 'Japan',
  tagline: 'Something is always moving in the frame: rain, wind, dust, crowds, and a cut placed exactly as the action peaks.',
  summary:
    "Akira Kurosawa is the Japanese director with the widest influence on world cinema. Rashomon (1950) won the Golden Lion at Venice in 1951 and opened the West to Japanese film; Seven Samurai (1954), The Hidden Fortress (1958) and Yojimbo (1961) were later remade or borrowed for American westerns, the Italian westerns of [[sergio-leone|Sergio Leone]] and Star Wars. He studied painting before entering the industry, edited his own films, and thought of each scene first and foremost as a problem of movement.\n\nIn Kurosawa's films, movement works on several levels. Weather is never neutral: driving rain, wind snapping banners, fog, dust and heat all take part in the drama. Crowds are staged as masses with a shape. Each character has a distinctive, recognizable gesture. Camera moves have a clear beginning, middle and end, then come to a full stop. From Seven Samurai onward, he shot large scenes with several cameras running at once, fitted with [[telephoto-lens|telephoto lenses]] and placed far away, both so actors would forget the camera and so he would have material to cut precisely on action.\n\nIn the editing room, he joined shots through movement, used the [[wipe]] to change scenes and the [[axial-cut|axial cut]] to punch in on a face. When he moved to widescreen, he became a master of arranging many people in one frame, most clearly in High and Low (1963). With Ozu and Mizoguchi, he built the [[japanese-golden-age|golden age of Japanese cinema]]; late color films such as Ran (1985) pushed that painterly thinking to epic scale.",
  signature: [
    'Multiple cameras, telephoto lenses: the final battle in the rain in Seven Samurai was shot simultaneously by several cameras placed far away. Long focal lengths compress men, horses and mud into a single plane, and allow seamless cuts between angles of the same action.',
    'Weather as drama: the rain at the city gate in Rashomon, mixed with ink so it would read on film, the fog and wind in Throne of Blood, the dust blowing through the empty street in Yojimbo.',
    'Wipe transitions: a horizontal line pushes the old scene out of frame in place of a dissolve, keeping the narrative always moving forward. The device appears in most of his films and was borrowed by George Lucas for Star Wars.',
    'Axial cuts: two or three successive cuts jump straight along the lens axis toward the subject without moving the camera, creating a jolting emphasis on a face or an object, common in his films of the 1940s and 1950s.',
    "Slow motion for death: in Seven Samurai, the bandit cut down by Kambei and the opponent of the swordsman Kyuzo both fall in slow motion, intercut with onlookers' reactions at normal speed.",
    'Group staging in widescreen: the first half of High and Low takes place in a single living room, with characters constantly repositioned across the Tohoscope frame, and each change of formation marks a shift in power.',
  ],
  techniques: [
    {
      id: 'telephoto-lens',
      note: 'Long lenses placed far from the actors flatten space and make lateral movement across the frame look faster and denser.',
    },
    {
      id: 'wipe',
      note: 'His preferred transition in place of the dissolve; the direction of the wipe usually follows the direction of movement in the frame.',
    },
    {
      id: 'axial-cut',
      note: 'Jumping shot size along the lens axis with a cut instead of a dolly move, for sudden emphasis.',
    },
    {
      id: 'cutting-on-action',
      note: 'Editing his own films, he cut in the middle of actions such as standing up, turning or swinging a sword so the cut disappears into the movement.',
    },
    {
      id: 'slow-motion',
      note: 'Used sparingly, mainly for moments of death or falling in Seven Samurai; often considered an influence on Arthur Penn and Sam Peckinpah.',
    },
    {
      id: 'tracking-shot',
      note: 'The series of tracking shots following the woodcutter into the forest in Rashomon includes frames aimed straight up at the sun through the canopy.',
    },
    {
      id: 'depth-staging',
      note: 'Characters arranged in several planes of depth, often with telephoto lenses and a stopped-down aperture to keep everyone in focus.',
    },
    {
      id: 'group-shot',
      note: 'Frames with many people composed in triangles or diagonals, each person with a distinct position and eyeline.',
    },
  ],
  keyFilms: [
    {
      film: 'Rashomon',
      year: 1950,
      note: 'A crime told through four contradictory testimonies. [[kazuo-miyagawa|Kazuo Miyagawa]] filmed sunlight filtering through the forest canopy and pointed the camera directly at the sun; Golden Lion at Venice in 1951.',
    },
    {
      film: 'Ikiru',
      year: 1952,
      note: "A split structure: the protagonist dies midway through the film, and the second half unfolds through his colleagues' recollections at the wake.",
    },
    {
      film: 'Seven Samurai',
      year: 1954,
      note: 'Cinematography: Asakazu Nakai. The template for the team-assembly film; the battle in the rain was shot with multiple cameras on telephoto lenses.',
    },
    {
      film: 'Throne of Blood',
      year: 1957,
      note: 'Macbeth in fog and the style of Noh theater; the scene of Washizu being shot was filmed with real arrows.',
    },
    {
      film: 'Yojimbo',
      year: 1961,
      note: 'Shot in widescreen by Kazuo Miyagawa; the source of A Fistful of Dollars and the model for the nameless hero.',
    },
    {
      film: 'High and Low',
      year: 1963,
      note: 'A lesson in widescreen blocking; a column of pink smoke appears in the middle of the black-and-white film.',
    },
    {
      film: 'Ran',
      year: 1985,
      note: 'King Lear in the Sengoku period: three armies distinguished by yellow, red and blue banners; the fall of the castle plays with music only, no sound effects.',
    },
  ],
  schools: ['japanese-golden-age'],
  references: [
    { title: 'The Films of Akira Kurosawa', author: 'Donald Richie', year: 1965, kind: 'book' },
    { title: 'Something Like an Autobiography', author: 'Akira Kurosawa', year: 1982, kind: 'book' },
    {
      title: 'Akira Kurosawa: Composing Movement',
      author: 'Every Frame a Painting',
      year: 2015,
      kind: 'video',
      note: "An analysis of the layers of movement in Kurosawa's frames.",
    },
    { title: 'Akira Kurosawa', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Akira_Kurosawa' },
  ],
} satisfies Person;
