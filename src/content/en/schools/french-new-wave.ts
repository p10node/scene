import type { School } from '../../types';

export default {
  id: 'french-new-wave',
  name: 'French New Wave',
  nameVi: 'Làn sóng mới Pháp',
  period: '1958–1967',
  region: 'France',
  tagline: 'Young critics took cameras into the streets of Paris, jump cut, looked straight into the lens and turned the whole history of cinema into raw material.',
  summary:
    'The French New Wave (La Nouvelle Vague) was a generation of young directors who debuted en masse from the late 1950s, with first features made quickly and cheaply, shot in the streets and breaking the conventions of commercial cinema. Its core was the group of critics at the magazine Cahiers du cinéma: François Truffaut, [[jean-luc-godard|Jean-Luc Godard]], Claude Chabrol, Éric Rohmer, Jacques Rivette. Alongside them was the “Left Bank” group, closer to literature and documentary, including Alain Resnais, Agnès Varda and Chris Marker.\n\nThe founding idea was the “auteur policy” (politique des auteurs): the director is the author of a film as a novelist is of a book, and the camera is a pen. They opposed the “tradition of quality” of postwar French cinema, polished studio-bound literary adaptations, and celebrated both Jean Renoir and Hollywood directors such as Hitchcock, Hawks and Nicholas Ray.\n\nVisually, the New Wave brought a new freedom: handheld camera, available light, small crews, young actors, improvised dialogue, [[jump-cut|jump cuts]], freeze frames, characters speaking directly to the audience. The films were often self-aware, inserting quotations from books, paintings and other films into the middle of the story. Cinematographer [[raoul-coutard|Raoul Coutard]] was the one who turned that spirit into technique.',
  context:
    "After the war, Paris had an exceptional film culture: film clubs, and Henri Langlois's Cinémathèque française screening classics nonstop along with American films that had been banned during the Occupation. André Bazin and his colleagues founded Cahiers du cinéma in 1951, where the young learned to write criticism before picking up a camera. In 1954 Truffaut published “A Certain Tendency of the French Cinema”, attacking the screenwriters and directors who dominated the industry. The phrase “Nouvelle Vague” was first used by the journalist Françoise Giroud in the weekly L'Express in 1957 to describe the younger generation, and was attached to the new filmmakers after the 1959 Cannes Film Festival, where Truffaut won Best Director for The 400 Blows.\n\nMaterial conditions made the revolt possible. Lightweight 35mm cameras such as the Éclair Cameflex, faster negative stocks and the portable Nagra recorder allowed shooting in the streets with a crew of a few people. From the late 1950s, the National Center of Cinema (CNC) introduced support such as the advance on receipts (avance sur recettes), and producers realized that young, cheap films could turn a profit. The postwar generation became a new audience. Politics was present too: the Algerian War got Godard's Le Petit Soldat (1960) banned until 1963.",
  traits: [
    "Shooting on real locations in Paris and provincial towns, with friends' apartments as sets and real passersby slipping into the frame.",
    "Handheld camera, or a wheelchair or car instead of a dolly; free movement, sometimes shaky, following the rhythm of the characters' lives closely.",
    'Available light or bounced light: Raoul Coutard bounced lamps off the ceiling for soft, even, daylight-like illumination, allowing fast shooting in real spaces.',
    "Jump cuts and editing that breaks continuity: dropping the middle of an action, jumping within a single shot, deliberately crossing the line, exposing the filmmaker's hand.",
    'Self-aware cinema: characters look and speak straight into the lens, chapters carry titles, books, paintings, posters and Hollywood films are quoted right in the frame.',
    'Loose, heavily improvised stories, young drifting characters, precarious love, abrupt or open endings.',
    'A free mix of every tool in film history: freeze frames, intertitles, inserted newsreel footage, rapid-fire voice-over narration read like a novel.',
  ],
  techniques: [
    {
      id: 'jump-cut',
      note: 'Breathless popularized the jump cut when Godard removed the middle sections of shots, as in the scene of Patricia riding in the car with Michel, creating a jerky rhythm previously considered a mistake.',
    },
    { id: 'handheld', note: 'Raoul Coutard carried the camera after the characters through streets, hotel rooms and apartments; the shake became a sign of liveliness and immediacy.' },
    { id: 'natural-light', note: 'Daylight and bounced light made it possible to shoot in real spaces, especially on the streets of Paris; Breathless relies largely on available light.' },
    { id: 'tracking-shot', note: 'With no dolly, Coutard hid in a postal cart to film Michel and Patricia strolling down the Champs-Élysées.' },
    {
      id: 'freeze-frame',
      note: "The final frame of The 400 Blows freezes on the face of Antoine Doinel as he turns to look into the lens by the sea, an open ending that became the movement's emblem.",
    },
    { id: 'direct-address', note: "Michel in Breathless turns to the lens while driving; Ferdinand in Pierrot le Fou talks to the audience, to Marianne's surprise." },
    { id: 'long-take', note: 'Cléo from 5 to 7 follows its character through the streets of Paris almost in real time, and Godard has very long shots such as the traffic jam in Week End (1967).' },
    {
      id: 'elliptical-editing',
      note: "The group's films cut out transitions and leap through time within a single scene, trusting the audience to make the connections instead of explaining every step.",
    },
    { id: 'voice-over', note: 'Jules and Jim uses an offscreen narrator who speaks as fast as someone reading a novel, letting the film skim through years in just a few minutes.' },
  ],
  keyFilms: [
    {
      film: 'La Pointe Courte',
      year: 1955,
      director: 'Agnès Varda',
      note: 'Often regarded as a precursor of the movement: a young couple in a fishing village near Sète, shot on location with local residents and self-financed; edited by Alain Resnais.',
    },
    {
      film: 'Le Beau Serge',
      year: 1958,
      director: 'Claude Chabrol',
      note: "Chabrol's first feature, shot in the village of Sardent where he lived during the war, financed mainly with an inheritance of his first wife, Agnès Goute; cinematography by Henri Decaë. Usually counted as the first film of the New Wave.",
    },
    {
      film: 'The 400 Blows',
      year: 1959,
      director: 'François Truffaut',
      note: "The neglected childhood of Antoine Doinel (Jean-Pierre Léaud), drawn largely from Truffaut's own childhood and dedicated to André Bazin. The Best Director prize at Cannes in 1959 brought a whole generation into the light; the long run to the sea and the closing freeze frame are iconic images.",
    },
    {
      film: 'Hiroshima mon amour',
      year: 1959,
      director: 'Alain Resnais',
      note: "Marguerite Duras's screenplay about a French actress and a Japanese architect in Hiroshima. Flash cuts to the past in Nevers break linear time, opening the way for modern memory-driven editing.",
    },
    {
      film: 'Breathless',
      year: 1960,
      director: 'Jean-Luc Godard',
      note: 'Story from an idea by Truffaut, Chabrol as technical adviser, cinematography by Raoul Coutard. Jean-Paul Belmondo and Jean Seberg, handheld camera, available light, jump cuts: the visual manifesto of the whole movement.',
    },
    {
      film: 'Cléo from 5 to 7',
      year: 1962,
      director: 'Agnès Varda',
      note: 'A singer wanders through Paris waiting for the results of a medical test; the film is divided into chapters marked with the time and unfolds almost in real time.',
    },
    {
      film: 'Jules and Jim',
      year: 1962,
      director: 'François Truffaut',
      note: 'A love triangle lasting some twenty years around the First World War, with Jeanne Moreau as Catherine. Coutard shot it with free camera movement; freeze frames, newsreel footage and voice-over narration are woven together.',
    },
    {
      film: 'Pierrot le Fou',
      year: 1965,
      director: 'Jean-Luc Godard',
      note: 'Belmondo and Anna Karina on the run to the south of France. Primary reds, blues and whites, characters speaking directly to the audience, a story that dissolves into poetry and political satire.',
    },
  ],
  people: ['jean-luc-godard', 'raoul-coutard', 'nestor-almendros'],
  otherFigures: [
    'François Truffaut — director of The 400 Blows, Jules and Jim; author of Hitchcock/Truffaut',
    'Claude Chabrol — director of Le Beau Serge, Les Cousins',
    'Éric Rohmer — director of the Six Moral Tales, editor-in-chief of Cahiers du cinéma',
    'Jacques Rivette — director of Paris Belongs to Us',
    'Alain Resnais — director of Hiroshima mon amour, Last Year at Marienbad',
    'Agnès Varda — director of La Pointe Courte, Cléo from 5 to 7',
    'Chris Marker — director of La Jetée',
    'Jacques Demy — director of Lola, The Umbrellas of Cherbourg',
    'André Bazin — critic, co-founder of Cahiers du cinéma',
    'Henri Langlois — founder of the Cinémathèque française',
    'Henri Decaë — cinematographer on Le Beau Serge, The 400 Blows',
    'Jean-Pierre Léaud — actor, played Antoine Doinel',
    "Anna Karina — actress in many of Godard's films",
  ],
  legacy:
    "The New Wave proved that a film could be made with little money, a small crew and a strong personal vision, and that lesson spread around the world in the 1960s: the Czechoslovak New Wave, Brazil's Cinema Novo, and the Japanese New Wave (nūberu bāgu), which borrowed the name outright. In the United States, the script for Bonnie and Clyde (1967) was sent to Truffaut and then Godard before landing with Arthur Penn, and the [[new-hollywood|New Hollywood]] generation, including [[martin-scorsese|Martin Scorsese]], learned from the jump cuts, handheld camera and drifting characters of French films.\n\nLater, [[quentin-tarantino|Quentin Tarantino]] named his production company A Band Apart after Godard's Bande à part, and [[wong-kar-wai|Wong Kar-wai]] inherited its spirit of handheld camera, free editing and interior narration. [[nestor-almendros|Néstor Almendros]], cinematographer for Rohmer and Truffaut, carried that naturalistic lighting to Hollywood with Days of Heaven (1978). The self-aware gaze that treats film history as raw material is now part of the language of contemporary cinema.",
  references: [
    { title: 'A History of the French New Wave Cinema', author: 'Richard Neupert', year: 2002, kind: 'book' },
    { title: 'The French New Wave: An Artistic School', author: 'Michel Marie', year: 2003, kind: 'book' },
    { title: 'Two in the Wave', author: 'Emmanuel Laurent', year: 2010, kind: 'film', note: 'Documentary about the friendship and falling-out between Truffaut and Godard.' },
    { title: 'French New Wave', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/French_New_Wave' },
  ],
} satisfies School;
