import type { Technique } from '../../../types';

export default {
  id: 'ground-level',
  category: 'angle',
  name: 'Ground-Level Shot',
  nameVi: 'Góc sát đất',
  aliases: ['Ground shot', 'Floor-level shot'],
  tagline: 'The lens sits right on the ground: gravel, water and floorboards fill half the frame, and people loom like giant masses.',
  definition:
    "A ground-level shot places the camera on or just above the ground, with the lens a few centimeters to about 20 cm from the surface. The ground in the foreground becomes a large part of the frame: gravel, grass, puddles and floor tiles appear huge and often soft, while people, vehicles and buildings in the distance rise up like giant masses. The lens can look level along the ground or tilt up.\n\nThe ground-level shot differs from the [[worms-eye-view]] in its direction of view: a worm's-eye view looks almost vertically up at the sky, while a ground-level shot usually looks level, keeping the horizon in frame. It sits lower than a [[knee-level|knee-level shot]] and comes close to a [[low-angle|low angle]] when the lens tilts up. This is the eye line of insects and rats, of someone lying motionless or crawling.",
  purpose: [
    'Exaggerating scale: people and objects seen from the ground become tall, imposing or threatening.',
    'Turning the ground into a character: mud, water, blood and sand reveal the terrain the characters must cross.',
    'Putting the audience in a position of smallness: the view of an animal, of someone knocked down, of a soldier pinned flat under fire.',
    'Heightening the sense of speed: objects whipping past close to the lens in the foreground make movement look much faster.',
    'Creating strangeness and unease: people rarely see the world from this height, so the frame feels unusual.',
  ],
  whenToUse: [
    'Battle scenes, crawling under fire, falling down.',
    'Films or sequences told from the point of view of a small animal.',
    'Cars, horses or runners sweeping past the lens to heighten speed.',
    'A character collapsing, lying on the ground, unconscious.',
    'Avoid it as the default angle for dialogue: the exaggeration will overpower the performances.',
  ],
  howTo: [
    'Mount the camera on a hi-hat, sandbag or board right on the ground; with a small camera, set it directly on the ground and use wedges to adjust the tilt.',
    'A wide 14–24mm lens (Super 35) exploits the ground in the foreground and stretches perspective; a long lens at ground level gives a dense, compressed background with the ground blurred into a soft layer.',
    'Stop down to T5.6–T8 if you want the foreground ground and the distant character both sharp; open up to T2 when you want the foreground to dissolve into a layer of texture.',
    'Protect the camera: a rain cover for the body and a protective filter on the lens against mud, sand and water; for water scenes, use a splash housing.',
    'Frame with an external monitor or a right-angle viewfinder, since the operator usually has to lie down.',
    'For moving shots: use a low slider, a ground-level cable cam, a Steadicam or gimbal in low mode; for a fast rush, the camera can be mounted on a board carried by two people.',
    'On a budget: a phone or action camera set directly on the ground, wrapped in a plastic bag for wet scenes.',
  ],
  pitfalls: [
    'Too much foreground ground, leaving the frame empty. Bring the subject closer or raise the camera a few centimeters.',
    'Dust and splashing water on the lens ruin the take. Have a protective filter ready and someone to wipe the lens between takes.',
    'Overusing it for every action shot, so the audience loses its sense of standing height. Save it for strong moments.',
    'Danger when cars, horses or people pass close to the camera: keep a safe distance and use an expendable crash cam instead of putting an operator there.',
  ],
  specs: [
    { label: 'Camera height', value: 'A few centimeters to about 20 cm' },
    { label: 'Lens', value: '14–24mm, or long lens to compress the background' },
    { label: 'Aperture', value: 'T5.6–T8 to hold both foreground and background sharp' },
    { label: 'Equipment', value: 'Hi-hat, sandbag, crash cam, splash housing' },
  ],
  variants: [
    {
      name: 'Ground level, looking level',
      text: 'The lens is parallel to the ground, the horizon low, the ground filling the lower half of the frame.',
    },
    {
      name: 'Ground level, looking up',
      text: 'The camera on the ground tilts up toward a character standing close; the character towers against the sky or ceiling.',
    },
    {
      name: 'Water level',
      text: "The lens is level with the water's surface, sometimes half submerged, with waves slapping straight into the lens.",
    },
    {
      name: 'Crash cam',
      text: 'A small camera placed in the path of a vehicle or object, accepting the impact to get a powerful image.',
    },
  ],
  examples: [
    {
      film: 'Man with a Movie Camera',
      year: 1929,
      director: 'Dziga Vertov',
      craft: 'Cinematography: Mikhail Kaufman',
      scene:
        "The cameraman lies on his back between the rails as a train charges toward him, and is then shown lifting the camera out of a shallow pit beneath the track. Only much later does the film show the result: from ground level, the roaring underside of the train sweeps right over the audience's heads.",
      why: "Vertov wanted to prove that the “cinema eye” (Kino-Eye) could go where the human eye cannot. The film deliberately shows Kaufman performing the dangerous shot, so the ground-level angle is both a visual shock and a manifesto about the camera's capabilities.",
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland',
      scene:
        'After Kane loses the election, a drunken Leland confronts him in the deserted campaign headquarters. To get the camera below floor level, the crew cut a hole in the floor, and the two characters loom large beneath the ceiling.',
      why: 'An angle this low required a real ceiling, rare on soundstages at the time, and the ceiling seems to press down on the two men. Kane is both gigantic and imprisoned by his own ambition.',
    },
    {
      film: 'Saving Private Ryan',
      year: 1998,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Janusz Kamiński',
      scene: 'The Omaha Beach landing. The camera bobs at water level, at times dipping below, then crawls along the sand with the soldiers under fire as water and blood spatter the lens.',
      why: 'There is no heroic wide shot; the audience is pushed down to the exact height of soldiers who must lie flat to survive. The ground-level angle turns war into a bodily, chaotic, disorienting experience.',
    },
    {
      film: 'Ratatouille',
      year: 2007,
      director: 'Brad Bird',
      scene:
        "Remy, a rat who wants to be a chef, scurries across the floor of Gusteau's restaurant kitchen among the cooks' feet, stoves and pans. The camera drops to his level and the kitchen becomes a giant world.",
      why: "Placing the camera at rat height creates both danger and comedy: every human footstep is a threat. The film keeps switching between Remy's level and human level so the audience feels the scale clearly.",
    },
  ],
  history:
    "The ground-level shot emerged as filmmakers began freeing the camera from the eye-height tripod. In the 1920s, Soviet and European directors sought unusual angles to create strong graphic forms; a camera placed near the ground produced images of workers and soldiers towering against the sky. In Hollywood, the angle was constrained by a practical factor: sets usually had no ceilings because lights hung overhead, so a camera placed too low and tilted up would reveal the lighting grid.\n\nCitizen Kane (1941) broke that limit. [[orson-welles|Orson Welles]] and [[gregg-toland|Gregg Toland]] had muslin ceilings built, both to hide microphones and to allow the camera to look up, and in the scene where Kane confronts Leland after his electoral defeat, the crew cut through the floor to lower the camera beneath it. From then on, extremely low angles became part of the modern visual vocabulary.\n\nSmaller, lighter equipment gradually widened the possibilities. Sam Raimi in The Evil Dead (1981) had the camera skim close to the ground with a homemade solution, often described as a camera mounted on a board carried by running crew members. Saving Private Ryan (1998) took the camera down to water level and onto the sand. Computer animation such as Ratatouille (2007) can place the camera at any height, and today's small action cameras have made ground-level shots common in sports videos, car commercials and online content.",
  milestones: [
    { year: '1941', text: 'Citizen Kane builds muslin ceilings and cuts through the floor to place the camera below floor level.' },
    { year: '1981', text: 'The Evil Dead creates the point of view of an invisible force with a camera skimming the ground on homemade gear.' },
    { year: '1998', text: 'Saving Private Ryan takes the camera down to water level and onto the sand in the Omaha landing.' },
    { year: '2007', text: 'Ratatouille builds an entire film around the eye line of a rat.' },
    { year: '2010s', text: 'Small action cameras make ground-level shots commonplace in commercials and sports videos.' },
  ],
  artistry:
    'The ground-level shot is the fastest way to change the scale of the world. A racer, a horse, a soldier, seen from the ground, are all larger than life. The memorable uses usually tie the angle to a condition: the soldier pinned on the sand at Omaha, the rat in the kitchen, or the two men in Citizen Kane crushed under the ceiling.\n\nBut once it becomes a formula for action videos and commercials, with a small camera taped to the road for every passing car, the ground-level shot loses its strangeness. It also easily makes the audience aware of the camera, breaking immersion. The angle has value when the audience can sense who or what is looking from the ground, and why the film needs to put them there.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 2, cost: 2 },
  moods: ['awe', 'vulnerability', 'chaos', 'unease'],
  related: [
    { id: 'worms-eye-view', note: "Easy to confuse: a worm's-eye view looks almost straight up, while a ground-level shot usually looks level along the ground." },
    { id: 'knee-level', note: 'One step higher: the camera at knee height.' },
    { id: 'low-angle', note: 'When a ground-level camera tilts up, the dominating effect of the low angle is pushed to the extreme.' },
    { id: 'wide-angle-lens', note: 'A wide lens exploits the foreground ground and stretches perspective.' },
    { id: 'trunk-shot', note: 'Another special low angle: the camera placed in a car trunk looking up at the characters.' },
    { id: 'point-of-view', note: 'A ground-level shot is often the point of view of an animal, someone who has fallen, or an invisible force.' },
  ],
  references: [
    { title: 'The Making of Citizen Kane', author: 'Robert L. Carringer', year: 1985, kind: 'book', note: 'Details on the muslin ceilings and low camera angles.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Equipment and techniques for ground-level camera placement.' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
