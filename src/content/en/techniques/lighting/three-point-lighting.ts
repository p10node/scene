import type { Technique } from '../../../types';

export default {
  id: 'three-point-lighting',
  category: 'lighting',
  name: 'Three-Point Lighting',
  nameVi: 'Ánh sáng ba điểm',
  aliases: ['Three-point lighting', 'Key, fill, back'],
  tagline: 'One main light sculpts the face, a second softens the shadows, and a third from behind separates the subject from the background.',
  definition:
    'Three-point lighting is the foundational lighting setup built from three sources. The key light sits 30–45° off the camera axis and above eye level; it sets the direction of the light and the shape of the shadows. The fill light goes on the opposite side, weaker and softer, lifting the shadows so detail shows through. The backlight sits behind the subject and rims the hair and shoulders to separate them from the background. In frame, the face has clear modeling, one side brighter than the other, a catchlight in the eyes, and the person stands out from the backdrop.\n\nIt is a grammar, not a fixed look. The key-to-fill ratio sets the mood: a low ratio gives you [[high-key-lighting]], a high ratio pushes toward [[low-key-lighting]]. Named portrait styles such as [[rembrandt-lighting]] or [[butterfly-lighting]] are really just specific key positions within the same setup.',
  purpose: [
    'Three-dimensional modeling: the screen is flat, and only the difference in brightness between the two sides of the face gives the viewer a sense of depth in the cheekbones, the bridge of the nose and the jawline.',
    'Full control: three separate sources let you adjust each element (direction, contrast, separation) without disturbing the others.',
    'Putting the face at the center: catchlights in the eyes, detail in the skin and separation from the background draw the audience naturally to the character.',
    'Continuity across shots: a standard setup is easy to note down and rebuild for reverse angles, pickups or a shoot on another day.',
  ],
  whenToUse: [
    'Interviews, documentaries with people speaking to camera, corporate video: you need a face that is clear, pleasant and consistent.',
    'Character close-ups on a soundstage or in interiors with no reliable natural light source.',
    "A starting point when you don't know where to begin: build all three lights, then cut, move or switch off each one according to your intent.",
    'Films recreating the classic studio aesthetic, commercials, product shots or star portraits.',
    'Avoid applying it mechanically in realist films: three lights with no plausible source in the scene make every frame look like a TV studio.',
  ],
  howTo: [
    'Identify the main light source in the story (a window, a ceiling fixture, a desk lamp) and place the key in that direction. With no specific source, put the key 30–45° off the camera axis and 30–45° above eye level.',
    'Choose the quality of the key: a bare 650 W–1 kW Fresnel for hard, classic shadows, or a 300–600 W LED through a softbox or a 4×4 ft or 6×6 ft frame of diffusion for soft, modern shadows.',
    'Place the key on the far side of the face (the short side, turned away from camera) for strong modeling and a slimmer look; place it on the side nearer camera (the broad side) when you want flatter, more open light.',
    'Add fill on the opposite side, close to the camera axis and lower than the key. Use a reflector, white bead board, or a soft light bounced off a wall. Measure with an incident meter: 2:1 (1 stop difference) for bright scenes, 4:1 (2 stops) for drama, 8:1 (3 stops) or more for dark films.',
    "Place the backlight behind the subject, opposite the camera, angled down at about 45°. Set it equal to the key for light hair and 0.5–1 stop hotter for dark hair. Close the barn doors and set a flag so it doesn't flare into the lens.",
    'Add a background light if you need more separation: a slash or gradient behind the character, usually 1–2 stops darker than the face.',
    'Check on the monitor with false color or a waveform: fair skin sits around 60–70 IRE on the key side. Watch the catchlights, the nose shadow and any boom shadows.',
    "On a low budget: a window as key, a white bead board or reflector as fill, a small LED or desk lamp behind as backlight. Three points don't have to mean three lamps.",
  ],
  pitfalls: [
    'Fill that is too strong erases every shadow, and the face goes flat like an ID photo. Lower the fill or pull it back until one side of the face is clearly darker.',
    "Overlapping nose shadows because the fill is as hard as the key. The fill must be softer than the key, or bounced, so it doesn't cast a second shadow.",
    'An unmotivated, harsh backlight makes the scene look like a TV show. Bring the level down or find a plausible source for it in the location.',
    'Changing the key-to-fill ratio between angles within the same scene breaks continuity. Note the positions and readings for every setup.',
    'Treating the setup as the final recipe: building three lights and stopping there. Ask which lights you actually need and what the story wants the light to say.',
  ],
  specs: [
    { label: 'Key light', value: '30–45° off the camera axis, 30–45° above eye level' },
    { label: 'Fill light', value: 'Opposite the key, near the camera axis, softer and weaker' },
    { label: 'Backlight', value: 'Behind the subject, angled down about 45°, equal to the key up to +1 stop' },
    { label: 'Key-to-fill ratio', value: '2:1 bright, 4:1 dramatic, 8:1 or more for dark films' },
    { label: 'Minimum kit', value: '1 soft light, 1 reflector, 1 small light behind the subject' },
  ],
  variants: [
    {
      name: 'Short lighting',
      text: 'The key lights the side of the face turned away from camera, leaving the near side in shadow. The face looks slimmer and more angular; common in drama.',
    },
    {
      name: 'Broad lighting',
      text: 'The key lights the side of the face turned toward camera. The lit area is large, so the face looks fuller and more open, suited to comedy and television.',
    },
    {
      name: 'Two-point lighting',
      text: 'Drop the fill and keep only key and backlight, or drop the backlight when the background already separates well. Higher contrast, closer to real light.',
    },
    {
      name: 'Four-point lighting',
      text: 'Adds a background light on the backdrop or the set behind to create depth, common in interviews and TV studios.',
    },
  ],
  examples: [
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Cinematography: Arthur Edeson',
      scene: 'The close-ups of Ilsa and Rick in the café: their faces are modeled with key and fill, catchlights in the eyes, a bright rim on the hair separating them from the dark room.',
      why: 'Three-point lighting in its finished studio-system form: the light serves the star first, regardless of where the real sources in the café would be.',
    },
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks',
      scene: "Lisa's first appearance, leaning down to kiss Jeff as he dozes in his wheelchair. Grace Kelly's face emerges soft and evenly lit, standing out from a room sinking into evening shadow.",
      why: 'Classic studio light used as an introduction: the audience looks at Lisa with infatuation before knowing who she is.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Gordon Willis',
      scene: "Don Vito receives visitors in his study on his daughter's wedding day. The light falls from above with almost no fill, and his eye sockets sink into darkness.",
      why: 'A famous counterexample: [[gordon-willis|Gordon Willis]] dropped the textbook fill and backlight, letting darkness become the meaning of the character instead of something to erase.',
    },
    {
      film: 'The Artist',
      year: 2011,
      director: 'Michel Hazanavicius',
      craft: 'Cinematography: Guillaume Schiffman',
      scene:
        'A black-and-white silent film about Hollywood in the late 1920s. Close-ups of George Valentin and Peppy Miller are lit with a hard key, moderate fill and a distinct backlight on the hair.',
      why: 'A French film deliberately recreating the grammar of classic studio lighting: the three-point setup itself is what stamps the images with their era.',
    },
  ],
  history:
    "The idea of lighting a face with a main source, a fill source and a rim source predates cinema, in 19th-century portrait photography and theater. Early film was shot in sunlight or in glass-roofed studios, with diffuse, flat light. During the 1910s, cinematographers began using directional arc lights and shooting into the sun with reflectors, laying the groundwork for each component of the setup.\n\nAround 1927–1928, two technical changes completed it: panchromatic stock, sensitive across the full spectrum, replaced orthochromatic film, and synchronized sound forced the studios to switch from noisy arc lamps to incandescent tungsten lights. According to Barry Salt's research, by the early 1930s the [[classical-hollywood|classical Hollywood]] studios had standardized key, fill and backlight into a stage procedure, with specific lighting ratios for each genre.\n\nFrom the 1950s, television adopted the setup for news, interviews and series, making it the public's most familiar way of seeing a face. At the same time, the generation of cinematographers of the 1960s and 1970s began to break it: bounced light, real sources within the scene, and people like Gordon Willis dropping the fill entirely. Today the setup is still the first lesson of the craft, but it is usually built with large soft sources and serves only as a starting point.",
  milestones: [
    { year: '1910s', text: 'Directional arc lights and shooting into the sun with reflectors appear, forming the individual components of the setup.' },
    { year: '1927–1928', text: 'Panchromatic stock and incandescent tungsten lights spread with the talkies, and the studios standardize stage lighting.' },
    { year: '1930s', text: 'Key, fill and backlight become standard practice in classical Hollywood, especially for star close-ups.' },
    { year: '1949', text: 'John Alton publishes Painting with Light, setting out the role of each light in detail.' },
    { year: '1950s', text: 'Television brings three-point lighting into news, interviews and series.' },
    { year: '1972', text: 'The Godfather drops the textbook fill and backlight, opening the way for dark, motivated lighting.' },
  ],
  artistry:
    "Three-point lighting is a grammar more than a style. Its value lies in splitting light into distinct functions: direction, contrast, separation. Once you understand it, you can drop, move or reverse each component deliberately. Almost every named lighting style, from Rembrandt to silhouette, is a variation on this setup.\n\nIts weakness is safety. Used by the book, it makes every face equally pretty and every room lit like a soundstage, with no real source to explain it. Cinematographers from the 1970s on, such as Gordon Willis or [[nestor-almendros|Néstor Almendros]], are remembered partly because they rejected it. It works best when the audience doesn't notice three lights at all, only a living face in a space with its own lighting logic.",
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 2 },
  moods: ['elegance', 'objectivity', 'calm'],
  related: [
    { id: 'backlight', note: 'The third light in the setup, responsible for separating the subject from the background.' },
    { id: 'high-key-lighting', note: 'Three-point lighting with a low key-to-fill ratio and a bright background.' },
    { id: 'low-key-lighting', note: 'The same three sources, but with very weak or no fill and a high contrast ratio.' },
    { id: 'rembrandt-lighting', note: 'A specific key position within the setup: 45° off, high, leaving a triangle of light on the shadowed cheek.' },
    { id: 'butterfly-lighting', note: 'Key placed high directly in front of the face, fill from below, creating a small shadow under the nose.' },
    { id: 'motivated-lighting', note: 'The modern approach: still uses the key, fill and back functions but ties them to real sources in the scene.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'History of studio lighting technique and the standardization of key, fill and back.' },
    { title: 'Three-point lighting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Three-point_lighting' },
  ],
} satisfies Technique;
