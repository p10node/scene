import type { Technique } from '../../../types';

export default {
  id: 'tracking-shot',
  category: 'movement',
  name: 'Tracking Shot',
  nameVi: 'Cú máy trượt ray',
  aliases: ['Travelling', 'Trucking shot', 'Dolly shot', 'Lateral tracking', 'Travelling latéral'],
  tagline: 'The camera rolls on track alongside a character, the foreground rushing past, the background drifting slowly, the whole world unspooling with their steps.',
  definition:
    'A tracking shot is one in which the whole camera body moves through space, usually on a dolly running on track, to travel with, ahead of or past the subject. The typical form is the lateral track (also called trucking): the camera runs parallel to a walking character, holding them at the same shot size while the setting scrolls by behind them. Because the camera keeps changing position, there is pronounced parallax: near objects slide through the frame quickly, distant ones drift slowly, creating a depth that a stationary camera cannot.\n\nThis is what distinguishes tracking from a [[pan]]: a pan rotates the head in place, and the layers of the scene move at the same speed. When the camera runs straight in toward or back away from the subject, it is more specifically called a [[dolly-in]] or a [[dolly-out]]. A shot that follows a character on [[steadicam]] or handheld is sometimes also called tracking, but tracking on rails has its own character: a precise path and an even, gliding movement.',
  purpose: [
    'Travel with a character in real time: the audience walks beside them and feels the distance, the speed, the fatigue or the determination.',
    'Scroll through a space like a handscroll painting: the camera glides sideways past a line of people, a row of cars or a trench, showing a scale that a static frame cannot hold.',
    'Keep action continuous without cuts: brawls, chases and long walks are seen in full, heightening the sense of reality and tension.',
    'Create an observational distance: the lateral track places the audience alongside the action, as witnesses rather than participants, suited to an objective view.',
    'Create a smooth, elegant rhythm: the even movement on track carries a sense of control and formality.',
  ],
  whenToUse: [
    'Characters walk and talk, and you want to hold them at the same shot size while still showing where they are going.',
    'Battlefields, streets and long corridors where you need to show the scale and continuity of the space.',
    'Action scenes staged as a single unbroken performance, with the camera tracking sideways with the actors.',
    'Scenes of social observation, when the camera surveys a line of people like an inventory.',
    'Do not lay track when the scene only needs a static frame: unmotivated movement dilutes the performance and costs time spent building track.',
  ],
  howTo: [
    "Draw an overhead blocking diagram: the actors' path, the track, and the distance between them (usually 2–4 m for a medium shot on a 35–50mm lens).",
    'Lay the track parallel to the path and level each section with wooden wedges and a bubble. Straight track 6–20 m long for a lateral move; curved track for a move that arcs around the subject.',
    'Choose the lens: 25–35mm for strong parallax and a fast-moving setting; 50–85mm for a slowly drifting background and a character separated from the setting.',
    'Place foreground elements deliberately: pillars, trees or people between camera and subject that wipe through the frame, heightening the sense of movement and depth.',
    "Rehearse so the dolly grip matches speed to the actors' steps; mark the start, the stop and the points where actors pause on the track.",
    'The focus puller marks the distance to the actors at each mark; if the distance between track and path stays constant, pulling focus is much easier.',
    'On a budget: a wheelchair, a hand truck, a board sliding on PVC pipe, or sitting in a slow-moving car; a gimbal also gives smooth movement if the operator walks evenly.',
  ],
  pitfalls: [
    'Uneven track makes the image wobble slightly, most visibly on a long lens: level each section and test by running the track with the longest lens you plan to use.',
    'Camera and actor speeds drift apart and the character slides toward the frame edge: rehearse many times, and have the dolly grip watch the actors rather than the track.',
    'Track visible in the frame with a wide lens or a low camera: check the frame at both ends of the track.',
    'Unmotivated movement: a beautiful but meaningless glide makes the audience notice the camera instead of the story.',
  ],
  specs: [
    { label: 'Equipment', value: 'Dolly + straight or curved track; slider for short moves' },
    { label: 'Track length', value: '6–20 m for a lateral track' },
    { label: 'Distance to subject', value: '2–4 m for a medium shot on a 35–50mm lens' },
    { label: 'Lens', value: '25–35mm for strong parallax; 50–85mm for a slowly drifting background' },
    { label: 'Camera crew', value: 'Operator, dolly grip, focus puller, grips to lay track' },
  ],
  variants: [
    {
      name: 'Lateral tracking',
      text: 'The camera runs parallel to the subject, holding the shot size constant while the setting scrolls past. The classic form for walking scenes, battlefields and corridors.',
    },
    {
      name: 'Leading shot',
      text: 'The camera retreats in front of a character walking forward. The audience sees their face and what lies behind them, but not where they are heading.',
    },
    {
      name: 'Following shot',
      text: 'The camera travels behind the character, and the audience sees what the character is about to see. More often done on Steadicam or a gimbal than on track.',
    },
    {
      name: 'Circular tracking',
      text: 'The camera runs on curved track around the subject, often a pair of lovers or someone under pressure. Close to the arc shot.',
    },
  ],
  examples: [
    {
      film: 'Paths of Glory',
      year: 1957,
      director: 'Stanley Kubrick',
      scene:
        'Colonel Dax walks along the trench before the attack. The camera retreats in front of him past rows of soldiers leaning against the earthen walls, as shells burst relentlessly overhead.',
      why: "The leading shot keeps Dax's calm face at the center while the soldiers slide past on both sides like a corridor of men about to die. The audience sees the cost of the order he is about to carry out.",
    },
    {
      film: 'Week End',
      year: 1967,
      director: 'Jean-Luc Godard',
      craft: 'Cinematography: Raoul Coutard',
      scene:
        'A married couple drive along a jammed country road. The camera tracks sideways slowly for several minutes along the line of stalled cars, people playing cards, arguing, horns blaring, until it reaches the scene of an accident with bodies on the road.',
      why: 'The long track turns a traffic jam into an indictment of consumer society. The camera does not cut and does not stay with the characters, forcing the audience to inventory each car as if reading an endless list.',
    },
    {
      film: 'Oldboy',
      year: 2003,
      director: 'Park Chan-wook',
      craft: 'Cinematography: Chung Chung-hoon',
      scene:
        'Oh Dae-su fights dozens of thugs in a narrow corridor armed with a hammer. The camera tracks sideways along the corridor in a single continuous shot, as if viewing a cross-section of the brawl.',
      why: "The lateral track turns the action scene into a scroll painting: with no cuts and no close-ups, the audience clearly sees the character's accumulating exhaustion and pain. The fight loses its glamor and becomes a test of endurance.",
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Cinematography: Alfonso Cuarón',
      scene: 'Cleo, who cannot swim, wades into the sea to save two children being dragged out by the waves. The camera tracks sideways with her through the waves in a single unbroken shot.',
      why: 'The camera keeps its distance and never moves to a close-up, so the audience endures every second with the character with no escape through editing. The restraint of the tracking shot makes the moment so real it is hard to breathe.',
    },
  ],
  history:
    "One of the earliest moving camera shots is often attributed to Alexandre Promio, a Lumière cameraman, who placed his camera on a gondola to film the Grand Canal in Venice in 1896. For more than a decade afterward, cameramen mounted cameras on trains, cars and boats to capture shots gliding past landscapes.\n\nGiovanni Pastrone's Cabiria (1914) brought tracking into the fiction feature with slow glides through gigantic sets. In the 1920s, German cinema and [[fw-murnau|F. W. Murnau]] freed the camera from the tripod. When sound arrived, Hollywood developed silent dollies running on track, and tracking became the main means of keeping actors in frame as they moved.\n\nDirectors such as Max Ophüls and Kenji Mizoguchi made tracking a style: the camera glides continuously, linking many actions in one long shot. [[jean-luc-godard|Godard]]'s films of the 1960s used very long lateral tracks as a political statement. The Steadicam, introduced in 1976, freed tracking from the rails, but dolly tracking remains the choice for scenes that need a precise path and perfectly even movement.",
  milestones: [
    { year: '1896', text: 'Alexandre Promio films the Grand Canal in Venice from a gondola, often regarded as one of the first moving camera shots.' },
    { year: '1914', text: 'Cabiria uses slow dolly glides through large sets in a fiction feature.' },
    { year: '1924', text: "Murnau's The Last Laugh frees the camera from the fixed tripod." },
    { year: '1967', text: "Godard's Week End features a lateral track lasting several minutes along a line of cars stuck in traffic." },
    { year: '1976', text: 'The Steadicam is introduced, allowing tracking without track.' },
    { year: '2003', text: 'Oldboy stages its corridor fight in a single continuous lateral track.' },
  ],
  artistry:
    "Tracking is the movement that lets cinema do what painting and theater cannot: travel with people through space in real time. André Bazin prized long moving shots because they preserve the continuity of reality, letting the audience choose what to look at instead of having a cut choose for them. The lateral track is especially observational: it does not take the character's point of view but runs alongside, like a witness.\n\nThe limit of tracking is the temptation to show off. Long shots that take great effort to lay track for easily become ends in themselves, and the audience notices the technical skill more than the story. The tracking shots that stay in memory, like the line of cars in Week End or the corridor in Oldboy, all have a reason not to cut: the unbroken movement is the meaning of the scene.",
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 3 },
  moods: ['objectivity', 'realism', 'energy', 'elegance'],
  related: [
    { id: 'pan', note: 'The easiest to confuse: a pan rotates the head in place with no parallax; tracking moves the whole camera, so the layers of the scene move at different speeds.' },
    { id: 'dolly-in', note: 'A dolly in is tracking on the forward-back axis, moving straight at the subject.' },
    { id: 'steadicam', note: 'The Steadicam freed tracking from the rails, at the cost of a less precise path.' },
    { id: 'follow-shot', note: 'Following a character from behind, usually on Steadicam or a gimbal rather than on track.' },
    { id: 'long-take', note: 'The long track is the main tool of the long take, preserving continuous space and time.' },
    { id: 'arc-shot', note: 'Tracking on curved track around the subject.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Tracking shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Tracking_shot' },
  ],
} satisfies Technique;
