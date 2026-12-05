import type { Technique } from '../../../types';

export default {
  id: 'rack-focus',
  category: 'lens',
  name: 'Rack Focus',
  nameVi: 'Chuyển nét',
  aliases: ['Focus pull', 'Pull focus', 'Racking focus'],
  tagline: "Within a single shot, the plane of focus slides from one thing to another: what was sharp goes soft, what was soft comes into view, and the audience's attention follows.",
  definition:
    "A rack focus changes the point of focus during the shot to move sharpness from one layer of space to another, for example from a face in the foreground to someone who has just entered in the background. The camera does not need to move and there is no cut; only the lens's focus ring turns. The effect is clearly visible only when the focus zone is thin enough, which is why it goes hand in hand with [[shallow-focus|shallow focus]].\n\nOn set, “pulling focus” is the general term for any focus adjustment during a take, handled by the focus puller (first assistant camera). Two jobs need to be distinguished: follow focus keeps a moving subject sharp without the audience noticing; rack focus deliberately shifts focus to a different subject, and the audience is meant to notice. In storytelling terms it is the equivalent of a cut that keeps the frame and time intact.",
  purpose: [
    'Shifting attention without cutting: the audience is led from A to B within one frame, and the spatial relationship between the two is preserved.',
    'Revelation: something has been in the frame from the start but blurred, and when it comes into focus the meaning of the scene changes.',
    'Linking cause and effect: from the hand putting down a letter to the face of the reader, from the gun to the person in its sights.',
    'Expressing realization: focus drifts slowly to a face just as the character understands something, as if the thought itself were taking shape.',
    'Simulating subjective vision: the image is blurred and then gradually clears as the character comes to, puts on glasses or tries to place a face.',
  ],
  whenToUse: [
    'Two characters at different distances in one frame, one reacting to the words or actions of the other.',
    'When you want to reveal a person or object in the background that the character in the foreground is not yet aware of.',
    'Inserts linking a detail to the person concerned when a cut would break the rhythm.',
    'Long takes that need to shift emphasis several times instead of cutting.',
    'Avoid racking back and forth like ping-pong between two people in dialogue: every focus shift is a point of emphasis, and constant emphasis becomes a tic.',
  ],
  howTo: [
    'Create a thin enough focus zone: 50mm or longer on full frame, T1.4–T2.8, and the two subjects at least 1.5–2 m apart along the lens axis. If both are nearly in focus, nobody will see the rack.',
    'Compose so the two subjects do not block each other and are both in frame from the start: one on the left third, one on the right third, or one low and one high.',
    "Measure and mark: use a tape measure or laser rangefinder to get the distance to each subject, mark both points on the follow focus disc with a marker, and tape the actors' positions on the floor.",
    'Choose the speed for the meaning of the scene: a fast rack over 4–8 frames for a jolt or a comic beat; a slow rack over 2–4 seconds for a realization that sinks in.',
    'Tie the rack to a cue: a line, a turn of the head, a sound off screen. A motivated rack focus is invisible; an unmotivated one shows up as a technical maneuver.',
    'Choose lenses that breathe little: many stills lenses change their field of view when focusing, so the frame swells and shrinks. Cinema lenses have long focus throws of about 270–300 degrees and are designed to reduce this.',
    'Rehearse with the actors at least two or three times so the focus puller learns the rhythm; shoot an extra safety take stopped down by one stop.',
    'On a budget: a mechanical follow focus on rails, or turn the focus ring yourself with two tape marks as references; on mirrorless cameras, tap the screen to let the camera rack focus at a preset speed.',
  ],
  pitfalls: [
    'Overshooting the mark and pulling back: “hunting” focus exposes the move. Mark accurately and rehearse enough.',
    'Actors drifting off their marks so the measured focus distances are no longer correct.',
    'A lens that breathes heavily makes the frame seem to zoom slightly with every rack, which is distracting.',
    'Racking focus with no reason in the scene, just to make the image “move”: the audience feels manipulated.',
    'A focus zone that is too deep because of a small aperture or a wide lens: the focus ring turns but the image barely changes.',
  ],
  specs: [
    { label: 'Lens', value: '50–135mm full frame, long focus throw, minimal breathing' },
    { label: 'Aperture', value: 'T1.4–T2.8' },
    { label: 'Distance between layers', value: 'At least 1.5–2 m along the lens axis' },
    { label: 'Rack speed', value: 'Fast: 4–8 frames; slow: 2–4 seconds' },
    { label: 'Equipment', value: 'Mechanical or wireless follow focus, tape measure, dedicated monitor' },
    { label: 'Crew', value: 'Focus puller (first assistant camera)' },
  ],
  variants: [
    {
      name: 'Snap focus',
      text: 'Focus jumps to the new subject in a few frames, the equivalent of a cut. Suits surprise, action and comedy.',
    },
    {
      name: 'Slow rack',
      text: 'Focus drifts over several seconds, with both subjects soft midway. Suits realization, memory and quiet scenes.',
    },
    {
      name: 'Walking into focus',
      text: 'The focus point stays fixed while the subject moves out of the blur until they are sharp. The same revealing effect, performed by the actor instead of the focus puller.',
    },
    {
      name: 'Subjective focus',
      text: "The whole frame blurs and then gradually sharpens, or the reverse, to simulate the character's eyes: waking up, putting on glasses, passing out.",
    },
    {
      name: 'Documentary-style hunting focus',
      text: 'Focus deliberately lags a beat, slipping past before catching the subject, like a documentary operator reacting to events. Common in action films and even in effects shots since the 2000s.',
    },
  ],
  examples: [
    {
      film: 'The Ipcress File',
      year: 1965,
      director: 'Sidney J. Furie',
      craft: 'Cinematography: Otto Heller',
      scene:
        'The opening: Harry Palmer wakes up to his alarm clock. The room, seen through his eyes, is completely blurred until he reaches for his thick glasses and puts them on, and everything snaps into focus.',
      why: 'A single subjective focus shift introduces the character more economically than any dialogue: this is a short-sighted, ordinary spy, the opposite of the James Bond model of the same years.',
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: 'Cinematography: Robert Surtees',
      scene:
        'Elaine turns to see Mrs. Robinson standing soaked in the bedroom doorway and understands that the woman Benjamin slept with is her own mother. Her face is blurred, then very slowly comes into focus.',
      why: 'Nichols stretches the rack to exactly the time it takes a terrible thought to form. The audience watches the realization happening on her face, piece by piece.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      director: 'Sergio Leone',
      craft: 'Cinematography: Tonino Delli Colli',
      scene:
        'Each time Harmonica faces Frank, a memory intrudes: a blurred figure walking toward the camera in the desert sun. Only in the final duel does the figure come into focus as the young Frank.',
      why: 'Leone uses focus as the structure of the whole film: a blurred memory grows clearer with each repetition, and the moment it is fully sharp is the moment the secret behind the feud is answered.',
    },
    {
      film: 'Children of Men',
      year: 2006,
      director: 'Alfonso Cuarón',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene:
        'The long take inside the car: the camera turns among five people joking around, then a burning car rolls out to block the road, a mob rushes in, motorcycles close in and Julian is shot.',
      why: 'There are no cuts, so shifting focus between the faces in the car and the danger beyond the windshield does the work of editing, keeping the audience trapped in the car with the characters.',
    },
    {
      film: 'Decision to Leave',
      year: 2022,
      director: 'Park Chan-wook',
      craft: 'Cinematography: Kim Ji-yong',
      scene:
        'Detective Hae-jun interrogates Seo-rae, the Chinese widow whose husband fell from a cliff, in an interview room with a one-way mirror. The camera sees one side of their faces directly and the other in reflection; focus shifts repeatedly between the real faces and their mirror images. The second interrogation runs from afternoon into evening, and cinematographer Kim Ji-yong has said it is both an interrogation and something like a date.',
      why: 'Park Chan-wook has explained that when you play with focus, the scene becomes a game: who is telling the truth, and when. Kim Ji-yong shot most of the film at around T4 so the background never fully dissolves, which lets each rack shift emphasis while keeping both layers of the image. The technique turns a long dialogue scene into a tug-of-war between suspicion and attraction.',
    },
  ],
  history:
    'Adjusting focus during a take dates back to the silent era, but mainly to keep moving actors sharp. Most studio cameras of the time did not let the operator see through the lens while the film was running, so assistants worked with tape measures and marks, and deliberately shifting focus between two subjects was risky. When two layers of a scene needed to be present, classical filmmakers chose [[deep-focus|deep focus]] or staging tricks: [[alfred-hitchcock|Hitchcock]] had oversized props built, such as the hand holding a gun in Spellbound (1945), so that foreground and background would both be sharp.\n\nRack focus became a common device in the 1960s. Through-the-lens reflex viewing, pioneered by the Arriflex 35 in 1937, spread to feature filmmaking; zoom and telephoto lenses with thin focus zones became fashionable. On a long lens, racking focus was the cheapest, fastest way to shift emphasis, and films such as The Graduate (1967) made it a stylistic signature of the period, to the point that it was later seen as a cliché.\n\nFrom the 1990s, wireless lens control systems let the focus puller step away from the camera and pull focus from a monitor. More recently, eye and face autofocus, distance sensors and phone video modes that let you choose a new focus point after shooting have put a manual craft skill in the hands of everyday users.',
  milestones: [
    { year: '1937', text: 'The Arriflex 35 arrives with a spinning mirror shutter, letting the operator see and check focus through the taking lens while shooting.' },
    { year: '1945', text: 'Spellbound: Hitchcock uses an oversized hand-and-gun prop so foreground and background are both sharp, a way around the focusing limits of the time.' },
    { year: '1960s', text: 'Zoom lenses, telephoto lenses and reflex viewfinders make rack focus a fashionable device in Europe and Hollywood.' },
    { year: '1967', text: "The Graduate: the slow rack onto Elaine's face becomes the most widely taught example." },
    { year: '1990s', text: 'Wireless lens control becomes common, and focus pullers work remotely from a monitor.' },
    { year: '2021', text: 'Phones get a video mode that racks focus automatically and lets you change the focus point in post.' },
  ],
  artistry:
    'Rack focus is one of the few ways to edit inside the frame. It does the job of a cut, changing the object of attention, but without breaking space and time, so it keeps what editing loses: the two things are still in the same place at the same moment, and the relationship between them is real. That is why it is strongest when that relationship is the content: the watched and the watcher, the lie and the listener, memory and the present.\n\nIts limitation is its obviousness. Unlike deep focus, it does not let the audience search for themselves; it turns their heads for them. Racking back and forth on every line of dialogue has been dismissed as lazy editing in disguise. Formally rigorous directors such as [[yasujiro-ozu|Ozu]] almost never used it. The examples that stay in memory share one thing: the speed of the rack carries meaning. The slow rack in The Graduate does not show us Elaine; it shows us the time it takes for a truth to sink into a person.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['revelation', 'tension', 'intimacy', 'subjectivity', 'mystery'],
  related: [
    { id: 'shallow-focus', note: 'A precondition: the focus zone has to be thin for a rack to be visible.' },
    { id: 'deep-focus', note: 'The opposite choice: keep every layer sharp and let the audience shift their own attention.' },
    { id: 'split-diopter', note: 'Puts two layers in focus at once instead of one after the other; often weighed alongside a rack focus.' },
    { id: 'standard-cut', note: 'A rack focus does the work of a cut between two subjects while keeping the frame and time intact.' },
    { id: 'reveal-shot', note: 'Racking focus is one of the cheapest ways to reveal: what needs revealing is already in the frame.' },
    { id: 'telephoto-lens', note: 'Long lenses thin the focus zone, making a rack clearer and more dramatic.' },
    { id: 'long-take', note: 'In a long take, racking focus replaces cutting as a way to shift emphasis.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book', note: 'The section on racking focus and depth of field.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Tracks how much rack focus was used decade by decade.' },
    { title: 'Racking focus', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Racking_focus' },
  ],
} satisfies Technique;
