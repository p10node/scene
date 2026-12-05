import type { Technique } from '../../../types';

export default {
  id: 'dolly-in',
  category: 'movement',
  name: 'Dolly In',
  nameVi: 'Đẩy máy vào',
  aliases: ['Push in', 'Track in', 'Dolly forward', 'Travelling avant'],
  tagline: 'The camera rolls slowly toward a character, the frame tightening around their face just as something shifts inside their head.',
  definition:
    'A dolly in moves the entire camera toward the subject, usually on a dolly running on track. In the frame, the subject grows larger and the background narrows, and because the camera really changes position, the perspective changes: the foreground slips past the frame edges faster than the background, and the audience feels it is stepping into the space rather than just watching it get bigger.\n\nThat is the difference from a [[zoom]] in: a zoom only changes focal length while the camera stays put, every layer of the scene is magnified by the same ratio, and the image looks as flat as a cropped photo. A dolly in keeps the same focal length, so the face is not compressed, and the movement feels more physical. Combine a push in with a zoom in the opposite direction and you get a [[dolly-zoom]]; go the other way, pulling the camera back from the subject, and it is a [[dolly-out]].',
  purpose: [
    'Mark an inner moment: a slow push into a face tells the audience the character is realizing, deciding or changing, even when they say nothing.',
    'Build tension gradually: the distance shrinking inch by inch makes the audience hold its breath along with the scene, more effectively than a straight cut to a close-up.',
    'Direct attention: within a wide frame full of information, the push in picks out the most important thing for the audience.',
    'Draw the audience into the story world: in an opening scene, the camera moving into a house, a window or a room works as an invitation to step inside.',
    "Create a sense of being cornered: when the subject is something frightening or a closed door, the camera advances in place of the character's reluctant steps.",
  ],
  whenToUse: [
    'A character hears bad news, realizes the truth, or makes a decision they cannot take back.',
    'Long monologues or dialogue scenes that need rising emotional intensity without cutting.',
    'Opening a scene or a film, taking the audience from outside into a space.',
    'Ending a scene on a key detail: a photograph, a letter, an object whose meaning only emerges when the camera gets close enough.',
    'Do not push in on every dialogue scene just to “have movement”: once the push in becomes a habit, it loses its power to signal that something matters.',
  ],
  howTo: [
    'Define the start and stop by shot size, for example from a medium shot (MS) into a medium close-up (MCU) or a close-up (CU). Measure the actual distance on the floor, usually 1–3 m.',
    'Lay track straight toward the subject and level it with wooden wedges and a bubble. On a smooth floor you can run a soft-wheeled dolly without track.',
    'Choose a 32–50mm lens so the move reads clearly without distorting the face; a 24mm wide lens makes the push stronger and more dramatic, while a long lens makes the move almost invisible.',
    'Set speed by emotion: a slow push of 5–20 seconds lets a realization sink in, a fast push of 1–2 seconds delivers a shock. Time it so the camera stops just as the character finishes saying or thinking the key line.',
    'The dolly grip marks the stop on the track with tape, and the focus puller marks the start and end distances and pulls focus continuously as the distance closes.',
    "Keep the frame balanced throughout the move: the operator makes small pan and tilt adjustments so the character's eyes land in the right place in the final frame.",
    'On a budget: a 1 m slider for a short push, a gimbal with the operator walking slowly, or shoot wide at high resolution and punch in during post (note that this behaves like a zoom, with no parallax).',
  ],
  pitfalls: [
    'Using a zoom instead of a dolly and calling it a push in: there is no parallax, the shot looks flat and reads as television. If you have no dolly, at least use a gimbal.',
    'Pushing in without motivation: the audience waits for something important to happen and nothing does.',
    'Stopping with a jolt or drifting past the stop: rehearse with the dolly grip and have them decelerate over the last 20–30 cm.',
    'Losing focus on the final frame because the aperture is wide open and depth of field is thin at close-up size; rehearse repeatedly with the focus puller or stop down by one more stop.',
  ],
  specs: [
    { label: 'Equipment', value: 'Dolly + straight track, or a slider, gimbal' },
    { label: 'Distance', value: 'Usually 1–3 m' },
    { label: 'Lens', value: '32–50mm; 24mm for a dramatic push' },
    { label: 'Duration', value: '1–2 seconds for a shock; 5–20 seconds for a realization that sinks in' },
    { label: 'Camera crew', value: 'Operator, dolly grip, focus puller' },
  ],
  variants: [
    {
      name: 'Slow push in',
      text: 'A very slow push, almost imperceptible, lasting through an entire dialogue scene or a moment of silence. The audience feels tension rising without knowing why.',
    },
    {
      name: 'Fast push in',
      text: 'A quick push of a second or two into a face or an object, often with an accent in the sound. Close to a crash zoom but with natural perspective preserved.',
    },
    {
      name: 'Push in through a threshold',
      text: 'The camera moves through a window, a doorway or a fence into a new space. Often used to open a scene, sometimes combined with miniatures or digital compositing.',
    },
  ],
  examples: [
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: John L. Russell',
      scene:
        "Norman sits alone in a cell, wrapped in a blanket, while “Mother's” voice speaks inside his head. The camera moves slowly in on his face until he raises his eyes, looks straight into the lens and smiles.",
      why: "The push in takes the audience right into the place where the mother's personality has taken over. The more the distance closes, the more the final smile seems meant for the viewer alone.",
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Gordon Willis',
      scene:
        'At a family meeting, Michael, the youngest son who has stayed out of the business, lays out his plan to personally kill Sollozzo and the police captain McCluskey. The camera moves slowly in on him while Sonny and the others at first burst out laughing.',
      why: 'The slow push marks the moment Michael crosses the line. The camera gets there before the characters do, showing the audience the true heir before the family realizes it.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott',
      scene:
        'In the final scene, the camera moves slowly down a corridor of the Overlook Hotel to a photograph on the wall of a 1921 ball, then pushes in close on the face of Jack Torrance smiling in the crowd.',
      why: 'The push turns a piece of decor into an open-ended answer. The closer it gets, the surer the audience is that it is looking at Jack, and the harder it becomes to explain what he is doing there.',
    },
    {
      film: 'Hereditary',
      year: 2018,
      director: 'Ari Aster',
      craft: 'Cinematography: Pawel Pogorzelski',
      scene:
        "The opening: the camera glides across Annie's workshop full of miniature houses and then moves slowly into a model bedroom. When the room fills the frame it becomes a real room, and the father walks in to wake his son.",
      why: 'The push into the miniature declares the rules of the whole film: this family are puppets in a dollhouse, controlled by a hand they cannot see.',
    },
    {
      film: 'Portrait of a Lady on Fire',
      year: 2019,
      director: 'Céline Sciamma',
      craft: 'Cinematography: Claire Mathon',
      scene:
        "The final scene: years later, in a theater in Milan, Marianne sees Héloïse sitting on the far side of the auditorium. The orchestra plays the Presto from Vivaldi's “Summer,” the piece Marianne once played for her on the harpsichord. The camera, on a crane, moves slowly toward Héloïse as the music plays, and she weeps silently, trembles, then breaks into a laugh.",
      why: "The whole film revolves around the painter's gaze, and Claire Mathon has said the crew wanted to embody that gaze through the viewfinder. The uncut push gives the audience Marianne's eyes, while Héloïse never looks back. The distance closes gradually so the music and the memory can play out in full on a single face.",
    },
  ],
  history:
    "The moving camera appeared very early, when cameramen mounted their cameras on trains, boats or cars, but deliberately pushing the camera toward actors to tell a story only became common in the 1910s. Giovanni Pastrone's Cabiria (1914) used slow dolly pushes through massive sets, so famously that for a time camera movement was called the “Cabiria movement.”\n\nIn the 1920s German cinema took the technique much further: in [[fw-murnau|F. W. Murnau]]'s The Last Laugh (1924), Karl Freund mounted the camera on carts, elevators and even his own body, creating the “unchained camera” that influenced Hollywood. When sound arrived, heavy cameras sat in soundproof housings, and studios developed purpose-built dollies running on track or soft wheels to push the camera silently while recording sound.\n\n[[alfred-hitchcock|Hitchcock]] turned the push in into a tool for steering attention, taking the camera from a wide shot to a key detail. From the 1970s, Kubrick, Coppola and Spielberg used the slow push to mark moments of realization. Today sliders and gimbals make the push in so cheap that it shows up in every video, and that very ubiquity forces filmmakers to think harder about when a push is truly needed.",
  milestones: [
    { year: '1914', text: 'Cabiria uses slow dolly pushes through huge sets, and camera movement comes to be called the “Cabiria movement.”' },
    { year: '1924', text: "Murnau and Karl Freund's The Last Laugh ushers in the “unchained camera.”" },
    { year: '1930s', text: 'Purpose-built dollies on track allow silent camera pushes while recording synchronized sound.' },
    { year: '1960', text: 'Psycho ends with a slow push into the face of Norman Bates.' },
    { year: '1980', text: 'The Shining ends with a push into the 1921 photograph, one of the most analyzed push ins in film.' },
    { year: '2010s', text: 'Inexpensive sliders and gimbals bring the push in to everyday video.' },
  ],
  artistry:
    "The dolly in is cinema's way of saying “pay attention”: it does what a close-up does, but adds time and the feeling of drawing near. Because the camera moves through real space, the audience feels the push physically, the way they lean toward someone who is saying something important. A slow push into a face is one of the most effective ways to show thought without dialogue.\n\nThat power also wears out easily. Television dramas and commercials use the push in constantly for every line, and audiences have grown so used to it that it no longer signals anything. The pushes that stay in memory, such as those at the end of Psycho or The Shining, are used once, at the most important moment, and arrive at a stopping point that changes the meaning of the whole film.",
  ratings: { difficulty: 2, impact: 4, ubiquity: 5, cost: 2 },
  moods: ['tension', 'intimacy', 'revelation', 'subjectivity', 'dread'],
  related: [
    { id: 'dolly-out', note: 'The opposite move: pulling the camera away from the subject to widen the setting, isolate a character or close a scene.' },
    { id: 'zoom', note: 'The easiest to confuse: a zoom in magnifies the image with no parallax, while a dolly in really moves into the space.' },
    { id: 'dolly-zoom', note: "A push in combined with a zoom out to hold the subject's size while the perspective warps." },
    { id: 'close-up', note: 'A common destination for a push in: the shot is the path that leads from the wide shot to the close-up.' },
    { id: 'tracking-shot', note: 'Also a camera moving on track, but tracking usually goes sideways or follows a character, while a dolly in goes straight at the subject.' },
    { id: 'crash-zoom', note: 'The same goal of sudden emphasis but done with a zoom lens, faster and cruder than a fast push in.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book' },
    { title: 'Camera dolly', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_dolly' },
  ],
} satisfies Technique;
