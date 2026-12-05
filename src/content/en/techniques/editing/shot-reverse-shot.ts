import type { Technique } from '../../../types';

export default {
  id: 'shot-reverse-shot',
  category: 'editing',
  name: 'Shot/Reverse Shot',
  nameVi: 'Cắt đối đáp',
  aliases: ['Shot-countershot', 'Champ-contrechamp'],
  tagline: 'One person looks right, the other looks left; cutting back and forth between the two faces seats the audience in the middle of the conversation.',
  definition:
    "Shot/reverse shot is the technique of alternating two shots of characters facing each other, each viewed from a direction roughly opposite the other. Typically the first shot looks over A's shoulder toward B and the second over B's shoulder toward A, or the two are clean single close-ups of each person. The two characters look in opposite directions within the frame, one facing right and one facing left, so when the shots are joined the audience understands that they are looking at each other, even if they never see both in the same image.\n\nThis is the default way of editing dialogue in film and television, built on the [[180-degree-rule|180-degree rule]] and the [[eyeline-match|eyeline match]]. Unlike a [[two-shot]], in which both people share the frame and the audience chooses whom to watch, shot/reverse shot lets the editor decide, second by second, who is seen, who speaks and who listens. In French it is called champ-contrechamp.",
  purpose: [
    'Placing the audience in the middle of the conversation: alternating viewpoints creates the feeling of sitting between two people, receiving each gaze in turn.',
    'Controlling rhythm and focus: the editor decides who is on screen and when, and can therefore stress a line, hide a reaction or highlight a silence.',
    'Expressing power relations: asymmetrical shot sizes, camera angles and shot lengths between the two people show who dominates and who is on the back foot.',
    'Building intimacy and tension: tightening from over-the-shoulder to close-up as the conversation escalates pulls the audience closer.',
    'Putting the audience in the role: when a character looks nearly straight into the lens, the viewer feels they are the person being addressed.',
  ],
  whenToUse: [
    'Almost every two-person dialogue scene, when you need the flexibility to adjust rhythm in the edit.',
    "Confrontations, interrogations and negotiations, where each person's reaction matters as much as their words.",
    'Romantic scenes that need to gradually isolate two people from the world around them through close-ups.',
    'When you want the audience to feel watched: place the camera close to the eyeline axis so the actor almost looks into the lens.',
    'Avoid using it reflexively when the spatial relationship between the two people says more: a two-shot holding both in the frame can be stronger than dozens of cuts.',
  ],
  howTo: [
    'Shoot a wide master to establish the positions of the two characters and the axis of action. Every subsequent camera angle goes on the same side of the axis.',
    "Place the camera in two positions mirrored across the axis, over A's shoulder toward B and over B's shoulder toward A, with the same focal length (typically 35–85mm), the same eye height and the same distance, so the two shot sizes match when cut together.",
    "Set the eyelines: the actor looks into their scene partner's eyes or at a mark right beside the lens, on the side where the other person is. The closer to the lens, the more intimate the shot; too far off, and the audience feels they are not looking at each other.",
    'Shoot the whole scene from each angle, including when the character in frame is not speaking, to get continuous reactions. If two cameras cover both sides simultaneously, the actors can overlap their lines more naturally.',
    'Shoot one tighter step of shot size (a clean single close-up) for each person, reserved for the climax of the conversation.',
    "In the edit, do not cut to whoever is speaking but to whoever has the most worth watching at that moment; use J-cuts and L-cuts so the dialogue spills over the listener's image.",
    'Shift the balance as the scene develops: start with balanced over-the-shoulders and gradually tighten to close-ups, or keep one person in a wider size so they seem distant.',
  ],
  pitfalls: [
    'Crossing the line: one angle placed on the wrong side makes both people look in the same direction, and the audience loses the sense that they are facing each other.',
    'Mismatched shot size or camera height between the two sides without intent: one person looks much bigger or taller, creating unintended meaning.',
    'Ping-pong rhythm: cutting mechanically on every line makes the scene monotonous and robs it of an emotional focus.',
    'Using it for every scene: a film made only of alternating over-the-shoulders and close-ups looks like safely shot television, missing the chance to tell the story through space and staging.',
  ],
  specs: [
    { label: 'Lens', value: '35–85mm, same focal length on both sides' },
    { label: 'Camera height', value: "At the actors' eye level, matched on both sides" },
    { label: 'Camera position', value: 'On the same side of the axis of action' },
    { label: 'Eyeline mark', value: 'Right beside the lens, on the side of the other person' },
    { label: 'Number of cameras', value: '1 camera covering each side in turn, or 2 cameras shooting simultaneously' },
  ],
  variants: [
    {
      name: 'Over-the-shoulder (OTS)',
      text: "Each shot has the other person's shoulder and the back of their head in the foreground, preserving the sense that the two share one space.",
    },
    {
      name: 'Clean single',
      text: 'Only one person in frame, separated from the other; often used when the conversation escalates or the character needs to be isolated.',
    },
    {
      name: 'Near-direct look into the lens',
      text: 'The actor looks almost into the lens, placing the audience in the position of the other person. Ozu and Jonathan Demme are two directors famous for this approach.',
    },
    {
      name: 'Asymmetrical',
      text: 'The two sides differ in shot size, camera angle or length, revealing an imbalance of power or emotion between the two people.',
    },
  ],
  examples: [
    {
      film: 'Late Spring',
      year: 1949,
      director: 'Yasujiro Ozu',
      scene:
        'The conversations between Noriko and her widowed father are filmed in nearly frontal shots with a low camera, each person looking almost straight into the lens when speaking to the other.',
      why: "Ozu ignores Hollywood's axis rule, and the two eyelines are not mirrored in the usual way, yet the audience still understands that they are talking to each other. The frontal framing puts the audience in the place of the other person, absorbing the full weight of the restrained emotion on each face.",
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Cinematography: Tak Fujimoto; Editing: Craig McKay',
      scene:
        'In the meetings between Clarice Starling and Hannibal Lecter through the glass wall of his cell, the two are filmed in near-frontal close-ups, each looking almost directly into the lens while speaking to the other.',
      why: "The audience takes each person's place in turn: being looked straight through by Lecter, then watching Clarice struggle to keep her composure. The battle of wits becomes a direct experience, as if the audience itself were being interrogated.",
    },
    {
      film: 'Heat',
      year: 1995,
      director: 'Michael Mann',
      scene:
        'Detective Vincent Hanna and the thief Neil McCauley sit across from each other in a diner, talking face to face for the first time. Most of the scene is cut from alternating over-the-shoulder shots, almost perfectly balanced between the two men.',
      why: 'The symmetry of the two sides turns the conversation into a chess match between equally matched opponents: neither dominates visually, and each is like a mirror of the other. It was also the first time Al Pacino and Robert De Niro appeared together in a scene, which gives the cutting extra weight beyond the film itself.',
    },
    {
      film: 'Taste of Cherry',
      year: 1997,
      director: 'Abbas Kiarostami',
      scene:
        'Mr. Badii drives around the outskirts of Tehran, talking in turn with the people he picks up as he looks for someone willing to bury him if he succeeds in killing himself. The conversations in the car are cut entirely from single shots of the driver and the passenger.',
      why: 'Kiarostami often filmed each actor separately, sitting in the opposite seat himself to talk with them, so the two characters may never actually have sat side by side. Shot/reverse shot here shows the power of editing: the encounter exists because of the cut.',
    },
    {
      film: 'The Social Network',
      year: 2010,
      director: 'David Fincher',
      craft: 'Editing: Kirk Baxter, Angus Wall',
      scene:
        'At the opening, Mark Zuckerberg and his girlfriend Erica talk in a crowded bar. The rapid-fire dialogue is cut in over-the-shoulder shot/reverse shot, the fast cutting tracking the overlapping lines, until Erica breaks up with him.',
      why: "The fast, even cutting rhythm makes the conversation feel like a match, showing that Mark always talks more than he listens. Through nothing but back-and-forth cuts, the opening scene sets the pace and the protagonist's character for the entire film.",
    },
  ],
  history:
    "In the early years, two people in conversation were usually filmed together in a single wide frame, as on a stage. From the mid-1910s, American films began cutting back and forth between two characters with nearly opposing angles, and by the early 1920s shot/reverse shot was a familiar part of [[classical-hollywood|classical Hollywood]], along with the axis rule and eyeline matching.\n\nIn the early sound years, cameras confined to soundproof booths made angles less flexible, but within a few years dialogue was being shot with multiple setups (coverage) and shot/reverse shot became the backbone of every dialogue scene. Not everyone followed suit: [[yasujiro-ozu|Ozu]] created his own frontal cutting style, disregarding the 180-degree rule, and scholar David Bordwell considers it a complete alternative system rather than an error.\n\nIn 1969, Jean-Pierre Oudart wrote in Cahiers du Cinéma about “suture,” a theory holding that shot/reverse shot draws the audience into the characters' positions and conceals the presence of the camera. From then on, the technique was both a tool of the craft and an object of critique. In the digital era, shooting with two cameras simultaneously is much cheaper, so many dialogue scenes today are shot from both sides at once, letting the actors overlap their lines more naturally.",
  milestones: [
    { year: 'mid-1910s', text: 'American films begin cutting back and forth between two characters with nearly opposing angles.' },
    { year: 'early 1920s', text: 'Shot/reverse shot becomes a standard convention of Hollywood continuity editing.' },
    { year: '1949', text: "Late Spring exemplifies Ozu's frontal dialogue cutting, which runs counter to the axis rule." },
    { year: '1969', text: 'Jean-Pierre Oudart proposes the theory of suture to explain how shot/reverse shot draws the audience into the film.' },
    { year: '1991', text: 'The Silence of the Lambs uses near-direct-to-lens close-ups for the confrontations between Starling and Lecter.' },
    { year: '1997', text: 'Taste of Cherry cuts together conversations in which the two actors may never have been filmed together.' },
  ],
  artistry:
    "Shot/reverse shot is used so often that it has become invisible, and that is exactly why it clearly separates good editors from ordinary ones. At its most mundane, it merely records who is speaking. At its best, the length of each shot, the moment of switching to the listener and the difference in shot size between the two sides all tell the story: who is gaining the upper hand, who is lying, who is about to break down.\n\nTheorists working in the suture tradition criticize it for forcing the audience to identify with the characters and for concealing the constructed nature of film. Many directors have found other paths: Ozu's head-on frontality, Godard's deliberate line-crossing, and many modern films' preference for static two-shots or long takes that keep both people in one frame. The most common criticism is aimed at television: dialogue scenes made only of alternating over-the-shoulders and close-ups, shot safely so they can be cut any which way, but devoid of visual intent.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['intimacy', 'tension', 'romance', 'power'],
  related: [
    { id: 'over-the-shoulder', note: 'The most common shot for each side of a shot/reverse shot.' },
    { id: '180-degree-rule', note: 'The spatial foundation: every angle must be on the same side of the axis for the two people to appear to face each other.' },
    { id: 'eyeline-match', note: 'The two eyelines must match for the back-and-forth cutting to read as the two people looking at each other.' },
    { id: 'two-shot', note: 'The alternative: keeping both people in one frame and letting space and staging tell the story.' },
    { id: 'reaction-shot', note: 'Half the value of shot/reverse shot lies in the shot of the listener.' },
    { id: 'j-cut-l-cut', note: "Almost always paired with it so dialogue spills over the listener's image, avoiding a ping-pong rhythm." },
    { id: 'direct-address', note: 'When the actor looks right into the lens in a shot/reverse shot, the line between it and directly addressing the audience becomes very thin.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Ozu and the Poetics of Cinema', author: 'David Bordwell', year: 1988, kind: 'book', note: "Analysis of Ozu's frontal cutting and his handling of space outside the axis rule." },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Shot reverse shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shot_reverse_shot' },
  ],
} satisfies Technique;
