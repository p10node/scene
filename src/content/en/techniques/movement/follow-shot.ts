import type { Technique } from '../../../types';

export default {
  id: 'follow-shot',
  category: 'movement',
  name: 'Follow Shot',
  nameVi: 'Cú máy bám theo',
  aliases: ['Following shot', 'Leading shot'],
  tagline: "The camera sticks to the back of the character's neck or backs up ahead of their face at a constant distance: wherever they go, it goes.",
  definition:
    "A follow shot is a camera move that travels with a moving subject, keeping the distance and shot size almost constant so the character stays in a stable position in the frame while the setting slides by. The camera can travel behind, looking over the character's shoulder or at the back of their head; in front and backing up, looking at their face (a leading shot); or alongside them. The vehicle can be a dolly, a Steadicam, a handheld camera, a car or a drone.\n\nThe follow shot is a specific form of the [[tracking-shot]]: tracking covers any camera movement across the ground, while a follow shot is defined by locking onto one subject and letting them lead. Unlike a [[point-of-view]] shot, the audience does not see through the character's eyes but sees the character from very close, like an invisible companion. When the camera is behind, the audience sees what the character is about to face at the same moment they do, but cannot clearly read the reaction on their face.",
  purpose: [
    'Create companionship: the audience walks with the character step by step, sharing their journey and the rhythm of their life.',
    'Sustain mystery and suspense: a camera behind the head reveals the space ahead at the same moment as the character, and no one knows what waits around the corner.',
    'Emphasize determination or pressure: the character pushes forward and the camera clings to them, suggesting someone who is cornered or chasing a goal.',
    'Show the relationship between character and space: walking through corridors, trenches or factories, the audience understands the world surrounding them.',
    'Allow close observation: the style of realist cinema, where the camera follows the character without explaining or intervening.',
  ],
  whenToUse: [
    'A character entering an important space: a ring, a battlefield, a nightclub, a workplace.',
    'Chases or escapes that need to stay close to the character.',
    "Social realist films that want to observe a character's everyday life continuously.",
    'Opening scenes that introduce a character through the way they move through their world.',
    "Avoid keeping the camera behind them too long when the audience needs to read the emotion on the character's face.",
  ],
  howTo: [
    'Choose the position: behind (strong for suspense and companionship), in front and backing up (strong for emotion and determination), alongside (emphasizes the space sliding by).',
    'Choose the vehicle: Steadicam or gimbal for complex paths; dolly on track for precise straight lines; handheld for a realist feel; a car or drone for high speed.',
    "Keep a distance of 1–3 m with a 25–40mm lens. A wide lens close to the character's back makes you feel right behind them; a long lens from far away flattens space and suggests surveillance.",
    "Place the character in a stable position in the frame, usually dead center or on a third, using the head and shoulders as reference; the operator matches their stride to the actor's.",
    'Plan the route and stopping points: the path, doors to be opened, passersby, the places where the character turns or stops so the camera can swing around in front.',
    'For a leading shot, a grip must guide the operator walking backward; rehearse so the actor keeps an even pace and does not crowd the camera.',
    'The budget option: handheld with a wide lens, walking heel first; or sit in a wheelchair or cart pulled ahead of the actor.',
  ],
  pitfalls: [
    "Staying behind the head too long: the audience loses connection with the character's emotions. Intercut moments where the character turns their head or the camera swings around in front.",
    'Erratically fluctuating distance because the operator cannot hold the rhythm; rehearse with the actor and agree on a walking pace.',
    'Purposeless paths: following a character through meaningless spaces only makes the scene longer.',
    'Shake and vertical bounce when running with a Steadicam or gimbal; use an electric cart, a camera car or a drone for high speeds.',
  ],
  specs: [
    { label: 'Distance', value: '1–3 m to the character' },
    { label: 'Lens', value: '25–40mm' },
    { label: 'Equipment', value: 'Steadicam, gimbal, dolly, handheld, car or drone' },
    { label: 'Camera position', value: 'Behind, in front (walking backward) or alongside' },
  ],
  variants: [
    {
      name: 'Following from behind',
      text: 'The camera at the back of the head or over the shoulder, so the audience sees the space ahead at the same moment as the character. The familiar formula of the Dardenne brothers and Gus Van Sant.',
    },
    {
      name: 'Leading shot',
      text: 'The camera walks backward ahead of the character, keeping their face in the frame; strong for emotion and determination, like Dax walking along the trench in Paths of Glory.',
    },
    {
      name: 'Parallel follow',
      text: 'The camera moves alongside, with the setting sliding by like a backdrop; often used for running or walk-and-talk scenes.',
    },
    {
      name: 'Distant follow',
      text: 'The camera follows the character from a great distance with a long lens or a drone, suggesting that someone is watching them.',
    },
  ],
  examples: [
    {
      film: 'Paths of Glory',
      year: 1957,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Georg Krause',
      scene:
        'Colonel Dax walks along the trench before the attack. The camera backs up ahead of him, keeping him in the center of the frame while exhausted soldiers, mud and exploding shells slide past on either side.',
      why: 'The steady backward movement shows Dax as a man who cannot stop, swept into the machinery of war. On both sides of the trench are the faces he is about to send to their deaths.',
    },
    {
      film: 'Rosetta',
      year: 1999,
      director: 'Jean-Pierre Dardenne, Luc Dardenne',
      craft: 'Cinematography: Alain Marcoen',
      scene:
        "The opening: Rosetta, just fired, storms through the factory's corridors and doors and struggles with the foreman. The handheld camera clings to the back of her neck and almost never leaves it.",
      why: "The audience is held close to Rosetta's furious body with no distance from which to judge her. The film won the Palme d'Or at Cannes in 1999 and made the follow-from-behind style the Dardenne brothers' signature.",
    },
    {
      film: 'Elephant',
      year: 2003,
      director: 'Gus Van Sant',
      craft: 'Cinematography: Harris Savides',
      scene: 'A Steadicam follows behind each student through the long corridors of the school on what seems like an ordinary day; their paths intersect and are repeated from different angles.',
      why: 'The long, silent follows create a frightening sense of the everyday before the tragedy. The audience follows the characters without being able to read their thoughts, matching our helplessness before the question of why violence happens.',
    },
    {
      film: 'The Wrestler',
      year: 2008,
      director: 'Darren Aronofsky',
      craft: 'Cinematography: Maryse Alberti',
      scene:
        'Randy “The Ram” walks through the backstage corridor to the ring, and in another scene walks through the back of a supermarket to the deli counter, as the roar of a crowd swells and then dies away just as he steps out to the counter. The camera stays close behind him both times.',
      why: "Shooting the ring and the deli counter the same way lets the audience see both the character's past glory and his present decline. The follow-from-behind approach clearly recalls the Dardenne brothers' style.",
    },
    {
      film: 'Son of Saul',
      year: 2015,
      director: 'László Nemes',
      craft: 'Cinematography: Mátyás Erdély',
      scene:
        'Saul, a prisoner in a Sonderkommando unit at Auschwitz, moves through the changing room, the gas chamber and the crematorium. The camera stays tight on his shoulder and the back of his neck in a narrow, almost square frame, with everything around him out of focus.',
      why: 'By following a man without clearly showing what he sees, the film avoids turning atrocity into spectacle. The audience mostly hears and glimpses, and the horror lies at the edges of the frame.',
    },
  ],
  history:
    'The camera following a moving person appeared as soon as the camera left the fixed tripod. In the silent era cameras were placed on cars, trains or wheeled platforms to follow characters; F. W. Murnau and cinematographer Karl Freund let the camera move freely in The Last Laugh (1924). In classical Hollywood, dollies and track allowed the camera to back up ahead of actors as they walked and talked, which became a standard staging device. [[stanley-kubrick|Kubrick]] used a dolly backing along the trench in Paths of Glory (1957), one of the most famous leading shots.\n\nThe lightweight handheld cameras of the 1960s and the [[cinema-verite]] movement turned the follow shot into a language of observation: operators followed politicians, singers and workers in real life. The Steadicam (1975) brought fluidity to long follow shots, such as Jake LaMotta walking from the dressing room to the ring in Raging Bull (1980) or the Copacabana in Goodfellas (1990).\n\nIn the late 1990s the Dardenne brothers, with Rosetta (1999), defined the handheld follow-from-behind style, almost glued to the character, which then spread through European social realism and American independent film, from Elephant (2003) to The Wrestler (2008). Son of Saul (2015) pushed this principle to the extreme, staying with one person for the entire film. Today gimbals and drones have made the follow shot one of the most common camera moves, from features to vlogs.',
  milestones: [
    { year: '1924', text: 'The Last Laugh frees the camera from the fixed tripod, opening the way to camera moves that follow characters.' },
    { year: '1957', text: 'Paths of Glory uses a dolly backing along a trench, a classic leading shot.' },
    { year: '1960s', text: 'Lightweight handheld cameras and cinéma vérité turn the follow shot into a language of documentary observation.' },
    { year: '1980', text: 'Raging Bull follows LaMotta from the dressing room to the ring with a Steadicam.' },
    { year: '1999', text: "The Dardenne brothers' Rosetta defines the handheld follow-from-behind style." },
    { year: '2015', text: 'Son of Saul stays close to one character for the entire film with a narrow frame and shallow focus.' },
  ],
  artistry:
    'The follow shot raises a subtle ethical question: where does the camera stand in relation to the character? When it walks behind them, it refuses to let the audience read their face, and in doing so refuses to judge; it only shows where this person is headed and how much weight they carry on their shoulders. The Dardenne brothers made that into a method: the camera is a patient companion that neither explains nor pities. Son of Saul uses the same principle to depict Auschwitz without turning it into spectacle.\n\nBut once it became a widespread style, the follow-from-behind shot easily turned into an “art film” formula, a ready-made marker of realism instead of a motivated choice. The leading shot backing up ahead of a character also easily becomes a cliché on television, where characters walk and talk endlessly. The best follow shots always make the relationship clear: who leads, who follows, and how much the audience is allowed to know about the person they are walking with.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['intimacy', 'tension', 'realism', 'subjectivity'],
  related: [
    { id: 'tracking-shot', note: 'The broader concept, any camera movement across the ground; a follow shot is tracking locked onto one subject.' },
    { id: 'steadicam', note: 'The most common vehicle for following through several spaces.' },
    { id: 'handheld', note: 'The handheld follow is the signature of the Dardenne brothers and social realist cinema.' },
    { id: 'point-of-view', note: "POV sees through the character's eyes; a follow shot sees the character from behind or in front." },
    { id: 'over-the-shoulder', note: 'Following from behind often uses an over-the-shoulder frame so the audience sees both the character and where they are looking.' },
    { id: 'long-take', note: 'A follow shot often extends into a long take when the character passes through several spaces.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Tracking shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Tracking_shot' },
  ],
} satisfies Technique;
