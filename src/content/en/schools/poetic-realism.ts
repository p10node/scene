import type { School } from '../../types';

export default {
  id: 'poetic-realism',
  name: 'Poetic Realism',
  nameVi: 'Hiện thực thi ca Pháp',
  period: 'c. 1930–1940',
  region: 'France',
  tagline: 'Foggy harbors, rain-soaked streets at night and working people trapped by fate: social realism filmed like a dark poem.',
  summary:
    "Poetic realism (réalisme poétique) was the dominant tendency in French cinema of the 1930s. The films tell of workers, deserters and fugitives on the margins of society, in harbors, cheap hotels and canal-side bars. They glimpse a love or a way out, and then fate closes in. The stories cling to the life of the working class, but the images are not stark: fog, streetlights, wet cobblestones and polished dialogue turn poverty into a world rich in poetry.\n\nThis was realism built in the studio. Production designer Alexandre Trauner reconstructed the Canal Saint-Martin for Hôtel du Nord and an entire tall, isolated apartment building for Le Jour se lève, letting directors control every streak of light and every wisp of smoke. [[low-key-lighting|Low-key]] lighting and a thick atmosphere foreshadow the characters' fate before the plot has a chance to state it.\n\nThe most emblematic pairing was director Marcel Carné and the poet and screenwriter Jacques Prévert, together with star Jean Gabin as the hot-tempered, lonely working man who usually dies at the end. Jean Renoir, Julien Duvivier, Jacques Feyder and Jean Vigo also contributed key works, each with a different shade, from Renoir's humanism to Vigo's tender surrealism.",
  context:
    'French cinema in the early 1930s was converting to sound while absorbing the Great Depression, which reached France later but lasted longer. The two major companies, Gaumont and Pathé, fell into financial crisis in the middle of the decade, leaving a fragmented production sector of many small companies making one film at a time. That situation gave directors and writers more freedom than the American studio system, while the studios around Paris, such as Billancourt, Joinville and Épinay, remained available for hire. The wave of exiles leaving Germany after 1933, including cinematographers Eugen Schüfftan and Curt Courant, brought the lighting experience of [[german-expressionism|German Expressionism]].\n\nSocially, the 1930s in France were a time of unemployment, political conflict and the brief hope of the Popular Front (1936–1938). As that hope faded and war approached, the fatalism of the films took on a meaning specific to the era: characters crushed by forces larger than themselves. Literature played its part too, from Émile Zola to Pierre Mac Orlan and Eugène Dabit, writers of port towns and working-class districts. The Occupation of 1940 ended the period; Renoir, Duvivier and Gabin went to America during the war, while Carné and Prévert stayed.',
  traits: [
    'Working-class settings reconstructed in the studio: harbors, canal banks, cheap hotels, bars, train stations, stylized just enough to feel both real and dreamlike.',
    'A damp, hazy atmosphere: fog, smoke, rain, streets glistening under streetlights, low-key lighting isolating characters in the night.',
    'Protagonists who are workers or outsiders, often played by Jean Gabin: decent, hot-tempered, lonely, pursued by the past.',
    'A fatalistic structure: a fleeting love affair promises escape, then violence or death closes in; a tragic ending is practically a rule.',
    "Poetic dialogue full of memorable lines, especially in Jacques Prévert's scripts, along with vivid supporting roles such as the villain, the drunk and the prostitute.",
    "Restrained but haunting scores, such as those by Maurice Jaubert and Joseph Kosma, tied to the characters' sorrow rather than illustrating the action.",
  ],
  techniques: [
    { id: 'low-key-lighting', note: 'Most night scenes and interiors sink into darkness, with only a few areas of light on faces and pavement, suggesting characters hemmed in by fate.' },
    { id: 'practical-lighting', note: 'Streetlights, desk lamps and hotel signs within the set serve as plausible light sources, keeping a sense of real life in an entirely constructed space.' },
    { id: 'wide-shot', note: "Wide shots display Alexandre Trauner's sets, such as the solitary building in Le Jour se lève, placing small characters within architecture that works like a trap." },
    { id: 'dissolve', note: 'Le Jour se lève links its flashbacks to the present with slow dissolves, moving from the room where the character is barricaded back into the past.' },
    {
      id: 'superimposition',
      note: "L'Atalante has the husband diving into the river and seeing the image of his wife in her wedding dress superimposed on the water, Vigo's most famous surreal moment.",
    },
    { id: 'pan', note: 'In Le Crime de Monsieur Lange (1936), written by Prévert, Renoir pans the camera around the courtyard as the character crosses it, a shot André Bazin analyzed in detail.' },
    { id: 'non-diegetic-sound', note: "Maurice Jaubert's scores for L'Atalante, Port of Shadows and Le Jour se lève use restrained melodies to prolong the sorrow after the action." },
  ],
  keyFilms: [
    {
      film: "L'Atalante",
      year: 1934,
      director: 'Jean Vigo',
      note: 'A young married couple aboard a barge traveling along the Seine. Cinematography by Boris Kaufman, music by Maurice Jaubert, Michel Simon as the old sailor. The distributor cut the film and retitled it Le Chaland qui passe; Vigo died the same year, aged just 29.',
    },
    {
      film: 'Pépé le Moko',
      year: 1937,
      director: 'Julien Duvivier',
      note: 'Jean Gabin plays a gangster hiding in the Casbah of Algiers, free within the labyrinth but imprisoned by his own refuge. Hollywood remade it as Algiers (1938).',
    },
    {
      film: 'Port of Shadows (Le Quai des brumes)',
      year: 1938,
      director: 'Marcel Carné',
      note: "A deserter (Gabin) meets a young woman (Michèle Morgan) in the fog-bound port city of Le Havre. Prévert's script from Pierre Mac Orlan's novel, cinematography by Eugen Schüfftan, sets by Alexandre Trauner, music by Maurice Jaubert: the collaborators who defined the style.",
    },
    {
      film: 'La Bête humaine',
      year: 1938,
      director: 'Jean Renoir',
      note: "A Zola adaptation, with Gabin as a train driver carrying a hereditary madness. Footage shot on real steam locomotives racing along the tracks brings an industrial atmosphere into the school's poetic world.",
    },
    {
      film: 'Hôtel du Nord',
      year: 1938,
      director: 'Marcel Carné',
      note: 'A story set around a hotel on the Canal Saint-Martin, with the entire canal bank and footbridge rebuilt by Trauner in the studio. Arletty and Louis Jouvet have exchanges that became classics of French cinema.',
    },
    {
      film: 'Le Jour se lève',
      year: 1939,
      director: 'Marcel Carné',
      note: "A worker (Gabin) kills a man and barricades himself in his attic room, remembering through the night until dawn. A bold flashback structure and Trauner's solitary building; André Bazin wrote a famous analysis of the film.",
    },
    {
      film: 'Children of Paradise (Les Enfants du paradis)',
      year: 1945,
      director: 'Marcel Carné',
      note: "Made during the Occupation and released after the Liberation. This historical film about the theater world of 19th-century Paris was the last great achievement of the Carné and Prévert partnership, carrying the school's poetry to a larger scale.",
    },
  ],
  people: [],
  otherFigures: [
    'Marcel Carné — director of Port of Shadows, Hôtel du Nord, Le Jour se lève',
    "Jacques Prévert — poet, screenwriter of Carné's films",
    'Jean Renoir — director of La Bête humaine, Le Crime de Monsieur Lange',
    'Julien Duvivier — director of Pépé le Moko',
    "Jean Vigo — director of Zéro de conduite, L'Atalante",
    'Jacques Feyder — director of Le Grand Jeu',
    'Jean Gabin — actor, the emblematic face of the school',
    'Alexandre Trauner — production designer',
    'Eugen Schüfftan — cinematographer on Port of Shadows',
    'Curt Courant — cinematographer on La Bête humaine, Le Jour se lève',
    "Boris Kaufman — cinematographer on Jean Vigo's films",
    'Maurice Jaubert — composer',
  ],
  legacy:
    "When French critics coined the term “film noir” in 1946 for the dark American crime films, they recognized much that was familiar from poetic realism: fog, the city at night, a man hunted by fate. Hollywood directly remade several of the films: Pépé le Moko as Algiers (1938), Le Jour se lève as The Long Night (1947), La Bête humaine as Fritz Lang's Human Desire (1954). [[film-noir|Film noir]] is therefore often seen as the school's closest heir.\n\nIn Italy, Luchino Visconti worked as an assistant to Renoir before making Ossessione (1943), the film that paved the way for [[italian-neorealism|Italian Neorealism]], extending the concern for working people but leaving the studio for the streets. In the 1950s, the young critics of Cahiers du cinéma attacked the “tradition of quality” of postwar French cinema, yet they still revered Renoir and Vigo; François Truffaut wrote admiring pages about L'Atalante and its director who died young.",
  references: [
    { title: 'Mists of Regret: Culture and Sensibility in Classic French Film', author: 'Dudley Andrew', year: 1995, kind: 'book' },
    { title: 'Jean Renoir', author: 'André Bazin', kind: 'book', note: "A collection of Bazin's writings on Renoir, edited by François Truffaut after Bazin's death." },
    {
      title: 'Film History: An Introduction',
      author: 'Kristin Thompson & David Bordwell',
      kind: 'book',
      note: 'The chapter on 1930s French cinema describes the fragmented production context of the period.',
    },
    { title: 'Poetic realism', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Poetic_realism' },
  ],
} satisfies School;
