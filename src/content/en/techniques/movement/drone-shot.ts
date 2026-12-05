import type { Technique } from '../../../types';

export default {
  id: 'drone-shot',
  category: 'movement',
  name: 'Drone Shot',
  nameVi: 'Cảnh quay flycam',
  aliases: ['Flycam', 'Aerial drone shot', 'UAV shot', 'FPV shot'],
  tagline: 'The camera leaves the ground and soars over rooftops, mountain ridges or crowds, from heights that once only a helicopter could reach.',
  definition:
    'A drone shot is filmed with an unmanned aerial vehicle (UAV), usually a multirotor carrying a camera on a three-axis stabilizing gimbal and piloted from the ground. A drone can fly anywhere from just above the ground to hundreds of meters up, moving forward, backward, rising, descending and circling the subject in one continuous motion, creating moves that once required a helicopter, a long crane or a cable cam.\n\nUnlike an [[aerial-shot]], which is a concept describing a high viewpoint regardless of the vehicle, a drone shot is a specific method with its own signature: it flies lower and closer to the subject than a helicopter, slips through doorways, tree canopies and canyons, and goes from an extreme wide shot down to eye level in a single move. FPV (first-person view) drones, flown by a pilot wearing goggles, also dive, swoop and roll at high speed like a bird of prey.',
  purpose: [
    'Establish scale: rising from a character to a wide view shows how small they are amid a city, a desert or a mountain range.',
    'Create a sense of awe and freedom: weightless flying movement evokes the vision of a bird, a god or a dream.',
    'Clarify large-scale action: chases, processions and hunts are seen with their full formation and geography.',
    'Connect spaces seamlessly: one flight can go from outdoors in through a window, or from eye level up to a wide view, without a cut.',
    'Generate pure sensation: an FPV drone diving down and skimming past cars brings the speed and dizziness of a video game.',
  ],
  whenToUse: [
    'Establishing shots that need to place the story in a landmark, a city or a region.',
    'Car, motorcycle or rooftop chases that you want to follow from above at lower cost than a helicopter.',
    'Crowd scenes or ceremonies where you need to see the whole formation, patterns that cannot be seen from the ground.',
    'Transitions between sections of the film, giving the audience a breather after tense scenes.',
    'Avoid it as a default filler at the start of every scene: a flycam shot is beautiful but soulless when it is not tied to a point of view or a meaning.',
  ],
  howTo: [
    'Handle the legal side first: flight permits from the aviation authority, no-fly zones near airports, military areas and residential areas; get permission from local authorities and insurance for flying near people.',
    "Choose equipment for the shot: drones with integrated cameras (DJI's Mavic and Inspire lines) for small crews; heavy-lift drones carrying compact cinema cameras such as the ARRI Alexa Mini or RED for features; FPV drones for high-speed dives and swoops.",
    'Assign roles: a pilot flies, a second person operates the gimbal and camera (dual-operator mode), and a spotter watches the sky and safety.',
    'Scout and rehearse: mark the takeoff point, altitude and obstacles such as power lines, trees and antenna masts; fly the route before the actors arrive.',
    'Choose lens and settings: 16–24mm (full-frame equivalent) for wide shots; fly slowly and steadily at 2–5 m/s for a cinematic move; keep a 180° shutter using ND filters for smooth motion.',
    'Design the move with a clear start and end: a rise combined with a tilt down, a forward flight combined with an orbit, or a pull back that gradually reveals the location. Avoid aimless flying.',
    'The budget option: a consumer drone shooting 4K in log, flown at golden hour early in the morning or late in the afternoon, holding each shot 5–15 seconds for easy editing.',
  ],
  pitfalls: [
    'Soulless flycam: a rising wide shot placed at the start of every scene like a travel postcard, saying nothing about the characters.',
    'Jerky movement and abrupt direction changes from unsmooth piloting; use cine mode to reduce stick sensitivity and rehearse beforehand.',
    'Ignoring safety: flying close to crowds or actors without an emergency landing plan; propellers can cause serious injuries.',
    "Propellers, landing legs or the drone's shadow in frame when shooting into the sun or tilting the camera too high; check the frame before every flight.",
    'Color and image quality that do not match the main camera when the drone carries a small sensor; shoot log and match the grade in post.',
  ],
  specs: [
    { label: 'Equipment', value: 'Multirotor drone with three-axis gimbal; FPV drone for high-speed shots' },
    { label: 'Flight crew', value: 'Pilot, gimbal operator, safety spotter' },
    { label: 'Lens', value: '16–35mm (full-frame equivalent)' },
    { label: 'Cinematic flight speed', value: '2–5 m/s for slow moves; FPV can exceed 100 km/h' },
    { label: 'Battery life', value: 'About 15–30 minutes per flight depending on payload' },
  ],
  variants: [
    {
      name: 'Rising reveal',
      text: 'The drone rises from behind an obstacle or from a character, revealing the wide view behind. The most common flycam opening.',
    },
    {
      name: 'Top-down',
      text: 'The camera points straight down at 90°, turning the scenery into a flat pattern; often used for roads, beaches, crowds and moving vehicles.',
    },
    {
      name: 'Orbit',
      text: 'The drone circles the subject while the camera stays aimed at them, like an arc shot on a large scale.',
    },
    {
      name: 'Follow',
      text: 'The drone flies alongside or behind a car, a runner or a boat, replacing camera cars and helicopters in chase scenes.',
    },
    {
      name: 'FPV',
      text: 'A small, fast drone flown by a pilot wearing goggles, diving from rooftops, slipping through narrow gaps and skimming past objects. Tremendous energy, but composition is hard to control.',
    },
  ],
  examples: [
    {
      film: 'Skyfall',
      year: 2012,
      director: 'Sam Mendes',
      scene:
        "The motorcycle chase across the roofs of Istanbul's Grand Bazaar in the opening sequence. Tight, hurried shots are intercut with the view from a Flying-Cam unmanned helicopter flying above Bond and the man he is pursuing.",
      why: 'One of the most often cited unmanned aerial shots in a major film of the early 2010s. The high angle turns the network of rooftops into a maze and clarifies the geography of the chase in a way the close shots cannot.',
    },
    {
      film: 'The Wolf of Wall Street',
      year: 2013,
      director: 'Martin Scorsese',
      scene: "The camera flies in from the sea toward the Long Island shore, skims over the beach and settles above a raucous pool party at Jordan Belfort's waterfront mansion.",
      why: "The continuous flight shows off all the luxury Jordan has just acquired, like a shameless real estate commercial. The drone's showy movement matches the character's showiness.",
    },
    {
      film: 'Jallikattu',
      year: 2019,
      director: 'Lijo Jose Pellissery',
      craft: 'Cinematography: Girish Gangadharan',
      scene:
        'At nightfall the whole village takes up torches to hunt the buffalo that has escaped from the slaughterhouse into the forest. From above, the drone sees the torches gather into a circle and then split into several branches like a formation.',
      why: "The high angle turns the crowd into a collective body, a hunting pack, in keeping with the film's intent about the primal instincts in human beings. Gangadharan won the Best Cinematography prize at India's National Film Awards for the film.",
    },
    {
      film: 'Ambulance',
      year: 2022,
      director: 'Michael Bay',
      scene: 'An FPV drone plunges straight down the facades of Los Angeles high-rises, then swoops in close, weaving around the ambulance and the police cars chasing it through the streets.',
      why: "Instead of observing from a distance like a helicopter, the FPV drone dives into the middle of the action at dizzying speed. The film is one of the first examples to place FPV at the center of a major action film's visual language, and it drew criticism for its almost relentless movement.",
    },
  ],
  history:
    'Looking down from above is an ambition as old as cinema itself: silent films used airplanes and tall towers, and from the 1960s helicopters became the standard vehicle for aerial filming, with vibration-isolating mounts such as the Tyler mount and later gyro-stabilized camera heads. But helicopters are expensive and loud, their rotor wash is powerful, and they cannot fly low and close to people. From the 1990s some crews experimented with small remote-controlled helicopters such as the Belgian Flying-Cam system, but the equipment was hard to control and required highly skilled pilots.\n\nThe turning point came around 2010–2013, when three technologies converged: multirotor aircraft self-leveling with electronic sensors, brushless-motor gimbals and small cameras capable of high-quality images. Skyfall (2012), with a single-main-rotor unmanned helicopter from Flying-Cam, and The Wolf of Wall Street (2013) are major films often mentioned in discussions of drones from this period, when US aviation rules were still restrictive. In 2013 DJI launched the Phantom line, bringing camera drones to the general public. In September 2014 the US Federal Aviation Administration (FAA) approved the use of drones on set by film production companies, paving the way for widespread use.\n\nDuring the 2010s flycam shots spread through commercials, documentaries, music videos, travel videos and features, to the point of becoming the default opening shot. By the end of the decade FPV drones, which came out of the drone racing scene, entered filmmaking, delivering high-speed dives and swoops like those in Ambulance (2022). The camera no longer played the role of an observer above, but of a flying object passing through the action.',
  milestones: [
    { year: '1990s', text: 'Small remote-controlled helicopters such as Flying-Cam begin to be tested for aerial shots in films.' },
    { year: '2012', text: 'Skyfall films the chase across the Grand Bazaar rooftops with a Flying-Cam unmanned helicopter, one of the most often cited drone shots in a major film of the period.' },
    { year: '2013', text: 'DJI launches the Phantom line, and camera drones begin to reach the general public.' },
    { year: '2014', text: 'The FAA approves the use of drones on set by film production companies in the United States.' },
    { year: '2019', text: "Jallikattu uses a drone at night to turn a whole village's hunt into a formation of torchlight." },
    { year: '2022', text: "Ambulance places the FPV drone at the center of a major action film's visual language." },
  ],
  artistry:
    "The drone democratized the view from above: what was once the privilege of big-budget films now fits in a wedding videographer's backpack. On the positive side, it allows shots that did not exist before, skimming water, threading through forest canopies, linking the wide view to human eye level. The best drone users turn altitude into meaning: a crowd becomes a single body, people become specks in the landscape, rooftops become a maze.\n\nThe downside is cheapening. The flycam shot rising to a wide view at the start of every scene has become a visual cliché of real estate ads and travel vlogs, beautiful but without a point of view. Because a drone can fly anywhere, the important question is no longer “can we fly there” but “who is watching from up there, and why”. A motivated drone shot, such as the view of a predator or of cosmic indifference, is stronger than dozens of illustrative flyovers.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['awe', 'energy', 'isolation', 'objectivity'],
  related: [
    { id: 'aerial-shot', note: 'The concept of a view from the air; the drone is now the most common way to achieve it, alongside the helicopter.' },
    { id: 'crane-shot', note: "Drones replace cranes for rises beyond a crane's reach, but they are less precise and harder to repeat." },
    { id: 'overhead-shot', note: 'The straight-down angle, which a drone achieves easily at any altitude.' },
    { id: 'establishing-shot', note: 'The flycam shot is the most common way to establish a location in the digital age.' },
    { id: 'reveal-shot', note: 'A drone rising from behind an obstacle is the classic outdoor reveal.' },
    { id: 'tracking-shot', note: 'A drone following a car or a runner is the aerial version of a tracking shot.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Aerial photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Aerial_photography' },
    { title: 'Unmanned aerial vehicle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Unmanned_aerial_vehicle' },
  ],
} satisfies Technique;
