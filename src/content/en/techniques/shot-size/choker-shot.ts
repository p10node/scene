import type { Technique } from '../../../types';

export default {
  id: 'choker-shot',
  category: 'shot-size',
  name: 'Choker Shot',
  nameVi: 'Cận chặt (choker)',
  aliases: ['Choker', 'Choker close-up', 'Big close-up'],
  tagline: 'A frame that cuts across the forehead and chin: only the eyes, the bridge of the nose and the mouth remain, with nowhere for the character to hide.',
  definition:
    "A choker shot is a close-up so tight that it crops off the forehead and the chin, keeping only the central zone of the face: eyes, nose, mouth. The name comes from the sense that the frame is squeezing the character. Sources don't fully agree on where the cut points fall: some put them just above the eyebrows and just below the mouth, others from mid-forehead down to the bottom of the chin. In Britain, a roughly equivalent size is usually called a big close-up.\n\nThe choker sits between the [[close-up]], which still holds the whole head and chin, and the [[extreme-close-up]], which keeps only a single detail such as an eye. The difference is more than a few centimeters: once the outline of the face is cut, the audience loses its sense of the shape of the head and is left reading expression alone. The face stops being a portrait of a person and becomes a surface of emotion.",
  purpose: [
    'Build pressure: the tightening frame forces the audience up against the character, which suits interrogation, confrontation and panic.',
    'Focus on the eyes: with forehead and chin gone, the eyes become the largest element in the frame, and every movement of the pupils reads.',
    'Create an escalating rhythm: a run of close-up, then choker, then extreme close-up of the eyes is a familiar way to wind a moment tighter before it breaks.',
    'Erase the outside world: the background all but disappears, and the character is left alone with their emotion.',
  ],
  whenToUse: [
    'The peak of a standoff, when both sides are staring each other down and no one has moved yet.',
    'Interrogations, confessions, the moment a character is pushed to the limit.',
    "A monologue or a live-sung number where all the weight rests on the actor's face.",
    'Subjective scenes of panic, physical pain or exhaustion.',
    'Avoid it for ordinary dialogue: the audience feels smothered without understanding why.',
  ],
  howTo: [
    'Place the top edge across the forehead or just above the eyebrows, the bottom edge just below the mouth or at the chin. Keep the eyes around the upper third line or close to center.',
    'A 100–135mm lens (Super 35) at about 1.5–2 m keeps the face undistorted and gives the actor room to breathe. For a feeling of intrusion, use an 18–25mm wide-angle right up against the face.',
    "Check the lens's minimum focus distance before the shoot day; if the camera has to be close, use a macro lens or a diopter.",
    'Stop down to T2.8–T4: at this distance T2 leaves only a few centimeters of depth of field, so the eyes are sharp while the tip of the nose is already soft.',
    "Mark the actor's head position and ask them to stay relatively still; at this size even a tilt of the head is enough to throw off the frame.",
    'Light soft and even, and check makeup carefully: pores, sweat and tears all show clearly. Place a catchlight so the eyes stay alive.',
    'Plan the cutting rhythm in advance: put the choker after wider sizes so the audience feels the frame closing in.',
  ],
  pitfalls: [
    'Cropping the eyes or placing them too close to the top edge makes the frame look like a framing mistake. Keep the eyes around the upper third.',
    'Using it without a wider size to lead in: without that intermediate step, the choker looks like a badly framed close-up.',
    'A wide-angle lens too close to the face with no intent behind it makes the actor look grotesque. Pull the camera back and use a longer lens.',
    'The actor moves their head and focus keeps slipping. Rehearse the range of movement first, or loosen the frame slightly.',
  ],
  specs: [
    { label: 'Cut points', value: 'Mid-forehead or above the eyebrows to below the mouth or the chin' },
    { label: 'Lens', value: '100–135mm, or 18–25mm right up against the face' },
    { label: 'Distance', value: '1.5–2 m with a long lens' },
    { label: 'Aperture', value: 'T2.8–T4' },
  ],
  variants: [
    {
      name: 'Frontal choker',
      text: 'The face looks close to the lens axis, balanced in the frame. The audience is confronted head-on, as if being stared straight in the eye.',
    },
    {
      name: 'Off-axis choker',
      text: 'The character looks out of frame toward an opponent; usually shot as a pair in a standoff and intercut faster and faster.',
    },
    {
      name: 'Wide-angle choker',
      text: 'A short lens right up against the face, the face bulging at the center while the background still reads wide. Unsettling or comic, depending on the performance.',
    },
  ],
  examples: [
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      director: 'Sergio Leone',
      craft: 'Cinematography: Tonino Delli Colli',
      scene:
        'The three-way gunfight in Sad Hill cemetery. Leone cuts back and forth between the three faces, each frame tighter than the last, cropping forehead and chin, until only the eyes remain.',
      why: "The Techniscope widescreen frame lets a face cropped at forehead and chin still stretch across the screen. The tightening cutting pattern, together with Ennio Morricone's score, draws out the wait until the audience is nearly holding its breath.",
    },
    {
      film: 'Les Misérables',
      year: 2012,
      director: 'Tom Hooper',
      craft: 'Cinematography: Danny Cohen',
      scene: 'Fantine sings I Dreamed a Dream after falling to the bottom of society. Anne Hathaway sings live in what is nearly a single take, the frame hugging her face for the entire song.',
      why: "No scenery and no cut pulls the audience's attention away: there is only the face and the breaking voice. The tight frame turns a familiar song into a private monologue.",
    },
    {
      film: 'The Revenant',
      year: 2015,
      director: 'Alejandro G. Iñárritu',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene:
        'After the bear attack, Hugh Glass drags himself through the snowy forest. The camera, on a wide-angle lens, moves in so close that his face fills nearly the whole frame, and at times his breath fogs the lens.',
      why: "A very wide lens right up against the face gives a tight frame while still showing the forest behind. The audience is denied a safe distance: the breath on the lens confirms that the camera is right there, inside the character's pain.",
    },
    {
      film: 'The Lighthouse',
      year: 2019,
      director: 'Robert Eggers',
      craft: 'Cinematography: Jarin Blaschke',
      scene:
        "During a meal, Thomas Wake flies into a rage at Winslow and pours out a long curse in the name of the sea god Triton. The camera slowly pushes in until Willem Dafoe's face fills the nearly square frame.",
      why: "The 1.19:1 frame is already narrow; once the face is cropped tight, Dafoe seems to take over the whole screen, and the audience is put in Winslow's seat, sitting across from him with no way out.",
    },
  ],
  history:
    "The choker has no clear moment of birth. It is the result of the close-up gradually moving in on the face since the silent era. In The Passion of Joan of Arc (1928), Dreyer used many face shots so tight that the frame edge cut across the top of the head, while [[classical-hollywood|classical Hollywood]] usually kept its stars' heads whole in the frame, with the conventional room above the hair.\n\nThe term choker emerged in English-language set jargon, and manuals placed it as a step between the close-up and the extreme close-up. The widescreen films of the 1960s gave the choker a new shape: in a Techniscope or Panavision frame, a face cut at forehead and chin becomes a long horizontal band. [[sergio-leone|Sergio Leone]] made this kind of frame a signature of his Italian westerns, alternating it with extreme close-ups of the eyes.\n\nFrom the 1990s on, light cameras and close-focusing wide-angle lenses made it possible to put the camera right up against an actor's face. The choker was no longer just a close-up shot on a telephoto from a distance: cinematographers such as [[emmanuel-lubezki|Emmanuel Lubezki]] used very wide lenses at close range to squeeze the face while keeping the setting behind it. The small screens of television and phones also helped make the forehead-cropping frame a familiar image.",
  milestones: [
    { year: '1928', text: 'The Passion of Joan of Arc uses many face shots so tight that the frame edge cuts across the top of the head.' },
    { year: '1966', text: 'The Good, the Bad and the Ugly ends with a gunfight built from a series of faces tightening down to extreme close-ups of the eyes.' },
    { year: '2012', text: "Les Misérables shoots its live-sung numbers with the frame hugging the actors' faces." },
    { year: '2015', text: "The Revenant uses wide-angle lenses right up against the actor's face, taking the choker out of the telephoto convention." },
  ],
  artistry:
    "The choker is the shot size of controlled extremity. It works because it breaks the headroom convention audiences have absorbed from the close-up, so every time it appears, the viewer feels something has just tightened. In Leone's hands, the choker is a beat in the musical score of the cutting: it is not any single frame but the escalation from close-up to choker to extreme close-up that generates the tension.\n\nIts limits are just as clear: overuse it and the audience becomes tired and disoriented, no longer knowing where the character is or whom they are looking at. Some critics faulted Les Misérables precisely for holding the frame too tight for too long, which made the songs visually monotonous. The choker works best when saved for one or two climactic moments and led into with wider sizes.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 2, cost: 1 },
  moods: ['tension', 'intimacy', 'vulnerability'],
  related: [
    { id: 'close-up', note: 'One step wider: the whole head and chin remain, and the outline of the face is intact.' },
    { id: 'extreme-close-up', note: 'Tighter: only a single detail such as the eyes or the mouth remains.' },
    { id: 'medium-close-up', note: 'Often comes before the choker in a tightening progression of shot sizes.' },
    { id: 'wide-angle-lens', note: 'A wide-angle lens right up against the face creates a distorted, claustrophobic variant of the choker.' },
    { id: 'telephoto-lens', note: 'The traditional approach: a long lens from a distance keeps the face undistorted.' },
    { id: 'headroom-lead-room', note: 'The choker deliberately breaks the headroom convention.' },
  ],
  references: [
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Chapters on the close-up, the extreme close-up and conventions for framing the face.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Close-up', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Close-up' },
  ],
} satisfies Technique;
