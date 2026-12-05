import type { Technique } from '../../../types';

export default {
  id: 'deep-focus',
  category: 'lens',
  name: 'Deep Focus',
  nameVi: 'Lấy nét sâu',
  aliases: ['Pan-focus', 'Deep-focus cinematography'],
  tagline: 'A hand at the lens, a person mid-room and a window at the far end of the house are all sharp at once, leaving the audience free to choose where to look.',
  definition:
    "Deep focus is a way of shooting that keeps every layer of the frame, from a foreground less than a meter from the camera to a distant background, equally sharp in a single shot. Optically it means a very large depth of field, achieved by combining four factors: a small aperture, a short focal length, a focus point set just far enough away, and a film format or sensor that is not too large. The price is a great deal of light.\n\nDeep focus should be distinguished from [[depth-staging|staging in depth]]. Staging in depth is the director's job: arranging actors and action in layers near and far. Deep focus is the cinematographer's job: making those layers sharp together. The two often go hand in hand but do not have to. Its direct opposite is [[shallow-focus|shallow focus]], where the camera makes the choice for the audience.",
  purpose: [
    'Handing the choice to the audience: when everything is sharp, viewers decide for themselves whom to watch, as if standing in a real room.',
    'Showing relationships within one frame: the person making a decision in the foreground and the person who bears the consequences in the background share the image, with no need to cut back and forth.',
    'Preserving time and space intact: action unfolds continuously across several layers, giving the scene the weight of something really happening.',
    'Creating meaningful ambiguity: no cut or focus point tells the audience what matters, so the scene opens up to several readings.',
    "Binding people to their environment: a sharp setting becomes part of the character's personality and circumstances.",
  ],
  whenToUse: [
    'Scenes with several characters doing parallel things at different distances in the same space.',
    'Long takes in which actors keep moving between foreground and background.',
    'When you want a distant detail to quietly change the meaning of what is happening up close.',
    'Physical comedy and films of social observation, where many small things happen at once in a wide frame.',
    "Avoid it when the scene has a single point of interest and a cluttered background: with everything equally sharp, the background competes with the actor's face.",
  ],
  howTo: [
    'Choose a wide lens: 18–28mm on full frame, 14–21mm on Super 35. The shorter the focal length, the greater the depth of field at the same aperture.',
    'Stop down to f/8–f/16. Avoid going past f/16 on Super 35 or f/22 on full frame, because diffraction softens the entire frame.',
    'Focus at the hyperfocal distance rather than on the actor. For example, with a 24mm lens on full frame at f/11, focusing at about 1.8 m makes everything from 0.9 m to infinity acceptably sharp.',
    'Compensate with light: every stop you close requires twice the light. Indoors, f/11 demands high-output fixtures or high ISO; modern cameras at ISO 1600–3200 make this feasible.',
    'Design the set and lighting for every layer: a sharp background has to look good, be lit and mean something. Separate the layers with brightness, color and door frames instead of blur.',
    'Block actors along the depth axis: one at 1 m from camera, one at 3–4 m, one at 8–10 m, staggered so they do not cover each other. Direct attention with movement, eyelines and dialogue.',
    'When optics are not enough, use tricks: a split diopter, a tilt lens to lay the plane of focus at an angle, or shooting two layers separately and compositing them, as Citizen Kane did for some shots.',
    'On a budget: small-sensor cameras and phones already have great depth of field; all you need is enough light and a location with depth.',
  ],
  pitfalls: [
    'A cluttered frame: everything is sharp but nothing in the composition guides the eye, so the audience does not know where to look. Use light, lines and movement to build a hierarchy.',
    'Too little light leads to pushing the ISO too far, and the noise destroys the very sharpness you were after.',
    'Stopping down too far causes diffraction, an even softness that is easily mistaken for missed focus.',
    'A neglected background: bare walls, meaningless props or crew gear that slips into frame all show up in crisp detail.',
    'A foreground object too close stays blurred because it is inside the near limit of focus; measure again and move the object back or stop down further.',
  ],
  specs: [
    { label: 'Focal length (full frame)', value: '18–28mm' },
    { label: 'Aperture', value: 'f/8–f/16' },
    { label: 'Hyperfocal example', value: '24mm, f/11, focused at 1.8 m: sharp from 0.9 m to infinity (full frame)' },
    { label: 'Light', value: '4–6 stops more than shooting at f/2' },
    { label: 'Alternative tricks', value: 'Split diopter, tilt lens, compositing two focus planes' },
  ],
  variants: [
    {
      name: 'Optical deep focus',
      text: "Achieved entirely in camera with a wide lens, a small aperture and a lot of light. This was Gregg Toland's method in most of his famous shots.",
    },
    {
      name: 'Composited deep focus',
      text: 'Two layers of the shot are filmed separately with different focus points and then combined by double exposure, optical printer or digitally. Goes beyond what any lens can do.',
    },
    {
      name: 'Faux deep focus with a split diopter',
      text: 'A half close-up lens in front of the taking lens gives two planes of focus in one frame, with a blurred seam between them. Common in 1970s color widescreen films.',
    },
    {
      name: 'Default deep focus',
      text: 'Early films shot in sunlight, small-sensor video and phones have deep focus because of the equipment, not as an aesthetic choice.',
    },
  ],
  examples: [
    {
      film: 'The Rules of the Game',
      year: 1939,
      director: 'Jean Renoir',
      craft: 'Cinematography: Jean Bachelet',
      scene:
        'Evening at the château of La Colinière: guests wish each other good night along the corridor, bedroom doors open and close, and people move from right next to the camera to the far end of the hallway in a single shot.',
      why: 'Renoir lets many small stories run at once on different layers. The audience watches a whole society at work in one frame, with no one as the sole center.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland',
      scene:
        "In the Colorado boarding house, Kane's mother signs the papers handing her son to the bank in the foreground, his father stands in the middle of the room protesting feebly, and through the distant window young Kane keeps playing in the snow.",
      why: "Three layers in sharp focus put the child's fate and the people deciding it into a single image. The tiny boy in the window frame has no idea his life has just been signed away.",
    },
    {
      film: 'The Best Years of Our Lives',
      year: 1946,
      director: 'William Wyler',
      craft: 'Cinematography: Gregg Toland',
      scene:
        "In Butch's bar, Homer plays the piano with his steel hooks in the foreground while Al watches. At the far end of the bar, in a phone booth, Fred is making the call that breaks things off with Peggy.",
      why: 'The most important event in the scene sits in the smallest, most distant corner of the frame. André Bazin held this up as a model of how Wyler lets the audience divide its attention between two actions.',
    },
    {
      film: 'Playtime',
      year: 1967,
      director: 'Jacques Tati',
      craft: 'Cinematography: Jean Badal and Andréas Winding',
      scene: 'Monsieur Hulot stands on a balcony looking down on an office floor divided into identical cubicles. In each one an employee does something different, all in focus.',
      why: 'Tati shot on 70mm in wide, deep-focus frames with almost no close-ups. The gags are scattered all over the frame, and every viewing turns up a new detail.',
    },
    {
      film: 'Songs from the Second Floor',
      year: 2000,
      director: 'Roy Andersson',
      scene:
        'Each scene is a single static frame shot on a soundstage: a street jammed with traffic, an office corridor, the main character near the camera and everyone else carrying on with their business all the way to the back of the set.',
      why: "Deep focus and an immobile camera turn every scene into a living tableau. The tragedy of the person in the foreground plays out amid the indifference of the background, producing Andersson's signature bleak comedy.",
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Cinematography: Alfonso Cuarón',
      scene: 'Cleo goes into a furniture store to pick out a crib for her baby. Through the row of windows behind her, a student demonstration in the street turns into a massacre.',
      why: "Cuarón shot on a large format but held deep focus so that a maid's private story and a historic event in Mexico coexist in the frame, with neither pushed into the background.",
    },
  ],
  history:
    "Early films had deep focus naturally: shot in sunlight at small apertures, everything was clear. From the 1920s, Hollywood moved to panchromatic stock, softer incandescent lighting and a soft-focus aesthetic shot at wide apertures; a thin plane of focus and analytical editing became the norm. There were exceptions, such as Erich von Stroheim with Greed (1924) or Jean Renoir in France throughout the 1930s.\n\nIn the late 1930s a string of technical improvements came together: much faster negative stock, powerful arc lights and lens coatings that let more light through. [[gregg-toland|Gregg Toland]] exploited all of them, experimenting in The Long Voyage Home (1940) and then pushing to the limit in Orson Welles's Citizen Kane (1941): lenses around 24mm stopped down to f/8–f/16, with some shots requiring two focus planes combined by double exposure. He continued with William Wyler on The Little Foxes (1941) and The Best Years of Our Lives (1946).\n\nThe critic André Bazin turned deep focus into a theory. In essays later collected in What Is Cinema?, he argued that deep focus combined with the long take respects the continuity of reality and the viewer's freedom, unlike the meaning-imposing editing of [[soviet-montage|Soviet montage]]. From the 1950s, slow color stocks and anamorphic lenses made deep focus harder to achieve. Highly sensitive digital cameras have brought the option back, as Roma shows.",
  milestones: [
    { year: '1924', text: "Erich von Stroheim's Greed uses deep focus to show action outside a window running parallel to the scene in the room." },
    { year: '1939', text: 'The Rules of the Game: Jean Renoir combines deep focus, long takes and a mobile camera in the château scenes.' },
    { year: '1941', text: 'Citizen Kane: Gregg Toland and Orson Welles make deep focus the dominant style of a Hollywood film.' },
    { year: '1946', text: 'The Best Years of Our Lives: Toland and William Wyler use deep focus for everyday drama.' },
    { year: '1950s', text: 'André Bazin writes essays treating deep focus and the long take as the foundation of cinematic realism.' },
    { year: '1967', text: "Jacques Tati's Playtime uses deep-focus 70mm for multilayered comedy." },
    { year: '2018', text: 'Roma shows that deep focus is feasible on large-format digital cameras thanks to their high sensitivity.' },
  ],
  artistry:
    "For Bazin, deep focus was not just a technique but a moral stance toward reality and the audience. Analytical editing tells the viewer: look at this, then at this. Deep focus says: everything is here, look for yourself. The multilayered frame is as ambiguous as life, and the viewer has to choose. This argument laid the groundwork for a whole current of realist cinema, from [[italian-neorealism|Italian Neorealism]] to today's [[slow-cinema|slow cinema]].\n\nLater scholars, most notably David Bordwell, pointed out that this freedom has limits. In Citizen Kane or Wyler's films, the audience's eye is still tightly guided by light, composition, movement and dialogue; deep focus only changes the tools of guidance, it does not abandon them. Nor is deep focus automatically realistic: Welles's images are far more dramatic than the naked eye. Its lasting value lies in the ability to place several meaningful things side by side in the same moment and let them illuminate one another.",
  ratings: { difficulty: 4, impact: 3, ubiquity: 3, cost: 3 },
  moods: ['realism', 'objectivity', 'tension', 'awe', 'calm'],
  related: [
    { id: 'shallow-focus', note: 'The direct opposite: only a thin layer is sharp, and the camera chooses for the audience.' },
    { id: 'depth-staging', note: 'Multilayered staging in depth is the reason you need deep focus; one is blocking, the other is optics.' },
    { id: 'wide-angle-lens', note: 'A short focal length is the main tool for achieving great depth of field.' },
    { id: 'long-take', note: 'The pairing Bazin championed: deep focus lets a long take hold many actions without cutting.' },
    { id: 'split-diopter', note: 'A way to fake two planes of focus when the light or format does not allow true deep focus.' },
    { id: 'rack-focus', note: 'The alternative: instead of keeping every layer sharp together, shift focus from one layer to the next.' },
    { id: 'frame-within-frame', note: 'Sharp windows and doorways in the background are a familiar way to separate layers in a deep-focus frame.' },
  ],
  references: [
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'The essays “The Evolution of the Language of Cinema” and the piece on William Wyler.' },
    { title: 'On the History of Film Style', author: 'David Bordwell', kind: 'book', note: "Reexamines Bazin's arguments and the history of staging in depth." },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Includes a section on Gregg Toland and Citizen Kane.' },
    { title: 'Deep focus', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Deep_focus' },
  ],
} satisfies Technique;
