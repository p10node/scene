import type { Technique } from '../../../types';

export default {
  id: 'superimposition',
  category: 'editing',
  name: 'Superimposition',
  nameVi: 'Chồng hình',
  aliases: ['Double exposure', 'Multiple exposure', 'Surimpression', 'Overlay'],
  tagline: 'Two images share one frame, one translucent over the other, like a memory surfacing in the present or a ghost standing in the middle of a room.',
  definition:
    'Superimposition is the technique of placing two or more images in the same frame and showing them simultaneously, each partly transparent so the other shows through. On film, it was created by double exposure: shooting one scene, rewinding the film and then shooting a second scene onto the same stretch of film; or by printing two rolls of film over each other on the optical printer. Today it only takes two layers with opacity and blend modes in software.\n\nUnlike the [[dissolve]], where two images overlap only briefly during a transition, a superimposition is held for a long time and is content in its own right: the two images are read as a single idea. Unlike [[split-screen|split screen]], the images do not occupy separate areas but pass through each other. Superimposition often expresses what cannot be filmed directly: ghosts, memories, dreams, thoughts, or the bond linking a person to a place.',
  purpose: [
    "Showing the invisible: ghosts, a soul leaving its body, a voice inside someone's head take on a translucent form that coexists with the real world.",
    "Laying the inner life over reality: a character's face superimposed on a landscape shows what they are thinking about, through which memory they are seeing the world.",
    'Creating metaphorical associations: two images forced to be read together, such as human and machine, city and temptation, produce a third meaning.',
    'Compressing time and space: many layers of images stacked together pack an entire journey or the pulse of city life into a single frame.',
    'Creating a dreamy or chaotic atmosphere: layers of images drifting through each other blur the line between waking and dreaming.',
  ],
  whenToUse: [
    'Supernatural scenes: ghosts, apparitions, souls.',
    'Flashbacks, obsessions, dreams, drugged or delirious states.',
    'Opening sequences or montages that need to compress many images into a shared atmosphere.',
    'When you need a strong visual metaphor that cutting would make too obvious or too fragmented.',
    'Avoid using superimposition just to look pretty: layers with no meaningful relationship become a music-video smear.',
  ],
  howTo: [
    'Design the light and dark relationship between the layers: superimposition behaves like added light, so the bright areas of one layer show clearly over the dark areas of the other. Place the subject of the second layer in a dark area of the first.',
    'Shoot the superimposed layer against black if you need a clear image, as for a ghost: the actor wears light-colored costume, is rim lit and stands in front of black velvet, so that only the character appears when it is superimposed.',
    "For in-camera double exposure (a film camera, or a digital camera with a multiple exposure mode): reduce each layer's exposure by about 1 stop so the total does not blow out, and record the framing so the next layer lines up exactly.",
    'In post, set the top layer to 30–60% opacity or use the Screen, Add or Lighten blend modes; Screen gives the closest feel to double exposure on film.',
    'Use masks and keyframes so the superimposed layer appears only in the desired area and fades in gradually, rather than covering the whole frame evenly.',
    'Grade each layer separately before combining them and check on several monitors: superimposition easily reduces contrast and muddies color.',
    "Use sound to lead: choose which layer's audio is primary, or mix the two ambiences to assert that two worlds coexist.",
  ],
  pitfalls: [
    'Both layers are bright and detailed, and the result is a murky gray mass that cannot be read; design it so the bright areas of one layer fall into the dark areas of the other.',
    "Double exposure without reducing each layer's exposure blows the combined image out to white; subtract about 1 stop per layer or use an appropriate blend mode.",
    'Using superimposition as the default effect for every flashback makes the film feel dated and sentimental; consider a straight cut or a color change.',
    'The superimposed layer shakes or is out of scale with the background layer when they need to interact; lock the camera, match focal length and position, or track in post.',
  ],
  specs: [
    { label: 'Overlay opacity', value: '30–60%, or Screen/Add blend mode' },
    { label: 'In-camera double exposure', value: 'Reduce about 1 stop per layer' },
    { label: 'Background for the overlay', value: 'Black backdrop, bright subject, rim light' },
    { label: 'Duration', value: 'From a few seconds to an entire sequence' },
  ],
  variants: [
    {
      name: 'In-camera double exposure',
      text: 'Two layers are recorded onto the same stretch of film at the time of shooting, requiring precise calculation of framing and exposure. The method of the silent era.',
    },
    {
      name: 'Supernatural superimposition',
      text: 'A character filmed against black is superimposed over a real scene, appearing translucent like a ghost. The style of The Phantom Carriage.',
    },
    {
      name: 'Face over landscape',
      text: "A character's face or eyes lie faintly over the scene they are thinking of or are in, laying the inner life over the outer world.",
    },
    {
      name: 'Multi-layer superimposition',
      text: 'Three, four or more layers of images stacked together create a driving rhythm, often for cities, war or delirium.',
    },
  ],
  examples: [
    {
      film: 'The Phantom Carriage',
      year: 1921,
      director: 'Victor Sjöström',
      craft: 'Cinematography: Julius Jaenzon',
      scene:
        "Death's carriage goes about collecting souls, translucent, gliding through the world of the living; the soul of David Holm rises from his own body lying on the ground. The layers were created through multiple exposures in the camera itself.",
      why: "Superimposition gives the supernatural world a strange physicality: the ghosts are not drawings but real people, only transparent. Jaenzon's effects are often regarded as the pinnacle of double exposure in the silent era.",
    },
    {
      film: 'Sunrise',
      year: 1927,
      director: 'F. W. Murnau',
      craft: 'Cinematography: Charles Rosher, Karl Struss',
      scene:
        'The man is urged by the woman from the city to kill his wife. As he tosses and turns, her translucent figure appears superimposed around him, her arms embracing him, like a tempting thought that will not let go.',
      why: 'Silent film has no inner monologue; superimposition does that job, letting the audience see the pull of temptation directly. Murnau uses superimposition as the language of the mind, not merely as a special effect.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Editing: George Tomasini',
      scene:
        "The final scene: Norman sits alone in a cell as “Mother's” voice speaks in his head. His face breaks into a faint smile, and for a fleeting moment Mrs. Bates's skull is faintly superimposed on his face before the image moves to the car being hauled out of the swamp.",
      why: "The superimposition is so brief that many viewers are unsure what they just saw, which is exactly the nature of a personality that has been taken over. Two faces in one frame are the visual solution to the film's entire mystery.",
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Editing: Richard Marks, Walter Murch, Gerald B. Greenberg, Lisa Fruchtman',
      scene:
        "The opening: a palm forest erupts in napalm, helicopters sweep past, superimposed over Willard's upside-down face as he lies in a Saigon hotel room; the image and sound of the ceiling fan merge with the helicopter rotors.",
      why: "The layers place the war inside the character's head before he goes into battle: Willard lies in Saigon, but his mind is still in the jungle. The superimposition compresses both the trauma and the hallucinatory atmosphere of the film into its first few minutes.",
    },
    {
      film: 'Mulholland Drive',
      year: 2001,
      director: 'David Lynch',
      scene: 'The opening: jitterbugging couples whirl against a purple background, then a radiant Betty and an elderly couple appear faintly superimposed, glowing over the dance.',
      why: 'From the very first frames, the superimposition signals a world where the line between dream and reality has already blurred. Its dazzling, artificial glow, like stage lighting, evokes the Hollywood dream the film will go on to expose.',
    },
  ],
  history:
    "Superimposition is one of cinema's oldest effects, inherited from nineteenth-century “spirit photography,” when photographers used double exposure to create translucent human figures. Only a few years after cinema was born, George Albert Smith in England used double exposure to create a ghost in The Corsican Brothers (1898), while Georges Méliès made multiple exposure the foundation of his trick films, in which one person could appear several times in the same frame.\n\nIn the silent era, superimposition stood in for inner monologue. Swedish cinema with The Phantom Carriage (1921) and [[german-expressionism|German Expressionism]] used it for the supernatural world and the mind; [[fw-murnau|F. W. Murnau]] brought it to a high level of refinement in Sunrise (1927). In the Soviet Union, Dziga Vertov layered many images in Man with a Movie Camera (1929) to create the driving pulse of city life. Hollywood in the 1930s and 1940s used superimposition heavily in montage sequences, with Slavko Vorkapich as its most famous specialist: headlines, clocks, calendar pages and railway tracks layered over one another to compress time.\n\nFrom the 1950s, superimposition was considered old-fashioned and obvious in realist films, but it remained a tool for films that wanted to enter the mind: Psycho (1960), [[ingmar-bergman|Ingmar Bergman]]'s Persona (1966), Apocalypse Now (1979). In the digital era, superimposition is just a matter of stacking two layers in software, so easy that it floods music videos, commercials and television title sequences; in feature films, it is used more sparingly, mainly for dreams, memories and dissociative states.",
  milestones: [
    { year: '1898', text: 'George Albert Smith uses double exposure to create a ghost in The Corsican Brothers.' },
    { year: '1921', text: "Victor Sjöström's The Phantom Carriage takes supernatural superimposition to the technical peak of the silent era." },
    { year: '1927', text: "Murnau's Sunrise uses superimposition to express a character's temptation and thoughts." },
    { year: '1929', text: 'Man with a Movie Camera layers many images to create the pulse of city life.' },
    { year: '1930s', text: 'Hollywood montage sequences use superimposition as a tool for compressing time.' },
    { year: '1960', text: "Psycho ends with Mrs. Bates's skull briefly superimposed on Norman's face." },
    { year: '1979', text: "Apocalypse Now opens by superimposing Willard's face with the burning jungle and helicopters." },
  ],
  artistry:
    "Superimposition is cinema's way of saying “simultaneously” in the deepest sense: not two places at once as in cross-cutting, but two realities in the same space. That makes it the natural language of the mind, memory and the supernatural, all of which overlay people's everyday lives anyway. Silent filmmakers such as Sjöström and Murnau understood this very well: for them, superimposition was a form of poetry.\n\nBut superimposition is also one of the techniques that most easily becomes a cliché. An ex-lover's face hovering faintly in the sky, memories drifting across a car window: these are images audiences have seen too many times. Editing software makes it so easy that it is often used in place of thought. The uses that keep their power have one thing in common: the two layers genuinely speak to each other and carry a meaning that neither has on its own, like the skull over Norman Bates's face or the war inside Willard's head.",
  ratings: { difficulty: 2, impact: 4, ubiquity: 2, cost: 1 },
  moods: ['dreamlike', 'subjectivity', 'mystery', 'dread', 'nostalgia'],
  related: [
    { id: 'dissolve', note: 'A dissolve is a fleeting superimposition used as a transition; superimposition keeps the two layers coexisting as content.' },
    { id: 'split-screen', note: 'Both put several images in one frame, but split screen divides them into separate areas while superimposition lets them pass through each other.' },
    { id: 'montage', note: 'Classical Hollywood montage sequences were often built from many layers of superimposition.' },
    { id: 'match-cut', note: 'Both link two images by shape or meaning; a match cut places them in sequence, superimposition places them at the same time.' },
    { id: 'voice-over', note: 'Often paired: the inner voice on the soundtrack, the inner image on the overlay.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'A history of double exposure and optical printing techniques.' },
    { title: 'Multiple exposure', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Multiple_exposure' },
  ],
} satisfies Technique;
