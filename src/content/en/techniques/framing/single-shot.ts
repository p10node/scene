import type { Technique } from '../../../types';

export default {
  id: 'single-shot',
  category: 'framing',
  name: 'Single Shot',
  nameVi: 'Cảnh đơn',
  aliases: ['Single', 'Clean single', 'Dirty single', 'One-shot'],
  tagline: 'Only one person in the frame: all the attention, and all the weight of the scene, falls on a single face.',
  definition:
    "A single shot is a frame that takes only one character as its subject, at any shot size from a [[medium-shot]] to a [[close-up]]. In a dialogue scene, the single is the tightest layer of coverage: after the master and the two-shot, each actor is filmed separately so the editor can choose exactly who holds the screen on every line, every blink.\n\nThere are two forms. A clean single is an uncluttered frame with no part of the other actor's body in it. A dirty single lets a patch of shoulder, hair or a blurred hand of the person opposite slip into the edge of the frame, but that patch is much smaller and softer than in an [[over-the-shoulder]] shot. Unlike the [[two-shot]], a single does not show the relationship between two people in the same space; it forces the audience to assemble that relationship from eyelines and cuts.",
  purpose: [
    "Focusing attention: with no one else to look at, the audience can read every small movement on the actor's face, even in silence.",
    'Separating characters: two people at the same table, each in their own clean frame, feel as if they no longer share the same world.',
    "Empowering the editor: singles allow lines to be cut, pacing to be changed, and each actor's best takes to be combined without worrying about matching.",
    "Setting the scene's point of view: the character given more singles, tighter singles, closer to the lens axis, is the one the audience sides with.",
    'Building an emotional ladder: holding the scene in a two-shot or dirty singles and only moving to clean singles when the story reaches its most important point.',
  ],
  whenToUse: [
    'Moments of decision, confession or bad news: when what matters happens inside one person rather than between two.',
    'Dialogue scenes where two characters are emotionally far apart: clean singles for both let the framing speak about the distance.',
    'Use dirty singles when you want to keep the connection, warmth or pressure of the other person while still focusing on one face.',
    'Documentary interviews and monologues: one person, one frame, nothing intruding.',
    "Don't shoot an entire scene in tight singles if the space and the characters' positions haven't been introduced; the audience will lose its bearings.",
  ],
  howTo: [
    'Shoot the master and two-shot first to lock blocking, hand positions and eyelines. Singles come last, once the actors know the rhythm of the scene.',
    'Choose a 50–100mm focal length (Super 35). An 85mm at about 1.5–2 m gives a close-up with little distortion and a soft background; a 35–40mm placed close at 0.8–1 m feels intimate, slightly intrusive.',
    "Place the camera at the actor's eye level and close to the eyeline axis: the other actor stands right beside the matte box so the gaze misses the lens by only a few degrees. The closer the gaze to the axis, the closer the audience feels.",
    'Decide on clean or dirty and keep it consistent for both sides. A dirty single needs the other actor in exactly the right spot, intruding 10–15% of the frame width, completely out of focus.',
    'Match the two opposing singles: same focal length, same distance, same height, symmetrical offset from the axis. Write down the measurements on set.',
    'Leave lead room on the side the character is looking and keep headroom consistent across shot sizes.',
    'The other actor must perform for real off camera, rather than having the actor look at a piece of tape. Low budget, one camera: shoot the side with the harder lighting first, then turn the camera around.',
  ],
  pitfalls: [
    "Two singles that don't match in size and angle: one person large and one small, one looking close to the axis and the other far off, so the dialogue limps as it cuts back and forth.",
    "A halfhearted dirty single: the patch of shoulder comes and goes between takes because the other actor shifts, and the editor can't intercut.",
    'Using tight singles too early in the scene, leaving no tighter size to escalate to at the climax.',
    'Wrong eyelines from crossing the line: both characters look toward the same side of the screen, as if not talking to each other. Check the [[180-degree-rule]] before moving the camera.',
  ],
  specs: [
    { label: 'Lens', value: '50–100mm (Super 35); 85mm is the classic choice for close-ups' },
    { label: 'Camera distance', value: '1–2.5 m depending on focal length and shot size' },
    { label: 'Camera height', value: "The actor's eye level, 5–20 degrees off the eyeline axis" },
    { label: 'Dirty single intrusion', value: 'About 10–15% of the frame width, out of focus' },
    { label: 'Shooting order', value: 'Master, two-shot, OTS, then singles' },
  ],
  variants: [
    {
      name: 'Clean single',
      text: 'An uncluttered frame with just one person. It feels separate, focused, sometimes cold. The easiest to edit, since no detail of the other actor needs to match.',
    },
    {
      name: 'Dirty single',
      text: "A patch of the other person's shoulder, the back of their head or hair, soft at the edge of the frame. It keeps the other person present and adds foreground depth, but demands matched positions from take to take.",
    },
    {
      name: 'Frontal single',
      text: "The camera sits almost directly on the eyeline axis, with the character looking close to or straight into the lens. Ozu and Jonathan Demme used it to put the audience in the listener's place.",
    },
    {
      name: 'Single in a long take',
      text: 'No cutting to anyone else: the camera stays with one person throughout a monologue or song, letting the performance unfold whole in real time.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Cinematography: Rudolph Maté',
      scene: "Joan's trial consists almost entirely of single close-ups: Renée Falconetti's unmade-up face against a white wall, intercut with each of the judges' faces shot from below.",
      why: 'Dreyer never lets Joan and the judges share a frame, so she is utterly alone before them. The film is early proof that a chain of singles can carry an entire work.',
    },
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujiro Ozu',
      craft: 'Cinematography: Yuharu Atsuta',
      scene:
        'In the conversations between the elderly Hirayama couple and their children, each person speaks in a clean single, the camera set low, the characters looking almost straight into the lens.',
      why: "With no one's shoulder intruding into the foreground, each everyday line is set apart like a portrait. The audience sits exactly in the listener's seat.",
    },
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      director: 'Sergio Leone',
      craft: 'Cinematography: Tonino Delli Colli',
      scene:
        'The three-way gunfight in Sad Hill cemetery: after the wide shots, the film cuts in rotation between singles of the three men, tighter each round, from hip level to hands to nothing but eyes.',
      why: "The three men stand in the same circle but never share a frame in the final stretch. Singles that tighten along with Morricone's music stretch a few seconds of real time into minutes of suffocating suspense.",
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Cinematography: Tak Fujimoto',
      scene: 'The meetings between Clarice Starling and Hannibal Lecter through the glass partition: two clean close-up singles, Lecter looking straight into the lens, Clarice looking slightly off.',
      why: 'The audience is scrutinized head-on by Lecter just as Clarice is. The small difference in eyeline between the two singles is enough to say who controls the conversation.',
    },
    {
      film: 'Les Misérables',
      year: 2012,
      director: 'Tom Hooper',
      craft: 'Cinematography: Danny Cohen',
      scene: 'Fantine sings I Dreamed a Dream: a handheld camera holds a single close-up of Anne Hathaway for almost the entire song, with the vocals recorded live on set.',
      why: 'With no cut away and no one else in the frame, the song becomes a confession with no escape. The scene also shows the risk of the sustained single: everything rides on one take.',
    },
  ],
  history:
    "In the early years, films shot entire scenes in one wide frame, as if looking at a stage, and isolating one person from the group was still considered odd. From around 1908 to the mid-1910s, American filmmakers, most notably D. W. Griffith at Biograph, gradually moved the camera closer to the actors and cut in to individuals. By the late 1910s, the continuity editing of [[classical-hollywood|classical Hollywood]] had taken shape: a scene opens on a wide frame and is then broken down into singles.\n\nWith the coming of sound, the studio system standardized the coverage process: master, two-shot, over-the-shoulders, then singles for each star. The close single was also a tool of the star system, in which actors' faces were lit and groomed individually. In 1953, CinemaScope briefly shook that habit: early anamorphic lenses made faces look wide when shot up close, so many directors kept the camera back and arranged several people in the wide frame.\n\nTelevision, with its small screen and rushed schedules, made the close single the default shot size. From the 1980s, popular cinema moved toward what David Bordwell calls intensified continuity: faster cutting, tighter framing, and dialogue scenes relying heavily on singles and over-the-shoulders instead of staging several people within one frame.",
  milestones: [
    { year: 'c. 1908–1915', text: "American films, especially D. W. Griffith's Biograph films, begin cutting from wide frames to individual characters." },
    { year: '1928', text: 'The Passion of Joan of Arc builds almost its entire trial from single close-ups.' },
    { year: '1930s–1940s', text: 'The Hollywood studio system standardizes coverage: master, two-shot, over-the-shoulder, single.' },
    { year: '1953', text: 'CinemaScope debuts; early anamorphic lenses distort faces up close, limiting close singles for a time.' },
    { year: '1950s–1960s', text: 'Television makes the close single the workhorse shot size of series and interviews.' },
    { year: '1991', text: 'The Silence of the Lambs repopularizes the frontal single, with characters looking straight into the lens during dialogue.' },
  ],
  artistry:
    "The single is the smallest unit of storytelling through the face. Béla Balázs regarded the close-up of the face as cinema's own discovery, and films like The Passion of Joan of Arc show that a chain of singles can carry a spiritual weight the stage cannot reach. Choosing clean or dirty is also a decision about meaning: cinematographers often begin a scene with dirty singles while two people are still connected and switch to clean singles right as the relationship breaks.\n\nThe downside is complacency. Shooting singles of everyone and letting the cutting room decide is the safest approach, and also the reason so many dialogue scenes look identical: two heads talking back and forth, the space vanishing. Bordwell has criticized this trend for impoverishing the art of staging. The best users of the single, such as Ozu, Demme and Leone, all treat it as a deliberate choice about where the audience stands, not as whatever is left on the coverage list.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['intimacy', 'isolation', 'vulnerability', 'subjectivity'],
  related: [
    { id: 'two-shot', note: 'The direct opposite: a two-shot shows the relationship in one frame, a single separates each person and lets the cut connect them.' },
    { id: 'over-the-shoulder', note: "The dirty single is a lighter version of the over-the-shoulder: the other person's intrusion is smaller and softer, and the focus remains one person." },
    { id: 'close-up', note: 'The shot size most often paired with the single; single describes the number of people in frame, close-up describes how tight it is.' },
    { id: 'shot-reverse-shot', note: 'Two opposing singles cut back and forth form the basic structure of a dialogue scene.' },
    { id: 'reaction-shot', note: 'Most reaction shots are singles of the person listening or watching.' },
    { id: 'eyeline-match', note: 'Since the two people never share a frame, the eyeline is the only thing connecting two singles.' },
    { id: 'master-shot', note: 'The master introduces the space and blocking before the scene is broken down into singles.' },
  ],
  references: [
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'Patterns for staging dialogue and combining singles, over-the-shoulders and two-shots.' },
    { title: "The Five C's of Cinematography", author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'The Way Hollywood Tells It', author: 'David Bordwell', year: 2006, kind: 'book', note: 'Analysis of intensified continuity and the dominance of the single in contemporary film.' },
    { title: 'Shot (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shot_(filmmaking)' },
  ],
} satisfies Technique;
