import type { Person } from '../../types';

export default {
  id: 'david-fincher',
  name: 'David Fincher',
  roles: ['director'],
  born: 1962,
  country: 'United States',
  tagline: 'A camera as precise as a machine: it moves only when the character moves, under sickly green-yellow light, with many takes for every scene.',
  summary:
    "David Fincher (born 1962 in Denver, Colorado) entered the industry through visual effects at Industrial Light & Magic, then directed commercials and music videos at Propaganda Films, a company he co-founded, where he made Vogue and Express Yourself for Madonna. After the studio interference he experienced on Alien 3 (1992), he established himself with Se7en (1995): a city of endless rain, [[low-key-lighting|low-key lighting]] with dense pools of shadow, and some release prints processed with silver retention for deeper blacks.\n\nFincher's style is control. The camera is rarely handheld; it sits on a dolly, a Steadicam or a remote head and moves exactly at the character's pace, as if tied to them, so the audience hardly senses the operator's hand. He is famous for shooting many takes of each scene until the performances lose any sense of “acting”. The palette leans toward green and yellow, skin looks slightly pale, and [[practical-lighting|practical lights]] in the frame, such as desk lamps, screens and fluorescent tubes, serve as the main light sources.\n\nHe was one of the first major directors to move to digital: Zodiac (2007) was shot mostly on the Thomson Viper, The Social Network (2010) on the RED One, and since then he has often shot wider than the release frame so he can reframe and stabilize in post-production. Computer effects are used to hide rather than to show off: the streets of 1970s San Francisco in Zodiac, Armie Hammer's face composited onto two bodies to create the Winklevoss twins in The Social Network. Mank (2020) was shot in [[black-and-white|black and white]] to recreate 1930s Hollywood and won the Oscar for cinematography for Erik Messerschmidt.",
  signature: [
    'A camera tied to the character: the camera moves only when the character moves, at the same speed and in the same direction; when the character stands still, so does the frame. Clearest in the dialogue scenes of The Social Network and Gone Girl.',
    'A pallid green-yellow palette: slightly green skin, heavy blacks, fluorescent tubes and sodium streetlights, from the damp rooms of Se7en to the San Francisco Chronicle newsroom in Zodiac.',
    'Silver retention: some release prints of Se7en used a process that kept silver in the film, a relative of bleach bypass, to deepen the blacks and mute the colors.',
    'Impossible camera moves: Panic Room (2002) has unbroken shots that pass through the floors of the house and slip through the handle of a coffee pot, combining live-action footage with 3D rendering to map out the entire space of the house.',
    'The tilt-shift effect: the Henley regatta in The Social Network is processed to look like a miniature, turning the Winklevoss twins into toys in a world they think they rule.',
    'Rapid cutting over an electronic score: from The Social Network onward, Kirk Baxter has edited his films (with Angus Wall on the first two) and Trent Reznor and Atticus Ross have written the music; dense dialogue, tight cuts and cold synth scores.',
  ],
  techniques: [
    {
      id: 'low-key-lighting',
      note: 'Most of the frame sinks into darkness, with only the areas that need to read lit, creating an atmosphere of investigation and suspicion.',
    },
    {
      id: 'practical-lighting',
      note: 'Desk lamps, screens and fluorescent tubes in the frame act as the main sources with only very light fill, keeping spaces dark yet motivated.',
    },
    {
      id: 'tracking-shot',
      note: "Smooth tracking shots that keep pace with the character, usually on a dolly or remote head, never revealing the operator's hand.",
    },
    {
      id: 'color-grading',
      note: 'A grade leaning toward green, yellow and heavy blacks is an instantly recognizable mark; in Mank it becomes black and white emulating 1930s film stock.',
    },
    {
      id: 'bleach-bypass',
      note: "The silver-retention prints of Se7en mute the colors and thicken the blacks, helping to create the film's moldering city.",
    },
    {
      id: 'tilt-shift',
      note: 'The Henley regatta scene in The Social Network uses a tilt-shift effect to shrink the world of the Winklevoss twins.',
    },
    {
      id: 'black-and-white',
      note: 'Mank was shot on a RED camera with a monochrome sensor, black and white from the moment of capture, emulating even the reel-change cue marks and the mono sound of the Citizen Kane era.',
    },
  ],
  keyFilms: [
    {
      film: 'Se7en',
      year: 1995,
      note: "Cinematography: Darius Khondji. Rain, darkness and silver-retention prints; Kyle Cooper's opening title sequence also became a benchmark.",
    },
    {
      film: 'Fight Club',
      year: 1999,
      note: 'Cinematography: Jeff Cronenweth. The pallid green world of an insomniac narrator, and computer-generated camera moves that burrow into the brain and glide through a furniture catalogue.',
    },
    {
      film: 'Zodiac',
      year: 2007,
      note: 'Cinematography: Harris Savides. Shot mostly on the Thomson Viper digital camera; 1970s San Francisco recreated with invisible effects.',
    },
    {
      film: 'The Social Network',
      year: 2010,
      note: 'Cinematography: Jeff Cronenweth. Shot on the RED One; rapid-fire dialogue, the tilt-shift Henley regatta and the score by Reznor and Ross.',
    },
    {
      film: 'Gone Girl',
      year: 2014,
      note: 'Cinematography: Jeff Cronenweth. Marriage as a crime scene; static frames, cold light and a perfect surface hiding the violence beneath.',
    },
    {
      film: 'Mank',
      year: 2020,
      note: 'Cinematography: Erik Messerschmidt, Oscar for cinematography. Black and white recreating the Hollywood of the time when Herman Mankiewicz wrote Citizen Kane.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'David Fincher - And the Other Way Is Wrong',
      author: 'Tony Zhou',
      year: 2014,
      kind: 'video',
      note: 'An Every Frame a Painting video analyzing how Fincher moves the camera with his characters.',
    },
    { title: 'David Fincher', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/David_Fincher' },
    { title: 'Zodiac (film)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Zodiac_(film)' },
  ],
} satisfies Person;
