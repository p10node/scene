import type { Technique } from '../../../types';

export default {
  id: 'group-shot',
  category: 'framing',
  name: 'Group Shot',
  nameVi: 'Cảnh nhóm',
  aliases: ['Three-shot', '3-shot', 'Ensemble shot', 'Crowd shot'],
  tagline: 'Three or more people sharing one frame: the composition becomes a map of factions, hierarchy and alliances.',
  definition:
    "A group shot is a frame that holds three or more characters as a collective. The smallest form is the three-shot, three people in frame, usually arranged in a triangle. Larger are the group shots of five, seven or twelve people around a dinner table, in a meeting room or in a trench, and at the far end of the scale is the crowd shot, where individuals dissolve into a mass of bodies.\n\nUnlike the [[two-shot]], where the relationship is a single line connecting two people, a group shot always has a structure: who is in the middle, who stands at the edge, who is higher, who is separated from the rest. Unlike the [[master-shot]], which is a covering frame that records the whole scene for editing purposes, the group shot is a compositional choice that can be tight or wide, as long as several people read together as one unit. It lives on blocking: each person's position and height must be arranged so the viewer's eye knows where to look first.",
  purpose: [
    'Mapping relationships: distances, subgroups and eyelines within the frame show who sides with whom without any explanation.',
    'Establishing hierarchy: the person at the apex of the triangle, at the center of the frame, or the focus of every gaze holds the power in the scene.',
    'Showing the collective as a character: a family, a gang, a jury or an army acquires a shared face and mood.',
    'Isolating one person in the middle of the crowd: placing a character off from the mass, with their back turned or at a different height, instantly marks the outsider.',
    'Holding many reactions at once: a line lands, and the audience sees five faces receive it in five different ways.',
  ],
  whenToUse: [
    'Introducing a group for the first time: a heist crew, an expedition team, a family before a meal.',
    'Meetings, dinner tables and trials, where the balance of power shifts among many people.',
    'Moments of unity or division: the whole group walking in one direction, or the frame splitting into two camps.',
    'After a run of singles and close-ups, when the audience needs a reminder of who is where in the room.',
    'Not suited to moments when the key emotion lives on a single face; an overly wide group shot will dilute it.',
  ],
  howTo: [
    'Define the center of the scene: whom the audience must look at first. Arrange everything else to lead the eye to that person through eyelines, light, a central position or the empty space around them.',
    'With three people, build a triangle: two people closer to camera on either side, one deeper in the background, or the reverse. Avoid lining three people up in a row at equal head height.',
    'With a large group, create several levels of height and depth: someone seated, someone standing, someone leaning on a table, someone in a doorway. Break a large group into clusters of two or three.',
    'Choose a 24–40mm lens (Super 35) to get wide enough at 2.5–4 m in an interior; or back off 10–20 m and use a 100–200mm telephoto to compress the layers of people together, as Kurosawa did.',
    'Stop down to T5.6–T8 so every important face is sharp, raising the light level accordingly. Check that no face is blocked by someone else.',
    'Use a wide 1.85:1 or 2.39:1 frame for groups spread horizontally; a 1.37:1 frame forces you to arrange people in depth and height.',
    "Rehearse the blocking with the full cast and mark everyone's feet. Supporting actors and extras need something to do, not just stand and watch.",
    'Low-budget option: gather characters in spaces with built-in levels such as staircases, sofas or front steps, to get varied heights without building a set.',
  ],
  pitfalls: [
    'Lining people up like a yearbook photo: the frame is flat and has no focal point. Push people to different depths and break the even head line.',
    'Blocked faces: the person behind shows only half a face over the shoulder of the one in front. Adjust each position on the monitor rather than eyeballing it.',
    "Everyone equally lit and equally sharp, so the audience doesn't know whom to watch. Use light, costume color or movement to pick the focal point.",
    'Crossing the line when cutting in: a large group has many intersecting eyelines, and cutting to close-ups easily disorients the audience. Choose one main axis and stick to it.',
    'Extras looking into the lens or at the speaker ruin the take. The assistant director must choreograph the background separately.',
  ],
  specs: [
    { label: 'Lens', value: '24–40mm in interiors; 100–200mm from a distance to compress layers of people' },
    { label: 'Aperture', value: 'T5.6–T8 to hold focus across several layers' },
    { label: 'Camera distance', value: '2.5–4 m with a wide lens; 10–20 m with a telephoto' },
    { label: 'Basic composition', value: 'A triangle for three people; multiple height levels for large groups' },
    { label: 'Aspect ratio', value: '2.39:1 to spread horizontally; 1.37:1 to stack in depth and height' },
  ],
  variants: [
    {
      name: 'Three-shot',
      text: 'Three people in frame. The triangular composition lets the audience read three relationships at once and suits two-against-one situations, a mediator in the middle, or a love triangle.',
    },
    {
      name: 'Small group shot',
      text: 'Four to about twelve people, each still recognizable. Common around dinner tables, in meeting rooms, inside cars. It demands the most careful blocking because everyone has a role.',
    },
    {
      name: 'Tableau group shot',
      text: 'The whole group faces the camera, symmetrical, almost posed, evoking a painting or a family photo. Wes Anderson uses it constantly; Buñuel used it to parody The Last Supper.',
    },
    {
      name: 'Group shot in depth',
      text: 'Characters spread from foreground to background, all sharp thanks to a wide lens and a stopped-down aperture. Associated with Gregg Toland, William Wyler and Orson Welles.',
    },
    {
      name: 'Crowd shot',
      text: 'Dozens to thousands of people, the individual vanishing into the mass. Used for protests, battles and festivals, and a specialty of both Eisenstein and the Hollywood epic.',
    },
  ],
  examples: [
    {
      film: '12 Angry Men',
      year: 1957,
      director: 'Sidney Lumet',
      craft: 'Cinematography: Boris Kaufman',
      scene:
        'Twelve jurors in a sweltering room. Early in the film they are shot in wide group frames from above; as the film goes on, the camera drops lower and the lenses get longer, and the group frames grow increasingly cramped.',
      why: 'Lumet explains in his book Making Movies that he deliberately changed focal lengths and camera height to make the room seem to shrink. The group shots make each shift in the vote unmistakable.',
    },
    {
      film: 'Viridiana',
      year: 1961,
      director: 'Luis Buñuel',
      craft: 'Cinematography: José F. Aguayo',
      scene: "The beggars take over the house, throw a feast, then line up behind the long table to pose for a photograph. The frame freezes into a parody of Leonardo da Vinci's The Last Supper.",
      why: 'A single tableau group shot is enough to turn the whole chaotic scene into a cold, sharp blasphemy. The composition borrowed from painting lets the audience recognize the source instantly.',
    },
    {
      film: 'High and Low',
      year: 1963,
      director: 'Akira Kurosawa',
      craft: 'Cinematography: Asakazu Nakai, Takao Saito',
      scene:
        "The first half of the film takes place almost entirely in Gondo's living room: the executive, his wife, his chauffeur and the detectives are arranged in clusters across the wide TohoScope frame while they wait for the kidnapper's call.",
      why: 'Every time someone takes a step, the meaning of the whole group composition changes: who stands beside Gondo, who turns their back on him. Kurosawa tells a moral story through the positions of people in the frame.',
    },
    {
      film: 'Reservoir Dogs',
      year: 1992,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Andrzej Sekuła',
      scene: 'After breakfast at the diner, the gang in black suits and black ties walks out to the parking lot in slow motion to Little Green Bag.',
      why: 'The group frame turns eight men who were just arguing about tipping into one unified block, cool and dangerous, right before the film shows how that block falls apart.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Cinematography: Hong Kyung-pyo',
      scene: 'The four members of the Kim family sit squeezed together in their semi-basement apartment, folding pizza boxes along with a tutorial video on a phone.',
      why: 'Four people fitting snugly into a cramped frame shows both their poverty and their closeness at once. Later, when they infiltrate the Park house, the film rarely lets all four share a frame so comfortably again.',
    },
  ],
  history:
    "Cinema began with the group shot. The Lumière brothers' first films in 1895 recorded workers leaving a factory and passengers on a station platform, and for the first two decades narrative films were shot like theater: the whole cast in one wide frame. In the 1910s, European directors such as Louis Feuillade developed a highly sophisticated art of staging groups in depth, while Hollywood moved toward breaking space into smaller pieces.\n\nThe crowd shot became a manifesto with [[soviet-montage|the Soviet montage school]]: in Strike and Battleship Potemkin (1925), [[sergei-eisenstein|Eisenstein]] treated the masses as the protagonist. In the early 1940s, wide lenses, faster film stocks and more powerful lamps allowed [[gregg-toland|Gregg Toland]] to shoot in [[deep-focus]], so Welles and Wyler could place many people from foreground to background in a frame that was sharp throughout.\n\nCinemaScope in 1953 opened up the horizontal dimension, and directors such as Kurosawa, Preminger and Minnelli learned to spread groups of people across the wide frame. From the 1980s, the trend toward fast cutting and tight framing thinned out the art of group staging in commercial film, but it has been kept alive by Spielberg, Wes Anderson, Bong Joon-ho and many East Asian directors such as Hou Hsiao-hsien and Hirokazu Kore-eda.",
  milestones: [
    { year: '1895', text: 'The Lumière brothers shoot Workers Leaving the Lumière Factory: the very first film is already a group shot.' },
    { year: '1910s', text: 'Louis Feuillade and other European directors perfect the staging of groups in depth within a static frame.' },
    { year: '1925', text: 'Battleship Potemkin makes the crowd a collective character.' },
    { year: '1941–1946', text: 'Citizen Kane and The Best Years of Our Lives use deep focus to hold many people on several planes in one frame.' },
    { year: '1953', text: 'CinemaScope widens the frame, encouraging groups staged along the horizontal.' },
    { year: '1957', text: '12 Angry Men tells an entire film through the changing group frames in a single room.' },
  ],
  artistry:
    "The group shot is where a director's staging skill shows most clearly. David Bordwell, in his studies of the history of film style, treats the ability to steer the audience's attention through the positions, movements and eyelines of several actors in one frame as a major tradition running parallel to editing. The channel Every Frame a Painting has analyzed Kurosawa and Bong Joon-ho as masters of this tradition: no one stands still without reason, and every change of position is a change of meaning.\n\nThe group shot's limits are time and effort. Arranging eight people so that every face is visible, everyone has something to do and the light covers them all costs far more than shooting eight singles. So it is easily replaced by safe coverage, and when it does appear it tends to fall into two clichés: the heroic line walking in slow motion toward the camera, or the symmetrical family portrait. Both still work when there is a reason, but they have been parodied so often that they must be used with self-awareness.",
  ratings: { difficulty: 4, impact: 3, ubiquity: 4, cost: 3 },
  moods: ['power', 'tension', 'comedy', 'objectivity', 'isolation'],
  related: [
    { id: 'two-shot', note: 'The step just below: adding a third person turns the relationship from a line into a triangle.' },
    { id: 'master-shot', note: 'Easily confused. A master is a covering frame for editing; a group shot is a compositional choice, can be tight, and can carry the whole scene.' },
    { id: 'depth-staging', note: 'The most common way to organize a group shot: spreading people across several planes from near to far.' },
    { id: 'deep-focus', note: 'The technical condition for every layer of people in a group shot to be sharp at once.' },
    { id: 'planimetric-composition', note: 'The tableau group shot arranges everyone on a plane parallel to the camera.' },
    { id: 'wide-shot', note: 'The shot size usually used for large groups; a group shot is about the number of people, a wide shot about the width of view.' },
    { id: 'aspect-ratio', note: 'The aspect ratio decides whether the group is spread horizontally or stacked in depth.' },
  ],
  references: [
    { title: 'On the History of Film Style', author: 'David Bordwell', year: 1997, kind: 'book', note: 'A history of staging multiple characters in depth.' },
    { title: 'Making Movies', author: 'Sidney Lumet', year: 1995, kind: 'book', note: 'Lumet explains the lens and camera-height strategy of 12 Angry Men.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'Staging patterns for three people and large groups.' },
    { title: 'Every Frame a Painting', kind: 'video', note: 'Video essays on the group blocking of Kurosawa and Bong Joon-ho.' },
    { title: 'Blocking (stage)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Blocking_(stage)' },
  ],
} satisfies Technique;
