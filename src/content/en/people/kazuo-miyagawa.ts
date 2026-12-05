import type { Person } from '../../types';

export default {
  id: 'kazuo-miyagawa',
  name: 'Kazuo Miyagawa',
  roles: ['cinematographer'],
  born: 1908,
  died: 1999,
  country: 'Japan',
  tagline: "Pointing the camera straight at the sun through the leaves, gliding the crane slowly through mist: the light and movement of Japanese cinema's golden age.",
  summary:
    'Kazuo Miyagawa (1908–1999) was born in Kyoto, started out at Nikkatsu\'s Kyoto studio and became a cinematographer in the late 1930s. Most of his career was tied to Daiei, where he shot for the greatest directors of the [[japanese-golden-age|golden age of Japanese cinema]]: Rashomon (1950) for [[akira-kurosawa|Akira Kurosawa]], Ugetsu (1953) and Sansho the Bailiff (1954) for Kenji Mizoguchi, Floating Weeds (1959) for Yasujirō Ozu, and many films by Kon Ichikawa.\n\nOn Rashomon, Miyagawa did what cinematographers of the time usually avoided: he pointed the camera straight at the sun through the canopy, turning the dappled sunlight of the forest into the stuff of desire and blurred truth. The crew used mirrors to bounce sunlight onto the actors in the forest, and dyed the rainwater with black ink so the raindrops at the Rashomon gate would read clearly on camera. The continuous moving shots following the woodcutter into the forest are cited as some of the most beautiful camera movement in Japanese film.\n\nFor Mizoguchi, he was the one who realized the "one scene, one shot" approach: [[long-take|long takes]] on a [[crane-shot|crane]] slowly rising and descending, holding the characters at a restrained distance like figures in a scroll painting. The boat drifting through mist on the lake in Ugetsu and the closing crane shot rising from a grave to the fields are classic images. In 1960, shooting Her Brother for Kon Ichikawa, he developed a process that retained silver during color processing to mute the colors and deepen the shadows, often credited as the direct forerunner of [[bleach-bypass]].',
  signature: [
    "Pointing the camera at the sun: in Rashomon, the camera looks up at the sun through the trees, sunlight flickering across the characters' faces in place of words about desire and blurred truth.",
    'Movement through the forest: the woodcutter walking into the forest in Rashomon is followed by continuous moving shots, sunlight and leaf shadows sliding across his body.',
    'Scroll-painting crane work: in Ugetsu and Sansho the Bailiff, the camera rises, glides sideways and descends unhurriedly, ending the films with shots that leave the characters to open onto the landscape.',
    'Mist and smoke as material: the boat drifting on a mist-covered lake in Ugetsu, the diffused light blurring the boundary between the living and the ghostly.',
    "Silver retention in processing: Kon Ichikawa's Her Brother (1960) is often credited as the first film to use the skip-bleach process Miyagawa proposed, giving pale colors like old film and dense shadows.",
  ],
  techniques: [
    {
      id: 'crane-shot',
      note: 'Slow, gentle crane moves are the main tool in his Mizoguchi films, especially the closing shots that drift away from the characters.',
    },
    {
      id: 'long-take',
      note: "Realized Mizoguchi's one-scene, one-shot approach with complex camera movement that never shows off.",
    },
    {
      id: 'tracking-shot',
      note: 'The shots following the woodcutter through the forest in Rashomon turn movement into the rhythm of the whole sequence.',
    },
    {
      id: 'natural-light',
      note: 'Used real sunlight through the leaves, bounced with mirrors, and dared to let the sun into the frame in Rashomon.',
    },
    {
      id: 'bleach-bypass',
      note: 'Developed a silver-retention process for Her Brother (1960), producing muted color and high contrast, later widely used in Hollywood.',
    },
  ],
  keyFilms: [
    {
      film: 'Rashomon',
      year: 1950,
      director: 'Akira Kurosawa',
      note: 'Sunlight through the canopy, the camera staring at the sun, ink-dyed rain; the Golden Lion at Venice in 1951 opened the West to Japanese film.',
    },
    {
      film: 'Ugetsu',
      year: 1953,
      director: 'Kenji Mizoguchi',
      note: 'Long crane shots and the boat in the mist; Silver Lion at Venice.',
    },
    {
      film: 'Sansho the Bailiff',
      year: 1954,
      director: 'Kenji Mizoguchi',
      note: 'Long takes, crane movement and the ending on the seashore mark the peak of restrained mise-en-scène.',
    },
    {
      film: 'Floating Weeds',
      year: 1959,
      director: 'Yasujirō Ozu',
      note: "Ozu's only film for Daiei; vivid reds, and the quarrel in the rain across the two sides of a street.",
    },
    {
      film: 'Her Brother',
      year: 1960,
      director: 'Kon Ichikawa',
      note: 'The first film to use the silver-retention process Miyagawa developed, with colors pale and subdued like a memory.',
    },
    {
      film: 'Yojimbo',
      year: 1961,
      director: 'Akira Kurosawa',
      note: 'Telephoto lenses compress the windswept, dusty street in black-and-white widescreen frames.',
    },
  ],
  schools: ['japanese-golden-age'],
  references: [
    {
      title: 'Something Like an Autobiography',
      author: 'Akira Kurosawa',
      year: 1982,
      kind: 'book',
      note: 'Kurosawa recounts shooting Rashomon with Miyagawa.',
    },
    { title: 'Kazuo Miyagawa', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Kazuo_Miyagawa' },
    { title: 'Rashomon', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Rashomon' },
  ],
} satisfies Person;
