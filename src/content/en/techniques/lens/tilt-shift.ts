import type { Technique } from '../../../types';

export default {
  id: 'tilt-shift',
  category: 'lens',
  name: 'Tilt-Shift',
  nameVi: 'Ống kính tilt-shift',
  aliases: ['Swing-shift lens', 'Shift & tilt', 'Perspective control lens', 'Miniature faking'],
  tagline: 'Tilting the lens lays the plane of focus diagonally across the frame: a thin sharp band between two blurred zones, and a real city looks like a toy model.',
  definition:
    'Tilt-shift refers to lenses whose optical block can move relative to the sensor in two ways. Tilt angles the plane of focus so it is no longer parallel to the sensor but runs diagonally, following the Scheimpflug principle. Shift slides the lens parallel to the sensor to reframe without tilting the camera up, keeping the vertical lines of architecture from converging.\n\nIn film, tilt is used more often. Tilted one way, the plane of focus lies along a tabletop or a row of people, giving deep focus without stopping down. Tilted the other way, the focus zone shrinks to a narrow band across the frame, with heavy blur above and below. Unlike [[shallow-focus|shallow focus]], the blur here does not follow distance: two objects at the same distance from the camera can be one sharp and one blurred. That illogic creates a dreamlike feeling or makes a real scene look like a model.',
  purpose: [
    'Creating the miniature effect: a narrow band of focus on a wide shot from above mimics the extremely thin focus of close-up photographs of models, making people and cars look like toys.',
    'Externalizing a malfunctioning consciousness: a focus zone that slides and tilts without logic suits characters who are drunk, ill, just waking up or remembering.',
    'Directing the eye more precisely than shallow focus: only one band, one face or one pair of eyes is sharp even though other objects are at the same distance.',
    'Extending the focus zone without stopping down: laying the plane of focus along an object that runs diagonally, useful for products, dinner tables and rows of people.',
    'Keeping architecture upright: shift lets you take in a whole tall building from the ground while its vertical edges stay parallel.',
  ],
  whenToUse: [
    'Establishing shots of cities, stadiums and harbors seen from above, when you want the world to look small, whimsical or as if someone is watching it from on high.',
    'Subjective shots of characters who are drugged, injured or delirious, or scenes of memory and dream.',
    'Product, food and architectural shots that need precise control over the plane of focus and straight lines.',
    'A few accent shots in a film, not the whole film: the eye quickly tires of unnatural blur.',
    'Avoid the miniature effect on tragic scenes unless you intend to create distance: it makes everything look harmless and cute.',
  ],
  howTo: [
    'Choose the tool: stills tilt-shift lenses (17, 24, 45, 90mm), bellows-based swing-shift or shift & tilt systems from cinema rental houses, or Lensbaby-style lenses for a free-form, less precise effect.',
    "For the miniature effect: put the camera up high, angled down 30–45 degrees, at 45–90mm on full frame, and tilt the lens a few degrees against the camera's downward angle until only a horizontal band is in focus.",
    'Place the band of focus where the action is and boost saturation and contrast; shoot time-lapse or speed things up slightly so the movement jerks like wind-up toys.',
    'For subjective shots: open up, unlock the tilt and tilt the lens during the take so the focus zone slides across the face; combine with handheld camera and frame rate changes if appropriate.',
    'To extend the focus zone: tilt the lens toward the plane that needs to be sharp (a tabletop, a row of seats), check the near and far ends with magnification on the monitor, and only then set the aperture.',
    "For shift: level the camera carefully, keep the sensor parallel to the building's facade, then slide the lens up to take in the top instead of tilting the camera.",
    'Focus manually and check on a large monitor: the distance scale on the lens is no longer accurate once tilted, and autofocus systems usually do not work.',
    'On a budget: do it in post with a graduated blur mask at the top and bottom of the frame. This can only fake the miniature effect on wide shots, because the blur is not calculated from real depth.',
  ],
  pitfalls: [
    'A misplaced band of focus: the main action falls in the blur and the audience does not know where to look.',
    'Faking tilt-shift in post on a shot with tall objects near the camera: a lamppost or building ends up blurred at the top and sharp at the base, instantly exposing the effect.',
    'Using the miniature effect with the camera low at eye level: without a downward view, the brain does not read “model,” it just sees a broken image.',
    "Tilting too far causes vignetting and loss of sharpness because you have reached the edge of the lens's image circle.",
    'Following the fad: after the wave of time-lapse videos in the late 2000s, the miniature effect very easily feels dated.',
  ],
  specs: [
    { label: 'Tilt angle', value: 'Usually up to about ±8–10° on stills lenses; more with bellows systems' },
    { label: 'Shift range', value: 'Usually up to about ±11–12 mm on full frame' },
    { label: 'Common focal lengths', value: '24mm for architecture; 45–90mm for the miniature effect and portraits' },
    { label: 'Camera position (miniature)', value: 'High up, angled down 30–45°' },
    { label: 'Focus', value: 'Manual, checked on a magnified monitor' },
  ],
  variants: [
    {
      name: 'Tilt for a narrow band of focus',
      text: 'The lens is tilted against the subject plane so the focus zone shrinks to a thin slice. Used for the miniature effect and subjective shots.',
    },
    {
      name: 'Scheimpflug tilt',
      text: 'The lens is tilted toward the subject plane so the plane of focus coincides with it, giving focus from near to far at a wide aperture. Common in product and landscape work.',
    },
    {
      name: 'Perspective-correcting shift',
      text: 'The lens slides parallel to the sensor to reframe without tilting the camera, keeping vertical lines upright. A legacy of large-format cameras in architectural photography.',
    },
    {
      name: 'Free-focus lens (Lensbaby)',
      text: 'A lens mounted on a flexible joint and bent by hand during the shot. A small point of focus drifts through the frame while the rest blurs and streaks. Cheap, hard to repeat precisely.',
    },
    {
      name: 'Post-production simulation',
      text: 'A graduated blur laid over the top and bottom of an ordinary shot. Convincing enough on wide shots seen from above, weak on shots with many layers of depth.',
    },
  ],
  examples: [
    {
      film: 'The Diving Bell and the Butterfly',
      year: 2007,
      director: 'Julian Schnabel',
      craft: 'Cinematography: Janusz Kamiński',
      scene:
        'At the start of the film, Jean-Dominique Bauby wakes up after his stroke. Through his eyes, the hospital room and the doctors leaning over him flicker in and out, the focus zone sliding back and forth, the edges of the image blurred and warped.',
      why: 'Kamiński used a swing & tilt lens and manipulated it during the take to simulate the vision of a man paralyzed from head to toe who can control only one eye. The audience is locked inside that body with the character.',
    },
    {
      film: 'The Assassination of Jesse James by the Coward Robert Ford',
      year: 2007,
      director: 'Andrew Dominik',
      craft: 'Cinematography: Roger Deakins',
      scene: 'Many transitional shots between sequences, such as rural landscapes and Western wooden houses: only the center of the frame is sharp, while the edges blur, warp and darken.',
      why: 'Deakins used custom-built lenses, later nicknamed “Deakinizers,” and sometimes shift & tilt lenses, to evoke photographs taken with antique cameras. The story of the Jesse James legend thus takes on the look of a faded old photograph.',
    },
    {
      film: 'A Serious Man',
      year: 2009,
      director: 'Joel & Ethan Coen',
      craft: 'Cinematography: Roger Deakins',
      scene: 'Danny steps up to read from the Torah at his bar mitzvah while stoned on marijuana. The synagogue, the scroll and the faces drift in and out of focus.',
      why: "Deakins used a swing & tilt lens for Danny's point of view, but to lose focus rather than hold it: a narrow, skewed plane of focus turns a solemn ritual into a woozy experience, both funny and panicky.",
    },
    {
      film: 'The Social Network',
      year: 2010,
      director: 'David Fincher',
      craft: 'Cinematography: Jeff Cronenweth',
      scene: 'The Henley Royal Regatta: the Winklevoss twins row on the Thames between the grandstands, with only a narrow band of the frame in focus and the water and crowd heavily blurred.',
      why: 'The tilt-shift band of focus, refined shot by shot in post by the effects house a52, turns a prestigious event into an exquisite toy model, just as the twins realize their aristocratic world has lost to a website.',
    },
  ],
  history:
    "The ability to tilt and shift the lens dates back to the bellows large-format cameras of the 19th century. In 1904 the Austrian army officer Theodor Scheimpflug filed a patent describing the geometric rule governing the plane of focus when the lens is tilted, a rule that later took his name. On small cameras, Nikon released the first shift lens in 1962 and Canon a lens that both tilted and shifted in 1973.\n\nClassical cinema made almost no use of these movements: motion picture cameras had no bellows, and the studio system valued evenly sharp images. Tilt-shift really entered film only in the 1990s, when rental houses offered swing-shift and shift & tilt lens systems for 35mm cameras. Commercials and music videos used them first, then cinematographers such as Janusz Kamiński and [[roger-deakins|Roger Deakins]] brought them into feature films for subjective shots.\n\nThe miniature effect took a different path. In the mid-2000s, photographer Olivo Barbieri's series of city images shot from helicopters caught the attention of image-makers, followed by a wave of tilt-shift time-lapse videos that spread online in the late 2000s. In 2010, The Social Network brought the effect into an Oscar-contending film. Soon afterward, “tilt-shift” filters appeared in phone apps, and the effect was quickly seen as a dated fad, surviving only in subjective shots.",
  milestones: [
    { year: '1904', text: 'Theodor Scheimpflug files a patent on the geometric relationship between the lens plane, the film plane and the plane of focus.' },
    { year: '1962', text: 'Nikon introduces the PC-Nikkor 35mm, the first shift lens for 35mm cameras.' },
    { year: '1973', text: 'Canon releases the TS 35mm, the first lens for 35mm cameras combining both tilt and shift.' },
    { year: '1990s', text: 'Swing-shift and shift & tilt lens systems for motion picture cameras appear and are widely used in commercials and music videos.' },
    { year: '2007', text: 'The Diving Bell and the Butterfly uses a swing & tilt lens for an entire subjective point-of-view sequence.' },
    { year: '2010', text: 'The Social Network brings the miniature effect into a Hollywood feature with the Henley regatta sequence.' },
  ],
  artistry:
    "Tilt-shift is interesting because it separates two things the eye treats as one: distance and sharpness. In subjective shots, that separation comes very close to the real experience of a tired mind or a sick eye, where attention does not spread evenly but falls in patches. Kamiński's use of it in The Diving Bell and the Butterfly is highly regarded because the effect does not decorate the story; it is the story: the film is about a man who has nothing left but his gaze.\n\nThe miniature effect cuts both ways. It has an instant charm and a worthwhile implication: the human world, seen from far enough away, is only a game. Fincher exploits exactly that implication in the regatta scene. But the effect also drains the weight from everything it touches, and because it is so recognizable, it is tied tightly to a particular moment. The general lesson of attention-grabbing techniques applies here: use it once, in the right place, for a reason the audience can feel even if they cannot name it.",
  ratings: { difficulty: 4, impact: 3, ubiquity: 1, cost: 3 },
  moods: ['dreamlike', 'subjectivity', 'unease', 'nostalgia', 'comedy'],
  related: [
    { id: 'shallow-focus', note: 'Both create large areas of blur, but shallow focus blurs by distance, while tilt blurs along a tilted plane.' },
    { id: 'deep-focus', note: 'Scheimpflug tilt is another way to get focus from near to far without stopping down.' },
    { id: 'time-lapse', note: "The miniature effect's familiar companion: fast, jerky movement makes people and cars look like toys." },
    { id: 'high-angle', note: 'The miniature effect needs a view from above to be convincing.' },
    { id: 'point-of-view', note: 'Tilt manipulated during the take is often used for the subjective point of view of a character who is not lucid.' },
    { id: 'soft-focus', note: 'Both soften the image but in different ways: soft focus covers the whole frame evenly, tilt-shift is selective.' },
    { id: 'establishing-shot', note: 'City establishing shots are where the miniature effect appears most often.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: "The Filmmaker's Eye: The Language of the Lens", author: 'Gustavo Mercado', year: 2019, kind: 'book' },
    { title: 'Tilt–shift photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Tilt%E2%80%93shift_photography' },
    { title: 'Scheimpflug principle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Scheimpflug_principle' },
    { title: 'Miniature faking', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Miniature_faking' },
  ],
} satisfies Technique;
