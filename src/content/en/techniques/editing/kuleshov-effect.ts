import type { Technique } from '../../../types';

export default {
  id: 'kuleshov-effect',
  category: 'editing',
  name: 'Kuleshov Effect',
  nameVi: 'Hiệu ứng Kuleshov',
  aliases: ['Kuleshov experiment'],
  tagline: 'The same blank face reads as hunger next to a bowl of soup and as grief next to a coffin: the meaning lives in the cut, not in the actor.',
  definition:
    'The Kuleshov effect is the phenomenon whereby audiences attribute emotion and meaning to a shot based on the shots placed beside it. The original experiment is usually described as follows: an expressionless close-up of the actor Ivan Mozzhukhin was cut in turn with a bowl of soup, a little girl lying in a coffin, and a woman reclining on a divan. Audiences praised the subtle performance: he was hungry, he was grieving, he was filled with desire, even though the face was identical all three times. Later accounts do not fully agree on the details.\n\nThis is not a shot or a type of transition but the principle behind every cut: two images placed side by side produce a third idea. It is the foundation of the [[eyeline-match|eyeline match]] and the [[reaction-shot|reaction shot]], and it is the reason an editor can completely change the meaning of a performance simply by changing the shot placed before or after it.',
  purpose: [
    'Creating performance through editing: a neutral face in the right place gets filled in with emotion by the audience, often more powerfully than an overt expression.',
    'Guiding inference: instead of saying what a character thinks, the film shows what they look at and lets the viewer draw the conclusion.',
    "Changing a scene's meaning in the edit: the same footage can become comic, suspicious or moving depending on the shot placed beside it.",
    "Building empathy: the audience projects its own feelings onto the character's face and so becomes more attached to them.",
    'Planting doubt and suspense: an ordinary glance placed next to a suspicious detail instantly becomes an ominous sign.',
  ],
  whenToUse: [
    'Scenes in which a character discovers, observes or reacts, when you want the audience to read the emotion themselves rather than have the actor overplay it.',
    'Scenes that keep a character enigmatic: a closed face, with meaning coming from what they look at and what happens around them.',
    'In the edit, when a performance is too obvious or not quite right: try replacing the reaction shot with a more neutral moment and let the context do the work.',
    'Documentary and reportage, with the awareness that the same principle can distort the meaning of the people being filmed.',
    'Do not rely on it entirely when the scene demands a complex emotional shift right on the face: the effect can only suggest fairly simple emotions.',
  ],
  howTo: [
    'When shooting, ask the actor for neutral, relaxed reaction footage, looking in the direction of the person or object they will “see,” holding 5–10 seconds without a clear expression. This is the most flexible material for the cutting room.',
    'Match the direction and height of the eyeline with the object shot: if the object is low and to the left, the actor looks low and to the left, so the audience links the two shots as a relationship of looking and being looked at.',
    'Use a close-up or medium close-up for the face, on a lens of roughly 50–85mm, so the audience can read the eyes without seeing an overly specific expression.',
    "In the edit, arrange the shots in the order of look, see, react: face, object, then back to the face. The object in the middle determines the meaning of the face's second appearance.",
    'Try multiple versions: the same face with different objects, or the same object with different reaction takes. Show it to people who have not seen the scene to check what they read into it.',
    'Use sound and music as a third shot: the same pair of images with different music will produce different emotions.',
  ],
  pitfalls: [
    'An actor whose expression is too explicit and contradicts the context: the effect is strongest when the expression is just ambiguous enough for the audience to fill in.',
    'Mismatched eyelines: the eyes look right while the object appears on the left, and the audience cannot link the two shots into a relationship.',
    'Absolute faith in the effect: modern experiments show it is real but weaker than the legend. Do not expect the cutting room to rescue a completely failed performance.',
    "Abuse in documentary: placing a person's reaction next to an event they never saw manipulates both the audience and the subject.",
  ],
  specs: [
    { label: 'Structure', value: 'Face, object, face (look, see, react)' },
    { label: 'Shot size for the face', value: 'Close-up or medium close-up, lens of roughly 50–85mm' },
    { label: 'Expression', value: 'Neutral, relaxed, eyeline matched to the object' },
    { label: 'Reaction shot length', value: 'Usually 2–5 seconds, long enough for the audience to read into it' },
  ],
  variants: [
    {
      name: 'Emotional effect',
      text: 'The classic form: a neutral face takes on emotion from the object placed beside it, such as hunger, sorrow or desire.',
    },
    {
      name: 'Creative geography',
      text: "Another experiment from Kuleshov's workshop: joining shots filmed in distant locations so the audience believes they belong to a single continuous space. This underlies the construction of space through editing in modern film.",
    },
    {
      name: 'Sound effect',
      text: 'Replacing the object shot with music or sound: the same image with different music leads the audience to read different emotions.',
    },
  ],
  examples: [
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Editing: George Tomasini',
      scene:
        "Jeff, a photographer confined to a wheelchair with a broken leg, watches his neighbors through the window of his apartment. Most of the film is cut to a single pattern: Jeff's face, what he sees across the courtyard, then his reaction.",
      why: "Hitchcock himself explained the film through this very principle: the audience reads curiosity, suspicion or desire on James Stewart's face mainly because of what is placed next to it. Gradually, the audience becomes a voyeur alongside the character.",
    },
    {
      film: 'Pickpocket',
      year: 1959,
      director: 'Robert Bresson',
      scene:
        'Michel, the pickpocket, barely changes his expression throughout the film. The thefts at the racetrack, on the train and at the station are told through close-ups of hands, wallets and pockets, intercut with his impassive face.',
      why: "Bresson asked his non-professional actors, whom he called “models,” not to act. Michel's emotions, from nervous tension to guilty pleasure, arise almost entirely from the order of the shots, the Kuleshov principle pushed to its extreme.",
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Editing: Ray Lovejoy',
      scene:
        "Bowman and Poole climb into a pod to discuss disconnecting HAL, believing the machine cannot hear them. The film cuts to the point of view of HAL's red eye through the window, panning back and forth between the two men's lips: HAL is lip-reading.",
      why: "HAL is just a red lens that never changes, but because of its place in the cutting sequence, the audience feels it growing suspicious and then deciding to kill. An inanimate object becomes the film's most frightening character almost entirely through editing.",
    },
    {
      film: 'Drive',
      year: 2011,
      director: 'Nicolas Winding Refn',
      scene:
        'The nameless driver keeps a cold face and says little in almost every situation. In the scenes with Irene, the film holds quiet shots on his nearly motionless face intercut with her gaze, under synth music.',
      why: "This is a critical reading rather than an intention the filmmaker has stated: many analyses argue that the audience reads tenderness, loneliness or menace on the same face depending on what is placed beside it and the accompanying music. On that reading, Ryan Gosling's minimalist performance works because the editing and music carry most of the expressive load.",
    },
  ],
  history:
    'Lev Kuleshov was one of the first teachers associated with the state film school in Moscow (now VGIK), founded in 1919. During the Civil War years new film stock was scarce, so his experimental workshop learned editing by recutting existing films, including those of D. W. Griffith. Around 1918–1921 (sources give different dates), Kuleshov carried out the famous experiment with a close-up of Ivan Mozzhukhin, a star of pre-revolutionary Russian cinema. In the same period he conducted the “creative geography” experiment, joining shots filmed in many places into a single imaginary continuous space.\n\nThe original footage has been lost. What we know comes mainly from the accounts of Kuleshov and his student Vsevolod Pudovkin, and those accounts do not entirely agree. Even so, the idea became a cornerstone of [[soviet-montage|Soviet montage]] theory: if meaning arises from joining shots, then editing is the central creative act of cinema.\n\nIn the West, [[alfred-hitchcock|Hitchcock]] did the most to popularize the effect: he explained it in his conversations with Truffaut and in a 1964 television interview, using the example of himself smiling after looking at a mother holding a baby, and then after looking at a girl in a bikini. From the 1990s, psychologists tried to replicate the experiment: some studies found no clear effect, while others, including a 2006 brain-imaging study, confirmed that the effect is real but more modest than the legend.',
  milestones: [
    { year: 'c. 1918–1921', text: 'Kuleshov cuts a close-up of Ivan Mozzhukhin with different images; audiences read different emotions on the same face.' },
    { year: '1920s', text: 'Pudovkin describes the experiment in his writings on film technique, bringing it to international readers through translations.' },
    { year: '1954', text: "Hitchcock's Rear Window builds an entire film on the look, see, react sequence." },
    { year: '1964', text: 'Hitchcock explains the effect on television with the example of the mother holding a baby and the girl in a bikini.' },
    { year: '1992', text: 'A study replicating the experiment finds no clear effect, reigniting debate about the original anecdote.' },
    { year: '2006', text: 'A functional MRI study shows that visual context really does shift how viewers judge emotion on a face.' },
  ],
  artistry:
    'The Kuleshov effect is one of the most influential ideas in the history of cinema, even though the original evidence is lost. It explains why the cut has power: audiences do not passively receive images but actively link them into a story, and editing is the art of steering that activity. It also changed how people think about screen acting: directors as different as Bresson and Hitchcock both saw restraint in the face as a strength, because it leaves room for the editing and for the audience.\n\nIts limits lie in how much it has been exaggerated. Modern research shows that context skews how we read emotion, but it does not turn an empty face into a perfect performance. A less discussed aspect is its capacity for manipulation: the same principle allows news broadcasts and propaganda films to attribute to their subjects emotions they never had. Understanding the Kuleshov effect therefore means understanding both the power and the responsibility of the editor.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 1 },
  moods: ['subjectivity', 'mystery', 'tension', 'intimacy'],
  related: [
    { id: 'eyeline-match', note: 'A direct application: the looking shot and the seen shot are joined so the audience understands relationship and emotion.' },
    { id: 'reaction-shot', note: "The effect's main material: a reacting face takes its meaning from what it is reacting to." },
    { id: 'montage', note: 'The effect is the experimental foundation of Soviet montage theory.' },
    { id: 'point-of-view', note: 'The face, point of view, face sequence is the most common form of the effect.' },
    { id: 'shot-reverse-shot', note: "In dialogue, the listener's reaction is read through the line placed just before it." },
    { id: 'standard-cut', note: "Every straight cut is subject to this effect: the shots before and after determine each other's meaning." },
  ],
  references: [
    { title: 'Kuleshov on Film', author: 'Lev Kuleshov, Ronald Levaco (ed.)', year: 1974, kind: 'book', note: "A collection of Kuleshov's writings in English." },
    { title: 'Film Technique and Film Acting', author: 'Vsevolod Pudovkin', kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book' },
    { title: 'Kuleshov effect', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Kuleshov_effect' },
  ],
} satisfies Technique;
