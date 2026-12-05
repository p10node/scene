import type { Technique } from '../../../types';

export default {
  id: 'wipe',
  category: 'editing',
  name: 'Wipe',
  nameVi: 'Chuyển cảnh gạt',
  aliases: ['Volet', 'Natural wipe', 'Clock wipe'],
  tagline: 'A boundary line sweeps across the frame, pushing the old scene out and pulling the new one in behind it.',
  definition:
    "A wipe is a transition in which the new image replaces the old one behind a boundary that travels across the frame. The boundary can be a straight line sweeping left to right, top to bottom or diagonally, a clock hand rotating around the center, an expanding circle, or two doors opening and closing. During the transition, each side of the boundary holds its own distinct, sharp image, and the two do not blend.\n\nThis is what separates the wipe from the [[dissolve]], where the two images overlap, and from the [[standard-cut|straight cut]], where the image changes instantly. A wipe does not pretend to be invisible: the audience sees the editor's hand turning the page. That gives it a deliberate, slightly theatrical storytelling flavor, often suggesting “meanwhile, elsewhere.” The [[iris-shot|iris]] can be seen as a circular wipe, while a natural wipe uses a person or object passing close to the lens as the boundary.",
  purpose: [
    'Switching between parallel storylines: the wipe says “meanwhile, elsewhere” clearly without implying a causal link between the two scenes.',
    "Maintaining momentum: a wipe that sweeps in the direction of the action or of a character's movement pushes the story forward like turning the page of a comic book.",
    'Creating a self-aware narrative voice: because it exposes the device, the wipe invites the audience to enjoy the story as a performance, which suits adventure, comedy and films with a storybook quality.',
    "Evoking a period of cinema: the wipe is associated with 1930s Hollywood, Kurosawa's films and Star Wars, so using it names a tradition.",
  ],
  whenToUse: [
    'Moving between parallel lines of action in a multi-strand adventure film.',
    'Films aiming for the style of a classic tale or a comic book, or paying homage to older films.',
    'Transitions in comedy, when the wipe itself contributes to the comic rhythm.',
    'Natural wipe: when you want to hide a cut behind a person or object passing close to the lens.',
    'Avoid it in realist psychological dramas that need invisible editing: the wipe will pull the audience out of the emotion.',
  ],
  howTo: [
    'Decide the wipe direction at the storyboard stage: the direction of the sweep should match the direction of movement on screen; for example, if a character moves to the right, wipe from left to right.',
    'Shoot at least 1–2 extra seconds at the end of the outgoing shot and the start of the incoming one; if you want the wipe to lead the subject, place the subject of the incoming shot on the side the boundary will reveal first.',
    'In the editing software, choose the wipe type (linear, clock, iris, barn door), set the angle and the duration: 12–24 frames for a fast wipe, up to about 36 frames for a slow, classical one.',
    'Adjust the edge softness (feather): a hard edge gives a clear classical feel; a soft edge of a few dozen pixels makes the wipe gentler and closer to a dissolve.',
    'For a natural wipe on set: have an extra or a prop pass very close to the lens, covering the whole frame for at least 2–4 frames; in the edit, cut to the next shot exactly when the frame is fully covered, or use a mask that follows the edge of the object.',
    'Stay consistent: if you use wipes as punctuation, use the same type and the same directional logic throughout the film so it becomes grammar rather than decoration.',
    'Shape the sound to the rhythm of the wipe: cut or use a short crossfade on the audio; a whoosh or an accented musical note can turn the wipe into a rhythmic beat.',
  ],
  pitfalls: [
    'Using many ornate wipes (stars, hearts, spirals) makes the film look like a slideshow; choose one or two types and use them systematically.',
    'A wipe direction that runs against the movement on screen feels like going backward; align the wipe direction with the action.',
    'Placing a wipe between two shots of the same continuous scene: the audience wrongly assumes a change of place or time.',
    'In a natural wipe, the masking object does not fully cover the frame and the cut shows; rehearse so the object passes close to the lens, and use a wide-angle lens so it fills more of the frame.',
  ],
  specs: [
    { label: 'Transition length', value: '12–36 frames (0.5–1.5 seconds at 24 fps)' },
    { label: 'Boundary type', value: 'Straight, diagonal, clock, circular (iris), barn door' },
    { label: 'Edge softness', value: 'Hard edge for a classical style, light feather for a smooth transition' },
    { label: 'Natural wipe', value: 'The masking object covers the full frame for at least 2–4 frames' },
    { label: 'Film era', value: 'Made on the optical printer with a pair of complementary mattes running in sync' },
  ],
  variants: [
    {
      name: 'Straight wipe',
      text: "A horizontal, vertical or diagonal line sweeps across the frame. The most common form, associated with Kurosawa's films and Star Wars.",
    },
    {
      name: 'Clock wipe',
      text: 'The boundary rotates around the center of the frame like a clock hand, directly suggesting the passage of time. It easily becomes a gimmick if overused.',
    },
    {
      name: 'Iris wipe',
      text: 'The new image appears in an expanding circle, or the old image disappears in a closing circle. Close to the iris shot of the silent era.',
    },
    {
      name: 'Barn door',
      text: 'Two edges open outward from the center of the frame or close toward it, like a pair of sliding doors. Often used for openings or act changes.',
    },
    {
      name: 'Natural wipe',
      text: 'No effect is used: a person, a car or a pillar passes close to the lens and covers the frame, and the cut is hidden behind it. Audiences rarely notice.',
    },
  ],
  examples: [
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Editing: Akira Kurosawa',
      scene:
        'Kurosawa uses the wipe as a scene transition throughout the more than three-hour film: a line sweeps across the frame as the story moves from one scene to another, from the farmers going to town to look for samurai to the days of preparation for battle.',
      why: "The quick, decisive wipes keep the momentum of a very long film without resorting to slow dissolves. It became a hallmark of Kurosawa's films and was later borrowed by George Lucas.",
    },
    {
      film: 'The Sting',
      year: 1973,
      director: 'George Roy Hill',
      craft: 'Editing: William Reynolds',
      scene:
        'Set in 1930s Chicago, the film moves between scenes with many slow wipes and irises in the style of films from that very era, between chapters opened by illustrated title cards resembling old magazine covers. The film ends with an iris wipe on the two leads.',
      why: 'The wipes and irises are part of a strategy of period re-creation, along with the muted palette and title cards: the film looks as if it had been made in the 1930s. Not everyone liked it; some critics found these wipes less refined than the classical originals.',
    },
    {
      film: 'Star Wars',
      year: 1977,
      director: 'George Lucas',
      craft: 'Editing: Paul Hirsch, Marcia Lucas, Richard Chew',
      scene:
        'The film moves back and forth between several strands: Luke on Tatooine, Leia and Darth Vader, the Death Star, the Rebels. Many of the transitions between strands are horizontal, diagonal or circular wipes.',
      why: "Lucas is often said to have borrowed the wipe from Kurosawa's films and from serials like Flash Gordon that he watched as a child. The wipes give the film the rhythm of an adventure story told loudly, clearly and with excitement, and they became a signature of the whole Star Wars series.",
    },
    {
      film: 'Star Wars: The Force Awakens',
      year: 2015,
      director: 'J. J. Abrams',
      craft: 'Editing: Maryann Brandon, Mary Jo Markey',
      scene: 'Nearly forty years after the first film, it still uses wipes to move between strands: Rey on the desert planet Jakku, Kylo Ren and the First Order, the Resistance.',
      why: 'Keeping the wipe is a deliberate decision about identity: a single wipe is enough to tell the audience that this is the world of Star Wars, regardless of the straight-cut habits of modern blockbusters.',
    },
  ],
  history:
    'The wipe is a child of the optical lab. Primitive wipes existed in the silent era, but only in the late 1920s and the 1930s, when the optical printer became standard equipment at the studios, did the wipe become a regular option. Technicians used a pair of complementary mattes running in sync: the first gradually masked the old image, the second gradually revealed the new one, and both were printed onto the same strip of film.\n\nThe 1930s were the golden age of the wipe in Hollywood. Musicals, comedies and theatrical serials used wipes of every kind to move between lines of action. By the 1950s, as American films prized the invisibility of [[continuity-editing|continuity editing]], wipes grew sparse and came to be seen as a device of B movies or television.\n\n[[akira-kurosawa|Akira Kurosawa]] kept the wipe alive in art cinema. In many of his films, most notably Seven Samurai (1954), the wipe is his own punctuation: fast, decisive, pushing the story forward. George Lucas, a Kurosawa admirer, brought the wipe back to popular cinema with Star Wars (1977), and it has been firmly tied to that franchise ever since. In the same decade, The Sting (1973) used the wipe as a tool for re-creating the atmosphere of old films.\n\nIn the era of nonlinear editing, every program offers dozens of ready-made wipes, and they flood television, event videos and newscasts. In feature films, the wipe now survives mainly as a stylistic choice of homage, or in its most invisible form: the natural wipe, when a person, a car or a pillar passes the lens to hide the cut.',
  milestones: [
    { year: '1930s', text: 'The optical printer spreads through the studios, and the wipe becomes a familiar transition in musicals, comedies and serials.' },
    { year: '1950s', text: 'Hollywood prizes invisible editing, and wipes grow sparse in mainstream films.' },
    { year: '1954', text: "Kurosawa's Seven Samurai uses the wipe as its scene transition throughout." },
    { year: '1973', text: 'The Sting uses wipes and irises to re-create the atmosphere of 1930s films.' },
    { year: '1977', text: "Star Wars brings the wipe back to popular cinema and makes it the series' signature." },
    { year: '1990s', text: "Nonlinear editing software puts dozens of ready-made wipes in every user's hands." },
  ],
  artistry:
    'The wipe is the transition most honest about its own nature: it does not pretend to be the human eye or a stream of consciousness; it is a page of a book being turned right in front of the audience. That is why it suits films that treat storytelling as an open pleasure. In Kurosawa, the wipe is decisive and directional, adding momentum to the scenes; in Star Wars, it is a call back to the adventure serials of the 1930s.\n\nThe limitation of the wipe lies in that very obviousness. In a realist psychological drama, it breaks immersion; used carelessly in many styles, it evokes presentation software and wedding videos. Clock, star and heart wipes now survive almost only in parody and comedy. The most refined version of the wipe is, paradoxically, the invisible one: the natural wipe, when a passerby blocks the lens and the scene changes to another frame that the audience only has time to feel, not to see.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 2, cost: 1 },
  moods: ['energy', 'nostalgia', 'comedy'],
  related: [
    { id: 'dissolve', note: 'Both are optical transitions, but a dissolve blends the two images while a wipe keeps them separate on either side of a boundary.' },
    { id: 'iris-shot', note: 'The iris is a circular wipe with a center, both a transition and a way of focusing attention on a detail.' },
    { id: 'invisible-cut', note: 'The natural wipe is one way to hide a cut: a person or object passing the lens covers the join.' },
    { id: 'cross-cutting', note: 'Wipes are often used to move back and forth between parallel lines of action.' },
    { id: 'split-screen', note: 'A wipe frozen halfway is a split screen: two images standing side by side on either side of the boundary.' },
    { id: 'standard-cut', note: 'The default alternative to the wipe in modern films: an instant change of image that does not flaunt the device.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Wipe (transition)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Wipe_(transition)' },
  ],
} satisfies Technique;
