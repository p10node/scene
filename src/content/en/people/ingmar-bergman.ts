import type { Person } from '../../types';

export default {
  id: 'ingmar-bergman',
  name: 'Ingmar Bergman',
  roles: ['director'],
  born: 1918,
  died: 2007,
  country: 'Sweden',
  tagline: 'The human face as the greatest landscape: sustained close-ups, bare Nordic light, characters looking straight into the lens.',
  summary:
    "Ingmar Bergman was a Swedish stage and film director, the author of more than forty films about faith, death, marriage and the human inability to understand one another. With The Seventh Seal and Wild Strawberries (both 1957), he became the emblematic figure of postwar European art cinema, proving that film could address philosophical questions through concrete images: Death sitting down to a game of chess, a clock with no hands.\n\nBergman's visual language narrowed over time. His period with cinematographer Gunnar Fischer was rich in contrast and theatrical composition. From the early 1960s, working with [[sven-nykvist|Sven Nykvist]], he turned to chamber films: a handful of characters, an island or a house, the soft, truthful light of the Nordic sky. The camera moves close to the face and stays there for a very long time. For him the [[close-up]] was not an accent but the film's main territory, where a blink can be enough to become an event.\n\nFrom his theater background, Bergman kept the habit of giving actors long monologues and sometimes having them [[direct-address|speak directly to the audience]]. Out of an awareness of the medium, he let the film strip itself show: Persona (1966) opens with a projector, and partway through the image tears and burns. When he moved to color, he used it as a state of mind, most clearly in the red that saturates Cries and Whispers (1972). Woody Allen, Robert Altman and [[andrei-tarkovsky|Tarkovsky]] are among the many filmmakers who openly admired him.",
  signature: [
    "The sustained close-up: the camera stays tight on an actor's face through an entire monologue without cutting away. In Persona, the story about Elisabet's son is told twice in a row, once on the listener's face and once on the speaker's.",
    "Two faces layered: one frontal, one in profile, placed so close together in the same frame that they seem to merge. Persona takes this to the limit by joining half of Bibi Andersson's face with half of Liv Ullmann's.",
    'Looking straight into the lens: Harriet Andersson turns to look at the audience for a long time in Summer with Monika; Ingrid Thulin reads a letter straight into the camera in Winter Light.',
    'Natural Nordic light: for Winter Light, Bergman and Nykvist sat in a church watching the winter light change through the day in order to recreate an almost shadowless, unembellished light.',
    'Color as a state of the soul: Cries and Whispers covers walls, carpets and curtains in red, with white and black costumes, and scenes are joined by fades to red instead of to black.',
    "Breaking the film's illusion: Persona opens with the carbon arc of a projector and loose fragments of film, and midway through the image tears and burns, reminding viewers they are looking at a strip of celluloid.",
  ],
  techniques: [
    {
      id: 'close-up',
      note: "His dominant shot size; he regarded the human face as cinema's unique subject and built long scenes entirely from close-ups.",
    },
    {
      id: 'direct-address',
      note: 'Actors look or speak straight into the camera, turning the audience into the ones being questioned.',
    },
    {
      id: 'profile-shot',
      note: 'A profile laid over a frontal face in the same frame is his most recognizable composition, from Persona to Cries and Whispers.',
    },
    {
      id: 'natural-light',
      note: 'With Sven Nykvist he pursued soft, motivated light with few lamps, especially from Through a Glass Darkly and Winter Light onward.',
    },
    {
      id: 'black-and-white',
      note: 'Hard-contrast black and white with Gunnar Fischer in The Seventh Seal; black and white with a gentle range of grays with Nykvist in Persona.',
    },
    {
      id: 'color-symbolism',
      note: 'He came to color late and used it very deliberately: the red in Cries and Whispers is tied to how he imagined the interior of the soul.',
    },
    {
      id: 'fade',
      note: 'Fades to red instead of to black in Cries and Whispers turn punctuation into part of the palette.',
    },
    {
      id: 'silhouette',
      note: 'The dance of Death on the hilltop at the end of The Seventh Seal is shot as a line of black silhouettes against the sky.',
    },
  ],
  keyFilms: [
    {
      film: 'Summer with Monika',
      year: 1953,
      note: "Monika's long look into the lens was celebrated by French New Wave critics as a groundbreaking moment.",
    },
    {
      film: 'The Seventh Seal',
      year: 1957,
      note: 'Cinematography: Gunnar Fischer. A knight plays chess with Death by the sea; harsh, high-contrast black-and-white imagery.',
    },
    {
      film: 'Wild Strawberries',
      year: 1957,
      note: 'The opening dream, with its empty street, handless clock and burned-out white light, is a model of the dream sequence on film.',
    },
    {
      film: 'Winter Light',
      year: 1963,
      note: "A chamber film set in a church in winter; Bergman and Nykvist's exercise in natural light.",
    },
    {
      film: 'Persona',
      year: 1966,
      note: 'Two women on the island of Fårö gradually merge into each other; close-ups, joined faces and a film strip that burns itself make it his most analyzed film.',
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      note: 'The red house and the fades to red; Sven Nykvist won the Oscar for cinematography.',
    },
    {
      film: 'Fanny and Alexander',
      year: 1982,
      note: 'His warmest color film and a summation of his career; Nykvist won his second cinematography Oscar.',
    },
  ],
  schools: [],
  references: [
    { title: 'The Magic Lantern', author: 'Ingmar Bergman', year: 1987, kind: 'book', note: 'Autobiography.' },
    { title: 'Images: My Life in Film', author: 'Ingmar Bergman', year: 1990, kind: 'book' },
    {
      title: 'Bergman on Bergman',
      author: 'Stig Björkman, Torsten Manns, Jonas Sima',
      year: 1973,
      kind: 'book',
      note: 'A long series of interviews going through each film.',
    },
    { title: 'Ingmar Bergman', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Ingmar_Bergman' },
  ],
} satisfies Person;
