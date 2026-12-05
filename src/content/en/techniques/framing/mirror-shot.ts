import type { Technique } from '../../../types';

export default {
  id: 'mirror-shot',
  category: 'framing',
  name: 'Mirror Shot',
  nameVi: 'Cảnh qua gương',
  aliases: ['Reflection shot', 'Mirror framing'],
  tagline: 'A character appears in a mirror, a window or a pool of water: one frame holds both the real person and their image.',
  definition:
    "A mirror shot is a frame in which a character, or part of the space, is seen through a reflection in a mirror, a pane of glass, the surface of water, a switched-off screen or any shiny surface. Sometimes the frame holds only the reflection; sometimes the real person and their image appear together, forming two versions of one character in a single frame. A mirror also makes it possible to see what is behind the camera or outside the frame without cutting.\n\nThe mirror shot is a form of [[frame-within-frame]], but the secondary frame does not open onto a new space; it doubles the existing one. It differs from the [[point-of-view|point-of-view shot]]: a character looking in a mirror is not seeing through the audience's eyes; rather, the audience sees the character looking at themselves. When a character talks to their own reflection, their gaze usually falls close to the lens, a close relative of [[direct-address]].",
  purpose: [
    'Exposing a divided inner self: two versions of one person in the same frame suggest a fractured identity, an alter ego, the person the character wants to become or fears becoming.',
    'Self-examination: a character looking into a mirror is a moment of self-assessment, preparation, rehearsal, or no longer recognizing oneself.',
    'Expanding space: a mirror reveals the door behind a character, someone walking in, a hidden object, creating surprise or revelation without a cut.',
    "Creating unease: a reflection that doesn't match, that shatters or multiplies endlessly makes the film's world feel untrustworthy.",
    'Speaking about vanity and the gaze: mirrors are tied to makeup and self-admiration, to being looked at and seeing oneself as an object.',
  ],
  whenToUse: [
    'Moments when a character confronts themselves: a decision, a confession, an identity crisis.',
    'Preparation before a big event: putting on makeup, getting dressed, rehearsing a speech, practicing a draw.',
    'Psychological films and horror that need a double, a hallucination or something appearing behind the character.',
    'When you want two pieces of information in one frame without cutting: a character in the foreground and someone approaching behind them.',
    "Avoid using a mirror scene merely to introduce a character's appearance; that is a familiar cliché of inexperienced screenwriting.",
  ],
  howTo: [
    'Work out the angle of reflection first: the angle of incidence equals the angle of reflection, so the camera must sit off the axis perpendicular to the mirror to avoid seeing itself. Standing 20–40 degrees off that axis is a starting point.',
    'Diagram camera, actor and mirror on paper or in a previsualization app; tilting or rotating the mirror a few degrees is often easier than moving the camera.',
    'Focus on the total distance the light travels: with the camera 1 m from the mirror and the actor 1.5 m from it, set focus at about 2.5 m, not at the mirror surface.',
    'Hide the giveaways: the operator wears black, black cloth or flags surround the camera, the tally light is covered; with large mirrors, check the reflections at the edges of the frame too.',
    "Fake mirror: remove the glass and have a double mimic the actor's movements on the other side of the frame, or build two symmetrical halves of a room; this is the classic way to put the camera dead-on to the “mirror.”",
    'A beam splitter lets you shoot through the mirror; when there is no other way, digital effects remove the camera and crew from the reflection in post.',
    'Low-budget option: use glass doors, glossy tabletops, puddles, a switched-off phone screen; dimmer reflective surfaces hide the camera more easily than a real mirror.',
  ],
  pitfalls: [
    'The camera, lights or operator showing in the mirror. Check the frame at every position the actor passes through, not just the final mark.',
    'Losing focus by focusing on the mirror surface instead of the distance to the reflection.',
    'The left-right reversal of the image breaks continuity details such as printed text, hair parting or the hand holding a prop.',
    'Using the mirror as an overly obvious metaphor: a conflicted character gazing into a broken mirror has become a cliché.',
  ],
  specs: [
    { label: 'Camera angle to mirror', value: '20–40 degrees off the perpendicular axis' },
    { label: 'Focus distance', value: 'Camera to mirror plus mirror to subject' },
    { label: 'Equipment', value: 'Black cloth, flags, an adjustable mirror; optionally a beam splitter' },
    { label: 'Post-production', value: 'Remove camera and crew from the reflection when needed' },
  ],
  variants: [
    {
      name: 'Looking in the mirror',
      text: 'The character looks into a mirror, usually in close-up or medium close-up, with the reflection as the main subject. The most common form.',
    },
    {
      name: 'Person and reflection',
      text: 'The real person and their reflection share the frame, emphasizing the doubling and the distance between the two versions.',
    },
    {
      name: 'Revealing mirror',
      text: 'The mirror shows something behind the character or outside the frame, creating surprise within the same shot.',
    },
    {
      name: 'Hall of mirrors',
      text: 'Multiple mirrors reflect one another, multiplying the image countless times and suggesting a labyrinth and disorientation.',
    },
    {
      name: 'Fake mirror',
      text: 'There is no real mirror; a double or a symmetrical set creates the illusion of a reflection, allowing the camera to face it head-on.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland',
      scene: 'After Susan leaves, the aging Kane walks down a corridor at Xanadu between two facing mirrors; his image multiplies into an endless line receding into darkness.',
      why: 'All Kane has left are versions of himself. The infinite yet empty image reflects the question running through the film: no one, not even Kane, can grasp who he really is.',
    },
    {
      film: 'The Lady from Shanghai',
      year: 1947,
      director: 'Orson Welles',
      craft: 'Cinematography: Charles Lawton Jr.',
      scene:
        'The climax in the funhouse hall of mirrors: Elsa and her husband, Arthur Bannister, shoot at each other among dozens of reflections, each bullet shattering a pane of mirror, while Michael is caught in the middle.',
      why: "No one can tell which is the real person and which is the image, exactly like the film's whole story of deception. When all the mirrors are shattered, the masks shatter with them.",
    },
    {
      film: 'Cléo from 5 to 7',
      year: 1962,
      director: 'Agnès Varda',
      craft: 'Cinematography: Jean Rabier',
      scene: 'The singer Cléo, waiting for the results of a medical test, walks through Paris and keeps checking herself in mirrors: in a hat shop, in a café, in her own apartment.',
      why: 'The mirror is where Cléo confirms that she is a beautiful image for others to admire. As her fear of death grows, she begins to turn away from the mirror to look at the world, and the film measures that journey through those very glances in the mirror.',
    },
    {
      film: 'Taxi Driver',
      year: 1976,
      director: 'Martin Scorsese',
      craft: 'Cinematography: Michael Chapman',
      scene:
        'Travis Bickle stands alone in his apartment, practicing drawing the gun hidden in his sleeve in front of a mirror and picking a fight with his own reflection as if with an imaginary enemy.',
      why: "Travis's only opponent is himself. The mirror shows a lonely man building a new, dangerous self, and the audience sees both versions at once.",
    },
    {
      film: 'Contact',
      year: 1997,
      director: 'Robert Zemeckis',
      craft: 'Cinematography: Don Burgess',
      scene:
        'Young Ellie sees her father collapse and runs up the stairs to the medicine cabinet. The camera runs with her in one unbroken move, and only at the end of the shot is it revealed that everything has been seen through the mirror on the cabinet door.',
      why: "The unbroken shot stretches out a child's few seconds of panic, and the image in the mirror closes the moment Ellie loses her father. Digital effects make possible a move that a real mirror never would.",
    },
    {
      film: 'Black Swan',
      year: 2010,
      director: 'Darren Aronofsky',
      craft: 'Cinematography: Matthew Libatique',
      scene:
        "Nina rehearses in a mirrored studio and sits before the dressing-room mirror; gradually her reflection begins to move out of sync with her, lagging behind or doing things she doesn't do.",
      why: "Mirrors are a dancer's everyday tool, so the film needs no excuse to place them everywhere. When the reflection separates from the real person, the audience sees Nina's identity fracturing before she realizes it.",
    },
  ],
  history:
    "Mirrors appeared in European painting long before cinema as a way to expand space and embed additional meaning: the convex mirror in Jan van Eyck's The Arnolfini Portrait (1434) reflects people standing outside the picture, and Velázquez's Las Meninas (1656) places the king and queen in the mirror at the back of the room. Cinema inherited both functions.\n\nGerman silent cinema linked mirrors to the double early on: in The Student of Prague (1913), the student sells his reflection and the image steps out to lead a life of its own, a theme that [[german-expressionism|German Expressionism]] continued to explore. Comedy, meanwhile, knew how to use a mirror without a mirror: the mimicry routine through an empty mirror frame in the Marx Brothers' Duck Soup (1933) is the classic example of the fake mirror.\n\n[[orson-welles|Orson Welles]] raised the mirror shot to the level of symbol with the endless row of mirrors in Citizen Kane (1941) and the shootout in the hall of mirrors in The Lady from Shanghai (1947). From the 1970s, the mirror became the place where lonely characters rebuild themselves, like [[martin-scorsese|Scorsese]]'s Travis Bickle. From the late 1990s, digital effects, with shots like the one in Contact (1997), gradually erased the physical limits of the mirror: the camera can face it head-on or pass through it, and the reflection can act independently, as in Black Swan (2010).",
  milestones: [
    { year: '1913', text: 'The Student of Prague turns a reflection into a double with a life of its own.' },
    { year: '1933', text: 'Duck Soup stages the classic fake-mirror routine, with no mirror anywhere in the frame.' },
    { year: '1941', text: 'Citizen Kane multiplies Kane endlessly between two facing mirrors at Xanadu.' },
    { year: '1947', text: 'The Lady from Shanghai ends with a shootout in a hall of mirrors.' },
    { year: '1976', text: 'Taxi Driver has Travis Bickle confront himself in front of a mirror.' },
    { year: '1997', text: 'Contact uses digital effects to reveal that a long take is actually an image in a mirror.' },
    { year: '2010', text: 'Black Swan lets the reflection move independently of the character.' },
  ],
  artistry:
    'The mirror is one of the rare props that carries meaning in its very construction: it doubles, it reverses, and it shows what we cannot look at directly. That makes the mirror shot the most powerful shortcut for speaking about identity, self-consciousness and duality without words. The best practitioners, such as Welles and Varda, turn the mirror into the structure of an entire film rather than a single moment, and let each glance in the mirror reveal something new about the character.\n\nPrecisely because it comes loaded with meaning, the mirror is also one of the easiest devices to turn into cliché. A character in crisis staring into a mirror, the mirror shattering as the identity shatters, a ghost appearing behind someone as the medicine cabinet door closes: these images recur so often that audiences see them coming. The mirror shot is most valuable when it both means something and solves a staging problem, such as putting two people in one frame or opening up the space behind a character, rather than simply announcing a metaphor.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 3, cost: 2 },
  moods: ['unease', 'subjectivity', 'mystery', 'isolation', 'revelation'],
  related: [
    { id: 'frame-within-frame', note: 'A mirror is a secondary frame, but it doubles the existing space instead of opening a new one.' },
    { id: 'point-of-view', note: 'Easily confused: a mirror shot shows the character looking at themselves, not what the character sees.' },
    { id: 'direct-address', note: "Talking to a mirror often brings the actor's gaze close to the lens, near to looking straight at the audience." },
    { id: 'superimposition', note: 'A reflection on clear glass layers two images directly in camera, like a natural superimposition.' },
    { id: 'single-shot', note: 'A mirror scene turns a one-person frame into two versions of the same character.' },
    { id: 'deep-focus', note: 'Mirrors and deep focus both help put several layers of information into one frame without cutting.' },
  ],
  references: [
    { title: 'Cinematic Storytelling', author: 'Jennifer Van Sijll', year: 2005, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Lady from Shanghai', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/The_Lady_from_Shanghai', note: 'The film with the famous hall-of-mirrors shootout.' },
  ],
} satisfies Technique;
