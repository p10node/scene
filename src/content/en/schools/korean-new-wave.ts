import type { School } from '../../types';

export default {
  id: 'korean-new-wave',
  name: 'Korean New Wave',
  nameVi: 'Làn sóng mới Hàn Quốc',
  period: 'Late 1990s–present',
  region: 'South Korea',
  tagline: 'Hollywood genre frameworks, a tone that swings from comedy to tragedy in a single cut, and the wounds of Korean history lying just beneath the surface.',
  summary:
    "The Korean New Wave is the rise of South Korean cinema from the late 1990s, when a generation of directors mostly born in the 1960s turned a film industry that had been censored and overshadowed by Hollywood into one of the most vigorous cinemas in the world. Hong Sang-soo debuted in 1996, Lee Chang-dong in 1997; Kang Je-gyu's Shiri (1999) broke Titanic's box office record in Korea; by the early 2000s Park Chan-wook, [[bong-joon-ho|Bong Joon-ho]], Kim Jee-woon and Kim Ki-duk were regulars at Cannes, Venice and Berlin.\n\nThere was no shared manifesto, but the films share a spirit: take familiar Hollywood genre structures (crime, revenge, monster, horror) and bend them with sudden shifts of tone from comedy to tragedy, ferocious violence that carries moral weight, and a layer of social commentary on class, the military era and the division of North and South. The films have enough mass appeal to dominate the domestic market and enough auteur ambition to win major prizes.\n\nVisually, this is a highly skilled cinema with tight design discipline: compositions worked out from the architecture of the sets, complex long takes, deliberate color grading, close collaboration between director, cinematographer and production designer. Running in parallel is the minimalist branch of Hong Sang-soo and Kim Ki-duk, showing that the wave has more than one face.",
  context:
    'South Korea went through decades of military government with harsh censorship; the June 1987 democracy movement forced the regime to accept direct elections. In 1996 the Constitutional Court ruled that prior censorship of films was unconstitutional, paving the way for a ratings system. From the early 1990s, conglomerates such as Samsung and Daewoo poured capital into film, bringing professional management with them; when the 1997 Asian financial crisis made them pull out, CJ Entertainment, Showbox, Lotte and venture capital funds took their place, building vertically integrated production and distribution and multiplex chains from 1998.\n\nThe state also played a major role. A screen quota system required theaters to show domestic films at least 146 days a year (cut to 73 days in 2006 under pressure from trade negotiations with the United States), and filmmakers repeatedly took to the streets to defend it. The Korean Film Council (KOFIC) was restructured in 1999, and the Busan International Film Festival, founded in 1996, became a gateway to the world. The new generation of directors grew up in university film clubs and studied at the Korean Academy of Film Arts (KAFA) or abroad, carrying the political memory of the 1980s, from the Gwangju massacre of 1980 to the student protests.',
  traits: [
    'A blend of genres and tones: a scene can turn from clumsy comedy to horror in a single cut, as with the helpless detectives in Memories of Murder.',
    "Direct, prolonged and painful violence that always raises moral questions: revenge in Park Chan-wook's trilogy leaves more wreckage than release.",
    'Modern Korean history and society lie beneath the genre surface: the military era, Gwangju 1980, the North-South division, the 1997 crisis, the gap between rich and poor.',
    'Space that carries meaning: stairs, basements, windows and corridors divide characters by class and power, most clearly in the hilltop house and the semi-basement apartment in Parasite.',
    'Highly crafted images: carefully choreographed long takes, widescreen framing, palettes and lighting designed specifically for each film.',
    'Open, bitter or suspended endings; protagonists rarely win outright, and evil often goes unpunished.',
    'A parallel minimalist branch: Hong Sang-soo with drinking sessions filmed in a single shot, sudden zooms and repetitive structures; Kim Ki-duk with nearly mute characters and visual symbolism.',
  ],
  techniques: [
    {
      id: 'long-take',
      note: "Oh Dae-su's hammer fight against a gang of thugs in the corridor in Oldboy was filmed as a single continuous shot of nearly three minutes, so the exhaustion and pain play out uncut.",
    },
    { id: 'tracking-shot', note: 'The corridor shot in Oldboy slides sideways parallel to the fight like a side-scrolling video game, holding the audience at a cold, observational distance.' },
    {
      id: 'direct-address',
      note: 'At the end of Memories of Murder, Detective Park (Song Kang-ho) looks straight into the lens; Bong Joon-ho has said he wanted that gaze to reach the real killer if he were sitting in the theater.',
    },
    {
      id: 'frame-within-frame',
      note: "The large picture window in the Park family's living room in Parasite was conceived as a widescreen frame, while the street-level window of the semi-basement apartment lets the Kim family see the world from below.",
    },
    { id: 'zoom', note: 'From the mid-2000s, Hong Sang-soo uses a zoom in the middle of a long take instead of cutting to a close-up, deliberately awkward and often funny.' },
    {
      id: 'reverse-motion',
      note: 'Peppermint Candy tells its story backward through seven chapters from 1999 to 1979; between chapters, footage of a moving train is run in reverse, the scenery receding on either side.',
    },
  ],
  keyFilms: [
    {
      film: 'The Day a Pig Fell into the Well',
      year: 1996,
      director: 'Hong Sang-soo',
      note: "Hong Sang-soo's debut interweaves the stories of four interconnected characters in Seoul, with a cool observational eye and a fragmented structure that foreshadow his style.",
    },
    {
      film: 'Shiri',
      year: 1999,
      director: 'Kang Je-gyu',
      note: "A spy action film about a North Korean assassin in Seoul, made to Hollywood technical standards; it broke Titanic's box office record in Korea and proved that domestic films could beat American blockbusters.",
    },
    {
      film: 'Peppermint Candy',
      year: 1999,
      director: 'Lee Chang-dong',
      note: "Opens with a man standing on the tracks screaming at an oncoming train in 1999, then moves back step by step to 1979 through milestones such as Gwangju 1980, telling twenty years of Korean history through one man's corruption.",
    },
    {
      film: 'Joint Security Area',
      year: 2000,
      director: 'Park Chan-wook',
      note: 'A secret friendship between soldiers from the two Koreas at Panmunjom is gradually revealed through an investigation; the highest-grossing Korean film of 2000, it brought Park Chan-wook into the mainstream.',
    },
    {
      film: 'Memories of Murder',
      year: 2003,
      director: 'Bong Joon-ho',
      note: 'Based on the Hwaseong serial murders of 1986–1991. The tonal shifts from comedy to despair mirror the helplessness of the police apparatus under military rule; the real killer was identified only in 2019 through DNA.',
    },
    {
      film: 'Oldboy',
      year: 2003,
      director: 'Park Chan-wook',
      note: 'A man imprisoned for 15 years for no apparent reason is released to find his captor. Cinematography by Chung Chung-hoon; the single-shot corridor fight became a classic. Grand Prix at Cannes 2004.',
    },
    {
      film: 'The Host',
      year: 2006,
      director: 'Bong Joon-ho',
      note: "A monster film inspired by the US military's dumping of formaldehyde into the Han River in 2000; the creature appears in broad daylight right at the start, breaking the convention of hiding the monster. It set the Korean box office record on release.",
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      note: "A poor family living in a semi-basement apartment infiltrates a rich family's house one member at a time. Cinematographer Hong Kyung-pyo and production designer Lee Ha-jun built the house as a stage for the vertical axis of class. Palme d'Or 2019 and the first non-English-language film to win the Oscar for Best Picture.",
    },
  ],
  people: ['bong-joon-ho'],
  otherFigures: [
    'Park Chan-wook — director of Joint Security Area, Oldboy, Decision to Leave',
    'Lee Chang-dong — director of Peppermint Candy, Oasis, Poetry, Burning',
    'Hong Sang-soo — director of The Day a Pig Fell into the Well, Virgin Stripped Bare by Her Bachelors',
    'Kim Ki-duk — director of The Isle, Spring, Summer, Fall, Winter... and Spring, 3-Iron',
    'Kim Jee-woon — director of A Tale of Two Sisters, A Bittersweet Life',
    'Na Hong-jin — director of The Chaser, The Wailing',
    'Kang Je-gyu — director of Shiri, Taegukgi',
    'Chung Chung-hoon — cinematographer on Oldboy, Lady Vengeance',
    'Hong Kyung-pyo — cinematographer on Mother, Snowpiercer, Burning, Parasite',
    'Song Kang-ho — lead actor in Memories of Murder, The Host, Parasite',
  ],
  legacy:
    'The New Wave made Korean cinema a pillar of Hallyu (the Korean cultural wave). The domestic market share rose from around 20% in the mid-1990s to roughly half the market in the 2000s, a rare feat for a country competing head-on with Hollywood. Hollywood bought remake rights in bulk: Il Mare became The Lake House (2006), A Tale of Two Sisters became The Uninvited (2009), and Oldboy was remade by [[spike-lee|Spike Lee]] in 2013. Directors moved into English-language filmmaking: Park Chan-wook with Stoker (2013), Bong Joon-ho with Snowpiercer (2013) and Okja (2017).\n\nThe symbolic peak was Parasite in 2019, and then the series Squid Game (2021) carried that blend of genre language and class commentary to a global audience. The visual lessons spread widely: architectural space used to tell stories of class, the [[long-take|long take]] in action scenes in place of choppy editing, and the confidence to switch tone between comedy and tragedy within the same scene.',
  references: [
    { title: 'New Korean Cinema: Breaking the Waves', author: 'Darcy Paquet', year: 2009, kind: 'book' },
    { title: 'New Korean Cinema', author: 'Chi-Yun Shin & Julian Stringer (eds.)', year: 2005, kind: 'book' },
    { title: 'The Remasculinization of Korean Cinema', author: 'Kyung Hyun Kim', year: 2004, kind: 'book' },
    { title: 'Cinema of South Korea', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cinema_of_South_Korea' },
  ],
} satisfies School;
