import type { Technique } from '../../../types';

export default {
  id: 'static-shot',
  category: 'movement',
  name: 'Static Shot',
  nameVi: 'Máy tĩnh',
  aliases: ['Fixed shot', 'Locked-off shot', 'Lock-off', 'Plan fixe'],
  tagline: 'The camera is locked down on its legs and the frame edges never budge: every movement belongs to the people and things inside it.',
  definition:
    "A static shot is one in which the camera does not pan, does not tilt, does not travel and does not change focal length for the entire duration of the shot. It sits on a tripod with the head locked on both axes, or on a hi-hat or a sandbag. The frame becomes a fixed window: characters enter, exit, come closer or move away, while the four edges of the frame stay put.\n\nIt differs from [[handheld]] in having none of the operator's breathing, and it differs from tripod work that still pans slightly to reframe on the actors. A true static shot does not correct the frame: if a character walks out, the frame lets them go. The strictest form is the lock-off, where the camera is fixed so rigidly that two separate takes overlay each other pixel for pixel for visual effects work.",
  purpose: [
    "Focus attention on performance and composition: when the frame never changes, the viewer's eye goes looking for the smallest change inside it, and a glance or a hand set down on a table becomes an event.",
    'Establish an objective vantage point: the camera does not react, comment or chase anyone, so the audience feels like a witness rather than someone being led.',
    'Compress emotion: a frame that refuses to follow a character, or refuses to cut away, holds the viewer inside the situation, exactly as the character is trapped in it.',
    'Set up movement by contrast: once a film has held the camera still long enough, a single push-in or a single handheld shot carries the weight of an upheaval.',
    'Feed deadpan comedy: a motionless frame lets the gag play out on its own in the background or at the edge of frame, with no camera pointing at it.',
  ],
  whenToUse: [
    'Dialogue scenes whose weight lies in the words and the faces, with no need for the camera to add emphasis.',
    'Scenes of repeated routine, labor or waiting, when you want the audience to feel time passing.',
    'Scenes of violence or grief where you do not want to give the audience an escape through a cut or a pan away.',
    'VFX plates: doubling an actor, removing objects, compositing time-lapse, any case that needs two takes to match the frame exactly.',
    'Avoid it when nothing moves inside the frame and the blocking is thin: a static camera then becomes nothing more than filmed theater.',
  ],
  howTo: [
    "Choose camera position and height before you think about the lens. Standing eye level is 1.5–1.6 m; drop to 0.6–0.9 m if the characters sit on the floor or you want Ozu's low frame.",
    'Use a 35–50mm lens (Super 35 sensor) for a neutral frame with little distortion. Level the camera with the bubble and check the horizon and the vertical lines of the architecture carefully, because a static frame magnifies every tilt.',
    'Lock both pan and tilt, tighten the leg locks and hang a 5–7 kg sandbag from the center column. On a wooden floor, put the tripod on its own board and keep everyone from stepping near the camera during the take.',
    'Block in depth: lay out foreground, midground, background and entrances and exits at both frame edges, doors and corridors. Stop down to T5.6–T8 if you want every layer sharp.',
    'Let the actors set the rhythm instead of the camera: have the action begin and end entirely inside the frame, and hold 3–5 extra seconds after a character leaves so the edit has room to breathe.',
    'Expand the space with off-screen sound: footsteps, a door, voices drifting in tell the audience the world goes on beyond the four edges of the frame.',
    'For a VFX lock-off: set focus, exposure and white balance manually, trigger the camera with a remote and do not touch it between takes.',
    'On a budget: rest the camera on a rice sack or sandbag on the ground or a tabletop; a phone on a tripod with AE/AF locked is enough for a clean static frame.',
  ],
  pitfalls: [
    'Dead frame: no internal movement, no change in light or sound, and the shot becomes an extended still photo. Always ask what changes in the frame between the first second and the last.',
    'Small vibrations show more than in any other kind of shot: a springy wooden floor, wind hitting a long lens, a finger on the record button. Use sandbags, wind blocks and a remote trigger.',
    'A horizon one degree off: the audience has dozens of seconds to study the frame, so a leveling error has nowhere to hide.',
    'Reflexive reframing: the operator pans slightly when an actor misses a mark, which breaks the feeling of a fixed window. Lock the head hard, and if something needs fixing, fix the blocking, not the frame.',
    'Mistaking stillness for laziness: leaving the camera in one place because there was no time to think of another angle. A static shot usually demands more elaborate staging, not less.',
  ],
  specs: [
    { label: 'Equipment', value: 'Tripod, hi-hat or sandbag; head locked on both pan and tilt' },
    { label: 'Lens', value: '35–50mm for a neutral frame; T5.6–T8 when staging in depth' },
    { label: 'Camera height', value: '1.5–1.6 m for standing eye level; 0.6–0.9 m for characters seated on the floor' },
    { label: 'Duration', value: 'From a few seconds to tens of minutes for a single shot' },
    { label: 'Camera crew', value: 'One operator is enough' },
  ],
  variants: [
    {
      name: 'Lock-off',
      text: 'The camera is locked down absolutely so multiple takes match frame for frame. Used for one actor playing two roles, wire removal, and compositing time-lapse with live action.',
    },
    {
      name: 'Tableau',
      text: 'A frontal wide shot in which an entire scene plays out inside one frame like a living painting. Roy Andersson builds every scene of his films as a tableau shot on a soundstage.',
    },
    {
      name: 'Tatami shot',
      text: 'A static camera placed very low, at the eye level of someone seated on a tatami mat, closely tied to Ozu. The low frame turns ceilings and sliding door frames into layers of nested frames.',
    },
    {
      name: 'Surveillance camera',
      text: "A static frame that plays the role of a security camera or a home video camera on a tripod. The camera's indifference forces the audience to scan every corner of the frame for danger.",
    },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujiro Ozu',
      craft: 'Cinematography: Yuharu Atsuta',
      scene:
        'The elderly Hirayamas sit side by side on the seawall at Atami, looking out at the sea, and decide to go home early. The camera sits low and stays still, behind them and then in front of them; when the wife stands and stumbles, the frame does not move.',
      why: "The camera does not underline the sign of illness, so the moment passes as lightly as it would in life and only grows heavy later. The composure of the frame is the film's own attitude toward old age and loss.",
    },
    {
      film: 'Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles',
      year: 1975,
      director: 'Chantal Akerman',
      craft: 'Cinematography: Babette Mangolte',
      scene:
        'Jeanne peels potatoes, kneads meat and washes dishes in her small kitchen. The camera sits frontally at hip height and records each task in full, in real time; when she leaves the room and switches off the light, the frame stays with the dark kitchen.',
      why: "The static frame gives domestic labor the length and gravity that cinema usually reserves for action scenes. Because everything repeats exactly, the audience notices at once when Jeanne's order starts to slip by a beat.",
    },
    {
      film: 'Caché',
      year: 2005,
      director: 'Michael Haneke',
      craft: 'Cinematography: Christian Berger',
      scene:
        'The film opens on a static wide shot of a house on a Paris street that runs for several minutes under the credits. Then voices discuss it and the image fast-forwards: the audience is watching a tape shot secretly by a stranger.',
      why: 'Haneke turns the neutrality of the static frame into a threat. From then on, whenever the camera stays still, the audience no longer knows whether it is watching the film or watching through the eyes of a stalker.',
    },
    {
      film: 'Hunger',
      year: 2008,
      director: 'Steve McQueen',
      craft: 'Cinematography: Sean Bobbitt',
      scene:
        'Bobby Sands and Father Moran sit across a table from each other in the prison visiting room, arguing about the hunger strike. The camera frames the two in profile and holds still for about seventeen minutes without a single cut.',
      why: 'After a first half that is nearly wordless, the static frame forces the audience to hear the whole debate as if sitting in the room. With no editing to lean toward either side, the two arguments are weighed evenly.',
    },
    {
      film: 'Paranormal Activity',
      year: 2007,
      director: 'Oren Peli',
      scene:
        'A home video camera on a tripod in the corner of the bedroom records Katie and Micah sleeping through the night, a timecode running in the corner of the frame. The door on the left moves a few centimeters on its own, then swings back.',
      why: 'A frame that stays the same night after night teaches the audience the room by heart, so even a tiny change is frightening. Here the static camera is both cheap and a plausible story reason for every image in the film.',
    },
  ],
  history:
    "Cinema was born with a static camera. The Lumière brothers' Cinématographe of 1895 sat on a tripod and was hand-cranked, and each film was a single fixed frame less than a minute long, like Workers Leaving the Lumière Factory. Georges Méliès kept the camera where a spectator would sit in the middle of a theater, facing the stage head-on, and built A Trip to the Moon (1902) out of tableaux of that kind.\n\nAs the camera began to move over the next two decades, the static frame went from default to choice. In the late 1920s, sound film shut noisy cameras inside soundproof booths, and the frame froze again until more compact blimps arrived.\n\nAfter the war, [[yasujiro-ozu|Yasujiro Ozu]] all but abandoned camera movement in his late films and turned stillness into a style. Andy Warhol took it to the extreme with Empire (1964), more than eight hours looking at the Empire State Building. Chantal Akerman used the static frame to film domestic labor in 1975, paving the way for the [[slow-cinema|slow cinema]] of Tsai Ming-liang and Roy Andersson. In the digital era the static camera gained two more lives: lock-off plates for visual effects and the surveillance camera look of found footage.",
  milestones: [
    { year: '1895', text: 'The Lumière brothers screen the first films, each a single static frame shot from a tripod.' },
    { year: '1902', text: "Méliès's A Trip to the Moon tells its story in a series of frontal tableaux, the camera placed where a theater audience would sit." },
    { year: 'late 1920s', text: 'Sound film locks cameras inside soundproof booths, and camera movement almost disappears for a time.' },
    { year: '1953', text: 'Tokyo Story: Ozu builds nearly the entire film from low static frames, with only one or two camera moves.' },
    { year: '1964', text: 'Andy Warhol shoots Empire, a static frame of the Empire State Building lasting more than eight hours of screen time.' },
    { year: '1975', text: "Chantal Akerman's Jeanne Dielman uses frontal static frames to film housework in real time." },
    { year: '2007', text: 'Paranormal Activity turns a home video camera standing still in a bedroom into a low-budget fear machine.' },
  ],
  artistry:
    'The static shot is the cheapest technique and also the one that most exposes craft, because it has nothing left to hide behind: composition, lighting, blocking and performance have to stand on their own. Its value lies in the trust it places in the audience, letting them choose where to look within the frame, which David Bordwell calls the art of staging. Ozu, Akerman, Haneke and Roy Andersson all show that the stiller the frame, the louder the small details ring.\n\nIts limit is how easily it hardens into formula. Many later art films borrow the long static frame as a badge of seriousness without enough substance to fill the running time, and audiences sense that emptiness very quickly. The static shot works best when it is a decision with a reason: holding still because the character cannot go anywhere, because the storyteller does not want to intervene, or because what is about to happen needs a calm enough frame to shock.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['calm', 'objectivity', 'realism', 'isolation', 'melancholy'],
  related: [
    { id: 'pan', note: 'The first step away from the static shot: the tripod stays put but the head turns horizontally to change the frame.' },
    { id: 'handheld', note: "The opposite feeling: the frame always trembles slightly with the operator's body, subjective and unstable." },
    { id: 'long-take', note: 'A frequent pairing: a static frame held a long time without cutting is the foundation of slow cinema.' },
    { id: 'depth-staging', note: "With the camera still, depth and the actors' paths have to do the work that camera movement would otherwise do." },
    { id: 'master-shot', note: 'The master is often a wide static frame covering the whole scene, shot before moving into tighter sizes.' },
    { id: 'planimetric-composition', note: 'The flat, frontal composition often found in the static frames of Wes Anderson and Roy Andersson.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Ozu and the Poetics of Cinema', author: 'David Bordwell', year: 1988, kind: 'book', note: "Detailed analysis of Ozu's low camera position and static frames." },
    { title: 'Shot (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shot_(filmmaking)' },
  ],
} satisfies Technique;
