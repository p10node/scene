import type { Technique } from '../../../types';

export default {
  id: 'establishing-shot',
  category: 'shot-size',
  name: 'Establishing Shot',
  nameVi: 'Cảnh thiết lập',
  aliases: ['Exterior establishing shot'],
  tagline: "The building, city or road before the scene begins: the frame answers the audience's first question, where are we.",
  definition:
    'An establishing shot is placed at the start of a scene or sequence to tell the audience where the action is about to happen, when, and sometimes in what atmosphere. It is usually a [[wide-shot|wide shot]] or [[extreme-wide-shot|extreme wide shot]] of a building exterior, a street or a city skyline, but it can also be a detail that says enough about the place: a sign, a clock on the wall, the night glow of a window.\n\nIt is defined by function, not by shot size. Unlike the [[master-shot]], which records the entire performance of a scene from a covering position, the establishing shot usually contains none of the main action and lasts only a few seconds. When the film returns to the same location after a stretch of closer shots, the shot that reminds us of the setting is called a re-establishing shot.',
  purpose: [
    'Orient the audience in space: they know which building, which city the characters are in before the dialogue begins.',
    'Signal time and transitions: day or night, what season, how long after the previous scene. An establishing shot is punctuation between two scenes.',
    'Build atmosphere: the same house, shot at dawn in fog or at midnight in the rain, foreshadows two different stories.',
    'Create scale and meaning: placing a character in a vast city or a desert wasteland shows how small they are.',
    'Let the film breathe: after a hectic stretch, a still, wide shot gives the audience a rest before the next scene.',
  ],
  whenToUse: [
    'At the start of a film, to introduce the world of the story.',
    'When moving to a new location or a new point in time.',
    'When returning to a familiar location after many scenes, to remind the audience.',
    'When the location itself carries meaning: a haunted house, a prison, an isolated hotel.',
    'Avoid using one reflexively before every scene: if the audience already knows where the characters are, the establishing shot only slows the pace.',
  ],
  howTo: [
    'Decide what the establishing shot has to answer: place, time, atmosphere. A good shot answers all three without any text.',
    'Choose the lens: 18–35mm (Super 35) for a wide view of a building or street; a 135–300mm telephoto from a distance to compress a city skyline into a dense mass.',
    'Shoot at an hour that carries information: magic hour, the moment the streetlights come on, early morning mist. Night city shots are often shot at dusk (blue hour) so the shapes of the buildings still read.',
    'Lead the eye to where the scene will take place: a lit window, a car stopping at the gate, or a pan, crane or push toward that spot.',
    'Keep it short, 2–5 seconds for a static shot, unless the shot itself is a deliberate opening set piece.',
    "Bring in the next scene's sound early (a J-cut) so the establishing shot flows into the interior.",
    'On a tight budget: shoot the exterior of a real location and build the interior somewhere else; use a drone or licensed stock footage for aerial city shots.',
  ],
  pitfalls: [
    "An establishing shot that doesn't match the interior: a five-story building while the character looks out from the twentieth floor, daylight outside and night in the room.",
    'Using overly familiar stock footage: the Eiffel Tower or the Golden Gate Bridge has appeared in countless films, and the audience loses any sense of a specific place.',
    'Repeating the exact same shot every time you return to a location, sitcom-style, makes the film feel mechanical. Change the hour, the angle, the weather.',
    'Holding it too long because it looks pretty: the establishing shot serves the story, not a travelogue.',
  ],
  specs: [
    { label: 'Shot size', value: 'Wide or extreme wide, sometimes a single detail' },
    { label: 'Lens', value: '18–35mm, or a 135–300mm telephoto to compress' },
    { label: 'Duration', value: '2–5 seconds for a static shot' },
    { label: 'Equipment', value: 'Tripod, crane, drone or helicopter' },
  ],
  variants: [
    {
      name: 'Exterior establishing shot',
      text: 'A building facade or a street before cutting to the interior. The most common type, especially on television.',
    },
    {
      name: 'Aerial establishing shot',
      text: 'A helicopter or drone flies over a city, mountains or a road. Often used to open a film.',
    },
    {
      name: 'Re-establishing shot',
      text: 'Reminds the audience of the setting mid-scene or on returning to a location, usually much wider than the sizes before it.',
    },
    {
      name: 'Delayed establishing shot',
      text: 'Deliberately withholds the setting, opening on a close-up or detail and only revealing the wide view later, to create curiosity or surprise.',
    },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujirō Ozu',
      craft: 'Cinematography: Yūharu Atsuta',
      scene:
        'The film opens in Onomichi with a series of static shots: the harbor, a boat passing, children walking to school, a train. Only then does the camera go inside the house, where the elderly couple are preparing for their trip to Tokyo.',
      why: "These shots, which critics call pillow shots, don't just identify the location; they set one family's story within the calm rhythm of the whole town. The establishing shot becomes a contemplative pause.",
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: John L. Russell',
      scene:
        'The camera flies over Phoenix while on-screen text gives the name of the city and the exact date and time. It gradually closes in on a building and slips through a half-open window into the hotel room where Marion and Sam are together.',
      why: 'The establishing shot moves from the whole city to a single window, like a curious eye picking a room at random. The date-and-time caption has a reportorial tone that makes what follows look like it really happened.',
    },
    {
      film: 'Manhattan',
      year: 1979,
      director: 'Woody Allen',
      craft: 'Cinematography: Gordon Willis',
      scene: "The film opens with a black-and-white montage of New York: skyline, streets, bridges, rooftops, set to Gershwin's Rhapsody in Blue, ending with fireworks over the city.",
      why: "The whole sequence is one extended establishing shot that introduces not just the location but the film's second protagonist: the city as Isaac romanticizes it in his narration.",
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      scene:
        "The camera flies high above the Torrance family's small car as it climbs a mountain road through pine forest, to an ominous electronic score, then cuts to the Overlook Hotel, dwarfed by the mountains.",
      why: 'Before a single line of dialogue is spoken, the audience already knows how isolated the hotel is. The camera glides after the car like a stalker, so the establishing shot both informs and foreshadows disaster.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      craft: 'Cinematography: Alfonso Cuarón',
      scene:
        'The film opens with a long shot looking down at floor tiles: soapy water washes over them in waves, reflecting a plane passing overhead. Only when the camera tilts up does the audience see Cleo cleaning the passageway leading into the house.',
      why: "A delayed establishing shot: instead of a wide view of Mexico City, the audience recognizes the place through the maid's repetitive work, from the very floor Cleo cleans every day.",
    },
  ],
  history:
    'In the earliest silent films, nearly every scene was a single wide frame, so no separate establishing shot was needed. When American filmmakers in the 1910s began breaking scenes into several sizes, they needed a wide shot at the start so the audience could grasp the space before being taken into close-ups. The pattern of establishing wide shot, then medium shot, then close-up became the foundation of [[continuity-editing|continuity editing]] and of [[classical-hollywood|classical Hollywood]].\n\nIn the studio system, exterior establishing shots were often shot separately, sometimes by a second unit, or pulled from stock libraries, then combined with interiors built on soundstages. [[yasujiro-ozu|Ozu]] went another way: his static shots of chimneys, laundry lines and harbors both established the location and created pauses between scenes, which the critic Noël Burch called pillow shots.\n\nFrom the 1950s and 1960s, helicopters made possible establishing shots that flew over cities and mountains, as in the openings of Psycho (1960) and The Sound of Music (1965). Television turned the exterior establishing shot into a formula, especially the sitcom with the same building facade repeated every episode. Modern directors often play with the convention: delaying or dropping the establishing shot entirely to disorient the audience, or turning it into an extended opening. Drones in the 2010s made aerial establishing shots so cheap and common that they easily become a cliché.',
  milestones: [
    { year: '1910s', text: 'Analytical editing takes shape in the United States; the wide shot opening a scene becomes a convention.' },
    { year: '1953', text: 'Tokyo Story: Ozu uses static shots of the town as establishing shots and pauses between scenes.' },
    { year: '1960', text: 'Psycho opens with a flight over Phoenix captioned with date and time, then slips through a window.' },
    { year: '1965', text: 'The Sound of Music opens with a helicopter shot flying over the Alps to Maria singing on a hilltop.' },
    { year: '1980', text: 'The Shining opens with an aerial shot following the car up the mountain, turning the establishing shot into an omen.' },
    { year: '2010s', text: 'Drones make aerial establishing shots cheap and widespread in film, television and online video.' },
  ],
  artistry:
    "The establishing shot is often treated as the film's administrative paperwork: a shot you need so the audience doesn't get lost. But good directors make it the place where tone is set. The openings of The Shining and Manhattan don't just name a location; they tell us how the film sees it: an isolated hotel as a trap, a city rose-tinted through the narrator's eyes.\n\nCliché sets in when the establishing shot is just a reflex: the building facade, the familiar skyline, the drone sweep over the city before every scene, straight out of the television formula. Some directors treat skipping the establishing shot as an artistic choice, dropping the audience straight into the action and revealing the space only when it becomes meaningful. Ozu and Cuarón represent two valuable approaches: one makes the establishing shot the film's breathing rhythm, the other ties it to a character's point of view.",
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 2 },
  moods: ['objectivity', 'calm', 'awe', 'mystery'],
  related: [
    { id: 'wide-shot', note: 'The shot size most often used for establishing shots.' },
    { id: 'extreme-wide-shot', note: 'Establishing shots of cities or landscapes are usually extreme wides.' },
    { id: 'master-shot', note: "Easily confused: the master records the scene's full performance, while the establishing shot introduces the place in a few seconds." },
    { id: 'aerial-shot', note: 'A familiar way to establish a city, mountains or a long journey.' },
    { id: 'continuity-editing', note: 'The establishing shot is the first step of the continuity editing pattern: wide first, closer after.' },
    { id: 'reveal-shot', note: 'A delayed establishing shot turns showing the space into a moment of revelation.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'The role of the establishing shot in the continuity editing system.' },
    {
      title: 'To the Distant Observer: Form and Meaning in the Japanese Cinema',
      author: 'Noël Burch',
      year: 1979,
      kind: 'book',
      note: "Where the term pillow shot is used to describe Ozu's transitional shots.",
    },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Establishing shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Establishing_shot' },
  ],
} satisfies Technique;
