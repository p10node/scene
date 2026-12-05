import type { Technique } from '../../../types';

export default {
  id: '30-degree-rule',
  category: 'composition',
  name: '30-Degree Rule',
  nameVi: 'Quy tắc 30 độ',
  aliases: ['Thirty-degree rule', 'Règle des 30 degrés'],
  tagline: 'Two consecutive shots must change angle by at least 30 degrees or change shot size outright, or the image jerks like a film with frames missing.',
  definition:
    'The 30-degree rule says that when you cut between two consecutive shots of the same subject, the camera position must move at least 30 degrees around the subject, or the shot size must change noticeably (for example from a medium shot to a close-up). If the two shots are too similar in angle and size, the cut looks like a strip of film with a few frames missing: the character jumps position within the frame, and the audience notices the cut.\n\nThat jolt is called a [[jump-cut]], and the 30-degree rule exists precisely to avoid it in [[continuity-editing|continuity editing]]. It pairs with the [[180-degree-rule|180-degree rule]]: 180 degrees limits which side the camera can be on, 30 degrees demands a large enough change of angle within that side. An axial cut keeps the same angle but changes shot size decisively, so it does not violate the spirit of the rule.',
  purpose: [
    "Keep the cut invisible: a large enough change of angle makes the viewer's brain read the cut as a new viewpoint rather than a mistake.",
    'Give each shot new information: changing angle or size forces every shot to show the audience something different.',
    'Free up the editor: with enough distinct angles, the editor can cut at any moment to adjust rhythm, performance and length.',
    "When broken on purpose: create a jump cut that makes time skip, producing a restless, modern feeling or exposing the filmmaker's hand.",
  ],
  whenToUse: [
    'Every scene cut in continuity style, whenever the same action is covered from several angles.',
    'Dialogue scenes moving from a wide angle to a closer one: change both angle and shot size so the cut is smooth.',
    'Single-camera documentary interviews: change shot size between questions so unwanted material can be cut out.',
    'Break it on purpose to compress time, express restlessness, or punch up a moment of shock with an axial cut.',
  ],
  howTo: [
    'When building the shot list, note the angle and size of every shot; check that shots meant to cut together differ by at least 30 degrees or two steps of shot size.',
    'On set, move the camera in an arc around the subject; at a distance of 3 m, a 30-degree move is roughly 1.5 m sideways.',
    'Combine a change of angle with a change of lens: for example, a frontal 35mm medium shot cut to a 50mm close-up offset by 30–45 degrees.',
    'In the edit, if you are forced to join two shots that are too similar, insert a different shot (a cutaway or reaction shot) between them to hide the jump.',
    'Single-camera interviews: change shot size (zoom or swap lenses) between questions so you have a different size in the edit.',
    'To create a deliberate jump cut: lock off the camera, shoot a long action, then cut out the middle sections so time leaps forward.',
  ],
  pitfalls: [
    'Assuming a 10–15 degree change is enough: the cut still jerks. Move at least 30 degrees or change shot size outright.',
    'Changing only the lens without changing the angle, with too small a difference in magnification (say 35mm to 40mm): the result is a small, irritating jump.',
    'Using jump cuts as a habit to cover editing mistakes: the audience sees sloppiness instead of style.',
    'Forgetting the 180-degree rule while changing angle: moving the camera too far can cross the line.',
  ],
  specs: [
    { label: 'Minimum angle change', value: '30° around the subject' },
    { label: 'Or change shot size', value: 'At least two steps, e.g. MS to CU' },
    { label: 'At a distance of 3 m', value: 'Move the camera about 1.5 m sideways' },
    { label: 'How to cover the jump', value: 'Insert a cutaway or reaction shot between the two shots' },
  ],
  variants: [
    {
      name: 'Jump cut',
      text: 'A violation of the rule: two overly similar shots cut together, the subject jumps within the frame, and the trimmed time is plainly visible.',
    },
    {
      name: 'Axial cut',
      text: 'A cut along the lens axis: the angle stays the same but the shot size changes decisively, moving closer to or farther from the subject. Often used for sudden emphasis.',
    },
    {
      name: '90- or 180-degree cut',
      text: 'A large change of angle, straight to a frontal view or a profile. The cut is very conspicuous, typical of directors who favor geometric, symmetrical compositions.',
    },
  ],
  examples: [
    {
      film: 'Breathless',
      year: 1960,
      director: 'Jean-Luc Godard',
      craft: 'Cinematography: Raoul Coutard',
      scene:
        'Patricia sits in a convertible while Michel drives and talks. The camera holds almost the same angle from behind her, but the scene is cut into a string of jump cuts: the street background changes abruptly after every cut.',
      why: "Godard deliberately breaks the 30-degree rule, turning the act of shortening the film into a style. The skipping time expresses the characters' restlessness and declares that editing does not need to pretend to be invisible.",
    },
    {
      film: 'The Birds',
      year: 1963,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks; Editing: George Tomasini',
      scene: "Lydia walks into a neighbor's house and finds his body on the floor, his eyes pecked out by birds. Three consecutive axial cuts carry the audience closer to the dead man's face.",
      why: "The axial cuts keep the angle but leap forward in distance, like a shock delivered in three beats. The scene is famous precisely because it breaks the change-of-angle rule to mimic the character's panicked reflex.",
    },
    {
      film: 'Dancer in the Dark',
      year: 2000,
      director: 'Lars von Trier',
      craft: 'Cinematography: Robby Müller',
      scene:
        "Selma's everyday scenes are shot handheld and cut with many same-angle jump cuts. Her imagined musical numbers, according to many sources, were shot simultaneously with around a hundred fixed digital cameras.",
      why: "The film sets two editing styles against each other: real life is raw and jerky, breaking the 30-degree rule on purpose; the dream flows smoothly through countless viewpoints. The contrast brings Selma's inner world into sharp focus.",
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Cinematography: Robert Yeoman',
      scene:
        'In the scene where M. Gustave sees Madame D. off from the hotel, a profile two-shot of the pair is cut against frontal shots: the camera turns exactly 90 degrees and then 180 degrees, instead of the classical gentle 30–45 degree shift. In a scene inside a limousine, the first cut swings 90 degrees and the next pushes straight in along the lens axis.',
      why: "David Bordwell calls this approach “compass-point editing”: the camera only stands at positions perpendicular to the background, and when it needs to get closer it pushes straight down the axis rather than shifting angle slightly. These geometric cuts acknowledge the camera's presence, suit the film's toy-box world, and have become a stylistic signature.",
    },
  ],
  history:
    "In cinema's very first decade, Georges Méliès used cuts that joined two pieces of film shot from the same angle as “transformation tricks”: stop the camera, change an object, resume shooting, and a person vanishes in the blink of an eye. That is the ancestor of the jump cut, but as a magic trick rather than a mistake.\n\nWhen [[continuity-editing|continuity editing]] became the Hollywood standard in the 1910s and 1920s, such jumps came to be seen as errors. Filmmakers gradually developed a working principle: two shots cut together must be clearly different. Later craft textbooks gave the principle the number 30 degrees.\n\nIn 1960, [[jean-luc-godard|Jean-Luc Godard]] used jump cuts systematically in Breathless, turning a mistake into a manifesto of the [[french-new-wave|French New Wave]]. From then on, breaking the 30-degree rule became an expressive tool: music videos of the 1980s used jump cuts for rhythm, [[dogme-95]] films used them for rawness, and online video from the 2010s made the jump cut the default language of anyone talking to camera.",
  milestones: [
    { year: '1896', text: 'Georges Méliès begins using the trick of stopping the camera and resuming from the same angle to transform objects, often regarded as the ancestor of the jump cut.' },
    { year: '1910s', text: 'Continuity editing takes shape, and same-angle jumps are treated as errors.' },
    { year: '1960', text: "Godard's Breathless turns the jump cut into a style." },
    { year: '1963', text: 'The Birds uses three consecutive axial cuts to deliver a shock.' },
    { year: '2010s', text: 'Online video makes the jump cut the default language of people talking to camera.' },
  ],
  artistry:
    "The 30-degree rule is one of cinema's most purely technical rules: it carries no meaning of its own and only ensures that a cut does not draw attention. For that very reason, breaking it carries a very clear meaning: the audience notices the editor's hand, time gets visibly trimmed, and the images become restless and modern.\n\nGodard proved that breaking the rule can create a new language. Hitchcock showed that the axial cut is a forceful way to add emphasis. Now that the jump cut has become the default online, the rule's value lies in the opposite direction: smooth, invisible cuts have become a mark of professionalism and control.",
  ratings: { difficulty: 1, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['objectivity', 'chaos', 'energy', 'unease'],
  related: [
    { id: '180-degree-rule', note: 'Its companion rule: 180 degrees limits which side the camera can be on, 30 degrees demands a large enough change of angle.' },
    { id: 'jump-cut', note: 'The result of breaking the 30-degree rule, which can be either a mistake or a style.' },
    { id: 'axial-cut', note: 'A cut along the lens axis: same angle but a decisive change of shot size, a deliberate exception.' },
    { id: 'continuity-editing', note: 'The 30-degree rule is one of the founding principles of continuity editing.' },
    { id: 'cutaway', note: 'Inserting a cutaway is how the editor rescues two shots that are too similar.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz & Gavin Millar', kind: 'book' },
    { title: 'In the Blink of an Eye', author: 'Walter Murch', kind: 'book' },
    { title: '30-degree rule', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/30-degree_rule' },
  ],
} satisfies Technique;
