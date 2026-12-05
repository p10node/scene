import type { Person } from '../../types';

export default {
  id: 'sergei-eisenstein',
  name: 'Sergei Eisenstein',
  roles: ['director', 'editor'],
  born: 1898,
  died: 1948,
  country: 'Soviet Union',
  tagline: 'Treated the cut as a collision: two images strike each other to produce an idea that exists in neither one alone.',
  summary:
    "Sergei Eisenstein was both a director and the most important theorist of [[soviet-montage|Soviet montage]]. Trained as an engineer before working in avant-garde theater, he brought to cinema a thoroughly technical conviction: an audience's emotions and thoughts could be calculated and assembled by arranging shots. In the space of four years, Strike (1925), Battleship Potemkin (1925) and October (1928) turned editing from a joining operation into a tool of argument.\n\nFor Eisenstein, [[montage]] was not a matter of laying bricks end to end, as Pudovkin saw it, but of conflict. Two shots opposed in direction of movement, shot size, rhythm or meaning collide and force the viewer to derive a third concept. He codified this into five methods: metric, rhythmic, tonal, overtonal and intellectual montage. His frames were organized like graphic design as well: diagonals, massed crowds, non-professional faces cast by type, mostly shot by cinematographer Eduard Tisse.\n\nIn the sound era he shifted his focus from the cut to the relationship between image and music in Alexander Nevsky (1938), then to ritualistic compositions with giant cast shadows in Ivan the Terrible. The essays collected in Film Form and The Film Sense remain foundational texts of editing theory.",
  signature: [
    "Montage of collision: juxtaposing two shots opposed in direction, size or rhythm to create a shock. The Odessa Steps sequence in Battleship Potemkin cuts between the soldiers' rigidly uniform descent and the crowd scattering in panic, between wide shots and close-ups of a mother's face.",
    'Intellectual montage: joining two images from different spaces to build a metaphor. Strike intercuts the massacre of workers with cattle being slaughtered in an abattoir; October sets Kerensky beside a mechanical peacock.',
    'Stretching time with overlapping cuts: a single action is repeated from several angles so it lasts longer than it would in real time, like the sailor smashing a plate in Battleship Potemkin or the rising drawbridge in October.',
    'The three stone lions: three static shots of lion statues, one lying down, one raising its head and one rearing up, are cut together in Battleship Potemkin, creating the illusion of stone rising in revolt through editing alone.',
    'Typage: casting non-professionals for faces and physiques that represent a social class rather than actors building psychological roles, applied throughout Strike, Battleship Potemkin and October.',
    "Vertical montage of image and music: in the Battle on the Ice in Alexander Nevsky, the compositional lines of each shot were plotted against Sergei Prokofiev's melody, a process he analyzed in detail in The Film Sense.",
  ],
  techniques: [
    {
      id: 'montage',
      note: 'The center of his entire career: he saw montage as conflict between shots rather than succession, and classified it into five methods running from metric to intellectual.',
    },
    {
      id: 'kuleshov-effect',
      note: "He absorbed Lev Kuleshov's experiments on the meaning that arises when two images are placed side by side, then pushed further: not just evoking emotion but generating abstract concepts.",
    },
    {
      id: 'cross-cutting',
      note: 'Parallel cutting for comparison rather than pursuit: the massacre of workers and the slaughter of cattle in Strike have no causal link, only a metaphorical one.',
    },
    {
      id: 'diagonal-composition',
      note: "Diagonal composition creates conflict within a single frame: the rifle line, the steps and the soldiers' shadows on the Odessa Steps all cut across the frame at an angle.",
    },
    {
      id: 'close-up',
      note: 'The close-up as a unit of meaning, not just a shot size: the shattered pince-nez, the hands and the screaming mouth in Battleship Potemkin stand in for an entire crowd.',
    },
    {
      id: 'contrapuntal-sound',
      note: 'In 1928 he signed the statement on sound film with Pudovkin and Alexandrov, calling for sound used in counterpoint to the image rather than to illustrate dialogue.',
    },
    {
      id: 'low-angle',
      note: 'Ivan the Terrible uses low angles and shadows enlarged across the walls to turn its protagonist into a monument of terrifying power.',
    },
  ],
  keyFilms: [
    {
      film: 'Strike',
      year: 1925,
      note: 'His first feature, where he tested his “montage of attractions”: the crushing of the strike is intercut with the slaughter of a bull.',
    },
    {
      film: 'Battleship Potemkin',
      year: 1925,
      note: 'The Odessa Steps sequence is the most quoted editing lesson in film history: an accelerating cutting rhythm, stretched time, and a baby carriage rolling down between the rifles.',
    },
    {
      film: 'October: Ten Days That Shook the World',
      year: 1928,
      note: 'The peak of intellectual montage: statues of gods, a mechanical peacock and a rising drawbridge used as political arguments.',
    },
    {
      film: 'Alexander Nevsky',
      year: 1938,
      note: "The first sound film he completed, with images and Prokofiev's score composed in parallel; the Battle on the Ice became a template for later battle scenes.",
    },
    {
      film: 'Ivan the Terrible',
      year: 1944,
      note: 'Part I premiered at the end of 1944; Part II was finished in 1946 but banned until 1958, and includes a color sequence. Static compositions, cast shadows and stylized acting replace rapid cutting.',
    },
  ],
  schools: ['soviet-montage'],
  references: [
    {
      title: 'Film Form: Essays in Film Theory',
      author: 'Sergei Eisenstein (ed. and trans. Jay Leyda)',
      year: 1949,
      kind: 'book',
      note: 'The original essays on montage, including the one classifying the five methods of editing.',
    },
    { title: 'The Film Sense', author: 'Sergei Eisenstein', year: 1942, kind: 'book' },
    { title: 'The Cinema of Eisenstein', author: 'David Bordwell', year: 1993, kind: 'book' },
    { title: 'Sergei Eisenstein', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Sergei_Eisenstein' },
  ],
} satisfies Person;
