import type { Technique } from '../../../types';

export default {
  id: 'leading-lines',
  category: 'composition',
  name: 'Leading Lines',
  nameVi: 'Đường dẫn',
  aliases: ['Lead-in lines', 'Lignes directrices'],
  tagline: 'A road, a rail track, a banister, a streak of light: any line in the frame can become an arrow pointing at the character.',
  definition:
    "Leading lines are the real or implied lines in a frame that the viewer's eye tends to follow: the edge of a road, rail tracks, a row of columns, a stair rail, the edge of a table, a streak of sunlight on the floor, even a character's gaze or outstretched arm. The cinematographer positions the camera so that these lines start at the edge of the frame and end at the subject, or run through the subject into the depth of the image.\n\nLeading lines are not a composition type of their own but a pull present in every composition. [[one-point-perspective]] is the case where every line converges on a single point; [[diagonal-composition]] uses diagonals to create dynamism. What they share is that the audience is not aware of being led: they simply find their eyes landing in the right place.",
  purpose: [
    'Direct the gaze: in a wide, detailed frame, leading lines help the eye find the subject in under a second without needing a close-up.',
    'Create depth on a flat surface: lines diminishing into the distance give the brain its clearest cue about distance.',
    'Suggest a journey and a direction: a road running to the horizon tells us in advance that the character still has a long way to go, or has no other way.',
    'Connect or divide characters: a straight line can pull two people toward each other or split the frame into two zones no one crosses.',
    'Give the space a character: vertical and horizontal lines feel stable, diagonals feel dynamic, curves feel soft and slow.',
  ],
  whenToUse: [
    'Wide shots with small figures: use leading lines so the audience does not have to search for them.',
    "Road movies, scenes of setting out or coming home: the road and the rail tracks become the frame's second character.",
    'Scenes that need to show a boundary of class or faction: let an architectural line run between two groups.',
    'Cluttered interior scenes: turn the camera so the table edge, the banister and the gap of a door all point toward the face.',
    'Avoid a strong leading line in the frame if it leads nowhere: the eye will follow it out of the frame and forget the character.',
  ],
  howTo: [
    'Walk around the location before placing the camera and look for every long line: road markings, wall edges, rows of lights, cast shadows. Squint or look through a black-and-white viewfinder to make the lines stand out.',
    'Choose a camera position where the leading line starts from a lower corner or the bottom edge of the frame and runs inward. Shifting the camera sideways by 0.5–1 m is often enough to turn a parallel line into a diagonal.',
    'Lower the camera to 30–60 cm when the leading line is on the ground (rail tracks, painted lines, the edge of a sidewalk) so it takes up more of the foreground.',
    'Use an 18–28mm wide-angle lens to stretch the leading line and exaggerate its convergence. Use an 85–135mm telephoto when you want to compress many parallel lines into a dense pattern.',
    "Put the actor's mark where the lines meet or end. If they move, have them walk along the leading line rather than across it.",
    'Use light to draw extra lines: a shaft of sunlight through a door gap, a row of ceiling lights, car light trails on a wet road. Wetting down the street at night is a cheap way to get reflected lines.',
    'Check where every strong line in the frame ends. Any line pointing out of the frame should be hidden with foreground, fixed by changing the angle, or stopped by an object placed at its end.',
  ],
  pitfalls: [
    'Leading lines pointing to the wrong place: a bright railing running straight into the corner of the frame pulls the eye away. Always ask where each strong line ends.',
    "A line cutting through a character's head or neck: a horizon, the edge of a door or a power line lining up with the neck or piercing an ear is unpleasant. Raise or lower the camera a few tens of centimeters.",
    'Too many competing lines: each one points in a different direction and the frame becomes a mess. Simplify with a longer focal length or a shallower depth of field.',
    'Showing off geometry: beautiful leading lines with nothing for the character to do at the end of them, turning the frame into an architectural photo rather than a film scene.',
  ],
  specs: [
    { label: 'Lens', value: '18–28mm to stretch the lines; 85–135mm to compress them into a pattern' },
    { label: 'Camera height', value: '30–60 cm when the leading line is on the ground' },
    { label: 'Entry point', value: 'From a lower corner or the bottom edge of the frame, running inward' },
    { label: 'End point', value: 'At the subject or just behind it' },
    { label: 'Sources of lines', value: 'Architecture, roads, cast shadows, streaks of light, eyelines' },
  ],
  variants: [
    {
      name: 'Converging lines',
      text: 'Lines that are parallel in reality draw together into the distance, like rail tracks or a corridor. Creates the strongest depth and pulls the eye to the vanishing point.',
    },
    {
      name: 'Diagonal line',
      text: 'A line slanting from one corner of the frame to the other. Leads the eye quickly and creates a sense of movement and instability.',
    },
    {
      name: 'S-curve',
      text: 'A winding road, a river, a coastline. Leads the eye more slowly, passing through many areas of the frame, suited to landscapes and an unhurried pace.',
    },
    {
      name: 'Implied line',
      text: 'No drawn line at all, only a gaze, a pointing arm, a gun barrel or a direction of movement. The audience connects the line from the one looking to the thing being looked at.',
    },
    {
      name: 'Dividing line',
      text: 'A vertical or horizontal line splitting the frame into two zones: a door frame, the edge of a pane of glass, a pillar. Used to separate two characters or two worlds.',
    },
  ],
  examples: [
    {
      film: 'The Cabinet of Dr. Caligari',
      year: 1920,
      director: 'Robert Wiene',
      craft: 'Production design: Hermann Warm, Walter Reimann, Walter Röhrig',
      scene:
        'Streets, roofs and pathways are hand-painted on the backdrops in sharp, jagged slants. Streaks of light and shadow are also painted straight onto the floor, pointing toward the characters.',
      why: "This is a rare case of leading lines being drawn in the literal sense. The whole town bends to the narrator's mind, and every line pushes the eye toward something unsettling.",
    },
    {
      film: 'North by Northwest',
      year: 1959,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks',
      scene: 'The opening of the crop-duster sequence: a high wide shot shows a dead-straight asphalt road cutting through flat fields as the bus drops Thornhill off and drives away.',
      why: 'The road is the only thing with direction in an empty frame. It leads the eye to the tiny figure and shows that he has nowhere to hide.',
    },
    {
      film: 'Paris, Texas',
      year: 1984,
      director: 'Wim Wenders',
      craft: 'Cinematography: Robby Müller',
      scene: 'Travis trudges along a railroad track across the desert, ignoring his brother, who follows in the car calling for him to come back.',
      why: 'The track running straight to the horizon shows a man who can only keep walking without knowing where to. Here the leading line is a state of mind rather than a path.',
    },
    {
      film: 'Stand by Me',
      year: 1986,
      director: 'Rob Reiner',
      craft: 'Cinematography: Thomas Del Ruth',
      scene: 'Four boys walk along a railroad track for two days to find a dead body. The track stretches out in front of them, through forests and across a high trestle bridge.',
      why: 'The track is both map and metaphor for growing up: there is only one direction, no turning back, and what waits at the end of the line will change them forever.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Cinematography: Hong Kyung-pyo',
      scene:
        'On a rainy night, the Kim family flees from the Park mansion back to their semi-basement: they go down one flight of stairs after another, one slope after another, with the stair lines and retaining walls always angling downward.',
      why: 'Every line in the frame pulls the eye downward, turning the class gap into a distance that can be measured in steps. No dialogue needs to mention hierarchy.',
    },
  ],
  history:
    'Painting knew how to lead the eye with lines long before the camera existed. Renaissance painters used the converging lines of tiled floors and ceilings to point to the main figure. In 1753, William Hogarth wrote The Analysis of Beauty, championing the S-curve he called the line of beauty. Photography manuals of the 19th and 20th centuries distilled that experience into familiar advice: find a line that leads the viewer into the picture.\n\nSilent cinema absorbed this lesson very early. [[german-expressionism|German Expressionism]] went furthest, painting slanted lines and streaks of light straight onto the backdrops in The Cabinet of Dr. Caligari (1920). In the 1940s, wide-angle lenses and [[deep-focus]] allowed ceiling and floor lines to run sharply from right by the camera to the background, as in the films of [[orson-welles|Orson Welles]] with cinematographer [[gregg-toland|Gregg Toland]].\n\nFrom 1953, widescreen made the horizon and the road the main material of Westerns and road movies. From then on, roads, rail tracks and power lines became familiar images of American cinema and of Europeans looking at America, such as Wim Wenders. Today the concept is so widespread that every introductory cinematography course teaches it, and directors such as [[bong-joon-ho|Bong Joon-ho]] use it systematically to tell stories about social boundaries.',
  milestones: [
    { year: '1753', text: "William Hogarth publishes The Analysis of Beauty, discussing the S-curve that leads the viewer's eye." },
    { year: '1920', text: 'The Cabinet of Dr. Caligari paints slanted lines and streaks of light directly onto its backdrops, turning leading lines into psychology.' },
    { year: '1941', text: 'Citizen Kane uses wide angles and deep focus, letting ceiling and floor lines lead the eye through three layers of space.' },
    { year: '1953', text: 'CinemaScope widescreen makes the horizon and the road the backbone of composition in location films.' },
    { year: '1984', text: "Paris, Texas defines the road movie's imagery of rail tracks and desert highways." },
    { year: '2019', text: 'Parasite uses stairs, slopes and the dividing lines of architecture to tell a story about class.' },
  ],
  artistry:
    "Leading lines are the humblest and most useful composition tool: audiences rarely name them, yet almost every good frame has them. Their value lies in controlling attention without a cut, without a close-up, without camera movement. A cinematographer who is good with lines can hold a wide frame longer and trust that viewers are still looking at the right place, which accounts for the calm in the images of people like [[roger-deakins|Roger Deakins]].\n\nThe limit appears when leading lines become the goal. The dead-straight road to the horizon, the converging rail tracks, the long corridor have been photographed and filmed so often that on their own they no longer say anything. They come alive again only when they carry a meaning of their own in the story: the tracks in Paris, Texas are Travis's silence, the stairs in Parasite are social hierarchy. Good leading lines answer the question of where they lead and why, not just where to look.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['awe', 'isolation', 'tension', 'elegance', 'calm'],
  related: [
    { id: 'one-point-perspective', note: "The strictest case of leading lines: every line converges on a single point on the frame's axis." },
    { id: 'diagonal-composition', note: 'Leading lines running diagonally across the frame, adding a sense of dynamism and instability.' },
    { id: 'depth-staging', note: 'Leading lines connect foreground and background, helping the eye travel through the layers of staging in depth.' },
    { id: 'frame-within-frame', note: 'A frame within a frame holds the eye in place, leading lines carry the eye there: two tools often used together.' },
    { id: 'wide-angle-lens', note: 'A wide angle stretches foreground leading lines and exaggerates their convergence.' },
    { id: 'eyeline-match', note: "A character's gaze is an implied leading line, carried across by the editor with a cut." },
  ],
  references: [
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'The chapter on line and shape classifies the effects of horizontal, vertical, diagonal and curved lines.' },
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'The section on visual language discusses line, direction and force within the frame.' },
    { title: 'Composition (visual arts)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Composition_(visual_arts)' },
  ],
} satisfies Technique;
