import type { Technique } from '../../../types';

export default {
  id: 'color-grading',
  category: 'color',
  name: 'Color Grading',
  nameVi: 'Chỉnh màu',
  aliases: ['Color correction', 'Color timing', 'Digital intermediate (DI)'],
  tagline: 'The final stage that decides how a film looks: balance every shot to match, then lay a color identity over the whole film.',
  definition:
    'Color grading is the post-production stage that adjusts the brightness, contrast, color balance and saturation of every shot. It works on two levels. Correction brings every shot to a neutral state and makes them match, so that a dialogue scene shot over six hours in constantly shifting sunlight still looks as if it took place in five minutes. The look then pushes the image away from neutral on purpose: dusty yellow, steel-blue cold, or painterly saturation.\n\nUnlike [[color-temperature|color temperature]] or filters, which are decided at the moment of shooting, grading happens after the edit is finished, in a dark room with a reference monitor, under the hands of the colorist and the eye of the cinematographer. It cannot rescue bad lighting, but it can completely change the season, the time of day and the mood of a scene.',
  purpose: [
    'Continuity: shots taken hours or days apart, on different cameras and lenses, are rebalanced so the audience never notices the joins.',
    'A visual identity: a consistent palette means a single frame is enough to recognize the film, like the faded yellow of O Brother, Where Art Thou? or the orange and teal of Mad Max: Fury Road.',
    "Guiding the eye: darken and desaturate secondary areas, keep faces bright and warm, and the audience's eyes find where the story is happening on their own.",
    'Distinguishing space and time: each storyline, timeline or world gets its own tone, and the audience can orient themselves immediately after a cut.',
    'Steering emotion: warmer or colder, clear or murky, hard or soft contrast all change how we feel a scene before we have time to understand it.',
  ],
  whenToUse: [
    'Every film needs correction; the only question is how far the look should go.',
    'Films with multiple storylines, flashbacks or parallel worlds that need to be distinguished visually rather than with captions.',
    'Real locations that are the wrong season, time of day or weather for the script: grass too green, sky too harsh, night that has to be shot during the day.',
    'Films shot on several kinds of cameras (main unit, drone, action cam, archival footage) that need to be brought to the same image texture.',
    'Do not count on grading to fix flat lighting, blown exposure or wrongly colored costumes: those have to be right on set.',
  ],
  howTo: [
    "Lock the look before shooting: gather reference images, test the actors' skin, costumes and wall colors under the planned lighting, then build a show LUT with the colorist so the whole crew views the monitors in that direction.",
    'Coordinate from the source: production design and costume decide which colors are in the frame, lighting decides which colors are separated from one another. Grading only amplifies or restrains what is already there; it cannot add a color that was never in the scene.',
    'Shoot log or RAW at 10 bits or more, expose by waveform, and shoot a color chart and gray card at the head of every setup. On set, the DIT records provisional adjustments as a CDL so the grading suite has a starting point.',
    'Set up color management when the locked cut arrives: choose a working space (ACES or DaVinci Wide Gamut in DaVinci Resolve) and an output that matches the venue, Rec.709 gamma 2.4 for TV and web, DCI-P3 for cinema.',
    'Primary: balance each shot with lift, gamma, gain or offset. Watch the waveform to set black and white points, the RGB parade to remove color casts, and the vectorscope to keep skin on the skin tone line.',
    'Shot matching: place the shots of a scene side by side, choose one as the reference (usually the widest) and bring the rest into line with it.',
    'Secondary: use qualifiers (keying by hue, saturation, luminance) and tracked power windows to treat skin, sky or a particular costume separately; darken the edges of the frame to push the eye toward the character.',
    'Apply the overall look at the final layer (curves, split toning, print film emulation LUT, grain), review the whole film continuously on a calibrated reference display, then deliver each version: cinema, HDR, SDR.',
  ],
  pitfalls: [
    'Applying the look before balancing: putting a LUT on unbalanced shots makes each one drift in a different way. Always correct first, then create.',
    'Ruined skin: pushing the tone of the whole frame turns skin green, purple or burnt orange. Isolate skin with a qualifier and check it on the vectorscope.',
    'Grading on an uncalibrated monitor or in a bright room: the deliverable will look completely different elsewhere. At a minimum you need a calibrated display and stable room lighting.',
    'Pushing too far on heavily compressed 8-bit footage: skies break into bands (banding) and shadows fill with noise. Weak footage calls for a light look.',
    'Chasing trends: a look copied from another film without coming from the story makes a film date very quickly.',
  ],
  specs: [
    { label: 'Output color space', value: 'Rec.709 (TV, web), DCI-P3 (cinema), Rec.2020 (HDR)' },
    { label: 'Reference brightness', value: '100 nits for SDR; 48 nits for DCI-standard cinema projection' },
    { label: 'Recommended capture', value: 'Log or RAW, 10–16 bit' },
    { label: 'LUT', value: '3D LUT with 33 or 65 points per axis, .cube format' },
    { label: 'Scopes', value: 'Waveform, RGB parade, vectorscope, histogram' },
    { label: 'Software', value: 'DaVinci Resolve, Baselight' },
  ],
  variants: [
    {
      name: 'Photochemical color timing',
      text: 'The film-era method. The color timer adjusted the intensity of the three red, green and blue printer lights for each shot when striking the positive print, on a scale of about 50 points per channel. It could only change the brightness and color balance of the whole frame, with no way to isolate areas.',
    },
    {
      name: 'Telecine',
      text: 'Electronic color correction while transferring film to videotape, common in commercials, music videos and television from the 1980s. This is where secondary tools and power windows were born.',
    },
    {
      name: 'Digital intermediate (DI)',
      text: 'The entire negative is scanned to files, graded on a computer, then recorded back to film or output as a digital cinema package. Since the mid-2000s it has been the default workflow, even for films shot digitally.',
    },
    {
      name: 'HDR grading',
      text: 'A master for high dynamic range displays such as Dolby Vision or HDR10, where highlights can reach 1,000 nits or more. The HDR version is usually graded first and the SDR version derived from it.',
    },
  ],
  examples: [
    {
      film: 'Nosferatu',
      year: 1922,
      director: 'F. W. Murnau',
      craft: 'Cinematography: Fritz Arno Wagner',
      scene: 'The night scenes in which Count Orlok leaves his castle and walks the streets were shot in broad daylight, and the print was then tinted blue. Candlelit interiors were tinted amber.',
      why: "The tint is narrative information, not decoration: watch an untinted black-and-white print and the light-fearing vampire is strolling around at noon. This is cinema's earliest form of color grading.",
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Gordon Willis',
      scene:
        "At the start of the film, Don Corleone receives visitors in a dark office, lit from above, his eye sockets sunk in shadow. Outside in the garden, his daughter's wedding takes place in harsh, almost blown-out sunlight.",
      why: 'Willis underexposed the negative and had it printed toward amber at the lab, creating the feel of an old photograph from a bygone era. With photochemical color timing alone, the film achieved a look that the following decade imitated.',
    },
    {
      film: 'O Brother, Where Art Thou?',
      year: 2000,
      director: 'Joel Coen & Ethan Coen',
      craft: 'Cinematography: Roger Deakins; digital grading at Cinesite',
      scene:
        'Three escaped convicts cross the Mississippi countryside. The film was shot in midsummer with lush green vegetation, but on screen every canopy and field turns faded yellow like an old hand-tinted postcard.',
      why: 'Photochemical methods could not change the green alone while leaving skin untouched. Deakins had the entire film scanned at 2K and spent 11 weeks pulling the greens toward burnt yellow, opening the DI era.',
    },
    {
      film: 'The Lord of the Rings: The Fellowship of the Ring',
      year: 2001,
      director: 'Peter Jackson',
      craft: 'Cinematography: Andrew Lesnie; colorist: Peter Doyle',
      scene: "Hobbiton appears with golden-green grass and warm sunlight. When the Fellowship enters the mines of Moria, the image turns cold and desaturated, and the characters' skin goes pale.",
      why: 'Each region of Middle-earth has its own grade, helping the audience orient themselves over a very long journey. It was one of the first major films to put most of its running time through a digital intermediate.',
    },
    {
      film: 'Mad Max: Fury Road',
      year: 2015,
      director: 'George Miller',
      craft: 'Cinematography: John Seale; colorist: Eric Whipp',
      scene:
        'The convoy races across the Namibian desert: blazing orange sand under a teal sky. The night scenes were shot in broad daylight, overexposed and then pulled toward blue in the grading suite.',
      why: 'Instead of the drab gray customary for post-apocalyptic films, Miller chose extreme saturation so every frame reads clearly despite the very fast cutting. This look would have been impossible without DI.',
    },
  ],
  history:
    "Color came to cinema before color film. From the 1890s, studios hired workers to hand-paint each frame; then came tinting (immersing the whole print in dye) and toning (replacing the silver in the dark areas with a colored compound). The Society of Motion Picture Engineers estimated that by 1920, 80–90% of films were tinted, with familiar conventions: blue for night, amber for interiors, red for fire.\n\nWhen color negative became standard, color balancing moved into the lab. The color timer adjusted the three red, green and blue printer lights for each shot when striking the positive print; going further required chemical intervention such as [[bleach-bypass]] or flashing. In parallel, television developed telecine: the da Vinci system (1984) allowed specific areas and individual color ranges to be isolated and adjusted, first for commercials and music videos.\n\nThe turning point was the digital intermediate. Pleasantville (1998) scanned much of the film for color processing. The Coen brothers' O Brother, Where Art Thou? (2000), shot by [[roger-deakins|Roger Deakins]], was the first Hollywood film to be graded entirely digitally. Within a few years, DI became the default. Once digital cameras recorded log and RAW, and DaVinci Resolve gained a free version in the early 2010s, grading left the million-dollar lab for the personal computer.",
  milestones: [
    { year: '1895', text: "Edison's Annabelle Serpentine Dance is hand-colored frame by frame, one of the earliest colored films." },
    { year: '1920', text: 'According to an estimate by the Society of Motion Picture Engineers, 80–90% of released films are at least partly tinted.' },
    { year: '1984', text: "Da Vinci Systems launches a color correction system for telecine, the foundation of today's secondary tools." },
    { year: '1998', text: 'Pleasantville scans about 163,000 frames of 35mm for selective desaturation, proving that digital color work at feature scale is feasible.' },
    { year: '2000', text: 'O Brother, Where Art Thou? becomes the first Hollywood film to be graded entirely digitally.' },
    { year: '2011', text: 'Blackmagic Design releases a free version of DaVinci Resolve, bringing professional grading tools to independent filmmakers.' },
  ],
  artistry:
    "Cinematographers often say that grading is the second lighting pass. At its best it is invisible: the audience does not think about color, they just feel that the scene is colder, more stifling, or that a character's face is suddenly the only warm thing left in the frame. The looks that last all grow out of the story and are prepared through production design, costume and lighting, not slapped on at the last minute.\n\nPrecisely because the tools are so powerful and so cheap, grading easily becomes a place where images are standardized. After 2005, a flood of commercial films shared the same [[teal-and-orange]] look; streaming films are criticized for being uniformly dark and murky. Another debate concerns authorship: does the cinematographer, the director or the colorist decide the final image, especially when re-releases are graded differently from the original theatrical version? The test remains the same: if the scene collapses when the look is removed, the look is doing the work that lighting and design should have done.",
  ratings: { difficulty: 4, impact: 4, ubiquity: 5, cost: 3 },
  moods: ['elegance', 'nostalgia', 'dreamlike', 'realism', 'melancholy'],
  related: [
    { id: 'color-temperature', note: 'Decides warm and cool at the moment of shooting; grading refines it further but cannot fully undo mixed light sources.' },
    { id: 'teal-and-orange', note: 'The most common look of the DI era, a direct product of split-toning tools.' },
    { id: 'bleach-bypass', note: "The film era's chemical way of creating a look, now usually emulated in the grading suite." },
    { id: 'technicolor', note: 'A color system in which most hue decisions were made at the dye-transfer printing stage, a forerunner of controlling color after the shoot.' },
    { id: 'black-and-white', note: 'Most black-and-white films today are shot in color and converted in the grade, where channel mixing decides the grays.' },
    { id: 'selective-color', note: 'A pure secondary technique: key one hue, desaturate the rest.' },
    { id: 'day-for-night', note: 'Day for night depends almost entirely on grading to bring the exposure down and pull the image toward blue.' },
  ],
  references: [
    {
      title: 'Color Correction Handbook: Professional Techniques for Video and Cinema',
      author: 'Alexis Van Hurkman',
      year: 2013,
      kind: 'book',
      note: 'The standard textbook on primaries, secondaries, reading scopes and shot matching.',
    },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    {
      title: 'Side by Side',
      author: 'Christopher Kenneally',
      year: 2012,
      kind: 'film',
      note: 'A documentary on the transition from film to digital, with a dedicated section on DI and the role of the colorist.',
    },
    { title: 'Color grading', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Color_grading' },
    { title: 'Film tinting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Film_tinting', note: 'Tinting and toning in the silent era.' },
  ],
} satisfies Technique;
