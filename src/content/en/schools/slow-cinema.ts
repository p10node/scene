import type { School } from '../../types';

export default {
  id: 'slow-cinema',
  name: 'Slow Cinema',
  nameVi: 'Điện ảnh chậm',
  period: '1990s–present',
  region: 'International (Europe, Asia, Latin America)',
  tagline: 'A shot held until the viewer stops waiting for something to happen and starts to look: wind, light, breathing, time passing within the frame.',
  summary:
    "Slow cinema is the name critics have used since the early 21st century for a strand of international art cinema built on very long takes, little dialogue, few events and a deliberately slow pace. There is no manifesto or founding group; what these filmmakers share is the way directors such as Béla Tarr (Hungary), Tsai Ming-liang (Malaysian-born, working in Taiwan), Apichatpong Weerasethakul (Thailand), Lav Diaz (the Philippines), Pedro Costa (Portugal), Lisandro Alonso (Argentina) and Nuri Bilge Ceylan (Turkey) let screen time run close to real time.\n\nThe aesthetic core is to direct the audience's attention to duration itself. A shot lasting several minutes forces the viewer through waiting and impatience and then into observation: a character's breathing, the sound of the wind, the shifting light, details that fast-cut films never leave time to see. The moments of “dead time” (temps mort) that classical storytelling cuts out become the main content.\n\nThe strand has clear forerunners: [[yasujiro-ozu|Ozu]] with his static camera and empty transitional shots, Michelangelo Antonioni with his voids, [[andrei-tarkovsky|Andrei Tarkovsky]] with his idea of “sculpting in time”, and Chantal Akerman with Jeanne Dielman (1975). Gilles Deleuze's concept of the time-image is often used as its theoretical foundation.",
  context:
    "From the 1980s on, the cutting pace of American films accelerated markedly: David Bordwell calls it “intensified continuity”, with the average shot length in many films dropping to around 3 to 6 seconds. Music videos, television commercials and later the internet trained audiences to take in images in rapid bursts. Slow cinema is usually understood as a reaction against this, a way of reclaiming attention and time for contemplation.\n\nEconomically, these films live on the festival circuit and international funds: Cannes, Berlin, Venice, and Rotterdam with its Hubert Bals Fund for directors from developing countries, along with European co-production money. Many come from places with small film industries or recent upheaval: post-communist Hungary, Taiwan after martial law, the Philippines after Marcos. Technologically, digital cameras from the 2000s removed the limit of the film roll (about 11 minutes for a 1,000-foot roll of 35mm), allowing longer takes and films running many hours on low budgets, such as Lav Diaz's. The phrase “cinema of slowness” is usually traced to a 2003 address by the French critic Michel Ciment, and it became the subject of a heated debate in Sight & Sound in 2010.",
  traits: [
    'Takes lasting several minutes, sometimes more than ten, usually fixed or drifting very slowly; an entire film may contain only a few dozen shots, such as the roughly 30 shots of The Turin Horse.',
    'Little dialogue, few events, a minimal or ambiguous plot; everyday actions such as eating, walking and cleaning are recorded in full in real time.',
    'Wide shots with small figures in landscape or architecture; viewers choose where to look within the frame instead of being guided by close-ups.',
    'Ambient sound comes first: wind, rain, insects, distant traffic; music is scarce or reduced to a single recurring motif.',
    "Running times are often long, from over two hours to seven or eight hours, as with Sátántangó or many of Lav Diaz's films, turning viewing into a physical experience.",
    "Sparing performances, often by non-professionals or by a single actor who returns film after film, such as Lee Kang-sheng in every one of Tsai Ming-liang's features.",
    "The line between reality and the supernatural, fiction and documentary, is blurred: ghosts sit down to dinner with the living in Apichatpong's films, real people play themselves in Pedro Costa's.",
  ],
  techniques: [
    { id: 'long-take', note: "The strand's basic unit. Béla Tarr builds entire films from a few dozen long takes, each a complete sequence with meticulously choreographed camera movement." },
    {
      id: 'static-shot',
      note: 'Chantal Akerman and Tsai Ming-liang hold a fixed camera for a very long time, letting the viewer watch an everyday action or an empty room until it takes on another meaning.',
    },
    {
      id: 'tracking-shot',
      note: "Tarr's camera glides slowly alongside characters walking muddy village roads through wind and rain, as in the scene of two men walking down the street in Werckmeister Harmonies (2000).",
    },
    { id: 'wide-shot', note: "Wide shots set small figures amid steppe, forest or fields, like the convoy searching for a body in the Anatolian hills at night in Nuri Bilge Ceylan's film." },
    {
      id: 'offscreen-sound',
      note: 'Offscreen sound such as the forest, the rain or a television in the next room extends the world beyond the static frame and holds attention through the long takes.',
    },
    { id: 'silence', note: 'Silence and background noise replace dialogue; Goodbye, Dragon Inn has almost no spoken lines for its entire running time.' },
    { id: 'natural-light', note: "Natural light changing in real time becomes an event, like the slow sunrise in the opening shot of Carlos Reygadas's Silent Light (2007)." },
    {
      id: 'depth-staging',
      note: "In Hou Hsiao-hsien's static shots, action is layered across foreground, middle ground and background; viewers find for themselves where the important thing is happening.",
    },
  ],
  keyFilms: [
    {
      film: 'Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles',
      year: 1975,
      director: 'Chantal Akerman',
      note: "A direct forerunner: more than three hours following three days in the life of a widow who performs her housework like a ritual, with a static, frontal camera; cinematography by Babette Mangolte. In 2022 Sight & Sound's poll named it the greatest film of all time.",
    },
    {
      film: 'Sátántangó',
      year: 1994,
      director: 'Béla Tarr',
      note: "A film of more than seven hours adapted from László Krasznahorkai's novel about a collapsing collective farm. It opens with a take of several minutes following cattle wandering through a muddy village.",
    },
    {
      film: 'Goodbye, Dragon Inn',
      year: 2003,
      director: 'Tsai Ming-liang',
      note: "The last night of an old Taipei movie theater screening King Hu's Dragon Inn (1967). A static camera watches the nearly empty auditorium, damp corridors and solitary figures.",
    },
    {
      film: 'Uncle Boonmee Who Can Recall His Past Lives',
      year: 2010,
      director: 'Apichatpong Weerasethakul',
      note: "A man dying of kidney failure in northeastern Thailand is visited by the ghost of his wife and by his son, who has become a monkey spirit. Palme d'Or 2010.",
    },
    {
      film: 'The Turin Horse',
      year: 2011,
      director: 'Béla Tarr',
      note: 'Six days in the life of a father and daughter in a stone house amid a windstorm, repeating the routine of drawing water, boiling potatoes and eating potatoes. About 30 black-and-white shots by Fred Kelemen; Tarr declared it his last film.',
    },
    {
      film: 'Once Upon a Time in Anatolia',
      year: 2011,
      director: 'Nuri Bilge Ceylan',
      note: 'Over the course of one night, police officers, a prosecutor and a doctor take a suspect across the steppe to find a body; car headlights sweep over the hills in long wide shots. Shared the Grand Prix at Cannes 2011.',
    },
    {
      film: 'The Woman Who Left',
      year: 2016,
      director: 'Lav Diaz',
      note: 'A woman released after 30 years in prison for a crime she did not commit seeks revenge on the man who framed her, in the Philippines of 1997. Nearly four hours of black and white with a static camera; Golden Lion at Venice 2016.',
    },
  ],
  people: ['andrei-tarkovsky', 'yasujiro-ozu'],
  otherFigures: [
    'Béla Tarr — director of Sátántangó, Werckmeister Harmonies, The Turin Horse',
    "Ágnes Hranitzky — editor, co-director of many of Béla Tarr's films",
    "Tsai Ming-liang — director of Vive L'Amour, Goodbye, Dragon Inn, Stray Dogs",
    'Apichatpong Weerasethakul — director of Tropical Malady, Uncle Boonmee Who Can Recall His Past Lives',
    'Lav Diaz — director of Evolution of a Filipino Family, Norte, the End of History, The Woman Who Left',
    "Pedro Costa — director of In Vanda's Room, Colossal Youth",
    'Lisandro Alonso — director of Los Muertos, Jauja',
    'Nuri Bilge Ceylan — director of Distant, Once Upon a Time in Anatolia, Winter Sleep',
    'Carlos Reygadas — director of Japón, Silent Light',
    'Hou Hsiao-hsien — director of A City of Sadness, Flowers of Shanghai',
    'Chantal Akerman — director of Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles',
  ],
  legacy:
    "Slow cinema has won many major prizes at European festivals since the mid-2000s and has expanded the idea of what a film is allowed to do with time. Gus Van Sant acknowledged Béla Tarr's influence on Gerry (2002) and Elephant (2003); the films of Kelly Reichardt and Kogonada bear traces of that observational rhythm. Many of these directors also make installations for museums, where duration is not constrained by theatrical screening schedules. In Vietnam, Phạm Thiên Ân's Inside the Yellow Cocoon Shell (Bên trong vỏ kén vàng, 2023), with its [[long-take|long takes]] and a running time of nearly three hours, won the Caméra d'Or at Cannes.\n\nThe strand has also met with criticism: some critics have called it “passive-aggressive”, demanding sacrifices from the audience without giving enough back. That limitation is real when slowness becomes a formula, when the long take exists only to prove patience and offers nothing to look at. In the best works, slowness is a method: it teaches the viewer how to see again.",
  references: [
    { title: 'Slow Cinema', author: 'Tiago de Luca & Nuno Barradas Jorge (eds.)', year: 2016, kind: 'book' },
    { title: 'Sculpting in Time', author: 'Andrei Tarkovsky', year: 1986, kind: 'book' },
    { title: 'Cinema 2: The Time-Image', author: 'Gilles Deleuze', year: 1985, kind: 'book' },
    {
      title: 'Intensified Continuity: Visual Style in Contemporary American Film',
      author: 'David Bordwell',
      year: 2002,
      kind: 'article',
      note: 'Published in Film Quarterly; describes the trend toward fast cutting against which slow cinema is usually positioned.',
    },
    { title: 'Slow cinema', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Slow_cinema' },
  ],
} satisfies School;
