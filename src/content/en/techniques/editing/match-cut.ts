import type { Technique } from '../../../types';

export default {
  id: 'match-cut',
  category: 'editing',
  name: 'Match Cut',
  nameVi: 'Cắt khớp',
  aliases: ['Graphic match'],
  tagline: 'A bone tossed into the sky becomes a spacecraft: two scenes millions of years apart joined by a shared shape.',
  definition:
    "A match cut joins two shots that differ in space, time or subject but resemble each other in one element: shape, position in the frame, direction of movement, color, or a line of dialogue or a sound. The viewer's eye follows that shared element across the join, so the cut is both seamless and attention-grabbing: a match being blown out becomes the sun rising over the desert, a sliver of cloud crossing the moon becomes a razor blade.\n\nA match cut differs from [[cutting-on-action|cutting on action]] in that cutting on action joins two views of the same action within the same scene, whereas a match cut leaps to an entirely different place or moment. It differs from a match dissolve in that there is no moment when the two images overlap as in a [[dissolve]]: the resemblance must stand on its own within one twenty-fourth of a second. Because the formal similarity forces the audience to compare the content, a match cut usually carries an idea: continuity, contrast or cause and effect.",
  purpose: [
    'Connecting two distant moments in a single beat: skipping years, or millions of years, while the audience still senses an unbroken thread.',
    'Creating association and metaphor: placing two similarly shaped things side by side forces the viewer to compare them, and meaning emerges from that comparison.',
    "Making a deliberate, smooth transition: the viewer's eye does not have to search the frame again because the point of interest sits in the same place.",
    'Surprising or amusing: an unexpected resemblance between two contrasting scenes gives the audience a wink.',
    'Emphasizing theme: repeating a shape or gesture across several scenes binds characters and eras into a single structure.',
  ],
  whenToUse: [
    'Moving between two periods, two storylines or two characters whose connection you want the audience to see.',
    "When you want to comment through images: comparing a primitive tool with technology, one person's life with another's.",
    'Opening or closing a major act, where the transition needs to be strong enough for the audience to remember.',
    'Comic moments: a gesture in one scene connected directly to an ironic result in the next.',
    'Avoid it when the two scenes have no meaningful relationship: the resemblance becomes mere dexterity and the audience feels lectured.',
  ],
  howTo: [
    'Plan it at the storyboard stage: match cuts rarely appear by themselves in the edit unless they were deliberately shot. Draw the two frames side by side and mark the element to be matched (a circle, a diagonal, a raised hand).',
    "When shooting the first shot, record the subject's position in the frame, the focal length and the camera height. Use a grid or monitor markings so that when you shoot the second shot elsewhere you can place the subject in exactly the same spot.",
    'If matching movement, keep direction and speed: if an object rises from left to right in the first shot, the second shot must continue in that direction. Overshoot so you can choose the best-matching frame.',
    'In the edit, overlay the two shots to check position, then choose the cut point on the frame where the shared element is clearest, usually mid-movement.',
    'When needed, slightly adjust position and size (reposition, scale by a few percent) in post so the two frames coincide at the cut point; shooting with extra resolution lets you do this without losing quality.',
    'For sound or dialogue match cuts, let the line or sound begin in the first scene and finish in the second; keep the same pitch and volume so the ear hears them as one.',
    'Review at real speed: a good match cut is felt on the first viewing. If you have to rewind to notice it, the match is not close enough or the timing is off.',
  ],
  pitfalls: [
    'An imprecise match: a mismatch in position or size makes the cut look like a mistake. Check with an overlay on set rather than relying entirely on post-production.',
    'Overuse: when every transition is a clever match cut, the film becomes a string of tricks and the audience pays more attention to the editor than to the story.',
    'An overly obvious metaphor: a comparison that is too blatant, such as cutting from a crowd to a flock of sheep, makes the audience feel manipulated.',
    'Holding the first shot too long after the matching element has appeared kills the surprise. Cut as soon as the shape or gesture reaches its clearest point.',
  ],
  specs: [
    { label: 'Matching element', value: 'Shape, position in frame, direction of movement, color, sound, dialogue' },
    { label: 'Transition length', value: '0 frames for a straight cut; a match dissolve typically runs 12–48 frames' },
    { label: 'Checking on set', value: 'Grid or subject position marked on the monitor' },
    { label: 'Checking in the edit', value: 'Overlay the two images at the cut point' },
  ],
  variants: [
    {
      name: 'Graphic match',
      text: 'Matching shape, line or position in the frame: a bone becomes a satellite, the moon becomes an eye. Bordwell and Thompson call this relationship a graphic match.',
    },
    {
      name: 'Match on movement',
      text: 'The direction and momentum of a gesture carry across two different scenes, like the leap onto a pool float that lands on a hotel bed in The Graduate.',
    },
    {
      name: 'Sound and dialogue match',
      text: 'A line or sound begins in one scene and is completed in another, like the Christmas greeting in Citizen Kane that is finished years later.',
    },
    {
      name: 'Match dissolve',
      text: 'Two matching images joined by a dissolve instead of a straight cut. Softer, and often used for memories or slowly passing time.',
    },
  ],
  examples: [
    {
      film: 'Un Chien Andalou',
      year: 1929,
      director: 'Luis Buñuel',
      scene:
        "At the start of the film, a man sharpens a razor, then steps onto a balcony and gazes up at the moon; a thin wisp of cloud drifts across it. The film cuts to a razor slicing across a woman's eye.",
      why: 'The cloud cutting the moon and the blade cutting the eye coincide geometrically, so the audience almost feels the slash before they understand it. Buñuel and Salvador Dalí used the visual logic of dreams to attack the viewer directly.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Editing: Robert Wise',
      scene:
        'Mr. Thatcher gives young Charles Kane a new sled and wishes him “Merry Christmas.” The greeting is completed in the next shot, with Thatcher many years older, finishing “and a Happy New Year.”',
      why: "The continuous line of dialogue joins two moments years apart. Kane's childhood vanishes in a single cut, just as it was stripped from him when he was taken away from home.",
    },
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Editing: Anne V. Coates',
      scene: 'In an office in Cairo, Lawrence holds a burning match in front of his face, then blows it out. The film cuts straight to a blazing red desert horizon at sunrise.',
      why: 'The tiny flame in his hand and the enormous sun are linked by color and breath, signaling that Lawrence is about to enter a world that will swallow him. The transition is a straight cut, not a dissolve, and it is often ranked among the most famous match cuts in film history.',
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: "Editing: Sam O'Steen",
      scene: "Benjamin leaps onto a float in the middle of his parents' pool. The cut lands him on top of Mrs. Robinson on a hotel bed, the movement continuous across the two spaces.",
      why: 'The matched movement links the two places Benjamin drifts between during an aimless summer, showing that for him the pool and the hotel room have become the same meaningless loop.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Editing: Ray Lovejoy',
      scene:
        'After discovering that a bone can be used as a weapon, an ape-man hurls it into the sky. As the bone tumbles through the air, the film cuts to an elongated satellite drifting in Earth orbit.',
      why: 'A single cut skips millions of years, linking the first tool with the height of technology. The matching shape and direction of movement make the leap seamless, while the meaning is left for the audience to draw.',
    },
    {
      film: 'The Hours',
      year: 2002,
      director: 'Stephen Daldry',
      craft: 'Editing: Peter Boyle',
      scene:
        'The opening sequence interweaves the mornings of three women in three eras: Virginia Woolf in 1923, Laura Brown in 1951 and Clarissa Vaughan in 2001. Similar everyday actions, from waking up and getting ready for the day to bunches of flowers being bought or brought into the house, are cut from one woman to the next.',
      why: 'The match cuts turn three stories nearly 80 years apart into a story about a single day. The audience grasps the connection between the three women with their eyes before the plot explains it.',
    },
  ],
  history:
    "The idea of joining two scenes through a shared shape dates back to silent film. The [[soviet-montage|Soviet]] filmmakers of the 1920s theorized the graphic relationships between shots: [[sergei-eisenstein|Eisenstein]] regarded the conflict and similarity of lines, masses and directions of movement as the raw material of montage. In 1929, Buñuel and Dalí's Un Chien Andalou used match cuts according to dream logic, connecting unrelated images through similar shapes.\n\n[[classical-hollywood|Classical Hollywood]] used the match cut mainly as an elegant scene transition, often combined with a dissolve, and Citizen Kane (1941) showed that dialogue could also serve as the connecting thread. The 1960s produced the two most quoted match cuts: the match that becomes the sun in Lawrence of Arabia (1962) and the bone that becomes a satellite in [[stanley-kubrick|Kubrick]]'s 2001: A Space Odyssey (1968), a cut often called the longest time jump in film history.\n\nSince then, the match cut has become a signature of directors with a tightly formal editing style such as [[edgar-wright|Edgar Wright]], and of films with multiple timelines such as The Hours (2002). Nonlinear editing and digital effects make it possible to match images more precisely than ever, but they also make the match cut easy to turn into a gimmick: in commercials and music videos it is often reduced to a pretty transition with no meaning.",
  milestones: [
    { year: '1929', text: 'Un Chien Andalou joins a cloud cutting the moon with a razor cutting an eye, a match cut built on dream logic.' },
    { year: '1941', text: 'Citizen Kane connects two moments years apart through a greeting begun in one shot and finished in another.' },
    { year: '1962', text: 'Lawrence of Arabia cuts from a match being blown out to the sun rising over the desert.' },
    { year: '1967', text: 'The Graduate uses a match on movement to join a swimming pool with a hotel room.' },
    { year: '1968', text: '2001: A Space Odyssey cuts from a bone to a satellite, the most quoted match cut of all time.' },
    { year: '2002', text: 'The Hours uses a chain of match cuts to weave three stories from three eras into one.' },
  ],
  artistry:
    'The match cut is where editing comes closest to poetry: like a metaphor, it places two different things side by side through a common point and lets meaning spring from it. The cut in 2001 is still discussed more than half a century later precisely because it explains nothing; the audience understands on its own that from bone to satellite, human history is the history of tools. A good match cut is therefore both a transition and an argument.\n\nIts weakness is that its cleverness is too easy to see. Audiences recognize a match cut immediately, and when the resemblance is just a game of shapes without meaning, the cut becomes showing off. Modern television and advertising use it so heavily that many consider it a cliché. Its best practitioners, from Buñuel and Lean to Kubrick, use it only once or a few times in a film and place it at the biggest turning point, where the cut carries the entire theme of the work.',
  ratings: { difficulty: 4, impact: 4, ubiquity: 3, cost: 2 },
  moods: ['revelation', 'elegance', 'awe', 'dreamlike'],
  related: [
    { id: 'standard-cut', note: 'A match cut is a straight cut with an added condition: the two frames resemble each other in one element.' },
    { id: 'cutting-on-action', note: 'Easily confused: cutting on action joins two angles of the same gesture within one scene, while a match cut matches a gesture across two different scenes.' },
    { id: 'dissolve', note: 'The match dissolve is the soft version: the two matching images overlap for a moment instead of changing instantly.' },
    { id: 'smash-cut', note: 'Opposite in spirit: a smash cut exploits sudden contrast, a match cut exploits resemblance.' },
    { id: 'jump-cut', note: 'The reverse: a jump cut joins two moments of the same scene and flaunts the discontinuity, a match cut joins two different scenes through continuity.' },
    { id: 'montage', note: 'Graphic relationships between shots are one of the materials Soviet montage theory exploited.' },
    { id: 'sound-bridge', note: 'When the matching element is sound or dialogue, the match cut comes close to a sound bridge linking two scenes.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'The concept of the graphic match and the graphic relationships between two shots.' },
    { title: 'Film Form', author: 'Sergei Eisenstein', kind: 'book' },
    { title: 'Cinematic Storytelling', author: 'Jennifer Van Sijll', year: 2005, kind: 'book' },
    { title: 'Match cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Match_cut' },
  ],
} satisfies Technique;
