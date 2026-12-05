import type { Technique } from '../../../types';

export default {
  id: 'smash-cut',
  category: 'editing',
  name: 'Smash Cut',
  nameVi: 'Cắt sốc',
  aliases: ['Gilligan cut (comedic variant)'],
  tagline: 'Just as the scream reaches its peak, the picture snaps to a peaceful morning, without giving the audience a single second to prepare.',
  definition:
    'A smash cut is an abrupt cut between two sharply contrasting scenes, placed at exactly the moment the audience does not expect: mid-sentence, at the peak of a scream, or just as a scene is settling down. The contrast can lie in volume (noise to silence), pace (chaos to stillness), emotion (horror to normality) or meaning (a promise to the scene where the promise is broken).\n\nMechanically, a smash cut is just a [[standard-cut|straight cut]]; what defines it is its placement and the gap between the two sides of the join. It differs from a [[match-cut]] in relying not on resemblance but on opposition, and from a [[jump-cut]] in joining two different scenes rather than two moments within the same frame. In American screenplays it is often spelled out with the direction SMASH CUT TO to signal that the transition must jolt.',
  purpose: [
    "Delivering an instant shock: with no transition, the audience's nervous system takes a hit, like being woken abruptly.",
    'Getting laughs through contrast: a character has just declared firmly that they will not do something, and the cut takes us to them doing exactly that.',
    'Pulling the audience out of a dream or hallucination: cutting from a nightmare to the character jolting upright in bed, or from fantasy to bare reality.',
    'Emphasizing consequences: cutting straight from a decision to its result, skipping the process, so the price paid appears with brutal clarity.',
    'Breaking the rhythm and reawakening attention: after a long sequence, a smash cut signals that a new chapter has begun.',
  ],
  whenToUse: [
    'Right at the peak of a tense scene, when you want the audience thrown into another situation before they can catch their breath.',
    'Ending a dream, nightmare, flashback or hallucination.',
    'Comic situations built on the contradiction between words and actions.',
    'Ending a film abruptly with a cut to black, leaving the audience suspended.',
    'Do not use it repeatedly: its effect depends on surprise, and the fifth smash cut in a film is just noise.',
  ],
  howTo: [
    'Identify the two extremes from the script: where the first scene ends (a scream, a line, a silence) and the opposite state in which the next scene opens. Write SMASH CUT TO explicitly so the whole crew knows.',
    'Shoot the first scene so that it has a sharp cut point: action or sound building to a peak. Shoot the opening frame of the next scene steady, without hurried camera movement, so the contrast is clear.',
    'In the edit, cut the first scene a few frames earlier than feels natural, just before or exactly at the peak of the sound, while the audience is still waiting for what comes next.',
    'Sound determines half the effect: cut the audio cleanly with the picture, no fade. If the next scene is quiet, let it be truly quiet (just a thin layer of room tone); if it is loud, open straight at full level.',
    'Heighten the contrast with other elements: color, brightness, shot size, pace. A dark, chaotic close-up cutting to a bright, still wide shot hits harder than two scenes of the same visual type.',
    'For a comic smash cut, keep the timing very tight: cut the instant the last line ends, and the first frame of the next scene must read in under a second.',
    'Test it on people who have not seen the scene: if they do not jump or laugh, the cut needs to come earlier or the contrast needs to be greater.',
  ],
  pitfalls: [
    'Telegraphing it: swelling music, a push-in, actors slowing down let the audience anticipate the cut, and the shock disappears.',
    "Soft sound: letting the first scene's audio spill across the join or fading it gently robs the cut of its force. A smash cut needs picture and sound to change at the same time.",
    'Overusing the waking-from-a-nightmare pattern: audiences are so used to it that they see it coming, so it needs a twist or a clear dramatic reason.',
    'Insufficient contrast: two scenes similar in pace and volume produce only an ordinary cut, and nobody jumps.',
  ],
  specs: [
    { label: 'Transition length', value: '0 frames, no effect, no audio fade' },
    { label: 'Cut point', value: 'At or just before the peak of the sound or action' },
    { label: 'Volume difference', value: 'The bigger the stronger, for example from a scream to room tone' },
    { label: 'Screenplay notation', value: 'SMASH CUT TO:' },
  ],
  variants: [
    {
      name: 'Horror smash cut',
      text: 'Cutting from a peak of terror to a quiet moment, usually a character jolting awake from a nightmare, or conversely from quiet to terror.',
    },
    {
      name: 'Gilligan cut',
      text: "A comic variant: a character insists they will never do something, and the cut takes us to them doing exactly that. The name comes from the television series Gilligan's Island (1964–1967), where the gag was used again and again.",
    },
    {
      name: 'Cut to black',
      text: 'Picture and sound vanish instantly into a black screen, often used to end a film or an act with a jarring drop.',
    },
    {
      name: 'Sound smash cut',
      text: 'From gentle to extremely loud noise, or the reverse, while the picture may change far less.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Editing: Robert Wise',
      scene:
        'The dying Kane whispers “Rosebud,” the snow globe falls from his hand and shatters, and a nurse enters to cover the body, all in a dreamlike stillness. The light in the window fades, the screen sinks into darkness, and then the film cuts straight to the “News on the March” newsreel with its blaring theme music and booming narration.',
      why: "The transition drags the audience from a private, almost poetic death into the noisy media machine that sums up a man's life in a few minutes. The contrast poses the film's central question: what can a public image say about the real person?",
    },
    {
      film: 'Carrie',
      year: 1976,
      director: 'Brian De Palma',
      craft: 'Editing: Paul Hirsch',
      scene:
        "In the final scene, Sue walks slowly through soft, dreamlike light, bringing flowers to place where Carrie's house once stood. A bloody hand suddenly thrusts up from the rubble and grabs her arm, and the film cuts to Sue screaming in bed, waking from a nightmare.",
      why: 'Just as the audience has been lulled into feeling it is all over, they are jolted twice in a row: the hand, then the cut to a reality that is still panic-stricken. The scene became the template for ending horror films with one last shock.',
    },
    {
      film: 'Funny Games',
      year: 1997,
      director: 'Michael Haneke',
      scene:
        "A well-off family drives to their lakeside holiday home, playing a game of guessing the opera pieces on the stereo. Midway, the classical music is abruptly replaced by the screaming noise of the band Naked City, and the film's title in large red letters is splashed across the frame.",
      why: 'The brutal sound switch foreshadows the entire film: bourgeois tranquility is about to be torn apart by violence without explanation. Haneke uses the cut as an attack aimed directly at the audience, not just at the characters.',
    },
    {
      film: 'No Country for Old Men',
      year: 2007,
      director: 'Joel Coen, Ethan Coen',
      craft: 'Editing: Roderick Jaynes (pseudonym of the Coen brothers)',
      scene:
        'In the final scene, the retired Ed Tom Bell sits at the kitchen table, telling his wife about two dreams of his late father. He stops at the line “and then I woke up,” and the film cuts immediately to a black screen.',
      why: 'The audience expects a climax or a resolution to the manhunt, but gets a cut to black in a hushed atmosphere. The letdown is the meaning: the world no longer holds an order that a man like Ed Tom can understand.',
    },
  ],
  history:
    "The idea of using the collision between two images to shock goes back to [[soviet-montage|Soviet]] montage theory in the 1920s, when [[sergei-eisenstein|Eisenstein]] regarded conflict between shots as the driving force of cinema. But the smash cut in its current sense is tied to sound film: only with synchronized sound did the jump from noise to silence become raw material. Citizen Kane (1941) is one of the famous early examples, with Kane's quiet death cut directly into the blaring newsreel.\n\nIn [[classical-hollywood|classical Hollywood]], transitions between sequences were mainly dissolves and fades, so a straight cut between two scenes carried a jolt in itself. When the [[french-new-wave|French New Wave]] and then [[new-hollywood|New Hollywood]] gradually abandoned optical transitions in the 1960s and 1970s, the straight cut became the default, and the smash cut had to rely on extreme contrast to keep its effect. Horror films of the 1970s and 1980s made it a standard tool, especially the waking-from-a-nightmare pattern.\n\nThe direction SMASH CUT TO became familiar in American screenplays, while television comedy popularized the variant fans call the Gilligan cut. Today the smash cut is everywhere, from art films such as Funny Games (1997) to the comedies of filmmakers like [[edgar-wright|Edgar Wright]], and in the cutting rhythm of short online videos.",
  milestones: [
    { year: '1920s', text: 'Eisenstein regards conflict between shots as the driving force of cinema, the theoretical basis for the contrast cut.' },
    { year: '1941', text: "Citizen Kane joins Kane's quiet death to a blaring newsreel." },
    { year: '1964–1967', text: "Gilligan's Island repeatedly uses the gag of cutting from a refusal to the action, later lending its name to the comic variant, the Gilligan cut." },
    { year: '1976', text: 'Carrie ends with a cut from nightmare to waking, a template for later horror films.' },
    { year: '1997', text: 'Funny Games opens with an abrupt switch from opera to screaming noise.' },
    { year: '2007', text: 'No Country for Old Men closes with a cut to black right after the line “and then I woke up.”' },
  ],
  artistry:
    "The smash cut is the simplest editing technique to execute but demands the finest sense of timing: a few frames early or late decide whether it is a shock or just a clumsy transition. Its value lies in working directly on the audience's nervous system: expectation is built up and then shattered in one twenty-fourth of a second. In the hands of filmmakers like Haneke or the Coen brothers, the cut also carries an attitude: the world does not warn us of its turning points.\n\nBecause it is so effective, the smash cut is also among the most overused techniques. Horror films have used the waking-from-a-nightmare scene so often that audiences laugh instead of being scared, while comedies and trailers chop every scene as if it were a blow. A smash cut keeps its weight only when the rest of the film has given the audience enough time to believe in a rhythm before breaking it.",
  ratings: { difficulty: 2, impact: 5, ubiquity: 3, cost: 1 },
  moods: ['revelation', 'comedy', 'chaos', 'dread'],
  related: [
    { id: 'standard-cut', note: 'Mechanically a straight cut; the difference is in the placement and the contrast between the two sides of the join.' },
    { id: 'match-cut', note: 'The opposite pole: a match cut joins through resemblance, a smash cut through opposition.' },
    { id: 'jump-cut', note: 'Both jolt, but a jump cut stays within one frame while a smash cut leaps to another scene.' },
    { id: 'fade', note: 'The opposite: a fade announces and softens the transition, a smash cut strips away all preparation.' },
    { id: 'silence', note: 'A cut from noise to silence, or the reverse, is one of the strongest forms of smash cut.' },
    { id: 'contrapuntal-sound', note: 'A sound smash cut often relies on a sound completely at odds with the mood of the picture.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book' },
    { title: 'Smash cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Smash_cut' },
  ],
} satisfies Technique;
