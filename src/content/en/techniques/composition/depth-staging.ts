import type { Technique } from '../../../types';

export default {
  id: 'depth-staging',
  category: 'composition',
  name: 'Depth Staging',
  nameVi: 'Dàn cảnh chiều sâu',
  aliases: ['Staging in depth', 'Deep staging'],
  tagline: 'The action is layered from right up against the lens to the far end of the room, and every layer tells part of the story.',
  definition:
    'Depth staging is the arrangement of actors, objects and action along the depth axis of the frame, from a foreground right up against the lens through the middle ground to a distant background. Instead of lining people up horizontally in front of the camera, the director places them at different distances and has them enter and exit along the depth, so that what happens at the back interacts with what happens at the front. The audience can follow two or three layers of events within a single shot.\n\nDepth staging is often confused with [[deep-focus]], but they are two different things: deep focus is a lens technique that keeps every layer sharp, while depth staging is a staging decision. You can stage in depth with [[shallow-focus|shallow depth of field]] and rack focus between the layers. Its opposite is [[planimetric-composition|planimetric composition]], where everything is arranged parallel to the background plane.',
  purpose: [
    'Tell several threads in one frame: one person talks in the foreground while another listens or does something else in the background, and the relationship between them emerges without a cut.',
    'Build power relationships through scale: the person in the foreground looms large and dominant; the person in the background is small, overshadowed or abandoned.',
    'Give the audience the power to choose: with no cut dictating where to look, viewers scan the frame themselves, something André Bazin championed.',
    'Create tension: something is happening in the background that the character in the foreground does not know about, and the audience holds its breath waiting for the two layers to collide.',
    "Create a real space: a room with walls, doors and passageways, so the film's world becomes believable and has weight.",
  ],
  whenToUse: [
    'Multi-character scenes where the spatial relationship between people is the content itself: families, meetings, parties.',
    'When one character is shut out while others decide their fate in the foreground.',
    'Suspense scenes: danger approaches from behind, and the audience sees it before the character does.',
    'Long takes that need internal rhythm: actors moving between layers replace the cut.',
    'Less suitable when the location is cramped and lacks depth, or when the scene needs every bit of attention on a single face.',
  ],
  howTo: [
    'Choose a location with real depth: corridors, connecting rooms, windows looking outside. Open the doors between rooms to add layers.',
    'Layer the blocking: decide who is in the foreground (1–2 m from camera), who is in the middle ground (3–5 m), who is in the background (6 m and beyond), and who moves between layers and when.',
    'Choose the lens: 18–32mm (Super 35) stretches the distance between layers, making the foreground big and the background far; a telephoto compresses the layers close together.',
    'Decide the focus strategy: stop down to T5.6–T11 and add light to hold several layers sharp; or open up and plan focus pulls between layers; or use a split diopter for two layers far apart.',
    "Guide the audience's eye with light, movement and sound: the important layer gets more light, more movement or the voice, even if it is not closest to camera.",
    'Keep layers from blocking each other: offset the actors horizontally so that from the lens every face has its own space.',
    'On a low budget: a small sensor or high ISO helps you stop down deep without much lighting; practical lights in the room create a background with depth.',
  ],
  pitfalls: [
    'A background layer too dark or too soft means no one notices the action at the back, and the depth becomes mere decoration.',
    'Too much action at once, so the audience does not know where to look. Always define one dominant layer at any given moment.',
    'Actors blocking each other as they move between layers. Rehearse the blocking with the camera in its real position.',
    'Using a wide lens close to the face of someone in the foreground, distorting their features unintentionally.',
  ],
  specs: [
    { label: 'Lens', value: '18–32mm (Super 35) to stretch the layers' },
    { label: 'Aperture', value: 'T5.6–T11 if every layer should be sharp' },
    { label: 'Layers of action', value: '2–3 layers: foreground, middle ground, background' },
    { label: 'Support gear', value: 'Split diopter, follow focus, enough light for a stopped-down aperture' },
  ],
  variants: [
    {
      name: 'Large foreground, action in the background',
      text: 'A face or large object right up against the lens, with the main event playing out small at the back. The Citizen Kane model.',
    },
    {
      name: 'Movement along the depth axis',
      text: 'A character walks from the background to the foreground or the reverse, changing shot size within the shot without a cut.',
    },
    {
      name: 'Depth through doorways',
      text: 'The layers are separated by door frames, windows and partitions; each room is one layer of the story.',
    },
    {
      name: 'Depth with shallow focus',
      text: 'Many layers but only one in focus at a time, with focus pulls to guide attention; common in contemporary films shot on large sensors.',
    },
  ],
  examples: [
    {
      film: 'The Rules of the Game',
      year: 1939,
      director: 'Jean Renoir',
      craft: 'Cinematography: Jean Bachelet',
      scene:
        'The gala evening at the La Colinière château: while the host and guests watch the performances in the main room, chases, flirtations and jealousies unfold simultaneously in the rooms behind and in the corridors, glimpsed through open doorways.',
      why: 'Renoir lets many classes and many stories coexist in one frame, favoring no one. Depth turns the entire château into a miniature society in chaos that nobody is willing to see.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland',
      scene:
        "In the boarding house, Kane's mother signs the papers handing her son over to the banker Thatcher in the foreground, the father protests feebly in the middle ground, and young Charles plays carefree in the snow outside the window in the background.",
      why: "The child's fate is decided in the same frame as the child, without his knowing. The three spatial layers are three positions: the one who decides, the one who is powerless, the one whose fate is sealed.",
    },
    {
      film: 'The Best Years of Our Lives',
      year: 1946,
      director: 'William Wyler',
      craft: 'Cinematography: Gregg Toland',
      scene:
        "In a bar, Homer and his uncle play the piano in the foreground while Al watches, and far in the background, in a phone booth, Fred makes the call ending his relationship with Peggy, Al's daughter.",
      why: 'André Bazin analyzed this scene as an example of the power of depth: the audience, like Al, is caught between the cheerful performance in front and the quiet tragedy behind, and has to choose where to look.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Cinematography: Alfonso Cuarón',
      scene:
        'Cleo and the elderly lady of the house go shopping for a crib in a furniture store. Through the large plate-glass windows in the background, the 1971 Corpus Christi crackdown on students erupts in the street, then spills into the store itself.',
      why: "Political history and Cleo's private life sit on two layers of the same frame until the layer at the back invades the one in front. Depth turns a major historical event into something that crashes down on an ordinary person.",
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Cinematography: Hong Kyung-pyo',
      scene:
        'The Kim father and his two children huddle under the long, low coffee table in the living room while the Park couple lie on the sofa right beside them, chatting without the slightest idea.',
      why: 'The two families occupy two levels of the same space, a few meters apart yet worlds away. Bong uses low and high, near and far, to talk about class without a single line of dialogue about it.',
    },
  ],
  history:
    "Depth staging has been there since the very first films: the train in the Lumière brothers' film (shot in 1895, first shown publicly in early 1896) runs diagonally from the far end of the platform right up to the lens. According to David Bordwell's research, many European directors of the 1910s, such as Louis Feuillade in France and Yevgeni Bauer in Russia, developed highly sophisticated multi-layered staging in long takes, before American-style analytical cutting took over.\n\nIn the 1930s, French [[poetic-realism|poetic realism]], and Jean Renoir in particular, brought depth back, with shots revealing connecting rooms and crowds moving across multiple layers. In 1941, Orson Welles and [[gregg-toland|Gregg Toland]] combined depth staging with deep focus in Citizen Kane, thanks to faster negative stock, coated lenses and powerful lights. André Bazin saw this as a step toward realism: the audience was free to choose where to look instead of being directed by the cut.\n\nWidescreen in the 1950s pulled staging into the horizontal, because early anamorphic lenses struggled to hold deep focus. From the 1970s, telephoto and zoom lenses compressed space, and then the fast cutting Bordwell calls “intensified continuity” led to dialogue scenes being told in separate close-ups. Depth staging lives on among directors who put their faith in the long take and in staging, such as Hou Hsiao-hsien, Alfonso Cuarón and [[bong-joon-ho|Bong Joon-ho]].",
  milestones: [
    { year: '1896', text: "The Lumière brothers' train film (shot in 1895) is first shown to the public: the train rushes from the back of the frame right up to the lens, revealing the power of the depth axis." },
    { year: '1910s', text: 'Feuillade, Bauer and many other European directors develop multi-layered staging in long takes.' },
    { year: '1939', text: 'The Rules of the Game stages parallel stories through the connecting rooms of a château.' },
    { year: '1941', text: 'Citizen Kane combines depth staging with deep focus, setting a benchmark cited ever since.' },
    { year: '1953', text: 'CinemaScope arrives; early anamorphic lenses push staging into the horizontal.' },
    { year: '2018', text: 'Roma uses spatial layers to put political upheaval and private life in the same frame.' },
  ],
  artistry:
    "Depth staging is a true test of a director's skill: without cutting, every relationship between characters must be expressed through position, distance and movement. Bazin praised it as an ethic of cinema, because it respects the unity of space and lets the audience read the meaning for themselves. Bordwell sees it as a craft in decline: many contemporary films tell dialogue scenes through strings of separate close-ups, losing the ability to speak through composition that directors of the 1910s and 1940s once had.\n\nIts limit is how demanding it is: a location with depth, enough light for a stopped-down aperture, actors and crew who rehearse thoroughly, and an audience willing to concentrate. Depth staging turns into showing off when the layers exist only to flaunt the frame without any dramatic relationship, or when the giant foreground becomes a repeated signature. At its peak, as with Renoir or Bong Joon-ho, depth is not an effect but a way of seeing: the world always has many things happening at once, and each person's place in it is already a story.",
  ratings: { difficulty: 4, impact: 3, ubiquity: 3, cost: 3 },
  moods: ['tension', 'realism', 'objectivity', 'power', 'isolation'],
  related: [
    { id: 'deep-focus', note: 'A lens technique that keeps every layer sharp; often paired with depth staging but not synonymous with it.' },
    { id: 'shallow-focus', note: 'You can still stage in multiple layers with shallow focus, with only one layer sharp at a time.' },
    { id: 'rack-focus', note: 'The way to shift attention between layers when deep focus is not possible.' },
    { id: 'split-diopter', note: 'Holds two widely separated layers in focus when the aperture is not enough.' },
    { id: 'planimetric-composition', note: 'The opposite: everything arranged parallel to the background plane, with depth flattened out.' },
    { id: 'long-take', note: 'A long take needs depth staging to replace the cut with movement between layers.' },
    { id: 'frame-within-frame', note: 'Door frames and windows divide the spatial layers into sub-frames.' },
  ],
  references: [
    { title: 'On the History of Film Style', author: 'David Bordwell', year: 1997, kind: 'book' },
    {
      title: 'Figures Traced in Light: On Cinematic Staging',
      author: 'David Bordwell',
      year: 2005,
      kind: 'book',
      note: 'Analyzes the staging of Feuillade, Mizoguchi, Angelopoulos and Hou Hsiao-hsien.',
    },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'The essay “The Evolution of the Language of Cinema” discusses depth and deep focus.' },
    { title: 'Deep focus', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Deep_focus' },
  ],
} satisfies Technique;
