import type { School } from '../../types';

export default {
  id: 'dogme-95',
  name: 'Dogme 95',
  nameVi: 'Phong trào Dogme 95',
  period: '1995–2005',
  region: 'Denmark',
  tagline: 'Ten rules banning lights, score and tripods: an ascetic vow that forced cinema back to the actors and the moment.',
  summary:
    "Dogme 95 was a movement launched by the Danish directors Lars von Trier and Thomas Vinterberg with a manifesto signed in Copenhagen on 13 March 1995. It came with a “Vow of Chastity” made up of ten rules that banned nearly everything that makes a commercial film: shooting must take place on real locations, no props may be brought in, sound must never be produced apart from the images, so there is no score, no special lighting, no filters or optical work, no superficial action such as guns or murders, no displacement of the story in time or place, no genre films. The camera must be handheld, the film must be in color, the format must be Academy 35mm, and the director must not be credited.\n\nThe goal was to strip away the layers of technical illusion and force filmmakers to put their energy into performance, story and the moment in front of the lens. The manifesto also dismissed the auteur concept of the [[french-new-wave|French New Wave]] as bourgeois romanticism; signatories swore to give up personal taste and to stop regarding themselves as artists.\n\nThe result on screen was an instantly recognizable aesthetic: grainy digital video transferred to film, a camera that shakes and crosses the line at will, available light, actors improvising on real locations. Vinterberg's The Celebration (Festen, 1998), Dogme film number 1, won the Jury Prize at Cannes and turned the half-joking rulebook into an international phenomenon.",
  context:
    "In 1995 cinema turned 100, and Hollywood was intoxicated with digital effects after Jurassic Park (1993). Von Trier announced Dogme 95 at a conference in Paris on cinema's second century, throwing red leaflets printed with the manifesto into the audience. By then he was already known for tightly controlled films such as Europa (1991), before moving to handheld camera and raw images in the television series The Kingdom (1994) and Breaking the Waves (1996). Dogme pushed that direction to the extreme, both as an artistic experiment and as a shrewd promotional stunt for Danish cinema.\n\nTechnologically, the DV format arrived in 1995; consumer MiniDV cameras costing a few thousand dollars made it possible to shoot huge amounts of footage with a minimal crew and then transfer to 35mm for theatrical release, and many Dogme films were made this way. Zentropa, the company founded in 1992 by von Trier and producer Peter Aalbæk Jensen, together with funding from the Danish Film Institute, made low-budget projects feasible. The original “Dogme brothers” were von Trier, Vinterberg, Søren Kragh-Jacobsen and Kristian Levring; later, directors from many countries submitted films for certification, and the Dogme secretariat assigned a number to each film until it closed in 2002.",
  traits: [
    "Strictly handheld camera, even for static scenes; the frame sways, jolts and changes shot size continuously, following the operator's reflexes rather than a storyboard.",
    'Low-resolution digital video transferred to 35mm: broken grain, flat color, blown highlights, smeared detail in the shadows.',
    "No film lighting: only the location's available light, with the rules allowing a single lamp on the camera when it is too dark; many night scenes are almost swallowed by shadow.",
    'Sound recorded only on location, no score: songs are heard only when someone sings or a music player is running within the scene.',
    'Editing that breaks continuity rules: jump cuts, crossing the 180-degree line, joining pieces from different takes as long as the strongest moment of performance survives.',
    'Stories set in the present, inside closed family or community spaces: a party, a shared house, an evening class, where secrets and conflict burst open.',
    'Improvised, almost theatrical performances, captured with one or a few small cameras placed very close to the actors.',
  ],
  techniques: [
    { id: 'handheld', note: 'Rule number 3: the camera must be handheld; any movement or immobility is allowed only if it can be achieved in the hand.' },
    { id: 'natural-light', note: "Rule number 4 bans special lighting; the operator chooses the time of day, the window direction and the camera's exposure to live on available light." },
    {
      id: 'practical-lighting',
      note: "Desk lamps, ceiling fixtures and candles on the dinner table are the only light sources in interiors, so the image is patchy and shifts with the actors' positions.",
    },
    { id: 'diegetic-sound', note: 'Rule number 2 forbids separating sound from image: no score, and every sound must be produced on the spot where the scene is shot.' },
    { id: 'jump-cut', note: 'Free from classical coverage, the editor jump cuts within the same angle to compress time and preserve the rhythm of the performance, as in The Idiots.' },
    {
      id: '180-degree-rule',
      note: 'The handheld camera circles the dinner table in The Celebration and crosses the line constantly; the loss of spatial orientation becomes part of the suffocating feeling.',
    },
    { id: 'aspect-ratio', note: "Rule number 9 requires the Academy 35mm format, so Dogme films are shown in a near-square frame, the opposite of the blockbuster's widescreen." },
  ],
  keyFilms: [
    {
      film: 'The Celebration (Festen)',
      year: 1998,
      director: 'Thomas Vinterberg',
      note: "Dogme #1. At the father's 60th birthday party, the eldest son stands up and accuses him of sexually abusing his children. Anthony Dod Mantle shot it on a consumer MiniDV camera; Jury Prize at Cannes 1998.",
    },
    {
      film: 'The Idiots',
      year: 1998,
      director: 'Lars von Trier',
      note: 'Dogme #2. A group of young people living together pretend to be mentally disabled in public to puncture bourgeois hypocrisy. Von Trier operated the camera himself; the raw images and daring scenes caused major controversy at Cannes.',
    },
    {
      film: "Mifune's Last Song",
      year: 1999,
      director: 'Søren Kragh-Jacobsen',
      note: "Dogme #3. A successful young man returns to the family farm to care for his mentally disabled brother after their father's death; warmer in tone than the first two films, it won a Silver Bear at Berlin in 1999.",
    },
    {
      film: 'Julien Donkey-Boy',
      year: 1999,
      director: 'Harmony Korine',
      note: 'The first American Dogme film, about a young man with schizophrenia and his broken family, with Werner Herzog as the father. Anthony Dod Mantle shot it on digital video, and the image was processed with heavy grain in the transfer to film.',
    },
    {
      film: 'The King Is Alive',
      year: 2000,
      director: 'Kristian Levring',
      note: 'Dogme #4. A group of tourists stranded in an abandoned town in the Namibian desert pass the time by staging King Lear; it showed that the Dogme rules could work outside a closed room.',
    },
    {
      film: 'Italian for Beginners',
      year: 2000,
      director: 'Lone Scherfig',
      note: 'A romantic comedy about lonely people who meet in an evening Italian class in suburban Copenhagen; one of the most successful Danish films of its time, it won a Silver Bear at Berlin in 2001.',
    },
    {
      film: 'Open Hearts',
      year: 2002,
      director: 'Susanne Bier',
      note: 'A car accident pushes four people into a painful quadrangle; Bier applied the Dogme rules to a melodrama and opened the way to her international career.',
    },
  ],
  people: [],
  otherFigures: [
    'Lars von Trier — co-founder, director of The Idiots',
    'Thomas Vinterberg — co-founder, director of The Celebration',
    "Søren Kragh-Jacobsen — director of Mifune's Last Song",
    'Kristian Levring — director of The King Is Alive',
    'Anthony Dod Mantle — cinematographer on The Celebration, Julien Donkey-Boy',
    'Lone Scherfig — director of Italian for Beginners',
    'Susanne Bier — director of Open Hearts',
    'Harmony Korine — director of Julien Donkey-Boy',
    'Jean-Marc Barr — director of Lovers, the first French Dogme film',
    'Peter Aalbæk Jensen — producer, co-founder of Zentropa',
  ],
  legacy:
    "Dogme 95 officially existed for less than a decade, but it legitimized digital video in art cinema just as the technology was taking off. Anthony Dod Mantle carried that aesthetic into Danny Boyle's 28 Days Later (2002), shot mostly on DV cameras, and went on to win the cinematography Oscar for Slumdog Millionaire (2008). Von Trier continued his game of self-imposed rules with The Five Obstructions (2003) and Dogville (2003), staged on a bare floor marked in chalk; Vinterberg won the Oscar for international feature with Another Round (2020).\n\nThe broader influence lies in its spirit: self-imposed limits can liberate creativity, and roughness can be an aesthetic choice rather than a shortcoming. [[handheld|Handheld camera]] pressed close to the actors, available light and improvised performance became a familiar language for low-budget independent film, the American mumblecore of the 2000s and many television dramas.",
  references: [
    { title: 'The Name of This Book Is Dogme95', author: 'Richard Kelly', year: 2000, kind: 'book' },
    { title: 'Purity and Provocation: Dogma 95', author: 'Mette Hjort & Scott MacKenzie (eds.)', year: 2003, kind: 'book' },
    { title: 'Dogme Uncut: Lars von Trier, Thomas Vinterberg, and the Gang That Took on Hollywood', author: 'Jack Stevenson', year: 2003, kind: 'book' },
    { title: 'Dogme 95', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Dogme_95' },
  ],
} satisfies School;
