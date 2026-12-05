import type { Technique } from '../../../types';

export default {
  id: 'crane-shot',
  category: 'movement',
  name: 'Crane Shot',
  nameVi: 'Cú máy cần cẩu',
  aliases: ['Boom shot', 'Jib shot', 'Plan à la grue', 'Technocrane shot'],
  tagline: "The camera leaves the ground, soaring above a character's head to take in the whole square, or swooping from on high down to a key in the palm of a hand.",
  definition:
    'A crane shot is made with a crane, a long counterweighted arm carrying the camera, which lets the camera rise, descend, sweep sideways in an arc and travel all at once. In the frame, the movement usually starts at a close shot size at eye level and ends on a wide shot seen from high above, or the reverse. Because the camera changes both height and position, the perspective shifts continuously and the audience feels as if it is floating above the space.\n\nA crane differs from a [[pedestal]] in range and path: a pedestal rises or falls straight up and down by a few tens of centimeters, while a crane travels meters or tens of meters along curves. Unlike a [[drone-shot]], a crane can get very close to the actors and repeat precisely across many takes. A crane move is often paired with a [[tilt]] to keep the subject in frame as the camera rises, and is frequently used in a [[long-take]] to link several spaces.',
  purpose: [
    'Open a scene on a grand scale: the camera rises from a character to reveal an entire town, battlefield or crowd, establishing the scale of the story.',
    'Lead the eye from the whole to the detail: the camera swoops from high above down to a small object, telling the audience that detail is the key to the whole scene.',
    'Close a scene or a film: rising away from a character is a farewell, placing them back in the middle of a vast world.',
    'Look from a transcendent vantage point: a camera high above offers a view like that of fate or God, objective and sometimes cold.',
    'Create a complex continuous sequence: the crane links many characters and spaces in one shot, like choreography.',
  ],
  whenToUse: [
    'Opening scenes that need to introduce a large setting and the main character in the same movement.',
    'Climaxes or endings, when a personal story needs to be placed within the big picture.',
    'Parties, town squares and crowds where the camera needs to pass through many groups of people.',
    'Musical and dance scenes, where the camera movement is part of the choreography.',
    'Do not use a crane just because it is in the budget: a rise with no storytelling reason is mere showing off.',
  ],
  howTo: [
    'Define the start frame, the end frame and the path between them; draw an overhead plan and a vertical cross-section.',
    'Choose the crane: a 2–4 m jib for small projects, a ride-on crane for complex shots, a 6–15 m telescoping Technocrane with a remote head for moves that rise while extending and retracting.',
    'Plan for safety: cranes are heavy and need solid ground, clearance around the arm, and distance from power lines. The crane technician is responsible for balancing the counterweights.',
    'Divide the roles: the crane operator moves the arm, the camera operator controls the head (pan, tilt) via wheels or a remote head, and the focus puller pulls focus remotely.',
    'An 18–35mm lens for a rise that opens up the setting; avoid long lenses, because every shake of the arm will be magnified.',
    'Stage actors and crowds to match the timing of the move; rehearse many times with stand-ins before shooting.',
    'On a budget: a jib mounted on a tripod with weight plates as counterweight, or a drone for an outdoor rise (though a drone cannot get as close to the actors as a crane).',
  ],
  pitfalls: [
    'Wobble at the end of the move when the arm stops abruptly: decelerate smoothly and choose a stabilized head.',
    'Lights, gear or crew showing in the high frame: check the final frame at maximum height.',
    'An unmotivated rise at the end of every scene: repetition drains the movement of meaning and makes it look like a commercial.',
    'Losing focus when the distance changes a great deal: the focus puller needs to mark many points and rehearse thoroughly.',
    'Not enough time: building and balancing a crane takes hours; schedule the crane shot for when the whole unit is ready.',
  ],
  specs: [
    { label: 'Equipment', value: 'Jib, ride-on crane, Technocrane or telescoping crane' },
    { label: 'Arm length', value: '2–4 m for a jib; 6–15 m for a Technocrane' },
    { label: 'Lens', value: '18–35mm' },
    { label: 'Camera crew', value: 'Crane operator, crane technician, camera operator, focus puller' },
    { label: 'Setup time', value: 'From one to several hours depending on the crane' },
  ],
  variants: [
    {
      name: 'Crane up',
      text: 'The camera rises from a character to reveal a wide setting. The classic closing shot and reveal of scale.',
    },
    {
      name: 'Crane down',
      text: "The camera swoops from high above down to a character or a detail, leading the audience's eye from the whole to the key point.",
    },
    {
      name: 'Crane in a long take',
      text: 'A crane combined with a dolly passes through many spaces and characters, as in the opening scene of Touch of Evil.',
    },
    {
      name: 'Technocrane',
      text: 'A telescoping crane that can extend and retract while shooting, with a remote head, for flying moves that thread past obstacles.',
    },
  ],
  examples: [
    {
      film: 'Notorious',
      year: 1946,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Ted Tetzlaff',
      scene:
        "The party at Sebastian's mansion seen from the top of the staircase. The camera swoops down over the guests and moves into a close-up of the wine cellar key that Alicia is clutching in her hand.",
      why: "The crane leads the audience's eye from the whole party to the one detail that matters. The audience knows what the guests do not, and the entire party scene becomes a race against time.",
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      director: 'Orson Welles',
      craft: 'Cinematography: Russell Metty',
      scene:
        'The opening scene: a time bomb is placed in the trunk of a car. The camera soars up and follows the car through the border town, meets the Vargas couple on foot, and ends when the car explodes.',
      why: "The long, continuous crane shot keeps the bomb in the audience's mind for more than three minutes. The camera knows what the characters do not, and every second without a cut is a second of countdown.",
    },
    {
      film: 'I Am Cuba',
      year: 1964,
      director: 'Mikhail Kalatozov',
      craft: 'Cinematography: Sergey Urusevsky',
      scene:
        'The funeral of a revolutionary student. The camera starts in the middle of the street, rises up the facade of a building several stories high, enters a cigar factory where workers hang a Cuban flag, then flies out the window to hover above the funeral procession.',
      why: "The camera rises like the dead man's soul, linking the funeral to labor and the flag in a single breath. The audacious technique turns personal grief into a collective manifesto.",
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      director: 'Sergio Leone',
      craft: 'Cinematography: Tonino Delli Colli',
      scene:
        "Jill has just stepped off the train at Flagstone station, and no one is there to meet her. She walks into the station and the camera rises over the roof, revealing an entire Western town bustling with construction as Morricone's music swells.",
      why: "The crane turns the character's moment of disappointment into the introduction of a whole new world. Music and movement rise together, signaling that Jill's story is bound up with the birth of the West.",
    },
    {
      film: 'La La Land',
      year: 2016,
      director: 'Damien Chazelle',
      craft: 'Cinematography: Linus Sandgren',
      scene:
        'The opening scene on a gridlocked Los Angeles freeway. The camera on a crane weaves between cars, rises and descends with drivers dancing on the roofs of their cars in the musical number “Another Day of Sun.”',
      why: 'The crane turns a traffic jam into a musical stage, the camera movement merging with the choreography. From the very first scene, the film declares that it belongs to the tradition of the classical Hollywood musical.',
    },
  ],
  history:
    "One of the earliest camera-lifting devices was the elevator tower on rails that D. W. Griffith had built to film the gigantic Babylon set in Intolerance (1916), allowing the camera to descend gradually from high above toward the huge cast. In the late 1920s, Universal built a large crane for Paul Fejos's Broadway (1929), paving the way for the crane to become standard studio equipment.\n\nIn the [[classical-hollywood|classical Hollywood]] era, the crane was the emblem of big-budget production. [[alfred-hitchcock|Hitchcock]] used it to lead the eye from wide shot to detail, as in the flight across the ballroom to the eyes of the musician in Young and Innocent (1937) and the swoop down to the key in Notorious (1946). [[orson-welles|Orson Welles]] elevated the crane move into a complex long take in the opening of Touch of Evil (1958).\n\nFrom the 1970s, cranes with remote heads, such as the French Louma, let the camera reach places where no one could sit. The Technocrane, with its telescoping arm, added the ability to extend and retract while shooting. From the 2010s, drones replaced cranes for many outdoor flying shots, but the crane remains indispensable when the camera needs to stay close to the actors and repeat precisely.",
  milestones: [
    { year: '1916', text: 'Intolerance uses an elevator tower on rails to film the Babylon set from high above.' },
    { year: '1929', text: "Universal builds a large crane for Paul Fejos's Broadway." },
    { year: '1937', text: 'Young and Innocent: Hitchcock flies the camera across a ballroom to the eyes of the musician.' },
    { year: '1958', text: 'Touch of Evil opens with a continuous crane shot lasting more than three minutes.' },
    { year: '1970s', text: 'Cranes with remote heads, such as the Louma, are introduced.' },
    { year: '2010s', text: 'Drones replace cranes for many outdoor flying shots.' },
  ],
  artistry:
    "The crane shot is the movement of grandeur: it frees the camera from human eye level and lets it see the world from the position of a bird, or of fate. The crane shots that stay in memory all have two ends with different meanings: a detail and the whole setting, an individual and the whole community. Hitchcock used it to lead the eye, Welles to prolong suspense, Kalatozov to turn politics into poetry.\n\nBecause it is expensive and easily impressive, the crane is prone to abuse as a badge of budget. The rise at the end of a scene to close it out has become a cliché of commercial films and advertising. Since the arrival of drones, the sensation of flight is no longer rare, and the crane's value lies in precision: staying close to the actors, threading through tight spaces, repeating perfectly, things a drone struggles to do.",
  ratings: { difficulty: 4, impact: 4, ubiquity: 3, cost: 4 },
  moods: ['awe', 'elegance', 'revelation', 'objectivity'],
  related: [
    { id: 'pedestal', note: 'A pedestal is a short, straight vertical move; a crane is the large version with a range of meters and a curved path.' },
    { id: 'drone-shot', note: 'Drones replace cranes for outdoor flying shots, but cannot stay as close to the actors or repeat as precisely as a crane.' },
    { id: 'overhead-shot', note: 'A crane is a common way to put the camera in a straight-down overhead position.' },
    { id: 'long-take', note: 'The crane move is often the backbone of complex long takes.' },
    { id: 'establishing-shot', note: 'A rising crane shot is a grand way to open a scene, introducing both the setting and the characters.' },
    { id: 'dolly-out', note: 'A big pull back often combines with a crane rise, the two moves merging into one.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book' },
    { title: 'Crane shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Crane_shot' },
  ],
} satisfies Technique;
