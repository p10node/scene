import type { Technique } from '../../../types';

export default {
  id: 'axial-cut',
  category: 'editing',
  name: 'Axial Cut',
  nameVi: 'Cắt dọc trục',
  aliases: ['Punch-in', 'Axial cut-in'],
  tagline: 'The camera does not change direction; it simply jumps straight closer or farther along the same line of sight, like a zoom with its middle cut out.',
  definition:
    'An axial cut is a cut between two shots that lie on the same lens axis: the camera keeps its direction of view and only changes its distance from the subject or its focal length. On screen, the subject suddenly grows larger (cut-in, punch-in) or smaller (cut-out) while the direction of view stays almost the same, like a [[dolly-in]] or a zoom with its middle section removed.\n\nBecause the angle does not change, an axial cut is only acceptable under the [[30-degree-rule|30-degree rule]] when the shot size changes enough, usually by two steps or more; if the difference is too small, it becomes a [[jump-cut]]. Done quickly and in succession, it lands like an exclamation mark; used gently, it is a more economical way than a dolly to move closer to the subject. It differs from an ordinary cut-in to a close-up, which usually comes with a change of camera angle.',
  purpose: [
    "Sudden emphasis: the straight jump into a face or an object is like a visual shout, forcing the audience's immediate attention.",
    "Re-creating the shock of perception: two or three cuts in quick succession into a detail simulate a character's gaze freezing, looking harder, not believing what they see.",
    'Keeping orientation while changing shot size: because the direction of view does not change, the audience does not have to reorient, which makes it well suited to introducing a place from far to near.',
    'Saving narrative time: in place of a slow push-in, an axial cut takes the audience from a wide shot to a detail in a few seconds, creating a decisive rhythm.',
    "Creating comedy: comedies use the straight jump into a character's face to punctuate a foolish reaction.",
  ],
  whenToUse: [
    'Moments of horrifying or surprising discovery that call for a visual shock.',
    'Introducing a place or a character from far to near when you do not want to use a dolly or a zoom.',
    'Building tension gradually while a character stands still waiting or watching, through increasingly tight cuts.',
    'Comedies or films with a sharp editing rhythm that need short accents.',
    'Avoid it when the difference in shot size is small: jumping from a medium close-up to a slightly tighter close-up on the same axis will read as a jump cut error.',
  ],
  howTo: [
    'Put the camera on a tripod or a dolly with marked positions, establish the lens axis toward the subject, and keep the same height and tilt for every shot in the series.',
    'Choose a large enough step: at least two shot sizes, for example wide to medium, medium to close-up, close-up to extreme close-up. From one camera position you can change focal length 24mm → 50mm → 100mm; for more consistent perspective, move the camera closer along the axis with the same focal length.',
    "Keep the subject in the same place in the frame, usually near the center, across the shots so the audience's eye does not have to search again after each cut.",
    'If the subject is moving, match the pose at the cut point as when cutting on action; if the subject is still, the axial cut is all the clearer and sharper.',
    'In the edit, decide the rhythm: a rapid series of jumps at 6–12 frames per shot for shock; 2–4 seconds per shot for an unhurried approach. If you shoot at high resolution (6K, 8K), you can crop in during post to create a punch-in, but limit the enlargement to about 1.5x.',
    'Sound: let the series of cuts play over a continuous ambience with no music to make the jumps colder; or have each cut coincide with an accent in the music.',
  ],
  pitfalls: [
    'Too small a step: two nearly identical frames create an unintended jump cut. Increase the difference in shot size or change the angle as well.',
    'Mismatched camera height or direction between shots makes the subject jump to another place in the frame; mark the axis and check with an overlay on the monitor.',
    'A digital punch-in cropped too deep breaks up the image and loses sharpness; shoot at sufficient resolution or change lenses.',
    'Overuse: rapid axial cuts for every moment lose their emphasis, like writing an entire paragraph in capital letters.',
  ],
  specs: [
    { label: 'Shot size step', value: 'At least two steps, for example wide → medium → close-up' },
    { label: 'Focal lengths, one position', value: 'For example 24mm → 50mm → 100mm' },
    { label: 'Shock series rhythm', value: '6–12 frames per shot' },
    { label: 'Digital crop', value: 'No more than about 1.5x to keep the image sharp' },
    { label: 'Camera angle', value: 'Keep the same direction, height and tilt' },
  ],
  variants: [
    {
      name: 'Axial cut-in',
      text: 'A jump closer along the same axis. The most common form, used for emphasis and discovery.',
    },
    {
      name: 'Axial cut-out',
      text: 'A jump back along the same axis, suddenly revealing the setting around the subject. Suited to a reveal or to the feeling of a character left small and alone.',
    },
    {
      name: 'Rapid jump series',
      text: 'Two or three axial cuts in a row, each very short, as in Frankenstein and The Birds. It delivers the shock beat by beat.',
    },
    {
      name: 'Digital punch-in',
      text: 'Cropping into a high-resolution image in post instead of shooting a new shot. Common in interviews, vlogs and documentaries to emphasize a line or cover a dialogue edit.',
    },
  ],
  examples: [
    {
      film: 'Frankenstein',
      year: 1931,
      director: 'James Whale',
      scene:
        "When the monster first appears, it backs through a doorway and then slowly turns its face toward the camera. Whale cuts twice in succession along the axis, from a medium shot to a close-up and then an extreme close-up of Boris Karloff's face.",
      why: "The audience is not prepared by a slow push-in; the monster's face simply crashes into them in two beats. The first appearance becomes a staged shock, and the audience is forced to confront that face with no way out.",
    },
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Editing: Akira Kurosawa',
      scene:
        'When the villagers go to the water mill to seek the advice of the village elder, Kurosawa cuts from a wide shot of the mill by the river to a closer shot of the turning waterwheel, then closer still.',
      why: 'The three shots on the same axis take the audience into the space quickly and decisively, while firmly linking the image of the waterwheel to the elder. Kurosawa uses axial cuts most densely in the first part of the film to introduce the village and its characters.',
    },
    {
      film: 'The Birds',
      year: 1963,
      director: 'Alfred Hitchcock',
      craft: 'Editing: George Tomasini',
      scene:
        "Lydia goes to a neighbor's farm, walks into the ravaged bedroom and finds the body of the farmer Dan Fawcett on the floor. Hitchcock cuts twice in succession straight into his face, each time closer, until the two eye sockets pecked out by birds are plainly visible.",
      why: "The two rapid jumps without music simulate Lydia's gaze freezing. The audience is pulled close to the horror faster than they can look away, and the silence makes the shock even colder.",
    },
    {
      film: 'Jaws',
      year: 1975,
      director: 'Steven Spielberg',
      craft: 'Editing: Verna Fields',
      scene: 'Chief Brody sits on a crowded beach, straining to watch the sea. Each time someone walks past and covers the frame, the next shot of Brody is tighter, from a medium shot to a close-up.',
      why: "The nearly axial moves inward are hidden behind passersby, so the audience does not see the joins and only feels the distance to Brody's anxiety steadily shrinking. This advancing series builds the tension for the dolly zoom at the end of the scene.",
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      director: 'Quentin Tarantino',
      scene:
        "At the premiere in Shosanna's cinema, the Nazi elite watch Nation's Pride, a black-and-white propaganda film about the sniper Fredrick Zoller single-handedly killing scores of American soldiers. The film within the film, directed by Eli Roth, borrows directly from the Odessa Steps: a pram rolling away, an American soldier shot in the eye, and axial cut-ins following one another as in a Soviet film.",
      why: "David Bordwell called it a Nazified pastiche of Eisenstein, using even Soviet-style axial cut-ins to create dynamism. The grammar of revolutionary editing is placed in the hands of the opposing side's propaganda machine, showing that the axial cut still carries a historical imprint clear enough for film-literate viewers to recognize it as a quotation.",
    },
  ],
  history:
    "The axial cut is one of cinema's earliest ways of changing shot size. In the silent era, when cameras were heavy and hard to move during a take, moving the camera closer along the axis and then cutting was the most natural way to give the audience a better look at a detail. The technique was quite common in the 1910s and 1920s; [[soviet-montage|Soviet]] filmmakers such as Lev Kuleshov and [[sergei-eisenstein|Sergei Eisenstein]] used it to create rhythmic accents in their editing.\n\nAs Hollywood's [[continuity-editing|continuity editing]] system matured, cutting in to a close-up usually came with a change of angle to smooth the join, and the axial cut became rare, mostly reserved for deliberate shocks such as the monster's first appearance in Frankenstein (1931). Meanwhile, Japanese directors of the 1930s such as Sadao Yamanaka and Hiroshi Shimizu continued to use it regularly. [[akira-kurosawa|Akira Kurosawa]] made the axial cut a signature from his first film, Sanshiro Sugata (1943), often using it in place of a push-in or a dissolve; David Bordwell considers it one of his characteristic devices.\n\nLater, the axial cut appeared here and there in the films of Hitchcock, Spielberg, Scorsese, Brian De Palma and Dario Argento, usually for moments of discovery. Today's high-resolution cameras allow punch-ins by cropping in post, making this kind of cut popular again in online video, vlogs and interview documentaries, where it is used to emphasize a line or cover a dialogue edit.",
  milestones: [
    { year: '1910s–1920s', text: 'The axial cut is a common way of changing shot size in silent film, when cameras are still hard to move.' },
    { year: '1931', text: "Frankenstein introduces the monster with two successive axial cuts into Boris Karloff's face." },
    { year: '1943', text: 'Kurosawa uses axial cuts in his first film, Sanshiro Sugata, beginning a stylistic signature.' },
    { year: '1954', text: 'Seven Samurai uses a series of axial cuts to introduce the village and the water mill.' },
    { year: '1963', text: "The Birds uses two rapid jump cuts for the discovery of the farmer's body." },
    { year: '2010s', text: 'Cameras of 4K and above popularize cropped punch-ins in online video and documentaries.' },
  ],
  artistry:
    'The axial cut is the most candid cut about its intentions: it does not change the point of view or pretend to be a new observer; it simply says “look closely at this.” That gives it a rare power of emphasis. The series of cuts in The Birds is often cited as the classic example of using editing to re-create perception: the human eye does not zoom smoothly; it freezes and focuses in beats, and the axial cut imitates exactly that rhythm.\n\nIn Kurosawa, the axial cut has a different quality: decisive and economical, taking the audience into a space without the need for a slow push-in. The limitation of the technique lies in its fragile boundary with the jump cut. If the difference in shot size is insufficient or the device is used too densely, the cut will read as an error or as a social media video trick. The digital punch-in used indiscriminately in vlogs has led many viewers to see it as a habit for hiding edits rather than an artistic choice.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 2, cost: 1 },
  moods: ['revelation', 'dread', 'tension', 'energy'],
  related: [
    { id: 'jump-cut', note: 'The closest boundary: an axial cut with too small a difference in shot size becomes a jump cut.' },
    { id: '30-degree-rule', note: 'An axial cut does not change the angle, so it is only acceptable under this rule when the shot size changes clearly.' },
    { id: 'dolly-in', note: 'Both bring the audience closer along the axis, but a dolly-in moves continuously while an axial cut jumps.' },
    { id: 'crash-zoom', note: 'Both create a sudden accent; a crash zoom does it within a single shot, an axial cut does it with a cut.' },
    { id: 'zoom', note: 'An axial cut between two focal lengths from the same camera position resembles a zoom with its middle section removed.' },
    { id: 'insert-shot', note: 'An insert cuts to a detail, usually from a different angle; an axial cut keeps the same direction of view.' },
  ],
  references: [
    {
      title: 'Kurosawa’s early spring',
      author: 'David Bordwell',
      year: 2009,
      kind: 'article',
      note: "A post on the blog Observations on Film Art discussing the axial cut in Kurosawa's early films.",
    },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Axial cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Axial_cut' },
  ],
} satisfies Technique;
