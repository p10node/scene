import type { Technique } from '../../../types';

export default {
  id: 'leitmotif',
  category: 'sound',
  name: 'Leitmotif',
  nameVi: 'Chủ đề âm nhạc',
  aliases: ['Leitmotiv', 'Musical theme', 'Character theme'],
  tagline: 'Two low notes repeating to announce the shark: a fragment of music tied to a character, place or idea that returns whenever it appears.',
  definition:
    'A leitmotif (German for “leading motif”) is a short, recognizable musical theme attached to a character, a place, an object or an idea, which returns whenever that subject appears or is referred to. The theme can be just a few notes, like the two notes of Jaws, or a complete melody, like the Shire theme in The Lord of the Rings. Over the course of the film it is varied, changing instrumentation, mode or tempo, to reflect the state of its subject.\n\nUnlike a theme song heard only at the start and end of a film, a leitmotif is a system of signs running throughout the story. It usually belongs to the [[non-diegetic-sound|non-diegetic score]], but it can also exist within the story, like the killer’s whistling in M or the harmonica in Once Upon a Time in the West. Its power comes from memory: after a few repetitions, just a few notes tell the audience who is about to appear, even before the image shows them.',
  purpose: [
    'Instant identification: the audience recognizes a character or a threat by ear before seeing it, even while it is still outside the frame.',
    'Creating long-range connections: a returning theme links scenes hours apart, turning a film, or even an entire franchise, into a unified architecture.',
    'Telling transformation: a heroic theme played slowly, in a minor key, on a solitary instrument shows that a character has suffered loss, fallen or matured.',
    'Planting anticipation: a theme sounding while its subject is absent signals that it is approaching; withholding the theme makes surprise possible.',
    'Attaching emotional memory: when a theme returns at the climax, it carries all the emotion accumulated from earlier appearances and multiplies the impact.',
  ],
  whenToUse: [
    'Epic, adventure and fantasy films with many characters, factions and long journeys that need a musical thread for the audience to follow.',
    'Films with an ever-present threat that is rarely seen: the theme stands in for its presence.',
    'Series and franchises that need a musical identity across multiple installments.',
    'Stories built around a memory or a secret, so the theme can return just as the secret is revealed.',
    'Do not give every character a theme in a small, fast-paced film: too many motifs turn the music into a hard-to-read map or a mechanical signpost.',
  ],
  howTo: [
    'From the spotting session, the director and composer list the subjects that need themes: protagonist, antagonist, places, central ideas. Few and clear is better than many and muddled.',
    'Write short themes with a recognizable melodic or rhythmic contour (from a few notes to a few bars), identifiable even when only the first half is heard or when played on a single instrument.',
    'Introduce the theme clearly the first time its subject appears, in a stretch with little dialogue, so the audience can remember it; later appearances can quote just a fragment.',
    'Map the variations to the dramatic arc: change instrumentation (heroic brass to a lonely flute), shift from major to minor, change tempo, reharmonize, or combine two themes when two characters meet.',
    'The music editor marks on the cue sheet where the theme returns, by timecode, to control frequency and avoid repeating it too densely.',
    'In the mix, balance levels so the theme is clear at its introduction and at the climax, and sits lower when it is a reminder under dialogue; a few notes of the theme can even hide in the sound bed.',
    'On a budget: a simple theme played on piano, guitar or a distinctive instrument, repeated with care, is enough to create an identity without an orchestra.',
  ],
  pitfalls: [
    'Themes that are too complex or too similar between characters, so the audience cannot tell them apart. Keep contours distinct in rhythm and interval.',
    'Repeating a theme verbatim too often makes it tiresome and mechanical. Vary it or quote only a fragment.',
    'Using a theme like a name tag, playing every time a character appears even when the scene does not need it: the music becomes a label instead of emotion.',
    'Introducing a theme in a scene that is too noisy or under dense dialogue so the audience cannot remember it, which robs its returns of their effect.',
  ],
  specs: [
    { label: 'Theme length', value: 'From 2 notes to a few bars' },
    { label: 'Common variations', value: 'Instrumentation, mode, tempo, harmony' },
    { label: 'Number of themes', value: 'Usually 2–6 per film; multi-part epics can have dozens' },
    { label: 'Tracking document', value: 'Cue sheet logging theme positions by timecode' },
  ],
  variants: [
    {
      name: 'Character theme',
      text: 'Attached to a person, like Darth Vader’s Imperial March or the harmonica of the character Harmonica in Once Upon a Time in the West.',
    },
    {
      name: 'Place theme',
      text: "Attached to a space, like the Shire theme in The Lord of the Rings or Tara's Theme in Gone with the Wind.",
    },
    {
      name: 'Idea theme',
      text: 'Attached to an abstract concept, like the Force in Star Wars or the power of the Ring in The Lord of the Rings.',
    },
    {
      name: 'Diegetic theme',
      text: 'A leitmotif with a source in the film’s world: a character whistles, sings or plays an instrument. Other characters can also hear and recognize it.',
    },
    {
      name: 'Ostinato',
      text: 'A repeating rhythmic motif rather than a melody, like the two notes of Jaws; it builds mounting pressure rather than lyrical emotion.',
    },
  ],
  examples: [
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      scene:
        'The child murderer Hans Beckert whistles Edvard Grieg’s “In the Hall of the Mountain King” whenever his compulsion rises. A blind balloon seller recognizes the whistling and helps track him down.',
      why: 'The tune is a diegetic leitmotif: the audience hears it as a sign of danger, while the characters in the film use it to identify the killer. The music becomes a clue in the investigation.',
    },
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Music: Bernard Herrmann',
      scene: 'Judy steps out of the bathroom in green neon light, now remade by Scottie into the image of Madeleine. The love theme tied to Madeleine swells to its full, deeply Wagnerian form.',
      why: 'The theme was planted during Scottie’s earlier pursuit of Madeleine, so when it returns here the audience feels his obsession reach its peak. Herrmann borrows the spirit of Wagner’s Tristan und Isolde, the model leitmotif of love and death.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      director: 'Sergio Leone',
      craft: 'Music: Ennio Morricone',
      scene: 'The mysterious man called Harmonica always appears with the shrill wail of a harmonica. Only in the final gunfight with Frank does a flashback reveal the origin of that sound.',
      why: 'Each main character has a Morricone theme of their own, and Harmonica’s theme is a secret decoded gradually. When the flashback reveals it, the harmonica turns from a haunting into an accusation, making the music the key to the entire story.',
    },
    {
      film: 'Jaws',
      year: 1975,
      director: 'Steven Spielberg',
      craft: 'Music: John Williams',
      scene: 'Two low string notes repeat, faster and faster, over underwater shots from the point of view of the shark closing in on its victim.',
      why: 'The mechanical shark kept breaking down, so the animal rarely appears; the music takes its place. The theme is so tightly bound to the threat that just two notes are enough to frighten, and the accelerating rhythm tells the audience the creature is getting closer.',
    },
    {
      film: 'The Lord of the Rings: The Fellowship of the Ring',
      year: 2001,
      director: 'Peter Jackson',
      craft: 'Music: Howard Shore',
      scene:
        'The Shire theme, with its rustic flute and strings, is tied to the Hobbits’ homeland. Across all three films, it returns in moments when Frodo and Sam long for home, sometimes reduced to a few fragile notes amid a ravaged land.',
      why: 'Shore built a dense system of themes for peoples, places and the Ring, varied as the story develops. The Shire theme carries the idea of what the characters are fighting to protect, so each return weighs more heavily.',
    },
  ],
  history:
    'The idea of tying a piece of music to a character already existed in early 19th-century opera, but Richard Wagner turned it into a structural principle, especially in his four-opera cycle Der Ring des Nibelungen, first performed complete at Bayreuth in 1876. Wagner himself rarely used the word “Leitmotiv”; the term was popularized by commentators on his music, such as Hans von Wolzogen.\n\nSilent film accompaniment borrowed the technique: cue sheets and compiled orchestral scores attached melodies to characters to help audiences follow along. With the arrival of sound, composers trained in the European post-Romantic tradition, such as Max Steiner and Erich Wolfgang Korngold, made the leitmotif the backbone of [[classical-hollywood|Classical Hollywood]] scoring: Steiner in King Kong (1933) and Gone with the Wind (1939), Korngold in The Adventures of Robin Hood (1938).\n\nIn the 1950s and 1960s, jazz and pop songs made leitmotif writing less common, although Bernard Herrmann and Ennio Morricone still exploited it in their own ways, Morricone in the westerns of [[sergio-leone|Sergio Leone]]. John Williams revived the Wagnerian leitmotif with Jaws (1975) and especially the Star Wars series from 1977. In the early 21st century, Howard Shore built for The Lord of the Rings trilogy one of the most extensive thematic systems in film music.',
  milestones: [
    { year: '1876', text: 'Wagner’s Der Ring des Nibelungen is performed complete at Bayreuth, the model of the leitmotif technique.' },
    { year: '1931', text: 'Fritz Lang’s M uses the killer’s whistling as a diegetic leitmotif.' },
    { year: '1939', text: "Gone with the Wind and Max Steiner’s Tara's Theme, the most famous place theme of Classical Hollywood." },
    { year: '1968', text: 'Once Upon a Time in the West gives each main character a theme of their own written by Ennio Morricone.' },
    { year: '1977', text: 'Star Wars launches John Williams’s leitmotif system; the Imperial March arrives three years later in The Empire Strikes Back.' },
    { year: '2001–2003', text: 'Howard Shore writes a dense thematic system for The Lord of the Rings trilogy.' },
  ],
  artistry:
    'The leitmotif is a bridge between film music and the operatic tradition, a tool that lets a score tell the story rather than merely decorate it. The best themes, like the two notes of Jaws, Morricone’s harmonica or the Imperial March, outlive their films and become cultural signs recognized even by people who have never seen them.\n\nAs early as 1947, Theodor Adorno and Hanns Eisler criticized Hollywood’s use of the leitmotif in Composing for the Films: music reduced to a name tag stuck on a character, repeated over and over without developing as it does in opera. The criticism still applies to many commercial films today, where a theme plays mechanically every time a character walks in. The leitmotif only reaches the level of art when it transforms along with the story, when its final return carries a meaning entirely different from the first.',
  ratings: { difficulty: 4, impact: 5, ubiquity: 4, cost: 4 },
  moods: ['tension', 'awe', 'romance', 'nostalgia', 'dread'],
  related: [
    { id: 'non-diegetic-sound', note: 'The leitmotif is usually non-diegetic, the principal compositional technique of the score.' },
    { id: 'diegetic-sound', note: 'When a character whistles, sings or plays the theme, it becomes a diegetic leitmotif.' },
    { id: 'offscreen-sound', note: 'A theme sounding before its subject enters the frame works like a sound announcing its presence.' },
    { id: 'contrapuntal-sound', note: 'A familiar theme placed in a contrasting situation can create an ironic effect.' },
    { id: 'sound-bridge', note: 'A theme carried across a cut is often used as a bridge between scenes.' },
  ],
  references: [
    { title: 'Composing for the Films', author: 'Theodor W. Adorno, Hanns Eisler', year: 1947, kind: 'book', note: 'Criticizes the use of the leitmotif in Hollywood film music.' },
    { title: 'Unheard Melodies: Narrative Film Music', author: 'Claudia Gorbman', year: 1987, kind: 'book' },
    { title: 'The Music of The Lord of the Rings Films', author: 'Doug Adams', year: 2010, kind: 'book', note: 'Analyzes Howard Shore’s thematic system.' },
    { title: 'Leitmotif', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Leitmotif' },
  ],
} satisfies Technique;
