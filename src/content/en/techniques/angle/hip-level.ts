import type { Technique } from '../../../types';

export default {
  id: 'hip-level',
  category: 'angle',
  name: 'Hip-Level Shot',
  nameVi: 'Góc ngang hông',
  aliases: ['Hip level', 'Waist-level shot'],
  tagline: "The camera at a standing person's hip, about a meter up: the eye line of a child, of someone seated on a mat, of a hand resting on a holster.",
  definition:
    "A hip-level shot places the camera at the hip of a standing character, about 0.9–1 m off the ground. If the lens is kept level, the camera looks straight at the waist and hands; if it tilts up to catch the face, the character looks noticeably taller and bigger, close to a [[low-angle|low angle]]. For a seated character, this height is close to their eye level, so in scenes around a low table or on tatami mats, a camera at a standing person's hip is a camera at a seated person's eyes.\n\nHip level is also close to the eye line of a five- or six-year-old. When a whole film keeps the camera at this height, adults are cut off at the torso or must be looked up at to see their faces, and the audience sees the world at a child's scale. It sits below a [[shoulder-level|shoulder-level shot]] and above a [[knee-level|knee-level shot]].",
  purpose: [
    'Looking from low without going to extremes: the character dominates slightly and the world feels a bit bigger, but without the caricature of a ground-level shot.',
    "Entering a child's world: the audience stands at a child's height, and adults become towering bodies, sometimes without faces.",
    "Sitting with the characters: at the eye level of someone seated on the floor or at a low table, the camera doesn't look down on them from standing height.",
    'Emphasizing hands and weapons: a hip-level camera brings the holster, the hands and objects carried on the body to the center of the frame.',
  ],
  whenToUse: [
    'Films about children, when you want the audience to see the world at their scale.',
    'Scenes of people sitting on the floor, on mats, around a low table.',
    'Gunfights or standoffs, when the hands decide everything.',
    'Shots following hands, handbags, objects carried on the body.',
    'Avoid it for ordinary dialogue between standing adults: the upward tilt makes a character clearly dominant for no reason.',
  ],
  howTo: [
    'Set the camera on a lowered tripod with the center of the lens at about 0.9–1 m, or on a dolly with the column lowered.',
    'Decide whether the lens stays level or tilts up: keep it level when you want to see the world like a child, accepting that adults get cut off at the torso; tilt up 10–15 degrees when you need the faces of standing people.',
    'A 25–35mm lens (Super 35) holds more of the set and slightly heightens the stature of adults; a 50mm lens gives a more neutral perspective.',
    "For films about children: keep the camera height consistently around the young actors' eye level, raising or lowering it only for a deliberate change in point of view.",
    "For floor-sitting scenes: place the camera at the seated characters' eye level and keep that height for every shot in the scene so the space stays continuous.",
    'Check the ceiling and lights when tilting up: at this angle the ceiling easily creeps into frame, so you need a real ceiling or must move the lights elsewhere.',
    'On a budget: a gimbal in underslung mode, or a camera on a bean bag propped on a table or chair.',
  ],
  pitfalls: [
    'Tilting up for no reason makes every character look dominant; the audience misreads the power relationships.',
    "Constantly changing height in a film built on a child's point of view, breaking the scale of the world you have established.",
    'Ceiling, lights or boom mic creeping into frame when tilting up. Check the top edge before rolling.',
    'Cutting adults off at the torso without a storytelling reason, making the frame look like a framing error.',
  ],
  specs: [
    { label: 'Camera height', value: "A standing person's hip, about 0.9–1 m" },
    { label: 'Tilt', value: 'Level, or tilted up 10–15 degrees to catch faces' },
    { label: 'Lens', value: '25–50mm (Super 35)' },
    { label: 'Equipment', value: 'Lowered tripod, low-column dolly, gimbal' },
  ],
  variants: [
    {
      name: "Child's eye level",
      text: "A whole film or sequence keeps the camera at the young actor's eye level; adults are cut off at the torso or must be looked up at to see their faces.",
    },
    {
      name: 'Seated-on-the-mat height',
      text: "The camera at the eye level of someone seated on the floor, always lower than a standing person. The camera placement inseparable from Ozu's name.",
    },
    {
      name: 'Hip level, tilting up',
      text: "The camera at hip height tilts up to catch a standing person's face; the character dominates slightly, close to a low angle.",
    },
    {
      name: 'Hip level, looking straight',
      text: 'The lens stays level, emphasizing hands, belt, holster and objects carried on the body.',
    },
  ],
  examples: [
    {
      film: 'Late Spring',
      year: 1949,
      director: 'Yasujirō Ozu',
      craft: 'Cinematography: Yūharu Atsuta',
      scene: "After his daughter's wedding, Somiya returns to the empty house, sits alone peeling an apple and then lets his head drop. The camera is low, at the height of someone seated on the mat.",
      why: "Ozu kept the camera this low throughout his career, so in the final scene the camera doesn't look down on the father but seems to sit with him. The loneliness comes through the silence of a gesture, not through an emotive camera angle.",
    },
    {
      film: 'E.T. the Extra-Terrestrial',
      year: 1982,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Allen Daviau',
      scene:
        'Most of the film is seen from the height of Elliott and the other kids. Adults, like the man hunting E.T. with a bunch of keys on his hip, often appear only from the waist down until near the end.',
      why: 'A camera at child height turns adults into faceless, frightening forces, exactly as a child perceives them. When we finally see the face of the man with the keys, the audience realizes with Elliott that he is not the enemy they thought.',
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      director: 'Terrence Malick',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene: 'In the childhood passages set in 1950s Texas, the camera glides around Jack and his two younger brothers at a low height, often tilting up toward their tall, strict father.',
      why: "A camera height near the boy's eye line keeps the father dominant in the frame, true to how the son experiences his authority. The memory is told at the scale of someone who was once a child.",
    },
    {
      film: 'The Florida Project',
      year: 2017,
      director: 'Sean Baker',
      craft: 'Cinematography: Alexis Zabé',
      scene:
        "Six-year-old Moonee and her friends run around the purple-painted Magic Castle motel near Disney World. The camera is often placed at the kids' height, observing the world around the motel from a child's vantage point.",
      why: "At a child's eye level, the run-down motel is a kingdom of adventure. The audience sees Moonee's joy before it fully registers her mother's situation, and the gap between those two ways of seeing is the heart of the film.",
    },
  ],
  history:
    "The hip-level shot is tied to two traditions. The first comes from Japan: [[yasujiro-ozu|Yasujirō Ozu]] placed the camera low in almost all his films, a height often described as that of someone seated on a tatami mat. Studies such as David Bordwell's point out that this height was not fixed but simply always lower than the characters, so when they stood up, the camera sat around hip height looking slightly up. That camera placement became Ozu's signature from the 1930s through his final film in 1962.\n\nThe second tradition is the Western, where the moment of the draw requires a frame that holds both the hand and the holster. The [[cowboy-shot]] and low camera setups around hip height in gunfights became a familiar language of the genre, from Hollywood to the Italian Westerns of the 1960s.\n\nIn commercial cinema, [[steven-spielberg|Steven Spielberg]] popularized placing the camera at a child's height, most clearly in E.T. (1982). Lighter cameras, gimbals and small digital sensors later made it possible to hold this height through long takes, and many films about childhood, such as The Florida Project (2017), use it as their visual foundation.",
  milestones: [
    { year: '1930s', text: 'Ozu establishes his low camera placement at the height of someone seated on a mat, which he keeps for the rest of his career.' },
    { year: '1949', text: "Late Spring: Ozu's low camera underpins some of his most tranquil family scenes." },
    { year: '1982', text: "E.T. tells almost the entire film from a child's height, with adults often seen only from the waist down." },
    { year: '2017', text: 'The Florida Project keeps the camera at the eye level of its young characters living in a Florida motel.' },
  ],
  artistry:
    "The hip-level shot shows that camera height can be a worldview. For Ozu, the low camera is a way of sitting down with the characters in a Japanese home rather than standing over them; part of the calm and respect in his films comes from that. For Spielberg or Sean Baker, a child's height is a way for adult audiences to briefly forget what they know and see the world again with the eagerness or fear of childhood.\n\nThe weakness is that the angle is easily used halfway: the camera drops for a few scenes to look like a child, then returns to adult height, leaving the scale of the film's world unsteady. It is also easily misread as a heroic low angle when the camera tilts up at adults. The films that use it best are steadfast: once they choose a height, they keep it as a rule of the film's world.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 1 },
  moods: ['subjectivity', 'vulnerability', 'calm', 'nostalgia'],
  related: [
    { id: 'shoulder-level', note: 'One step higher: nearly level, with little sense of looking up.' },
    { id: 'knee-level', note: 'One step lower: the world grows even bigger and adults become pairs of legs.' },
    { id: 'low-angle', note: "When a hip-level camera tilts up to catch a standing person's face, it comes close to a low angle." },
    { id: 'cowboy-shot', note: 'A shot size cutting at mid-thigh, associated with Westerns and often paired with a camera placed around hip height.' },
    { id: 'over-the-hip', note: 'A frame over the hip of a nearby standing person usually places the camera at this height.' },
    { id: 'point-of-view', note: "At a child's height, the hip-level shot often serves as the point of view of a young character." },
  ],
  references: [
    { title: 'Ozu and the Poetics of Cinema', author: 'David Bordwell', year: 1988, kind: 'book', note: "Analyzes Ozu's camera height and low camera placement." },
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
