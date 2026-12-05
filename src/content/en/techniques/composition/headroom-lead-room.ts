import type { Technique } from '../../../types';

export default {
  id: 'headroom-lead-room',
  category: 'composition',
  name: 'Headroom & Lead Room',
  nameVi: 'Khoảng trống đầu và khoảng nhìn',
  aliases: ['Headroom', 'Lead room', 'Nose room', 'Looking room', 'Short-siding'],
  tagline: 'Leave a little space above the head and more in front of the face, so the character has room to breathe and somewhere to look.',
  definition:
    "Headroom is the space between the top of a character's head and the top edge of the frame. Lead room, also called nose room or looking room, is the space in front of the character in the direction they are looking or moving. By classical convention, headroom is just enough that the head does not touch the top edge but not so much that the character sinks down, with the eyes usually near the upper third line of the frame; lead room is always wider than the space behind the character's back.\n\nThese two spaces are the detailed application of the [[rule-of-thirds|rule of thirds]] when framing people. Breaking them on purpose is an expressive tool: excess headroom makes a character small and oppressed; having the character look toward the near edge of the frame (short-siding), with a large space behind them, creates a feeling of being cornered, watched or trapped.",
  purpose: [
    "Create a natural sense of balance: the viewer's eye expects space in front of the line of sight, and meeting that expectation makes the frame comfortable.",
    "Lead the audience's eye along the gaze: lead room points the audience toward whatever the character cares about outside the frame.",
    'Suggest movement with a destination: a character moving into open space looks like they are advancing; the space behind them looks left behind.',
    'When broken on purpose: excess headroom expresses smallness and loneliness; too little lead room expresses deadlock, suffocation, or a danger approaching from behind.',
  ],
  whenToUse: [
    'Every scene with people: headroom and lead room are the default composition decision for every frame.',
    'Shot-reverse-shot dialogue scenes: consistent lead room on both sides makes the two characters seem to be looking at each other across the cut.',
    'Scenes of characters walking, driving or running: keep space in front of them in the direction of movement.',
    'Break the convention when you want a character to look oppressed or trapped, or want the audience uneasy about what is behind them.',
  ],
  howTo: [
    "Place the character's eyes near the upper third line of the frame in most shot sizes; in a tight close-up, cut off the top of the head rather than letting the chin touch the bottom edge.",
    'Headroom shrinks as the shot gets tighter: generous in a wide shot, very little in a close-up, and almost none in an extreme close-up.',
    'Lead room: when a character looks or moves to the right, place them on the left side of the frame, with the space in front taking up about two thirds of the width.',
    'In shot-reverse-shot, keep lead room symmetrical: person A on the left looking right, person B on the right looking left, with the same amount of space.',
    'When the character moves, the operator adjusts the pan to keep lead room steady throughout the shot, leading the movement slightly.',
    'Turn on a thirds grid on the camera monitor; check headroom at the final aspect ratio, especially if the image will be cropped to 2.39:1.',
  ],
  pitfalls: [
    'Accidental excess headroom makes the character sink in the frame and look amateurish: bring the eyes back up to the upper third line.',
    'The top of the head touching the top edge of the frame feels cramped; either leave a gap or cut decisively through the forehead.',
    'Inconsistent lead room between the two dialogue angles: the two characters do not seem to be looking at each other.',
    "Forgetting the crop when changing ratio: a composition made for 16:9 and then converted to 2.39:1 can cut off the character's head.",
  ],
  specs: [
    { label: 'Eye position', value: 'Near the upper third line of the frame' },
    { label: 'Lead room', value: 'About 2/3 of the frame width in front of the line of sight' },
    { label: 'Headroom in close-up', value: 'Very little, or cut through the top of the head' },
    { label: 'Tool', value: 'Thirds grid on the camera monitor' },
  ],
  variants: [
    {
      name: 'Standard headroom',
      text: 'Just enough space above the head, with the eyes near the upper third line. The default convention of film and television.',
    },
    {
      name: 'Standard lead room',
      text: "Wide space in front in the direction of gaze or movement, narrow space behind. Leads the audience's eye along with the character.",
    },
    {
      name: 'Short-siding',
      text: 'The character looks toward the near edge of the frame, with a large space behind them. Suggests deadlock, isolation, being watched.',
    },
    {
      name: 'Deliberate excess headroom',
      text: 'The character placed low in the frame with a large space above. Suggests smallness, being weighed down by the environment or by faith.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Cinematography: Rudolph Maté',
      scene:
        "Joan's trial is told almost entirely in close-ups of faces, placed off center and pressed against the edge of the frame against bare white walls. Some frames put Joan's eyes in the lower third with nothing but wall above; others crop away part of the face, breaking the conventions of headroom and lead room.",
      why: 'The unconventional frames strip the audience of spatial anchors, imprisoning Joan among the faces of her judges. The sense of suffocation and being cornered comes from the composition itself.',
    },
    {
      film: 'Elephant',
      year: 2003,
      director: 'Gus Van Sant',
      craft: 'Cinematography: Harris Savides',
      scene:
        "The camera follows behind students in long takes through the school corridors. The audience often sees the back of a character's head, with no looking room in front and no idea what waits around the next corner.",
      why: 'Taking away lead room makes the audience walk with the characters without seeing what lies ahead, just as the students do not know the tragedy that is about to happen.',
    },
    {
      film: 'Ida',
      year: 2013,
      director: 'Paweł Pawlikowski',
      scene: 'In the black-and-white 1.37:1 frame, the young nun Anna is often placed at the bottom of the frame, her head near the lower edge, with a large expanse of wall, ceiling or sky above.',
      why: 'Deliberate excess headroom makes the character small, weighed down by history and faith. The space above feels like an invisible presence, a burden she carries with her.',
    },
    {
      film: 'Son of Saul',
      year: 2015,
      director: 'László Nemes',
      craft: 'Cinematography: Mátyás Erdély',
      scene:
        'The camera sticks close to Saul, a prisoner at Auschwitz, usually framing his face in close-up or the back of his head in a 1.37:1 frame; everything around him is blurred by a very shallow depth of field.',
      why: "No lead room, no space to see into. The audience is trapped in Saul's narrow field of vision, and the horror around him only appears dimly at the edges of the frame.",
    },
  ],
  history:
    "The principles governing the space around a subject come from portrait painting and photography, where artists had long left space in front of the line of sight to balance the picture. Cinema inherited them from its earliest years, and the [[classical-hollywood|classical Hollywood]] system turned them into default production habits: eyes near the upper third line, more looking room than space behind.\n\nFrom the 1950s, television codified these conventions in camera operator manuals, along with the safe area, since old TVs cropped the edges of the picture. The terms headroom, lead room and nose room became standard vocabulary of the trade.\n\nArt cinema has long broken these conventions. Carl Theodor Dreyer, in The Passion of Joan of Arc (1928), pressed faces against the edge of the frame. Since the 2000s, many films have used excess headroom or short-siding as their dominant style, such as Paweł Pawlikowski's Ida, and narrow frames such as Son of Saul take away looking room entirely to imprison the audience in the character's field of vision.",
  milestones: [
    { year: '1928', text: 'The Passion of Joan of Arc breaks headroom conventions with off-center close-ups pressed against the edge of the frame.' },
    { year: '1930s', text: 'Classical Hollywood standardizes headroom and lead room as production habits.' },
    { year: '1950s', text: 'Television codifies the conventions, along with the safe area for screens that crop the edges.' },
    { year: '2013', text: 'Ida uses deliberate excess headroom as its dominant style.' },
    { year: '2015', text: "Son of Saul takes away lead room, imprisoning the audience in the character's field of vision." },
  ],
  artistry:
    "Headroom and lead room are the most basic grammar of framing people: audiences do not notice them when they are right, but feel it immediately when they are wrong. Their value is in creating a sense of balance and leading the eye along the character's gaze without any explanation.\n\nPrecisely because audiences are used to the convention, breaking it carries great expressive power. Dreyer, Pawlikowski and Nemes show that empty space can be a burden and absence can be fear. But short-siding and excess headroom have become fashionable in modern films and commercials, and they easily turn into clichés when used just to look “artistic” without being tied to the character's state of mind.",
  ratings: { difficulty: 1, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['isolation', 'unease', 'vulnerability', 'calm'],
  related: [
    { id: 'rule-of-thirds', note: 'Headroom and lead room are the detailed application of the rule of thirds when framing people.' },
    { id: 'negative-space', note: 'Excess headroom and short-siding are ways of using negative space to express loneliness and deadlock.' },
    { id: 'shot-reverse-shot', note: 'Symmetrical lead room across the two angles makes the two characters seem to look at each other across the cut.' },
    { id: 'aspect-ratio', note: 'The aspect ratio determines how much space there is above and in front of a character.' },
    { id: 'center-framing', note: 'Center framing ignores lead room, having the character look straight ahead or framing them symmetrically.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Lead room', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Lead_room' },
    { title: 'Headroom (photographic framing)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Headroom_(photographic_framing)' },
  ],
} satisfies Technique;
