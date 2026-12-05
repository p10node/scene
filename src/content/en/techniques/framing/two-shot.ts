import type { Technique } from '../../../types';

export default {
  id: 'two-shot',
  category: 'framing',
  name: 'Two Shot',
  nameVi: 'Cảnh đôi',
  abbr: '2S',
  aliases: ['2-shot', 'Two-shot', 'Fifty-fifty', 'Plan à deux'],
  tagline: 'Two people in one frame: the distance between them tells the story before either one speaks.',
  definition:
    'A two shot is a frame containing two characters of roughly equal weight, both with readable faces or body language. The shot size can range from full figure to close-up, but the most common is a [[medium-shot]] from the waist up. The two people can face each other in profile (the fifty-fifty), stand side by side looking in the same direction, or be layered front and back in depth.\n\nWhat sets it apart from the [[over-the-shoulder]] shot is that both characters are subjects; neither serves merely as foreground. Unlike a pair of [[single-shot|singles]] cut back and forth, the two shot preserves the real space and time between two people: the audience sees the line and the reaction at once, sees who leans toward whom, who pulls back, and whether the gap between them is wide or narrow.',
  purpose: [
    'Showing a relationship rather than describing it: the distance, relative height and angle of the shoulders of two people in the same frame are direct information about feeling and power.',
    'Holding action and reaction together: the audience chooses whom to watch, without a cut dictating it, so the scene feels as if it is truly happening.',
    'Honoring the rhythm of a double act: rapid-fire dialogue, interruptions and overlapping lines in comedy only come alive when two actors perform together in the same take.',
    'Creating connection or claustrophobia: two people locked in the same frame can be a couple, or two people who cannot escape each other.',
    'Economy: one good two shot can replace two singles and most of the master, reducing camera moves.',
  ],
  whenToUse: [
    'Scenes where the relationship between two people is the subject: a declaration of love, a breakup, a negotiation, two traveling companions.',
    'Comedy and rapid-fire banter, where the rhythm lives in the performance rather than in the edit.',
    'Walking or driving scenes: two people looking ahead together, the camera tracking backward or mounted on the hood.',
    'The moment after a climax, when the two characters need to stay together in silence.',
    'Avoid it when one of the two faces needs to be read very closely; cut to a single then.',
  ],
  howTo: [
    'Decide the shape of the relationship first: facing each other in profile (confrontation or intimacy), side by side (companionship), or layered front and back (one hiding their face from the other but not from the audience).',
    'Choose a 35–50mm lens (Super 35) for a medium two shot at 2–3 m. An 85–135mm telephoto set back 5–8 m compresses the two people together; a 24–28mm lens placed close widens the distance between them.',
    'Set the camera between chest and eye height. If the two actors differ greatly in height, have the taller one sit or lean, or put the shorter one on an apple box.',
    'When the two faces are at different depths, stop down to T4–T5.6 or angle the camera so both fall within the depth of field; otherwise, deliberately choose who is sharp and rack focus with the dialogue.',
    'Open the actors toward the camera: rather than facing each other squarely, each turns out about 30–45 degrees so both eyes are visible.',
    "Choreograph movement within the frame: who steps forward, who steps back, who turns away on which line. A long two shot needs internal change so it doesn't go static.",
    'Low on budget and time: shoot the two shot as a short master, then add singles only for the most important moment.',
  ],
  pitfalls: [
    'Two people standing in line, face to face, so the audience sees only two ears. Open the actors up or move the camera toward the more important person.',
    "Too much empty space between the two in a 2.39:1 frame makes the viewer's eyes bounce back and forth like watching tennis; bring them closer or layer them in depth.",
    'One person sharp and the other unintentionally soft because the aperture is wide open. Check depth of field on the monitor at the actual shooting focal length.',
    'Holding the two shot too long at a moment that calls for a close-up dilutes the emotion. Know when to cut in.',
    'Mismatches between the two shot and the singles in hand positions, glasses or head angles make intercutting impossible; a script supervisor needs to take continuous notes.',
  ],
  specs: [
    { label: 'Lens', value: '35–50mm for a medium shot; 85–135mm to compress the two people together' },
    { label: 'Camera distance', value: '2–3 m with a 35–50mm lens' },
    { label: 'Aperture', value: 'T4–T5.6 if the two faces are at different depths' },
    { label: 'Common shot sizes', value: 'Medium shot, cowboy shot, medium close-up' },
    { label: 'Aspect ratio', value: '1.85:1 and 2.39:1 suit two people side by side' },
  ],
  variants: [
    {
      name: 'Fifty-fifty',
      text: 'Two people face each other, the camera looking from the side so both are in profile, splitting the frame in half. Suited to confrontations, negotiations and kisses. The drawback is that only half of each face is visible.',
    },
    {
      name: 'Side-by-side two shot',
      text: 'Two people shoulder to shoulder, both facing the camera or looking into the distance. Common in cars, on benches, at bars, and in walking scenes with the camera tracking backward in front of them.',
    },
    {
      name: 'Layered two shot',
      text: 'One person close to the camera, the other behind, both facing the lens. The one in front cannot see the reaction of the one behind, but the audience sees both. Common in American soap operas, this setup is often called the two shot west.',
    },
    {
      name: 'Tight two shot',
      text: 'A close-up of two faces close together, usually on a long lens. Reserved for intimacy or menace at close range.',
    },
    {
      name: 'Developing two shot',
      text: 'It begins as a single or an over-the-shoulder, then one person steps into the frame or the camera moves to form a two shot without a cut.',
    },
  ],
  examples: [
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Cinematography: Arthur Edeson',
      scene: 'The farewell at the foggy airport: Rick and Ilsa stand close together in a tight two shot, the brims of their hats nearly touching, before the film cuts in to individual close-ups.',
      why: 'The two shot holds them together as a couple at the very moment they are about to part. When the film switches to singles, the audience feels the separation through the division of the frame itself.',
    },
    {
      film: 'Persona',
      year: 1966,
      director: 'Ingmar Bergman',
      craft: 'Cinematography: Sven Nykvist',
      scene: 'Alma and Elisabet appear in close two shots, one face in profile overlapping a face seen head-on, at times the two faces seeming to merge into one.',
      why: "Bergman and Nykvist use the two shot not to describe the relationship between two people but to erase the boundary between them, in keeping with the film's theme of merging identities.",
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: 'Cinematography: Robert Surtees',
      scene: 'The final scene: Benjamin and Elaine sit side by side on the back seat of a bus after fleeing the wedding. The camera holds the two shot as their smiles slowly fade.',
      why: "No cut, no dialogue. Because the two share a frame without looking at each other, the audience clearly sees them realizing at the same moment that they don't know what to do next.",
    },
    {
      film: 'Pulp Fiction',
      year: 1994,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Andrzej Sekuła',
      scene:
        'Jules and Vincent, in black suits, walk down an apartment building hallway chatting about foot massages before knocking on the door; the camera tracks backward in front of them and follows behind in long two shots.',
      why: 'The two hit men are introduced as a double act through their shared walking and talking rhythm. The two shot lets the small talk run unbroken, setting up a contrast with the violence to come.',
    },
    {
      film: 'Before Sunrise',
      year: 1995,
      director: 'Richard Linklater',
      craft: 'Cinematography: Lee Daniel',
      scene:
        'Jesse and Céline stand in the cramped listening booth of a Vienna record shop. Throughout the song, each steals glances at the other and looks away just as their eyes are about to meet.',
      why: 'The entire scene is a game of chasing glances that can only exist with both people in one uncut frame. Editing it as singles would kill that simultaneity.',
    },
    {
      film: 'Lost in Translation',
      year: 2003,
      director: 'Sofia Coppola',
      craft: 'Cinematography: Lance Acord',
      scene: 'Bob and Charlotte sit side by side at the bar of a Tokyo hotel, and later lie next to each other on a bed talking until they fall asleep.',
      why: 'Two lost people find each other, and the film expresses this by gradually letting them share the frame. The few dozen centimeters between them never quite close.',
    },
  ],
  history:
    "The two shot has existed since the camera stood motionless in front of a stage, but it became a named shot size when Hollywood's continuity editing broke space into pieces in the 1910s. French critics later called the frame that takes in a group of characters from the knees up, very common in Hollywood in the 1930s and 1940s, the plan américain. In [[classical-hollywood|classical Hollywood]], the two shot was the backbone of the dialogue scene: screwball comedies such as Howard Hawks's His Girl Friday (1940) let two stars fire overlapping lines at each other within the same frame.\n\nIn 1953, CinemaScope doubled the width of the frame. Single close-ups became awkward, while two shots and group shots fit perfectly, so the 1950s saw many dialogue scenes spread horizontally across the wide screen. Television developed its own variation for multi-camera series: two actors both facing the lens, one in front and one behind.\n\nFrom the 1980s, fast editing and the habit of shooting coverage in singles made the sustained two shot rarer in commercial film. It became a deliberate choice for directors who believe in performances played together: Richard Linklater with the Before trilogy, Jim Jarmusch, and the filmmakers of [[slow-cinema]].",
  milestones: [
    { year: '1910s', text: 'Continuity editing takes shape, and the two shot becomes the intermediate step between the wide frame and the close-up.' },
    { year: '1930s–1940s', text: 'Hollywood makes heavy use of the knees-up group frame, which French critics call the plan américain.' },
    { year: '1940', text: "Howard Hawks's His Girl Friday shows that high-speed overlapping dialogue lives on the two shot." },
    { year: '1953', text: 'CinemaScope debuts, and the wide frame encourages placing two people side by side rather than cutting in close.' },
    { year: '1966', text: 'Persona turns the close two shot into an image of two selves merging.' },
    { year: '1995', text: 'Before Sunrise opens a trilogy built almost entirely on long two shots.' },
  ],
  artistry:
    "André Bazin championed frames that preserve the continuity of space and let the audience choose where to look, and the two shot is the humblest form of that ideal. A good two shot contains both action and reaction, which makes it more honest than cutting: actors cannot be rescued in the editing room, and the chemistry has to be real in front of the lens. That is why directors who prize performance, from Hawks to Linklater, all rely on it.\n\nThe two shot's limit is that it divides attention equally. When the story needs to side firmly with one person, the two shot becomes noncommittal. It also slides easily into laziness: two people on a sofa, the camera planted right in front of them, no one moving. The two shots that stay in memory always have a clear visual idea, such as Bergman's overlapping faces or Mike Nichols's bus seat, where the arrangement of two bodies in the frame is exactly what the film wants to say.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['intimacy', 'romance', 'comedy', 'tension', 'realism'],
  related: [
    { id: 'single-shot', note: 'Singles separate each person; the two shot keeps them in a shared space. Switching between the two is the simplest way to say the relationship has just changed.' },
    { id: 'over-the-shoulder', note: 'Also has two people in frame, but one is merely a foreground figure with their back turned; the two shot treats both as subjects.' },
    { id: 'group-shot', note: 'Add a third person and it becomes a three-shot, the composition problem shifting from a line to a triangle.' },
    { id: 'shot-reverse-shot', note: 'The alternative to the two shot in dialogue scenes: splitting the two people into separate frames and cutting back and forth.' },
    { id: 'master-shot', note: 'In a scene with only two characters, a wide two shot often doubles as the master.' },
    { id: 'profile-shot', note: 'The fifty-fifty two shot is really two opposing profiles.' },
    { id: 'depth-staging', note: 'The layered front-and-back two shot is a form of staging in depth.' },
  ],
  references: [
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'A system of staging patterns for two characters.' },
    { title: "The Five C's of Cinematography", author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Arguments for preserving space rather than fragmenting it through editing.' },
    { title: 'Two shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Two_shot' },
  ],
} satisfies Technique;
