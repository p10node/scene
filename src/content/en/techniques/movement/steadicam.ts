import type { Technique } from '../../../types';

export default {
  id: 'steadicam',
  category: 'movement',
  name: 'Steadicam',
  nameVi: 'Steadicam (máy ổn định đeo người)',
  aliases: ['Camera stabilizer', 'Body-mounted stabilizer', 'Steadi'],
  tagline: 'The camera glides after the character through corridors, stairwells and crowds, smooth as floating yet still carrying the breath of the person holding it.',
  definition:
    "The Steadicam is a body-worn camera stabilization system with three parts: a vest that transfers the weight to the operator's hips, a spring-loaded arm that absorbs oscillation while walking, and a sled with the camera on top and monitor and batteries below, balanced around a gimbal. The result is a camera that can walk, run, and go up and down stairs with the actors while the frame floats smoothly instead of bouncing with each step.\n\nIt sits between two poles: almost as smooth as a dolly on track in a [[tracking-shot]], yet as free as [[handheld]]. Unlike a dolly, the Steadicam needs no track and can pass through narrow doorways and over rough terrain; unlike handheld, it erases the shake but keeps a soft, slightly buoyant drift that audiences feel as a hovering presence. Steadicam is a brand name, but in the trade it is used generically for every body-worn stabilizer of this kind.",
  purpose: [
    'Take the audience along with the character: the camera stays close behind or backs up ahead of the character through a series of spaces, and the audience feels they are walking with them.',
    'Keep time and space continuous: a long shot through several rooms shows the real geography of the location without chopping it up.',
    'Create a floating eye: the uncanny smoothness can suggest an invisible presence, a ghost, a stalker.',
    "Reveal the character's relationship to space: following someone who knows the way through the back door, the kitchen and the corridors shows their power or their sense of belonging.",
    'Free the actors: not bound by track, actors can walk curved paths and change direction, and the camera follows.',
  ],
  whenToUse: [
    'A character moving through a chain of connected spaces: from the street into a building, through a kitchen, up a staircase.',
    'A long take that needs continuously changing viewpoints where track cannot be laid.',
    'Running and chase scenes on terrain a dolly cannot reach, such as stairs, sand or bleachers.',
    'Horror films that want a floating point of view whose owner is unclear.',
    'Avoid it when you need the raw chaos of handheld, or an absolutely fixed frame for precise composition.',
  ],
  howTo: [
    'Plan the route with the director and actors: draw the path on the location plan, mark stops and turns, and decide where to hide lights, microphones and crew since the camera may look in every direction.',
    'Balance the sled: mount the camera, lens, monitor and batteries, then set the center of gravity slightly below the gimbal for a drop time of about 2–3 seconds. Any lens or accessory change means rebalancing.',
    'Use wide to normal lenses, 18–35mm. Wide lenses hide small oscillations and let you get within 1–2 m of the actor; above 50mm every drift shows.',
    'Walk with proper technique: gliding steps, knees slightly bent, hand touching the post lightly near the gimbal to steer rather than gripping it. When walking backward, a grip guides the operator with a hand on their back.',
    'Wireless focus: the focus puller pulls remotely via wireless follow focus and a monitor, because the distance changes constantly.',
    'Choose the mode: high mode (camera on top) for eye level; low mode (sled inverted, camera hanging near the floor) for low angles skimming the ground.',
    'The budget option: a handheld three-axis gimbal for a light camera, compensating for vertical bounce with a bent-knee walk or a spring support arm. A gimbal handles rotational shake well but deals with vertical bounce worse than a Steadicam.',
  ],
  pitfalls: [
    'Horizon drift: a badly balanced sled makes the frame tilt gradually when accelerating or turning. Check dynamic balance and turn on the level indicator on the monitor.',
    'Gratuitous floating: using the Steadicam for every scene just because it is convenient makes the film weightless, with every frame drifting slightly for no reason.',
    'Operator exhaustion: the rig weighs 20–35 kg; a long take with many repeats needs scheduled rest and someone to hold the sled between takes.',
    'Crew and lights in shot: the camera moves through several rooms, so lights must be hidden and the entire space checked in a run-through first.',
    'Losing focus when the camera moves quickly toward an actor; stop down to T2.8–T4 and rehearse the route many times with the focus puller.',
  ],
  specs: [
    { label: 'Equipment', value: 'Vest, spring arm, sled with gimbal, monitor, batteries, wireless follow focus' },
    { label: 'Rig weight', value: '20–35 kg depending on camera and accessories' },
    { label: 'Lens', value: '18–35mm; limit use above 50mm' },
    { label: 'Distance', value: '1–3 m to the actor' },
    { label: 'Crew', value: 'Steadicam operator, guiding grip, focus puller' },
  ],
  variants: [
    {
      name: 'High mode',
      text: 'Camera on top of the post, at eye or chest height. The basic mode for following shots and walk-and-talk dialogue.',
    },
    {
      name: 'Low mode',
      text: "The sled inverted with the camera hanging near the floor, created at Kubrick's request for The Shining. Used for low angles skimming the ground.",
    },
    {
      name: 'Steadicam combined with a vehicle',
      text: 'The operator rides an electric cart, golf cart or crane platform and then steps off to continue on foot, allowing a single shot to go from high speed or great height to walking pace.',
    },
    {
      name: 'Electronic gimbal',
      text: 'A three-axis gimbal driven by brushless motors, widespread since the 2010s. Much lighter and cheaper, but it usually needs an added support arm or vest to cancel vertical bounce the way a Steadicam does.',
    },
  ],
  examples: [
    {
      film: 'Bound for Glory',
      year: 1976,
      director: 'Hal Ashby',
      craft: 'Cinematography: Haskell Wexler; Steadicam: Garrett Brown',
      scene:
        'In a Depression-era migrant camp, the camera descends from a high crane platform to the ground, then Garrett Brown steps off the platform and keeps walking through the crowd in the camp without a cut.',
      why: 'The first film shot with the Steadicam, though Marathon Man reached theaters first. The shot joins a crane move to a walk, something impossible until then, and helped win Haskell Wexler the Oscar for cinematography.',
    },
    {
      film: 'Rocky',
      year: 1976,
      director: 'John G. Avildsen',
      craft: 'Cinematography: James Crabe; Steadicam: Garrett Brown',
      scene:
        "Rocky's morning run through the streets of Philadelphia ends with him charging up the steps of the Philadelphia Museum of Art and raising both arms at the top. The camera runs with him all the way to the top step.",
      why: 'Before the Steadicam, this shot would have required track up the stairs or the shake of a handheld camera. Here the camera rises with the character, turning a personal victory into a continuous movement the audience feels in their body.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott; Steadicam: Garrett Brown',
      scene:
        'Danny rides his tricycle through the long corridors of the Overlook Hotel. The camera, hanging low near the floor, follows behind the boy as the sound of the wheels alternates between carpet and wooden floor.',
      why: "Low mode was developed at Kubrick's request. The low, smooth, inhumanly steady drift makes the audience feel that something invisible is chasing Danny.",
    },
    {
      film: 'Goodfellas',
      year: 1990,
      director: 'Martin Scorsese',
      craft: 'Cinematography: Michael Ballhaus; Steadicam: Larry McConkey',
      scene:
        'Henry takes Karen into the Copacabana nightclub through the back entrance: across the street, down the stairs, through the corridors and the kitchen, to a table set up right in front of the stage, all in one shot of about three minutes.',
      why: "The detour through the kitchen is Henry's power: every door opens, everyone says hello. Karen is swept away, and so is the audience, because the continuous movement allows no pause for reflection.",
    },
    {
      film: 'Russian Ark',
      year: 2002,
      director: 'Alexander Sokurov',
      craft: 'Cinematography: Tilman Büttner',
      scene:
        'An invisible narrator and a European aristocrat wander through the rooms of the Hermitage Museum, across three centuries of Russian history, in a single Steadicam shot of more than 90 minutes that takes in the grand ball at the end of the film.',
      why: "Recording directly to digital allowed what film stock could not: not a single cut. History flows past like one continuous dream, and the camera is the narrator's gaze.",
    },
  ],
  history:
    "Before the Steadicam, filmmakers had to choose between the smoothness of a dolly, which needs track and a level surface, and the freedom of a handheld camera, which shakes with every step. In the early 1970s [[garrett-brown|Garrett Brown]], a commercial filmmaker in Philadelphia, tinkered his way to a system that isolated the camera's movement from the operator's body, combining a vest, an articulated spring arm and a balanced sled. Cinema Products Corporation bought the rights and introduced the Steadicam in 1975.\n\nIn 1976 the first three films to use the new technique all came out: Bound for Glory was the first shot with the Steadicam, although Marathon Man reached theaters about two months earlier; Rocky was the third, and its run up the steps of the Philadelphia museum quickly became iconic. Brown and the Cinema Products engineering team received an Academy Award of Merit in 1978. At [[stanley-kubrick|Stanley Kubrick]]'s request, low mode was created for The Shining (1980); Return of the Jedi (1983) used a gyro-stabilized Steadicam to shoot the background plates for the speeder bike chase through the forest.\n\nThe 1980s and 1990s made the Steadicam a standard tool of Hollywood and television, from the Copacabana shot in Goodfellas (1990) to television's walk-and-talk scenes. Digital cameras removed the limit of the film magazine: Russian Ark (2002) shot an entire feature in a single Steadicam take. Since the 2010s, cheap electronic gimbals have democratized smooth gliding images, but the Steadicam keeps its place in feature films thanks to its ability to carry heavy cameras and cancel vertical bounce in a way gimbals struggle to match.",
  milestones: [
    { year: '1975', text: 'Cinema Products introduces the Steadicam, invented by Garrett Brown.' },
    { year: '1976', text: "Bound for Glory is the first film shot with the Steadicam, followed by Marathon Man (released first) and Rocky; Rocky's run up the steps becomes iconic." },
    { year: '1978', text: 'Garrett Brown and the Cinema Products engineering team receive an Academy Award of Merit.' },
    { year: '1980', text: "The Shining gives birth to low mode with Danny's tricycle rides through the corridors." },
    { year: '1990', text: 'The Copacabana shot in Goodfellas becomes the model for the long take following a character.' },
    { year: '2002', text: 'Russian Ark is shot in its entirety in a single Steadicam take.' },
    { year: '2010s', text: 'Three-axis electronic gimbals spread, bringing smooth gliding images to every small crew.' },
  ],
  artistry:
    "The Steadicam changed the relationship between camera and space completely. For the first time the camera could walk like a person without carrying the trace of a human body, and from this a new kind of viewpoint was born: not quite subjective, not quite objective, but hovering in between. Kubrick exploited that ambiguity to turn the Overlook's corridors into a haunted place; [[martin-scorsese|Scorsese]] used it to show a character's power within a space; Sokurov used it to turn history into one continuous dream.\n\nThe Steadicam's limitation lies in its very smoothness. When it is used as a convenience in place of every other way of placing the camera, it produces evenly drifting images that are beautiful but emotionless, especially on television with its endless walk-and-talks. Memorable Steadicam shots all have a storytelling reason for every step: whom the camera follows, where it passes, and why the audience is not allowed to stop.",
  ratings: { difficulty: 4, impact: 4, ubiquity: 4, cost: 4 },
  moods: ['elegance', 'energy', 'dread', 'subjectivity'],
  related: [
    { id: 'handheld', note: 'Also follows people but keeps the shake; choosing between them means choosing between glide and grit.' },
    { id: 'tracking-shot', note: 'A dolly on track gives absolute smoothness but is limited by the track; the Steadicam trades a little stability for freedom.' },
    { id: 'long-take', note: 'The Steadicam is the main tool for many long takes that pass through several spaces.' },
    { id: 'follow-shot', note: 'Following a character on foot is the most common use of the Steadicam.' },
    { id: 'snorricam', note: 'Also attaches the camera to a body, but strapped to the actor and looking back at their face.' },
  ],
  references: [
    { title: "The Steadicam Operator's Handbook", author: 'Jerry Holway & Laurie Hayball', kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Steadicam', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Steadicam' },
  ],
} satisfies Technique;
