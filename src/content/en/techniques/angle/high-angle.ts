import type { Technique } from '../../../types';

export default {
  id: 'high-angle',
  category: 'angle',
  name: 'High-Angle Shot',
  nameVi: 'Góc máy cao',
  aliases: ['High angle', 'Plongée', 'Down shot'],
  tagline: 'The camera sits above eye level and tilts down: the character shrinks and the ground rises up as a backdrop around them.',
  definition:
    "A high-angle shot places the camera above the subject's eye level and tilts the lens down. For a close-up, the camera only needs to be 30–50 cm above the eyes, tilted 15–20°; for a wide shot, it usually sits 2–6 m up on a ladder, platform, balcony or crane, tilted 30–60°. In the frame, the head looks larger than the body, the legs shorten, and the character is pressed against a background of floor, pavement or water.\n\nAs the tilt approaches 90°, the horizon disappears and the shot becomes an [[overhead-shot]], a flat, map-like image. When the camera leaves the ground entirely on a plane, helicopter or drone and takes in the scale of the landscape, it is an [[aerial-shot]]. The high angle sits in between: high enough to look down, oblique enough to still show faces and depth.",
  purpose: [
    'Weakness: the character shrinks and has to look up to meet the lens. This is the core convention, the mirror of the low angle: high means looking down on the underdog.',
    "Overview: from above, each person's position, the exits and the distance between factions become clear. Action scenes and crowd scenes need at least one shot like this.",
    'A superior vantage point: a predator stalking its prey, a watcher, a security camera, or a fate observing the character without their knowledge.',
    "Hiding information: from above, a hat brim or the top of the head hides the face. Hitchcock used this in Psycho to keep the mother's face out of view without seeming to hide it on purpose.",
    'Reversing the convention: a high angle can mean release when a character turns their face up to the rain, comedy when people become small fumbling dots, or tenderness when the camera looks down at a sleeping child.',
  ],
  whenToUse: [
    'The moment a character loses, is abandoned or condemned; cut to a high angle right after the blow so the audience sees them shrink.',
    'Opening a scene with complex geography (a battle, a market, a classroom) so the audience grasps the layout before the camera moves into the middle.',
    'A subjective shot from someone standing above: on a balcony, at the top of a staircase, at a second-floor window.',
    'When the ground itself is what matters: a puddle, a bloodstain, a tile pattern, a crowd flowing in one direction.',
    'Avoid a slight high angle on short actors or portrait close-ups unless intended: it shortens the neck, enlarges the forehead and makes the character look belittled.',
  ],
  howTo: [
    'Choose the tilt by shot size: 15–20° for close-ups, 30–45° for medium and wide shots. Beyond 60° you are moving into overhead territory; decide clearly which one you want.',
    'Raise the camera: a fully extended tripod plus an apple box for the operator (about 2 m), a 2–3 m A-frame ladder, 2–4 m of scaffolding, a 3–9 m jib or crane. Use balconies, staircases and upper-floor windows when available.',
    'A 24–35mm lens shows a wide expanse of ground and a steeply falling perspective; a 50–85mm lens from a higher, farther position compresses the character into the background. High-angle close-ups should use 75–85mm to avoid distorting the face.',
    "Treat the floor as the background and design it: wet down the street to catch reflections, clear away cables, light for long shadows. Check that the shadows of the camera and crew don't fall into frame.",
    'Block the actors as a plan seen from above: the distances between them read more clearly than their expressions. Have characters look up when you need to see their eyes, so the overhead light falls into them.',
    'Pair it with the reverse low angle and keep the eyelines matched: the person below looks up and the person above looks down along the same slope.',
    'Above 2 m, use safety lines for the camera and operator and have someone hold the ladder. On a budget: a monopod held high, a small camera on a boom pole, a second-floor balcony, or a small drone flying low at 3–5 m.',
  ],
  pitfalls: [
    "An unintended 5–10° downward tilt because the operator is taller than the actor. It isn't strong enough to read as intent and only makes the character look short and dismissed.",
    'The top of the head and forehead filling the frame, the eye sockets dark from overhead lighting. Have the actor raise their chin or add a low fill to bring back the eyes.',
    'An unprepared set floor: tape marks, power cables and light stands all appear when the camera tilts down.',
    'Assuming a high angle always means weakness. A character calmly looking straight up into the lens can be more frightening than any low angle; test the meaning of the frame against the actual performance in the scene.',
  ],
  specs: [
    { label: 'Camera height', value: '30–50 cm above the eyes (close-ups) to 2–6 m (wide shots)' },
    { label: 'Downward tilt', value: '15–60°; near 90° becomes overhead' },
    { label: 'Lens', value: '24–35mm to take in the ground; 50–85mm to compress the character into the background' },
    { label: 'Equipment', value: 'A-frame ladder, scaffolding, jib, crane, balcony, small drone' },
  ],
  examples: [
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      craft: 'Cinematography: Fritz Arno Wagner',
      scene: 'The opening: the camera looks down on an apartment courtyard where children stand in a circle playing a counting-out game with a rhyme about the murderer.',
      why: 'The children are placed under a gaze they are unaware of. The rest of the film keeps viewing the city from above like a map for a manhunt.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland',
      scene:
        'After the terrible reviews, Susan sits on the floor amid the newspapers, begging to stop singing. Kane stands over her, the camera looks down at her from his side, and his shadow covers her face.',
      why: "Susan's high angle is paired with Kane's low angle in the same scene. The relationship of domination is expressed through the slope of the gaze and a shadow before Kane says a word.",
    },
    {
      film: 'The 400 Blows',
      year: 1959,
      director: 'François Truffaut',
      craft: 'Cinematography: Henri Decaë',
      scene:
        'The gym teacher leads the class on a run through the streets of Paris. The camera, placed on high floors looking down, watches the pupils peel off one by one into side streets until the teacher has only a few kids behind him.',
      why: 'From above, the escape becomes a moving diagram, funny because everyone can see it except the teacher. The high angle here serves comedy and freedom, not weakness.',
    },
    {
      film: 'The Shawshank Redemption',
      year: 1994,
      director: 'Frank Darabont',
      craft: 'Cinematography: Roger Deakins',
      scene: 'Andy emerges from the sewer pipe, stands in the stream in the pouring rain and spreads his arms. The camera rises above, looking down at him as he turns his face to the sky.',
      why: "One of the most famous reversals of the convention: the high angle doesn't crush the character but opens the sky to him. The audience looks from the very place the rain is falling from.",
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Cinematography: Hong Kyung-pyo',
      scene:
        'On a rainy night, the Kim father and his two children leave the Park mansion and run down flight after flight of stairs back to their semi-basement neighborhood. The camera, placed high, watches them descend.',
      why: 'The vertical axis is the theme of the whole film. The high angle shows rainwater and people flowing in the same direction: down, to where their class lives.',
    },
  ],
  history:
    "The earliest high angles came from the terrain: early 20th-century newsreel cameramen set up on balconies and at windows to capture entire processions. For fiction film, the leap came with Intolerance (1916): D. W. Griffith and cinematographer Billy Bitzer built a camera tower with an elevator running on rails to look down on and then descend into the gigantic Babylon set.\n\nIn the 1920s, the view from above became an aesthetic statement. Rodchenko photographed Moscow streets from balconies; Weimar-era German directors such as [[fw-murnau|Murnau]] and Fritz Lang used high angles to turn the city into a diagram, most clearly in M (1931). In 1929, Hollywood built a large camera crane for Pál Fejős's Broadway, and from then on the [[crane-shot]] brought the high angle into the everyday grammar of musicals and epics.\n\n[[alfred-hitchcock|Hitchcock]] was the most calculating user of the high angle in the classical era: he raised the camera at moments when characters fell into crisis, and in Psycho (1960) used it to hide the mother's identity. From the 1990s, surveillance camera imagery tied the high angle to being watched. Lightweight jibs and small drones have made it almost free, and selfies taken with the camera held high show the convention reversing: for social media users, a slight high angle is the one that slims the face and enlarges the eyes.",
  milestones: [
    { year: '1916', text: 'Intolerance uses a camera tower with an elevator to shoot down onto the Babylon set, often considered one of the first large-scale high shots in an American feature.' },
    { year: '1929', text: "Pál Fejős's Broadway is shot with a large custom-built camera crane, opening the era of the mobile high angle on the soundstage." },
    { year: '1931', text: "Fritz Lang's M views the city from above like a map, linking the high angle to pursuit and surveillance." },
    { year: '1941', text: 'Citizen Kane pairs high and low angles in the same scene to map the relationship of domination between Kane and Susan.' },
    { year: '1960', text: "Psycho: Hitchcock places the camera very high at the top of the stairs to hide the mother's face, showing the high angle as a tool for withholding information." },
    { year: '1994', text: 'The Shawshank Redemption uses a high angle for a moment of freedom, becoming a familiar example of reversing the convention.' },
  ],
  artistry:
    'The high angle is easily taught as the formula “looking down means weak,” but its history is richer than that. It is the angle of distance: the distance of the strong from the weak, of fate from people, and also the distance needed to find something funny. Truffaut uses it to laugh with the schoolboys, Lang uses it to turn the city into a trap, Bong Joon-ho uses it to draw class with staircases.\n\nIts weakness is coldness. The higher the camera goes, the more the face is lost, and the harder it is for the audience to stay with the character; a film that overuses high angles will seem condescending toward its own people. That is why directors who use it well usually raise the camera only at a few moments: Hitchcock told Truffaut that he saved high shots for when he needed a really sharp change in image size, so the cut to a close-up right afterward would hit harder. The high angle works best as a beat in a sequence, not a fixed stance.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 2 },
  moods: ['vulnerability', 'isolation', 'objectivity', 'dread'],
  related: [
    { id: 'low-angle', note: 'Its direct opposite; paired in dialogue scenes to make clear who looks down on whom.' },
    { id: 'overhead-shot', note: 'When the tilt reaches 90°, depth and faces disappear and the frame becomes a flat graphic.' },
    { id: 'aerial-shot', note: 'A view from a flying platform at the scale of the landscape; a high angle stays tied to the ground and to human scale.' },
    { id: 'crane-shot', note: 'A crane is the most common way to reach a high angle and to move smoothly from eye level up to a high angle.' },
    { id: 'establishing-shot', note: 'Establishing shots are often filmed from a high angle to lay out the spatial plan.' },
    { id: 'point-of-view', note: 'A high angle is often justified as the point of view of a character standing on a balcony or staircase.' },
  ],
  references: [
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock explains why he placed the camera high in the staircase scenes of Psycho.' },
    { title: "The Five C's of Cinematography", author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'High-angle shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/High-angle_shot' },
  ],
} satisfies Technique;
