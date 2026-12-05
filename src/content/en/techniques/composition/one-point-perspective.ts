import type { Technique } from '../../../types';

export default {
  id: 'one-point-perspective',
  category: 'composition',
  name: 'One-Point Perspective',
  nameVi: 'Phối cảnh một điểm tụ',
  aliases: ['Single-point perspective', 'Central perspective', 'Kubrick perspective'],
  tagline: "Every line running into depth rushes toward a single point in the middle of the frame, pulling the audience's eye in like a tunnel.",
  definition:
    'One-point perspective appears when the camera looks straight down a space whose parallel lines recede into the distance: a corridor, rail tracks, a trench, a path between two rows of trees. In the frame, those lines converge on a single vanishing point, usually at the center of the frame or on its central axis. Surfaces facing the camera, such as the end wall or a door, stay square and undistorted.\n\nThis composition almost always goes hand in hand with [[center-framing]]: the subject stands on the axis, right in front of or exactly at the vanishing point. It differs from two-point perspective, which arises when the camera looks diagonally into the corner of a room or building and feels more natural and less imposed. One-point perspective feels the opposite: the space has a direction and a destination, and the audience is drawn toward it.',
  purpose: [
    "Create a pull into depth: the converging lines act as arrows, and the viewer's eye goes straight to the vanishing point before it has a chance to look anywhere else.",
    'Suggest fate and the absence of escape: the space has only one direction, and the character can only advance or have something advance on them.',
    'Impose a cold order on the world: geometry this perfect makes the setting look like a machine or an institution, with people as mere details within it.',
    'Amplify movement along the axis: when the camera pushes in or pulls back, walls and floor stream out to the four edges of the frame, and speed feels much stronger than in a lateral move.',
    'Create suspense at the vanishing point: the farthest, smallest point in the frame is where whatever the audience fears or awaits will appear.',
  ],
  whenToUse: [
    'A character entering a place of no return: a trench, a hospital corridor, a prison, a tunnel.',
    'Institutional settings that need to look impersonal and systematic: barracks, offices, hotels, spaceships.',
    'A shot following or leading a character along a long axis, when you need a sense of being swept along.',
    'Ending a film or a chapter with a character receding into the distance or approaching along a straight road.',
    'Avoid it for everyday scenes that need looseness and randomness: the tight geometry will make everything look staged.',
  ],
  howTo: [
    'Choose a location with parallel lines at least 8–10 m long running into depth. The narrower and longer the corridor, the sharper the convergence.',
    'Find the central axis with a tape measure and mark it on the floor. Put the camera exactly on the axis, leveled, with no pan and no tilt.',
    'Choose the camera height to set the vanishing point vertically: at eye level the vanishing point sits at eye level; lowering the camera to 40–60 cm gives the floor more of the frame, pushes the ceiling up, and makes the space look taller and grander.',
    'Use a 14–25mm wide-angle lens (Super 35 format) to exaggerate the convergence. Choose a lens with little distortion, because barrel distortion bends straight lines near the edges.',
    'Stop down to T5.6–T8 to hold focus from the foreground to the vanishing point. See also [[deep-focus]] if you need deep focus in low light.',
    'Place the actor on the axis. To make them small, put them near the vanishing point; to make them dominant, bring them into the foreground with their head covering the vanishing point exactly.',
    'If the camera moves, travel straight along the axis on a dolly, [[steadicam]] or gimbal. Keep the speed steady and the vanishing point still in the frame, since any lateral wobble shows.',
    'On a low budget: put the camera on a wheelchair, a hand truck or a skateboard on a smooth floor, and lay a strip of tape down the middle of the floor as a guide for the person pushing.',
  ],
  pitfalls: [
    'The camera off axis or panned a few degrees: the vanishing point drifts off center, the two walls are no longer balanced, and the frame looks clumsy instead of deliberate.',
    'An empty, glaringly bright vanishing point, such as a blown-out window at the end of the corridor, steals all the attention from the character. Cover part of it, put the subject in it, or bring down the light at the end of the axis.',
    'Using it constantly makes the film rigid and like an exercise in imitating Kubrick. Intercut with diagonal and flat frames so each return to the axis carries weight.',
    'A lens too wide placed too close to an actor distorts the face and limbs near the edges of the frame. Keep people in the central area or move the camera back.',
  ],
  specs: [
    { label: 'Lens', value: '14–25mm (Super 35), low barrel distortion' },
    { label: 'Aperture', value: 'T5.6–T8 for focus all the way to the vanishing point' },
    { label: 'Camera position', value: 'Exactly on the central axis, leveled, no pan' },
    { label: 'Camera height', value: 'Eye level, or 40–60 cm for a low angle' },
    { label: 'Location depth', value: 'At least 8–10 m of parallel lines' },
    { label: 'Movement', value: 'Dolly, Steadicam or gimbal pushing in or pulling out along the axis' },
  ],
  examples: [
    {
      film: 'The Third Man',
      year: 1949,
      director: 'Carol Reed',
      craft: 'Cinematography: Robert Krasker',
      scene:
        'The final shot: a dead-straight cemetery road between two rows of bare trees. Anna walks from the farthest point toward the camera and passes Holly, who is waiting at the roadside, without looking at him.',
      why: 'The camera holds still for more than a minute, and the road has only one direction. The audience has enough time to hope and then watch that hope walk straight out of the frame.',
    },
    {
      film: 'Paths of Glory',
      year: 1957,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Georg Krause',
      scene:
        'Colonel Dax walks along the trench before the attack. The camera tracks backward in front of him, and the two trench walls and the soldiers pressed against them converge behind his back.',
      why: 'The trench becomes a corridor with no turnings. The soldiers are trapped between two walls of earth and their orders, with only one way to go: forward.',
    },
    {
      film: 'Last Year at Marienbad',
      year: 1961,
      director: 'Alain Resnais',
      craft: 'Cinematography: Sacha Vierny',
      scene: 'The camera glides down the endless corridors of a baroque hotel, then opens onto a French formal garden with straight paths and motionless figures.',
      why: "The perfect geometry contrasts with the characters' hazy memories. The more ordered the space, the harder the story is to grasp, like a labyrinth made of straight lines.",
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Geoffrey Unsworth',
      scene:
        'The Stargate sequence: bands of colored light split from a point at the center of the frame and rush toward the viewer. Before that, the interior of the Discovery is repeatedly shot down its axis.',
      why: 'The vanishing point becomes a metaphysical destination. Here one-point perspective no longer describes a place but a movement toward the unknown.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott; Steadicam: Garrett Brown',
      scene:
        'Danny rides his tricycle through the corridors of the Overlook Hotel. The Steadicam follows close behind him, just above floor level, as the walls and carpet stream past on either side.',
      why: 'Every corner opens onto a new axis with a new vanishing point, and the audience learns that something terrifying will be waiting there. The geometry creates suspense before anything appears.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Cinematography: Robert Yeoman',
      scene: 'The carpeted corridors, the grand lobby and the prison are all shot down their axes, with characters running straight toward the vanishing point or running from it toward the camera.',
      why: "Anderson keeps Kubrick's precision but changes the tone: the converging lines become running tracks for physical comedy, rhythmic like animation.",
    },
  ],
  history:
    "One-point linear perspective was an invention of Renaissance painting. The architect Filippo Brunelleschi is usually credited with demonstrating the principle in Florence sometime between about 1415 and 1425, and Leon Battista Alberti codified it in his treatise De pictura (1435). Leonardo da Vinci's The Last Supper, with its vanishing point placed right behind the head of Jesus, is the most familiar example of using geometry to dictate where the eye must look.\n\nA camera lens produces linear perspective on its own, so cinema had this tool from day one. Even so, early films and [[classical-hollywood|classical Hollywood]] favored diagonal angles because they gave a more natural sense of space. One-point perspective appeared sporadically in solemn or fateful moments, such as the final shot of The Third Man (1949).\n\n[[stanley-kubrick|Stanley Kubrick]] was the one who turned it into a system. From the trench in Paths of Glory (1957) to the Discovery, the corridors of the Overlook and the barracks in Full Metal Jacket (1987), he repeated the same structure: a wide-angle lens, the camera on the axis, the character in the center of the frame. The arrival of the Steadicam in the mid-1970s let the camera glide along the axis without track. In 2012, kogonada's supercut Kubrick // One-Point Perspective spread widely online and tied Kubrick's name firmly to the technique. [[wes-anderson|Wes Anderson]] and many later directors have continued to use it with their own inflections.",
  milestones: [
    { year: 'c. 1415–1425', text: 'Brunelleschi demonstrates the principle of linear perspective in Florence.' },
    { year: '1435', text: 'Alberti writes De pictura, codifying the construction of one-point perspective for painters.' },
    { year: '1949', text: 'The Third Man ends with a long static shot down a dead-straight cemetery road, a model of the vanishing point as fate.' },
    { year: '1957', text: "Paths of Glory: the tracking shot back down the trench begins the run of one-point perspective in Kubrick's films." },
    { year: '1968', text: '2001: A Space Odyssey takes the vanishing point into outer space, culminating in the Stargate sequence.' },
    { year: '1980', text: "The Shining combines one-point perspective with a low Steadicam following Danny's tricycle." },
    { year: '2012', text: "kogonada's video Kubrick // One-Point Perspective popularizes the term with online audiences." },
  ],
  artistry:
    'The power of one-point perspective lies in being both geometry and point of view. Renaissance painting used it to put humanity at the center of an ordered universe. Kubrick kept that order but took away the consolation: in his films, the converging lines lead to war, machines, madness. That is why critics read the composition as the mark of a cold, omniscient, sometimes inhuman gaze.\n\nThe downside is that it is too easy to recognize and too easy to imitate in form. A corridor shot perfectly on axis is not enough to create meaning: if the story is not about order, control or fate, the frame is merely a quotation. The best uses usually add an element of time: the camera drifting slowly toward the vanishing point, a figure growing larger from the distance, or a static shot held long enough for the audience to feel the pull of that point for themselves.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 3, cost: 2 },
  moods: ['dread', 'awe', 'elegance', 'unease', 'isolation'],
  related: [
    { id: 'center-framing', note: "Almost always together: the subject and the vanishing point both sit on the frame's central axis." },
    { id: 'leading-lines', note: 'One-point perspective is the strictest case of leading lines: every line points to the same place.' },
    { id: 'wide-angle-lens', note: 'A short focal length exaggerates the convergence, making the space deeper and longer than it really is.' },
    { id: 'deep-focus', note: 'Deep focus is needed so both the foreground and the vanishing point read clearly.' },
    { id: 'steadicam', note: 'The tool that lets the camera glide along the axis through corridors and up staircases without track.' },
    { id: 'planimetric-composition', note: 'Both set the camera perpendicular to the background, but planimetric composition flattens depth while one-point perspective emphasizes it.' },
    { id: 'dolly-in', note: 'Pushing the camera straight along the axis makes the converging lines stream out to the edges of the frame, increasing the sense of being pulled in.' },
  ],
  references: [
    { title: 'Kubrick // One-Point Perspective', author: 'kogonada', year: 2012, kind: 'video', note: "A supercut of one-point perspective frames from Kubrick's films." },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'The chapter on deep space explains the role of the vanishing point and converging lines.' },
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Perspective (graphical)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Perspective_(graphical)' },
  ],
} satisfies Technique;
