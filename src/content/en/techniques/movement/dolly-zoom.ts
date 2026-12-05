import type { Technique } from '../../../types';

export default {
  id: 'dolly-zoom',
  category: 'movement',
  name: 'Dolly Zoom',
  nameVi: 'Cú máy Vertigo',
  aliases: ['Vertigo effect', 'Hitchcock zoom', 'Zolly', 'Trombone shot', 'Contra-zoom', 'Jaws shot'],
  tagline: 'The character stays still in the frame, while the world behind them stretches away or rushes in.',
  definition:
    'A dolly zoom combines two opposing movements: the camera pushes in toward the subject while the lens zooms out, or the camera pulls back while the lens zooms in. The two changes cancel each other out at the subject, so the character stays the same size in the frame, but the perspective of the background warps continuously: it balloons outward and recedes, or compresses and closes in.\n\nThe human eye cannot produce this kind of perspective change on its own, because in life we can only move closer or farther away, never change focal length. That “physical impossibility” is exactly what makes the audience feel dizzy and off balance, as if the ground had just shifted.',
  purpose: [
    'Externalize an inner shock: the moment a character realizes something terrible is turned into a distortion of space, which the audience feels in the body rather than merely understands.',
    'Simulate vertigo and fear of heights: perspective stretching in depth recreates the feeling of the ground dropping away beneath your feet.',
    'Convey creeping paranoia: done very slowly, the background quietly closes in on the character, and the audience feels uneasy without being able to name the cause.',
    'Separate the character from the world: the character stays motionless while the surroundings slide away, suggesting dislocation, no longer belonging where they stand.',
  ],
  whenToUse: [
    'A turning point of realization: the character has just seen or understood something that overturns their situation.',
    'Subjective scenes of dizziness, intoxication, panic, or the moment just before fainting.',
    'Dialogue scenes that need to build suspicion without letting editing or music do the talking.',
    'Use it once, for the most important moment in the film; repetition turns it into a gimmick.',
  ],
  howTo: [
    'Choose the direction: push in + zoom out (getting wider) makes the background balloon and recede, suited to shock and vertigo; pull back + zoom in (getting longer) makes the background compress and close in, suited to paranoia and claustrophobia.',
    'Use a zoom lens with a wide enough range, at least 3× (for example a 24–70mm or a 25–250mm cine zoom). Focal length must be proportional to distance: moving from 4.5 m to 1.5 m means zooming from 75mm to 25mm.',
    'Put the camera on a dolly running on track pointed straight at the subject, with 3–6 m of track. Mark the start and end points on the track and on the zoom ring.',
    'Choose a background with depth and plenty of straight lines (a corridor, a beach, a row of trees, a staircase). A flat wall right behind the character will not show the effect.',
    'Divide the roles: the dolly grip pushes the camera, a second person operates the zoom (ideally with a zoom motor), and the focus puller pulls focus continuously as the distance changes. Rehearse matching the speeds many times before rolling.',
    'Keep the character almost motionless and place them at or near the center of the frame so their size is easy to hold steady; use the frame edge at the shoulders or head as a reference.',
    'No dolly: shoot a drone or gimbal moving back or forward at high resolution, then crop-zoom in the opposite direction in post. The quality is lower but good enough for small projects.',
  ],
  pitfalls: [
    'Zoom and dolly speeds that do not match make the character swell or shrink partway through, so the effect reads as a technical error rather than a feeling.',
    'Using it without dramatic reason: the shot draws a great deal of attention to itself, and placed on an ordinary moment it becomes showing off.',
    'A background that is too close or too plain means the perspective does not visibly change, and all the effort of laying track shows nothing.',
    'Losing focus mid-shot because the aperture is wide open at a long focal length; stop down to T4–T5.6 if the light allows.',
  ],
  specs: [
    { label: 'Equipment', value: 'Dolly + track, zoom lens, follow focus (a zoom motor is recommended)' },
    { label: 'Zoom range', value: 'At least 3×, e.g. 25 → 75mm' },
    { label: 'Duration', value: '1–3 seconds for a shock; 20–40 seconds for the slow, creeping version' },
    { label: 'Camera crew', value: '3–4 people working in sync' },
  ],
  variants: [
    {
      name: 'Push in, zoom out',
      text: 'The Vertigo and Jaws version. The angle of view widens, so the background balloons and recedes, and the face distorts slightly. Usually done fast to create a shock.',
    },
    {
      name: 'Pull back, zoom in',
      text: 'The Goodfellas version. The lengthening focal length compresses space, and the background grows and closes in behind the character. Usually done very slowly to create paranoia.',
    },
    {
      name: 'Post-production dolly zoom',
      text: 'Shoot a push in or pull back with spare resolution, then scale the frame up or down in the edit. Many drones and phones now have a built-in automatic mode for this.',
    },
  ],
  examples: [
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks; effect created by Irmin Roberts',
      scene: 'Scottie looks down the stairwell of the bell tower as he chases Madeleine. The stairwell suddenly stretches into a bottomless shaft beneath his feet.',
      why: "For the first time, the audience sees through the character's own fear of heights. The whole film revolves around that helplessness, so the shot is both an effect and the theme.",
    },
    {
      film: 'Jaws',
      year: 1975,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Bill Butler',
      scene: 'Police Chief Brody sits on the beach and witnesses the shark attack a young boy. The camera rushes toward him while the beach behind him stretches away.',
      why: 'The fear Brody has been holding down throughout the scene bursts out in less than two seconds. The shot is so famous that many people call the technique the “Jaws shot.”',
    },
    {
      film: 'Goodfellas',
      year: 1990,
      director: 'Martin Scorsese',
      craft: 'Cinematography: Michael Ballhaus',
      scene: 'Henry and Jimmy sit across from each other in a diner. Throughout the conversation, the window frame and the street behind them slowly close in on the two men.',
      why: 'The effect is so slow it is almost imperceptible, yet the audience still feels suffocated at exactly the moment Henry understands that his friend intends to kill him.',
    },
    {
      film: 'La Haine',
      year: 1995,
      director: 'Mathieu Kassovitz',
      craft: 'Cinematography: Pierre Aïm',
      scene:
        'The friends from the banlieue have just arrived in central Paris and stand leaning on a railing looking down at the street. The city behind them blurs and pulls away from the foreground.',
      why: 'The warped perspective shows that the characters do not belong to glamorous Paris: they are standing there, but the city does not hold them.',
    },
    {
      film: 'The Lord of the Rings: The Fellowship of the Ring',
      year: 2001,
      director: 'Peter Jackson',
      craft: 'Cinematography: Andrew Lesnie',
      scene: 'Frodo stands on a forest road in the Shire and senses that the Nazgûl are coming. The road ahead seems to be sucked away into the distance.',
      why: "The danger has not yet appeared, but the space reacts first, turning the character's premonition into something the audience can see.",
    },
  ],
  history:
    "Alfred Hitchcock told François Truffaut that he had wanted this effect ever since making Rebecca (1940): he remembered the feeling of everything receding from him when he got drunk at a ball at the Albert Hall, and wanted to recreate it for a scene in which the character faints. The technology of the time could not achieve it, and the idea sat on the shelf for nearly twenty years.\n\nFor Vertigo (1958), Irmin Roberts, a Paramount second unit cameraman, found the solution: push the camera in while zooming out. According to Hitchcock, shooting in a real stairwell would have been too expensive, so the crew built a miniature of the stairwell, laid it on its side and shot it horizontally, at a cost of about $19,000. Roberts received no screen credit.\n\nAfter Vertigo, the technique appeared only sporadically until the [[new-hollywood]] generation, who grew up on Hitchcock's films, made it part of the common language: Spielberg used it in Jaws (1975), and Scorsese slowed it down in Goodfellas (1990). From the 1990s the dolly zoom spread into musicals, commercials and animation (The Lion King, 1994), and today it is automated on drones and phones.",
  milestones: [
    { year: '1940', text: 'Hitchcock wants to use the effect for a fainting scene in Rebecca but has no way to achieve it yet.' },
    { year: '1958', text: 'Irmin Roberts creates the first dolly zoom for Vertigo, shooting a miniature stairwell laid on its side.' },
    { year: '1975', text: 'Jaws brings the technique to a mass audience, and the name “Jaws shot” is born.' },
    { year: '1990', text: 'Goodfellas proves the dolly zoom can be done very slowly, stretched across an entire dialogue scene.' },
    { year: '1994', text: 'The Lion King recreates the effect in animation for the moment Simba sees the wildebeest stampede.' },
    { year: '2010s', text: 'Drones and phones build in automatic dolly zoom modes, and the effect becomes widespread on social media.' },
  ],
  artistry:
    "The dolly zoom is one of the few purely cinematic techniques: it has no equivalent in painting, theater or still photography, because it only exists when perspective changes over time. Its value lies in turning a psychological state into a geometric distortion, true to Hitchcock's ambition for a cinema that tells stories in pure images.\n\nBut because it is so easy to recognize, it quickly became a cliché. Critics often fault films that use the dolly zoom as a stylish signature without dramatic justification. The uses that stay in memory have one thing in common: the shot coincides exactly with the character's moment of realization, and the film uses it only once or twice. Scorsese's slow version is highly regarded precisely because it hides the technique, leaving the feeling without leaving a trace.",
  ratings: { difficulty: 4, impact: 5, ubiquity: 2, cost: 3 },
  moods: ['unease', 'dread', 'revelation', 'subjectivity', 'tension'],
  related: [
    { id: 'dolly-in', note: 'One half of the dolly zoom: the camera only pushes in, the perspective changes naturally and the subject grows.' },
    { id: 'zoom', note: 'The other half: only the focal length changes, the perspective stays the same, and the frame is merely enlarged or reduced.' },
    { id: 'crash-zoom', note: 'The same goal of shock but cruder and more direct, without bending the perspective.' },
    { id: 'wide-angle-lens', note: 'The wide end of the shot: space stretches and the background recedes.' },
    { id: 'telephoto-lens', note: 'The long end of the shot: space compresses and the background closes in.' },
    { id: 'point-of-view', note: "The dolly zoom often works as a subjective shot, showing the world through the character's state of mind." },
  ],
  references: [
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock himself recounts the origin of the idea and how the stairwell shot was filmed.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Dolly zoom', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Dolly_zoom' },
  ],
} satisfies Technique;
