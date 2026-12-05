import type { Technique } from '../../../types';

export default {
  id: 'planimetric-composition',
  category: 'composition',
  name: 'Planimetric Composition',
  nameVi: 'Bố cục mặt phẳng',
  aliases: ['Planimetric shot', 'Planar composition', 'Tableau'],
  tagline: 'The camera looks perpendicular at the wall behind, and the characters line up parallel to the frame as if on a flat plane.',
  definition:
    'Planimetric composition is a type of framing in which the camera is set perpendicular to the background plane, usually a wall, and the characters and objects are arranged parallel to that plane. The image looks as flat as a stage seen from the middle of the stalls or a lineup in front of an ID-photo camera: characters stand side by side, facing the camera or turned fully sideways, the base of the wall runs horizontally across the frame, and depth is reduced as far as possible.\n\nThe opposition between “planar” and “recessional” composition comes from the art historian Heinrich Wölfflin and was brought into film studies by David Bordwell. Planimetric composition is the opposite of [[depth-staging|depth staging]] and differs from [[one-point-perspective|one-point perspective]]: one-point perspective also looks straight at a wall but exploits the lines receding to the vanishing point, while planimetric composition pushes everything onto a single layer, often close to the background.',
  purpose: [
    'Create observational distance: the audience faces the characters as they would a painting or a stage, and is rarely invited to step into the space.',
    'Generate dry, absurd humor: deadpan faces lined up looking straight out, action unfolding as if in a comic-strip panel, making the situation strange and funny.',
    'Display order and control: the squared-off composition suggests a meticulously arranged world, sometimes to the point of suffocation.',
    'Put everything on the same level: no one is favored by size or depth, and characters and objects carry equal visual weight.',
    'Bring out color and shape: when depth is flattened, the color fields of walls and costumes and the outlines of objects become the subject.',
  ],
  whenToUse: [
    'Films with a deadpan, satirical or fairy-tale tone, where the artificiality of the frame is part of the intent.',
    'Group scenes where the audience needs to compare characters as equals: a council, a family, a waiting line.',
    'Scenes of a character facing a system, an apparatus, a procedure: an interrogation room, an office, a reception desk.',
    'A lateral tracking shot following a character down a corridor or a row of rooms, or across a cutaway set like a dollhouse.',
    'Not suitable for scenes that need emotional immersion or suspense in depth; the flatness keeps the audience on the outside.',
  ],
  howTo: [
    'Set the camera perpendicular to the background wall, checking with a level and making sure the base of the wall is parallel to the bottom edge of the frame. A few degrees off and the composition slides into a diagonal.',
    'Bring the characters close to the background, about 1–2 m from the wall, to reduce depth; line them up horizontally, facing the camera or turned a full 90 degrees.',
    'Choose a 25–40mm lens (Super 35) placed head-on: wide enough to take in the whole line of people without bending straight lines; avoid ultra-wide lenses that distort the edges of the wall.',
    'Use even, soft light with few cast shadows so the background plane is not broken into deeper and shallower zones; choose wall and costume colors deliberately.',
    'For movement, use a dolly on track parallel to the wall (lateral tracking), or a decisive 90-degree whip pan between two flat frames.',
    'Set the camera at eye or chest height, neither tilted down nor up, to keep the neutral feel of an architectural elevation drawing.',
    'On a low budget: a plain colored wall, a locked-off camera on a tripod and actors standing in a row are enough for a clear planimetric frame.',
  ],
  pitfalls: [
    'The camera a few degrees off perpendicular, so the wall lines run at a slant, and the composition loses its sense of intent and looks like a mistake.',
    'Repeating flat symmetrical frames in every scene turns the film into a Wes Anderson copy instead of giving it its own voice.',
    "Actors standing stiffly when the film's tone does not justify it, so the scene becomes artificial in the bad sense.",
    'Neglecting the background: when depth is flattened, a power outlet or a stain on the wall stands out as much as a subject.',
  ],
  specs: [
    { label: 'Camera direction', value: 'Perpendicular to the background wall, head-on' },
    { label: 'Lens', value: '25–40mm (Super 35), avoiding distortion of straight lines' },
    { label: 'Distance to background', value: 'About 1–2 m' },
    { label: 'Common movement', value: 'Lateral track parallel to the wall, 90-degree pan' },
  ],
  variants: [
    {
      name: 'Frontal lineup',
      text: 'Characters stand or sit in a row, all facing the camera as in an ID photo. Common in Takeshi Kitano, Aki Kaurismäki and Wes Anderson.',
    },
    {
      name: 'Profile dialogue',
      text: 'Two characters stand facing each other, both turned 90 degrees to the camera, like two paper cutouts on a flat surface.',
    },
    {
      name: 'Lateral track',
      text: 'The camera runs parallel to the wall following the character, the space scrolling past like a hand scroll or a side-scrolling video game level.',
    },
    {
      name: 'Dollhouse',
      text: 'A cutaway set, with the camera looking into the cross-section and gliding across several rooms and floors as if looking into a model.',
    },
  ],
  examples: [
    {
      film: 'A Trip to the Moon',
      year: 1902,
      director: 'Georges Méliès',
      scene:
        'A society of astronomers debates a flight to the Moon in a meeting hall painted on a backdrop. The camera stays still, looking head-on as if from the audience seats, while the characters cross the frame in front of the flat backdrop.',
      why: 'Méliès made films the way he staged a magic show in the theater, and the flat, frontal frame was his natural convention. Modern planimetric composition, when used deliberately, recalls exactly that artificial, theatrical quality of early cinema.',
    },
    {
      film: 'Weekend',
      year: 1967,
      director: 'Jean-Luc Godard',
      craft: 'Cinematography: Raoul Coutard',
      scene:
        'A married couple drives past a long traffic jam on a country road. The camera tracks laterally, parallel to the road, for several minutes, passing a long line of cars, people playing cards, children playing ball, and finally the scene of an accident with bodies.',
      why: 'Godard turns the traffic jam into a horizontal scroll about consumer society, where everything from games to death is laid out on the same plane. The flat track keeps the audience in the position of a cold observer.',
    },
    {
      film: 'Oldboy',
      year: 2003,
      director: 'Park Chan-wook',
      craft: 'Cinematography: Chung Chung-hoon',
      scene:
        'Oh Dae-su fights an entire gang of thugs with a hammer in a narrow corridor. The camera tracks laterally, parallel to the corridor wall, in one continuous shot, watching the fight from the side.',
      why: 'The flat composition turns the fight into a side-scrolling video game level, as many critics have noted. With no close-ups and no dramatic angles, the audience sees the full exhaustion and brutality of Dae-su almost in real time.',
    },
    {
      film: 'The Life Aquatic with Steve Zissou',
      year: 2004,
      director: 'Wes Anderson',
      craft: 'Cinematography: Robert Yeoman',
      scene:
        'Steve Zissou introduces his ship, the Belafonte. The set is a lengthwise cross-section of the ship built like a dollhouse, and the camera tracks sideways and rises and falls through each deck and each room, where crew members work in their own compartments.',
      why: "The flat cross-section shows that the ship is a little world Zissou built for himself, tidy and slightly fake. It is one of the most emblematic images of Wes Anderson's planimetric style.",
    },
  ],
  history:
    "In 1915, in Principles of Art History, Heinrich Wölfflin distinguished Renaissance painting, which arranged its layers parallel to the picture plane, from Baroque painting, which pulled the eye along diagonals receding into space. That opposition between “planar” and “recessional” later became a tool for analyzing the film frame.\n\nEarly cinema was already flat: Georges Méliès and many other filmmakers set the camera head-on, like an audience looking at a stage. As editing and depth staging developed, the flat frontal frame came to be seen as primitive, and classical Hollywood favored three-quarter diagonal angles and depth. From the 1960s, European modernists, most notably [[jean-luc-godard|Godard]], returned to the flat frame as an aesthetic choice: colored walls, characters looking straight out, long lateral tracks.\n\nDavid Bordwell borrowed Wölfflin's term “planimetric” for this kind of image and traced it through many later directors, such as Hou Hsiao-hsien, Theo Angelopoulos and Takeshi Kitano. From the late 1990s, [[wes-anderson|Wes Anderson]] turned planimetric composition into an instantly recognizable signature, and through social media the frontal, symmetrical, pastel-wall frame became a popular aesthetic reaching well beyond cinema.",
  milestones: [
    { year: '1902', text: 'A Trip to the Moon is shot head-on in front of painted backdrops like a stage, the model of the flat frame in early cinema.' },
    { year: '1915', text: 'Heinrich Wölfflin sets out the opposition between planar and recessional composition in Principles of Art History.' },
    { year: '1967', text: "Godard's Weekend features a long lateral track past a traffic jam, turning the flat frame into social commentary." },
    { year: '1990s', text: 'David Bordwell brings the concept of “planimetric” into the stylistic analysis of modern cinema.' },
    { year: '2003', text: 'Oldboy stages its corridor fight in a flat lateral track, often compared to a side-scrolling video game.' },
    { year: '2004', text: 'The Life Aquatic with Steve Zissou builds the ship Belafonte as a dollhouse cross-section.' },
  ],
  artistry:
    "Planimetric composition runs against the instincts of classical film language, which treats depth as a sign of vitality and realism. That is precisely why it carries the force of a manifesto: it admits that the frame is a surface, a painting, a stage, and invites the audience to observe rather than identify. In Godard, flatness is critical distance; in Kitano, it is the stillness before sudden bursts of violence; in Wes Anderson, it is a miniature world controlled down to the last detail, as if to mask the characters' sadness.\n\nIts limit is that it is easy to recognize and easy to imitate. The frontal, symmetrical, plain-colored-wall frame has become an aesthetic filter for advertising and social media, often reduced to a cute surface with no point of view inside. Planimetric composition works best when the flatness means something: when characters are truly pinned against a surface, a system, a framework they cannot escape.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['objectivity', 'comedy', 'elegance', 'calm', 'isolation'],
  related: [
    { id: 'depth-staging', note: 'The opposite: action layered along the depth axis instead of spread across a flat plane.' },
    { id: 'one-point-perspective', note: 'Also head-on, but exploiting lines receding to a vanishing point instead of flattening depth.' },
    { id: 'center-framing', note: 'Often paired: the subject dead center in a flat, symmetrical frame.' },
    { id: 'tracking-shot', note: 'A lateral track parallel to the wall is the signature movement of planimetric composition.' },
    { id: 'profile-shot', note: 'Characters in a planimetric frame are usually either frontal or in full 90-degree profile.' },
    { id: 'static-shot', note: 'A locked-off flat frame emphasizes the painterly, theatrical quality of the image.' },
  ],
  references: [
    { title: 'On the History of Film Style', author: 'David Bordwell', year: 1997, kind: 'book' },
    { title: 'Principles of Art History', author: 'Heinrich Wölfflin', year: 1915, kind: 'book', note: 'The origin of the opposition between planar and recessional composition.' },
    { title: 'Wes Anderson // Centered', author: 'Kogonada', kind: 'video', note: "A video essay on Wes Anderson's frontal, symmetrical framing." },
    { title: 'Heinrich Wölfflin', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Heinrich_W%C3%B6lfflin' },
  ],
} satisfies Technique;
