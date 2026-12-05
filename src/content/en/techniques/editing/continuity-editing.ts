import type { Technique } from '../../../types';

export default {
  id: 'continuity-editing',
  category: 'editing',
  name: 'Continuity Editing',
  nameVi: 'Dựng liên tục',
  aliases: ['Invisible editing', 'Classical continuity', 'Découpage classique'],
  tagline: 'A system of conventions that makes hundreds of separately shot pieces of film look like one seamless, clear, easy-to-follow stream of action.',
  definition:
    'Continuity editing is a system of editing rules designed to keep space, time and cause-and-effect clear to the audience, even though a scene is assembled from many shots filmed at many different times. Its main tools include: the establishing shot that sets up the space, the [[180-degree-rule|180-degree rule]] that keeps eyelines and screen direction consistent, the [[eyeline-match|eyeline match]], shot/reverse shot for dialogue, cutting on action, and a minimum 30-degree change of angle between two consecutive shots.\n\nThe goal of the system is to keep the cut from being noticed: the audience follows the story rather than the technique, which is why it is also called “invisible editing.” Unlike the [[invisible-cut|invisible cut]], which hides a join completely to create the illusion that there is no cut, continuity editing lets the cut be present but smooth. Its opposite is the tradition of Soviet montage and the jump cuts of the New Wave, where the cut is put on display to create collision.',
  purpose: [
    'Keeping the audience oriented: knowing who stands where, which way they are looking and which way they are moving, so that all attention goes to the story and the performances.',
    'Creating the illusion of continuous time: an action broken into several shots is still perceived as happening once, with nothing missing and nothing repeated.',
    "Making the cut invisible: cutting on eyelines, on action and on the audience's desire to see means they are not aware of the editor's hand.",
    'Freeing filmmakers to shoot out of sequence: because there is a shared set of rules, a director can shoot each angle on a different day and be sure they will cut together.',
    'Providing a foundation to break: once the audience is used to the conventions, a deliberate crossing of the line or a jump cut can carry strong meaning.',
  ],
  whenToUse: [
    'The default for most feature films, television dramas and commercials with a clear line of action.',
    'Dialogue scenes with several characters where it must stay clear who is speaking to whom.',
    'Action, chase and fight scenes: the more chaotic the space, the more screen direction rules are needed.',
    'When shooting fast with a small crew: the rules help the coverage cut together without much trial and error.',
    'Not mandatory when the film wants the audience disoriented or aware of form: that is the moment to break the rules on purpose.',
  ],
  howTo: [
    "In pre-production, draw a floor plan for each scene: the characters' positions, the axis of action, and every camera position on one side of that axis. Mark the direction in which each character enters and exits frame.",
    'Shoot coverage in order: a master shot covering the whole action, then mediums and close-ups of each character from the same side of the line, keeping camera height and focal length similar for the reverse angles (for example, the same 50mm at the same eye level).',
    'Maintain continuity on set: the script supervisor records prop positions, which hand holds the glass, on which line someone stands up, so that repeated takes match each other.',
    'In the edit, open the scene with a wide shot or a detail that clearly leads into the space, then move gradually into close-ups as emotion rises; return to a wide shot when a character moves, exits or enters.',
    'Cut on motivation: cut when a character looks offscreen to what they see; cut in the middle of an action (standing up, opening a door) and fine-tune 1–3 frames at the join so the movement feels continuous.',
    'When you need to cross the line, show the audience the process: move the camera across the axis within a shot, insert a neutral shot looking down the axis, or cut back to a wide shot to re-establish the space.',
    'Test the cut on someone who has not read the script: ask them who is standing where and who is running in which direction. Wherever they get confused is where the system has broken.',
  ],
  pitfalls: [
    'Accidentally crossing the line makes characters suddenly switch sides, so two people talking appear to look in the same direction; draw the axis on a diagram before shooting.',
    "Continuity errors in props, costumes or the water level in a glass between takes; rely on the script supervisor's notes and set photos.",
    'Cutting between two shots of the same size with less than 30 degrees of angle change creates a jolt that looks like a mistake; change the shot size or the angle decisively.',
    'Being too faithful to the rules makes a film correct but lifeless, with every scene cut from the same mold; prioritize emotion and story, with spatial continuity coming after.',
    'Cutting so fast in action scenes that orientation is lost even though every join is technically correct; keep wide shots as landmarks for orientation.',
  ],
  specs: [
    { label: 'Minimum angle change', value: '30 degrees, or a full change of shot size' },
    { label: 'Axis of action', value: 'Every camera position on one side of the 180-degree line' },
    { label: 'Cutting on action', value: 'Fine-tune 1–3 frames at the join so the movement flows' },
    { label: 'Average shot length', value: 'Hollywood 1930–1960 about 8–11 seconds; after 2000 about 3–6 seconds' },
    { label: 'Minimum coverage', value: 'Master, a medium and a close-up for each character, a few inserts' },
  ],
  variants: [
    {
      name: 'Classical continuity',
      text: 'The Hollywood style of roughly 1917–1960: open with a wide shot, move gradually into close-ups, shot/reverse shot for dialogue, long average shot lengths, little camera movement.',
    },
    {
      name: 'Intensified continuity',
      text: "David Bordwell's term for contemporary American cinema: faster cutting, more close-ups, long lenses, constant camera movement, but with the old spatial rules still in place.",
    },
    {
      name: 'Deliberate violation of continuity',
      text: "Line crossings, jump cuts and mismatched space used systematically to create meaning, like Ozu's 360-degree space or Godard's jump cuts. It only works because the audience is already used to the original conventions.",
    },
  ],
  examples: [
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Editing: Owen Marks',
      scene:
        "Ilsa walks into Rick's café and recognizes Sam at the piano. The scene moves from a wide shot of the crowded café to a medium shot of Ilsa and Sam, then to increasingly tight shot/reverse shots as she asks him to play the old song, until Rick strides over and sees her.",
      why: "Not a single cut draws attention, yet each one brings the audience closer to the emotion. This is a model of classical continuity editing: clear space, matched eyelines, and a cutting rhythm that follows the characters' feelings.",
    },
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      craft: 'Editing: Akira Kurosawa',
      scene:
        'Before the battle, Kambei uses a map of the village to work out the directions from which the bandits might attack. In the battle in the rain at the end of the film, even as dozens of men and horses crash into each other in chaos, the audience still knows exactly where the fighting is taking place.',
      why: 'Kurosawa builds the space for the audience first, then keeps screen direction consistent. As a result, the most chaotic scene in the film remains readable, and this battle is often held up against modern action films that cut fast and confusingly.',
    },
    {
      film: 'North by Northwest',
      year: 1959,
      director: 'Alfred Hitchcock',
      craft: 'Editing: George Tomasini',
      scene:
        'Roger Thornhill waits by an empty road in the middle of farmland. Hitchcock alternates between Thornhill looking and what he sees: passing traffic, a man across the road, a crop-dusting plane, until the plane dives in to attack.',
      why: 'The repeated chain of eyeline matches and point-of-view shots builds a vast space whose every direction the audience understands. When danger arrives, the audience is already standing exactly where Thornhill stands, with nowhere to hide.',
    },
    {
      film: 'Raiders of the Lost Ark',
      year: 1981,
      director: 'Steven Spielberg',
      craft: 'Editing: Michael Kahn',
      scene: 'The opening sequence in the South American temple: Indy takes the golden idol and runs back toward the entrance as the corridor collapses and a giant boulder rolls after him.',
      why: 'The directions in which Indy and the boulder are moving stay clear across the shots, so the audience always knows where the exit is and where the danger is. That spatial clarity allows fast cutting that stays suspenseful rather than confusing.',
    },
    {
      film: 'The Social Network',
      year: 2010,
      director: 'David Fincher',
      craft: 'Editing: Kirk Baxter, Angus Wall',
      scene:
        'The opening scene: Mark and Erica talk in a noisy bar until she breaks up with him. The whole scene consists almost entirely of shot/reverse shot between the two, with rapid-fire dialogue and cuts landing right on the rhythm of the exchange.',
      why: 'The classic shot/reverse shot convention is pushed to a modern tempo: short shots, line after line, but the eyelines and positions of the two never get confused. The audience keeps up with every exchange and feels the distance between the two growing.',
    },
  ],
  history:
    'The continuity system took shape gradually between about 1907 and 1917, as American films moved from single-shot scenes to longer, multi-scene stories. D. W. Griffith at Biograph, along with many other directors, experimented with cutting on eyelines, cross-cutting between two lines of action, and cutting in to close-ups within a scene. By the late 1910s these conventions had become the norm, solid enough for the studios to work on an assembly line: shooting script, coverage, and editors cutting by shared rules.\n\nDavid Bordwell, Janet Staiger and Kristin Thompson, in The Classical Hollywood Cinema (1985), describe it as the central stylistic system of [[classical-hollywood|classical Hollywood]], lasting from about 1917 to 1960. Sound added the demand for synchronized dialogue, making shot/reverse shot the most common way to cut a conversation.\n\nAs early as the 1920s, [[soviet-montage|Soviet]] filmmakers proposed the opposite path: the cut as collision. Yasujiro Ozu built his own spatial system, frequently crossing the line while remaining coherent. The [[french-new-wave|French New Wave]] openly broke the conventions with the jump cuts of Breathless (1960). Even so, continuity editing has never lost its central place in popular cinema.\n\nBordwell observed that from the 1960s a variant emerged that he called “intensified continuity”: faster cutting, more close-ups, long lenses and more camera movement, but with the spatial rules unchanged. Some action films of the 2000s were criticized for cutting so fast that orientation was lost, showing the limits of the system when pushed too far.',
  milestones: [
    { year: '1907–1913', text: 'Griffith and other American directors experiment with eyeline cuts, cross-cutting and cutting in to close-ups within a scene.' },
    { year: 'c. 1917', text: 'The basic continuity conventions stabilize in American film, the usual marker for the start of classical Hollywood.' },
    { year: 'Late 1920s', text: 'Sound makes shot/reverse shot the standard way to cut dialogue.' },
    { year: '1960', text: 'Breathless openly breaks the conventions with jump cuts, opening a tradition of self-conscious editing.' },
    { year: '1985', text: "Bordwell, Staiger and Thompson's The Classical Hollywood Cinema systematizes the theory of continuity editing." },
    { year: '2002', text: 'Bordwell names intensified continuity, the fast-cut, close-up-heavy style of contemporary American film.' },
  ],
  artistry:
    "Continuity editing is cinema's greatest collective achievement: a grammar that almost every audience in the world can read without being taught. Its strength is its modesty: it steps back so that performance, story and emotion can take the stage. The best editors within this system do not follow it mechanically but understand what the rules serve. [[walter-murch|Walter Murch]] puts spatial continuity at the bottom of his list of priorities, after emotion, story and rhythm: a cut that crosses the line but is emotionally right is still better than a cut that respects the line but feels nothing.\n\nSome theorists of the 1970s criticized continuity editing for that very invisibility: it hides the filmmaker's hand, making a constructed way of seeing look natural. Godard, Ozu and the Soviet filmmakers showed that there are other ways of organizing space and time. But even those who break the rules need them to exist: a line crossing only shocks because the audience is used to the line.",
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['realism', 'objectivity', 'elegance', 'tension'],
  related: [
    { id: '180-degree-rule', note: 'The foundational rule of the system: keep every camera position on one side of the axis so eyelines and screen direction stay consistent.' },
    { id: 'eyeline-match', note: 'A tool for connecting space: cut from a person looking to what they see, matching the direction of the gaze.' },
    { id: 'shot-reverse-shot', note: 'The standard way continuity editing cuts dialogue, alternating two camera angles mirrored across the axis.' },
    { id: 'cutting-on-action', note: 'A technique for hiding the join within movement, so time feels continuous between two shots.' },
    { id: '30-degree-rule', note: 'The rule for avoiding unintended jump cuts: two consecutive shots must differ enough in angle or shot size.' },
    { id: 'jump-cut', note: 'The opposite: the jump cut deliberately breaks the continuity that continuity editing protects.' },
    { id: 'invisible-cut', note: 'Easily confused because both are called invisible: the invisible cut erases the cut completely, continuity editing only makes it smooth.' },
  ],
  references: [
    {
      title: 'The Classical Hollywood Cinema',
      author: 'David Bordwell, Janet Staiger, Kristin Thompson',
      year: 1985,
      kind: 'book',
      note: 'The foundational study of how the continuity system took shape.',
    },
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book', note: 'Six criteria for a good cut, placing emotion above spatial continuity.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Continuity editing', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Continuity_editing' },
  ],
} satisfies Technique;
