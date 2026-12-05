import type { Technique } from '../../../types';

export default {
  id: 'close-up',
  category: 'shot-size',
  name: 'Close-Up',
  nameVi: 'Cận cảnh',
  abbr: 'CU',
  aliases: ['Head shot', 'Gros plan'],
  tagline: 'A face fills the screen: the audience is no longer watching a person in a space, but looking inside them.',
  definition:
    'A close-up frames the face from just below the chin or at the neck up to the top of the head, sometimes trimming a little of the hair. The face takes up nearly the whole frame, and the background is reduced to a patch of color or light. For objects, a close-up is a frame tight enough for something hand-sized, a letter or a gun to fill the screen.\n\nThe close-up is tighter than the [[medium-close-up]], which still includes the shoulders and upper chest, and wider than the [[choker-shot]] or [[extreme-close-up]], which cut into the forehead and chin or keep only a single detail such as the eyes. At this size, space and body all but vanish. What remains are the tiny movements of eyes, lips and facial muscles that in real life we only see when standing right next to someone, at a distance reserved for loved ones or enemies.',
  purpose: [
    'Magnify the inner life: a blink or a trembling corner of the mouth becomes an event, and the audience reads what the character leaves unsaid.',
    'Create empathy: seeing a face at intimate distance pulls the audience toward the character, even when that character is untrustworthy.',
    'Emphasize and direct attention: cutting to a close-up tells the audience that this moment, this person or this object matters most.',
    'Isolate from the world: the background disappears, the character is cut off from the setting and left alone with their emotion.',
    "Hide the space to create unease: when all we see is a face, we don't know what is happening around the character.",
  ],
  whenToUse: [
    "The emotional climax of a scene: a confession, the moment a character grasps the truth, a decision that can't be taken back.",
    'Reaction shots when the reaction matters more than the action, for example a character hearing bad news.',
    'When the audience needs to remember an object or a detail that will come back later.',
    'Low-budget films with thin locations: close-ups hide much of the space and put the weight on the performance.',
    'Avoid it at the very start of a scene before the audience knows where the character is and who they are with; used too early or too often, the close-up loses its weight.',
  ],
  howTo: [
    'Frame from below the chin or at the collar up to the top of the head; if you need it tighter, crop the top of the hair rather than the chin. Keep the eyes around the upper third line.',
    'A 75–100mm lens (Super 35) at 1.5–2.5 m gives flattering facial proportions and a soft background. A 25–35mm lens close to the face, around 40–60 cm, enlarges the nose and widens the background, creating a distorted, intrusive feel.',
    "Put the camera at the actor's eye level. Slightly higher makes the character small and weak; slightly lower makes them dominant and hard to approach.",
    'Keep the eyeline tight to the lens: the actor looks into the eyes of a partner standing right beside the camera. The closer the eyeline to the lens axis, the more direct the close-up.',
    'Light the face with a large soft source (a diffusion frame of 1.2 × 1.2 m or more) 30–45 degrees off axis, and add a catchlight in the eyes. At this size every flaw in lighting and makeup shows.',
    'Work at T2–T2.8, with the focus puller holding focus on the eye nearest the camera. Give the actor marks, because 5–10 cm off is enough to lose focus.',
    'Close-ups are usually shot last in a scene, after the wide and the medium, once the actors are warmed up and the lighting is locked.',
    'On a tight budget: an 85mm f/1.8 stills portrait lens, and a diffusion sheet or white curtain in front of a window as the key light.',
  ],
  pitfalls: [
    'Cutting into the chin instead of the top of the head makes the face look like it is floating. Crop the hair, keep the chin.',
    "Using a close-up for every line: the audience tires and the close-up loses its force. Save it for the scene's most important beats.",
    "A wide-angle lens too close with no intent behind it distorts the actor's face. Pull back and use a longer lens.",
    'Overacting: an expression that reads just right in a wide shot becomes a grimace in a close-up. Ask the actor to bring it down and let the lens do the work.',
    'Losing focus wide open when the actor moves around. Stop down to T2.8–T4 or limit their range of movement.',
  ],
  specs: [
    { label: 'Cut points', value: 'Below the chin or at the neck to the top of the head' },
    { label: 'Lens', value: '75–100mm (Super 35)' },
    { label: 'Distance', value: '1.5–2.5 m' },
    { label: 'Camera height', value: "Actor's eye level" },
    { label: 'Aperture', value: 'T2–T2.8' },
  ],
  variants: [
    {
      name: 'Standard close-up',
      text: 'From the neck or top of the shoulders to the top of the head, with a little room above the hair. The most common size for the key beats of a dialogue scene.',
    },
    {
      name: 'Tight close-up',
      text: 'Crops off the top of the hair, the face filling the frame. Used at the climax. Tighter still, cutting both forehead and chin, is the choker.',
    },
    {
      name: 'Object close-up',
      text: 'A hand-sized object fills the frame: a letter, a key, a gun. When it is cut into a scene to deliver information, it is usually called an insert.',
    },
    {
      name: 'Wide-angle close-up',
      text: 'An 18–35mm lens very close to the face, slightly distorting it while the background stays wide. Used for claustrophobia, intrusion or comedy.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Cinematography: Rudolph Maté',
      scene:
        "Joan is interrogated by her judges throughout the trial. Renée Falconetti's unmade-up, tear-streaked face fills the frame against white walls, intercut with close-ups of the judges' faces.",
      why: "Dreyer tells nearly the entire trial in close-ups and skips over the space of the courtroom. The audience isn't sure who stands where; there are only faces confronting one another, so the interrogation becomes a battle of wills.",
    },
    {
      film: '12 Angry Men',
      year: 1957,
      director: 'Sidney Lumet',
      craft: 'Cinematography: Boris Kaufman',
      scene: "Twelve jurors argue in a sweltering room. As the film goes on, the frame closes in further and further on each man's face.",
      why: 'In his book Making Movies, Lumet describes dividing the film into three parts, gradually moving to longer focal lengths and lowering the camera from above eye level to below it. The room seems to shrink, and the close-ups at the end feel suffocating before the audience can work out why.',
    },
    {
      film: 'Persona',
      year: 1966,
      director: 'Ingmar Bergman',
      craft: 'Cinematography: Sven Nykvist',
      scene: "After the monologue about Elisabet's son, the two women's faces are joined: half of Liv Ullmann's, half of Bibi Andersson's, forming a single face in the frame.",
      why: 'Bergman makes the close-up the primary material of the whole film and here pushes it to its limit: the face no longer belongs to one person. The boundary between the two characters dissolves through the image itself, with no explanation needed.',
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Cinematography: Tak Fujimoto',
      scene: 'Clarice Starling and Hannibal Lecter talk through the glass wall of his cell. Demme cuts back and forth between two close-ups, each character looking almost straight into the lens.',
      why: 'Eyelines tight to the lens axis put the audience exactly where the other person sits, seen through by Lecter just as Clarice is. The frontal close-ups turn the conversation into a psychological duel.',
    },
    {
      film: 'Shoplifters',
      year: 2018,
      director: 'Hirokazu Kore-eda',
      craft: 'Cinematography: Ryūto Kondō',
      scene:
        'After the family falls apart, Nobuyo is questioned by the police. She sits facing the camera in close-up, listens to questions about her relationship with the children, and quietly wipes away tears.',
      why: 'Sakura Ando does little more than listen, but the close-up keeps the audience near her face long enough for everything the film has left unsaid to gather there.',
    },
    {
      film: 'Portrait of a Lady on Fire',
      year: 2019,
      director: 'Céline Sciamma',
      craft: 'Cinematography: Claire Mathon',
      scene:
        "The final scene: Marianne watches Héloïse from across a theater. The camera pushes slowly into a close-up of Héloïse listening to Vivaldi's Summer, her face moving from tears to a smile and back to tears, without a single cut.",
      why: 'The long close-up lets one face retell the entire love story. The audience watches through the eyes of Marianne, who cannot come closer, so the intimate distance of the frame becomes all the more painful.',
    },
  ],
  history:
    "The close-up appeared very early, but at first mostly as a novelty. Edison filmed Fred Ott sneezing at close range in 1894; in Britain, George Albert Smith used a circular mask imitating a magnifying glass in Grandma's Reading Glass (1900) to enlarge individual objects; James Williamson had a man advance on the lens until his mouth swallowed the camera in The Big Swallow (1901). Edwin S. Porter attached to The Great Train Robbery (1903) a close-up of a bandit firing straight at the audience, which could be shown at the beginning or the end of the film.\n\nIn the 1910s, D.W. Griffith is often credited with bringing the close-up into the flow of the narrative as an emotional tool, although he did not invent it. The close-up was gradually built into analytical editing: wide, medium, then close at the most important moment. In 1924 the theorist Béla Balázs wrote about the face on screen as a world only cinema could open up, and four years later Dreyer built almost all of The Passion of Joan of Arc out of faces.\n\n[[classical-hollywood|Classical Hollywood]] turned the close-up into a star asset: dedicated lighting, softening filters for the leading lady. When CinemaScope widescreen arrived in 1953, the very wide frame was initially thought ill-suited to close-ups, but [[sergio-leone|Sergio Leone]] and many other directors exploited that very width. Television, and then phone screens, pulled overall shot sizes ever closer, making the close-up more common today than in any earlier period.",
  milestones: [
    { year: '1894', text: 'Edison films Fred Ott sneezing at close range, one of the earliest surviving close-ups.' },
    { year: '1900', text: "George Albert Smith's Grandma's Reading Glass intercuts close-ups of objects seen through a magnifying-glass mask with a wide scene." },
    { year: '1903', text: 'The Great Train Robbery comes with a close-up of a bandit firing straight at the audience.' },
    { year: '1924', text: "Béla Balázs publishes Der sichtbare Mensch, explaining the close-up as cinema's way of discovering the human face." },
    { year: '1928', text: "Dreyer's The Passion of Joan of Arc tells nearly the entire trial in close-ups." },
    { year: '1957', text: 'Sidney Lumet steadily tightens the shot sizes and lengthens the focal lengths across 12 Angry Men so the room grows more and more oppressive.' },
  ],
  artistry:
    'Many theorists regard the close-up as cinema\'s own discovery. Theater keeps the audience at a fixed distance; film can bring them right up to a face, where even a passing thought becomes visible. Béla Balázs called this the realm of "microphysiognomy" that only the camera could reveal, and films such as The Passion of Joan of Arc and Persona prove that a work can stand largely on faces.\n\nThat power comes with a condition: the close-up is strong because it is rare. Close-up-heavy cutting, common in television and commercial films, flattens emotion into a string of equally large faces with no higher register left. The close-up also demands genuine screen acting: an exaggerated expression turns into a grimace. Those who use it best, from Dreyer and Bergman to Kore-eda and Sciamma, are patient: they hold the close-up long enough for the face to change on its own in front of the lens.',
  ratings: { difficulty: 2, impact: 5, ubiquity: 5, cost: 1 },
  moods: ['intimacy', 'subjectivity', 'vulnerability', 'revelation'],
  related: [
    { id: 'medium-close-up', note: 'One step wider: shoulders and chest remain, and the face stays connected to the setting.' },
    { id: 'choker-shot', note: 'Tighter: cuts into the forehead and chin, keeping only the eyes, nose and mouth.' },
    { id: 'extreme-close-up', note: 'Tightest: a single eye, the lips or a detail of an object.' },
    { id: 'insert-shot', note: 'An object close-up cut into a scene to deliver information is usually called an insert.' },
    { id: 'reaction-shot', note: 'The close-up is the strongest size for a reaction shot.' },
    { id: 'shallow-focus', note: 'A familiar pairing: a wide aperture wipes out the background and keeps only the eyes sharp.' },
    { id: 'kuleshov-effect', note: 'The classic experiment showing that the meaning of a close-up depends on the image cut next to it.' },
  ],
  references: [
    { title: 'Making Movies', author: 'Sidney Lumet', year: 1995, kind: 'book', note: 'Lumet explains how he changed lenses and camera height across 12 Angry Men.' },
    { title: 'Theory of the Film: Character and Growth of a New Art', author: 'Béla Balázs', kind: 'book', note: 'Chapters on the close-up and the human face on screen.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Close-up', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Close-up' },
  ],
} satisfies Technique;
