import type { Technique } from '../../../types';

export default {
  id: 'tilt',
  category: 'movement',
  name: 'Tilt',
  nameVi: 'Lia máy dọc',
  aliases: ['Tilt up', 'Tilt down', 'Panoramique vertical'],
  tagline: "The tripod stays put while the head tips up or down, like an eye traveling from a giant's feet to their head.",
  definition:
    'A tilt rotates the camera around its horizontal axis while the tripod stays in one place: the camera tips up (tilt up) or down (tilt down). In the frame, the scene slides vertically, from the bottom edge to the top or the reverse. Because the camera position does not change, the perspective does not change, but the angle of view shifts continuously: a tilt up goes from eye level toward a [[low-angle|low angle]], a tilt down toward a [[high-angle|high angle]].\n\nThe tilt is the vertical sibling of the [[pan]]. It is most easily confused with the [[pedestal]]: a pedestal raises or lowers the whole camera body while the lens stays level, so the frame slides up and down like an elevator, whereas a tilt only tips the head, so the verticals of a building converge progressively as the camera looks up.',
  purpose: [
    'Measure height in time: the more seconds the camera needs to look all the way up an object, the taller and more overpowering the audience feels it to be.',
    "Reveal in sequence: tilting from boots, a gun or a hand up to a face lets you withhold a character's identity until the last moment of the shot.",
    'Shift power relations within the shot: start at eye level and end at a low or high angle, and the audience sees the character grow larger or smaller without a cut.',
    'Connect earth and sky: look up from people to the sky, a canopy of trees or a spire to open the scene onto a spiritual dimension, or tilt down from the sky to the ground to bring the story back to the everyday.',
    'Follow vertical action: a person climbing stairs, a falling object, a rocket launching, a bird taking off.',
  ],
  whenToUse: [
    'Introducing a character, creature or structure whose size is the key information.',
    'Opening or closing a film with a move from sky to earth, or from earth to sky.',
    'A character looks up or down, and the camera follows their gaze like a POV shot.',
    'Do not tilt just to fit a tall object into the frame when you could move the camera back or use a wider lens; an unmotivated tilt looks like the operator searching for the frame.',
  ],
  howTo: [
    "Lock the start and end frames as two complete compositions, then identify the motivation: a character's gaze, a falling object, or an intent to reveal.",
    'Level the tripod with the bubble. If the tripod is off level side to side, the verticals will lean progressively to one side during the tilt, and that is very hard to fix in post.',
    'Balance the camera on the fluid head (adjust the counterbalance springs or slide the camera on the plate) so it stays put at any angle when you let go. A nose-heavy camera will drop on its own mid-tilt.',
    'Choose focal length by intent: 18–25mm makes verticals converge sharply so a building seems to soar; 50–85mm keeps verticals nearly parallel, so the tilt reads as an ordinary glance.',
    'Speed: following the same anti-judder rule as a pan at 24 fps, the frame edge should take at least 5 seconds to sweep past an object. A slow tilt feels majestic; a fast tilt only suits following something falling or flying.',
    "Hold still for 2–3 seconds at both ends of the shot for the editor, and ease in and out. Mark the stop on the head's degree scale so you brake in the right place.",
    'On a budget: a photo tripod with a cheap video head can still tilt if you add drag; a gimbal with pan locked, following only on the tilt axis, gives a smooth handheld move.',
  ],
  pitfalls: [
    'Horizon and verticals skewed because the tripod was not leveled: check the bubble before every setup, not just at the start of the day.',
    'The camera drifts when you let go because it is not balanced: adjust the counterbalance until it holds steady both tipped up and tipped down.',
    'Tilting up to the sky and blowing out: exposure changes drastically between ground and sky; meter both ends and pick a middle value, or do an iris pull during the move.',
    'Using a tilt instead of a pedestal when verticals need to stay straight, as with an architectural facade or a scene that should look objective: in that case raise or lower the camera body rather than tipping the head.',
  ],
  specs: [
    { label: 'Equipment', value: 'Tripod with a counterbalanced fluid head, or a geared head' },
    { label: 'Angle of rotation', value: 'Usually 20–60°; up to 90° when going from the base to the top of a tall object' },
    { label: 'Safe speed at 24 fps', value: 'The frame edge takes 5 seconds or more to sweep past an object' },
    { label: 'Lens', value: '18–25mm for converging verticals; 50–85mm for a natural view' },
    { label: 'Camera crew', value: 'One operator; add a focus puller when the distance to the subject changes a lot' },
  ],
  variants: [
    {
      name: 'Tilt up',
      text: 'The camera looks up from below. Used to introduce a powerful character, reveal height, or open up to the sky. The end point is often a low angle.',
    },
    {
      name: 'Tilt down',
      text: 'The camera tips down from above. Often used to open a scene from the sky, treetops or a sign down to a character, or to end on an object on the ground that the character has not yet noticed.',
    },
    {
      name: 'Combined tilt and pan',
      text: 'The head turns on both axes at once to trace a diagonal, for example following a ball soaring upward. This is how operators reframe every day, hard to notice but present everywhere.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland',
      scene:
        "The film's first image is a “NO TRESPASSING” sign on a chain-link fence. The camera gradually tilts up the fence and then, through a chain of dissolves, passes the layers of fencing and the gate bearing a K to reach the Xanadu castle. In the final scene, from the smoke rising out of the chimney, the image dissolves back to the fence and the camera tilts down, stopping on that same sign.",
      why: 'The tilt up at the start turns the audience into intruders climbing over the walls Kane built around his life. The tilt down at the end closes the door: after two hours of investigation we are still standing outside the fence, and the secret of the man still lets no one in.',
    },
    {
      film: 'Star Wars',
      year: 1977,
      director: 'George Lucas',
      craft: 'Cinematography: Gilbert Taylor',
      scene:
        "The opening crawl recedes into space. The camera tilts down from the starfield to reveal a planet and its moons, then a small ship streaks over the audience's heads, pursued by a gigantic battleship.",
      why: 'The tilt down moves the audience from the page of text into the story world, and sets the plane of the planet as a reference so the overwhelming size of the battleship has something to be measured against.',
    },
    {
      film: 'Jurassic Park',
      year: 1993,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Dean Cundey',
      scene:
        "Grant stands frozen in the jeep and turns Ellie's head toward the meadow. The camera reveals the body of a brachiosaurus, then tilts slowly up its long neck to the head feeding on leaves at the top of a tree.",
      why: "The time the camera needs to travel the length of the neck is the measure of the dinosaur's size. The audience looks up in step with the characters and shares their sense of being overwhelmed.",
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      director: 'Terrence Malick',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene: 'Throughout the childhood memories in Texas, the camera repeatedly leaves the boys and their mother to look up at the treetops, the sunlight through the leaves and the sky.',
      why: 'The tilts up connect family life to the questions about God that the characters whisper in voice-over. The upward movement becomes a gesture of prayer in images.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Cinematography: Alfonso Cuarón',
      scene:
        'The opening: the camera looks down at tiles being sluiced with water, and a passing airplane is reflected in the puddle. The ending: Cleo climbs the stairs to the rooftop and the camera tilts up to the sky, where another airplane crosses.',
      why: 'These two shots linking earth and sky frame the entire film. Cleo belongs to the tiled floor and the work of cleaning, while the sky is where life outside passes by, something she only sees from afar.',
    },
  ],
  history:
    "The tilt has existed since cinema's earliest years, when camera heads were built to rotate on both axes, but throughout the silent era it was much rarer than the pan: the 1.33:1 frame was already fairly tall, and with a hand-cranked camera on a wooden tripod it was hard to crank and tip the camera smoothly at the same time.\n\nThe geared head with two cranks, one for pan and one for tilt, became standard in Hollywood studios from the sound era. It let operators draw smooth curves by coordinating both hands, and the tilt became an invisible reframing gesture whenever actors stood up or sat down. The fluid head, which appeared in the late 1940s, let one person tilt smoothly with a single handle.\n\nFrom the 1950s, widescreen made panning easier and tilting harder, because the low, wide frame forced the camera to travel a long way to take in a tall object. That is exactly why blockbusters exploit the tilt to show off scale: spaceships, dinosaurs, skyscrapers. At the other end of the spectrum, contemplative directors such as [[terrence-malick|Terrence Malick]] turned the upward look at the sky into an aesthetic signature.",
  milestones: [
    { year: '1930s', text: 'The two-crank geared head becomes the studio standard, and the tilt becomes an everyday reframing move.' },
    { year: 'late 1940s', text: 'The fluid head arrives, allowing a smooth tilt with a single handle.' },
    { year: '1977', text: 'Star Wars opens with a tilt down from the starfield to a planet, one of the most famous tilts ever made.' },
    { year: '1993', text: "Jurassic Park uses a tilt up the brachiosaurus's neck as its reveal of height." },
    { year: '2011', text: 'The Tree of Life turns upward looks into the treetops into the visual rhythm of the whole film.' },
  ],
  artistry:
    "The tilt is the movement of admiration and fear, because in life we only crane our necks to look at things bigger than ourselves. Its power lies in time: a cut shows that a tower is tall, a tilt makes the audience live through that height second by second. The tilt from feet to face is also one of the oldest ways to delay a character's identity.\n\nBecause it is so tightly bound to the idea of grandeur, the tilt easily becomes a cliché: the look up from boots to the hero's face, or the final tilt to the sky signaling transcendence, have been worn thin. Memorable tilts usually find meaning in the vertical axis itself, as when Cuarón places his character on the ground and the outside world in the sky, rather than using it merely to measure size.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['awe', 'power', 'revelation', 'calm'],
  related: [
    { id: 'pan', note: 'Also a rotation in place, but on the vertical axis instead of the horizontal; the two moves often combine into a diagonal.' },
    { id: 'pedestal', note: 'The easiest to confuse: a pedestal raises or lowers the whole camera and verticals stay straight; a tilt only tips the head, and the angle of view changes.' },
    { id: 'low-angle', note: 'A familiar destination for a tilt up: ending on a low angle makes a character or a structure look overpowering.' },
    { id: 'high-angle', note: 'The destination of a tilt down: the audience looks down and the subject shrinks.' },
    { id: 'reveal-shot', note: 'The tilt is a simple way to reveal in sequence, from detail to whole.' },
    { id: 'crane-shot', note: 'When the camera needs to look up and also rise alongside a tall object, filmmakers switch from a tilt to a crane.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Tilt (camera)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Tilt_(camera)' },
  ],
} satisfies Technique;
