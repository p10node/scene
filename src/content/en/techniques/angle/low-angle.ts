import type { Technique } from '../../../types';

export default {
  id: 'low-angle',
  category: 'angle',
  name: 'Low-Angle Shot',
  nameVi: 'Góc máy thấp',
  aliases: ['Low angle', 'Contre-plongée', 'Hero angle'],
  tagline: 'The camera sits below eye level and tilts up: the character rises out of the frame, with ceiling or sky behind them.',
  definition:
    "A low-angle shot places the camera below the subject's eye level and tilts the lens up. Typical camera height runs from 0.3 to 1.2 m, with an upward tilt of 10° to 45°. In the frame, the body lengthens, the chin and jaw stand out, verticals converge toward the top, and the background shifts from walls and furniture to ceiling, treetops or sky.\n\nIt needs to be separated from neighboring concepts. The [[worms-eye-view]] is the extreme form, with the camera on the ground tilting almost vertically. [[ground-level]] and [[knee-level]] only describe camera height, and the camera axis can still be level. A low angle is defined by the upward tilt: a camera at 1.2 m tilting 15° up at the face of a standing person is already a low angle.",
  purpose: [
    'Power and menace: the character fills the frame and looks down at the lens, putting the audience in the subordinate position. This is the core convention: low means strong.',
    'Glorifying, making heroic: a 10–15° upward tilt is enough to give an ordinary person a monumental stature, which is why it is a favorite tool of both superhero films and propaganda.',
    'The point of view of the weak: a child, someone who has fallen, a victim. Here the low angle speaks about the one looking, not the one being looked at.',
    'Cleaning up the background: sky or ceiling replaces a cluttered background, isolating the character as a clear shape.',
    'Reversing the convention: when a low ceiling presses down on their head, a character is large but trapped; when the character is pompous, the low angle inflates them into absurdity. Low can also mean defeat or irony.',
  ],
  whenToUse: [
    'The first introduction of a character the rest of the film must be wary of: a villain, a leader, a stern father.',
    'The moment a character regains the upper hand; cut from eye level to a slight low angle so the audience feels the shift in roles without dialogue.',
    'A subjective shot from someone lying on the ground, tied up, locked in a car trunk, or a child looking up at adults.',
    'When the eye-level background is ugly or reveals a modern setting; tilt up to take in the sky or the architecture above.',
    'Avoid it for subtle emotional close-ups: the upward tilt exposes the nostrils, hides the eyes and pushes the audience away from the character.',
  ],
  howTo: [
    'Decide the dose in advance: a 5–15° upward tilt is a discreet low angle where the audience only senses that the character is solid; 30–45° is an overt statement, suited to an accent.',
    'Lower the camera with baby legs (40–90 cm high) or a hi-hat (15–30 cm); lower still, set it on a sandbag right on the floor. If you need to go below floor level, build a platform to raise the actor, or, like the Citizen Kane crew, cut a trench in the stage floor.',
    'An 18–35mm lens lengthens the body and keeps ceiling or sky in frame, at a camera-to-actor distance of 1–2.5 m. For a low angle without facial distortion, back off to 3–4 m and use a 50–85mm lens.',
    'Check what is above: the set must have a ceiling, and the lighting grid and boom must stay out of frame. When the ceiling is in frame, light from floor stands, through windows or with practicals.',
    'Outdoors, the sky is 3–4 stops brighter than the face. Expose for skin, use a bounce or fill light for the face, and add ND or a polarizer if you want to hold the clouds.',
    'Direct the actor to dip their chin slightly toward the camera to keep the eyes and avoid showing the nostrils. Have them step closer to the camera when you need to increase pressure.',
    'On a budget: set the camera on a bean bag or a rolled-up jacket on the floor and use a flip-out screen to frame. A phone propped against the base of a wall with a wide lens gives usable results.',
  ],
  pitfalls: [
    'Nostrils and a double chin filling the frame when the camera is too close and the lens too wide. Back off, go longer, or reduce the upward tilt below 20°.',
    'Revealing the lighting grid, the edge of a backdrop or a part of the set with no ceiling. Always check the frame at maximum tilt before the actor steps into position.',
    'Using it for every character in every scene: when everyone is looked up to, no one has authority, and the film loses its scale of power.',
    "Shooting a low angle on one side of a dialogue scene while the other side stays at eye level, so the two eyelines don't meet. The person being looked up at must look down, and the other must look up.",
    'Assuming a low angle automatically creates power. Performance, lighting and setting can completely change its meaning: someone slumped beneath a low ceiling looks oppressed, not imposing.',
  ],
  specs: [
    { label: 'Camera height', value: "0.3–1.2 m, always below the subject's eye level" },
    { label: 'Upward tilt', value: '5–15° (discreet), 30–45° (emphatic)' },
    { label: 'Lens', value: '18–35mm at 1–2.5 m; 50–85mm at 3–4 m to avoid facial distortion' },
    { label: 'Equipment', value: 'Baby legs, hi-hat, sandbag, apple box or platform for the actor' },
    { label: 'Background', value: 'Ceiling (must be built), treetops, sky' },
  ],
  variants: [
    {
      name: 'Hero angle',
      text: 'The camera at chest or waist height, tilted up 5–15°. The character looks solid without the audience being aware of the angle. The most common form in action films and commercials.',
    },
    {
      name: 'Extreme low angle',
      text: 'The camera on the floor, tilted up 40–60° with a wide lens. Ceiling and converging perspective become part of the composition, in the manner of Welles in Citizen Kane and Touch of Evil.',
    },
    {
      name: 'Subjective low angle',
      text: 'The camera is the eyes of someone lying below: a victim on the floor, someone in a car trunk, a child. The other characters lean down and look straight into the lens.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Cinematography: Rudolph Maté',
      scene: "Joan's trial. The faces of the interrogating clergymen are shot in close-up from below, looming against bare white walls.",
      why: 'The upward tilt turns the aged faces into a mass of power surrounding the young woman. The audience feels the pressure of the trial from the exact position of the accused.',
    },
    {
      film: 'Triumph of the Will',
      year: 1935,
      director: 'Leni Riefenstahl',
      craft: 'Chief cinematography: Sepp Allgeier',
      scene: 'The Nazi Party rally in Nuremberg. Hitler at the podium is shot from below, set apart from the crowd and silhouetted against the sky.',
      why: 'This is the textbook example of a low angle manufacturing authority. It also reminds filmmakers that the choice of angle is never politically innocent.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland',
      scene:
        'After the election defeat, Kane and Leland talk in the deserted campaign headquarters. The camera sits below floor level thanks to a trench cut in the stage floor, tilting up at the two men and the ceiling.',
      why: 'The convention is turned upside down: Kane looks larger than ever at the very moment he has lost everything. The ceiling pressing down shows a giant trapped by his own scale.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      director: 'Orson Welles',
      craft: 'Cinematography: Russell Metty',
      scene: 'Captain Quinlan first appears stepping out of his car at the scene of the explosion. The camera is low, the lens wide, and his massive body fills the frame.',
      why: "Low angle plus wide lens doesn't glorify but makes the character bloated, heavy, rotten. Power appears together with its corruption.",
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Robert Richardson',
      scene: "The final scene: Aldo Raine and Utivich lean down to admire the mark carved into Hans Landa's forehead. The camera is in Landa's position on the ground, looking up at the two faces.",
      why: 'Throughout the film Landa is the one looking down on others. The subjective low angle forces the audience into his place at the very moment power changes hands.',
    },
  ],
  history:
    "In the first two decades, the camera was tied to a chest-high tripod, so upward angles rarely appeared. In the 1920s, the Soviet avant-garde turned them into a program. The photographer Aleksandr Rodchenko openly attacked shooting “from the navel,” with the camera held at belly height looking straight ahead, and championed views from below and from above as the way of seeing for a new era. Directors of the [[soviet-montage|Soviet montage school]] such as [[sergei-eisenstein|Eisenstein]] and Pudovkin shot monuments, officers and workers from below so that each frame carried an attitude. In France, Dreyer shot The Passion of Joan of Arc (1928) with many sharp upward angles; he is often said to have had holes dug in the set to lower the camera.\n\nIn Hollywood, the obstacle was that sets had no ceilings: lights hung from the grid and microphones hung overhead, so tilting up revealed everything. John Ford's Stagecoach (1939) built sets with ceilings, and [[orson-welles|Orson Welles]] watched it over and over while preparing Citizen Kane (1941). [[gregg-toland|Gregg Toland]] used wide lenses, fast film stock and stretched muslin ceilings that could appear in frame while hiding the microphones above. For the post-election scene alone, the crew cut through the floor to place the camera below ground level.\n\nAfter Kane, the low angle became everyday language for [[film-noir]], for Italian Westerns, and then for superhero films with their slightly upward “hero shot.” Tarantino added a variant of his own starting with Reservoir Dogs (1992): the [[trunk-shot]], a low angle looking out from inside a car trunk.",
  milestones: [
    { year: '1928', text: 'Rodchenko writes in defense of views from below and from above; the same year, The Passion of Joan of Arc uses sharp upward angles for the judges.' },
    { year: '1935', text: 'Triumph of the Will systematically uses low angles to build the image of the leader, becoming the classic example of the propaganda power of camera angles.' },
    { year: '1939', text: "John Ford's Stagecoach builds interiors with ceilings, paving the way for upward angles on Hollywood soundstages." },
    { year: '1941', text: 'Citizen Kane: Welles and Toland cut through the stage floor and use muslin ceilings and wide lenses to shoot from below floor level.' },
    { year: '1958', text: "Touch of Evil combines low angles with an 18.5mm wide lens to distort Quinlan's physique." },
    { year: '1992', text: 'Reservoir Dogs introduces the trunk shot, a subjective low angle from a car trunk that later becomes a Tarantino signature.' },
  ],
  artistry:
    "The power of the low angle lies in the fact that it is a bodily experience before it is a convention: everyone was once a child looking up at adults. That is why it works so fast, and also why it is so easily used as a formula: villains get the upward tilt, heroes get the upward tilt, and in the end no one stands out.\n\nThe memorable uses usually complicate the convention instead of illustrating it. André Bazin observed that in Citizen Kane, Kane's will to power weighs down on the audience while being crushed in turn by the set and the ceiling: in a single look, we feel the character's strength and see his failure. Welles repeats this in Touch of Evil, where the low angle makes Quinlan bigger and uglier at the same time. The lesson for filmmakers: the low angle has no fixed meaning; it amplifies whatever performance, lighting and setting are saying.",
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 1 },
  moods: ['power', 'dread', 'awe', 'tension'],
  related: [
    { id: 'high-angle', note: 'Its direct opposite. The two angles often come as a pair in a dialogue scene to make clear who has the upper hand.' },
    { id: 'worms-eye-view', note: 'The extreme form of the low angle: the camera on the ground, tilting almost vertically, more about awe than power relationships.' },
    { id: 'ground-level', note: 'Only describes a camera height at ground level. If the axis is level it is a ground-level shot; only tilting up makes it a low angle.' },
    { id: 'trunk-shot', note: 'A subjective variant of the low angle, with the camera in a car trunk looking up at the people who have just opened it.' },
    { id: 'wide-angle-lens', note: 'A wide lens amplifies the effect: the body lengthens, the ceiling enters the frame, perspective converges strongly.' },
    { id: 'deep-focus', note: 'Welles and Toland combined low angles with deep focus so that ceiling, characters and background were all sharp.' },
  ],
  references: [
    { title: "The Five C's of Cinematography", author: 'Joseph V. Mascelli', year: 1965, kind: 'book', note: 'Analyzes the psychological effect of the low angle and how to choose camera height.' },
    { title: 'Orson Welles: A Critical View', author: 'André Bazin', kind: 'book', note: 'Bazin discusses the low angles and ceilings in Citizen Kane.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Low-angle shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Low-angle_shot' },
  ],
} satisfies Technique;
