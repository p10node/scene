import type { Technique } from '../../../types';

export default {
  id: 'slow-motion',
  category: 'time',
  name: 'Slow Motion',
  nameVi: 'Quay chậm',
  aliases: ['Slo-mo', 'Overcranking', 'High-speed cinematography', 'Ralenti'],
  tagline: 'The camera records more frames than it needs for playback, so one second of real life blooms into several seconds on screen.',
  definition:
    'Slow motion makes movement on screen happen more slowly than it does in life. The classic method is overcranking: the camera records more frames per second than the playback rate. Shoot at 96 fps and play back at 24 fps, and one real second stretches into four seconds on screen. Because every frame is still a genuine exposure, the movement stretches out while staying smooth: a drop of water, a strand of hair, a shard of glass can all be read in detail.\n\nThis is what separates in-camera slow motion from slowing down a 24 fps shot in post, where the software has to repeat frames or interpolate new ones and easily produces judder or warping. Slow motion also differs from [[freeze-frame]], which stops time altogether, and from [[speed-ramping]], which changes speed in the middle of a shot.',
  purpose: [
    'Prolonging the decisive moment: a fall, a gunshot or a touch of the hand that lasts half a second in life is held long enough for the audience to feel its weight.',
    'Making violence something you must look at: when a body falls slowly, viewers can no longer glide past a death as they would in an ordinary action beat.',
    'Opening up a character’s psychological time: in shock, in rapture or near death, people feel time slow down, and slow motion places the audience inside that very sensation.',
    'Showing what the naked eye misses: muscles rippling under a punch, a water surface breaking, dust bursting off the ground. At a few hundred fps, physics itself becomes spectacle.',
    'Giving everyday action a lyrical layer: a walk, a wisp of cigarette smoke, the hem of a dress become ritual when slowed down and set to music.',
  ],
  whenToUse: [
    'The climax of an action scene, or the moment a character is hit, falls or dies.',
    'The first time a character sees the person they will love, or the last time they see someone they are about to lose.',
    'Sports, dance, explosions, water, breaking glass: movements too fast for the eye to read at real speed.',
    'A group of characters walking to music in an entrance, when you need presence and swagger rather than information.',
    'Avoid it for dialogue scenes or to stretch a scene that lacks substance: slowing down only exposes the emptiness.',
  ],
  howTo: [
    'Calculate the slowdown factor before shooting: capture fps divided by playback fps. On a 24 fps timeline, 48 fps is 2 times slower, 60 fps 2.5 times, 120 fps 5 times, 1,000 fps about 42 times. Real frames cannot be added in post, so the degree of slowdown must be decided on set.',
    'Set the project to 24 or 25 fps, then enable the camera’s high-speed mode (HFR, S&Q or VFR, depending on the manufacturer). Check the limits: many cameras crop the sensor or drop resolution above 120 fps, which changes the lens’s field of view.',
    'Keep a 180° shutter angle relative to capture fps: 120 fps equals 1/240 second. For water, debris and sparks, close down to 90° for crisper frames.',
    'Compensate exposure: each doubling of fps loses 1 stop, so going from 24 to 120 fps loses about 2⅓ stops. Open the aperture, raise ISO, add lights, or pull ND outdoors.',
    'Prevent flicker: fluorescents, HMIs on magnetic ballasts, cheap LEDs and low-wattage tungsten bulbs can all flicker at high frame rates. Use flicker-free ballasts, LEDs designed for high-speed work, or sunlight, then shoot a test and review it before the actual takes.',
    'Direct the action to be fast and decisive. Actors should not perform slowly themselves; the stronger and more clearly directed the movement, the better it looks when stretched. For explosions, water and glass, prepare multiple setups because each can only be used once.',
    'Plan the sound separately: high-speed cameras usually do not record sync sound. Record wild tracks on set, then redesign in post by pitching down, layering effects, or letting music carry the whole passage.',
    'The budget option: phones and mirrorless cameras shoot 120–240 fps at 1080p. If you only have 24 fps footage, use optical flow interpolation (Twixtor, Optical Flow in DaVinci Resolve) for 2–4 times slowdown and accept warping in complex backgrounds.',
  ],
  pitfalls: [
    'Slowing down just for beauty: tied to no point of view or dramatic stake, the scene slides into a music video. Before every slow-motion shot, be able to answer “who is feeling time slow down, and why”.',
    'Over-stretching 24 fps footage in post: the image judders from repeated frames or warps from interpolation. Know in advance which shots need slowing and shoot them at the right frame rate.',
    'Forgetting to compensate exposure: go to 120 fps without changing aperture and ISO and the image is 2 stops darker, and pushing it in post adds noise.',
    'Light flicker that only shows up in the cutting room: invisible to the naked eye, but at 240 fps bulbs pulse with the mains frequency. Always review test clips on the spot.',
    'Holding a slow-motion shot too long kills the scene’s momentum. Peckinpah and Kurosawa both used very short slow-motion fragments intercut with real speed.',
  ],
  specs: [
    { label: 'Capture speed', value: '48–120 fps for people; 240–1,000 fps and up for water, explosions, impacts' },
    { label: 'Slowdown factor', value: 'Capture fps ÷ playback fps (96 ÷ 24 = 4 times slower)' },
    { label: 'Shutter', value: '180° relative to capture fps (120 fps = 1/240 second); 90° when you need crisp frames' },
    { label: 'Exposure compensation', value: 'Each doubling of fps loses 1 stop' },
    { label: 'Equipment', value: 'Camera with HFR mode, Phantom cameras for extreme speeds, flicker-free lights' },
  ],
  variants: [
    {
      name: 'Overcranking',
      text: 'Shooting in camera at a higher fps than playback. The name dates from hand-cranked cameras: the operator turned the crank faster than normal so more film passed through the gate each second.',
    },
    {
      name: 'High-speed (extreme slow motion)',
      text: 'From a few hundred to several thousand fps using specialist cameras such as the Phantom. Used for physical phenomena: liquids, explosions, ballistics, impacts. Requires a huge amount of light and flicker-free lamps.',
    },
    {
      name: 'Slow motion in post',
      text: 'Slowing down normal-speed footage by repeating frames, frame blending or optical flow interpolation. Convenient and cheap, but only reliable at mild slowdowns and against simple backgrounds.',
    },
    {
      name: 'Subjective slow motion',
      text: 'Only the point-of-view shots of one character are filmed slightly slow, for example at 30–48 fps, while the rest of the scene runs at real speed. The audience feels the character’s fixation without really noticing the technique.',
    },
    {
      name: 'Bullet time',
      text: 'Time almost stands still while the viewpoint circles the subject, created with an array of still cameras firing in sequence. See [[bullet-time]].',
    },
  ],
  examples: [
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Cinematography: Asakazu Nakai',
      scene:
        'Kambei shaves his head to pose as a monk and enters a hut to rescue a child taken hostage by a thief. The camera stays outside. The thief bursts out of the door, freezes, then collapses to the ground in slow motion before the villagers.',
      why: 'The sword stroke is never shown; the audience sees only its aftermath, stretched beyond real time. Kurosawa uses very brief slow motion, a single beat, and that restraint is what gives the death its weight.',
    },
    {
      film: 'The Wild Bunch',
      year: 1969,
      director: 'Sam Peckinpah',
      craft: 'Cinematography: Lucien Ballard; Editing: Lou Lombardo',
      scene:
        'The final gunfight at Agua Verde: four aging gunmen take on an entire unit of General Mapache’s army. Peckinpah shot with multiple cameras running at different speeds, from 24 to 120 fps, then intercut bodies falling in slow motion between real-speed shots.',
      why: 'The slow motion does not stand alone but is chopped up and mixed into a frantic editing rhythm, so death is both chaotic and drawn out to an uncomfortable degree. This approach became a template for action films for decades.',
    },
    {
      film: 'Raging Bull',
      year: 1980,
      director: 'Martin Scorsese',
      craft: 'Cinematography: Michael Chapman; Editing: Thelma Schoonmaker',
      scene:
        'Jake LaMotta first sees Vickie at a public swimming pool, and later watches her greet other men at a nightclub. Jake’s point-of-view shots are filmed slightly slow, while the rest of the scene runs at real speed.',
      why: 'The slowdown is so slight that the audience barely notices the technique, only that Jake’s gaze is fixed on Vickie. Slow motion here measures obsession and jealousy, not action.',
    },
    {
      film: 'The Killer',
      year: 1989,
      director: 'John Woo',
      craft: 'Cinematography: Wong Wing-hang, Peter Pau',
      scene:
        'The final gunfight in the church: the hitman Ah Jong and Inspector Li stand together against the gang amid candles, a statue of the Virgin Mary and white doves. The spins, dives and two-handed gunplay are shot in slow motion intercut with real speed.',
      why: 'John Woo stages gunfights like choreography. Slow motion reveals the line of every movement and turns violence into an opera about honor, a style that 1990s Hollywood action films learned from.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        'Mrs. Chan carries a thermos down a narrow staircase to buy noodles, brushing past Mr. Chow on his way up. Both move in slow motion over a waltz, and the motif recurs many times in the film with different cheongsams.',
      why: 'Nothing happens beyond two people passing each other, but slow motion and music turn an everyday habit into ritual. The audience feels the love affair before the two characters dare to admit it.',
    },
    {
      film: 'The Hurt Locker',
      year: 2008,
      director: 'Kathryn Bigelow',
      craft: 'Cinematography: Barry Ackroyd',
      scene:
        'The opening scene in Baghdad: an improvised bomb detonates as the bomb disposal soldier runs from it. High-speed cameras capture gravel leaping off the road, rust shaken loose from the roof of an abandoned car, a shockwave rippling through the air.',
      why: 'Instead of the familiar fireball, the audience sees the explosion as a physical phenomenon spreading toward a human being. A few seconds of extreme slow motion are enough to understand why the bomb suit cannot save anyone.',
    },
  ],
  history:
    'August Musger, an Austrian priest and physicist, patented a device in 1904 that used a mirror drum to record at high speed and then play back slowly. In the era of hand-cranked cameras, the operator only had to turn the crank faster than normal, hence the term overcranking. In the early decades, slow motion mainly served science, sports and newsreels. Jean Vigo used it for the pillow-feather procession in Zéro de conduite (1933), and Leni Riefenstahl used it for the diving scenes in Olympia (1938).\n\nThe turning point for fiction film came from [[akira-kurosawa|Akira Kurosawa]]: Seven Samurai (1954) inserted very brief beats of slow motion into death scenes. A generation of American directors in the late 1960s took up the idea. Arthur Penn ended Bonnie and Clyde (1967) with an ambush shot by multiple cameras at different speeds, and Sam Peckinpah pushed it to the extreme in The Wild Bunch (1969). From then on, slow motion was tightly bound to screen violence; in the late 1980s, John Woo in Hong Kong made slow-motion gunfights his personal style.\n\nIn 1999, The Matrix combined slow motion with an array of still cameras to create [[bullet-time]]. In the 2000s, high-speed digital cameras such as Vision Research’s Phantom line made it possible to shoot thousands of fps without burning through film stock, and today even phones can shoot 240 fps.',
  milestones: [
    { year: '1904', text: 'August Musger, an Austrian priest and physicist, patents a slow-motion device using a mirror drum.' },
    { year: '1938', text: 'Leni Riefenstahl uses slow motion for the diving scenes in Olympia, shaping how sports would be filmed afterward.' },
    { year: '1954', text: 'Kurosawa’s Seven Samurai brings brief beats of slow motion into death scenes in action cinema.' },
    { year: '1967', text: 'Bonnie and Clyde ends with an ambush shot by multiple cameras at different speeds.' },
    { year: '1969', text: 'The Wild Bunch intercuts slow motion with real speed in its gunfights, creating a template for action films.' },
    { year: '1999', text: 'The Matrix combines slow motion with an array of still cameras to create bullet time.' },
    { year: '2000s', text: 'High-speed digital cameras such as the Phantom line bring thousands of fps to features and commercials.' },
  ],
  artistry:
    'Slow motion intervenes directly in cinema’s raw material: time. Used well, it does not slow the story down but thickens a moment: Kurosawa and Peckinpah force viewers to stay with death longer than is comfortable, while [[wong-kar-wai|Wong Kar-wai]] turns a passing encounter on a staircase into an entire unconsummated love affair. The scholar Stephen Prince argues that Peckinpah’s power lies in the editing, in the very short slow-motion fragments wedged between real-speed shots, rather than in the slowing down itself.\n\nThe debate over slow motion almost coincides with the debate over screen violence: does it make us feel the cost of violence, or does it make violence beautiful? The answer depends on the film. What is more certain is that the technique slides easily into cliché. Music videos, commercials and superhero films use it as the cheapest way to announce that this moment matters, and when every moment is slow, no moment matters anymore.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 2 },
  moods: ['awe', 'elegance', 'dreamlike', 'subjectivity', 'romance'],
  related: [
    { id: 'fast-motion', note: 'The mirror image: recording fewer frames than the playback rate to speed movement up.' },
    { id: 'speed-ramping', note: 'Changes speed within a single shot, often diving into slow motion at the point of impact and snapping back out.' },
    { id: 'frame-rate', note: 'The technical foundation: slow motion is the gap between capture fps and playback fps.' },
    { id: 'shutter-angle', note: 'Decides whether each slow-motion frame is crisp or blurred, and how much light is lost at high frame rates.' },
    { id: 'bullet-time', note: 'The variant pushed to the limit: time almost stops while the viewpoint keeps moving.' },
    { id: 'freeze-frame', note: 'Stops time altogether on a single frame instead of stretching it.' },
    { id: 'step-printing', note: 'A slowdown of an entirely different texture: few frames, printed repeatedly, with smeared, staccato rather than smooth motion.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    {
      title: 'Savage Cinema: Sam Peckinpah and the Rise of Ultraviolent Movies',
      author: 'Stephen Prince',
      year: 1998,
      kind: 'book',
      note: 'Analyzes how Peckinpah cuts slow motion against real speed.',
    },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Slow motion', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Slow_motion' },
  ],
} satisfies Technique;
