import type { School } from '../../types';

export default {
  id: 'german-expressionism',
  name: 'German Expressionism',
  nameVi: 'Chủ nghĩa Biểu hiện Đức',
  period: '1919–1933',
  region: 'Germany (Weimar Republic)',
  tagline: "Distorted painted sets, razor-edged shadows and a reeling camera turn the fear inside a character's head into architecture.",
  summary:
    "German Expressionism is the cinema of the Weimar Republic, beginning with The Cabinet of Dr. Caligari (1920). Instead of recording the world as the eye sees it, filmmakers distorted it according to the characters' state of mind: leaning houses, diamond-shaped windows, streets as narrow as cracks, shadows larger than the people who cast them. The images do not describe reality; they lay bare fear, madness and desire.\n\nThe aesthetic core is total control in the studio. Sets, costumes, performance and lighting were designed as a single unified picture; the Germans called it Stimmung, the mood of the frame. Hard, high-contrast [[chiaroscuro]] lighting became the main storytelling tool, and shadows played characters.\n\nIn the mid-1920s the emphasis shifted from painted sets to camera movement. In The Last Laugh (1924), [[fw-murnau|F. W. Murnau]] and cinematographer Karl Freund took the camera off the tripod, strapped it to a chest, mounted it on a bicycle, and let the lens get drunk, fall and dream with the character. The “unchained camera” (entfesselte Kamera) is the movement's most lasting contribution to the language of film.",
  context:
    "Defeated in 1918, Germany was isolated. A ban on foreign film imports issued in 1916 lasted until the end of 1920, creating a closed domestic market just as UFA (founded in 1917 with government backing) was consolidating the studios under one roof. Runaway inflation made German films cheap to export, and producers such as Erich Pommer realized that stylized films, utterly unlike Hollywood's, were a way to attract attention abroad. Tight budgets played a part too: in Caligari, shadows and streaks of light were painted directly onto the canvas flats, a choice usually explained as cheap, economical on electricity and consistent with the visual intent.\n\nThe aesthetic sources were Expressionist painting (the Die Brücke and Der Blaue Reiter groups) and the theater of Max Reinhardt, where many of the movement's actors and directors learned to use narrow beams of light against darkness. Weimar society was deeply unstable, from memories of the trenches to political crisis, which gave stories of tyrants, sleepwalkers and doubles a topical layer of meaning. The movement faded as Hollywood lured talent away from the mid-1920s (Murnau went to Fox in 1926), and ended when the Nazis took power in 1933, driving Fritz Lang, Billy Wilder, Robert Siodmak and many others into exile.",
  traits: [
    'Sets built entirely in the studio and deliberately distorted: leaning walls, false perspective, sharp and diagonal lines, not a single right angle at rest.',
    'Harsh contrast, with hard sources placed low or to the side, creating large dark areas and long shadows on the walls; some films painted the shadows straight onto the flats.',
    "Shadows standing in for characters: Nosferatu's shadow climbing the stairs, the shadow of a hand reaching for its victim, action happening in silhouette before it happens in the body.",
    "Stylized acting, jerky and angular gestures, heavy makeup, the actors' bodies merging with the lines of the set.",
    'A subjective, mobile camera: blurred, reeling and superimposed images to convey drunkenness, hallucination and dreams.',
    'Storytelling through frame narratives, unreliable narrators, doubles, hypnotizing tyrants and manipulated crowds.',
    'Effects created in camera and on set: superimposition, negative film, miniatures, the Schüfftan mirror process placing actors inside models.',
  ],
  techniques: [
    { id: 'chiaroscuro', note: 'The foundation of the style: narrow patches of light against black, sharp boundaries between light and dark, used to divide the frame and signal danger.' },
    { id: 'low-key-lighting', note: 'Almost no fill light; faces and sets sink halfway into shadow, with darkness occupying most of the frame.' },
    { id: 'silhouette', note: "Characters appear as black shapes on walls or in doorways, most famously the vampire's shadow in Nosferatu." },
    { id: 'dutch-angle', note: 'The original sense of imbalance lay in the tilted sets rather than a tilted camera; directors influenced by the movement later translated it into the canted angle.' },
    { id: 'point-of-view', note: 'The Last Laugh lets the camera see through the eyes of the drunken doorman: the image blurs, spins and warps through the lens.' },
    {
      id: 'tracking-shot',
      note: "Karl Freund's “unchained” camera follows the character through the hotel lobby on a trolley, a bicycle and suspended wires, paving the way for modern camera movement.",
    },
    { id: 'superimposition', note: "In-camera superimposition creates ghosts, dreams and delirium, as in the dream in The Last Laugh and Freder's hallucination in Metropolis." },
    { id: 'iris-shot', note: 'Caligari opens and closes most of its scenes with an iris, isolating a face in the middle of a black screen.' },
    { id: 'high-angle', note: 'Fritz Lang uses high angles looking down on tenement courtyards and streets in M, turning the city into a labyrinth that traps people.' },
  ],
  keyFilms: [
    {
      film: 'The Cabinet of Dr. Caligari',
      year: 1920,
      director: 'Robert Wiene',
      note: 'The film that launched the movement. Three painters, Hermann Warm, Walter Reimann and Walter Röhrig, painted the entire town onto canvas flats with distorted perspective and pre-painted shadows; the ending reveals that everything was the account of a psychiatric patient.',
    },
    {
      film: 'The Golem: How He Came into the World',
      year: 1920,
      director: 'Paul Wegener & Carl Boese',
      note: 'The Prague ghetto, designed by the architect Hans Poelzig as a twisted mass of clay; Karl Freund lit each narrow pocket within the darkness.',
    },
    {
      film: 'Nosferatu',
      year: 1922,
      director: 'F. W. Murnau',
      note: "Took Expressionism out onto real locations. Cinematographer Fritz Arno Wagner used negative film for the phantom forest and undercranking for the count's carriage; the shot of Orlok's shadow climbing the stairs became a template for the horror film.",
    },
    {
      film: 'The Last Laugh',
      year: 1924,
      director: 'F. W. Murnau',
      note: "Almost no intertitles. Karl Freund's camera moves freely and enters the point of view of the demoted doorman, proving that silent images could convey an entire psychology.",
    },
    {
      film: 'Metropolis',
      year: 1927,
      director: 'Fritz Lang',
      note: "UFA's peak of scale: a future city built with miniatures and Eugen Schüfftan's mirror technique, crowds arranged in geometric blocks. Its enormous cost helped push the studio into crisis.",
    },
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      note: "Lang's first sound film, bringing Expressionist lighting into the urban crime story. The killer is identified by his offscreen whistling, one of the earliest narrative sound motifs.",
    },
  ],
  people: ['fw-murnau'],
  otherFigures: [
    'Robert Wiene — director of The Cabinet of Dr. Caligari',
    'Fritz Lang — director of Metropolis, M, the Dr. Mabuse films',
    'Karl Freund — cinematographer on The Golem, The Last Laugh, Metropolis; later moved to Hollywood',
    'Fritz Arno Wagner — cinematographer on Nosferatu, M',
    'Carl Mayer — screenwriter of Caligari (with Hans Janowitz), The Last Laugh',
    'Hermann Warm — set designer on Caligari',
    'Erich Pommer — producer at Decla and UFA',
    'Eugen Schüfftan — cinematographer, inventor of the Schüfftan mirror process',
    'Lotte Eisner — critic, author of The Haunted Screen',
  ],
  legacy:
    "The wave of emigration to Hollywood carried a whole way of lighting with it. Karl Freund shot Dracula (1931) and then directed The Mummy (1932), laying the foundation for Universal's horror films. In the 1940s, Lang, Siodmak, Wilder and European-born cinematographers brought darkness, venetian blind shadows and unsettling angles into American crime stories, creating what would later be called [[film-noir|film noir]]. [[alfred-hitchcock|Alfred Hitchcock]] worked at the UFA studios in the mid-1920s, watched Murnau shoot The Last Laugh, and later cited German cinema of this period as a decisive influence. [[orson-welles|Orson Welles]] extended that legacy in Citizen Kane (1941).\n\nToday the traces of Expressionism are present in every film that uses setting to express psychology: from Tim Burton's Gotham, to Blade Runner (1982) with its city descended directly from Metropolis, to horror films that use shadows in place of monsters. The core lesson still holds: light and space are not only there to make things visible, but to let the audience feel what the characters leave unsaid.",
  references: [
    { title: 'The Haunted Screen: Expressionism in the German Cinema and the Influence of Max Reinhardt', author: 'Lotte H. Eisner', year: 1952, kind: 'book' },
    { title: 'From Caligari to Hitler: A Psychological History of the German Film', author: 'Siegfried Kracauer', year: 1947, kind: 'book' },
    { title: 'Film History: An Introduction', author: 'Kristin Thompson & David Bordwell', kind: 'book', note: "The chapter on 1920s German cinema clearly lays out the movement's economic context." },
    { title: 'German Expressionism', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/German_Expressionism' },
  ],
} satisfies School;
