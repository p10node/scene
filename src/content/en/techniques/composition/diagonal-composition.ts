import type { Technique } from '../../../types';

export default {
  id: 'diagonal-composition',
  category: 'composition',
  name: 'Diagonal Composition',
  nameVi: 'Bố cục đường chéo',
  aliases: ['Diagonal lines', 'Dynamic diagonal'],
  tagline: "The frame's main lines slash from one corner toward the other, and even a still image seems to slide, topple or surge forward.",
  definition:
    'Diagonal composition arranges the dominant lines, shapes and movements of the frame on a slant, connecting roughly one corner to the opposite one. The diagonal can be a staircase, a roof, a road, an arm raising a gun, a line of people, a streak of light, or the path of a character cutting across the frame from top to bottom. Where horizontal lines suggest rest and vertical lines suggest standing firm, diagonals suggest imbalance, movement and energy.\n\nDiagonal composition is different from a [[dutch-angle|Dutch angle]]: a Dutch angle rotates the camera itself so that every horizontal and vertical in the frame is skewed, while diagonal composition keeps the camera level and arranges slanted elements in a world that still stands upright. It is close to [[leading-lines|leading lines]], since a diagonal always pulls the eye in one direction, but it stresses tension and momentum more than simply pointing the way to a focal point.',
  purpose: [
    'Create energy and movement: diagonals seem to be sliding or falling, so even a static frame has momentum and action scenes feel relentless.',
    'Create visual conflict: two opposing diagonals in the same frame, or across two consecutive cuts, suggest the collision of two forces.',
    'Suggest unease and imbalance: a world full of slanted lines leaves the audience feeling there is no solid ground to stand on.',
    'Create depth: a diagonal running from foreground into background leads the eye deep into the space.',
    'Express hierarchy and direction: climbing means reaching and striving; descending means decline and falling, as in the staircase imagery of many films about class.',
  ],
  whenToUse: [
    'Action, chase and fight scenes that need a sense of speed and impact.',
    'Confrontations between two sides: put each side on an opposing diagonal.',
    'Psychological dramas and horror films that need a distorted world without tilting the camera.',
    "Scenes on stairs, slopes and hills that tell the story of a character's rise and fall.",
    'Avoid it when the scene needs stillness and stability; diagonals always create tension, and overusing them exhausts the film.',
  ],
  howTo: [
    'Find diagonals already in the location: stairs, sloping roofs, power lines, cast shadows, rail tracks, riverbanks. Shift the camera sideways or lower it so the line runs from near one corner to near the other.',
    'Set the camera at an angle to the wall or road rather than perpendicular: 30–60 degrees turns parallel lines into converging diagonals.',
    'Block along a diagonal: have actors move from a far upper corner to a near lower corner, or arrange a group of people in a slanted line instead of a horizontal row.',
    'A wide lens at 18–28mm (Super 35) emphasizes how diagonals converge into depth; a telephoto compresses them into flat, graphic slanted planes.',
    'Use light to draw diagonals: a shaft of sun through blinds, the shadow of window bars, a raking light creating a diagonal right across a blank surface.',
    'In the edit, join two frames with opposing diagonals for a visual collision, or matching diagonals to preserve the momentum of movement.',
    'On a low budget: a staircase, a wall with a slanting shaft of sunlight, or simply setting the camera across a corner of the room is enough for a clear diagonal.',
  ],
  pitfalls: [
    'Confusing it with a camera tilt: rotating the camera to get diagonals skews the whole world and implies psychological instability the scene may not need.',
    "A diagonal slicing across a face or spearing straight into a character's head, pulling attention away from the subject.",
    'Too many competing diagonals, leaving the eye unsure which way to go; choose one dominant diagonal.',
    'The diagonal direction of consecutive shots flipping at random, breaking the flow of movement and screen direction.',
  ],
  specs: [
    { label: 'Camera angle to the wall', value: '30–60 degrees instead of perpendicular' },
    { label: 'Lens', value: '18–28mm for convergence; telephoto to flatten into slanted planes' },
    { label: 'Dominant line', value: 'One main diagonal, running roughly corner to corner' },
    { label: 'Sources of diagonals', value: 'Location, blocking, light, direction of movement' },
  ],
  variants: [
    {
      name: 'Rising diagonal',
      text: 'A line from the lower left to the upper right; for audiences used to reading left to right, it is usually felt as rising and advancing.',
    },
    {
      name: 'Falling diagonal',
      text: 'A line from the upper left to the lower right, usually felt as decline, sliding downhill, falling.',
    },
    {
      name: 'Opposing diagonals',
      text: 'Two diagonals running in opposite directions in the same frame, forming an X or a V, suggesting conflict and combat.',
    },
    {
      name: 'Diagonal in depth',
      text: 'A diagonal running from a foreground near the corner of the frame into the background, creating both energy and depth.',
    },
    {
      name: 'Graphic diagonal',
      text: 'Areas of light and dark, cast shadows, or lines painted on a backdrop create a slant on a flat surface, in the manner of German Expressionism.',
    },
  ],
  examples: [
    {
      film: 'The Cabinet of Dr. Caligari',
      year: 1920,
      director: 'Robert Wiene',
      craft: 'Cinematography: Willy Hameister',
      scene:
        'The somnambulist Cesare abducts Jane and carries her across steeply pitched rooftops. The streets, roofs, windows and even the streaks of light and shadow are all painted on the backdrops as sharp slanting lines.',
      why: 'Not a single horizontal in this world holds still, so the audience feels the madness in the very geometry of the sets. It is the classic example of diagonals used as a language for expressing an inner state.',
    },
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Cinematography: Eduard Tisse',
      scene: 'On the Odessa Steps, the line of soldiers descends in a regular, impassive diagonal while the crowd scatters along other diagonals, some people climbing back up toward the gun barrels.',
      why: 'Eisenstein builds conflict through geometry: the diagonal of repressive order clashes with the diagonal of the people, and consecutive cuts reverse the direction of the diagonals so the audience feels the collision. The staircase turns the massacre into an unstoppable downhill plunge.',
    },
    {
      film: 'The Night of the Hunter',
      year: 1955,
      director: 'Charles Laughton',
      craft: 'Cinematography: Stanley Cortez',
      scene:
        'Willa lies in bed in an attic room whose sharply pitched ceiling rises like a church vault. Harry Powell stands by the bed raising his knife, while light from the window falls in slanting planes.',
      why: 'The diagonals of the ceiling converge above the two characters, turning the bedroom into a warped chapel, fitting for a killer who claims to be a man of God. The diagonals create solemnity and suffocation at the same time.',
    },
    {
      film: 'North by Northwest',
      year: 1959,
      director: 'Alfred Hitchcock',
      craft: 'Title design: Saul Bass',
      scene:
        'The opening titles: slanting lines cut across a green background, the credits slide up and down along those lines, and then the grid of diagonals dissolves into the glass facade of a skyscraper reflecting Manhattan traffic.',
      why: 'Before the story even begins, the grid of diagonals announces a world knocked off course and in constant motion, where an ordinary man is about to be swept into a journey beyond his control.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Cinematography: Hong Kyung-pyo',
      scene:
        'After escaping the Park house in a downpour, the Kim father and children walk home down endless stairs, slopes and underpasses, with the rainwater flowing the same way, down to their flooding semi-basement.',
      why: 'Every flight of stairs cutting diagonally across the frame is another step down the social ladder. The falling diagonal, repeated again and again, turns the terrain into an image of class without any dialogue.',
    },
  ],
  history:
    "Renaissance painting favored stable compositions, with figures arranged in triangles, pyramids and horizontals. From the 17th century, the Baroque painting of Rubens and Caravaggio pushed forms along diagonals to express movement and drama, what Heinrich Wölfflin later described as “recessional” composition. Japanese ukiyo-e woodblock prints, such as Hiroshige's slanting streaks of rain, also show the graphic power of the diagonal.\n\nCinema of the 1920s exploited diagonals in two directions. [[german-expressionism|German Expressionism]] painted slanted lines straight onto the sets, as in The Cabinet of Dr. Caligari (1920), to turn the setting into a state of mind. In the Soviet Union, constructivist artists such as the photographer Aleksandr Rodchenko shot from oblique angles to break habitual ways of seeing, while [[sergei-eisenstein|Eisenstein]] theorized the conflict between directions of line as a unit of montage, most clearly in the Odessa Steps sequence.\n\nClassical Hollywood used diagonals more discreetly, mainly through lighting and sets in film noir, or the staircases in Hitchcock's films. Today, diagonals are a familiar tool in action films for generating energy, and a storytelling material for directors such as [[bong-joon-ho|Bong Joon-ho]], who uses stairs and slopes to map out class.",
  milestones: [
    { year: '17th century', text: 'The Baroque painting of Rubens and Caravaggio uses diagonals to express movement and drama.' },
    { year: '1857', text: 'Hiroshige paints the slanting streaks of rain in Sudden Shower over Shin-Ōhashi Bridge, a model of the graphic diagonal.' },
    { year: '1920', text: 'The Cabinet of Dr. Caligari paints slanted lines across its entire set, turning geometry into mood.' },
    { year: '1925', text: 'Battleship Potemkin builds the Odessa Steps sequence on the conflict of diagonal directions.' },
    { year: '1929', text: 'Eisenstein writes about forms of visual conflict, including the conflict of line directions, laying the groundwork for his montage theory.' },
    { year: '1955', text: 'The Night of the Hunter turns a sloping ceiling into a warped chapel vault.' },
    { year: '2019', text: 'Parasite uses stairs and slopes cutting diagonally across the frame as an image of social hierarchy.' },
  ],
  artistry:
    "The diagonal is the most intense graphic element a frame can contain. Bruce Block, in The Visual Story, treats diagonals as the kind of line that produces greater visual intensity than horizontals and verticals, which is why they show up in so many climactic moments. The best practitioners turn them into meaning, not just energy: Eisenstein turned conflicting directions into class conflict, Bong Joon-ho turns gradients into social distance.\n\nThe diagonal's limit lies in that very intensity. A film crammed with diagonals gives the audience's eye nowhere to rest, and when every frame is tense, no frame is. Diagonals are also easily used as decoration in advertising and music videos, where they create a sense of dynamism tied to nothing in the story. Diagonal composition works best when placed next to stable, level frames, so that the shift from stillness to motion becomes an event in itself.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 3, cost: 1 },
  moods: ['energy', 'tension', 'chaos', 'unease', 'power'],
  related: [
    { id: 'dutch-angle', note: 'The easiest to confuse: a Dutch angle tilts the whole camera, diagonal composition keeps the camera level and arranges slanted elements.' },
    { id: 'leading-lines', note: 'The diagonal is the most forceful kind of leading line, both guiding the eye and creating tension.' },
    { id: 'one-point-perspective', note: 'Lines converging on the vanishing point often appear as symmetrical diagonals.' },
    { id: 'planimetric-composition', note: 'The opposite: every line parallel to the frame, a flat and static space.' },
    { id: 'golden-ratio', note: "The golden triangle is one way of organizing a composition around the frame's diagonal." },
    { id: 'low-angle', note: 'A low angle turns vertical lines such as buildings and columns into converging diagonals.' },
  ],
  references: [
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Diagonals within the system of visual intensity.' },
    { title: 'Film Form', author: 'Sergei Eisenstein', kind: 'book', note: 'Essays on visual conflict in montage.' },
    { title: 'Principles of Art History', author: 'Heinrich Wölfflin', year: 1915, kind: 'book' },
    { title: 'Composition (visual arts)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Composition_(visual_arts)' },
  ],
} satisfies Technique;
