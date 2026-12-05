import type { Technique } from '../../../types';

export default {
  id: 'pan',
  category: 'movement',
  name: 'Pan',
  nameVi: 'Lia máy ngang',
  aliases: ['Panning', 'Panorama shot', 'Panoramique', 'Pano'],
  tagline: 'The tripod stays put while the head swivels left or right, like a person turning their head to follow movement or scan a room.',
  definition:
    'A pan rotates the camera around its vertical axis while the tripod stays in one place. The name is short for panorama. In the frame, the scene slides horizontally from one edge to the other, but because the camera position does not change, the perspective does not change either: near and far objects cross the frame at the same speed, and no layer overtakes another.\n\nThat is what separates a pan from a [[tracking-shot]], where the whole camera body travels and the foreground moves faster than the background. A pan is turning your head to look; tracking is walking. The same kind of rotation in place on the horizontal axis, tilting up or down, is a [[tilt]]. When a pan is so fast the image dissolves into a smear, it becomes a [[whip-pan]], with an entirely different function.',
  purpose: [
    "Follow the action: keep a moving subject in frame without cutting, so the audience follows the character's full path at their real speed.",
    'Survey the space: sweep slowly across a room, a battlefield or a crowd so the audience can map the place for themselves before the story begins.',
    'Link two points of interest in real time: pan from speaker to listener, from cause to effect, preserving the spatial relationship that a cut would break.',
    "Reveal information: the pan stops on something the character has not seen or the audience did not expect, turning the camera's rotation into an answer.",
    "Look away: pan off the action at its most intense point so the rest happens off-screen, in the viewer's ears and imagination.",
  ],
  whenToUse: [
    'A character crosses the frame and you want to keep them at the same shot size without laying track.',
    'Opening a scene in a new location, when the audience needs to know who stands where, where the door is, and which direction the danger comes from.',
    'Dialogue among several people around a table, when panning with the conversation keeps a more natural rhythm than cutting back and forth.',
    'Chase scenes shot on a long lens: panning with the subject smears the background into streaks and noticeably heightens the speed.',
    'Do not pan when nothing leads the eye: no movement, no eyeline, no sound pulling the camera over. An unmotivated pan makes the audience aware of the operator.',
  ],
  howTo: [
    'Find the motivation for the pan: a person moving, a glance, a sound off-screen. A camera that turns half a beat after its motivation looks like a reaction; one that turns before it looks like it is leading.',
    'Lock the start and end frames as two complete compositions before thinking about the move between them. Rehearse with the actors to know the exact angle of rotation, usually 30–90°.',
    'Level the tripod precisely with the bubble on the bowl. A tripod out of level makes the horizon tilt progressively during the pan, and that cannot be fixed in post without cropping.',
    'Set the drag on the fluid head just heavy enough for an even move. Stand in the position for the end frame and twist your body back to the start frame, turning from the hips and shoulders, not the wrists.',
    'Keep to safe speeds at 24 fps with a 180° shutter: an object should take at least 5–7 seconds to cross the width of the frame, or the image will judder. The longer the lens, the faster the same angle of rotation looks.',
    'When panning with a person, leave more space in front of them than behind, and keep that lead room steady throughout the shot.',
    'Hold still for 2–3 seconds at the start and end so the editor has cut points. Ease in and ease out, and stop once on the right frame without hunting.',
    'On a budget: use a small fluid head, hook a rubber band to the pan bar and pull with it for a smoother move; or use a gimbal in pan-follow mode only.',
  ],
  pitfalls: [
    "Judder from panning at an in-between speed: go much slower, go fast enough to become a whip pan, or follow a subject so the viewer's eye has an anchor while the background blurs.",
    'Panning back and forth without purpose like watering a garden: every pan should have a destination and go in only one direction.',
    'Overshooting the stop and correcting back: it instantly reveals fumbling. Mark the end frame and rehearse until you brake on it cleanly.',
    'A horizon that tilts gradually because the tripod was not leveled, or verticals that skew from the rolling shutter of a CMOS sensor during fast pans.',
    'Using a pan instead of moving the camera: panning from a fixed point gives a flatter image than tracking because there is no parallax. If the scene needs the feeling of moving into the space, the camera has to move.',
  ],
  specs: [
    { label: 'Equipment', value: 'Tripod with a fluid head or a geared head' },
    { label: 'Safe speed at 24 fps', value: 'An object takes 5–7 seconds or more to cross the width of the frame' },
    { label: 'Angle of rotation', value: 'Usually 30–90°; 360° for a full-circle pan' },
    { label: 'Lens', value: 'Wide to normal lenses pan easily; 85mm and longer need a heavy head and high drag' },
    { label: 'Camera crew', value: 'One operator; add a focus puller when panning on a long lens' },
  ],
  variants: [
    {
      name: 'Follow pan',
      text: 'A pan that tracks a moving subject. On a long lens, the subject stays almost still in the frame while the background slides past in streaks, giving a very strong sense of speed.',
    },
    {
      name: 'Survey pan',
      text: 'A slow, exploratory pan across a space, often following the gaze of a character who has just walked in. The pace of the pan tells us whether they are relaxed, wary or overwhelmed.',
    },
    {
      name: '360° pan',
      text: "The camera turns one or more full circles around its axis. The whole crew and all the lights have to be hidden from every direction, so it is usually shot with the location's practical light.",
    },
    {
      name: 'Reframe pan',
      text: 'A very small pan that maintains the composition when an actor shifts position. Audiences almost never notice it, and it is the most common kind of pan in classical narrative film.',
    },
  ],
  examples: [
    {
      film: 'Stagecoach',
      year: 1939,
      director: 'John Ford',
      craft: 'Cinematography: Bert Glennon',
      scene:
        'From high above, the camera watches the tiny stagecoach crossing the valley. Then it pans quickly to the side and stops on a group of Apache warriors standing on a rocky outcrop, looking down.',
      why: 'A single pan tells the audience what the passengers do not yet know, and shows the real distance between prey and hunter. A cut could deliver the information, but it could not show the same space.',
    },
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Cinematography: Asakazu Nakai',
      scene: 'In the final battle in the rain, cameras with long lenses stand far off and pan with the bandit riders galloping through the village and with the samurai charging through the mud.',
      why: 'The long lens compresses space, and the pan keeps riders and horses in frame while fences and rooftops sweep past in streaks. The audience feels the speed and chaos and can still follow who is where.',
    },
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      director: 'Sergio Leone',
      craft: 'Cinematography: Tonino Delli Colli',
      scene:
        "Tuco runs in circles around Sad Hill cemetery looking for the grave where the gold is buried. A long lens pans with him faster and faster, and the thousands of crosses behind him blur into a spinning band to Morricone's music.",
      why: 'The pan turns greed into vertigo. The character stays fixed in the frame while the world around him dissolves, exactly the state of a man about to lay his hands on the treasure.',
    },
    {
      film: 'Blow Out',
      year: 1981,
      director: 'Brian De Palma',
      craft: 'Cinematography: Vilmos Zsigmond',
      scene:
        'Jack returns to his workroom and discovers that every one of his tapes has been erased. The camera, placed in the middle of the room, spins continuously through several revolutions as he rushes from one machine to another tape shelf.',
      why: 'A circular pan with no stopping point captures the panic precisely: whichever way he turns, there is only the hiss of blank tape. The room where Jack once controlled everything now whirls around him.',
    },
    {
      film: 'It Follows',
      year: 2014,
      director: 'David Robert Mitchell',
      craft: 'Cinematography: Mike Gioulakis',
      scene:
        'Jay and her friends go to their old school to look up records. The camera, set in the middle of a corridor, pans slowly through a full circle; each time the frame sweeps past the row of glass doors, a figure is walking straight toward them, closer than the time before.',
      why: "The film teaches the audience that the threat is always walking toward you from some direction. The unhurried 360° pan forces viewers to keep watch on the characters' behalf and wait for the frame to return to the dreaded direction.",
    },
  ],
  history:
    "The first pans appeared in cinema's very first decade, when actuality films wanted to take in a view wider than the frame, and many of them carried the word Panorama in their titles. In 1897 the British filmmaker Robert W. Paul had a rotating head built so he could film the whole procession for Queen Victoria's Diamond Jubilee. By The Great Train Robbery (1903), Edwin S. Porter was panning with the bandits as they jumped from the engine and ran toward their horses: the pan had begun to serve the story.\n\nIn the [[classical-hollywood|classical Hollywood]] era, heavy cameras sat on geared heads with two cranks, and the small reframing pan that followed the actors became an invisible gesture present in almost every scene. In 1946 Eric Miller in Australia filed a patent for a fluid head that used viscous fluid to damp movement; in the United States, Chadwell O'Connor developed a similar head. From then on, one person could pan smoothly with a single handle.\n\nIn the second half of the century, [[akira-kurosawa|Akira Kurosawa]] paired the pan with the long lens to create speed, direct cinema documentaries panned handheld between people talking, and [[brian-de-palma|Brian De Palma]] made the 360° pan a signature. Today remote heads and gimbals make panning easier than ever, but the judder limit at 24 fps is exactly where it always was.",
  milestones: [
    { year: '1897', text: "Robert W. Paul uses a rotating camera head to pan with the procession for Queen Victoria's Diamond Jubilee." },
    { year: '1903', text: 'The Great Train Robbery: the camera pans with the bandits as they leave the train, one of the earliest storytelling pans.' },
    { year: '1946', text: 'Eric Miller files a patent for the fluid head, the basis for every smooth tripod pan that followed.' },
    { year: '1954', text: 'Seven Samurai: Kurosawa shoots with multiple cameras on long lenses, panning with the action so the background smears into streaks.' },
    { year: '1981', text: "Blow Out: De Palma's multi-revolution 360° pan in the studio where every tape has been erased." },
    { year: '2018', text: "Alfonso Cuarón's Roma uses slow pans on 65mm as the main narrative rhythm of the entire film." },
  ],
  artistry:
    "The pan is the camera movement closest to human looking: we stand in one place and turn our heads. That is why it draws little attention, preserves continuous time and space, and is the natural tool of directors who want to observe rather than intervene. [[alfonso-cuaron|Alfonso Cuarón]] builds Roma on slow pans through the house, letting the family and the housekeeper drift in and out of frame like memories.\n\nThe pan's limit lies in that very stillness. No change of position means no change of perspective, so a long pan can look as flat as a view through binoculars, and many filmmakers pan only because they have not found a better place to put the camera. The pans that stay with us usually have a destination that changes the meaning of their starting point, or come with a long lens and a running subject, when the camera's stillness throws the speed of everything else into relief.",
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['objectivity', 'realism', 'revelation', 'tension'],
  related: [
    { id: 'tilt', note: 'Also a rotation in place, but on the other axis: tilting up and down. The two moves often combine into a diagonal.' },
    { id: 'whip-pan', note: 'A pan so fast the image smears, used as a transition or a rhythmic accent instead of letting the audience read the space.' },
    { id: 'tracking-shot', note: 'The easiest to confuse: tracking moves the whole camera, creating parallax between the layers of the scene; a pan only rotates, so it has none.' },
    { id: 'static-shot', note: 'A pan is a static shot allowed to turn its head; the tripod still does not move.' },
    { id: 'follow-shot', note: 'Following a character can be done by panning in place or by moving with them; panning keeps the audience in the position of an onlooker.' },
    { id: 'reveal-shot', note: 'The pan is the cheapest way to reveal: turn the frame toward information lying just outside its edge.' },
    { id: 'telephoto-lens', note: 'A long lens magnifies pan speed and blurs the background, the action formula of Kurosawa and Leone.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: "The Five C's of Cinematography", author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Panning (camera)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Panning_(camera)' },
  ],
} satisfies Technique;
