import type { Technique } from '../../../types';

export default {
  id: 'aspect-ratio',
  category: 'composition',
  name: 'Aspect Ratio',
  nameVi: 'Tỉ lệ khung hình',
  aliases: ['Format ratio', 'Widescreen', 'Academy ratio', "Format de l'image"],
  tagline: 'The rectangle that holds the film: squared off like a portrait, or long and flat like a strip of desert running to the horizon.',
  definition:
    "Aspect ratio is the relationship between the width and height of the frame, written as 1.85:1 or 16:9. Common ratios in cinema include 1.33:1 from the silent era, 1.37:1 (the Academy ratio) from the classical sound era, 1.85:1 (flat widescreen), 2.39:1 (anamorphic widescreen, usually called scope), 1.78:1 (the 16:9 of television and monitors), and special ratios such as IMAX's 1.43:1 or the 1:1 square.\n\nThe aspect ratio shapes composition at the root: a narrow, tall frame suits faces, verticals and claustrophobia; a wide frame suits landscapes, groups and the distance between characters. It is distinct from shot size: the same close-up in a 2.39:1 frame has much more [[negative-space|negative space]] on either side than in a 1.37:1 frame. Changing the ratio mid-film is a storytelling tool, not merely a technical choice.",
  purpose: [
    'Shape the world: a wide frame opens up landscape, epic scope and scale; a narrow frame concentrates on people, faces and inner life.',
    'Create a feeling of freedom or confinement: a square, narrow frame traps the character, a wide frame gives them room to move or to be alone.',
    'Evoke a period: 1.37:1 and black and white suggest classical cinema; 2.39:1 suggests the blockbuster; 4:3 suggests old television and home video.',
    'Mark a shift in the story: changing ratio mid-film signals a change of time, of world, or of psychological state.',
    'Control the relationship between characters: a wide frame puts two people at opposite ends with the distance plainly visible; a narrow frame squeezes them together or forces separate shots.',
  ],
  whenToUse: [
    'Epics, landscape films and large-scale action: 2.39:1, or IMAX for the climactic sequences.',
    'Psychological dramas, portraits and intimate dialogue: 1.37:1 or 1.66:1 to concentrate on faces.',
    'Films with multiple timelines or multiple worlds: give each world its own ratio so the audience stays oriented.',
    'Films recreating the style of a period, or imitating a specific medium such as television, a phone or a home video camera.',
    'Avoid choosing 2.39:1 just to look “cinematic” if the film is mostly close-ups of one person: the sides of the frame will be empty for no reason.',
  ],
  howTo: [
    'Choose the ratio in pre-production, together with the director and cinematographer, based on the subject and the staging; note it in the storyboard so every composition is drawn in the right frame.',
    'Choose the capture system: anamorphic lenses (2× horizontal squeeze) for 2.39:1 with their signature bokeh and flares; spherical lenses cropped to 2.39:1 or 1.85:1; IMAX cameras or large-sensor cameras for 1.43:1 and 1.90:1.',
    "Set up frame lines on the camera monitor and the director's monitor so the operator composes for the final ratio.",
    'When staging for a wide frame, place several characters in the same frame and use the horizontal instead of cutting; with a narrow frame, exploit the vertical: doors, staircases, ceilings.',
    'If the ratio changes mid-film, plan it clearly: which ratio for which world, and whether the change happens on a cut or through a gradual opening of the frame.',
    'In post-production, apply a matte at the correct ratio during editing and grading; check the deliverables for theatrical, 16:9 television and phones.',
  ],
  pitfalls: [
    'Adding fake 2.39:1 black bars to footage not composed for that frame: heads get cut off, the sides are empty, and the image looks masked.',
    'Forgetting frame lines on set: the operator composes for 16:9, and when post crops to 2.39:1 the characters lose the tops of their heads.',
    'Changing ratio mid-film without clear logic: the audience sees confusion instead of meaning.',
    'Ignoring where the film will be watched: a 2.39:1 frame on a vertically held phone becomes a thin strip in the middle of the screen.',
  ],
  specs: [
    { label: 'Silent, Academy', value: '1.33:1 and 1.37:1' },
    { label: 'Flat widescreen', value: '1.85:1 (US), 1.66:1 (Europe)' },
    { label: 'Anamorphic / scope', value: '2.39:1 (formerly 2.35:1)' },
    { label: 'Television, monitors', value: '1.78:1 (16:9)' },
    { label: 'IMAX', value: '1.43:1 (70mm film) and 1.90:1 (digital)' },
  ],
  variants: [
    {
      name: 'Academy ratio (1.37:1)',
      text: 'The standard ratio of classical sound films, nearly square. Revived today to evoke a period or to focus on faces and verticals.',
    },
    {
      name: 'Widescreen (1.85:1)',
      text: 'The most common standard for American films since the 1950s, balancing width and height, well suited to dramas and comedies.',
    },
    {
      name: 'Scope (2.39:1)',
      text: 'Anamorphic widescreen, a long, flat frame for landscapes, epics, action and compositions that place characters at opposite ends of the frame.',
    },
    {
      name: 'Variable ratio',
      text: 'The film changes ratio partway through: expanding to IMAX for action sequences, or giving each timeline its own ratio.',
    },
  ],
  examples: [
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Cinematography: Freddie Young',
      scene:
        'Lawrence and his guide stop at a well in the middle of the desert. A black dot appears on the horizon and grows through the heat haze into the rider Ali, all within a wide 2.20:1 70mm frame.',
      why: 'The extremely wide frame turns the desert into the protagonist: people are tiny dots, and the time it takes Ali to travel from the horizon to the foreground shows the brutal scale of the space.',
    },
    {
      film: 'The Dark Knight',
      year: 2008,
      director: 'Christopher Nolan',
      craft: 'Cinematography: Wally Pfister',
      scene:
        "The film opens with the Joker's bank heist and aerial shots over Gotham filmed with IMAX 70mm cameras. In IMAX theaters, the frame opens up much taller than the 2.39:1 frame of the rest of the film.",
      why: 'The change of ratio turns the climactic sequences into a physical experience: the image rises to fill the entire field of view. It was one of the first major features to use IMAX cameras for principal photography.',
    },
    {
      film: 'Mommy',
      year: 2014,
      director: 'Xavier Dolan',
      craft: 'Cinematography: André Turpin',
      scene:
        'Most of the film is in a square 1:1 frame. In a rare moment of happiness, the teenager Steve reaches out and pushes the edges of the frame apart, and the image expands to widescreen; later the frame closes in again.',
      why: 'The square frame imprisons the character in a stifling situation, and pushing the frame open becomes a gesture of release the audience feels directly. The aspect ratio becomes an emotional language.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Cinematography: Robert Yeoman',
      scene: 'Three timelines use three ratios: 1.37:1 for the 1930s story, 2.35:1 for the 1960s, and 1.85:1 for the present-day frame story.',
      why: 'Each ratio evokes the film style of its period, helping the audience navigate the nested story structure without captions.',
    },
    {
      film: 'The Lighthouse',
      year: 2019,
      director: 'Robert Eggers',
      craft: 'Cinematography: Jarin Blaschke',
      scene: 'Two lighthouse keepers live on a rocky island, shot on black-and-white film in a nearly square 1.19:1 frame, narrower even than the Academy ratio.',
      why: 'The narrow frame crushes the two characters into a cramped space and emphasizes the verticality of the lighthouse. The visual claustrophobia runs alongside their creeping madness.',
    },
  ],
  history:
    "The 1.33:1 frame was born with the 35mm film of Edison's laboratory in the early 1890s, with four perforations per frame, and became the silent-era standard. When sound arrived, the optical soundtrack took up part of the film strip, and in 1932 the Academy of Motion Picture Arts and Sciences standardized the 1.37:1 ratio, known as the Academy ratio.\n\nIn the early 1950s, with television threatening box office revenue, Hollywood struck back with widescreen. Cinerama (1952) combined three projectors; Fox's CinemaScope debuted with The Robe (1953), using anamorphic lenses to squeeze the image; other studios switched to 1.85:1 by masking the frame. 70mm formats such as Todd-AO and Super Panavision delivered epics like Lawrence of Arabia.\n\nFrom the late 20th century, 16:9 became the standard for television and monitors, while 1.85:1 and 2.39:1 remained the two main theatrical standards. The 21st century has seen the return of narrow ratios such as 1.37:1 and 1:1 in art cinema, films that change ratio partway through such as those of [[christopher-nolan|Christopher Nolan]] and [[wes-anderson|Wes Anderson]], and the vertical 9:16 video of phones.",
  milestones: [
    { year: 'early 1890s', text: "35mm film with a 1.33:1 frame is born in Edison's laboratory." },
    { year: '1932', text: 'The Academy standardizes the 1.37:1 Academy ratio for sound films.' },
    { year: '1953', text: 'The Robe launches CinemaScope, opening the era of anamorphic widescreen.' },
    { year: '1962', text: 'Lawrence of Arabia on 70mm, the emblem of the widescreen epic.' },
    { year: '2008', text: 'The Dark Knight brings IMAX cameras into principal photography and changes ratio mid-film.' },
    { year: '2014', text: 'Mommy and The Grand Budapest Hotel turn changing aspect ratio into a storytelling tool.' },
  ],
  artistry:
    "The aspect ratio is a film's first and deepest aesthetic decision, because every composition lives inside it. Widescreen was met with suspicion at first: in Godard's Contempt (1963), Fritz Lang plays himself and quips that CinemaScope is only good for filming snakes and funerals. But masters such as David Lean, Sergio Leone and Akira Kurosawa proved that the wide frame could hold both landscape and psychology.\n\nToday, when every ratio is easy to achieve digitally, the choice of ratio has become a statement. Narrow frames have returned as a pushback against the habit of looking “cinematic” with black bars. The limit is arbitrariness: changing ratio just to draw attention easily becomes a gimmick, and the films that use it best tie the ratio to the story's structure or the character's state of mind.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['awe', 'isolation', 'nostalgia', 'elegance'],
  related: [
    { id: 'anamorphic-lens', note: 'Anamorphic lenses are the traditional way to shoot a 2.39:1 frame, with their signature oval bokeh and horizontal flares.' },
    { id: 'negative-space', note: 'A wide frame creates plenty of empty space on either side, a tool for expressing loneliness and distance.' },
    { id: 'center-framing', note: 'Narrow and square frames suit center framing; wide frames open up the option of placing characters at opposite ends.' },
    { id: 'extreme-wide-shot', note: 'Widescreen is the natural habitat of the extreme wide shot and the epic landscape.' },
    { id: 'headroom-lead-room', note: 'The aspect ratio determines how much space there is above and in front of a character.' },
  ],
  references: [
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Side by Side', year: 2012, kind: 'film' },
    { title: 'Aspect ratio (image)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Aspect_ratio_(image)' },
  ],
} satisfies Technique;
