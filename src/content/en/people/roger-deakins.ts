import type { Person } from '../../types';

export default {
  id: 'roger-deakins',
  name: 'Roger Deakins',
  roles: ['cinematographer'],
  born: 1949,
  country: 'United Kingdom',
  tagline: 'One large, motivated source and the camera in exactly the right place: images so beautiful the viewer forgets they were constructed.',
  summary:
    "Roger Deakins (born 1949 in Torquay, England) studied photography, attended the National Film and Television School and made documentaries before moving into features in the early 1980s. He was the Coen brothers' longtime cinematographer from Barton Fink (1991) to Hail, Caesar! (2016), shot The Shawshank Redemption (1994), and went on to long collaborations with [[denis-villeneuve|Denis Villeneuve]] and Sam Mendes. After 13 nominations without a win, he received the Oscar for Blade Runner 2049 (2017), then a second for 1917 (2019).\n\nDeakins's style is restraint: few lamps, usually one large soft source placed high or outside a window, the light always [[motivated-lighting|motivated by the setting]]. He operated the camera himself for most of his career, favoring moderate focal lengths and clear compositions, letting light and camera placement tell the story instead of showy movement. Many of his most memorable images are [[silhouette|silhouettes]] against the sky or against colored light, from Skyfall (2012) to Sicario (2015).\n\nDeakins also led the way in technological transitions: O Brother, Where Art Thou? (2000) is often credited as the first live-action feature to be [[color-grading|color graded]] entirely through a digital intermediate, and from In Time (2011) he moved to the ARRI Alexa digital camera. He has served as a visual consultant on animated films such as WALL-E (2008) and How to Train Your Dragon (2010), and was knighted in 2021.",
  signature: [
    'A large soft source placed high: interiors are often lit by a broad source outside a window or overhead, faces soft and directional, high in contrast yet natural, as in the interiors of No Country for Old Men (2007) and Prisoners (2013).',
    'Silhouettes against the sky: in Sicario (2015), the tactical team descends into darkness against a twilight sky, reduced to outlines of bodies and rifles; in Skyfall (2012), the fight in a Shanghai tower plays out in silhouette against a color-shifting advertising screen.',
    "Practicals in frame as the key source: the night train robbery in The Assassination of Jesse James by the Coward Robert Ford (2007) is lit by the train's headlamp cutting through the trees and steam.",
    "Light as architecture: Wallace's headquarters in Blade Runner 2049 (2017) is covered in moving water reflections across the walls, while Las Vegas is drowned in an orange as thick as dust.",
    'The seamless take: 1917 (2019) was designed to look like two continuous shots, the camera handed off between Steadicam, crane, vehicles and operators on foot, with the crew waiting for overcast skies so the light would match between segments.',
    'Color made in post: in O Brother, Where Art Thou? (2000), the green summer fields of Mississippi were turned a faded yellow like old photographs through a digital intermediate.',
  ],
  techniques: [
    {
      id: 'motivated-lighting',
      note: 'Every light source has a reason in the setting, usually a window, ceiling fixture or desk lamp; his lamps amplify that source rather than adding new ones.',
    },
    {
      id: 'silhouette',
      note: 'Uses silhouettes against a twilight sky or a bright colored background to reduce characters to shapes, as in Sicario and Skyfall.',
    },
    {
      id: 'practical-lighting',
      note: 'A train headlamp, desk lamps or neon in the frame are often the main source of the scene, as in the train robbery in The Assassination of Jesse James.',
    },
    {
      id: 'hard-vs-soft-light',
      note: 'Favors large soft sources, often bounced or diffused through fabric, so faces look natural and actors can move freely without leaving the light.',
    },
    {
      id: 'magic-hour',
      note: 'The tunnel infiltration in Sicario begins at the tail end of twilight, using the last light in the sky to create silhouettes.',
    },
    {
      id: 'color-grading',
      note: 'O Brother, Where Art Thou? paved the way for the digital intermediate in feature films, turning color grading into a creative stage.',
    },
    {
      id: 'long-take',
      note: "1917 joins long sections into two continuous shots, requiring rehearsal and measurement of the camera's path down to the meter.",
    },
  ],
  keyFilms: [
    {
      film: 'The Shawshank Redemption',
      year: 1994,
      director: 'Frank Darabont',
      note: 'Oscar nomination. The prison was shot at the Ohio State Reformatory with restrained light; Andy in the rain after his escape became one of the most frequently recalled images.',
    },
    {
      film: 'Fargo',
      year: 1996,
      director: 'Joel Coen and Ethan Coen',
      note: 'Snow whiting out the horizon, characters lost as if on a blank sheet of paper.',
    },
    {
      film: 'O Brother, Where Art Thou?',
      year: 2000,
      director: 'Joel Coen and Ethan Coen',
      note: 'Color graded entirely through a digital intermediate, turning the lush green American South into the yellow-brown tones of old photographs.',
    },
    {
      film: 'The Assassination of Jesse James by the Coward Robert Ford',
      year: 2007,
      director: 'Andrew Dominik',
      note: "Prairies, afternoon sun and blurred frame edges like old photographs; the train robbery is lit only by the train's headlamp.",
    },
    {
      film: 'Skyfall',
      year: 2012,
      director: 'Sam Mendes',
      note: 'The fight in silhouette in Shanghai and the Skyfall house burning in the foggy Scottish night.',
    },
    {
      film: 'Blade Runner 2049',
      year: 2017,
      director: 'Denis Villeneuve',
      note: 'His first Oscar. Thick orange Las Vegas, rain-gray Los Angeles and reflected water light inside the Wallace headquarters.',
    },
    {
      film: '1917',
      year: 2019,
      director: 'Sam Mendes',
      note: 'His second Oscar. The whole film is designed as two continuous shots, the camera moving through trenches, meadows and a ruined town.',
    },
  ],
  schools: [],
  references: [
    { title: 'Roger Deakins', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Roger_Deakins' },
    {
      title: 'Byways',
      author: 'Roger Deakins',
      year: 2021,
      kind: 'book',
      note: 'A collection of black-and-white photographs he has taken over several decades, showing his eye for composition outside cinema.',
    },
  ],
} satisfies Person;
