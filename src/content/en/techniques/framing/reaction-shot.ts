import type { Technique } from '../../../types';

export default {
  id: 'reaction-shot',
  category: 'framing',
  name: 'Reaction Shot',
  nameVi: 'Cảnh phản ứng',
  aliases: ['Reaction', 'Reaction cut', 'Noddy (TV interviews)'],
  tagline: 'The camera leaves the person speaking or the event unfolding to look at the face of someone witnessing it.',
  definition:
    "A reaction shot is a frame that shows a character responding to what just happened: a line of dialogue, bad news, a sight outside the frame or in the previous shot. It is usually a close-up or medium close-up of the face of the person listening or watching, placed right after the action that provokes the reaction, sometimes in the middle of someone else's line. It may last only half a second, a blink, or run for dozens of seconds when the reaction itself is the substance of the scene.\n\nThe reaction shot differs from the [[point-of-view]] shot: a POV shows what the character is looking at, while a reaction shot shows the character doing the looking. It is a special kind of [[cutaway]], but rather than leaving the event, it turns toward the person the event affects. In a [[shot-reverse-shot]] structure, every frame of the listener is a reaction shot, and often the best part of a line plays out on the face of the person hearing it.",
  purpose: [
    "Telling the audience what to feel: the witness's face is an emotional gauge; for the same event, a reaction of horror or delight determines how we read it.",
    'Creating meaning through juxtaposition: according to the [[kuleshov-effect]], a neutral face placed beside different images will be read as different emotions; the reaction is the other half of the sentence.',
    'Delay and curiosity: showing the reaction before revealing its cause makes the audience eager to see what the character is looking at.',
    'Comedy: a great deal of laughter comes from the person standing next to the clown, from the stunned stare or the double take, more than from the gag itself.',
    'Shifting the weight to the person affected: when the speaker matters less than the listener, the reaction shot moves the story to the character who is changing.',
  ],
  whenToUse: [
    'When a line is bad news, a confession or an accusation: what the audience needs to see is the face of the person receiving it.',
    'Before a big spectacle such as a monster, a wonder or a disaster, to build anticipation before the reveal.',
    'Comedy scenes: keeping the camera on the person witnessing the absurdity rather than on the one causing it.',
    'Long dialogue scenes that need pacing: cutting in reactions to tighten lines, join two takes or hide continuity errors.',
    "Avoid it when you want the audience to judge for themselves: the character's reaction imposes an interpretation and can drain the event of its weight.",
  ],
  howTo: [
    'Shoot reactions as real performance: have the other actor deliver their lines off camera with full voice and rhythm, not a flat read by an assistant; a real reaction needs a real stimulus.',
    'A close-up or medium close-up, a 50–100mm lens (Super 35), the camera at eye level, about 1–2 m from the actor. The eyeline must match the position of the off-screen stimulus according to the principle of [[eyeline-match]].',
    'Let the camera roll long: start before the stimulus arrives and hold a few seconds after, so the cutting room has both the moment the reaction dawns and the moment it settles.',
    'Shoot an extra set of neutral reactions such as nods, blinks and glances down, so the editor can use them as joins when tightening dialogue.',
    'With two cameras, cross-shoot speaker and listener simultaneously to preserve spontaneous reactions; documentaries and talk shows often dedicate one camera to hunting reactions.',
    'In the edit, choose the moment to cut: to the listener mid-line once the meaning is clear; stay on the listener through the next line if the reaction matters more than the words.',
    "Low-budget option: shoot all of the speaker's side, then move the camera to the listener's side with the same lighting setup; pick up extra reactions at the end of the day, once the actor has absorbed the rhythm of the scene.",
  ],
  pitfalls: [
    'Overacted reactions: a grimacing face explaining what the audience already understands. A good reaction is usually a small change, such as a breath, a glance, a hard swallow.',
    'Mismatched eyeline: the character looks in the wrong direction or at the wrong height relative to what they are looking at, breaking the illusion that the two shots share one space.',
    "Overusing reactions to patch the edit: cutting in a reaction after every line makes the scene choppy and slow, and the audience notices when reactions don't match the emotional rhythm.",
    "Reactions lifted from another take where the lighting, hair or costume don't match. Keep thorough script supervisor notes for every separately shot reaction.",
    'Reactions that blunt the shock: showing a horrified face before the audience has a chance to be horrified themselves can turn the event into an illustration.',
  ],
  specs: [
    { label: 'Shot size', value: 'Close-up or medium close-up of the face' },
    { label: 'Lens', value: '50–100mm (Super 35), camera at eye level' },
    { label: 'Duration', value: 'Half a second to 3 seconds; dozens of seconds when the reaction is the focus' },
    { label: 'Place in the sequence', value: 'Right after, or right before, the shot containing the cause' },
  ],
  variants: [
    {
      name: 'Interjected reaction',
      text: "A short beat inserted in the middle of someone else's line. This is the most common type, giving the audience information and the editor a place to cut.",
    },
    {
      name: 'Sustained reaction',
      text: 'The camera stays on one face for many seconds, sometimes a full minute, so the audience can follow the emotion as it changes. The final scene of Portrait of a Lady on Fire is a definitive example.',
    },
    {
      name: 'Reaction to spectacle',
      text: "A stunned face looking up before the film shows what has stunned it. Video essayist Kevin B. Lee called this kind of frame in Spielberg's films the “Spielberg face.”",
    },
    {
      name: 'Double take',
      text: 'The character glances over, looks away, then snaps back in surprise. A classic comic pattern from silent films and early talkies.',
    },
    {
      name: 'Noddy',
      text: 'In single-camera TV interviews, the reporter is filmed separately nodding and listening after the interview, to be inserted to cover cuts in the answers.',
    },
    {
      name: 'Collective reaction',
      text: 'A crowd, an audience or a jury responding together to an event; used to measure the scale of its impact on a whole community.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Cinematography: Rudolph Maté',
      scene:
        "Joan's trial: the judges fire question after question, and the film cuts continuously between the interrogating faces and the face of Joan (Renée Falconetti) in close-up, eyes raised, wearing almost no makeup.",
      why: 'The film is silent and built almost entirely from close-ups, so each question becomes an event only when we see it strike Joan. Her reactions are where the film truly takes place.',
    },
    {
      film: 'Late Spring',
      year: 1949,
      director: 'Yasujirō Ozu',
      craft: 'Cinematography: Yūharu Atsuta',
      scene:
        "Noriko goes to a Noh performance with her father. She notices him bow slightly to Mrs. Miwa, seated in another row; the film cuts back and forth between the stage, Mrs. Miwa, the father and Noriko's face as it falls.",
      why: "Without a single line of dialogue, the chain of reactions conveys the full measure of Noriko's fear of losing her father and her jealousy. Ozu lets Setsuko Hara's face carry the entire drama of the scene.",
    },
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks',
      scene:
        "Jeff sits in his wheelchair by the window, looking across at the apartments opposite. The film repeats one pattern over and over: Jeff's face, what he sees, then Jeff's face responding, now amused, now suspicious, then frightened.",
      why: "Hitchcock explained to Truffaut that this structure is the Kuleshov lesson itself: the meaning of what happens across the courtyard is determined by Jeff's reaction. The audience becomes his accomplice in voyeurism.",
    },
    {
      film: 'Jurassic Park',
      year: 1993,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Dean Cundey',
      scene:
        "In the jeep, Alan Grant suddenly sees something, slowly removes his sunglasses and stands up. The film holds on his face and Ellie Sattler's for a while before showing the long-necked dinosaur rising to eat leaves.",
      why: "The two paleontologists' amazement is handed to the audience before the effects shot appears, so the dinosaur arrives as the answer to an expectation already built.",
    },
    {
      film: 'Portrait of a Lady on Fire',
      year: 2019,
      director: 'Céline Sciamma',
      craft: 'Cinematography: Claire Mathon',
      scene:
        "The final scene: Marianne sees Héloïse across the hall at a concert. The camera holds a long close-up on Héloïse's face as the “Summer” movement of Vivaldi plays; she weeps, then seems to smile.",
      why: "Héloïse doesn't know she is being watched, and the entire love affair is retold on a face responding to music. The film closes on a reaction shot without ever cutting back to the cause.",
    },
  ],
  history:
    "The theoretical foundation of the reaction shot is usually traced to Lev Kuleshov's experiment in Moscow around 1918–1921: the same expressionless close-up of the actor Ivan Mosjoukine was cut together with a bowl of soup, a child in a coffin and a woman, and audiences reportedly praised the subtle performance in all three. The experiment is known mainly through the accounts of Kuleshov and Pudovkin, and the original film no longer survives, but its lesson became a cornerstone of [[soviet-montage|the Soviet montage school]]: the meaning of a face is determined by the cut.\n\nIn American film, cutting to the listener existed by the 1910s and became standard when sound lengthened dialogue scenes. Classical Hollywood's coverage system always shot the listener's side separately, and editors used reactions both to tell the story and to control pacing. Comedy had made the reaction a routine since the silent era, from the stunned stare to the double take.\n\nTelevision multiplied the technique. The three-camera film system Karl Freund set up for I Love Lucy (1951) captured reactions within the same performance; single-camera news interviews gave rise to the “noddy.” From the 1970s, [[steven-spielberg|Spielberg]] made the upturned face of wonder his signature, while reality TV and the online “reaction” video trend showed that audiences can watch reactions as content in their own right.",
  milestones: [
    { year: 'c. 1918–1921', text: 'Lev Kuleshov cuts the same face together with different images, showing that a reaction is read according to the cut.' },
    { year: '1928', text: 'The Passion of Joan of Arc tells a trial almost entirely through reaction close-ups of the accused and the judges.' },
    { year: '1951', text: "I Love Lucy is shot with three simultaneous film cameras before a live audience, capturing the actors' reactions within the same performance." },
    { year: '1954', text: 'Rear Window builds an entire film on the look, see, react pattern.' },
    { year: '1993', text: "Jurassic Park places the characters' amazement before the effects shot, a type of frame later dubbed the “Spielberg face.”" },
    { year: '2019', text: 'Portrait of a Lady on Fire ends with a long reaction shot, never cutting back to the cause.' },
  ],
  artistry:
    'The reaction shot is where cinema proves it is not filmed theater: on stage, the audience chooses whom to watch, while in film, the filmmaker decides whether we see the words or the wound they leave. Directors strong with actors, from Dreyer to [[yasujiro-ozu|Ozu]], understood that a listening face is often richer in information than a speaking one. [[alfred-hitchcock|Hitchcock]] considered the chain of look and reaction the basic unit of what he called pure cinema.\n\nIts limit is that it points the way too clearly. A reaction attaches an emotion for the audience in advance, so used too densely it resembles a sitcom laugh track: viewers are told what to feel instead of feeling it themselves. The “Spielberg face” has been criticized as a facile emotional formula when imitated mechanically. The reaction shots that stay in memory usually do the opposite: they hold the face long enough for the emotion to change before our eyes, and trust that the audience can read a very small shift.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 1 },
  moods: ['revelation', 'intimacy', 'subjectivity', 'comedy', 'tension'],
  related: [
    { id: 'kuleshov-effect', note: 'The psychological mechanism behind it: a face is read according to the image placed beside it.' },
    { id: 'shot-reverse-shot', note: 'The editing structure of dialogue scenes; every frame of the listener within it is a reaction shot.' },
    { id: 'point-of-view', note: 'A natural pair: the POV shows what the character sees, the reaction shot shows how they respond to it.' },
    { id: 'cutaway', note: 'The reaction shot is the most common kind of cutaway, but it is always tied to the person affected by the event.' },
    { id: 'eyeline-match', note: "The reacting person's eyeline must match the position of the stimulus for the cut to be seamless." },
    { id: 'close-up', note: 'The shot size most often used for reactions, close enough to read small changes on the face.' },
  ],
  references: [
    { title: 'Film Technique and Film Acting', author: 'V. I. Pudovkin', kind: 'book', note: 'Pudovkin recounts the Kuleshov experiment.' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock explains the look-and-reaction chain through Rear Window.' },
    { title: 'In the Blink of an Eye', author: 'Walter Murch', kind: 'book' },
    { title: 'Kuleshov effect', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Kuleshov_effect' },
  ],
} satisfies Technique;
