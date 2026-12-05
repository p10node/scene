import type { Technique } from '../../../types';

export default {
  id: 'top-lighting',
  category: 'lighting',
  name: 'Top Lighting',
  nameVi: 'Ánh sáng đỉnh',
  aliases: ['Toplight', 'Overhead lighting'],
  tagline: 'A source hung almost directly overhead: the crown of the head and the cheekbones catch the light, while the eyes sink into two dark sockets.',
  definition:
    "Top lighting places the main source almost vertically above the subject, usually angled 60 to 90 degrees from horizontal. The shadows fall straight down: the top of the head, forehead, bridge of the nose, cheekbones and shoulders catch the light, while the eye sockets, the area under the nose, under the chin and the neck sink into shadow. On the floor, the source forms a round pool of light around the character's feet, with darkness beyond it.\n\nThe technique is easily confused with [[butterfly-lighting]], which also places the light high but in front, close to the lens axis, so the eyes still catch light and the face is flattered. A top light sits back directly over the crown of the head, so it loses the eyes, and that loss is exactly why it is used: the character becomes hard to read, distant, or hemmed in by darkness.",
  purpose: [
    "Hiding the eyes: dark eye sockets keep the audience from reading the character's thoughts, so even a person sitting still radiates power, mystery or menace.",
    'Isolation in a pool of light: a hanging lamp rings the character in a small circle of light within a dark space, as if standing on a stage or in an interrogation room with no way out.',
    'Suggesting the institutional and dehumanizing: evenly spaced fluorescent ceilings in offices, hospitals and prisons make skin pallid and eyes hollow, and people look like parts in a machine.',
    'Suggesting the sacred or judgment: a shaft falling from a skylight or high window resembles light from heaven, placing the character beneath a power greater than themselves.',
    'Realism for familiar sources: midday sun, ceiling lights, billiard table lamps and operating theater lights all shine from above, so top light is also a very natural form of motivated lighting.',
  ],
  whenToUse: [
    'Characters who hold power but conceal their intentions: the boss, the interrogator, the one giving orders from the shadows.',
    'Scenes in interrogation rooms, casinos, pool halls, closed meeting rooms, where hanging lamps already provide motivation.',
    'Offices, hospital corridors, factories that need a monotonous, soulless feel under ceiling lights.',
    'Midday exteriors in the desert or on open plains, when the sun is a harsh force.',
    "Avoid it for scenes where the audience needs to empathize through the actor's eyes, unless you add a reflector or eye light to rescue them.",
  ],
  howTo: [
    "Establish the motivation first: a hanging lamp, ceiling light, skylight or midday sun. Position the actor's seat or standing spot directly under the source and lay very precise marks, because 30 cm off is enough to take the face out of the light.",
    "Hang the main source about 1–2 m above the actor's head on a boom arm, a C-stand with an extension arm, or a pipe grid. For wide scenes you can use space lights or a row of China balls.",
    'Choose the quality of light: a 650 W–1 kW Fresnel with a snoot or grid for a tight pool and sharp shadows; a broad source such as a 1.2 m China ball or an LED panel through silk for softer shadows in the eyes, in the manner of Gordon Willis.',
    'Control spill with egg-crates, black skirts around space lights and black flags to keep walls and background dark. The difference between the forehead and the eye sockets should be about 2–4 stops, closer to 4 the more dramatic the look.',
    "Decide whether to rescue the eyes: put a white card on the tabletop or just below the frame line to bounce a little light into them, or keep the eyes fully dark if you want the character hard to read. Expose for the forehead and cheekbones; don't open up to save the eye sockets.",
    'Use blocking as a performance tool: lift the face and the eyes appear, lower it and they vanish; step out of the pool and the character disappears. Rehearse with the actor so these changes land on the beats of the dialogue.',
    'Low-budget option: a 100–200 W bulb or equivalent LED in a conical shade hung low over a table, or swap the real ceiling bulb for a brighter one on a dimmer.',
  ],
  pitfalls: [
    "Unintentionally losing the eyes in a scene that needs to be played with them: check on the monitor at the shot size you'll use, and add a reflector or lower the light's angle slightly when needed.",
    "Boom mic shadows falling on the actor's head because the mic and the light both sit overhead: agree with the sound department on the boom's approach, or use lavaliers.",
    'Blown-out crowns, foreheads and shoulders, especially with gray hair or oily skin: use a dimmer, powder, and meter the brightest area.',
    "A pool with too hard a circular edge on the floor when there's no hanging lamp in frame, looking like a theater spotlight: soften the edge with diffusion or bring a practical lamp into frame to justify it.",
    'Real fluorescent ceiling tubes causing a green cast and flicker at some shutter speeds: replace them with high-CRI tubes or LEDs, and shoot a test first.',
  ],
  specs: [
    { label: 'Angle', value: '60–90° from horizontal, close to vertical' },
    { label: 'Source height', value: "About 1–2 m above the actor's head" },
    { label: 'Equipment', value: 'Space lights, China balls, Fresnel with grid, boom arm' },
    { label: 'Forehead vs. eye sockets', value: '2–4 stops depending on the level of drama' },
  ],
  variants: [
    {
      name: 'Hard pool of light',
      text: 'A small source hung low, like a pool table lamp or an interrogation room bulb. Sharp shadows, a clearly defined edge to the pool, everything outside it sinking into darkness.',
    },
    {
      name: 'Soft top light',
      text: 'A broad, diffused source overhead, with the shadows in the eye sockets falling off gradually rather than cutting hard. This is the approach Gordon Willis used for the Corleone family: dark and heavy but not crude.',
    },
    {
      name: 'Even ceiling grid',
      text: 'Rows of overhead sources, such as office fluorescents, lighting the whole space evenly. Less dramatic, but evokes a sense of the institutional, the repetitive and the anonymous.',
    },
    {
      name: 'Shaft of light from above',
      text: 'Light through a skylight or high window, often with haze so the beam reads as a solid shape. Evokes churches, prisons, or a judgment from on high.',
    },
  ],
  examples: [
    {
      film: 'The Apartment',
      year: 1960,
      director: 'Billy Wilder',
      craft: 'Cinematography: Joseph LaShelle',
      scene:
        'C. C. Baxter sits in the middle of an office floor at a New York insurance company: hundreds of identical desks in straight rows beneath a fluorescent ceiling that stretches to the back of the frame.',
      why: 'The ceiling light falls equally on everyone, favoring no one. Before Baxter says a word, the audience already sees he is just a cog in the machine.',
    },
    {
      film: 'Dr. Strangelove',
      year: 1964,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Gilbert Taylor; design: Ken Adam',
      scene: 'The President and the generals sit around a giant round table in the War Room. The light comes from a large ring of lamps hung directly above the table, surrounded by vast darkness.',
      why: "The ring of light turns a meeting that decides the fate of the world into a hand of cards in a casino. Faces with eye sockets hollowed out by the overhead light look both powerful and ridiculous, exactly the film's satirical tone.",
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Gordon Willis',
      scene:
        "On his daughter's wedding day, Don Vito Corleone receives visitors in his curtained study. The light pours down from above, his eye sockets sinking fully into shadow as the petitioners stand before him.",
      why: "The audience almost never sees the Don's eyes clearly, so every decision he makes is hard to predict. The choice went against every star-lighting convention of the time and became the signature of the entire trilogy.",
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Vittorio Storaro',
      scene:
        "On the last night at Kurtz's compound, Willard, his face smeared with camouflage paint, slowly raises his head out of the swamp water. Light falls from above onto his soaking face, separating it from the solid black of the night.",
      why: 'Storaro has said he lit from above because Willard is not reborn gently: he rises to become Kurtz, to kill the king. The top light turns the moment into a violent, frightening rebirth just before the assassination.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        'Mrs. Chan, in a cheongsam and carrying a tiffin box, walks down a narrow flight of steps to the noodle stall. She passes through the pool of a streetlight overhead and then disappears again into the dark alley.',
      why: "The small pool of light in the night turns an everyday errand into a repeated ritual of loneliness. Each time she passes under the lamp, the character is revealed for a moment and then swallowed again by the city's darkness.",
    },
  ],
  history:
    "Top light was cinema's first light. Edison's Black Maria studio (1893) had a roof that opened to let sunlight fall straight down onto the stage, and the whole building rotated to follow the sun. Early glass studios also took their light through the roof, and when they switched to electric light, banks of Cooper Hewitt mercury vapor lamps were hung in rows above the set. This was light born of necessity, not yet of aesthetic choice.\n\nWhen Hollywood standardized [[three-point-lighting|three-point lighting]] in the 1920s and 1930s, overhead lights were relegated to supporting roles: lighting hair, separating shoulders from the background. Putting the key directly overhead was considered a mistake because it lost the star's eyes. Only horror films and [[film-noir]] used hanging lamps in interrogation rooms and gambling dens as a motivated source.\n\nThe turning point came with [[gordon-willis|Gordon Willis]] on The Godfather (1972). He hung the source directly over the actors' heads and accepted letting their eye sockets sink into shadow, worrying studio executives that the images were too dark. That lighting earned him the nickname “Prince of Darkness” from his colleagues and opened the way for later generations of cinematographers to use darkness as a storytelling material. Today, soft LED panels and space lights hung from the ceiling are the default infrastructure of the soundstage, so top light is both a tool for creating mood and an ambient base for wide scenes.",
  milestones: [
    { year: '1893', text: "Edison's Black Maria opens its roof to let sunlight fall straight onto the stage: top light is the default of early cinema." },
    { year: '1900s–1910s', text: 'Banks of Cooper Hewitt mercury vapor lamps hung above the set gradually replace sunlight.' },
    { year: '1960', text: 'The Apartment builds an office floor under an evenly spaced fluorescent ceiling, turning top light into the image of corporate life.' },
    { year: '1964', text: 'Dr. Strangelove hangs a giant ring of lamps over the War Room table, one of the most famous lighting designs in cinema.' },
    { year: '1972', text: "Gordon Willis uses top light on The Godfather, accepting that the stars' eyes will sink into darkness." },
    { year: '2010s', text: 'Ceiling-hung soft LEDs become standard soundstage infrastructure, and top light becomes the ambient base for entire sets.' },
  ],
  artistry:
    "Top light is “anti-star” light: it takes away the eyes, the feature classical cinema treated as the window to the character. That is precisely why it is powerful. A face without eyes forces the audience to guess, and that guessing breeds power, fear or sadness. Willis proved that a major commercial film could leave its stars in shadow and the audience still couldn't look away.\n\nIts limits are just as clear: used in the wrong place, the actor loses their most important tool, and scenes that need empathy turn cold. The bulb swinging over the interrogation table has become a cliché of the crime film. The memorable uses usually have a reason that goes beyond atmosphere: the ring of lamps in Dr. Strangelove is a piece of satire, the pool of light in In the Mood for Love is the rhythm of loneliness, and Corleone's dark eye sockets are an entire conception of power.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 3, cost: 2 },
  moods: ['power', 'mystery', 'isolation', 'dread'],
  related: [
    { id: 'butterfly-lighting', note: 'Also places the light high, but in front, near the lens axis, so the eyes still catch light; top light moves back over the crown and loses the eyes.' },
    { id: 'under-lighting', note: 'The direct opposite: light from below reverses the shadows on the face, suggesting something unnatural.' },
    { id: 'low-key-lighting', note: 'Top light is often the main source in a low-key setup: a pool of light within a dark space.' },
    { id: 'practical-lighting', note: 'Hanging lamps and ceiling lights in frame are the most natural way to justify top light.' },
    { id: 'chiaroscuro', note: 'Also exploits strong light-dark contrast, but chiaroscuro usually uses raking side light to model form rather than shining straight down.' },
    { id: 'motivated-lighting', note: 'Top light is most convincing when the setting gives it a reason: midday sun, ceiling lights, a skylight.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Chapters on lighting direction and face lighting setups.' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Documentary on the art of cinematography, with a section on Gordon Willis and The Godfather.' },
    { title: 'Gordon Willis', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Gordon_Willis' },
  ],
} satisfies Technique;
