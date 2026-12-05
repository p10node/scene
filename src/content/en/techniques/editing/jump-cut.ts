import type { Technique } from '../../../types';

export default {
  id: 'jump-cut',
  category: 'editing',
  name: 'Jump Cut',
  nameVi: 'Cắt nhảy',
  aliases: ['Jump-cut'],
  tagline: 'Same person, same camera angle, but after the cut they have shifted somewhere else, as if a few seconds of their life had just been dropped.',
  definition:
    "A jump cut is a cut between two shots of the same subject taken from nearly the same camera position and at the same shot size, but separated by a gap in time. Because the frame barely changes, the viewer's eye can compare the two images and immediately spots the difference: the character abruptly changes posture, the cigarette is suddenly shorter, the street behind them leaps to a different block. The result is a visible “jolt,” as though pieces of the film had gone missing.\n\nClassical [[continuity-editing|continuity editing]] treats this as an error, and the [[30-degree-rule|30-degree rule]] exists precisely to prevent it. A deliberate jump cut does the opposite: it exposes the join and reminds the audience that time has just been trimmed away. It differs from a [[match-cut]] in that a match cut links two different scenes through resemblance, whereas a jump cut links two moments of the same scene and flaunts the discontinuity. A close relative is the [[axial-cut]], which cuts in or out along the lens axis and is often considered a form of jump cut.",
  purpose: [
    'Compressing time conspicuously: removing waits and repetitions without a scene transition, while letting the audience see clearly that time has passed.',
    'Breaking the illusion of continuity: the exposed join reminds viewers they are watching an edited film, a spirit the [[french-new-wave|French New Wave]] embraced.',
    "Externalizing a fractured mental state: stress, sleeplessness, drunkenness, panic, when time inside a character's head breaks into fragments.",
    'Creating energy and rhythm: a string of jump cuts over music or dialogue feels urgent, restless and youthful.',
    'Delivering a visual shock: a few successive jumps along the lens axis hammer the image at the viewer one step at a time.',
  ],
  whenToUse: [
    'A character performs a long, repetitive task (waiting, cleaning, training) and you want the audience to feel its duration without watching all of it.',
    'A monologue or piece to camera needs its stumbles removed, accepting the jolt as a style.',
    'Moments when a character loses control or detaches from reality: drunk, in shock, right after a major decision.',
    'Films with a free, deliberately rough spirit, where the neatness of continuity editing would make the film look too polished.',
    'Avoid it in scenes where the audience needs to be immersed in an unbroken emotional line, such as a long emotional performance: the jolt will pull them out of the scene.',
  ],
  howTo: [
    'Decide at the storyboard stage: a deliberate jump cut needs matching frames, so lock the camera on a tripod, keep the same focal length and height, and mark the tripod position on the floor with tape.',
    'Shoot one long continuous take or several short takes with the same frame. Have the actor change posture, position or props between segments clearly enough that the jump reads as intentional rather than as a mistake.',
    'In the edit, arrange the segments in chronological order and cut out the middle. Each piece usually runs 0.5–3 seconds; the shorter the pieces, the more fractured time feels.',
    'Choose cut points where the change is most visible (a shift in posture, a change of eyeline). If the two frames differ only slightly, the cut looks like camera shake.',
    'Decide on the sound: keep music or dialogue running continuously under the jumps to preserve the emotional line, or cut the audio with the picture to heighten the fracture.',
    'For talking-to-camera videos, you can punch in 10–20% on the second piece to soften the jump, or keep the frame unchanged for a faster, rawer rhythm.',
    'Review at real speed: a good jump-cut sequence has its own rhythm, like musical beats. If a piece falls off the beat, lengthen or shorten it by a few frames.',
  ],
  pitfalls: [
    'Unintended jump cuts caused by a lack of coverage, when two takes from the same angle are forced together. Always shoot a cutaway or a different shot size as a way out.',
    'Using it only to hide clumsy dialogue or weak acting without any stylistic reason: the audience reads it as sloppiness.',
    'Overusing it until it loses its effect: if the whole film jumps constantly, the jumps stop drawing attention and only cause fatigue.',
    'Two frames that differ too little, by a few centimeters, look like camera shake. The change must be large enough to show that time has passed.',
  ],
  specs: [
    { label: 'Camera angle', value: 'Unchanged or less than 30 degrees off, same shot size' },
    { label: 'Equipment', value: 'Locked-off tripod, position marked on the floor' },
    { label: 'Length of each piece', value: '0.5–3 seconds in a fast-paced jump sequence' },
    { label: 'Sound', value: 'Music or dialogue running continuously under the picture, or cut with the picture to heighten the fracture' },
  ],
  variants: [
    {
      name: 'Temporal jump cut',
      text: 'A fixed frame in which the character appears in different positions and postures; each cut leaps over minutes or hours. Used to compress a wait or a repetitive process.',
    },
    {
      name: 'Dialogue jump cut',
      text: "Cutting out the gaps between one person's sentences within an unchanged frame. Godard used it in Breathless; today it is the default grammar of vlogs and talking-to-camera videos.",
    },
    {
      name: 'Axial jump cut',
      text: "Several successive cuts moving closer to the subject along the lens axis, with time almost continuous. It emphasizes a detail in jolting steps, like the three cuts into the corpse's face in The Birds.",
    },
    {
      name: 'Rhythmic jump cut',
      text: 'A string of short jumps timed to musical beats or speech rhythm, common in music videos since the 1980s and in advertising.',
    },
  ],
  examples: [
    {
      film: 'Breathless',
      year: 1960,
      director: 'Jean-Luc Godard',
      craft: 'Editing: Cécile Decugis',
      scene:
        'Michel drives the convertible through the streets of Paris, talking as he drives about the things he likes about Patricia. The camera sits behind her and the frame barely changes, but every few seconds the streets around her jump to a different stretch.',
      why: "Michel's flirtation is nearly continuous while the picture is chopped up, so the audience hears one unbroken flow while seeing time fractured. The brusque cutting suits the impulsive character and the fast, cheap, rule-breaking spirit of the whole film.",
    },
    {
      film: 'The Birds',
      year: 1963,
      director: 'Alfred Hitchcock',
      craft: 'Editing: George Tomasini',
      scene:
        "Lydia Brenner arrives at a neighbor's farm, walks into the bedroom and finds the farmer's body, his eyes pecked out by birds. Hitchcock joins three static shots, each closer than the last, cutting along the lens axis into the dead man's face.",
      why: "Each cut removes a stretch of distance rather than time, like a startle repeated three times. The audience is pulled toward the horrific detail faster than they want to be, matching the character's shock reflex.",
    },
    {
      film: 'Breaking the Waves',
      year: 1996,
      director: 'Lars von Trier',
      craft: 'Editing: Anders Refn',
      scene:
        "Throughout the film, a handheld camera stays close to Bess in the church, on the shore, beside her husband's sickbed. Many scenes have their middle sections cut out within the same camera angle, so the picture jolts constantly.",
      why: "Jump cuts combined with handheld camera create a raw, intimate documentary feel. The deliberate clumsiness of the images makes Bess's faith and emotional outbursts feel more real, unlike a neatly staged play.",
    },
    {
      film: 'The Royal Tenenbaums',
      year: 2001,
      director: 'Wes Anderson',
      craft: 'Editing: Dylan Tichenor',
      scene:
        "Richie stands at the bathroom mirror, cutting his own hair and shaving off the beard he has worn for years, to Elliott Smith's “Needle in the Hay.” The picture jumps step by step: the hair gets shorter, the beard disappears, his old face emerges, just before he tries to kill himself.",
      why: 'The jumps compress several minutes into a few dozen seconds while keeping the frame fixed and cold. The discontinuity gives the sense that Richie is cutting away his former self piece by piece, and the quiet editing rhythm makes the moment all the more painful.',
    },
  ],
  history:
    "The technical ancestor of the jump cut is Georges Méliès's “substitution splice” of the late 1890s: stop the camera, change something in the frame, then resume shooting, so that a person vanishes or turns into an object. According to Méliès's own account, he discovered the trick when his camera jammed while filming a Paris street. But for Méliès the jump was hidden like a magic trick, not used to display the join.\n\nWhen continuity editing became the Hollywood standard in the 1910s, any cut that made a subject jump within the frame was considered a mistake; editors inserted cutaways or changed shot size to cover it. Only with [[jean-luc-godard|Jean-Luc Godard]]'s Breathless (1960) did the jump cut become a manifesto. The story usually told is that the first cut was too long, and rather than removing whole scenes, Godard trimmed inside the shots themselves. Whatever the truth, critics at the time called the editing brutal and careless, then quickly imitated it.\n\nAfter the New Wave, the jump cut entered [[new-hollywood|New Hollywood]] films, documentaries, and then 1980s music videos. From the mid-2000s, YouTube made it the default grammar of talking-to-camera video: vloggers cut out every hesitation, and young audiences grew so used to the jolt that they no longer notice it. Something once regarded as an error has become the ordinary way of talking to a camera.",
  milestones: [
    { year: 'c. 1896', text: 'Georges Méliès uses the substitution splice to make people and objects disappear, the technical ancestor of the jump cut.' },
    { year: '1910s', text: 'Hollywood continuity editing treats a jump within the frame as an error to be covered with a cutaway or a change of shot size.' },
    { year: '1960', text: "Jean-Luc Godard's Breathless turns the jump cut into a stylistic manifesto of the French New Wave." },
    { year: '1963', text: "The Birds uses three axial jumps into a corpse's face, showing that the technique can serve a Hollywood horror film as well." },
    { year: '1980s', text: 'Music videos use jump cuts timed to the beat as rhythmic material.' },
    { year: '2005–2010s', text: 'YouTube and vlogs make the jump cut the default grammar of talking-to-camera video.' },
  ],
  artistry:
    "The jump cut is the clearest example of an “error” becoming language. Its value lies in its honesty: it does not pretend that screen time flows as seamlessly as life, and it forces the audience to recognize the filmmaker's hand. For Godard, this was tied to an attitude: cinema does not need the rules' permission. For Hitchcock in The Birds, the same jump served the emotion completely, proving that the technique does not belong only to the rule-breakers.\n\nIts limits also lie in its very conspicuousness. When every online video jumps constantly, the jump cut loses its power to shock and becomes merely a way to save time. The uses that stay in the memory are those where the jump carries meaning: Michel's restlessness, Richie's despair, Lydia's horror. When it is used only to hide a botched line, the audience senses the sloppiness even if they cannot name it.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['energy', 'unease', 'chaos', 'subjectivity'],
  related: [
    { id: 'standard-cut', note: 'The foundational cut; a jump cut is a straight cut between two frames so similar that the join shows.' },
    { id: '30-degree-rule', note: 'The rule created to prevent unintended jump cuts: two shots cut together must differ by at least 30 degrees or change shot size.' },
    { id: 'axial-cut', note: 'A close relative: cutting in or out along the lens axis, changing shot size while keeping the same direction of view.' },
    { id: 'elliptical-editing', note: 'Same goal of removing time, but elliptical editing usually hides the omission while the jump cut flaunts it.' },
    { id: 'continuity-editing', note: 'The system of conventions that the jump cut deliberately violates.' },
    { id: 'montage', note: 'A time-compressing string of jump cuts is close to a montage, but keeps a single frame and a single space.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Jump cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Jump_cut' },
  ],
} satisfies Technique;
