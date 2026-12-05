import type { Person } from '../../types';

export default {
  id: 'hoyte-van-hoytema',
  name: 'Hoyte van Hoytema',
  roles: ['cinematographer'],
  born: 1971,
  country: 'Netherlands, Sweden',
  tagline: 'Large-format film taken into the hardest places: IMAX cameras on the shoulder and on aircraft, real light in front of the lens instead of greenscreen.',
  summary:
    "Hoyte van Hoytema (born 1971 in Switzerland to a Dutch family) studied at the Łódź Film School in Poland and then worked in Sweden, where Tomas Alfredson's Let the Right One In (2008) brought him international attention. After Tinker Tailor Soldier Spy (2011) and Spike Jonze's Her (2013), he became [[christopher-nolan|Christopher Nolan]]'s cinematographer from Interstellar (2014), through Dunkirk (2017) and Tenet (2020), to Oppenheimer (2023), which won him the Oscar.\n\nVan Hoytema is a champion of large-format film in the digital age. He took the IMAX 65mm camera, bulky and loud, out of its role as a camera for spectacle shots: onto the operator's shoulder, mounted on a Spitfire, inside cramped spacecraft cabins. His films switch [[aspect-ratio]] between the tall IMAX frame and a conventional widescreen frame in step with the story's rhythm.\n\nHe favors real light and effects in front of the lens: Interstellar projected space imagery onto large screens outside the spacecraft windows so the actors and the light could respond to it; Jordan Peele's Nope (2022) shot [[day-for-night|night scenes in daylight]] using an infrared camera paired with a 65mm film camera; Oppenheimer used [[black-and-white]] IMAX film stock manufactured for the first time.",
  signature: [
    "IMAX on the shoulder: Interstellar (2014) and Dunkirk (2017) put the IMAX 65mm camera on the operator's shoulder and into tight spaces such as cockpits and ship holds, turning a spectacle format into an intimate camera.",
    'Cameras mounted on aircraft: the dogfights in Dunkirk were shot with IMAX cameras mounted on real Spitfires, with the tilting horizon and the sea rushing past in place of visual effects.',
    "Projection instead of greenscreen: in Interstellar, space was projected onto large screens outside the spacecraft windows, so the light on the actors' faces and the reflections in the glass are all real.",
    'Night made from day: Nope (2022) paired an ALEXA 65 converted to infrared with a 65mm film camera through a beam splitter, shooting desert night scenes in sunlight and then processing them into nights with real depth.',
    "IMAX color and black and white: Oppenheimer (2023) uses color for Oppenheimer's subjective point of view and black and white for the more objective passages centered on Lewis Strauss, with black-and-white IMAX film made especially for it.",
    'Warm tones without blue: Her (2013) all but eliminates blue, building a future Los Angeles out of reds, oranges, pale pinks and soft light.',
  ],
  techniques: [
    {
      id: 'aspect-ratio',
      note: 'His films with Nolan switch between the tall IMAX frame and 2.20:1 or 2.39:1 widescreen within the film, saving the tall frame for passages meant to overwhelm.',
    },
    {
      id: 'handheld',
      note: 'Put the IMAX camera on the shoulder, something rarely seen before, to keep a sense of intimacy and instability even with the largest format.',
    },
    {
      id: 'aerial-shot',
      note: 'Cameras mounted directly on Spitfires in Dunkirk give a view of the dogfights from the cockpit and the wings.',
    },
    {
      id: 'day-for-night',
      note: 'Nope reinvents an old technique with an infrared camera paired with a film camera, producing a detailed desert night without fake artificial light.',
    },
    {
      id: 'black-and-white',
      note: 'Oppenheimer uses black-and-white IMAX to separate two lines of perspective, opening up a texture never before available in the format.',
    },
    {
      id: 'practical-lighting',
      note: "The projections outside the spacecraft windows in Interstellar are both background and a real light source in the frame, falling on the actors' faces.",
    },
    {
      id: 'telephoto-lens',
      note: 'Tinker Tailor Soldier Spy often watches characters through glass, doorways and long lenses, as if they are always under surveillance.',
    },
  ],
  keyFilms: [
    {
      film: 'Let the Right One In',
      year: 2008,
      director: 'Tomas Alfredson',
      note: 'A wintry Stockholm suburb, static and cold frames; the swimming pool scene at the end lets the violence play out mostly off-screen or in the background.',
    },
    {
      film: 'Tinker Tailor Soldier Spy',
      year: 2011,
      director: 'Tomas Alfredson',
      note: 'The 1970s world of espionage in browns, grays and faded greens, seen through glass and long lenses.',
    },
    {
      film: 'Her',
      year: 2013,
      director: 'Spike Jonze',
      note: 'A future Los Angeles, partly shot in Shanghai, with a warm palette almost free of blue.',
    },
    {
      film: 'Interstellar',
      year: 2014,
      director: 'Christopher Nolan',
      note: 'His first film with Nolan; 35mm anamorphic combined with IMAX 65mm, handheld IMAX and projection screens outside the spacecraft windows.',
    },
    {
      film: 'Dunkirk',
      year: 2017,
      director: 'Christopher Nolan',
      note: 'Oscar nomination. Shot mostly on IMAX 65mm and the rest on 65mm film, with cameras mounted on real aircraft and ships.',
    },
    {
      film: 'Nope',
      year: 2022,
      director: 'Jordan Peele',
      note: 'A horror film shot in IMAX and 65mm, with an infrared system for shooting night in daylight.',
    },
    {
      film: 'Oppenheimer',
      year: 2023,
      director: 'Christopher Nolan',
      note: 'Oscar for Best Cinematography. IMAX in color and black and white, facial close-ups treated as landscapes on the biggest screen there is.',
    },
  ],
  schools: [],
  references: [
    { title: 'Hoyte van Hoytema', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Hoyte_van_Hoytema' },
    { title: 'IMAX', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/IMAX' },
    {
      title: 'American Cinematographer',
      kind: 'article',
      note: 'The magazine of the American Society of Cinematographers (ASC), which has published many interviews with him about shooting his films with Nolan.',
    },
  ],
} satisfies Person;
