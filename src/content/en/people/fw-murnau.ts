import type { Person } from '../../types';

export default {
  id: 'fw-murnau',
  name: 'F. W. Murnau',
  roles: ['director'],
  born: 1888,
  died: 1931,
  country: 'Germany',
  tagline: 'Unchained the camera: the lens left the tripod to walk, fly, reel drunkenly and dream alongside the characters.',
  summary:
    "Friedrich Wilhelm Murnau was the director who brought silent film closest to the ideal of telling a story purely in images. He came of age within [[german-expressionism|German Expressionism]] but did not stop at distorted painted sets: Nosferatu (1922) took horror out onto real locations, using cast shadows, negative images and undercranking to turn actual landscapes into a vampire's world.\n\nMurnau's greatest contribution was camera movement. On The Last Laugh (1924), he worked with cinematographer Karl Freund and screenwriter Carl Mayer to put into practice what German filmmakers called the entfesselte Kamera, the unchained camera: it rides an elevator down into a hotel lobby, glides across the foyer on a bicycle, and is strapped to the operator's chest to stagger along with the protagonist's drunkenness. The film barely needs intertitles because the camera does the work of narration. Two basic modes of movement in modern cinema, the [[tracking-shot|tracking shot]] that follows a character and the [[point-of-view|subjective camera]], take clear shape here.\n\nIn Hollywood, Fox gave him near-total control to make Sunrise: A Song of Two Humans (1927): forced-perspective sets, in-camera superimpositions, long tracking shots through the marsh. The film won the first Academy Award for cinematography for Charles Rosher and Karl Struss, and directly influenced John Ford and an entire generation of Hollywood directors. Murnau died in a car accident in 1931, just before the premiere of Tabu.",
  signature: [
    'The unchained camera (entfesselte Kamera): the camera leaves the fixed tripod to move freely. The Last Laugh opens with a shot descending in an elevator and gliding through the hotel lobby to the revolving door.',
    "Subjective camera: the image takes on the character's state of mind. In The Last Laugh, Karl Freund straps the camera to his chest so the frame lurches with the doorman's drunkenness, along with blurred and superimposed images.",
    "Shadow in place of the body: in Nosferatu, Count Orlok's shadow creeps up the staircase and a shadow hand clutches the victim's chest; the threat is present without his body ever needing to enter the frame.",
    'Turning real locations supernatural: Nosferatu uses negative film for a forest gone white and undercranking for the jerky coach ride, instead of building painted flats as The Cabinet of Dr. Caligari did.',
    'Superimposition and forced perspective: Sunrise layers several images in camera to paint the temptations of the city across the sky over the marsh, and builds sets that shrink toward the back so the city seems to stretch endlessly into the distance.',
    "Storytelling without words: The Last Laugh has only a single intertitle, placed before the epilogue; everything else comes from camera movement, the uniform and Emil Jannings' performance.",
  ],
  techniques: [
    {
      id: 'tracking-shot',
      note: 'The long tracking shot following the husband across the marsh in Sunrise, with the camera hung from a rail rigged above the stage, is one of the most complex camera moves of the silent era.',
    },
    {
      id: 'point-of-view',
      note: 'He pushed the subjective view from point of view to state of mind: in The Last Laugh the camera does not just see for the character but gets drunk, dizzy and humiliated for him.',
    },
    {
      id: 'superimposition',
      note: 'Superimpositions made in camera to express thoughts and temptation, as when the city woman conjures up the city in Sunrise.',
    },
    {
      id: 'chiaroscuro',
      note: "Hard contrast between light and dark and long cast shadows, inherited from Max Reinhardt's theater and from painting, most evident in Nosferatu and Faust.",
    },
    {
      id: 'fast-motion',
      note: "Undercranking makes Orlok's coach race along jerkily in Nosferatu, turning an effect usually played for laughs into a sign of the other world.",
    },
    {
      id: 'depth-staging',
      note: 'Layered staging in depth combined with forced-perspective sets in Sunrise makes the studio look like a real city.',
    },
  ],
  keyFilms: [
    {
      film: 'Nosferatu',
      year: 1922,
      note: 'A horror film shot on real locations by Fritz Arno Wagner; the shadow on the staircase became an iconic image of the entire genre.',
    },
    {
      film: 'The Last Laugh',
      year: 1924,
      note: 'A manifesto for the mobile camera, shot by Karl Freund. Alfred Hitchcock, then working at the UFA studios, had the chance to watch the production and took it as a lesson in wordless storytelling.',
    },
    {
      film: 'Faust',
      year: 1926,
      note: 'His last film in Germany: miniatures, smoke and superimpositions create the scene of Mephisto spreading his cloak over an entire town.',
    },
    {
      film: 'Sunrise: A Song of Two Humans',
      year: 1927,
      note: 'German technique combined with Hollywood resources; it won the first cinematography Oscar and the award for Unique and Artistic Production at the very first ceremony.',
    },
    {
      film: 'Tabu',
      year: 1931,
      note: 'Shot in the South Pacific with indigenous performers, beginning as a collaboration with Robert Flaherty; Floyd Crosby won the Oscar for cinematography.',
    },
  ],
  schools: ['german-expressionism'],
  references: [
    {
      title: 'The Haunted Screen',
      author: 'Lotte H. Eisner',
      year: 1952,
      kind: 'book',
      note: "The classic study of German Expressionist cinema and the influence of Max Reinhardt's theater.",
    },
    { title: 'Murnau', author: 'Lotte H. Eisner', year: 1973, kind: 'book' },
    { title: 'F. W. Murnau', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/F._W._Murnau' },
  ],
} satisfies Person;
