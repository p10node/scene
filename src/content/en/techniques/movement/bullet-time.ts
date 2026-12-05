import type { Technique } from '../../../types';

export default {
  id: 'bullet-time',
  category: 'movement',
  name: 'Bullet Time',
  nameVi: 'Bullet time (thời gian ngưng đọng)',
  aliases: ['Time-slice', 'Frozen moment', 'Matrix effect'],
  tagline: 'Time all but stops, a bullet hangs in midair, and the camera keeps flying around that instant.',
  definition:
    "Bullet time is an effect that detaches the camera's movement from the scene's flow of time: the action slows down until it is nearly frozen, while the viewpoint keeps moving around the subject at normal speed. The classic method is to arrange a long array of still cameras along a curve around the actor, fire them simultaneously or in sequence a few thousandths of a second apart, then assemble the stills into a sequence of frames, interpolate extra frames in between and replace the background with visual effects.\n\nUnlike [[slow-motion]], which is shot with a single high-speed camera so the viewpoint cannot move faster than the action, bullet time lets the camera sweep 180° or 360° within a fraction of a second of story time. It also differs from an ordinary [[arc-shot]] in that the circle does not require a physical camera to move: the movement is virtual, produced by switching from one camera in the array to the next.",
  purpose: [
    'Display supernatural ability: the character dodges bullets, flies through the air, sees what ordinary people cannot; time seems to bend around them.',
    'Stretch a decisive instant: a kick, an explosion or a water droplet is held so the audience can admire it from every side.',
    "Depict accelerated perception: the world slows down because the character's mind speeds up, as in an adrenaline rush or when they have just gained a special ability.",
    'Create a showpiece: bullet time is a moment built to astonish and stay in the memory, often the key image of the trailer.',
  ],
  whenToUse: [
    'The peak moment of an action scene, when the character breaks through physical limits.',
    'Fantasy, science fiction and superhero films whose world rules allow time to bend.',
    'Commercials and music videos that need a distinctive, memorable image.',
    'Parodying or quoting The Matrix in a comedy.',
    'Avoid it in realist films; the effect is so tied to The Matrix that it is easily read as parody or as dated.',
  ],
  howTo: [
    'Previz first: build the camera path in 3D software and define the arc (90–360°), the on-screen duration and the speed of story time.',
    'Build the array: from a few dozen to more than a hundred still cameras or small video cameras on a curved rig following the previz path, aligned with lasers so every lens aims at the same point.',
    'Set up the background and lighting: the actor on green or blue screen, on wires if they need to fly; the lighting must look good from every direction because the cameras see from many sides at once.',
    'Trigger by computer: fire all cameras at once for a completely frozen instant, or offset them by a few milliseconds so the action still creeps forward. Motion picture cameras can be placed at both ends of the array to join the effect to normal movement.',
    'Post-production: align and stabilize the images, interpolate frames between cameras for smooth motion, replace the background with a backdrop built from photographs or CGI, and add bullets, air ripples and debris.',
    'The budget option: an array of 12–24 still cameras or phones triggered simultaneously for a short arc; or build it entirely in CGI from 3D scan data of the actor.',
  ],
  pitfalls: [
    'Unintentionally parodying The Matrix: the backward lean to dodge bullets has become iconic, and almost every copy is read as a quotation or a joke.',
    'Jerky motion caused by too much distance between cameras or poor interpolation; increase camera density along the slowest part of the arc.',
    'Mismatched lighting and color between cameras make the image flicker; use the same camera model and lens throughout and match color carefully before shooting.',
    "Using it without a reason in the film's world rules: the frozen moment breaks the rhythm and the audience loses the sense of danger.",
  ],
  specs: [
    { label: 'Cameras in the array', value: 'A few dozen to more than a hundred still cameras' },
    { label: 'Arc', value: '90–360° around the subject' },
    { label: 'On-screen duration', value: 'About 2–8 seconds' },
    { label: 'Setting', value: 'Green screen, even lighting from every side' },
    { label: 'Post', value: 'Frame interpolation, background replacement, CGI bullets and debris' },
  ],
  variants: [
    {
      name: 'Complete freeze',
      text: 'Every camera fires at the same instant; the viewpoint circles a motionless scene like a sculpture.',
    },
    {
      name: 'Slow-motion bullet time',
      text: 'The cameras fire with very slight offsets, so the action still creeps forward while the camera circles. This is the version used for the bullet-dodging scene in The Matrix.',
    },
    {
      name: 'Virtual cinematography',
      text: 'Built entirely in CGI from scan data of the actors, letting the camera fly freely without being limited by an array, as in the “Burly Brawl” in The Matrix Reloaded (2003).',
    },
    {
      name: 'Volumetric capture',
      text: 'A rig of cameras scanning around a person records three-dimensional data, and any viewpoint can then be chosen in post; used in visual effects, sports broadcasting and virtual reality.',
    },
  ],
  examples: [
    {
      film: 'The Matrix',
      year: 1999,
      director: 'Lana Wachowski, Lilly Wachowski',
      craft: 'Cinematography: Bill Pope; Visual effects: John Gaeta',
      scene: "On a rooftop, Neo leans back to dodge an agent's volley of bullets. Time nearly stops, the bullets leave rippling trails in the air, and the camera flies around Neo.",
      why: 'The effect turns the moment Neo begins to break the rules of the Matrix into an image: time no longer binds him. The scene helped win The Matrix the Oscar for visual effects and defined the look of late-1990s action cinema.',
    },
    {
      film: 'Shrek',
      year: 2001,
      director: 'Andrew Adamson, Vicky Jenson',
      scene:
        'Princess Fiona is surrounded by the Merry Men. She springs into the air, the frame freezes mid-jump while the camera circles, and Fiona calmly fixes her hair before delivering the kick that takes down the whole gang.',
      why: 'Just two years after The Matrix, bullet time was famous enough to be parodied in a family animated film. The scene shows how fast a technique can go from breakthrough to quotation.',
    },
    {
      film: 'The Matrix Reloaded',
      year: 2003,
      director: 'Lana Wachowski, Lilly Wachowski',
      craft: 'Visual effects: John Gaeta',
      scene: 'The “Burly Brawl”: Neo fights hundreds of copies of Agent Smith in a courtyard. Many passages were built entirely with digital actors, the camera flying freely around the fight.',
      why: 'The effects team moved from a physical camera array to virtual cinematography, so the camera was no longer limited by where cameras could be placed. The scene was also criticized for looking as fake as a video game, showing the limits of the technology of the time.',
    },
    {
      film: 'Deadpool',
      year: 2016,
      director: 'Tim Miller',
      craft: 'Cinematography: Ken Seng',
      scene: 'The opening credits: the camera drifts slowly through a highway car crash frozen mid-impact, gliding past suspended characters and objects flying around inside the car.',
      why: 'The frozen-moment variant is used for laughs: the sarcastic crew credits sit on objects in the scene, parodying the superhero formula itself.',
    },
  ],
  history:
    "The idea of seeing one instant from several angles dates back to the late 19th century: in 1878 Eadweard Muybridge set a row of cameras along a racetrack to photograph a galloping horse, and later used several cameras to capture the same instant from different positions. From the early 1980s British artist Tim Macmillan experimented with arrays of pinhole cameras arranged in a circle, and developed his “time-slice” system in the 1990s. Mid-1990s music videos and commercials, such as Michel Gondry's video for The Rolling Stones' “Like a Rolling Stone”, brought variants of the effect to mass audiences.\n\nThe Wachowskis' The Matrix (1999) combined still camera arrays, computer frame interpolation and CGI backgrounds into a complete system, and popularized the name “bullet time”. The effects team led by John Gaeta used computer simulation to design the camera path, aligned the cameras with lasers, then fired them in sequence. The film won the Oscar for visual effects, and the effect was immediately copied and parodied in films, commercials and video games such as Max Payne (2001).\n\nThe Matrix Reloaded (2003) pushed the technique into virtual cinematography, building scenes from digital actors. After the wave of imitations in the early 2000s, bullet time quickly came to be seen as a cliché and appeared mostly as parody. Its lasting legacy lies in technology: the 3D scanning rigs used in sports broadcasting, visual effects and virtual reality all inherit the principle of separating viewpoint from time.",
  milestones: [
    { year: '1878', text: 'Eadweard Muybridge uses an array of cameras along a racetrack to analyze the motion of a galloping horse.' },
    { year: '1980s', text: 'Tim Macmillan experiments with arrays of pinhole cameras arranged in a circle, the forerunner of time-slice.' },
    { year: '1990s', text: "Music videos and commercials, including Michel Gondry's “Like a Rolling Stone” video, popularize time-slice variants." },
    { year: '1999', text: 'The Matrix perfects and popularizes bullet time, winning the Oscar for visual effects.' },
    { year: '2001', text: 'Shrek parodies the Matrix scene; the game Max Payne turns bullet time into a gameplay mechanic.' },
    { year: '2003', text: 'The Matrix Reloaded moves to virtual cinematography with digital actors.' },
  ],
  artistry:
    "Bullet time is a prime example of a technique that peaked the moment it was born. In The Matrix it is not merely an effect but a philosophical idea made visible: if the world is a program, then time and viewpoint are just data that can be pulled apart. The bullet-dodging scene works because it coincides with the moment the character begins to see through the rules of his world.\n\nBut precisely because it is so tied to one film, bullet time can hardly be reused without being read as a quotation. Within a few years it appeared in comedies, cartoons and soft drink commercials, going from breakthrough to the cliché of an era. Its enduring value lies in the suggestion that the camera can exist outside the story's time, an idea that lives on in super-speed scenes like Quicksilver's in X-Men: Days of Future Past (2014) and in frozen moments used for comedy.",
  ratings: { difficulty: 5, impact: 5, ubiquity: 1, cost: 5 },
  moods: ['awe', 'power', 'dreamlike', 'energy'],
  related: [
    { id: 'slow-motion', note: 'Slows time with a single high-speed camera; bullet time adds independent camera movement around the slowed instant.' },
    { id: 'arc-shot', note: 'A circle around the subject; bullet time is the virtual version, circling within a fraction of a second of story time.' },
    { id: 'freeze-frame', note: 'Freezes the entire frame; bullet time freezes the action but the viewpoint keeps moving.' },
    { id: 'speed-ramping', note: 'A frequent companion: the speed usually ramps down into bullet time and then back up.' },
    { id: 'motion-control', note: 'Another computer-controlled camera technique serving composited visual effects.' },
  ],
  references: [
    { title: 'The Matrix Revisited', year: 2001, kind: 'film', note: 'A behind-the-scenes documentary, including how the bullet time scenes were made.' },
    { title: 'Bullet time', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Bullet_time' },
    { title: 'The Matrix', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/The_Matrix' },
  ],
} satisfies Technique;
