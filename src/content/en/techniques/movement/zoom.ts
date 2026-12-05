import type { Technique } from '../../../types';

export default {
  id: 'zoom',
  category: 'movement',
  name: 'Zoom',
  nameVi: 'Zoom (thu phóng ống kính)',
  aliases: ['Zoom in', 'Zoom out', 'Optical zoom'],
  tagline: 'The camera stays in one place and only the lens enlarges or shrinks the frame, like a gaze that suddenly sharpens or lets go.',
  definition:
    'A zoom changes the focal length of the lens during the shot: zooming in (toward telephoto) makes the subject grow and the frame narrow, zooming out (toward wide angle) opens up the frame and brings more space into the image. The camera does not move; only the lens groups inside the barrel shift, so the move requires a zoom lens (a variable focal length lens) rather than a prime.\n\nUnlike a [[dolly-in]], where the camera really moves closer and the foreground and background layers slide past each other with parallax, a zoom preserves the perspective: every layer of space is magnified by the same ratio, like a photograph being stretched. That is why audiences read a zoom as the attention of an observer standing at a distance, not as a body moving through space. A very fast zoom is a [[crash-zoom]]; a zoom combined with a dolly moving the opposite way becomes a [[dolly-zoom]].',
  purpose: [
    "Direct attention: a zoom in picks out a face or a detail from the wide shot without cutting, as if the viewer's own gaze had come to rest there.",
    'Place a character in their environment: a zoom out from a detail to a wide shot makes the character smaller, isolated or dominated by the surroundings.',
    'Suggest being watched: the camera stays far away and only “looks closer,” so a slow telephoto zoom evokes binoculars, a surveillance camera, the eye of a voyeur.',
    'Keep long scenes continuous: a zoom allows a change of shot size within one take, keeping the performance and real time from being chopped up.',
    'Create critical distance: the flat perspective and artificiality of the zoom remind the audience that someone is choosing the frame for them.',
  ],
  whenToUse: [
    'Crowded scenes or real locations where track cannot be laid, and you need to go from a wide shot to a medium shot in one take.',
    'Documentary, observational and mock-documentary films: the camera operator reacts to an unexpected event by zooming in to find the detail.',
    'Opening or closing scenes that need to go from detail to wide shot, or the reverse, to say something about the relationship between people and their environment.',
    'Stories about surveillance, eavesdropping and stalking: a long telephoto zoom from a distance looks like the lens of someone watching.',
    'Avoid it when you want the audience to step into the space with the character; a dolly or gimbal then gives a more real sense of depth.',
  ],
  howTo: [
    'Choose the right zoom lens: cine zooms such as the Angénieux Optimo 24–290mm or Fujinon 25–300mm for features; an 18–80mm or 24–70mm for small crews. A parfocal lens holds focus as the focal length changes; many still-photo varifocal lenses will drift.',
    'Decide the start and end points: mark both focal lengths on the zoom ring, for example from 35mm (medium shot) to 105mm (close-up), and check the composition at both ends before rolling.',
    'Put the camera on a tripod with a fluid head or on a dolly. At the long end every vibration is magnified: lock the tripod down and avoid touching the camera body while zooming.',
    'Use a zoom motor or a variable-speed zoom control to ease in and ease out at both ends of the shot; turning the zoom ring directly by hand jerks very easily.',
    'Watch the aperture: many zoom lenses lose light at the long end (ramping). Set the stop to a value the lens can hold across the whole range, for example T4 if the lens only reaches T2.8 at the wide end.',
    'Combine with a slight pan or tilt to avoid the feeling of “enlarging a photo”: the operator reframes on the actors during the zoom, the way Altman or Rossellini did.',
    'Budget option: shoot in 4K or 6K and crop in gradually in post for a 1080p frame; you get about 2–3× before the image loses detail.',
  ],
  pitfalls: [
    'Random, constant, unmotivated zooming: the “home video zoom” makes the image look amateurish and tires the viewer.',
    'Using a zoom instead of a dolly when the audience needs to move into the space: the image is flat, lacks parallax, and the emotion is much weaker.',
    'Uneven speed and a jerk at the stop. Use a variable-speed zoom motor and rehearse a few times with marks.',
    'Losing focus or light mid-shot because the lens is not parfocal or the aperture changes with focal length. Test the lens at both ends of its range before shooting.',
    'Image shake at the long end because of a weak tripod or wind; use a heavy tripod and sandbags and avoid touching the camera body.',
  ],
  specs: [
    { label: 'Equipment', value: 'Parfocal cine zoom, zoom motor or zoom control, fluid head tripod' },
    { label: 'Typical zoom range', value: '3×–12×, e.g. 18–80mm, 25–250mm, 24–290mm' },
    { label: 'Speed', value: 'Slow zoom 10–60 seconds; normal zoom 2–5 seconds' },
    { label: 'Aperture', value: 'Set by the maximum stop at the long end to avoid light loss' },
  ],
  variants: [
    {
      name: 'Zoom in and zoom out',
      text: 'A zoom in narrows the frame to emphasize the subject; a zoom out widens the frame to place the subject in context. The direction of the zoom determines whether it feels like focusing or letting go.',
    },
    {
      name: 'Slow zoom',
      text: 'Lasting tens of seconds, almost imperceptible. Kubrick uses it in Barry Lyndon to move from a detail to the whole painting; horror films use it to create quiet unease.',
    },
    {
      name: 'Observational, documentary zoom',
      text: 'The operator zooms in to find the detail as the event unfolds, with hurried reframing. This is the language of documentary, live television and mockumentaries such as The Office.',
    },
    {
      name: 'Zoom combined with movement',
      text: "A zoom performed together with a pan, tilt or dolly to hide the zoom's artificiality. When the dolly and the zoom go in opposite directions, the shot becomes a dolly zoom.",
    },
    {
      name: 'Crash zoom',
      text: 'An extremely fast zoom over a few frames to startle, accent the rhythm or get a laugh; associated with Hong Kong martial arts films and 1970s exploitation cinema.',
    },
  ],
  examples: [
    {
      film: 'The Rise of Louis XIV',
      year: 1966,
      director: 'Roberto Rossellini',
      scene:
        'The ceremonies and deliberations of the court at Versailles are filmed in long takes with few reverse angles. A Pancinor zoom lens, which Rossellini operated himself by remote control through a motor unit, tightens or widens the frame on the characters in place of cuts.',
      why: 'The zoom preserves the real time of the ceremonies, letting the audience observe power at work through each procedure like a historian, rather than having it dramatized by editing.',
    },
    {
      film: 'McCabe & Mrs. Miller',
      year: 1971,
      director: 'Robert Altman',
      craft: 'Cinematography: Vilmos Zsigmond',
      scene:
        'In the saloon and the muddy streets of the mining town of Presbyterian Church, the camera keeps zooming slowly and panning gently, picking a face out of the crowd while the dialogue overlaps.',
      why: 'The zoom lets Altman avoid deciding in advance who is at the center: the audience overhears and glances around like someone standing in the saloon, and the whole town becomes a collective character.',
    },
    {
      film: 'The Conversation',
      year: 1974,
      director: 'Francis Ford Coppola',
      scene:
        "The opening: looking down from high above on San Francisco's Union Square at midday, the camera zooms very slowly into the crowd, gradually finding a couple being bugged by Harry Caul's team.",
      why: 'The long telephoto zoom from a distance is the gaze of the surveillant. From the very first frame, the audience is put in the position of the watcher, which is exactly the moral question of the whole film.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott',
      scene:
        'Many scenes open on a detail, a single character or a small group, then zoom back very slowly until they reveal a whole landscape or drawing room composed like an 18th-century oil painting.',
      why: "The zoom out turns people into details in a large painting, underlining the narrator's ironic distance and Barry's smallness before the social order he is trying to climb.",
    },
    {
      film: 'Tale of Cinema',
      year: 2005,
      director: 'Hong Sang-soo',
      scene:
        "Hong's first film to use the zoom. In long takes, the camera holds still at a medium size, then suddenly zooms into a character's face in the middle of a conversation instead of cutting to a close-up.",
      why: 'The deliberately slightly clumsy zoom keeps the long take continuous while creating an ironic distance from the characters. From then on the zoom became a signature in almost every Hong film that followed.',
    },
  ],
  history:
    'A lens that could change focal length while staying in focus was patented by Clile C. Allen in 1902, and the opening scene of It (1927) with Clara Bow is often cited as one of the earliest zooms on screen. In 1932 Bell & Howell and Cooke introduced the Varo 40–120mm lens for 35mm cameras. But zoom lenses of the time were slow, heavy and soft, so classical Hollywood relied almost entirely on primes and moved the camera with dollies and cranes.\n\nThe turning point came after World War II. Around 1950 Roger Cuvillier designed the Pan-Cinor for SOM-Berthiot; in 1956 Pierre Angénieux solved the problem of holding focus while zooming with a mechanical compensation system, then produced 10:1 lenses (12–120mm for 16mm, 25–250mm for 35mm) and received an Academy technical award in 1964. Television and documentary embraced the zoom first, because it let one operator change shot size without track.\n\nThe mid-1960s to the mid-1970s were the golden age of the zoom: Rossellini used it for his historical television films, Hong Kong wuxia films used fast zooms to accent blows, Robert Altman had the camera zoom and pan constantly, and [[stanley-kubrick|Kubrick]] built all of Barry Lyndon on slow zoom outs. Overuse in commercial film and television made the zoom seem cheap from the late 1970s; many cinematographers came to use zoom lenses only as a convenient way to change focal length between shots.\n\nSince the 2000s the zoom has returned as a conscious choice: mockumentaries such as The Office use the documentary zoom for comedy, Hong Sang-soo made the zoom his signature from Tale of Cinema (2005), and [[quentin-tarantino|Quentin Tarantino]] and [[wes-anderson|Wes Anderson]] revive the zoom as a quotation of 1970s cinema.',
  milestones: [
    { year: '1902', text: 'Clile C. Allen is granted a patent for a lens that changes focal length while staying in focus, often regarded as the first true zoom lens.' },
    { year: '1927', text: 'The opening scene of It (Clara Bow) is often cited as one of the earliest zooms in a fiction feature.' },
    { year: '1932', text: 'Bell & Howell and Cooke produce the Varo 40–120mm, the first commercial zoom lens for 35mm cameras.' },
    { year: '1956', text: 'Pierre Angénieux introduces a mechanical compensation system that holds focus precisely during a zoom.' },
    { year: '1964', text: 'Angénieux receives an Academy technical award for his 10:1 zoom lenses, opening the way for the wave of zooms in fiction features.' },
    { year: '1975', text: 'Barry Lyndon makes the slow zoom out the visual principle of an entire film.' },
    { year: '2005', text: 'Hong Sang-soo starts using the zoom in Tale of Cinema, beginning a signature that runs through his whole career.' },
  ],
  artistry:
    'The zoom is the technique that has been looked down on longest in the grammar of camera movement. Many classical cinematographers dismissed it as fake because it has no parallax: the human body can only move closer, it cannot magnify. But that very artificiality is its value. A zoom does not simulate a person stepping into the scene; it simulates attention, a deliberate gaze from a distance, which ties it naturally to themes of observation, surveillance and critical distance.\n\nThe best users of the zoom all turned it into an idea rather than a convenience: Rossellini used it to observe history, Altman to democratize the frame within a crowd, Kubrick to turn people into paintings, Hong Sang-soo to slip a wry smile into the middle of a romantic scene. The zoom becomes a cliché when it is just a lazy way to enlarge the image without moving the camera, or when it is used constantly without any rule. A good zoom can always answer the question: who is looking, and why are they looking closer at this precise moment?',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 2 },
  moods: ['objectivity', 'revelation', 'isolation', 'unease'],
  related: [
    { id: 'dolly-in', note: 'Also makes the subject grow, but the camera really moves in, with parallax and depth; a zoom keeps the perspective unchanged.' },
    { id: 'crash-zoom', note: 'The extremely fast version of the zoom, used to startle, accent the rhythm or get a laugh.' },
    { id: 'dolly-zoom', note: "A zoom combined with a dolly in the opposite direction to bend the perspective while holding the subject's size." },
    { id: 'telephoto-lens', note: 'The long end of a zoom lens: it compresses space and magnifies shake.' },
    { id: 'prime-vs-zoom', note: 'Choosing a fixed focal length lens or a zoom lens determines whether you can zoom within the shot.' },
    { id: 'long-take', note: 'A zoom allows changes of shot size within a long take without cutting, as Rossellini and Hong Sang-soo do.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    {
      title: 'Film Style and Technology: History and Analysis',
      author: 'Barry Salt',
      kind: 'book',
      note: 'The technical history of the zoom lens and how the zoom was used across different periods.',
    },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Zoom lens', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Zoom_lens' },
  ],
} satisfies Technique;
