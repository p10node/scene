import type { Technique } from '../../../types';

export default {
  id: 'iris-shot',
  category: 'editing',
  name: 'Iris Shot',
  nameVi: 'Khép mở vòng tròn',
  aliases: ['Iris', 'Iris in', 'Iris out', 'Iris wipe', 'Fermeture à l’iris'],
  tagline: 'A black ring tightens around a detail and closes completely, or blooms out from a point of light to open up the whole world.',
  definition:
    'An iris shot uses a black mask, usually circular or oval, to narrow or widen the frame. When the circle closes until the screen is completely black, that is an iris out, usually used to end a scene. When the circle opens from a point to gradually reveal the whole scene, that is an iris in, used to open a scene. The iris can also stop at a given size, holding a bright detail in the middle of a dark frame like a theatrical spotlight.\n\nThe iris differs from a [[fade]] in that it does not darken the whole frame evenly but draws attention to a single point before going out. It is close to the [[wipe]], but its circular boundary always has a center, so beyond its role as a transition it is also a tool for emphasis, isolating a detail without changing the shot size or cutting to a [[close-up]]. The terms in and out are not used entirely consistently across sources; the most common reading is in to open, out to close.',
  purpose: [
    "Focusing attention: the closing circle leaves only a face, a hand or an object, forcing the audience's eye exactly where the filmmaker wants it.",
    'Closing a chapter of the story: an iris out gives a sense of “end of chapter” that is softer than a cut to black, like closing a picture book.',
    'Gradual revelation: an iris in opens from a small detail to the full scene, placing the character in a larger context and creating a controlled surprise.',
    'Evoking the silent era: today the iris is almost always read as homage, nostalgia or irony about early cinema.',
    'Creating narrative distance: because it exposes the device, the iris reminds the audience that they are watching a story being retold or observed.',
  ],
  whenToUse: [
    'Films set in or styled after the early twentieth century that need to evoke the atmosphere of silent cinema.',
    'Comedy, animation and parody, when you want to close a scene with a wink to the audience.',
    'Moments that call for isolating a key detail within a wide frame without cutting.',
    'Ending a chapter or the whole film with a performative punctuation mark.',
    'Avoid it in contemporary realist films without a clear stylistic intent: the audience will read it as a joke.',
  ],
  howTo: [
    'Determine the center of the iris when composing the shot: the subject to be emphasized must sit exactly at the point where the circle will close, and that point need not be the center of the frame.',
    'Do it in camera the classic way: mount a mechanical iris in front of the lens (on the matte box), and have the camera assistant close or open it by hand over 1–3 seconds during the take. A mask placed close to the lens gives a naturally soft, blurred edge.',
    'Do it in post: use a circular or oval mask in the editing software, keyframe its size from 0 to larger than the frame diagonal (or the reverse), and set a feather of about 20–80 pixels to resemble an optical iris.',
    'If the subject moves, have the mask center follow it with tracking so the circle does not cut them off; if the subject is still, lock the center so the circle closes cleanly.',
    'Choose the speed: 1–2 seconds for a quick, tidy scene-ending iris; 3–5 seconds when you want the audience to linger on the final detail.',
    'Mix the sound: let the effects and music fade in time with the closing circle, or land a musical note exactly as the frame goes fully black.',
  ],
  pitfalls: [
    'An iris center that drifts off the subject makes the circle close on empty space; mark the center on the monitor before shooting or before editing.',
    'A mask edge that is too sharp and too perfect makes the iris look like a cheap software effect; add feather, film grain and a slight jitter if you want it to resemble old film.',
    'Using an iris in a film without a matching stylistic system makes the audience laugh unintentionally.',
    'Closing too fast on a small detail leaves the audience no time to register what they need to see; let the circle pause at least half a second around the detail before closing completely.',
  ],
  specs: [
    { label: 'Mask shape', value: 'Circular or oval; sometimes square or star-shaped in animation' },
    { label: 'Close/open duration', value: '1–3 seconds, up to 5 seconds to linger' },
    { label: 'Classic equipment', value: 'Mechanical iris mounted in front of the lens, operated by hand' },
    { label: 'Post-production', value: 'Circular mask, keyframed size, 20–80 px feather' },
  ],
  variants: [
    {
      name: 'Iris out',
      text: 'The circle closes until the screen is completely black, often pausing for a beat around the final detail. Used to end a scene or the film.',
    },
    {
      name: 'Iris in',
      text: 'The circle opens out from a point, gradually revealing the whole scene. Used to open a scene, especially when moving from a private detail to a larger setting.',
    },
    {
      name: 'Static iris',
      text: 'A circle or oval vignette stays fixed around the image, isolating a detail or suggesting a view through a keyhole, binoculars or a hidden camera.',
    },
    {
      name: 'Iris wipe',
      text: 'The circle is used as a transition: the new image appears in an expanding circle over the old one, instead of passing through black.',
    },
  ],
  examples: [
    {
      film: 'The Birth of a Nation',
      year: 1915,
      director: 'D. W. Griffith',
      craft: 'Cinematography: Billy Bitzer',
      scene:
        "In the passage on Sherman's march, the frame opens from a small circle around a mother and her children huddled on a hillside, then widens to reveal the army advancing through the valley below.",
      why: "The iris moves from the intimate to the epic in a single shot: the audience meets a family's fear first, and only then sees its cause. That compositional lesson remains valuable, even though the film is harshly condemned for its racist content.",
    },
    {
      film: 'The Magnificent Ambersons',
      year: 1942,
      director: 'Orson Welles',
      craft: 'Cinematography: Stanley Cortez',
      scene: 'The outing in the snow ends as the automobile carrying the singing group drives up a distant hill, and the iris closes slowly around the car until the screen goes completely black.',
      why: "By 1942, the iris was already an outdated device. Welles uses that very obsolescence to evoke a lost time, when the Ambersons were still happy and the automobile was still a novelty. Many critics consider those few seconds among the film's most beautiful moments of nostalgia.",
    },
    {
      film: 'Shoot the Piano Player',
      year: 1960,
      director: 'François Truffaut',
      scene:
        'A gangster swears that if he is lying, may his mother drop dead on the spot. Truffaut immediately inserts a shot inside a silent-style iris: an old woman clutches her chest and keels over.',
      why: 'The iris turns an empty oath into a visual joke, and in doing so expresses the spirit of the [[french-new-wave|New Wave]]: the freedom to mix tones and play with the old grammar of cinema in the middle of a crime film.',
    },
    {
      film: 'The Wild Child',
      year: 1970,
      director: 'François Truffaut',
      craft: 'Cinematography: Néstor Almendros',
      scene: 'A black-and-white film about a feral boy raised by Dr. Itard around 1800. The film opens with an iris around a peasant woman in the forest, and many scenes open or close with an iris.',
      why: "Truffaut and Almendros deliberately borrowed the grammar of silent film, especially Griffith's, to create historical distance; Almendros used a real antique iris. The iris emphasizes small details in place of close-ups and gives the story a calm, observational gaze.",
    },
    {
      film: 'La La Land',
      year: 2016,
      director: 'Damien Chazelle',
      craft: 'Cinematography: Linus Sandgren',
      scene:
        'Mia and Sebastian sneak into the Griffith Observatory, float up into the starry sky of the planetarium dome in a dreamy dance, then kiss. Right after the kiss, the image closes with an iris shrinking into black, like the ending of a classic musical.',
      why: 'Chazelle borrows the grammar of Hollywood musicals from the 1930s to the 1950s to close the most dreamlike chapter of the romance. The iris marks that moment as a film within the film, perfect and already over, before the story moves on to the everyday collisions of career and ambition.',
    },
  ],
  history:
    'The iris has mechanical origins. In the silent era, many cameras had an iris mounted in front of the lens, built like the aperture diaphragm inside the lens but larger. The operator closed or opened it by hand during the take, creating a black circle with a soft edge. The technique was common in the 1910s and 1920s, when filmmakers needed many ways to show the audience where to look. D. W. Griffith and cinematographer Billy Bitzer used the iris heavily in The Birth of a Nation (1915), both to open and close scenes and to isolate details within wide frames.\n\nWhen sound arrived in the late 1920s, the iris almost disappeared from live-action film: the new grammar favored straight cuts, dissolves and fades, and the iris was seen as a mark of the silent era. It lived on in animation: Disney shorts often opened with an iris in and ended with an iris out, while Warner Bros. cartoons such as the Road Runner series used it as a nod to silent film.\n\nFrom then on, the iris existed mainly as a quotation. [[orson-welles|Orson Welles]] used it to evoke nostalgia in The Magnificent Ambersons (1942). [[french-new-wave|New Wave]] directors, who loved classic cinema, brought it back: Truffaut played with the iris in Shoot the Piano Player (1960), then used it in earnest in The Wild Child (1970) with [[nestor-almendros|Néstor Almendros]]. The Sting (1973) used the iris to re-create the atmosphere of the 1930s. Today an iris is easy to make with a mask in editing software, but it still carries a sense of homage, nostalgia or comedy.',
  milestones: [
    { year: '1910s', text: 'The iris mounted in front of the lens becomes a familiar silent-film tool for opening and closing scenes and emphasizing details.' },
    { year: '1915', text: 'The Birth of a Nation uses an iris to open from a small family to a panorama of the army.' },
    { year: 'Late 1920s', text: 'Sound arrives, and the iris almost disappears from live-action film but lives on in animation.' },
    { year: '1942', text: 'The Magnificent Ambersons uses an iris out as a deliberate image of nostalgia.' },
    { year: '1970', text: 'Truffaut and Néstor Almendros use an antique iris for The Wild Child to re-create the grammar of silent film.' },
    { year: '1998', text: 'The Truman Show uses a static iris vignette to simulate footage from surveillance cameras.' },
  ],
  artistry:
    'The iris is one of the rare devices whose meaning has changed completely over time. In the silent era, it was ordinary grammar, a neutral form of emphasis like underlining a word. Today, the same black circle always comes in quotation marks: it says “this is old cinema” and brings with it nostalgia, innocence or a smile. The best users of the iris understand that second layer of meaning and exploit it: Welles to mourn a bygone era, Truffaut to joke and pay homage at once, Peter Weir to turn it into a surveilling eye.\n\nThe limitation of the iris lies in that same layer of meaning. It is very hard to use an iris without being read as self-conscious or ironic, so it has almost no place in realist films. An iris made hastily in software, with a sharp edge and an off-center target, often looks like a decorative effect. But placed in the right spot, a circle closing on a final detail can still be the gentlest full stop cinema has ever had.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 1, cost: 1 },
  moods: ['nostalgia', 'comedy', 'revelation'],
  related: [
    { id: 'wipe', note: 'The iris is a circular wipe; the difference is that it has a center and usually passes through black instead of joining the two images directly.' },
    { id: 'fade', note: 'Both darken the frame to end a scene, but a fade darkens evenly, while an iris draws attention to a single point before going out.' },
    { id: 'close-up', note: "The static iris was the silent era's way of isolating a detail, doing a job close to that of a close-up without changing the shot size." },
    { id: 'frame-within-frame', note: 'A static iris creates a frame within the frame, suggesting a keyhole, binoculars or a surveillance camera.' },
    { id: 'insert-shot', note: 'An insert cuts away entirely to the detail; an iris keeps the detail within the original frame and masks the rest.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'The terms iris in and iris out, with silent-film examples.' },
    { title: 'The Complete Film Dictionary', author: 'Ira Konigsberg', kind: 'book' },
    { title: 'Iris shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Iris_shot' },
  ],
} satisfies Technique;
