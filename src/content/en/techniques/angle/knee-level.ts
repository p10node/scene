import type { Technique } from '../../../types';

export default {
  id: 'knee-level',
  category: 'angle',
  name: 'Knee-Level Shot',
  nameVi: 'Góc ngang gối',
  aliases: ['Knee level', 'Knee height'],
  tagline: 'The camera only half a meter up, at knee height: standing people become pairs of legs, faces are far overhead, and the ground pushes into the frame.',
  definition:
    'A knee-level shot places the camera at the knee height of a standing character, about 40–60 cm off the ground. If the lens is kept level, the frame holds shins, feet and the ground ahead; if it tilts up to take in the whole figure, the character looks clearly tall and dominant, with sky or ceiling as the backdrop. It is also the eye line of a toddler, of dogs and cats, and of someone sitting flat on the floor.\n\nThe knee-level shot sits lower than a [[hip-level|hip-level shot]] and higher than a [[ground-level|ground-level shot]], where the camera rests right on the ground. Unlike a [[low-angle|low angle]], which is defined by the lens tilting up, the knee-level shot is defined by camera height: it can look straight ahead, tilt up, or even tilt down at the feet.',
  purpose: [
    'Emphasizing footsteps and movement: a knee-level frame makes the walk and the rhythm of the feet the main content, introducing a character through the way they move.',
    "Creating dominance when tilted up: the character towers against the sky, suited to a hero's entrance or an advancing threat.",
    'Seeing through the eyes of the small: toddlers, animals, someone knocked to the ground see other people as giant masses.',
    'Hiding identity: showing only the legs and shoes, so the audience knows someone is there without knowing who.',
  ],
  whenToUse: [
    'Introducing a character through their walk, their shoes, their stride.',
    'Following a child, an animal or someone on a small vehicle at low height.',
    'Scenes of threat or displays of power, tilting up at a character as they advance.',
    'Hidden-identity scenes: a stranger walks in and the audience sees only shoes and trouser legs.',
    'Avoid it for ordinary dialogue: a strong upward tilt makes expressions hard to read and easily turns into exaggeration.',
  ],
  howTo: [
    'Mount the camera on baby legs or a hi-hat on an apple box, with the center of the lens 40–60 cm off the ground.',
    'Choose the lens direction: level to capture footsteps and the ground; tilted up 15–30 degrees to take in a standing figure against the sky or ceiling.',
    'A wide 18–28mm lens (Super 35) placed close makes the character tower and stretches the perspective of the ground; lenses from 50mm up give a less exaggerated image.',
    'For following shots: use a low-column dolly, a Steadicam in low mode, an underslung gimbal, or have the operator sit on a low cart.',
    'Check the ceiling and lights when tilting up; on a soundstage you need a built ceiling or black fabric to cover it.',
    'Control the verticals: at a wide, low angle they converge strongly and can easily become unintended distortion.',
    'On a budget: set the camera on a sandbag or a wheeled board and frame with a flip-out screen or an external monitor.',
  ],
  pitfalls: [
    'Tilting up too far turns everything into caricature; use extreme angles only when you truly want to exaggerate.',
    "Ceiling, lights or boom mic creeping into frame when tilting up. Check the top edge at every one of the actor's positions.",
    'The operator struggles to frame when the camera is very low. Use an external monitor or a right-angle viewfinder.',
    "Failing to keep a consistent height in a sequence built on a toddler's or animal's point of view, breaking the point-of-view convention.",
  ],
  specs: [
    { label: 'Camera height', value: 'Knee height, about 40–60 cm' },
    { label: 'Tilt', value: 'Level, or tilted up 15–30 degrees' },
    { label: 'Lens', value: '18–50mm (Super 35)' },
    { label: 'Equipment', value: 'Baby legs, hi-hat, low dolly, Steadicam low mode' },
  ],
  variants: [
    {
      name: 'Knee level on the feet',
      text: 'The lens stays level and the frame holds only shins and feet. Used to introduce a character through their walk or to hide their identity.',
    },
    {
      name: 'Knee level, tilting up',
      text: 'A low camera tilts up to take in the whole figure. The character towers, dominant against the sky or ceiling.',
    },
    {
      name: 'Animal or toddler eye line',
      text: 'A whole sequence keeps the camera at this height to tell the story from the point of view of a small creature.',
    },
    {
      name: 'Low follow',
      text: 'The camera moves close behind a child, an animal or a small vehicle, holding the same height throughout the shot.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Cinematography: Eduard Tisse',
      scene: 'On the Odessa Steps, a line of soldiers marches down in step, rifles aimed at the crowd. Many frames show only their boots and their shadows cast on the stone steps.',
      why: 'Cut out of frame from the knees up, the soldiers lose their faces and become a single rhythmic machine. Dropping the frame to the level of their legs turns state violence into an anonymous movement.',
    },
    {
      film: 'Lady and the Tramp',
      year: 1955,
      director: 'Clyde Geronimi, Wilfred Jackson, Hamilton Luske',
      scene: "The film's world is built from the low vantage point of Lady, the dog: adults are often cut off at the legs or torso, and the house and street look vast, as they would to a small dog.",
      why: "Setting the point of view, here the drawing angle, at the animal's height makes the audience accept Lady as the protagonist rather than the protagonist's pet. The human world recedes into an unfamiliar backdrop.",
    },
    {
      film: 'Saturday Night Fever',
      year: 1977,
      director: 'John Badham',
      craft: 'Cinematography: Ralf D. Bode',
      scene: "The opening: the camera follows Tony Manero's shoes as he walks along a Brooklyn sidewalk to the beat of Stayin' Alive, before tilting up to reveal his full figure.",
      why: 'The character is introduced by his stride before his face: a confident walk, in sync with the music, says everything about a young man who only truly comes alive on the dance floor.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott; Steadicam: Garrett Brown',
      scene:
        'Danny pedals his plastic tricycle through the long corridors of the Overlook Hotel. The camera stays low, close behind the boy; the wheels rattle loudly on the wooden floor and fall silent when they roll onto the carpet.',
      why: "A camera at Danny's height turns the hotel corridors into a giant maze. The smooth, continuous movement at an unusually low height creates the feeling that something is following close behind the boy.",
    },
    {
      film: 'White God',
      year: 2014,
      director: 'Kornél Mundruczó',
      craft: 'Cinematography: Marcell Rév',
      scene:
        "Abandoned by the roadside outside Budapest by young Lili's father, the mixed-breed dog Hagen wanders through the city, evades the dog catchers, is sold into a dogfighting ring and escapes. Hagen's storyline is shot with a handheld camera low at dog height, at times running backward in front of him along a dark street.",
      why: "Variety stressed that the film tells the same world from two alternating points of view, and Hagen's thread is shot at a dog's eye level rather than a human one. That height turns a familiar city into a strange, hostile place, and puts the audience firmly on the animal's side when the dogs rise up against humans.",
    },
  ],
  history:
    "Placing the camera low requires dedicated equipment. Silent-era tripods usually raised the lens to around the operator's eye level, and to bring the camera down to knee height or lower, crews used baby legs or a hi-hat mounted directly on the floor or an apple box. [[soviet-montage|Soviet montage]] filmmakers of the 1920s favored low angles for strong graphic forms, and frames cutting across people's legs, like those on the Odessa Steps in Battleship Potemkin (1925), became classic images.\n\nAnimation opened another possibility: no equipment needed, just a decision about the drawing angle. Disney's Lady and the Tramp (1955) is often cited as an example of building an entire world from a dog's eye line. In live action, a low shot following a pair of shoes became a familiar way to introduce a character, as in the opening of Saturday Night Fever (1977).\n\nThe [[steadicam|Steadicam]], introduced in 1976, transformed what knee-level shots could do. On The Shining (1980), [[garrett-brown|Garrett Brown]], the device's inventor, operated in low mode to follow Danny's tricycle through the corridors; he is often said to have ridden in a wheelchair to keep up. Today, handheld gimbals in underslung mode let almost anyone make a knee-height follow shot, and it has become a common language in sports videos, shoe commercials and animal films.",
  milestones: [
    { year: '1925', text: 'Battleship Potemkin cuts the frame at the legs of the line of soldiers on the Odessa Steps.' },
    { year: '1955', text: "Disney's Lady and the Tramp builds its settings from a dog's eye line." },
    { year: '1976', text: 'The Steadicam debuts, paving the way for smooth low follow shots.' },
    { year: '1977', text: "Saturday Night Fever opens with a shot following Tony Manero's shoes." },
    { year: '1980', text: "The Shining: Garrett Brown operates the Steadicam in low mode, following Danny's tricycle." },
  ],
  artistry:
    'The knee-level shot is one of the simplest ways to make a familiar world strange. Just lower the camera half a meter and the room widens, adults grow taller, and things we never notice, such as the floor, the stairs, a pair of shoes, suddenly fill the frame. Eisenstein and Kubrick use this low height to create menace and unease; Saturday Night Fever uses it to introduce a person through their stride.\n\nBecause they impress so easily, low angles in general and knee level in particular are easily overused, especially in music videos and commercials, where every character is looked up at like a hero. When every shot is low, none of them carries meaning. The knee-level shot is most valuable when tied to a specific point of view, that of a child, an animal or someone who has just fallen, or when it deliberately hides what the audience wants to see.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['power', 'unease', 'subjectivity', 'mystery'],
  related: [
    { id: 'hip-level', note: 'One step higher: hip height, the eye line of older children and seated people.' },
    { id: 'ground-level', note: 'One step lower: the camera rests right on the ground.' },
    { id: 'low-angle', note: 'When a knee-level camera tilts up, the dominating effect of the low angle grows stronger.' },
    { id: 'worms-eye-view', note: 'A more extreme variant: the camera near the ground tilting almost straight up at the sky.' },
    { id: 'steadicam', note: "The Steadicam's low mode makes it possible to follow characters at knee height." },
    { id: 'follow-shot', note: 'Shots following toddlers, animals and small vehicles are often placed at this height.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Low camera equipment such as baby legs and hi-hats, and low camera positions.' },
    { title: "The Five C's of Cinematography", author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
