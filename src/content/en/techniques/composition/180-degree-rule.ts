import type { Technique } from '../../../types';

export default {
  id: '180-degree-rule',
  category: 'composition',
  name: '180-Degree Rule',
  nameVi: 'Quy tắc 180 độ',
  aliases: ['Axis of action', 'Line of action', 'Règle des 180 degrés'],
  tagline: 'An invisible line runs between two characters; keep the camera on one side of it and the person on the left always looks right, and vice versa.',
  definition:
    'The 180-degree rule is the principle of keeping the camera on one side of the axis of action, the imaginary line that connects two characters in conversation or runs along the direction of movement. As long as every camera position stays within the 180-degree half circle on one side of that line, character A stays on the left looking right, character B stays on the right looking left, and a car driving left to right keeps driving left to right across the cuts.\n\nWhen the camera crosses the line, eyelines and screen direction flip: two people talking suddenly seem to be looking the same way, an advancing army suddenly seems to be retreating. The rule is the backbone of [[continuity-editing|continuity editing]], particularly of [[shot-reverse-shot]] and [[eyeline-match]], and it lets the audience hold a map of the space without ever noticing they are doing it.',
  purpose: [
    'Keep the spatial map stable: the audience knows who is where and who is looking at whom, even without ever seeing a wide shot.',
    'Make the cut invisible: when eyelines and screen direction stay consistent, viewers do not notice the cut and stay focused on the story.',
    'Preserve the direction of a journey: a character who always travels the same way across the screen feels like they are moving toward a goal; reversing direction signals a return or a turn of fate.',
    'When crossed deliberately: create chaos and disorientation, or mark a turning point in the relationship between two characters.',
  ],
  whenToUse: [
    'Every dialogue scene cut as shot-reverse-shot, especially when shooting multiple angles and many takes.',
    'Chases, marches and races where the audience needs to know who is chasing whom and in which direction.',
    'Scenes with several characters around a table: set the axis for the pair currently talking and shift it with intent.',
    'Cross the line on purpose when you want the audience disoriented, or when the power balance between two characters flips.',
  ],
  howTo: [
    'Draw an overhead diagram: place the characters, draw the axis of action through the two of them, and mark the half circle where the camera is allowed.',
    'Shoot the master shot first to establish the space, then shoot the over-the-shoulder angles and close-ups from within the same half circle.',
    'Keep eyelines consistent: the person on the left looks toward frame right, the person on the right looks toward frame left; actors place their eyeline just off the matching side of the lens.',
    'To cross the line without confusing the audience, use one of these methods: move the camera across the axis within a single shot, insert a shot that sits right on the axis (a character looking straight into the lens or walking straight toward camera), or let a character move and establish a new axis.',
    'For movement scenes, decide the screen direction (left to right or right to left) for the whole route and note it in the storyboard.',
    'The script supervisor logs the axis position and eyelines for every setup to keep things consistent across shooting days.',
  ],
  pitfalls: [
    'Crossing the line by accident when changing setups mid-day: work from a paper floor plan and have the script supervisor check.',
    'Not defining a clear axis for each pair in a multi-character scene: eyelines get tangled and the audience cannot tell who is talking to whom.',
    'Reversing screen direction between two chase shots: pursuer and pursued look like they are running toward each other.',
    'Following the rule so mechanically that the images turn dull: the rule exists for clarity, not to forbid invention when there is a reason.',
  ],
  specs: [
    { label: 'Camera zone', value: 'A 180° half circle on one side of the axis' },
    { label: 'Valid ways to cross', value: 'Camera moves across the axis, a shot on the axis, a character changes position' },
    { label: 'Who keeps track', value: 'Director, cinematographer, script supervisor' },
    { label: 'Tools', value: 'Overhead floor plan, storyboard' },
  ],
  variants: [
    {
      name: 'Dialogue axis',
      text: 'The line connecting two characters in conversation. Keeps eyelines consistent in shot-reverse-shot.',
    },
    {
      name: 'Axis of movement',
      text: 'The line running along the direction a character or vehicle travels. Keeps screen direction consistent across cuts.',
    },
    {
      name: 'Deliberate crossing',
      text: 'Placing the camera on the other side of the axis on purpose to create disorientation or to signal that the relationship between two characters has changed.',
    },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujirō Ozu',
      craft: 'Cinematography: Yūharu Atsuta',
      scene:
        'In the scenes where the elderly couple sit talking with their children, Ozu often places the camera at angles that cross the line, so two people in conversation sometimes face the same direction on screen.',
      why: "Ozu builds a 360-degree space instead of Hollywood's half circle. Rather than hiding the cut, he lets the audience feel each viewpoint as a separate picture, which produces his characteristic calm, objective rhythm.",
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott',
      scene:
        'Jack talks with the butler Grady in the red bathroom. Many analyses point out that right after Grady gives his name, the film cuts to an angle on the other side of the axis so the two men swap sides on screen, and the scene crosses the line again as Grady begins to reveal his true nature.',
      why: "Crossing the line disorients the audience without their knowing why, at exactly the moment Jack's world starts to turn upside down. The technique works as a buried signal that something is wrong.",
    },
    {
      film: 'Heat',
      year: 1995,
      director: 'Michael Mann',
      craft: 'Cinematography: Dante Spinotti',
      scene:
        'Detective Hanna and the thief McCauley sit facing each other in a diner. The scene is cut as over-the-shoulder shot-reverse-shot, with the camera holding firmly to one side of the axis for the entire conversation.',
      why: 'The absolute consistency of the axis sets the two men up as symmetrical poles: same shot size, same angle, looking straight at each other. The audience senses that the two adversaries are equals purely through how the images are cut.',
    },
    {
      film: 'The Lord of the Rings: The Two Towers',
      year: 2002,
      director: 'Peter Jackson',
      craft: 'Cinematography: Andrew Lesnie',
      scene:
        'Sméagol argues with his own Gollum personality. The scene is cut as a shot-reverse-shot conversation between two people, with each personality looking in a different direction on screen.',
      why: "The film uses the very grammar of the 180-degree rule to create two characters out of one performer. The audience reads the scene as a real conversation and feels the character's inner split.",
    },
  ],
  history:
    "The 180-degree rule took shape alongside the language of continuity editing in the 1910s, when American filmmakers began breaking scenes into multiple shots and realized that eyelines and screen direction had to stay consistent so the audience would not get lost. By the 1920s the [[classical-hollywood|classical Hollywood]] system had standardized it as production routine: a master shot, then over-the-shoulder angles and close-ups from the same side of the axis.\n\nIn the sound era, with dialogue at the center, the rule became the foundation of shot-reverse-shot. Craft textbooks such as Joseph V. Mascelli's “The Five C's of Cinematography” (1965) codified it for later generations.\n\nEven in the classical period, some directors went the other way. [[yasujiro-ozu|Ozu]] built his spaces as a 360-degree circle, crossing the line regularly while keeping scenes coherent. The filmmakers of the [[french-new-wave|French New Wave]] broke the rule as a statement. Today the 180-degree rule remains the default in commercial filmmaking, and crossing the line on purpose has become a familiar expressive tool.",
  milestones: [
    { year: '1910s', text: 'Continuity editing takes shape in the United States; eyelines and screen direction start being kept consistent across cuts.' },
    { year: '1920s', text: 'Classical Hollywood standardizes the workflow of master shot and shot-reverse-shot from the same side of the axis.' },
    { year: '1953', text: "Ozu's Tokyo Story crosses the line regularly, building a 360-degree space." },
    { year: '1965', text: "Joseph V. Mascelli codifies the axis rule in “The Five C's of Cinematography”." },
    { year: '2002', text: "The Two Towers uses shot-reverse-shot to stage a conversation between Gollum's two personalities." },
  ],
  artistry:
    "The 180-degree rule is cinema's invisible grammar: audiences do not know it exists until it is broken. Its value lies in freeing attention: when viewers do not have to worry about who is where, they can give themselves fully to faces and dialogue. Nearly every commercial film today still follows it.\n\nPrecisely because it is so familiar, crossing the line has become a powerful expressive tool. Ozu showed that the rule is not a law of nature and that a coherent world can be built another way. Kubrick and many other directors use a crossed line as a buried signal of something wrong. The limit is mechanical obedience: the rule is a means to clarity, not an end, and a scene that follows it perfectly can still be dull.",
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['objectivity', 'realism', 'chaos', 'unease'],
  related: [
    { id: 'shot-reverse-shot', note: 'This dialogue cutting pattern depends entirely on the 180-degree rule to keep eyelines consistent.' },
    { id: 'eyeline-match', note: 'Matching eyelines across a cut only works when the camera stays on one side of the axis.' },
    { id: 'continuity-editing', note: 'The 180-degree rule is a pillar of the continuity editing system.' },
    { id: '30-degree-rule', note: 'Its companion rule: 180 degrees limits which side the camera can be on, 30 degrees demands a large enough change of angle between two consecutive shots.' },
    { id: 'over-the-shoulder', note: 'The over-the-shoulder angle is the most common way to establish the axis in a dialogue scene.' },
    { id: 'master-shot', note: 'The master shot establishes the space and the axis before the scene is broken down into closer angles.' },
  ],
  references: [
    { title: "The Five C's of Cinematography", author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: '180-degree rule', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/180-degree_rule' },
  ],
} satisfies Technique;
