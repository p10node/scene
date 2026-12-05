import type { Technique } from '../../../types';

export default {
  id: 'snorricam',
  category: 'movement',
  name: 'SnorriCam',
  nameVi: 'Máy gắn người (SnorriCam)',
  aliases: ['Body mount', 'Bodymount', 'Body rig', 'Chest-mounted camera'],
  tagline: "The character's face stays fixed in the middle of the frame while the whole world lurches and reels around them.",
  definition:
    "A SnorriCam is a way of mounting the camera directly on the actor's body with a rigid frame strapped around the chest or hips, the lens pointing back at their face. Because the camera moves with the body, the character stays almost motionless at the center of the frame, head and shoulders holding their position, while the background behind tilts, sways and slides with every step and turn.\n\nUnlike [[handheld]] or [[steadicam]], where an operator follows the actor and the distance between them keeps shifting, the SnorriCam locks the relationship between camera and character. Unlike a [[point-of-view]] shot that looks out at the world through the character's eyes, the SnorriCam looks at the character. The result is an image that is both objective (we see the character's face) and subjective (we feel their body moving), usually associated with drunkenness, drugs and panic.",
  purpose: [
    'Externalize a loss of control: the world spinning around a motionless face suggests intoxication, a drug high, vertigo or shock.',
    "Lock the audience inside the character's body: with no observing distance left, viewers are tied to their stride and their breathing.",
    'Detach the character from their surroundings: they are in the middle of the world without belonging to it, and everything around them blurs and loses meaning.',
    'Create a sense of paranoia: the crowd sliding past behind them reads as a threat, and the character seems hunted or lost.',
  ],
  whenToUse: [
    'Scenes where a character is drunk, high, or just about to pass out.',
    'Scenes of panic, flight, or walking through a crowd with the feeling of being watched.',
    'A moment of psychological crisis that the audience needs to feel physically rather than observe from outside.',
    'Keep it short, around 10–40 seconds; longer shots become tiring and expose the technique.',
    'Avoid it for scenes where the character needs to interact naturally with others; the rig restricts the arms and torso.',
  ],
  howTo: [
    "Choose a rig: a chest or hip frame in aluminum or carbon tube, with straps fixing it firmly to the actor's torso. You can rent a dedicated system such as the Doggicam Bodymount or build your own from aluminum tube and harness straps.",
    'Use a light camera, under 2–3 kg (a small cinema camera, a mirrorless or an action camera), so the actor can carry it and the rig does not sag or vibrate on its own.',
    'Use a wide 14–24mm lens placed 0.5–1 m from the face. A wide lens holds both the face and the setting and accentuates the distortion.',
    "Set focus on the actor's face and stop down to T4–T5.6 so the background stays readable; the distance never changes, so no focus pulling is needed.",
    'Hide the rig: frame from the chest up so the support arm stays out of shot, or paint it out in post. Dress the actor in a heavy jacket to cover the straps.',
    'Direct the actor: they have to perform with a strange heavy mass on their body and will walk more slowly than usual; give them a few run-throughs to get used to it.',
    'Safety: have someone walk alongside to steady the actor if they run or fall, and make sure power and video cables do not catch their feet.',
  ],
  pitfalls: [
    "Using it as a decorative trick unrelated to the character's state; the SnorriCam is so recognizable that it becomes a cliché very quickly.",
    "A loosely mounted rig vibrates on its own, making the character's face shake too and destroying the “still face” effect.",
    'Actors stiffening up because the rig is heavy; choose the lightest camera possible and let them rehearse first.',
    'Holding it too long makes the audience seasick, especially on a big screen.',
  ],
  specs: [
    { label: 'Equipment', value: 'Chest or hip frame, light camera, wide lens, wireless video' },
    { label: 'Lens', value: '14–24mm' },
    { label: 'Distance to face', value: '0.5–1 m' },
    { label: 'Camera weight', value: 'Under 2–3 kg' },
    { label: 'Shot duration', value: 'About 10–40 seconds' },
  ],
  variants: [
    {
      name: 'Chest mount facing the face',
      text: "The classic version: the camera in front of the chest, looking back up at the actor's face, with the setting sliding past behind them.",
    },
    {
      name: 'Back mount over the shoulder',
      text: "The camera is mounted on the back, looking forward over the character's shoulder or the back of their head; close to a follow shot, but the character is locked rigidly in the frame.",
    },
    {
      name: 'Hip mount looking up',
      text: 'The camera sits low at hip height, angled up at the face, creating a distorted low angle for drunken or paranoid scenes.',
    },
    {
      name: 'Post-production SnorriCam',
      text: "Track the actor's face and lock it to the center of the frame with stabilization in post. Cheaper and safer, but the background motion often looks less natural.",
    },
  ],
  examples: [
    {
      film: 'Seconds',
      year: 1966,
      director: 'John Frankenheimer',
      craft: 'Cinematography: James Wong Howe',
      scene: "The opening at Grand Central Terminal and Arthur Hamilton's drug-induced nightmare were shot with the camera attached to the actor's body by a rigid frame, using a wide-angle lens.",
      why: 'The distorted face in the middle of the frame while the station reels around it creates a sense of paranoia and surveillance, fitting a story about a man who wants to escape himself. It is regarded as the clearest precursor of the SnorriCam.',
    },
    {
      film: 'Mean Streets',
      year: 1973,
      director: 'Martin Scorsese',
      craft: 'Cinematography: Kent Wakeford',
      scene:
        'Charlie, blind drunk, staggers through a crowded bar during a party. The camera is mounted on Harvey Keitel, so his face stays almost still in the middle of the frame while the room tilts around him.',
      why: "The audience does not watch a drunk from the outside; they feel the drunkenness in their body. The scene shows Scorsese looking early on for ways to make the camera carry a character's inner state.",
    },
    {
      film: 'Pi',
      year: 1998,
      director: 'Darren Aronofsky',
      craft: 'Cinematography: Matthew Libatique',
      scene:
        'Max Cohen, a mathematician tormented by migraines, repeatedly rushes through New York in a state of panic. In those passages, the camera mounted on Sean Gullette locks his face in the middle of a grainy black-and-white frame while the world around him reels.',
      why: "Combined with fast cutting and pounding sound, the SnorriCam puts the audience inside Max's panic. The formula became a signature of Aronofsky and Libatique.",
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Cinematography: Matthew Libatique',
      scene:
        'In the passages where the characters are high, in withdrawal or panicking, the camera is mounted directly on the actors: their faces stay motionless in the middle of the frame while streets and corridors spin behind them.',
      why: 'Combined with the ultra-fast sequences Aronofsky called hip-hop montage, the effect makes the audience feel addiction physically. It is one of the films most closely associated with the SnorriCam.',
    },
  ],
  history:
    "The idea of strapping the camera to an actor's body goes back a long way. Slatan Dudow's Kuhle Wampe (1932) in Germany is often cited as one of the first uses of a body-mounted camera frame, and Karl Freund strapped a camera to his chest to film the drunken spell in The Last Laugh (1924), although there the camera looked outward rather than at the face. In 1966 James Wong Howe and camera operator John M. Stephens built a frame mounting the camera on the actor for John Frankenheimer's Seconds, the clearest precursor of the technique. [[martin-scorsese|Martin Scorsese]] used a similar approach for the drunk scene in Mean Streets (1973).\n\nThe name SnorriCam comes from the Icelandic directing and photography duo Einar Snorri and Eiður Snorri, commonly known as the Snorri Bros, who built a rig in 1996 for the Maul Girls music video “Chunky Black Shoes”. The same year Gary Thieltges of Doggicam Systems developed the Bodymount, a commercial product based on the same principle. Lighter cameras and carbon materials made the rigs far more compact than in the 1960s.\n\nDarren Aronofsky and cinematographer Matthew Libatique made the SnorriCam a signature in Pi (1998) and Requiem for a Dream (2000), tying it in popular culture to images of drug highs and panic. Since then the technique has appeared in comedies, action films and horror, from Guy Ritchie's Lock, Stock and Two Smoking Barrels and The Hangover (2009) to Anurag Kashyap's Dev.D (2009) in India, as well as countless music videos. Today's small action cameras make body rigs cheaper and lighter than ever.",
  milestones: [
    { year: '1932', text: 'Kuhle Wampe (Germany) is often cited as one of the first films to use a body-mounted camera frame.' },
    { year: '1966', text: 'James Wong Howe mounts the camera on the actor for Seconds, the clearest precursor of the SnorriCam.' },
    { year: '1973', text: "Mean Streets uses a body-mounted camera for Charlie's drunk scene." },
    { year: '1996', text: 'The Snorri Bros build a rig for the “Chunky Black Shoes” video; Doggicam launches the Bodymount.' },
    { year: '2000', text: 'Requiem for a Dream ties the SnorriCam to images of addiction in popular culture.' },
  ],
  artistry:
    "The SnorriCam is one of the few techniques that invert the usual relationship between character and world: instead of the character moving through a stable space, the character becomes the fixed point and the space is what moves. That inversion produces a feeling hard to put into words but instantly recognized by the viewer's body: the sensation of being drunk, shocked or panicked, when the world seems to slip out from under your feet.\n\nPrecisely because the effect is so obvious, the SnorriCam became a cliché very quickly. After Requiem for a Dream it became almost synonymous with “the character is high”, and many music videos and commercials use it as an off-the-shelf effect. The best uses are usually short and motivated: a single moment of lost control, placed exactly when the story needs the audience not only to understand but to feel the character's body betraying them.",
  ratings: { difficulty: 2, impact: 4, ubiquity: 1, cost: 2 },
  moods: ['subjectivity', 'chaos', 'unease', 'isolation'],
  related: [
    { id: 'handheld', note: 'Also carries the trace of a body, but the operator follows the actor; the SnorriCam mounts the camera on the actor.' },
    { id: 'steadicam', note: 'Also body-worn, but by the operator, and the aim is to erase shake rather than lock the character in the frame.' },
    { id: 'point-of-view', note: "POV looks out at the world through the character's eyes; the SnorriCam looks back at their face." },
    { id: 'dutch-angle', note: 'Both serve a sense of precariousness and imbalance, and they are often combined.' },
    { id: 'camera-roll', note: 'When the character leans, the SnorriCam naturally produces a rotation of the frame around the lens axis.' },
    { id: 'double-dolly-shot', note: 'Another way to keep the character fixed in the frame while the world drifts by, but smooth and without shake.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Seconds (1966 film)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Seconds_(1966_film)' },
    { title: 'SnorriCam', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/SnorriCam' },
  ],
} satisfies Technique;
