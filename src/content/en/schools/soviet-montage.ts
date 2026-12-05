import type { School } from '../../types';

export default {
  id: 'soviet-montage',
  name: 'Soviet Montage',
  nameVi: 'Trường phái dựng phim Xô viết',
  period: '1924–1930',
  region: 'Soviet Union',
  tagline: 'Two shots collide and give birth to a third meaning: editing became the ideological weapon of revolutionary Russia.',
  summary:
    "Soviet montage was a group of directors and theorists working in the Soviet Union in the mid-1920s who regarded editing as the essence of cinema. For them, a single shot on its own was merely raw material; meaning emerged only when it was placed beside another shot. From Lev Kuleshov's experiments on the [[kuleshov-effect|Kuleshov effect]] to [[sergei-eisenstein|Sergei Eisenstein]]'s theory of collision, they turned the editing table into the place where the film was truly written.\n\nThe members did not share a single doctrine. Eisenstein saw [[montage]] as conflict: two opposing images collide to spark a concept in the viewer's mind, as when the massacre of workers is intercut with the slaughter of a bull in Strike (1925). Vsevolod Pudovkin compared shots to bricks, laid one after another to lead the viewer's emotions along a continuous line. Dziga Vertov rejected both script and actors, demanding a “Kino-Eye” (Kino-Glaz) that recorded life and then reorganized it at the editing table.\n\nWhat they had in common was fast cutting, short shots, rapid-fire close-ups, forceful diagonal compositions, and the masses rather than stars as protagonists. Eisenstein went further, classifying types of montage by shot length, the rhythm of movement within the frame, emotional tonality, the “overtones” of images, and finally intellectual montage, in which two concrete images evoke an abstract idea.",
  context:
    "After the October Revolution of 1917 and the civil war, the Russian film industry had nearly collapsed: many producers and stars emigrated, equipment was broken, and film stock had to be imported and was always scarce. In 1919 the Soviet government nationalized the film industry and founded the state film school in Moscow, the forerunner of VGIK. Short of film stock, Kuleshov's workshop studied existing films, most famously D. W. Griffith's Intolerance (1916): students watched it over and over until they knew the structure of every scene, then rearranged the sequences on paper in hundreds of ways to study how the cut creates meaning. The Bolshevik leadership regarded cinema as an effective propaganda tool for a largely illiterate, multilingual population, which gave silent films that told their stories purely in images an advantage.\n\nThe New Economic Policy period (NEP, 1921–1928) allowed a relatively open climate of experimentation, influenced by Constructivism, Futurism and the theater of Vsevolod Meyerhold, with whom Eisenstein had studied. State anniversaries commissioned major films: Battleship Potemkin for the 20th anniversary of the 1905 revolution, October for the 10th anniversary of the October Revolution. In the late 1920s, Stalin's Five-Year Plan tightened control over culture, sound film arrived, and in 1934 socialist realism became official doctrine. Experimental editing was condemned as “formalism”, bringing the movement to a close.",
  traits: [
    'Short shots and fast cutting: many passages run only a few frames per shot, cut in rhythmic bursts like music to create visual shock.',
    'Collision between shots: opposing directions of movement, shot sizes, masses of light and dark, and speeds generate impact instead of invisible continuity.',
    'Metaphor through editing: nondiegetic images are inserted as commentary, such as the mechanical peacock linked to Kerensky in October or the three stone lions that seem to rise in Battleship Potemkin.',
    'The masses as protagonist: crowds of workers, sailors and peasants replace stars, with many roles played by non-professionals cast for their appearance (typage).',
    'Forceful diagonal compositions and unusual angles, close to Constructivist photography and graphics: masts, gun barrels and stairs slice the frame into geometric blocks.',
    'Time stretched and compressed at the editing table: actions are repeated from several angles to extend them, so the Odessa Steps sequence runs much longer than real time.',
    'Vertov pushed documentary into pure visual experimentation: superimposition, split screen, freeze frames, slow motion, revealing the cameraman and the editor within the film itself.',
  ],
  techniques: [
    {
      id: 'montage',
      note: "The center of every theory: Eisenstein's montage of collision, Pudovkin's montage of linkage, Vertov's documentary montage. The Odessa Steps sequence is the classic lesson in rhythm and conflict.",
    },
    {
      id: 'kuleshov-effect',
      note: 'According to accounts by Kuleshov and Pudovkin, the same expressionless face of the actor Ivan Mozzhukhin was joined to different images, and audiences read different emotions into it.',
    },
    {
      id: 'cross-cutting',
      note: 'Strike intercuts soldiers crushing the workers with scenes in a slaughterhouse, turning parallel editing into an ideological comparison rather than merely a source of suspense as in Griffith.',
    },
    { id: 'close-up', note: "Faces, hands and a line of soldiers' boots marching down the steps are cut loose from space and used like “words” in an editing sentence." },
    {
      id: 'low-angle',
      note: 'Sailors, workers, masts and gun barrels are shot from below, looking up at them like monuments, close to the unusual-angle photography of Aleksandr Rodchenko at the time.',
    },
    { id: 'superimposition', note: 'Man with a Movie Camera superimposes a giant cameraman over the crowd and an eye over the lens, turning the camera into a character.' },
    { id: 'split-screen', note: 'Vertov splits the frame so the Bolshoi Theater seems to fold in on itself, one of the most famous visual experiments in Man with a Movie Camera.' },
    { id: 'freeze-frame', note: 'Movement suddenly freezes, then cuts to Elizaveta Svilova cutting those very frames at the editing table, exposing the filmmaking process.' },
    {
      id: 'contrapuntal-sound',
      note: 'The 1928 statement on sound by Eisenstein, Pudovkin and Grigori Alexandrov called for sound used in counterpoint to the image, against synchronized dialogue that merely illustrates.',
    },
  ],
  keyFilms: [
    {
      film: 'Strike',
      year: 1925,
      director: 'Sergei Eisenstein',
      note: "Eisenstein's first feature, shot by Eduard Tisse. The ending intercuts the massacre of the workers with the killing of a bull in a slaughterhouse, an early and blunt example of metaphorical montage.",
    },
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      note: 'The 1905 mutiny aboard the battleship. The Odessa Steps sequence, with a baby carriage rolling down amid the gunfire, stretches time through editing and is one of the most analyzed passages in film history.',
    },
    {
      film: 'Mother',
      year: 1926,
      director: 'Vsevolod Pudovkin',
      note: "An adaptation of Maxim Gorky's novel, shot by Anatoli Golovnya. Pudovkin builds emotion through linkage, as when the ice breaking up on the river is intercut with the marching demonstrators, an image of surging life.",
    },
    {
      film: 'October',
      year: 1928,
      director: 'Sergei Eisenstein & Grigori Alexandrov',
      note: 'A reconstruction of the October Revolution for its 10th anniversary. Eisenstein pushes intellectual montage to its limit: Kerensky intercut with a mechanical peacock, a series of religious idols from Christ to crude wooden figures to question the concept of “God”.',
    },
    {
      film: 'Man with a Movie Camera',
      year: 1929,
      director: 'Dziga Vertov',
      note: 'No script, no actors, no intertitles. Mikhail Kaufman filmed life in several Soviet cities, and Elizaveta Svilova edited it into a single urban day, a visual symphony that exposes how it was made.',
    },
    {
      film: 'Earth',
      year: 1930,
      director: 'Alexander Dovzhenko',
      note: "A film about the collectivization of agriculture in Ukraine, edited far more slowly and lyrically than Eisenstein's work: wheat fields, fruit in the rain, the still faces of peasants, showing that montage could also be poetry.",
    },
    {
      film: 'The Extraordinary Adventures of Mr. West in the Land of the Bolsheviks',
      year: 1924,
      director: 'Lev Kuleshov',
      note: 'A satirical comedy from the Kuleshov workshop, parodying American films through the Moscow trip of a prejudiced American; students such as Pudovkin, who played a role in it, put the theory of editing into practice in a fiction film.',
    },
  ],
  people: ['sergei-eisenstein'],
  otherFigures: [
    'Lev Kuleshov — director, theorist, founder of the experimental editing workshop',
    'Vsevolod Pudovkin — director of Mother, The End of St. Petersburg, Storm Over Asia',
    'Dziga Vertov — director of the Kino-Pravda newsreels, Man with a Movie Camera',
    'Alexander Dovzhenko — director of Arsenal, Earth',
    "Eduard Tisse — Eisenstein's cinematographer from Strike to Alexander Nevsky",
    "Elizaveta Svilova — Vertov's editor",
    "Mikhail Kaufman — cinematographer on Man with a Movie Camera, Vertov's younger brother",
    'Esfir Shub — director of documentaries compiled from archival footage, The Fall of the Romanov Dynasty',
    'Grigori Alexandrov — co-director of October, co-author of the 1928 statement on sound',
    "Anatoli Golovnya — Pudovkin's cinematographer",
  ],
  legacy:
    'From the late 1920s, Battleship Potemkin was widely screened and discussed in Europe and America. Hollywood absorbed Soviet editing in the form of the “montage sequence”, a string of short shots summarizing the passage of time, whose most famous practitioner was Slavko Vorkapich. [[alfred-hitchcock|Alfred Hitchcock]] repeatedly explained the Kuleshov effect when describing how he cut point-of-view scenes, and the shower scene in Psycho (1960) is a lesson in collision editing built from dozens of short shots. [[brian-de-palma|Brian De Palma]] directly quoted the Odessa baby carriage in the train station scene of The Untouchables (1987).\n\nVertov left his own legacy to documentary: [[cinema-verite|cinéma vérité]] is the French translation of the name Kino-Pravda, and [[jean-luc-godard|Jean-Luc Godard]] formed the Dziga Vertov Group in the late 1960s. Today, from commercials and music videos to training montages in sports films, the idea that meaning lies in the join between two images remains the foundation of every editing room.',
  references: [
    {
      title: 'Film Form: Essays in Film Theory',
      author: 'Sergei Eisenstein',
      year: 1949,
      kind: 'book',
      note: 'A collection of essays translated and edited by Jay Leyda, including the pieces on collision montage and the methods of montage.',
    },
    { title: 'Film Technique and Film Acting', author: 'V. I. Pudovkin', kind: 'book' },
    { title: 'Kino: A History of the Russian and Soviet Film', author: 'Jay Leyda', year: 1960, kind: 'book' },
    { title: 'The Cinema of Eisenstein', author: 'David Bordwell', year: 1993, kind: 'book' },
    { title: 'Soviet montage theory', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Soviet_montage_theory' },
  ],
} satisfies School;
