import type { Technique } from '../../../types';

export default {
  id: 'wide-angle-lens',
  category: 'lens',
  name: 'Wide-Angle Lens',
  nameVi: 'Ống kính góc rộng',
  aliases: ['Wide lens', 'Short lens'],
  tagline: 'Takes in the whole room in one frame and exaggerates everything near the camera: noses get bigger, corridors get longer, footsteps get faster.',
  definition:
    'A wide-angle lens has a focal length shorter than a normal lens, that is, below about 35mm on a full-frame sensor (below about 24mm on Super 35), giving a horizontal angle of view of 54 degrees or more. Below 18mm on full frame is usually called ultra-wide. In the frame, a wide lens takes in a lot of space, holds deep focus, and makes the distance between foreground and background look greater than it really is.\n\nIt is important to understand the cause correctly: focal length only determines the angle of view, while perspective is determined by the distance from camera to subject. Because a wide lens takes in so much, the operator has to bring the camera very close for the subject to be large enough, and it is that close distance that makes near objects swell and distant ones shrink. Unlike the [[fisheye-lens|fisheye lens]], an ordinary wide-angle lens is rectilinear: straight lines stay straight and are only stretched toward the edges of the frame.',
  purpose: [
    'Binding the character to the environment: the face and the room share the frame and are both sharp, so the audience reads people through the places they live.',
    'Exaggerating depth: a large foreground and a small background make the space look bigger and deeper, and the ceiling and floor become lines that pull the eye.',
    'Heightening the sense of speed: objects moving toward or away from the camera change size very quickly, so a single step looks like a lunge.',
    'Distorting to unsettle or to amuse: a face shot up close on a wide lens gets a stretched nose and receding ears, suiting twisted, paranoid or ridiculous characters.',
    'Putting the audience in the middle of the action: the camera has to stand right next to the actors, so viewers feel they are inside the scene rather than watching from afar.',
  ],
  whenToUse: [
    'Tight spaces that need to be seen in full: cockpits, cars, rented rooms, corridors, where the camera cannot back up any farther.',
    'Scenes staged in depth, with several layers of action from right at the camera to the far end of the room that need to be sharp together.',
    'Handheld or Steadicam long takes following a character: a wide lens hides shake well and makes focus easier to hold.',
    'Low angles that emphasize power or menace, when you want the character to fill the frame and the ceiling to bear down.',
    'Avoid it for close-ups that need a natural, flattering face: below 28mm on full frame at less than 1 m, the face distorts noticeably.',
  ],
  howTo: [
    'Choose the focal length by the amount of distortion you can accept: 28–35mm full frame (18–24mm Super 35) looks natural; at 18–24mm space starts to visibly stretch; below 18mm the effect is pronounced.',
    'Bring the camera close instead of standing back: put a foreground element 0.3–1 m from the lens to create a near layer, or the frame will just be an empty wide shot.',
    'Keep the camera level when you want architecture to stand straight: tilting down or up just a few degrees makes vertical lines converge. Conversely, tilt up deliberately from a height of 0.5–1 m to exploit that effect for a low angle.',
    'Keep faces near the center of the frame. The closer to the edge, the more a head stretches horizontally, especially below 21mm.',
    'Use the depth of field: at 24mm on full frame, f/8, focused at about 2.5 m, everything from about 1.2 m to infinity is sharp, which suits blocking where actors walk from far away right up to the camera.',
    "Control light and gear: the wide view easily catches lamps, stands, the boom and the camera's shadow. Hide lights in the ceiling, use practicals, and check all four edges of the frame before every take.",
    "On a budget: a 16–35mm f/4 zoom or an old 24mm prime is enough; a phone's main camera is already the equivalent of 24–26mm.",
  ],
  pitfalls: [
    'Thinking the wide lens distorts by itself: standing far away and shooting wide just gives a flat frame with tiny characters. The effect only appears when the camera is close to the subject.',
    'Close-ups on too wide a lens without intent: a big nose, a bulging forehead, and the audience finds the character odd even though the scene does not call for it.',
    'Horizons and pillars leaning because the camera is a few degrees off; use a bubble level or grid lines on the monitor.',
    'Fast pans on an ultra-wide lens make the frame edges stretch and contract, causing dizziness; pan slowly or move the camera instead.',
    'A diluted frame: it takes in so much that there is no point of emphasis. You always need an object or a person in the near layer.',
  ],
  specs: [
    { label: 'Focal length (full frame)', value: '18–35mm; below 18mm is ultra-wide' },
    { label: 'Focal length (Super 35)', value: 'About 12–24mm' },
    { label: 'Horizontal angle of view', value: 'About 54° (35mm) to 100° (15mm) on full frame' },
    { label: 'Distance to subject', value: '0.3–1.5 m to clearly see the perspective effect' },
    { label: 'Common apertures', value: 'f/5.6–f/11 when deep focus is needed' },
  ],
  variants: [
    {
      name: 'Moderate wide (28–35mm full frame)',
      text: 'Close to natural vision, with little distortion; the familiar storytelling focal length of documentaries and interior dialogue films.',
    },
    {
      name: 'Wide (18–24mm)',
      text: "Space visibly stretches, with ceiling and floor both in frame. This is the focal range of Citizen Kane and most of Terry Gilliam's films.",
    },
    {
      name: 'Ultra-wide (below 18mm)',
      text: 'Strong distortion at the edges of the frame, with faces near the camera warped like caricatures. Suits hallucinations, black comedy and handheld action right up against the actors.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland',
      scene:
        'In the Inquirer office after the election defeat, Kane and Leland talk amid the cluttered room. The camera sits at floor level, the wide lens angled up, the ceiling clearly visible above the two men.',
      why: 'The wide lens stopped well down holds focus from the person next to the camera to the far end of the room, while the low angle makes Kane both towering and crushed by his own space.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      director: 'Orson Welles',
      craft: 'Cinematography: Russell Metty',
      scene: 'Captain Hank Quinlan makes his entrance, stepping out of a car in a frame shot from below on a very wide lens. His body fills almost the entire frame.',
      why: "Welles used an 18.5mm lens close to the actor to turn Quinlan's body into a bloated, misshapen mass. The character's moral rot shows in his very shape.",
    },
    {
      film: 'A Clockwork Orange',
      year: 1971,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott',
      scene: "Alex's gang bursts into the home of the writer Alexander. A handheld camera with an ultra-wide lens stays close on the masked faces, the room twisting with every movement.",
      why: 'The ultra-wide lens makes the violence look like a grotesque performance, exactly the way Alex sees the world. The audience is dragged into the middle of the scene with no safe distance.',
    },
    {
      film: 'Brazil',
      year: 1985,
      director: 'Terry Gilliam',
      craft: 'Cinematography: Roger Pratt',
      scene: "Sam Lowry walks through the offices of the Ministry of Information: endless corridors, desks and ducts crammed into the frame, bureaucrats' faces pushed right up to the lens.",
      why: "Gilliam shot on wide lenses so often that the 14mm became jokingly known in the trade as “the Gilliam.” Swollen space and distorted people create the film's suffocating bureaucratic world.",
    },
    {
      film: 'Fallen Angels',
      year: 1995,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle',
      scene:
        'The opening: the female partner sits smoking right next to the lens, her hand trembling, while the hitman sits farther back. The ultra-wide lens makes him look far away even though the two are almost shoulder to shoulder.',
      why: "A wide lens placed very close makes two people side by side seem meters apart: intimate in camera position, lonely in perspective, exactly the film's theme.",
    },
    {
      film: 'The Revenant',
      year: 2015,
      director: 'Alejandro González Iñárritu',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene:
        "Hugh Glass crawls after the bear attack. The camera is a few tens of centimeters from Leonardo DiCaprio's face, his breath fogging the front element, the snowy forest opening up behind him.",
      why: "The wide lens shows at once the pain on the face and the cold vastness of nature. The extremely close camera makes the audience feel the character's body rather than merely watch it.",
    },
  ],
  history:
    'In the first three decades of cinema, the 50mm was the default lens and a 35mm was already considered wide. Shorter lenses were slow, with dark, soft edges, so they were used only when a large set had to be taken in. In the late 1930s, anti-reflective coatings and faster film stocks made wide lenses usable on the soundstage.\n\n[[gregg-toland|Gregg Toland]] was the one who turned it into a style. In Citizen Kane (1941) he used lenses around 24mm stopped well down, combining [[deep-focus|deep focus]] with low angles that showed ceilings. [[orson-welles|Orson Welles]] went further with an 18.5mm lens in Touch of Evil (1958). In 1950, Pierre Angénieux introduced the Retrofocus design, which made it possible to build short focal length lenses while leaving enough room behind them for the mirror of a reflex camera, paving the way for a generation of lighter, cheaper wide lenses.\n\nIn the 1960s and 1970s, ultra-wide lenses such as the Kinoptik 9.8mm went hand in hand with handheld cameras. Stanley Kubrick used one in A Clockwork Orange, then combined wide lenses with the Steadicam in The Shining (1980). In the 1980s and 1990s, Terry Gilliam, the Coen brothers, Jean-Pierre Jeunet and [[wong-kar-wai|Wong Kar-wai]] used wide lenses close to the face as a signature. From the 2010s, [[emmanuel-lubezki|Emmanuel Lubezki]] popularized shooting on 12–21mm lenses right up against the actors in long takes, while phones and action cameras made the wide angle the default way of seeing in everyday video.',
  milestones: [
    { year: '1941', text: "Citizen Kane: Gregg Toland uses lenses around 24mm stopped well down, bringing wide angles and ceilings into Hollywood's vocabulary." },
    { year: '1950', text: 'Pierre Angénieux introduces the Retrofocus design, the foundation of wide-angle lenses for reflex cameras.' },
    { year: '1958', text: "Touch of Evil: by Orson Welles's own account, practically every shot is made with an 18.5mm lens, turning perspective distortion into a style." },
    { year: '1971', text: 'A Clockwork Orange: Kubrick goes handheld with the ultra-wide Kinoptik 9.8mm for the violent scenes.' },
    { year: '1985', text: 'Brazil: Terry Gilliam uses the 14mm so often that it earns the nickname “the Gilliam.”' },
    { year: '2015', text: 'The Revenant: Lubezki shoots almost the entire film on 12–21mm lenses, with natural light and the camera close to the actors.' },
  ],
  artistry:
    "The wide-angle lens is the tool of filmmakers who believe in space. It forces the director to stage in depth, forces the production designer to build all four walls and the ceiling, and gives back an image the audience can explore with their own eyes. André Bazin praised the work of Welles and Toland precisely because it preserved the continuity of space instead of chopping it up through editing.\n\nThe wide lens's limit lies in the face. Used close up, it easily turns characters into caricatures, and when an entire film is distorted, the distortion stops meaning anything. Its best users all have a clear reason: Welles used it for power and decay, Gilliam for an absurd world, Wong Kar-wai for loneliness in a crowd, Lubezki for bodily experience. Shooting wide and close in long takes was fresh in the mid-2010s but has since become a formula of “prestige” filmmaking and deserves to be reconsidered like any other choice.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['awe', 'unease', 'energy', 'power', 'isolation'],
  related: [
    { id: 'telephoto-lens', note: 'The opposite pole: a telephoto forces the camera back so space is compressed, while a wide lens brings the camera close so space stretches.' },
    { id: 'normal-lens', note: 'The neutral reference point: no stretching, no compression, a perspective close to what the eye perceives.' },
    { id: 'fisheye-lens', note: 'The next step in width, but accepting curved lines instead of keeping them straight.' },
    { id: 'deep-focus', note: 'A wide lens stopped down is the easiest way to get deep focus; the two techniques almost always go together.' },
    { id: 'low-angle', note: "A low angle plus a wide lens exaggerates the character's stature and brings the ceiling into frame." },
    { id: 'dolly-zoom', note: 'The wide end of a dolly zoom is exactly the space-stretching effect of a wide-angle lens.' },
    { id: 'depth-staging', note: 'Multilayered staging in depth needs a wide lens so all the layers fit in the frame and stay sharp.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'The chapter on lens optics and perspective.' },
    { title: "The Filmmaker's Eye: The Language of the Lens", author: 'Gustavo Mercado', year: 2019, kind: 'book' },
    { title: 'On the History of Film Style', author: 'David Bordwell', kind: 'book', note: 'Analyzes the depth staging of Welles, Wyler and Toland.' },
    { title: 'Wide-angle lens', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Wide-angle_lens' },
  ],
} satisfies Technique;
