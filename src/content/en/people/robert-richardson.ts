import type { Person } from '../../types';

export default {
  id: 'robert-richardson',
  name: 'Robert Richardson',
  roles: ['cinematographer'],
  born: 1955,
  country: 'United States',
  tagline: 'Light pouring straight down into a white halo around hair and shoulders: deliberate overexposure, hard and full of drama.',
  summary:
    "Robert Richardson (born 1955 in Massachusetts) entered features through Oliver Stone, shooting his films back to back from Salvador and Platoon (1986) to U Turn (1997), with JFK (1991) bringing his first Oscar. From Casino (1995) on, he became [[martin-scorsese|Martin Scorsese]]'s principal collaborator and won two more Oscars for The Aviator (2004) and Hugo (2011); from Kill Bill (2003) on, he has shot nearly all of [[quentin-tarantino|Quentin Tarantino]]'s films.\n\nRichardson's most recognizable mark is hard, overexposed [[top-lighting|top light]], creating a white halo around the actors' hair and shoulders and blown-out hot spots on tabletops. He is not afraid to let the light show as a stylistic element rather than pretending to be natural, and he pairs it with strong contrast, smoke and backlit sources.\n\nRichardson is also known for mixing and switching image formats: JFK and Natural Born Killers (1994) interweave 35mm color, black and white, 16mm, Super 8 and video; The Aviator digitally simulates the different eras of [[technicolor]]; The Hateful Eight (2015) revived the Ultra Panavision 70 format with its 2.76:1 [[aspect-ratio]].",
  signature: [
    'The overhead halo: hard lamps placed high, almost directly above the actors, and left distinctly overexposed, creating a glaring white rim around hair and shoulders in Casino (1995) and Kill Bill: Volume 1 (2003).',
    'Mixing formats: JFK (1991) interweaves 35mm color, black and white, 16mm and frames restaged after the Zapruder film, blurring the line between documentary and reenactment.',
    'Simulating color history: The Aviator (2004) used a digital intermediate to give the first part of the film the look of two-color Technicolor, skies tinged green with no true blue, before shifting to a three-color Technicolor look for the later years.',
    'Ultra-widescreen: The Hateful Eight (2015) was shot with Ultra Panavision 70 lenses on 65mm film, using the 2.76:1 frame even for the cramped interiors of an inn during a blizzard.',
    'Switching styles mid-scene: the fight at the House of Blue Leaves in Kill Bill: Volume 1 shifts to black and white, then to silhouettes against a blue background, each section with its own kind of light.',
  ],
  techniques: [
    {
      id: 'top-lighting',
      note: 'Hard lamps placed high and nearly vertical are his signature, often stronger than the key light, leaving a halo on the hair and deep shadows in the eye sockets.',
    },
    {
      id: 'backlight',
      note: 'Back and top light often overpower the frontal light, pushing characters out from the dark background and smoke.',
    },
    {
      id: 'technicolor',
      note: "The Aviator recreates two-color and then three-color Technicolor through digital post-production, so the image ages and rejuvenates in step with the story's periods.",
    },
    {
      id: 'black-and-white',
      note: 'Switches between color and black and white within the same film, as in JFK, Natural Born Killers and Kill Bill, to change narrative voice or mark memory.',
    },
    {
      id: 'aspect-ratio',
      note: 'The Hateful Eight uses the 2.76:1 frame, one of the widest ever used, for a story that mostly takes place in a single room.',
    },
    {
      id: 'anamorphic-lens',
      note: 'Ultra Panavision 70 uses anamorphic lenses with a 1.25x squeeze on 65mm film, producing an extremely wide frame while retaining high detail.',
    },
    {
      id: 'handheld',
      note: 'Platoon and his war and political films with Oliver Stone keep the camera close to the people involved to create a sense of reportage.',
    },
  ],
  keyFilms: [
    {
      film: 'Platoon',
      year: 1986,
      director: 'Oliver Stone',
      note: 'Shot in the Philippines, the camera staying close to soldiers in the jungle; one of the two 1986 films that began his collaboration with Stone.',
    },
    {
      film: 'JFK',
      year: 1991,
      director: 'Oliver Stone',
      note: 'His first Oscar. Mixes multiple film formats, color and black and white to build an investigation that plays as both documentary and hypothesis.',
    },
    {
      film: 'Natural Born Killers',
      year: 1994,
      director: 'Oliver Stone',
      note: 'A mix of 35mm, 16mm, Super 8, video, black and white, rear projection and animation, like a TV channel crammed with violence.',
    },
    {
      film: 'Casino',
      year: 1995,
      director: 'Martin Scorsese',
      note: "His first film with Scorsese; the lights of the Las Vegas casino and the halo above the characters' heads became his visual signature.",
    },
    {
      film: 'Kill Bill: Volume 1',
      year: 2003,
      director: 'Quentin Tarantino',
      note: 'His first film with Tarantino; each chapter has its own visual style, from Hong Kong martial arts films to the black-and-white section at the House of Blue Leaves.',
    },
    {
      film: 'The Aviator',
      year: 2004,
      director: 'Martin Scorsese',
      note: "His second Oscar. The film's color recreates the eras of Technicolor through a digital intermediate.",
    },
    {
      film: 'The Hateful Eight',
      year: 2015,
      director: 'Quentin Tarantino',
      note: 'Ultra Panavision 70 returns after decades, its 2.76:1 frame used for the white snow outside and the cramped inn inside.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'Robert Richardson',
      kind: 'wiki',
      url: 'https://en.wikipedia.org/wiki/Robert_Richardson_(cinematographer)',
    },
    { title: 'Ultra Panavision 70', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Ultra_Panavision_70' },
    {
      title: 'American Cinematographer',
      kind: 'article',
      note: 'The magazine of the American Society of Cinematographers (ASC), which has published many interviews with him about his films with Stone, Scorsese and Tarantino.',
    },
  ],
} satisfies Person;
