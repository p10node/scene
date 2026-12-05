import type { Person } from '../../types';

export default {
  id: 'gordon-willis',
  name: 'Gordon Willis',
  roles: ['cinematographer'],
  born: 1931,
  died: 2014,
  country: 'United States',
  tagline: 'Light from overhead, eyes sunk in shadow, a camera that stays put: the cinematographer who dared to let the audience not see everything.',
  summary:
    "Gordon Willis (1931–2014), born in Queens, New York, learned his craft on military films and commercials before shooting his first feature, End of the Road (1970). Within a few years he shot what is often called Alan J. Pakula's paranoia trilogy, Klute (1971), The Parallax View (1974) and All the President's Men (1976), plus the first two Godfather films (1972, 1974) for Francis Ford Coppola. The nickname Prince of Darkness, usually credited to cinematographer Conrad Hall, stuck from then on.\n\nWillis's style ran against the conventions of studio lighting. In The Godfather, a soft source above Marlon Brando's head sank Vito Corleone's eye sockets into [[top-lighting|top light]], so the audience could not read the don's gaze. The film was deliberately underexposed, its interiors steeped in warm amber tones, in contrast to the harsh sunlight of the wedding in the garden. He avoided [[three-point-lighting]] and heavy coverage from many angles; scenes were usually resolved from few camera positions, the camera [[static-shot|locked off]] while actors stepped into and out of the light.\n\nWillis was not only about darkness. With Woody Allen he shot eight films from Annie Hall (1977) to The Purple Rose of Cairo (1985), among them Manhattan (1979), which used Panavision widescreen [[black-and-white]] to paint New York as a love letter. All the President's Men contrasts the fluorescent white glare of the Washington Post newsroom with the dark parking garage where Woodward meets Deep Throat, and uses a [[split-diopter]] to hold foreground and background in focus. He was nominated for an Oscar only twice, for Zelig and The Godfather Part III, before receiving an honorary Oscar in 2009, though he is considered one of the cinematographers who defined [[new-hollywood|New Hollywood]].",
  signature: [
    "Top light that hides the eyes: in The Godfather, a soft light hung overhead leaves Vito Corleone's eyes in shadow, so power becomes something unreadable.",
    'Underexposure and amber tones: the interiors of The Godfather and the flashbacks to young Vito in The Godfather Part II are tinted yellow-brown like old photographs.',
    "Contrast between spaces: Don Corleone's dark office is intercut with the sun-drenched wedding in the garden at the start of The Godfather; the white fluorescent newsroom is intercut with the dark parking garage in All the President's Men.",
    "Split diopter in the newsroom: All the President's Men keeps both a character in the foreground and the activity behind in focus, showing an investigation unfolding inside a machine that keeps running.",
    'A static camera, few angles: scenes are often resolved from one or two fixed camera positions, actors stepping into and out of the light, forcing director and editor to accept the choices made on set.',
    'Black-and-white widescreen: Manhattan opens with a sequence of black-and-white New York images in 2.35:1 set to Gershwin, ending with fireworks over the skyline.',
  ],
  techniques: [
    {
      id: 'top-lighting',
      note: "A soft source above the character's head is his signature in The Godfather, pushing the eye sockets into darkness.",
    },
    {
      id: 'low-key-lighting',
      note: 'Deliberate underexposure, letting most of the frame sink into darkness and keeping only the areas that matter.',
    },
    {
      id: 'color-temperature',
      note: 'Warm amber tones for interiors and the past in The Godfather Part II, contrasting with the cooler light of the present.',
    },
    {
      id: 'split-diopter',
      note: "Used in All the President's Men to hold two widely separated planes in focus within one frame.",
    },
    {
      id: 'static-shot',
      note: 'A locked-off camera and little coverage, letting composition and light do the work instead of camera movement.',
    },
    {
      id: 'black-and-white',
      note: 'Manhattan and Zelig were shot in black and white; Zelig also imitates documentary footage of the 1920s and 1930s.',
    },
  ],
  keyFilms: [
    {
      film: 'Klute',
      year: 1971,
      director: 'Alan J. Pakula',
      note: "Darkness and empty space in the frame create a feeling of being watched; the first film of Pakula's paranoia trilogy.",
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      note: 'Top light, underexposure and amber tones; Paramount once complained that the film was too dark.',
    },
    {
      film: 'The Godfather Part II',
      year: 1974,
      director: 'Francis Ford Coppola',
      note: "Two timelines, a yellow-brown past like old photographs and Michael's colder present.",
    },
    {
      film: "All the President's Men",
      year: 1976,
      director: 'Alan J. Pakula',
      note: 'A newsroom glaring with white fluorescent light set against a dark parking garage; split diopters hold several planes in focus.',
    },
    {
      film: 'Annie Hall',
      year: 1977,
      director: 'Woody Allen',
      note: 'Long, static takes that let Allen and Diane Keaton talk within the frame, rarely cutting to close-ups.',
    },
    {
      film: 'Manhattan',
      year: 1979,
      director: 'Woody Allen',
      note: 'Panavision black-and-white widescreen, New York as a love letter set to Gershwin.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    {
      title: 'Visions of Light',
      year: 1992,
      kind: 'film',
      note: 'Documentary on the history of American cinematography.',
    },
    { title: 'Gordon Willis', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Gordon_Willis' },
    { title: 'The Godfather', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/The_Godfather' },
  ],
} satisfies Person;
