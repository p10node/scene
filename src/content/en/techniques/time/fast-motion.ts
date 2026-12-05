import type { Technique } from '../../../types';

export default {
  id: 'fast-motion',
  category: 'time',
  name: 'Fast Motion',
  nameVi: 'Quay nhanh',
  aliases: ['Undercranking', 'Accelerated motion', 'Accéléré'],
  tagline: 'The camera records fewer frames than it plays back, so people and cars on screen scurry along as if in a silent comedy.',
  definition:
    'Fast motion makes movement on screen happen faster than it does in life. The classic method is undercranking: the camera records fewer frames per second than the playback rate. Shoot at 12 fps and play back at 24 fps, and every action runs twice as fast; shoot at 6 fps and it runs four times as fast. Pedestrians start to bustle, traffic shoots past, clouds stream like water.\n\nFast motion is the mirror image of [[slow-motion]]. It differs from [[time-lapse]] in degree and in how the image is captured: time-lapse exposes single frames seconds or hours apart to compress a whole day into a few seconds, while fast motion still films continuously, just somewhat or several times slower than standard speed. At a mild setting, say 20–22 fps, the effect is almost invisible but makes an action beat look faster and harder.',
  purpose: [
    'Comedy: jerky, hurried movement is funny in itself, recalls silent film and cartoons, and suits chases and ironic situations.',
    'Conveying a high or a loss of control: when a character is swept along by drugs, a deadline or a frenzy, the world runs faster than they can grasp.',
    'Compressing a repetitive activity: cleaning, getting ready or waiting is packed into a short beat while keeping the continuity of a single shot.',
    'Adding speed and force to action: punches and driving shot a few frames under standard speed look faster and more dangerous while staying safe for stunt performers.',
    'Creating distance and irony: people rushing around like machines make the audience watch them from outside, as if watching a farce.',
  ],
  whenToUse: [
    'Comic chases, slapstick, or when you want to parody silent film.',
    'Scenes where a character is on a high from drugs or alcohol, or throws themselves into nonstop work.',
    'Compressing the time of a long activity without resorting to many cuts.',
    'Action, driving and martial arts beats that need to look faster than the performers can safely execute them.',
    'Avoid it for serious emotional scenes unless you intend irony: speed almost always invites laughter.',
  ],
  howTo: [
    'Work out the factor before shooting: playback fps divided by capture fps. On a 24 fps timeline, 18 fps runs 1.33 times faster, 12 fps twice as fast, 8 fps three times, 6 fps four times. For discreet acceleration of action, choose 20–22 fps.',
    'Set the project to 24 or 25 fps, then enable the camera’s variable speed mode (S&Q, VFR or off-speed, depending on the manufacturer) at a low frame rate. Film cameras with a variable-speed motor can do this directly.',
    'Choose the shutter angle: at 180°, a lower frame rate means a longer exposure (12 fps is 1/24 second) and heavy motion blur. For crisp individual frames and jerky silent-film movement, close the shutter down to 45–90°.',
    'Compensate the exposure: each halving of the frame rate gains 1 stop of light. Outdoors, add ND or stop down so the image does not clip.',
    'Direct the performances to the purpose: for comedy, actors play at normal or slightly slower pace so expressions still read once sped up; for action, they perform at a safe speed and let the camera restore the pace.',
    'Plan the sound: audio recorded at a low frame rate is unusable. Record wild tracks on set and rebuild the scene with effects and music; slapstick usually suits fast music with a clear beat.',
    'The budget option: speed up 24 fps footage in post by dropping frames. It is quick and cheap, but each frame keeps the motion blur of 24 fps, so the movement looks different from true undercranking.',
  ],
  pitfalls: [
    'Speeding up a serious scene makes the audience laugh unintentionally. Screen it for viewers before locking it.',
    'Over-accelerating action: the movement visibly stutters, the audience spots the trick and loses the sense of danger. For action, undercrank by only a few frames.',
    'Forgetting to compensate exposure at low frame rates, so exteriors blow out. Bring a full set of ND filters.',
    'Traffic, smoke, water or crowds in the background give the effect away when you only want discreet acceleration. Control the background or pick an angle that excludes them.',
  ],
  specs: [
    { label: 'Capture speed', value: '6–18 fps for comedy; 20–22 fps for discreet acceleration of action' },
    { label: 'Speed factor', value: 'Playback fps ÷ capture fps (24 ÷ 12 = twice as fast)' },
    { label: 'Shutter', value: '180° for natural blur; 45–90° for crisp, jerky motion' },
    { label: 'Exposure compensation', value: 'Each halving of fps gains 1 stop, ND required' },
  ],
  variants: [
    {
      name: 'Comic undercranking',
      text: 'A clearly low frame rate, around 8–16 fps, with jerky silent-film and cartoon movement. Used for slapstick, chases and parodies of old styles.',
    },
    {
      name: 'Discreet undercranking',
      text: 'Shooting a few frames under standard speed for fights, car chases and stunts. The audience does not notice the technique, only that the action looks faster and harder.',
    },
    {
      name: 'Silent-film effect',
      text: 'Silent films were often shot at around 16–20 fps; projected at 24 fps, every movement looks fast and jerky. This is why many people assume silent films naturally “run fast”.',
    },
    {
      name: 'Speed-up in post',
      text: 'Dropping frames in editing software from normal-speed footage. Convenient for time compression, but the motion blur does not match fast movement.',
    },
    {
      name: 'Time-lapse',
      text: 'The extreme form, exposing single frames seconds or hours apart instead of filming continuously. See [[time-lapse]].',
    },
  ],
  examples: [
    {
      film: 'Zazie dans le métro',
      year: 1960,
      director: 'Louis Malle',
      scene:
        'Young Zazie comes to Paris to stay with her uncle and keeps running off to explore the city. The chases through streets and flea markets are shot at low speed, the characters darting about jerkily like cartoon figures.',
      why: 'Malle borrows the language of silent film and animation to adapt Raymond Queneau’s pun-filled novel. The unreal speed of the movement is the visual equivalent of the book’s verbal chaos.',
    },
    {
      film: "A Hard Day's Night",
      year: 1964,
      director: 'Richard Lester',
      craft: 'Cinematography: Gilbert Taylor',
      scene:
        "The Beatles escape from a rehearsal room, run out onto an empty field and fool around to “Can't Buy Me Love”. High-angle shots intercut with sped-up passages turn the four young men into kids let out of school.",
      why: 'The fast motion, cut to the beat of the music, creates a sense of spontaneous freedom, an escape from the suffocating schedule of stardom. The sequence is often seen as a forerunner of the music video.',
    },
    {
      film: 'A Clockwork Orange',
      year: 1971,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott',
      scene:
        'Alex brings two girls he met at a record shop back to his room. The orgy is shot at a very low frame rate and plays as fast as a silent comedy, over an electronic version of the William Tell Overture.',
      why: 'The acceleration turns sex into a mechanical, unfeeling routine, both funny and frightening. The comic rhythm lets the audience see the emptiness of Alex’s pleasure.',
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Cinematography: Matthew Libatique',
      scene: 'Sara Goldfarb starts taking diet pills. She cleans her apartment at dizzying speed, the camera locked off while time is compressed around her.',
      why: 'Fast motion turns the effect of the pills into a visual experience: Sara’s world speeds up as her mind begins to slip away from reality. Her energy, comic at first, gradually becomes frightening.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Cinematography: John Seale',
      scene:
        'The desert chases between Furiosa’s War Rig and Immortan Joe’s convoy. According to John Seale, around half the shots do not run at 24 fps: Miller adjusted the speed of each shot in the edit, and many were slightly sped up so vehicles and people hurtle along faster than in reality.',
      why: 'The discreet acceleration keeps the authenticity of practical stunts while pushing the pace close to animation, true to the comic-book spirit of the Mad Max world.',
    },
  ],
  history:
    "In the era of hand-cranked cameras, the frame rate depended on the operator’s hand. Cranking more slowly than normal, known as undercranking, made movement faster on projection. Silent film had no standard speed, commonly around 16–20 fps, and projectionists often ran their machines faster, so many films look more hurried than originally intended. The Keystone comedies produced by Mack Sennett used undercranking deliberately for the chases of the bumbling Keystone Cops.\n\nThe arrival of sound in the late 1920s locked the speed at 24 fps for synchronization, turning fast motion into a deliberate effect rather than an error. In the 1960s, European directors used it to break with realism: Louis Malle in Zazie dans le métro (1960), Richard Lester in A Hard Day's Night (1964). [[stanley-kubrick|Stanley Kubrick]] used it for irony in A Clockwork Orange (1971), while British television made sped-up chases a classic comic motif in The Benny Hill Show.\n\nAction cinema exploited the discreet form: undercranking by a few frames so fights and car chases look faster. In the digital era, speeding up in post became easy, and fast motion spread across music videos, commercials and time-compression scenes like those in Requiem for a Dream (2000). Mad Max: Fury Road (2015) showed that controlled acceleration remains a powerful tool for action films built on real stunts, alongside its extreme form, [[time-lapse]].",
  milestones: [
    { year: '1910s', text: 'Mack Sennett’s Keystone comedies use undercranking deliberately for their chases.' },
    { year: 'Late 1920s', text: 'Sound film standardizes 24 fps, turning fast motion from an error into a deliberate effect.' },
    { year: '1960', text: 'Louis Malle’s Zazie dans le métro uses acceleration as a cartoon language in live action.' },
    { year: '1964', text: "A Hard Day's Night combines acceleration and cutting to music in the “Can't Buy Me Love” sequence." },
    { year: '1971', text: 'A Clockwork Orange uses fast motion to satirize violence and sex.' },
    { year: '2000', text: 'Requiem for a Dream uses acceleration to convey the effect of drugs on a character.' },
    { year: '2015', text: 'Mad Max: Fury Road uses discreet acceleration for its practical-stunt chases.' },
  ],
  artistry:
    'Fast motion carries the memory of silent film, so it almost always brings laughter with it. That is both its strength and its trap. Skilled directors use the very association for irony: Kubrick turns an orgy into a mechanical farce, Aronofsky turns a lonely mother’s zeal into a sign of addiction. The audience laughs, then realizes it is watching a tragedy.\n\nIn its discreet form, fast motion is one of the oldest and most effective tricks in action cinema, precisely because almost nobody notices it. In its overt form, it easily becomes a cliché: a sped-up montage with jaunty music has become a cheap shorthand for “time passing” in comedies and online videos. The memorable uses all share one thing: the unnatural speed reflects an unnatural state of the character or the world.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 3, cost: 1 },
  moods: ['comedy', 'energy', 'chaos'],
  related: [
    { id: 'slow-motion', note: 'The mirror image: recording more frames than the playback rate to stretch time.' },
    { id: 'time-lapse', note: 'The extreme form, exposing frames at intervals to compress hours into seconds.' },
    { id: 'frame-rate', note: 'The technical foundation: fast motion is the gap between capture fps and playback fps.' },
    { id: 'speed-ramping', note: 'Changes speed within a single shot, and can leap from fast to slow.' },
    { id: 'step-printing', note: 'A way to speed up at the printing stage: skipping frames instead of undercranking.' },
    { id: 'jump-cut', note: 'Another way to compress time: cutting out rather than speeding up, also producing a jerky feel.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Includes a section on camera speeds in the silent era.' },
    { title: 'Fast motion', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Fast_motion' },
  ],
} satisfies Technique;
