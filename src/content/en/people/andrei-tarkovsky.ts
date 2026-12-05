import type { Person } from '../../types';

export default {
  id: 'andrei-tarkovsky',
  name: 'Andrei Tarkovsky',
  roles: ['director'],
  born: 1932,
  died: 1986,
  country: 'Soviet Union',
  tagline: 'Sculpting in time: long takes drifting slowly through rain, fire, wind and water, so the audience feels every second passing in the frame.',
  summary:
    "Andrei Tarkovsky made seven features in just over twenty years, five in the Soviet Union under harsh censorship and the last two in Italy and Sweden. He saw the director's work as sculpting in time: taking a block of real time and carving away the excess to preserve the rhythm inside the shot. His films therefore rely on the [[long-take|long take]] and slow camera movement rather than editing rhythm, and he criticized the [[soviet-montage|Soviet montage]] approach that located meaning in the collision between shots.\n\nTarkovsky's imagery revolves around the elements: rain falling indoors, wind flattening a field, water pooling on forgotten objects, fire consuming a house. The camera often [[dolly-in|pushes in]] or tracks sideways very slowly, letting a small detail gradually take over the frame. He alternates black and white, sepia and color not by the convention of past and present but by state of mind, as when the characters of Stalker enter the Zone and the image shifts from sepia to color.\n\nHe died in Paris in 1986 while living in exile. His influence runs through the generation of [[slow-cinema|slow cinema]] and directors such as Aleksandr Sokurov and Nuri Bilge Ceylan; Lars von Trier dedicated Antichrist (2009) to him. His book Sculpting in Time remains one of the most widely read theoretical texts by a director.",
  signature: [
    'The single-breath long take: in Nostalghia, Gorchakov carries a lit candle from one end of a drained pool to the other, going back to relight it when it goes out, in a shot lasting nearly nine minutes.',
    'A house burning in one shot: at the end of The Sacrifice, Alexander sets fire to his house and the camera moves slowly across the scene as the house burns and collapses; the camera jammed on the first take, so the crew had to rebuild the house to shoot it again.',
    "Water in enclosed spaces: in Mirror, the mother washes her hair in slow motion as plaster falls from the ceiling and water streams down the walls; at the end of Solaris, Kelvin looks through a window and sees water falling inside his father's house.",
    "Color shifting with state of mind: Stalker films the outside world in monochrome sepia and switches to color when the three characters reach the Zone; Andrei Rublev stays black and white for more than three hours before bursting into color at the end with Rublev's icons.",
    'Wind as a character: in Mirror, a gust sweeps across the buckwheat field as the stranger walks away from the mother, as if nature were answering.',
    'The journey by railway handcar: in Stalker, the three men ride a handcar along the tracks into the Zone; the camera holds tight on their heads and profiles for several minutes with only the steady clatter of the wheels, drawing the viewer into the time of the journey.',
  ],
  techniques: [
    {
      id: 'long-take',
      note: 'The foundation of sculpting in time: shots lasting several minutes so that the rhythm inside the frame, not the cut, drives the emotion.',
    },
    {
      id: 'dolly-in',
      note: "Push-ins so slow they are barely perceptible; at the opening of Stalker, the camera drifts through a doorway and over the bed where the Stalker's family is sleeping.",
    },
    {
      id: 'dolly-out',
      note: "The pull-back at the end of Nostalghia reveals a Russian country house standing inside the ruins of an Italian cathedral, uniting the character's two worlds in one frame.",
    },
    {
      id: 'tracking-shot',
      note: 'The camera tracks slowly just above shallow water strewn with discarded objects in the dream in Stalker, turning a patch of wasteland into a moving still life.',
    },
    {
      id: 'black-and-white',
      note: 'He alternates black and white, sepia and color according to state of mind or memory in Mirror, Stalker and Nostalghia, rather than using black and white as shorthand for the past.',
    },
    {
      id: 'slow-motion',
      note: "Used sparingly for moments of memory in Mirror, such as the hair-washing scene, pulling the film's time away from real time.",
    },
    {
      id: 'diegetic-sound',
      note: "Dripping water, barking dogs and distant trains are amplified to the level of music, often blended with Eduard Artemyev's electronic score in Solaris, Mirror and Stalker.",
    },
  ],
  keyFilms: [
    {
      film: "Ivan's Childhood",
      year: 1962,
      note: "Cinematography: Vadim Yusov. His debut feature won the Golden Lion at Venice, intercutting a boy's radiant dreams with the darkness of war.",
    },
    {
      film: 'Andrei Rublev',
      year: 1966,
      note: 'Cinematography: Vadim Yusov. A black-and-white epic about the 15th-century icon painter, with the bell-casting sequence and a closing shift to color; held back by Soviet censors for years.',
    },
    {
      film: 'Solaris',
      year: 1972,
      note: "Cinematography: Vadim Yusov. An adaptation of Stanisław Lem's novel in which the space station gives way to memory, guilt and the father's house.",
    },
    {
      film: 'Mirror',
      year: 1975,
      note: 'Cinematography: Georgi Rerberg. A nonlinear structure of memory mixing newsreel footage, poems by his father Arseny Tarkovsky and dreamlike sequences about the mother.',
    },
    {
      film: 'Stalker',
      year: 1979,
      note: "Cinematography: Alexander Knyazhinsky. A journey into the forbidden Zone, with sepia shifting to color and Eduard Artemyev's electronic score; almost all of it had to be reshot after the first footage was ruined in processing.",
    },
    {
      film: 'Nostalghia',
      year: 1983,
      note: 'Cinematography: Giuseppe Lanci. Shot in Italy, with the nearly nine-minute candle shot and the image of the Russian house inside a ruined cathedral.',
    },
    {
      film: 'The Sacrifice',
      year: 1986,
      note: 'Cinematography: Sven Nykvist. Shot in Sweden, closing with the long take of the burning house; Tarkovsky died the same year.',
    },
  ],
  schools: ['slow-cinema'],
  references: [
    {
      title: 'Sculpting in Time',
      author: 'Andrei Tarkovsky',
      year: 1986,
      kind: 'book',
      note: 'English translation by Kitty Hunter-Blair; sets out his ideas about time, the shot and editing.',
    },
    { title: 'Time Within Time: The Diaries 1970–1986', author: 'Andrei Tarkovsky', kind: 'book' },
    { title: 'Andrei Tarkovsky', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Andrei_Tarkovsky' },
  ],
} satisfies Person;
