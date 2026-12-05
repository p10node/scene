import type { Technique } from '../../../types';

export default {
  id: 'center-framing',
  category: 'composition',
  name: 'Center Framing',
  nameVi: 'Bố cục trung tâm',
  aliases: ['Central framing', 'Symmetrical composition', 'Crosshair framing'],
  tagline: "The subject stands exactly on the frame's vertical axis, while the left and right halves either mirror each other or step back to make room for it.",
  definition:
    'Center framing places the subject on the vertical center line of the frame. In its strictest form it comes with symmetry: architecture, props and secondary characters balance on either side like a mirror image, and the camera sits perpendicular to the background, looking straight ahead. In a looser form, all it takes is for the most important point (a face, a pair of eyes, a gun) to stay in the middle of the frame, while the sides can be cluttered.\n\nUnlike the [[rule-of-thirds]], which creates balance by going off center and using counterweights, center framing creates an absolute, static balance. That very stillness gives it many opposing shades depending on context: solemn, powerful, cold, doll-like and comic, or simply easy to follow when an action scene is cut very fast.',
  purpose: [
    'Create gravity and authority: the axis of symmetry is the language of temples, thrones and ceremonies, and a character standing on that axis borrows its weight.',
    'Unsettle through excessive order: when everything is balanced to the centimeter, the world looks arranged by an invisible will, a feeling Kubrick exploited thoroughly.',
    'Confront the viewer directly: a face in the center of the frame looking almost straight into the lens puts the audience in the position of the one being looked at, with nowhere to retreat.',
    "Keep the audience's eye in place during fast cutting: if every shot's point of interest sits in the center, the eye does not have to search after each cut and the action stays readable at a very high pace.",
    'Generate dry humor and a storybook quality: a character standing upright, center frame, in a world as tidy as a model, is funny before doing anything at all.',
  ],
  whenToUse: [
    'Scenes of ceremony, judgment or coronation, or whenever a character holds total power over the space around them.',
    'Corridors, archways, bridges, churches, any architecture with a built-in axis of symmetry. Combine with [[one-point-perspective]] for added depth.',
    'Fast-cut action sequences under 2 seconds per shot: lock the point of interest in the center so the audience does not get lost.',
    'Moments when a character speaks directly to the audience or faces a choice they cannot dodge.',
    'Avoid it for ordinary dialogue scenes that need to feel natural: two people each centered in a pair of reverse shots will seem to be talking to the audience rather than to each other, unless that is the intent.',
  ],
  howTo: [
    "Find the location's axis before placing the camera: the middle of a corridor, the center of a doorway, a grout line in the floor tiles. Measure in from both walls and mark the center with tape on the floor.",
    'Put the camera exactly on the axis, level it in both directions, and do not pan off even by 1–2 degrees. Small errors show up glaringly in straight lines near the edges of the frame.',
    'Choose the focal length to suit the intent: 18–27mm so the wall lines run toward the center and the space swallows the character, 40–50mm when you want the background plane flat like a stage backdrop.',
    "Place the actor's mark on the axis, with the bridge of the nose on the frame center. On the monitor, turn on a center cross instead of the thirds grid.",
    'Dress both sides for balance: props, practical lights and extras arranged in pairs. To soften the rigidity, keep the architecture symmetrical but let one detail break it.',
    'If the camera moves, travel straight along the axis (dolly or Steadicam pushing in or pulling out) or track sideways perpendicular to it. A diagonal move breaks the symmetry immediately.',
    'For action sequences, agree with the operator and the editor on a shared aiming point for every shot. Shoot a little wide so post can re-center by a few percent.',
    'On a low budget: a tripod with a bubble level, a tape measure and a roll of tape are enough to find the axis. Fix small tilts and off-center errors with a crop in post.',
  ],
  pitfalls: [
    'Almost symmetrical: a few centimeters off or half a degree of tilt looks like a mistake rather than a style. Either balance it perfectly or break it decisively.',
    "Turning it into a formula: if every film is as symmetrical as Wes Anderson's, it is just imitation. Symmetry needs a reason rooted in the character or the film's world.",
    'The dead frame: subject in the center, flat background, no foreground layer or leading lines. Add depth or movement along the axis to bring the frame to life.',
    'Excess headroom from the habit of centering the face vertically too. In a close-up the eyes should sit a little above frame center; the vertical axis is what needs to be locked.',
    'Forgetting the cropped versions: a symmetrical 2.39:1 frame easily falls apart when cut down to 16:9 or 9:16 unless the center stays fixed.',
  ],
  specs: [
    { label: 'Camera position', value: "On the location's axis of symmetry, perpendicular to the background" },
    { label: 'Lens', value: '18–27mm for deep corridors; 40–50mm for a flat background' },
    { label: 'Tolerance', value: 'Leveled in both directions, less than 1 degree off' },
    { label: 'Frame guide', value: 'Center cross' },
    { label: 'Suitable movement', value: 'Dolly or Steadicam along the axis, lateral track perpendicular to it' },
  ],
  variants: [
    {
      name: 'Mirror symmetry',
      text: 'The two halves of the frame are almost perfectly identical, with the subject on the axis. The Kubrick and Wes Anderson approach, usually paired with a frontal camera and architecture with a clear axis.',
    },
    {
      name: 'Asymmetrical center',
      text: 'The subject is centered but the two sides differ. It keeps the directness without the rigidity, common in close-ups looking straight into the lens.',
    },
    {
      name: 'Central point of interest',
      text: "The method Mad Max: Fury Road uses: the frame does not need to be balanced, only the most important thing in each shot needs to sit in the center so the audience's eye stays still across the cuts.",
    },
    {
      name: 'Two characters mirrored across the axis',
      text: 'No one is in the middle; two people stand equidistant from the frame center. The center line becomes the boundary, or the relationship, between them.',
    },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujirō Ozu',
      craft: 'Cinematography: Yūharu Atsuta',
      scene:
        'In conversation scenes, Ozu shoots each person almost head-on, places them in the center of the frame and has them look just past the lens, with the camera low at the eye level of someone seated on a tatami mat.',
      why: "Each character is given a whole frame of their own, balanced and equal. The audience takes the listener's seat and feels both the courtesy and the distance between parents and children.",
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott; Steadicam: Garrett Brown',
      scene:
        'Danny rides his tricycle around a corner into a corridor and sees the twin sisters standing dead center at the far end, the two walls of floral wallpaper running symmetrically toward them.',
      why: 'The perfect symmetry shows that the hotel has its own order and is waiting for the boy. Nothing lunges at the camera; the fear comes from how perfectly composed the frame is.',
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Cinematography: Tak Fujimoto',
      scene:
        "In Clarice's meetings with Hannibal Lecter, the two are shot in close-up, faces centered and looking straight into the lens instead of off to the side as in conventional dialogue scenes.",
      why: 'The audience is stared through by Lecter exactly as Clarice is. Center framing turns the interrogation into an intrusion the viewer cannot avoid.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Cinematography: Robert Yeoman',
      scene: 'The pink hotel facade, the reception lobby and the corridors are all shot head-on, with M. Gustave and Zero standing on the center line of frames as balanced as a clock face.',
      why: 'A world as tidy as a pastry box mirrors a character who treats etiquette as a way of life. When the violence of history breaks in, that balance makes the loss all the sharper.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Cinematography: John Seale; Editing: Margaret Sixel',
      scene: "Throughout the desert chases, Furiosa's face, a steering wheel, a thunderstick or a flipping vehicle always sits close to the exact center of the frame, in shot after shot.",
      why: "The film has around 2,700 cuts. Because the point of interest never moves, the audience's eye does not have to search again after each cut, and the action stays clear however relentless it gets.",
    },
  ],
  history:
    "Placing the subject in the center of the frame is cinema's oldest compositional habit. The first films of the Lumière brothers and Georges Méliès were shot as if looking at a stage: a static camera, head-on, the performers in the middle. As [[classical-hollywood|classical Hollywood]] took shape, David Bordwell points out, the frame still favored the central zone for human bodies and faces, only opening out to the sides when dialogue needed room for eyelines. Widescreen in 1953 made the center zone narrow relative to the frame, and showing wide films on 4:3 television forced many cinematographers to keep the main action in the middle so it would not be cropped out.\n\nCenter framing became an auteur signature in the second half of the 20th century. [[yasujiro-ozu|Ozu]] shot people in conversation almost head-on. [[stanley-kubrick|Stanley Kubrick]], a former photographer for Look magazine, combined the axis of symmetry with wide-angle lenses and one-point perspective from Paths of Glory (1957) to The Shining (1980), turning order into a source of fear. [[wes-anderson|Wes Anderson]] inherited that precision but shifted its tone toward humor and nostalgia.\n\nIn 2015, Mad Max: Fury Road gave center framing a purely technical function. Cinematographer John Seale has said that George Miller kept asking for the viewfinder crosshairs to be placed on an actor's nose or on a gun, so that Margaret Sixel's very fast cutting would not send the viewer's eye racing around the frame.",
  milestones: [
    { year: '1895–1905', text: 'Lumière and Méliès films are shot head-on with the subject in the center, following the habits of watching a stage.' },
    { year: '1953', text: "Tokyo Story shows Ozu's head-on, near-center way of shooting dialogue at its most mature." },
    { year: '1957', text: 'Paths of Glory: Kubrick begins using the axis of symmetry and one-point perspective as a visual signature.' },
    { year: '1980', text: "The Shining brings symmetrical composition into horror, with Steadicam tracking down the axis of the Overlook Hotel's corridors." },
    { year: '1996', text: 'Bottle Rocket launches the career of Wes Anderson, who would later make frontal symmetry the most recognizable style in contemporary cinema.' },
    { year: '2015', text: 'Mad Max: Fury Road keeps the point of interest centered throughout to support a cutting pace of around 2,700 cuts.' },
  ],
  artistry:
    "Photography manuals often file center framing under beginner's mistakes, and it is true that used unconsciously it produces flat, directionless frames. But in the hands of someone in control, it is one of the most strongly characterful compositions, because it exposes the hand that arranged it. Kubrick used that to suggest an inhuman order, Anderson uses it to build fragile miniature worlds, and Jonathan Demme used it to erase the safe distance between audience and character.\n\nIts limit is that it is too easy to recognize. After Wes Anderson's success, frontal symmetry flooded advertising, music videos and social media until it became an aesthetic filter, pretty but saying nothing. The uses that hold up over time all tie symmetry to meaning: a character who believes in order, is imprisoned by order, or is about to see order shatter. The lesson of Fury Road is humbler and more practical: sometimes you center the frame simply because it is the kindest thing to do for the viewer's eye.",
  ratings: { difficulty: 2, impact: 4, ubiquity: 4, cost: 1 },
  moods: ['power', 'elegance', 'unease', 'comedy', 'objectivity'],
  related: [
    { id: 'rule-of-thirds', note: 'The opposite choice: balance through off-center placement and counterweight rather than through the center line.' },
    { id: 'one-point-perspective', note: 'Its most frequent companion: straight lines running to a vanishing point right at frame center, behind the subject.' },
    { id: 'planimetric-composition', note: 'A flat composition with the camera perpendicular to the background, which often brings symmetry and a centered character with it.' },
    { id: 'direct-address', note: 'A centered character looking straight into the lens is the final step of directness.' },
    { id: 'frame-within-frame', note: 'Doors, arches and windows placed on the axis create a symmetrical frame within a frame around the subject.' },
    { id: 'wide-angle-lens', note: 'A wide angle stretches the converging lines on either side, making the axis of symmetry deeper and more overwhelming.' },
  ],
  references: [
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Discusses balanced and unbalanced frames and the meaning of each choice.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Analyzes symmetrical and asymmetrical balance as a visual component.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Composition (visual arts)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Composition_(visual_arts)' },
  ],
} satisfies Technique;
