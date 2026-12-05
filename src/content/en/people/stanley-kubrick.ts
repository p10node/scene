import type { Person } from '../../types';

export default {
  id: 'stanley-kubrick',
  name: 'Stanley Kubrick',
  roles: ['director'],
  born: 1928,
  died: 1999,
  country: 'United States',
  tagline: 'Absolute control of every frame: symmetrical corridors pulling toward a vanishing point, a camera gliding like a machine, candlelight illuminating whole scenes.',
  summary:
    'Stanley Kubrick began as a photographer for Look magazine in New York, and the eye of a still photographer stayed with him throughout his career. From the early 1960s he lived and worked in England, winning rare control from the studios and personally overseeing everything from the script and lenses to distribution. Each film belongs to a different genre: war film, black comedy, science fiction, period drama, horror, yet all carry an unmistakable visual signature.\n\n[[one-point-perspective|One-point perspective]] and [[center-framing|center framing]] are his clearest signatures: corridors, trenches and barracks are seen straight down the axis, lines converge on the center, and people are hemmed in by geometric space. Kubrick used technology as a tool for thinking. He fitted a Zeiss 50mm f/0.7 lens originally built for NASA to shoot candlelit scenes in Barry Lyndon, used front projection for the opening of 2001: A Space Odyssey, and had the [[steadicam]] glide after a child through the hotel corridors in The Shining.\n\nHis coldness is often criticized as detachment, but that very distance creates his characteristic unease: classical music set against violence, slow zoom-outs that reduce characters to a detail in a painting, scenes shot over and over again. [[steven-spielberg|Steven Spielberg]] completed A.I. Artificial Intelligence (2001), a project Kubrick had nurtured for years, and [[christopher-nolan|Christopher Nolan]] presented a 70mm print of 2001: A Space Odyssey made without digital restoration at Cannes in 2018.',
  signature: [
    'One-point perspective: the corridors of the Overlook Hotel in The Shining, the trenches in Paths of Glory and the rows of bunks in Full Metal Jacket are all shot straight down the axis, with lines drawn to a single point in the middle of the frame.',
    "The camera gliding through space: in Paths of Glory, the camera retreats ahead of Colonel Dax as he walks the trench among soldiers and shellfire; in The Shining, the Steadicam stays close behind Danny's tricycle as the sound of the wheels changes rhythm between wooden floor and carpet.",
    'Real candlelight: Barry Lyndon shot many interiors by candlelight alone thanks to a Zeiss Planar 50mm f/0.7 lens modified to fit a motion picture camera, giving a soft image with an extremely shallow depth of field like an 18th-century oil painting.',
    'The slow zoom-out: many scenes in Barry Lyndon open on a detail and then zoom out very slowly to a wide shot like a landscape painting, placing characters exactly where they belong in the social order.',
    'A match cut across time: in 2001: A Space Odyssey, the bone an ape-man tosses into the air cuts straight to a satellite in orbit, skipping millions of years in a single cut.',
    "Music in opposition: Alex sings “Singin' in the Rain” while committing an assault in A Clockwork Orange; spacecraft glide to the waltz The Blue Danube in 2001: A Space Odyssey.",
  ],
  techniques: [
    {
      id: 'one-point-perspective',
      note: 'Practically his signature: corridors, trenches and barracks shot straight down the axis with wide-angle lenses so converging lines drive the eye to the center of the frame.',
    },
    {
      id: 'center-framing',
      note: 'Characters placed dead center, balanced on both sides like a ritual, such as the twins standing at the end of the corridor in The Shining; any deviation becomes all the more unsettling.',
    },
    {
      id: 'steadicam',
      note: 'The Shining was one of the first films to exploit the Steadicam deliberately, operated by its inventor Garrett Brown himself in a low mode close to the floor to follow Danny.',
    },
    {
      id: 'tracking-shot',
      note: 'The retreating shot along the trench in Paths of Glory and the long backward tracks ahead of the drill sergeant through the barracks in Full Metal Jacket.',
    },
    {
      id: 'zoom',
      note: 'Slow, deliberate zoom-outs in Barry Lyndon, the opposite of the fashionable snap zooms of the 1970s, turn the frame into a landscape painting.',
    },
    {
      id: 'match-cut',
      note: 'The cut from bone to satellite in 2001: A Space Odyssey is the most frequently cited example of a match cut.',
    },
    {
      id: 'practical-lighting',
      note: 'The candles in Barry Lyndon, the ring of lights hanging over the conference table in the War Room in Dr. Strangelove and the Christmas lights in Eyes Wide Shut are the main light sources and appear in frame.',
    },
    {
      id: 'contrapuntal-sound',
      note: "Pairing cheerful or solemn music with violent or cold images, such as “Singin' in the Rain” and Beethoven in A Clockwork Orange.",
    },
  ],
  keyFilms: [
    {
      film: 'Paths of Glory',
      year: 1957,
      note: 'Cinematography: Georg Krause. The tracking shot along the trench and the attack on the Ant Hill contrast with the gleaming château salons of the generals.',
    },
    {
      film: 'Dr. Strangelove',
      year: 1964,
      note: 'Cinematography: Gilbert Taylor. The War Room designed by Ken Adam, with a ring of lights hanging over a giant round table; a black comedy about nuclear apocalypse.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      note: "Cinematography: Geoffrey Unsworth. Front projection for the ape-man sequence, Douglas Trumbull's slit-scan effects for the Star Gate, and the most famous match cut in film history.",
    },
    {
      film: 'A Clockwork Orange',
      year: 1971,
      note: "Cinematography: John Alcott. Ultra-wide lenses, fast and slow motion, and Beethoven alongside Wendy Carlos' electronic music set against violence.",
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      note: 'Cinematography: John Alcott, who won the Oscar. The Zeiss f/0.7 lens shooting by candlelight, slow zoom-outs and compositions evoking the 18th-century paintings of Gainsborough and Hogarth.',
    },
    {
      film: 'The Shining',
      year: 1980,
      note: 'Cinematography: John Alcott. The Steadicam gliding through the corridors of the Overlook Hotel, cold symmetry and geometric patterned carpets.',
    },
    {
      film: 'Eyes Wide Shut',
      year: 1999,
      note: "Cinematography: Larry Smith. Christmas lights and household lamps serve as the main light sources in frame; the film reached theaters a few months after Kubrick's death.",
    },
  ],
  schools: [],
  references: [
    {
      title: 'Kubrick',
      author: 'Michel Ciment',
      year: 1980,
      kind: 'book',
      note: 'Includes long interviews with Kubrick about each of his films.',
    },
    { title: 'Stanley Kubrick: A Biography', author: 'Vincent LoBrutto', year: 1997, kind: 'book' },
    { title: 'Stanley Kubrick: A Life in Pictures', author: 'Jan Harlan', year: 2001, kind: 'film' },
    { title: 'Stanley Kubrick', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Stanley_Kubrick' },
  ],
} satisfies Person;
