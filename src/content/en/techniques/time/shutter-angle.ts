import type { Technique } from '../../../types';

export default {
  id: 'shutter-angle',
  category: 'time',
  name: 'Shutter Angle',
  nameVi: 'Góc màn trập',
  aliases: ['Rotary shutter', 'Shutter speed', '180-degree rule'],
  tagline: 'How long the shutter stays open for each frame decides whether motion blurs softly like a dream or turns crisp and staccato like combat newsreel.',
  definition:
    'Shutter angle is the setting that tells you how long each frame is exposed, measured by the open portion of the rotating disc shutter in a film camera. The disc turns a full 360° for every frame; a 180° opening means the film is exposed for half the frame interval, while for the other half the shutter blocks the light so the pull-down mechanism can move the next frame into place. At 24 fps, 180° equals 1/48 second.\n\nShutter angle determines the motion blur within each frame. A narrow angle (45°, 90°) gives crisp frames and staccato motion, with every drop of water and piece of debris clearly visible; a wide angle (270°, 360°) gives long blur trails and dreamy, flowing motion. Digital cameras still use the concept, or express it as a shutter speed such as 1/50 second. Shutter angle is always read together with [[frame-rate]]: keep 180° while shooting 120 fps and each frame is exposed for only 1/240 second.',
  purpose: [
    'Keeping motion natural: 180° gives the level of blur audiences are used to from cinema, with continuous motion that does not smear.',
    'Creating chaos and tension: a narrow angle makes motion jerky and harsh, recalling combat newsreel and making the action feel as if it were fired off shot by shot.',
    'Making the image hazy and floating: a wide angle lengthens blur trails, suggesting drunkenness, exhaustion, a sleepwalking state or memory.',
    'Revealing detail in fast motion: a narrow angle lets rain, spray, debris and sparks show as individual particles instead of smearing into streaks.',
  ],
  whenToUse: [
    '180° for most shots, as the default on every project.',
    'A narrow 45–90° for battle scenes, gunfights, chases, rain, water and explosions when you want crisp frames and staccato motion.',
    'A wide 270–360° for drunken, remembered or dreamlike scenes, or to gain an extra stop of light at night.',
    '172.8° at 24 fps when shooting under 50 Hz mains power, as in Vietnam, to avoid light flicker.',
    'Do not change the shutter angle to adjust exposure: it changes the quality of motion. Adjust exposure with aperture, ND or ISO.',
  ],
  howTo: [
    'Calculate the exposure time: (angle ÷ 360) × (1 ÷ fps). At 24 fps, 180° is 1/48 second, 90° is 1/96 second, 45° is 1/192 second. On cameras that use shutter speed, pick the nearest value, such as 1/50, 1/100 or 1/200.',
    'Start from 180° and change it only for a storytelling reason, as with every other aesthetic variable of the image.',
    'With a narrow angle, compensate exposure: each halving of the angle loses 1 stop, so 90° loses 1 stop and 45° loses 2 stops relative to 180°. Bring extra lights, or pull ND when shooting outdoors.',
    'With a wide angle, reduce exposure accordingly: 360° gains 1 stop over 180°. Film cameras usually cannot open much beyond 180° because they need time for pull-down, so 360° is mainly a digital option.',
    'Check for flicker: in countries with 50 Hz power, shoot 24 fps at 172.8° (1/50 second) or 25 fps at 180°. With LED, HMI and fluorescent lights, test at the intended angle before the actual takes.',
    'Factor in camera movement: a narrow angle makes pans and handheld work judder more. For scenes that need to feel comfortable, slow the pan or keep 180°.',
    'Remember that post can add motion blur to an overly crisp image with plugins or built-in tools in grading software, but cannot restore sharpness to an image that is already blurred. When in doubt, shoot a slightly narrower angle.',
    'Watch for rolling shutter on many CMOS sensors: fast pans make vertical objects skew and flashes light only half the frame. For violently shaky scenes, favor a camera with a global shutter if available.',
  ],
  pitfalls: [
    'Using shutter angle to fix exposure, accidentally turning an ordinary scene jerky or smeared. Always adjust exposure with aperture, ND and ISO first.',
    'A narrow angle without a reason: the image stutters like a camera fault and tires the audience over time. Use it only for scenes that need chaos.',
    'Light flicker after changing the angle under 50 Hz power. Test again whenever you change the angle or the frame rate.',
    'Forgetting that the shutter angle stays fixed when you raise the frame rate: slow motion at 180° automatically shortens the exposure time and needs more light.',
  ],
  specs: [
    { label: 'Formula', value: 'Exposure time = (angle ÷ 360) × (1 ÷ fps)' },
    { label: 'Default', value: '180° (24 fps = 1/48 second)' },
    { label: 'Narrow angle', value: '45–90°: crisp, staccato; loses 1–2 stops' },
    { label: 'Wide angle', value: '270–360°: long blur; gains up to 1 stop (mainly on digital cameras)' },
    { label: '50 Hz mains', value: '172.8° at 24 fps (1/50 second); 180° at 25 fps' },
  ],
  variants: [
    {
      name: '180° shutter',
      text: 'The standard since the film era, balancing exposure time against pull-down time; the resulting blur feels natural to audiences.',
    },
    {
      name: 'Narrow shutter',
      text: '90° or less, giving crisp frames and staccato motion; associated with war and action films since the late 1990s.',
    },
    {
      name: 'Wide shutter',
      text: 'From 270° to 360°, with long blur trails; mainly on digital cameras, used for dream scenes or to gain light at night.',
    },
    {
      name: 'Variable shutter',
      text: 'Gradually closing the shutter during a take to create an in-camera fade, or changing the angle to compensate exposure when the frame rate changes mid-shot.',
    },
    {
      name: 'Rolling and global shutter',
      text: 'On digital sensors, a rolling shutter reads line by line and distorts fast pans; a global shutter captures the whole frame at once, like the disc shutter of a film camera.',
    },
  ],
  examples: [
    {
      film: 'Saving Private Ryan',
      year: 1998,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Janusz Kamiński',
      scene:
        'The Omaha Beach landing that opens the film: American soldiers wade through gunfire as sand, water and debris erupt around the handheld camera. Many shots were filmed with a 45° or 90° shutter.',
      why: 'Every frame is harsh and sharp, with drops of water and clumps of sand hanging in the air instead of blurring into streaks, and the motion stutters like combat newsreel. The audience loses the familiar smoothness of cinema and is thrown into chaos.',
    },
    {
      film: 'Gladiator',
      year: 2000,
      director: 'Ridley Scott',
      craft: 'Cinematography: John Mathieson',
      scene:
        'The battle in the forests of Germania that opens the film: Maximus’s Roman legions storm the barbarian army amid fire and volleys of arrows. The narrow shutter makes every sword stroke, arrow and spark sharp but jerky.',
      why: 'The effect creates a chaotic, relentless rhythm, making the audience experience violence as flashes rather than smooth choreography. Coming after Saving Private Ryan, it helped make the narrow shutter a common language of battle films.',
    },
    {
      film: 'Chungking Express',
      year: 1994,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle, Andrew Lau',
      scene:
        'At the Midnight Express snack bar, Faye and Cop 663 are almost motionless while the crowd in front of them streaks past in blurred trails. The image was shot at a low frame rate with a slow shutter and then step-printed.',
      why: 'The long-open shutter turns the crowd into an anonymous flow, with the two lonely characters standing still in its midst. Motion blur becomes an image of the distance between people in the city.',
    },
    {
      film: '28 Days Later',
      year: 2002,
      director: 'Danny Boyle',
      craft: 'Cinematography: Anthony Dod Mantle',
      scene:
        'People infected with the “Rage” virus hurl themselves at the characters across an abandoned London and the English countryside. The film was shot mostly on Canon XL1 MiniDV cameras, and in close shots of the infected in motion, Dod Mantle always used a fast shutter speed.',
      why: 'The fast shutter strips away the blur, turning every lunge and head jerk of the infected into sharp, jerky slivers of image, as if their bodies no longer moved like human ones. Dod Mantle has said Boyle was captivated by that frantic, broken quality of the digital shutter, and when making 28 Years Later (2025), the team set out to recreate that “infected shutter”.',
    },
  ],
  history:
    'Film cameras have used a rotating disc shutter from the earliest years: while the pull-down mechanism moves a new frame into the gate, the solid part of the disc blocks the light; when the film is stationary, the open segment lets light through. 180° became standard because it balances exposure time against the time needed for pull-down, and once sound locked the speed at 24 fps, the 1/48 second blur gradually shaped the feel of motion that audiences associate with cinema.\n\nMany professional cameras have an adjustable shutter angle, originally mainly to compensate exposure or to create in-camera fades by gradually closing the shutter. Narrowing the angle as an aesthetic choice took off in the late 1990s: Saving Private Ryan (1998) used 45° and 90° shutters for the landing, then Gladiator (2000) followed, making staccato motion a hallmark of battle and action films. In Hong Kong, [[wong-kar-wai|Wong Kar-wai]] and [[christopher-doyle|Christopher Doyle]] went in the opposite direction, using slow shutters for blur trails.\n\nDigital cameras inherited the concept: many cinema cameras display shutter angle, while still cameras and consumer camcorders use shutter speed. Electronic shutters allow angles up to 360° that film cameras struggle to reach, but bring a new problem in rolling shutter, which distorts the image on fast pans. Cinema cameras with global shutter sensors, such as the RED Komodo, are gradually overcoming this weakness.',
  milestones: [
    { year: 'Early 20th century', text: 'The rotating disc shutter becomes the standard mechanism of film cameras, with an opening of around 180°.' },
    { year: 'Late 1920s', text: 'Sound film locks the speed at 24 fps; 180°, or 1/48 second, becomes cinema’s standard level of blur.' },
    { year: '1998', text: 'Saving Private Ryan uses 45° and 90° shutters for the Omaha landing.' },
    { year: '2000', text: 'Gladiator brings the narrow shutter to its opening battle, cementing the style for battle films.' },
    { year: '2000s', text: 'Digital cameras use electronic shutters, opening up to 360° but running into rolling shutter problems.' },
    { year: '2020s', text: 'Cinema cameras with global shutter sensors, such as the RED Komodo, become increasingly common.' },
  ],
  artistry:
    'Shutter angle is one of the cinematographer’s most invisible tools: audiences do not know its name, but they feel it the moment it changes. 180° has defined the “cinematic” feel for nearly a century, so every departure from the standard carries meaning. The landing in Saving Private Ryan shows the power of a narrow angle: stripped of familiar blur, the image becomes raw and uncomfortable, like the memory of war itself.\n\nBut after Saving Private Ryan and Gladiator, the narrow angle spread to every action beat and became a formula of “stutter for drama”, criticized as tiring to watch. At the other extreme, Wong Kar-wai’s blur trails were quickly copied into a music video style. The memorable choices all tie the blur to the state of a character or a world: a battlefield that gives nobody time to breathe, or a city moving too fast for anyone to fall in love.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['chaos', 'tension', 'realism', 'dreamlike'],
  related: [
    { id: 'frame-rate', note: 'Inseparable: the exposure time per frame equals the shutter angle divided by 360, multiplied by 1/fps.' },
    { id: 'slow-motion', note: 'At high frame rates, a fixed shutter angle shortens the exposure time and needs more light.' },
    { id: 'step-printing', note: 'Wong Kar-wai’s smeared, staccato style relies on a slow shutter at a low frame rate.' },
    { id: 'handheld', note: 'Handheld camera with a narrow angle creates the jerky feel of combat reportage.' },
    { id: 'fade', note: 'Variable shutters were once used to create fades in camera.' },
    { id: 'speed-ramping', note: 'In-camera ramps often compensate exposure by changing the shutter angle.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'American Cinematographer Manual', kind: 'book', note: 'Tables of exposure time by shutter angle and fps.' },
    { title: 'Rotary disc shutter', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Rotary_disc_shutter' },
  ],
} satisfies Technique;
