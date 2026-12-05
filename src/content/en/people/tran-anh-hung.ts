import type { Person } from '../../types';

export default {
  id: 'tran-anh-hung',
  name: 'Trần Anh Hùng',
  roles: ['director'],
  born: 1962,
  country: 'Vietnam / France',
  tagline: 'The camera glides slowly through a wooden house, settling on a drop of papaya sap, ants, raindrops: a cinema of the senses and of repeated gestures.',
  summary:
    "Trần Anh Hùng was born in 1962 in Vietnam, moved to France in 1975 and studied film at the Louis-Lumière school. His first feature, The Scent of Green Papaya (Mùi đu đủ xanh, 1993), won the Caméra d'Or for best first feature at Cannes and was nominated for the Oscar for Best Foreign Language Film. The film's entire 1950s Saigon was built on a soundstage in France: the house, the garden, the insect sounds are all constructed, which let him control every streak of light and every camera move.\n\nHis style rests on slow, smooth [[tracking-shot|tracking shots]] that pass through rooms as if crossing a stage, and on [[extreme-close-up|extreme close-ups]] of sensory details: white sap oozing from a papaya, ivory papaya seeds, ants carrying food, water splashing on leaves. Time in his films is the time of housework and ritual, cooking, washing vegetables, washing hair, observed with an attention close to meditation. Color revolves around a dominant hue, like the green that saturates The Scent of Green Papaya, and [[diegetic-sound|ambient sound]] (insects, rain, creaking wood) is pushed nearly level with the music.\n\nCyclo (Xích lô, 1995) is its opposite: contemporary Saigon shot on location, violent and chaotic, with Tony Leung Chiu-wai and Lê Văn Lộc, and winner of the Golden Lion at Venice. He then worked extensively with Taiwanese cinematographer Mark Lee Ping-bing on At the Height of Summer (2000), shot in Hanoi, Norwegian Wood (2010) and Éternité (2016). The Taste of Things (2023), which won Best Director at Cannes, returns to cooking with [[long-take|long takes]] weaving through the kitchen, a summation of his sense-centered cinema.",
  signature: [
    'The camera gliding through the house: in The Scent of Green Papaya, the camera moves slowly sideways through the rooms of a wooden house built on a soundstage, watching the girl Mùi do housework through doorways and wooden lattices like someone quietly looking on.',
    'Sensory extreme close-ups: white sap running from a halved papaya, ivory papaya seeds, ants, a drop of water on a leaf are filmed close up as events in their own right.',
    "One dominant hue: green permeates The Scent of Green Papaya, creating the damp, cool, enclosed feel of a world seen through a child's eyes.",
    'Everyday ritual as the main action: cooking, washing vegetables, washing hair and preparing a meal are filmed slowly and in full; The Taste of Things opens with a long cooking sequence that needs almost no dialogue.',
    "Contrast between dream and violence: Cyclo inserts slow, dreamlike scenes into the chaotic reality of Saigon, with Radiohead's Creep playing over a pivotal scene.",
  ],
  techniques: [
    {
      id: 'tracking-shot',
      note: 'The slow lateral glide through the rooms of a house is his basic unit of movement, placing the viewer in the position of a discreet observer.',
    },
    {
      id: 'long-take',
      note: 'Holds shots long so gestures of work and ritual play out in full, especially clear in the cooking scenes of The Taste of Things.',
    },
    {
      id: 'extreme-close-up',
      note: "Extreme close-ups of insects, papaya seeds and drops of water let the audience feel the world through the characters' touch and sight.",
    },
    {
      id: 'analogous-color',
      note: 'The palette is built from neighboring hues on the color wheel, mainly greens in The Scent of Green Papaya, for a harmonious, still feeling.',
    },
    {
      id: 'diegetic-sound',
      note: "Insects, rain and the sound of knife on cutting board are recorded and mixed clearly, carrying most of a scene's atmosphere without music.",
    },
  ],
  keyFilms: [
    {
      film: 'The Scent of Green Papaya',
      year: 1993,
      note: "Cinematography: Benoît Delhomme. 1950s Saigon built entirely on a soundstage in France; Caméra d'Or at Cannes 1993, Oscar nomination.",
    },
    {
      film: 'Cyclo',
      year: 1995,
      note: 'Cinematography: Benoît Delhomme. Contemporary Saigon shot on location with Tony Leung Chiu-wai and Lê Văn Lộc; Golden Lion at Venice 1995.',
    },
    {
      film: 'At the Height of Summer',
      year: 2000,
      note: 'Cinematography: Mark Lee Ping-bing. Three sisters in Hanoi and the secrets between them; soft light, slow rhythm and family ritual.',
    },
    {
      film: 'Norwegian Wood',
      year: 2010,
      note: "Cinematography: Mark Lee Ping-bing. An adaptation of Haruki Murakami's novel with long takes across grassy fields; music by Jonny Greenwood.",
    },
    {
      film: 'The Taste of Things',
      year: 2023,
      note: 'Cinematography: Jonathan Ricquebourg. Juliette Binoche and Benoît Magimel in a late nineteenth-century French kitchen; Best Director at Cannes 2023.',
    },
  ],
  schools: [],
  references: [
    { title: 'Trần Anh Hùng', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Tran_Anh_Hung' },
    { title: 'The Scent of Green Papaya', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/The_Scent_of_Green_Papaya' },
  ],
} satisfies Person;
