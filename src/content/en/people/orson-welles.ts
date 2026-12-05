import type { Person } from '../../types';

export default {
  id: 'orson-welles',
  name: 'Orson Welles',
  roles: ['director'],
  born: 1915,
  died: 1985,
  country: 'United States',
  tagline: 'Packed a whole stage into one frame: deep focus from foreground to background, camera at floor level, ceilings bearing down on the characters.',
  summary:
    'Orson Welles came to Hollywood at 24 from theater and radio, and with Citizen Kane (1941) he gathered nearly every expressive possibility of the cinema of his time into a single film. Working with cinematographer [[gregg-toland|Gregg Toland]], he used [[deep-focus|deep focus]] to keep three planes of action sharp in one frame, set the camera so low that the studio floor had to be dug out, and let ceilings into the shot, something studio productions of the day usually avoided because the space above the set was where lights and microphones hung.\n\nWelles thought visually like a stage director who had been handed a wide-angle lens. Rather than cutting between close-ups, he moved actors between foreground and background within [[long-take|long takes]]; power relationships emerge from their relative size in the frame. André Bazin saw this staging as a step toward realism: viewers are free to choose where to look. From his radio work he brought overlapping dialogue and transitions carried by sound.\n\nAfter Kane, Welles mostly worked with scarce resources and under studio interference, but his style only grew bolder: the 18.5mm lens and opening crane shot of Touch of Evil (1958), the hall of mirrors in The Lady from Shanghai (1947), the battle built from short fragments in Chimes at Midnight (1965). He belonged to [[classical-hollywood|classical Hollywood]] and was also the first model of the auteur director who fought against it.',
  signature: [
    "Three-plane deep focus: in Citizen Kane, young Kane plays in the snow outside the window in the background while his mother signs the papers giving him away in the foreground. Both planes are sharp, so the boy's fate is sealed right before the viewer's eyes.",
    'Low angles that show the ceiling: the camera sits at floor level, and in some scenes the studio floor was dug out, as in the argument between Kane and Leland after the election defeat; muslin ceilings both appear in frame and hide the microphones above.',
    'The long crane take: Touch of Evil opens with a shot of more than three minutes that moves from a time bomb, rises over rooftops, and follows the car and a couple walking across the border until the explosion.',
    'Wide-angle lenses up close: the 18.5mm focal length in Touch of Evil bloats faces, lengthens corridors and makes every movement along the depth axis look faster than it is.',
    'Sound transitions: in Citizen Kane, a sentence begins in one scene and ends in another years later, a device often called the lightning mix, inherited directly from radio drama technique.',
    'Compressing time through editing: the breakfast montage in Citizen Kane tells the disintegration of an entire marriage in a few short segments joined by whip pans, the table growing longer and the couple sitting ever farther apart.',
  ],
  techniques: [
    {
      id: 'deep-focus',
      note: 'With Gregg Toland he used wide-angle lenses, small apertures, fast film stock and powerful arc lights to keep every plane in the frame sharp; some shots were in fact optical composites.',
    },
    {
      id: 'low-angle',
      note: 'The low angle is practically the default camera position in Citizen Kane, making characters both towering and oppressed by the ceiling.',
    },
    {
      id: 'long-take',
      note: 'He preferred to play whole scenes in single, elaborately choreographed shots, from the ball in The Magnificent Ambersons to the apartment interrogation in Touch of Evil.',
    },
    {
      id: 'crane-shot',
      note: 'The crane as a storytelling tool: the camera climbs over a sign and passes through a nightclub skylight in Citizen Kane, and flies over the rooftops in Touch of Evil.',
    },
    {
      id: 'wide-angle-lens',
      note: 'He used lenses considerably wider than the Hollywood norm of the time to exaggerate depth and distort faces at close range.',
    },
    {
      id: 'depth-staging',
      note: "Actors arranged along the depth axis instead of spread across the frame; who stands in the foreground and who shrinks in the background is the scene's map of power.",
    },
    {
      id: 'mirror-shot',
      note: 'The shootout in the hall of mirrors in The Lady from Shanghai multiplies the characters into countless reflections, then shatters them one by one.',
    },
    {
      id: 'sound-bridge',
      note: 'Sound that anticipates or carries over the cut links moments far apart in time in Citizen Kane.',
    },
  ],
  keyFilms: [
    {
      film: 'Citizen Kane',
      year: 1941,
      note: 'Cinematography: Gregg Toland. Deep focus, ceiling-revealing low angles, a flashback structure told through several narrators and a radio-style soundtrack made it a textbook for generations.',
    },
    {
      film: 'The Magnificent Ambersons',
      year: 1942,
      note: 'Cinematography: Stanley Cortez. Long takes inside the mansion and narration by Welles himself; RKO cut the film down and reshot the ending.',
    },
    {
      film: 'The Lady from Shanghai',
      year: 1947,
      note: 'A noir with a hall-of-mirrors finale, one of the most imitated shootouts in film.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      note: 'Cinematography: Russell Metty. The opening crane shot and the 18.5mm lens; often regarded as the film that closes the classic film noir period.',
    },
    {
      film: 'Chimes at Midnight',
      year: 1965,
      note: 'The Battle of Shrewsbury is built from short fragments, handheld camera and mud, a forerunner of the chaotic battle filmmaking that came later.',
    },
    {
      film: 'F for Fake',
      year: 1973,
      note: 'An essay film about forgery, in which the editing table becomes the protagonist and Welles openly manipulates the viewer through the cut.',
    },
  ],
  schools: ['classical-hollywood', 'film-noir'],
  references: [
    { title: 'This Is Orson Welles', author: 'Orson Welles & Peter Bogdanovich', year: 1992, kind: 'book' },
    { title: 'The Making of Citizen Kane', author: 'Robert L. Carringer', year: 1985, kind: 'book' },
    {
      title: 'What Is Cinema?',
      author: 'André Bazin',
      kind: 'book',
      note: 'Essays on deep focus and staging in depth that use Welles as a central example.',
    },
    { title: 'Orson Welles', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Orson_Welles' },
  ],
} satisfies Person;
