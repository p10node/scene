import type { Technique } from '../../../types';

export default {
  id: 'crash-zoom',
  category: 'movement',
  name: 'Crash Zoom',
  nameVi: 'Zoom giật',
  aliases: ['Snap zoom', 'Whip zoom', 'Smash zoom'],
  tagline: 'The lens lunges at a face or a detail in just a few frames, like a visual slap or an exclamation mark.',
  definition:
    'A crash zoom is an extremely fast zoom, usually lasting a few frames to less than a second, going from a wide or medium size straight into a close-up or extreme close-up, or more rarely snapping back out. The frame seems sucked toward the subject; the movement is so fast that the image blurs during the zoom, then stops dead at the end point.\n\nUnlike an ordinary [[zoom]], which is slow and guides attention, a crash zoom is an accent: it marks a moment like the exclamation mark at the end of a sentence. Unlike a straight cut to a close-up, it keeps the audience within the same shot, so it feels like being physically yanked forward. It also differs from the [[dolly-zoom]]: a crash zoom does not bend the perspective but only magnifies extremely fast, so it feels crude, direct and often deliberately obvious.',
  purpose: [
    'Startle: the sudden zoom triggers a bodily reflex, marking a discovery, a threat or a shock before the audience has time to understand.',
    'Accent the rhythm: in a fight scene or fast cutting, the crash zoom acts like a drumbeat, landing on a punch, a gunshot or a note of music.',
    'Get a laugh: exaggerating a trivial reaction with the language of action films is a familiar comic formula.',
    'Quote a genre: the crash zoom instantly evokes Hong Kong martial arts films and 1970s exploitation cinema, adding a nostalgic or parodic color.',
    'Snatch a moment: in mock-documentary style, a hurried zoom feels like the operator has just caught something, heightening the sense of spontaneity.',
  ],
  whenToUse: [
    'The moment a character realizes or sees something important and an instant reaction is needed.',
    'Martial arts fights, gunfights and western-style standoffs that call for a jerky, stylized rhythm.',
    'Comedy: inflating small actions such as setting down a cup, stamping a document or shooting a sideways glance.',
    'Mock-documentary or mockumentary films: the operator “catches” an expression.',
    'Avoid it in serious drama with a restrained tone; a crash zoom always carries a touch of self-consciousness and easily breaks the mood.',
  ],
  howTo: [
    'Choose a zoom lens with a wide range, at least 4×, for example 25–100mm or 24–290mm. The wider the range, the stronger the zoom over the same duration.',
    'Line up the target frame first: place the subject where it will still sit fully inside the frame at full telephoto, usually dead center, because there is no time to reframe during the zoom.',
    'Focus at the final focal length. With a parfocal lens, focus at the long end and then back out to the wide end, and focus will hold throughout the zoom.',
    'Zoom by hand very decisively over 4–12 frames (at 24 fps); attach a long zoom lever to the lens ring to turn it faster. Zoom motors are usually too slow.',
    'Lock the tripod down firmly: at the end of the zoom, small vibrations are magnified into big jolts. You can accept a little bounce if you want a rough 1970s texture.',
    'Coordinate sound and editing: a crash zoom almost always needs a whoosh, an impact sound or a music hit at the stop to land with force.',
    'Budget option: shoot the wide shot at high resolution and punch in with keyframes in post over 3–8 frames, adding motion blur to fake an optical zoom.',
  ],
  pitfalls: [
    'Overuse: a crash zoom at every moment means nothing stands out anymore and the film looks like it is parodying itself.',
    'A stop that misses the frame: the subject slides to the edge or loses the top of the head at telephoto. Rehearse a few times and mark the final composition.',
    'Losing focus at the long end because the lens is not parfocal; test the lens first and focus at the longest focal length.',
    'Tonal mismatch: a crash zoom dropped into a tragic scene can easily make the audience laugh unintentionally.',
  ],
  specs: [
    { label: 'Duration', value: '4–12 frames, about 0.2–0.5 seconds at 24 fps' },
    { label: 'Zoom range', value: 'At least 4×, usually from a medium shot into a close-up or extreme close-up' },
    { label: 'Equipment', value: 'Parfocal zoom lens, hand zoom lever, solid tripod' },
    { label: 'Accompanying sound', value: 'Whoosh, impact sound, music hit or accent sting' },
  ],
  variants: [
    {
      name: 'Crash zoom in',
      text: 'The most common: lunging from a wide size into an eye, a hand or an object. Used for discoveries, shocks and moments of confrontation.',
    },
    {
      name: 'Crash zoom out',
      text: 'Snapping back from a close shot to a wide shot, usually to reveal an ironic situation or the emptiness around a character; often used in comedy.',
    },
    {
      name: 'Strike-accent zoom',
      text: 'The Shaw Brothers martial arts style: a fast zoom into a blow, a weapon or a face, then a cut to another angle, matching the rhythm of attack and pause.',
    },
    {
      name: 'Graphic snap zoom',
      text: 'The Wes Anderson style: quick, clean zooms within symmetrical frames, more graphic and dryly comic than dramatic.',
    },
  ],
  examples: [
    {
      film: 'The 36th Chamber of Shaolin',
      year: 1978,
      director: 'Lau Kar-leung',
      scene:
        "The sequences in which San Te (Gordon Liu) works his way through the training chambers of the Shaolin temple and then enters into combat. In Lau Kar-leung's familiar manner, when the movement pauses, the camera zooms quickly into a detail such as a hand or a gaze, then cuts to another angle and zooms out as the fight resumes.",
      why: 'The zoom matches the rhythm of strike and pause in martial arts, making camera movement part of the choreography. David Bordwell has called the rapid zoom perhaps the most notorious device of Hong Kong swordplay films, and praised “precise zooming” as part of how Lau staged fights of unprecedented complexity.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott',
      scene:
        'Wendy wakes up, looks into the mirror and sees the word “REDRUM” that Danny has written on the door appear as “MURDER”; the moment is punctuated by a crash zoom. Near the end of the film, as she runs through the lobby of the Overlook Hotel and comes upon the body of the cook Hallorann, the camera crash zooms into the corpse again.',
      why: "Kubrick, famous for gliding shots on track and Steadicam, reserves crude, sudden zooms for moments of horrified realization. The visual break in tone transmits Wendy's shock directly to the audience.",
    },
    {
      film: 'Kill Bill: Vol. 1',
      year: 2003,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Robert Richardson',
      scene:
        "Vernita Green opens the door of her Pasadena house and recognizes The Bride. The camera crash zooms into The Bride's eyes, then the film flashes to images from the past as the music shrieks like a siren.",
      why: "Tarantino's script specifies a “Shaw Brothers” zoom here. It is both the reflex of recognizing an enemy and a tribute to the genre, setting the half-serious, half-joking tone of the whole film.",
    },
    {
      film: 'Hot Fuzz',
      year: 2007,
      director: 'Edgar Wright',
      craft: 'Cinematography: Jess Hall',
      scene:
        "Police officer Nicholas Angel's chores, from filling in paperwork and locking doors to taking up his new post in the village of Sandford, are cut into a chain of crash zooms and ultra-fast cuts with whooshes like an American action film.",
      why: 'Wright dresses the most tedious tasks in the language of a blockbuster action film. The mismatch between grand form and trivial content is the joke.',
    },
  ],
  history:
    'The crash zoom could only emerge once zoom lenses were fast and sharp enough for feature films, that is, from around the late 1950s, when Angénieux solved the problem of holding focus during a zoom. Before that, the only way to “lunge” at a face was a straight cut or a fast dolly move, both slower and much more expensive.\n\nIn the 1960s and 1970s, the fast zoom became a hallmark of low-budget genre cinema in many places: Italian westerns, European horror films, and above all the wuxia and kung fu films of the Shaw Brothers studio in Hong Kong. David Bordwell points out that the zoom was still rare at the start of the wuxia wave, but by the 1970s directors such as Chang Cheh and Lau Kar-leung were using it as punctuation, zooming into a blow or a glance and then cutting to another angle, in step with the rhythm of attack and pause in martial arts. American television of the same period also used fast zooms heavily.\n\nBecause of its association with cheap films, the crash zoom was shunned by mainstream Hollywood throughout the 1980s. It returned as a quotation: [[quentin-tarantino|Quentin Tarantino]] wrote “Shaw Brothers zoom” straight into the script of Kill Bill (2003), [[edgar-wright|Edgar Wright]] turned it into a comic tool in Hot Fuzz (2007), and [[wes-anderson|Wes Anderson]] uses the snap zoom as a graphic flourish. Mock-documentary television series of the 2000s also exploited the hurried zoom to create the feeling of an operator snatching real moments.',
  milestones: [
    { year: '1956', text: 'Angénieux solves the problem of holding focus during a zoom, opening the way for fast zooms usable in fiction features.' },
    { year: '1970s', text: 'Shaw Brothers kung fu films turn the crash zoom into the punctuation of their fights.' },
    { year: '1978', text: "Lau Kar-leung's The 36th Chamber of Shaolin uses precise zooming as part of the choreography." },
    { year: '2003', text: 'Kill Bill: Vol. 1 revives the crash zoom as a deliberate quotation of Hong Kong cinema and Italian westerns.' },
    { year: '2007', text: 'Hot Fuzz turns the crash zoom into a comic tool, parodying the language of American action films.' },
  ],
  artistry:
    "The crash zoom is a technique that is never neutral: it always announces its own presence. In Hong Kong wuxia films that roughness is part of the aesthetic, matching the stylized choreography and the pounding score. But precisely because it is tied to the cheap films of the 1970s, it carries a layer of cultural meaning: using a crash zoom today is almost always a conscious choice, a wink to audiences who know their films.\n\nThe best practitioners understand that layer of meaning. Tarantino uses it as a loving quotation, Edgar Wright uses it to poke at the exaggeration of action films, and Kubrick reserves it for a few moments of shock in The Shining to break the film's otherwise smooth flow. The crash zoom becomes a cliché when filmmakers use it as an off-the-shelf effect to create “energy” without reason, or when it appears so often that the audience is no longer startled.",
  ratings: { difficulty: 2, impact: 4, ubiquity: 3, cost: 1 },
  moods: ['energy', 'comedy', 'revelation', 'tension'],
  related: [
    { id: 'zoom', note: 'The slow version of the same move: it guides attention instead of startling.' },
    { id: 'whip-pan', note: "The crash zoom's sibling: also an extremely fast move that creates blur and energy, but sweeping horizontally." },
    { id: 'dolly-zoom', note: 'Also serves a shock of realization, but more subtly, bending the perspective instead of just magnifying.' },
    { id: 'smash-cut', note: 'An abrupt cut also startles; a crash zoom does it within a single shot.' },
    { id: 'handheld', note: 'A frequent pairing in mock-documentary style: the camera shakes and zooms hurriedly to snatch a detail.' },
    { id: 'extreme-close-up', note: 'A common destination for a crash zoom: the eyes, a hand, a key object.' },
  ],
  references: [
    { title: 'Another Shaw Production: Anamorphic Adventures in Hong Kong', author: 'David Bordwell', year: 2009, kind: 'article', note: 'Analysis of how Shaw Brothers wuxia films use fast zooms as the punctuation of their fights.' },
    { title: 'Edgar Wright: How to Do Visual Comedy', author: 'Every Frame a Painting', year: 2014, kind: 'video' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Whip zoom', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Whip_zoom' },
  ],
} satisfies Technique;
