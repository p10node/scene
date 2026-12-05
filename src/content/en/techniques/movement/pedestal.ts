import type { Technique } from '../../../types';

export default {
  id: 'pedestal',
  category: 'movement',
  name: 'Pedestal',
  nameVi: 'Nâng hạ máy',
  aliases: ['Pedestal shot', 'Ped up / ped down', 'Boom up / boom down'],
  tagline: 'The whole camera body rises or descends vertically like an elevator, while the lens keeps looking straight ahead.',
  definition:
    'A pedestal raises (ped up) or lowers (ped down) the entire camera vertically while the lens keeps the same direction of view, neither tipping up nor down. In the frame, everything slides up or down as a block, and because the camera really changes position there is parallax: near objects move faster than distant ones. The name comes from the television studio pedestal, a wheeled column that raises and lowers the camera.\n\nA pedestal differs from a [[tilt]] in that verticals in the frame stay straight and the angle of view does not change; the audience is not made to look up but is carried up. Compared with a [[crane-shot]], a pedestal is a purely vertical move, usually short (a few tens of centimeters to just over a meter), and does not sweep in an arc. In feature films the same move is usually called boom up or boom down, because it is done with the arm of a dolly or a crane.',
  purpose: [
    'Keep a neutral angle while changing height: the camera follows a character standing up or sitting down without turning into a low or high angle.',
    'Reveal layers of space: descend below the floor, rise over a wall, pass through stories of a building to show two worlds stacked vertically.',
    'Measure social distance vertically: someone above, someone below, and the camera as the thread linking the two levels.',
    'Add depth to a static scene: a slight rise of 20–30 cm past a foreground element creates parallax, bringing the frame to life without the movement being noticed.',
  ],
  whenToUse: [
    'A character stands up or sits down and you want to keep their head in the same position in the frame.',
    'Stories with a layered structure: basement and ground floor, someone hiding under the floorboards and someone standing above.',
    'Opening a scene by raising the camera over a foreground obstacle (a table, a fence, a bush) to reveal the space behind it.',
    'Avoid it when you want the audience to feel height as an overwhelming experience: a tilt or a crane is more effective there.',
  ],
  howTo: [
    'Define the range: a pedestal in film usually runs from 30 cm to 1.5 m. Anything bigger needs a crane or a jib.',
    'Choose equipment: television studios use pneumatic pedestals; feature films use dollies with hydraulic arms (Fisher, Chapman type) to boom up and down smoothly and repeatably.',
    'Lock the tilt axis, or check the bubble at both the start and end points, so the lens stays level throughout the move.',
    "If you are following an actor standing up, rehearse so the dolly grip starts to rise as soon as the actor's shoulders lift, without waiting for their head to leave the frame.",
    'For a move down or up through a floor or a wall, build the set with removable sections, or join two shots with a black element (a beam, the floor) hiding the seam.',
    'A 25–40mm lens makes the parallax clear and the movement easy to feel; longer lenses make the pedestal almost invisible, leaving only a sense of the frame sliding.',
    'On a budget: a tripod with a hand-cranked center column, a slider set up vertically, or a handheld gimbal with the operator slowly lowering their body while keeping the frame level.',
  ],
  pitfalls: [
    'The lens tipping up or down gradually during the move: the shot becomes a hybrid tilt and loses the elevator feeling. Lock the tilt axis.',
    'A jerky start because the hydraulic arm sticks: run it a few times to warm up the oil, and ease in and out.',
    'Showing the top of the set or a missing ceiling: when rising high, check the final frame before rigging overhead lights.',
    'Overusing it to make a scene feel dynamic without reason: a small unmotivated pedestal looks like the camera drifting, and the audience feels uneasy without knowing why.',
  ],
  specs: [
    { label: 'Equipment', value: 'Studio pedestal, dolly with a hydraulic arm, short jib' },
    { label: 'Range', value: 'Usually 30 cm – 1.5 m' },
    { label: 'Lens', value: '25–40mm for clear parallax' },
    { label: 'Camera crew', value: 'Operator + dolly grip running the arm' },
  ],
  variants: [
    {
      name: 'Ped up / boom up',
      text: 'Raising the camera. Often used to follow a character standing up, to clear a foreground obstacle, or to open up the view over a wall.',
    },
    {
      name: 'Ped down / boom down',
      text: 'Lowering the camera. Often used to descend to a lower level of the space: under a table, below the floor, a basement, somewhere something is hidden.',
    },
    {
      name: 'Through-floor pedestal',
      text: 'The camera passes straight through a floor or ceiling to another level, achieved with breakaway sets, miniatures or digital compositing. It turns vertical movement into a reveal of the structure of the entire set.',
    },
  ],
  examples: [
    {
      film: 'The Crowd',
      year: 1928,
      director: 'King Vidor',
      scene: 'The camera climbs the facade of a high-rise office building, enters through a window, and then glides over rows of identical desks until it reaches John, the clerk at desk number 137.',
      why: 'The vertical move up a facade of endlessly repeated identical windows shows the individual swallowed by the urban machine before the film even names its character.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland',
      scene:
        "On the night of Susan's opera debut, the camera leaves her on stage and rises straight up through the fly rigging to a high catwalk, where two stagehands stand listening; one of them holds his nose.",
      why: "The rising camera travels from the stage lights up to the performance's real “critics.” The purely vertical move turns the difference in height into a comic verdict without a word of dialogue.",
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Robert Richardson',
      scene:
        'Colonel Landa sits interrogating the farmer LaPadite in his wooden farmhouse. Midway through the conversation, the camera descends below the floor to reveal a Jewish family holding their breath, hiding right under their feet.',
      why: 'The descending camera turns the scene from a polite conversation into a hunt. From then on, every line Landa speaks rings out above the people the audience knows are lying beneath the floor.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Cinematography: Hong Kyung-pyo',
      scene:
        'The film opens on the street-level window of a semi-basement apartment with socks dangling from a drying rack. The camera slowly descends to Ki-woo, who is sitting and hunting for a wifi signal. The final scene repeats exactly the same move.',
      why: 'Every time the camera descends, it reminds the audience that the Kim family lives below ground. The two identical shots at the beginning and end show that after everything that has happened, they are still in the same place.',
    },
  ],
  history:
    "In silent cinema, moving the camera vertically was difficult: cameras were heavy and wooden tripods were fixed. Moves up a building facade like the one in The Crowd (1928) had to be built with miniatures and special camera rigs. When cranes and dollies with lifting platforms appeared at the major studios in the late 1920s and 1930s, vertical movement became part of the vocabulary, though it was usually tied to large crane shots.\n\nThe name pedestal comes from television. From the 1950s, live television studios used the pedestal, a lifting column balanced by counterweights or compressed air and mounted on wheels, which let one person push the camera and raise or lower it smoothly while on air. “Ped up, ped down” became the vision director's call from the control room.\n\nIn feature films, dollies with hydraulic arms such as the Fisher and the Chapman made booming up and down an everyday operation, precise enough to repeat across many takes. From the 2000s, digital compositing and breakaway sets made it possible for pedestal moves to pass through floors and stories, as in [[david-fincher|David Fincher]]'s Panic Room (2002), turning vertical movement into a tool for revealing the architecture of an entire set.",
  milestones: [
    { year: '1928', text: 'The Crowd climbs the facade of an office building and enters a window, one of the famous vertical moves of the silent era.' },
    { year: '1941', text: "Citizen Kane raises the camera from the opera stage up to the stagehands' catwalk." },
    { year: '1950s', text: 'The pedestal becomes standard equipment in television studios, and the terms ped up / ped down are born.' },
    { year: '2002', text: 'Panic Room uses digital compositing to move the camera through the floors of the house in one continuous move.' },
    { year: '2009', text: 'Inglourious Basterds lowers the camera beneath the floorboards, turning a dialogue scene into a suspense scene.' },
  ],
  artistry:
    'The pedestal is the most modest of the vertical moves: it does not show off height like a crane or distort perspective like a tilt. Its value lies in keeping a neutral gaze while changing levels, which makes it well suited to stories that stack social strata on top of one another, as Bong Joon-ho uses it in Parasite.\n\nMost pedestal moves in films are invisible: the camera rises with an actor standing up, descends with someone sitting down, and nobody notices. When used as an accent, it is strongest when it reveals a hidden level that the characters in the frame cannot see. Its limit is range: beyond a meter or two, the movement starts to feel like flying and needs to be thought of as a crane shot.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 3, cost: 2 },
  moods: ['revelation', 'objectivity', 'tension'],
  related: [
    {
      id: 'tilt',
      note: 'The easiest to confuse: a tilt only tips the head, so the angle of view and the verticals change; a pedestal moves the whole camera up or down, and the angle of view stays the same.',
    },
    { id: 'crane-shot', note: 'A crane is a pedestal writ large: a range of many meters, a curved path, and the option to combine travel and rotation.' },
    { id: 'dolly-in', note: 'Both move the whole camera, but a dolly works on the forward-back axis and a pedestal on the up-down axis; the two are often combined on the same dolly.' },
    { id: 'reveal-shot', note: 'A pedestal past a foreground obstacle or through a floor is a way of revealing vertically.' },
    { id: 'eye-level', note: "A pedestal helps keep the camera at a character's eye level as they change position." },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Camera dolly', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_dolly' },
  ],
} satisfies Technique;
