import type { Person } from '../../types';

export default {
  id: 'bong-joon-ho',
  name: 'Bong Joon-ho',
  roles: ['director'],
  born: 1969,
  country: 'South Korea',
  tagline: 'Storyboards every frame before shooting, then uses staircases, doorways and height to talk about class.',
  summary:
    "Bong Joon-ho is the most internationally prominent face of the generation of Korean directors who emerged around 2000, usually grouped under the [[korean-new-wave|Korean New Wave]]. His films borrow the shell of a genre, the detective story in Memories of Murder (2003), the monster movie in The Host (2006), science fiction in Snowpiercer (2013), then swerve in tone mid-scene: comedy cuts into tragedy, violence cuts into comedy. Parasite (2019) won the Palme d'Or and became the first non-English-language film to win the Oscar for Best Picture.\n\nAs a craftsman, Bong is known for drawing detailed storyboards for the entire film himself and shooting very close to them. He almost never shoots extensive coverage to sort out later, so each frame already carries its place in the cut. This approach demands precise composition and [[depth-staging]]: many characters active on different planes within one wide frame.\n\nSpace in his films always carries social meaning. Parasite arranges its families on a vertical axis, from the hillside mansion down to the semi-basement apartment and the bunker underground; Snowpiercer arranges class along the horizontal axis of the train, the uprising moving from tail to engine. Viewers grasp the social order through the direction characters move before hearing a single line of dialogue.",
  signature: [
    'The storyboard is the cut: Bong draws every frame of the film himself and shoots almost exactly the number of setups he has drawn, with very little coverage; the Parasite storyboards were later published as a book.',
    'The vertical axis of class: in Parasite, the Kim family has to climb hills and stairs to reach the Park house, and on the night of the rainstorm they run down and down through stairways and tunnels, along with the floodwater pouring toward their semi-basement.',
    'Group staging in a wide frame: the crime scene in the field in Memories of Murder is a single long take, the detective running around shouting while villagers, children and a tractor wipe out the evidence; the futility of the whole investigation fits in one frame.',
    "Tonal swerves mid-scene: The Host has the monster attack the banks of the Han River in broad daylight in wide frames, then turns the family's mourning scene into physical comedy.",
    'Montage cut to music: the sequence in Parasite where the Kims frame the housekeeper with a peach is made of dozens of short shots, cutting between rehearsing the lines and carrying out the plan, edited to a string score and including slow motion.',
    'A look into the lens: Memories of Murder ends as the former detective played by Song Kang-ho turns to stare straight into the camera, as if searching for the killer among the audience.',
  ],
  techniques: [
    {
      id: 'depth-staging',
      note: 'Layers characters on several planes in a wide frame so comedy and tragedy coexist in one image, leaving the audience to choose where to look.',
    },
    {
      id: 'long-take',
      note: 'Used for chaotic group scenes, most notably the crime scene in the field in Memories of Murder, where every blunder follows the last with no cut to hide it.',
    },
    {
      id: 'direct-address',
      note: "Used very rarely and in exactly one place: the look into the lens at the end of Memories of Murder hands the film's question over to the audience.",
    },
    {
      id: 'montage',
      note: 'The peach sequence in Parasite compresses a scheme lasting several days into a few minutes, the cutting rhythm locked to the music.',
    },
    {
      id: 'frame-within-frame',
      note: "Parasite constantly frames characters with glass doors and windows: the semi-basement's horizontal window at street level is set against the mansion's large glass wall looking onto the garden.",
    },
    {
      id: 'cross-cutting',
      note: 'Cuts back and forth between plan and execution, or between the upper and lower floors of the house, so the two worlds collide through editing.',
    },
    {
      id: 'wide-shot',
      note: 'Prefers wide frames with several people over cutting in to close-ups, even at climactic moments, to preserve the relationships between characters and space.',
    },
  ],
  keyFilms: [
    {
      film: 'Memories of Murder',
      year: 2003,
      director: 'Bong Joon-ho',
      note: 'A detective film with no solution, based on the real serial murders in Hwaseong. Rice fields, a tunnel and rain become visual motifs. Cinematography: Kim Hyung-koo.',
    },
    {
      film: 'The Host',
      year: 2006,
      director: 'Bong Joon-ho',
      note: 'A monster movie that reveals its creature right at the start, in broad daylight, and devotes the rest to a bumbling family. Cinematography: Kim Hyung-koo.',
    },
    {
      film: 'Mother',
      year: 2009,
      director: 'Bong Joon-ho',
      note: 'Opens and closes with the mother dancing: alone in a field of grass, then among other mothers on a bus against the late afternoon sun. Cinematography: Hong Kyung-pyo.',
    },
    {
      film: 'Snowpiercer',
      year: 2013,
      director: 'Bong Joon-ho',
      note: 'The whole film is one movement along a horizontal axis: the characters push forward from the tail to the engine, each car a world with its own palette. Cinematography: Hong Kyung-pyo.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      note: 'The architecture of the house was designed from the storyboards: stairs, glass walls and the basement decide who sees whom. Cinematography: Hong Kyung-pyo. Editing: Yang Jin-mo.',
    },
  ],
  schools: ['korean-new-wave'],
  references: [
    { title: 'Parasite: A Graphic Novel in Storyboards', author: 'Bong Joon Ho', year: 2020, kind: 'book' },
    {
      title: 'Snowpiercer - Left or Right',
      author: 'Every Frame a Painting (Tony Zhou)',
      year: 2015,
      kind: 'video',
      note: 'Analyzes how left and right in the frame signify choice in Snowpiercer.',
    },
    { title: 'Bong Joon-ho', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Bong_Joon-ho' },
    { title: 'Parasite (2019 film)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Parasite_(2019_film)' },
  ],
} satisfies Person;
