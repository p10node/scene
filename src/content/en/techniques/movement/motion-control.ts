import type { Technique } from '../../../types';

export default {
  id: 'motion-control',
  category: 'movement',
  name: 'Motion Control',
  nameVi: 'Motion control (máy quay điều khiển bằng máy tính)',
  abbr: 'MoCo',
  aliases: ['Motion control photography', 'Robot camera', 'Robotic camera arm'],
  tagline: 'A robotic arm repeats the same camera move with absolute precision, time after time, to combine things that could never be in the same place at once.',
  definition:
    'Motion control is a system for computer-controlled camera movement: a dolly, crane or robotic arm motorized on every axis (track, lift, arm swing, pan, tilt, focus, zoom) records a path and reproduces it identically as many times as needed. Thanks to this repeatability, the crew can shoot several passes with the same move: one pass with the actor, one with an empty background, one with a miniature, one with the same actor in a different position, and then composite them in post with every layer still matching in perspective.\n\nOn screen, audiences usually do not notice motion control; they simply see a smooth camera move in which one actor appears twice, a miniature spaceship glides past as if it were real, or time speeds by while the camera keeps moving. Unlike a [[crane-shot]] or [[tracking-shot]] operated by people, motion control eliminates human error; unlike a virtual camera in CGI, it records real objects.',
  purpose: [
    'Seamless layering: combine live actors, miniatures, CGI and backgrounds in a moving shot without visible seams.',
    'Duplicate actors: one person plays several roles in the same frame while the camera still moves naturally instead of being locked off.',
    'Create superhuman movement: extreme speed and absolute precision, like a robotic arm chasing a water droplet in a high-speed commercial.',
    'Master miniatures: camera movement is scaled so a miniature looks as huge and heavy as the real thing.',
    'Combine time: time-lapse with camera movement, or different moments of the same place layered in one frame.',
  ],
  whenToUse: [
    'Scenes where one actor plays two or more roles that appear and interact in a frame with a moving camera.',
    'Scenes with miniatures, vehicles or creatures that need to be composited with live actors.',
    'High-speed product commercials: splashing liquids, flying objects, requiring precise, repeatable movement.',
    'Crowd multiplication by compositing several passes of extras shot with the same move.',
    'Avoid it for scenes that need spontaneity and improvisation; motion control requires everything to be programmed in advance.',
  ],
  howTo: [
    'Previz: design the camera path in 3D software and determine which passes need to be shot and which parts will be composited in post.',
    "Choose a system: Mark Roberts Motion Control's Milo or Cyclops for features; the high-speed Bolt robotic arm for commercials; a motorized telescopic crane such as the Technodolly for long moves.",
    'Program the move: set keyframes with a hand controller or import them from previz, and check speed and acceleration for the safety of actors and set.',
    'Shoot the passes: the actor as character A, the same actor as character B (with a costume and makeup change), an empty background (clean plate), a lighting reference pass. Keep lighting and focal length unchanged between passes.',
    "Use a stand-in or a marker in the other character's position so the lead actor looks in the right direction; play back the previous pass's dialogue through an earpiece to match timing.",
    'Export the motion data to the visual effects software so the CGI matches the real camera exactly.',
    'The budget option: a programmable motorized slider or pan head (Edelkrone, Rhino, eMotimo) for short repeatable moves, enough for duplicating an actor or shooting time-lapse with movement.',
  ],
  pitfalls: [
    'Lighting that changes between passes, especially outdoors, makes the composited layers mismatch in color and shadow. Shoot in a studio or squeeze the passes into a short window of time.',
    'The actor looking in the wrong direction when playing opposite themselves; use a stand-in, tape marks and dialogue playback through an earpiece.',
    'Movement that looks mechanical and too perfect; add soft acceleration or a little oscillation to resemble a human operator.',
    'Safety: high-speed robotic arms can cause serious injuries; set up an exclusion zone and a supervisor on the emergency stop button.',
    'Heavy cost and setup time; use it only when repeating the move is essential, not because it is convenient.',
  ],
  specs: [
    { label: 'Equipment', value: 'Milo, Cyclops, Bolt (MRMC), Technodolly or a motorized slider' },
    { label: 'Controlled axes', value: 'Usually 6–10 axes, including focus and zoom' },
    { label: 'Repeatability', value: 'Precise enough for composited passes to match down to the pixel' },
    { label: 'Crew', value: 'Motion control technician, programmer, VFX supervisor' },
    { label: 'Setup time', value: 'A few hours to a day per complex shot' },
  ],
  variants: [
    {
      name: 'Multi-pass compositing',
      text: 'The classic approach: the same move repeated to shoot separate layers such as actors, background and miniatures, then composited.',
    },
    {
      name: 'Actor duplication',
      text: 'One actor plays several roles in the same frame with a moving camera, as in Dead Ringers or Back to the Future Part II.',
    },
    {
      name: 'High-speed robot',
      text: 'An arm such as the Bolt moves the camera extremely fast in combination with a high-speed camera, common in food and beverage commercials.',
    },
    {
      name: 'Robot around the actor',
      text: 'Robots move the camera and even the light sources around a nearly stationary actor to create the illusion of movement, like the robotic arms in Gravity.',
    },
    {
      name: 'Miniature motion control',
      text: 'Camera movement scaled down to shoot miniature spaceships or cities, as in the space battles of Star Wars (1977).',
    },
  ],
  examples: [
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Visual effects: Douglas Trumbull, Wally Veevers, Con Pederson, Tom Howard',
      scene:
        'The spaceship Discovery glides slowly through space. The miniature was filmed with large mechanical rigs that repeated exactly the same move many times, each pass recording a separate image layer to be superimposed.',
      why: 'Before the computer era, mechanical precision already allowed exposure layers to match perfectly. The ship looks huge and heavy, setting the standard for space effects for many years.',
    },
    {
      film: 'Star Wars',
      year: 1977,
      director: 'George Lucas',
      craft: 'Visual effects: John Dykstra (ILM)',
      scene:
        'The dogfights between X-wings and TIE fighters and the attack on the Death Star trench. The model ships stay still while the computer-controlled Dykstraflex camera rushes past them, repeating each flight path for multiple composite layers.',
      why: 'For the first time, complex camera moves were repeated through digital control on a large scale, making possible space battles as fast and dynamic as war newsreel. Dykstra and his colleagues received a technical award from the Academy in 1978.',
    },
    {
      film: 'Dead Ringers',
      year: 1988,
      director: 'David Cronenberg',
      craft: 'Cinematography: Peter Suschitzky',
      scene: 'Jeremy Irons plays the twins Beverly and Elliot Mantle. The two brothers sit at the same table and move around each other in the apartment and the clinic while the camera keeps moving.',
      why: "The computer-controlled camera freed the twin scenes from the old locked-off split-screen frame. The audience forgets it is watching one actor, and Irons's subtlety in distinguishing the two characters becomes the heart of the film.",
    },
    {
      film: 'Back to the Future Part II',
      year: 1989,
      director: 'Robert Zemeckis',
      craft: 'Cinematography: Dean Cundey; Visual effects: Industrial Light & Magic',
      scene: 'The McFly family dinner in 2015: Michael J. Fox plays middle-aged Marty, Marty Jr. and Marlene, all seated around the table, while the camera glides and pans naturally.',
      why: 'The computer-controlled VistaGlide dolly system allowed the camera to move during a three-role duplication scene, something previously possible only with a static camera. The scene became a technical milestone for actor duplication effects.',
    },
    {
      film: 'Gravity',
      year: 2013,
      director: 'Alfonso Cuarón',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene:
        'Ryan Stone spins through space after debris hits the shuttle. In many shots Sandra Bullock stays almost still inside an LED light box while an industrial robotic arm carrying the camera moves around her along a programmed path.',
      why: 'Instead of spinning the actor, the crew moved the camera and the lighting around her to create the illusion of weightlessness. Motion control became the bridge between a real face and an almost entirely CGI environment.',
    },
  ],
  history:
    "The idea of using machines to repeat camera movement dates back to the mid-20th century. John Whitney used analog computers salvaged from wartime anti-aircraft gun directors to control movement in abstract animated films such as Catalog (1961), and collaborated with Saul Bass on the title sequence imagery of Vertigo (1958). For 2001: A Space Odyssey (1968), [[stanley-kubrick|Kubrick]] and the effects team used large mechanical rigs to repeat camera and model movements so that many exposure layers could be superimposed.\n\nThe turning point was Star Wars (1977). John Dykstra and his team at Industrial Light & Magic built the Dykstraflex, a digitally controlled camera that repeated complex moves around stationary model ships; Dykstra, Alvah J. Miller and Jerry Jeffress received a technical award from the Academy in 1978. The 1980s were the golden age of motion control in science fiction effects and commercials; companies such as the Moving Picture Company in Britain built their own systems, and specialist firms such as Mark Roberts Motion Control later produced the Milo and the Bolt.\n\nAs CGI developed from the 1990s, spaceships and creatures were increasingly built in the computer, and motion control lost its role in miniature photography. But it found new ground: actor duplication, matched background plates for 3D effects, high-speed commercials with robotic arms. [[alfonso-cuaron|Alfonso Cuarón]]'s Gravity (2013) used industrial robotic arms to move the camera around actors inside an LED light box, a stepping stone toward today's virtual production stages.",
  milestones: [
    { year: '1950s–1960s', text: 'John Whitney uses military analog computers to control movement in abstract films and the opening of Vertigo.' },
    { year: '1968', text: '2001: A Space Odyssey uses mechanical rigs that repeat movement to superimpose multiple exposure layers of miniatures.' },
    { year: '1977', text: "ILM's Dykstraflex, the first large-scale use of digital control, creates the space battles of Star Wars." },
    { year: '1988', text: 'Dead Ringers uses a computer-controlled camera for Jeremy Irons playing twins.' },
    { year: '1989', text: 'Back to the Future Part II uses the VistaGlide dolly for Michael J. Fox playing three roles at once.' },
    { year: '2013', text: 'Gravity uses industrial robotic arms to move the camera around an actor inside an LED light box.' },
  ],
  artistry:
    "Motion control is one of the most invisible techniques of all: its success is measured by the audience not noticing it exists. Its artistic value lies not in the movement itself but in what it makes possible: an actor talking to himself, a model ship with the weight of real metal, a continuous movement through several composited layers of reality. The period from Star Wars to the late 1980s proved that a freely moving camera is a precondition for effects to look real: a static shot always betrays the composite.\n\nMotion control's limitation is its mechanical nature. Movement that is too perfect, lacking the small oscillations of a human operator, can look lifeless, and the preprogrammed process stifles improvisation by actors and directors. CGI and virtual cameras have replaced it in many roles. But wherever real objects and synthetic images must meet, from high-speed commercials to virtual production stages, the robotic arm remains the most precise bridge between the two worlds.",
  ratings: { difficulty: 5, impact: 3, ubiquity: 2, cost: 5 },
  moods: ['awe', 'elegance', 'dreamlike'],
  related: [
    { id: 'crane-shot', note: 'Motion control is often a motorized crane or arm programmed to repeat a move exactly.' },
    { id: 'tracking-shot', note: 'A programmable motorized dolly is the simplest form of motion control.' },
    { id: 'bullet-time', note: 'Another camera technique serving composited effects, separating camera movement from real time.' },
    { id: 'time-lapse', note: 'Motion control enables time-lapse with precise camera movement lasting for hours.' },
    { id: 'split-screen', note: 'The old way to duplicate an actor with a static camera; motion control lets the camera move.' },
    { id: 'slow-motion', note: 'High-speed robots are often paired with cameras shooting thousands of frames per second in commercials.' },
  ],
  references: [
    { title: 'Special Effects: The History and Technique', author: 'Richard Rickitt', kind: 'book', note: 'A history of special effects, covering John Whitney, the Dykstraflex and motion control.' },
    { title: 'Light & Magic', year: 2022, kind: 'video', note: 'A documentary series about ILM, including the building of the Dykstraflex for Star Wars.' },
    { title: 'Motion control photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Motion_control_photography' },
  ],
} satisfies Technique;
