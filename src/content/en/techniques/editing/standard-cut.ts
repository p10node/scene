import type { Technique } from '../../../types';

export default {
  id: 'standard-cut',
  category: 'editing',
  name: 'Cut',
  nameVi: 'Cắt thẳng',
  aliases: ['Hard cut', 'Straight cut', 'Standard cut'],
  tagline: 'The last frame of one shot butts directly against the first frame of the next, with no effect and no warning.',
  definition:
    'A cut (hard cut) joins two shots directly: the last frame of the outgoing shot sits right next to the first frame of the incoming one, with no transitional layer in between. On screen, the image changes instantly, within 1/24 of a second. The audience switches viewpoint, shot size, location, or leaps across a stretch of time while barely registering that a join has occurred.\n\nThis is the basic unit of editing: a contemporary feature typically contains anywhere from 1,000 to more than 3,000 shots, and the overwhelming majority are joined by straight cuts. Every other editing device is a cut with an extra condition attached: a [[match-cut]] requires the two frames to resemble each other, a [[jump-cut]] deliberately exposes the join, and cutting on action hides the join inside movement. Unlike a dissolve or a fade, a cut carries no built-in meaning of “time passing”; its meaning is determined by the two images on either side of it.',
  purpose: [
    "Directing attention: every cut is a decision made on the viewer's behalf about where to look right now, which face, which detail, from what distance.",
    'Creating rhythm: shot length is the breathing of a scene. A 6–8 second shot lets the audience observe; a shot under 2 seconds leaves them time only to feel.',
    'Compressing and connecting time and space: a single cut can drop a journey or a wait, or link two places half a world apart without any explanation.',
    'Generating meaning through collision: two images placed side by side produce a third idea contained in neither, the principle demonstrated by the [[kuleshov-effect|Kuleshov effect]].',
    "Staying invisible: when the cut lands exactly when the audience wants to look elsewhere, it coincides with their own impulse, and no one notices the editor's hand.",
  ],
  whenToUse: [
    'The default for every join within a continuous scene: changing shot size, changing angle, moving between characters.',
    'Moving to a new scene when you want to keep narrative momentum; modern films cut straight between scenes instead of using the dissolves and fades of classical cinema.',
    'Moments that bring new information: a character looks off-screen, an off-screen sound is heard, a line of dialogue turns the situation around.',
    'When the emotion in a shot has peaked and starts to repeat itself: cut before the audience has time to get bored.',
    "Do not cut just because “it's been a while since the last cut”: if the shot is holding tension or the performance is still developing, cutting away destroys it.",
  ],
  howTo: [
    'On set, shoot enough coverage for the cutting room: a wide master, mediums and close-ups on each character, and a few inserts. On every take, let the camera roll an extra 3–5 seconds before “action” and after “cut” as handles.',
    'Respect the axis and change the frame decisively: two shots meant to cut together should differ by at least 30 degrees in angle or be clearly different in size (wide to medium close-up), or the join will jolt like a mistake.',
    'In the edit, watch all the dailies and mark the most alive moment of each take before cutting. Assemble a rough cut following the script without worrying about pacing yet.',
    'Choose the out point by motivation: cut when a character glances, starts to move, finishes a thought, or when a sound pulls attention. Walter Murch observed that good cut points often coincide with the moment an actor blinks, because that is when a thought closes.',
    'Fine-tune frame by frame: at 24 fps each frame lasts about 42 milliseconds, and shifting by 2–3 frames already changes how a cut feels. Use the trim tool to roll the cut point back and forth and review it at real speed, never scrubbing.',
    'Handle the sound at the cut point: add a 1–2 frame audio crossfade to avoid pops, lay continuous room tone under the whole scene, and try offsetting the sound from the picture into a [[j-cut-l-cut|J-cut or L-cut]] to soften the join.',
    'Check the rhythm of the whole scene: watch it straight through on a large screen, once with the sound off to check the picture, once with eyes closed to check the sound. Wherever you get impatient or your attention drifts, that shot is running long.',
  ],
  pitfalls: [
    'Cutting between two frames that are too similar (same size, less than 30 degrees apart) creates an unintended jolt; change the shot size or insert a cutaway.',
    'Cutting mechanically to whoever is speaking turns the scene into a ping-pong match. Stay on the listener when their reaction matters more than the line.',
    'Cutting heavily to “inject energy” into a scene that was shot without energy: the audience loses spatial orientation and the scene is still flat.',
    'Forgetting the sound: an abrupt change in background audio at the cut exposes the join even when the picture matches. Always lay room tone and soften the audio edges.',
    'Crossing the line, mismatched eyelines or mismatched props between two shots: errors born on set that the cutting room can only partly conceal.',
  ],
  specs: [
    { label: 'Transition length', value: '0 frames: the image changes instantly between two adjacent frames' },
    { label: 'Average shot length', value: 'Hollywood 1930–1960: about 8–11 seconds; after 2000: about 3–6 seconds' },
    { label: 'Trimming unit', value: '1 frame = 1/24 second (about 42 milliseconds)' },
    { label: 'Sound at the cut', value: '1–2 frame crossfade, continuous room tone under the whole scene' },
    { label: 'Minimum angle change', value: '30 degrees, or a full change of shot size' },
  ],
  variants: [
    {
      name: 'Cut within a scene',
      text: 'Joins shots within the same continuous space and time: changing shot size, changing angle, moving between characters. The goal is usually for the audience not to notice the join.',
    },
    {
      name: 'Scene transition cut',
      text: 'Joins one scene to another, skipping a stretch of time or changing location. Before the 1960s this job usually fell to dissolves and fades; today the straight cut is the default.',
    },
    {
      name: 'Cut-in and cutaway',
      text: 'A cut-in moves to a detail already inside the previous frame (a hand, a letter). A cutaway goes to something outside the main action (an onlooker, a clock) and then returns, often used to cover a difficult join.',
    },
    {
      name: 'Cut to black',
      text: 'The image vanishes instantly into a black screen instead of fading out. Used to end a scene, or an entire film, with an abrupt break.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Editing: Sergei Eisenstein',
      scene:
        'The Odessa Steps sequence: a line of Tsarist soldiers marches down, firing into the crowd. Eisenstein cuts relentlessly between the boots, screaming faces, a mother carrying her child, and the baby carriage careering down the steps.',
      why: 'All of the weight comes from straight cuts and progressively shorter shots. The real duration of the massacre is stretched through cutting, and the cutting rhythm itself becomes the feeling of panic.',
    },
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujiro Ozu',
      craft: 'Editing: Yoshiyasu Hamamura',
      scene:
        'Throughout the film, Ozu moves between scenes by cutting straight to a few still, empty frames: chimneys, a washing line, rooftops, an empty corridor, and only then cuts into the next scene.',
      why: 'In the later part of his career Ozu all but abandoned fades and dissolves, trusting that a clean cut was enough. The empty frames act as punctuation, sustaining a calm rhythm without any optical effect.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Editing: George Tomasini',
      scene:
        'Marion Crane is murdered in the shower. The attack, which lasts less than a minute, is assembled from dozens of very short shots: the knife, the screaming mouth, the shower head, the hand clawing at the curtain. The figure most often quoted for the whole scene is 78 camera setups and 52 cuts.',
      why: "Almost no frame shows the knife touching skin. The violence lives in the cuts themselves: each join is a stab, and the audience's imagination fills in what it never sees.",
    },
    {
      film: 'Bonnie and Clyde',
      year: 1967,
      director: 'Arthur Penn',
      craft: 'Editing: Dede Allen',
      scene:
        'The ambush at the end of the film: Bonnie and Clyde exchange a fleeting look before the gunfire erupts. Dede Allen cuts rapidly between the two faces, the bushes, a flock of birds taking off, and the two bodies jerking under the hail of bullets, shot with multiple cameras at different speeds.',
      why: 'The ultra-fast run of cuts before the shooting compresses the entire love story into two glances; afterwards, the cutting mixes normal speed with slow motion, making the deaths both brutal and dance-like. This approach paved the way for the rhythm of 1970s American cinema.',
    },
    {
      film: 'Whiplash',
      year: 2014,
      director: 'Damien Chazelle',
      craft: 'Editing: Tom Cross',
      scene:
        "The “Caravan” performance that closes the film. The picture cuts back and forth between drumsticks, cymbals, sweat, Fletcher's hands and the eyes of teacher and student, with cut points tracking every beat.",
      why: 'The cuts land exactly on the drumbeats, so the audience feels the music through their eyes. The battle of wills between the two men is told through the order and length of the shots, almost without dialogue.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Editing: Margaret Sixel',
      scene: 'The desert chase sequences are built from roughly 2,700 shots across two hours of film. The main subject of each frame is always placed at the center of the image.',
      why: "Because the point of interest sits in the same place in consecutive frames, the viewer's eye never has to search after a cut. The film can cut extremely fast while the action stays readable, a lesson in the relationship between composition and cut points.",
    },
  ],
  history:
    "The first films of the Lumière brothers in 1895 were a single shot, as long as the reel in the camera. The cut appeared when filmmakers needed to tell stories longer than one reel: around 1900, the Brighton School in England (George Albert Smith, James Williamson) were already joining multiple shots and inserting close-ups into the middle of an action; Edwin S. Porter brought multi-scene storytelling to mass audiences with The Great Train Robbery (1903).\n\nFrom 1908 to the mid-1910s, D. W. Griffith and many colleagues in the United States systematized cutting within a scene: changing shot size, cutting on eyelines, intercutting two lines of action. That set of conventions became the foundation of [[continuity-editing|continuity editing]]. At the same time, the [[soviet-montage|Soviet]] filmmakers of the 1920s demonstrated the opposite: the cut need not be hidden, it could be a collision that generates ideas.\n\nTechnically, cutting was once manual work with scissors, film cement and a light box. The Moviola (1924) let editors watch the film running right at the bench; flatbed editing tables and splicing tape in place of cement made it faster to try out cut points. From the late 1980s, nonlinear systems such as Avid allowed unlimited trial and undo; The English Patient (1996), edited by [[walter-murch|Walter Murch]], was the first digitally edited film to win the Oscar for editing. Easier cutting also brought faster cutting: according to David Bordwell's figures, the average shot length of American films fell from about 8–11 seconds in the classical era to 3–6 seconds after 2000.",
  milestones: [
    { year: '1895', text: "The Lumière brothers' films consist of a single shot; the concept of the cut does not yet exist." },
    { year: 'c. 1900', text: "The Brighton School in England joins multiple shots and cuts to close-ups in the middle of an action, as in George Albert Smith's Grandma's Reading Glass." },
    { year: '1903', text: "Edwin S. Porter's The Great Train Robbery tells a story through multiple scenes in multiple locations joined by cuts." },
    { year: '1908–1915', text: 'D. W. Griffith and other American filmmakers systematize cutting within a scene, laying the groundwork for continuity editing.' },
    { year: '1924', text: 'The Moviola is introduced, and editors can for the first time watch moving footage right at the cutting bench.' },
    { year: '1925', text: 'Battleship Potemkin shows that a cut can be a meaning-making collision rather than merely a join to be hidden.' },
    { year: '1996', text: 'The English Patient, cut on Avid, goes on to win the Oscar for editing and opens the era of nonlinear editing for major features.' },
  ],
  artistry:
    "The cut is cinema's own invention: theater, painting and photography have nothing equivalent to replacing the entire field of view in one twenty-fourth of a second. The strange thing is that audiences accept it immediately. Walter Murch argues that we take to the cut because it resembles the way we blink and the way dreams join images together. In In the Blink of an Eye, he ranks six criteria for a good cut in order of priority, placing emotion first, followed by story, rhythm, eye-trace, and only at the end spatial continuity.\n\nCritics split into two traditions. André Bazin distrusted the cut, believing it imposed a way of seeing on the audience, and championed the [[long-take|long take]]; Eisenstein regarded cutting as the essence of cinema. Good films usually sit somewhere between those two poles. The straight cut becomes banal when an editor cuts out of habit, every few seconds, and becomes brilliant in the hands of those who treat every cut as a choice with a reason behind it, such as Dede Allen, Thelma Schoonmaker or Margaret Sixel.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['realism', 'energy', 'objectivity', 'tension'],
  related: [
    { id: 'jump-cut', note: 'A straight cut between two frames that are too similar: the join shows as a jolt, sometimes a mistake, sometimes deliberate.' },
    { id: 'match-cut', note: 'A straight cut with an added condition: the two frames align in shape, movement or sound.' },
    { id: 'cutting-on-action', note: 'A way of placing a straight cut in the middle of a movement so the eye does not register the join.' },
    { id: 'smash-cut', note: 'A straight cut placed at the most unexpected moment, between two maximally contrasting scenes.' },
    { id: 'dissolve', note: 'The opposite: two images overlap for a second or more and usually signal the passage of time; a cut is instantaneous and neutral.' },
    { id: 'j-cut-l-cut', note: 'The same picture cut, but with the sound cut offset to soften the join.' },
    { id: 'continuity-editing', note: 'The system of conventions that decides where and how to cut so that space and time remain continuous.' },
  ],
  references: [
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book', note: 'The blink theory and the six criteria for a good cut.' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Cutting Edge: The Magic of Movie Editing', year: 2004, kind: 'film', note: 'Documentary on the history of the editing craft.' },
    { title: 'Cut (transition)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cut_(transition)' },
  ],
} satisfies Technique;
