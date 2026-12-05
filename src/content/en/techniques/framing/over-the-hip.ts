import type { Technique } from '../../../types';

export default {
  id: 'over-the-hip',
  category: 'framing',
  name: 'Over-the-Hip Shot',
  nameVi: 'Cảnh qua hông',
  abbr: 'OTH',
  aliases: ['OTH', 'Over the hip', 'Holster shot'],
  tagline: "The camera drops to belt level and uses one person's hip and hand as foreground to look at someone farther away.",
  definition:
    'The over-the-hip shot is the lower cousin of the [[over-the-shoulder]] shot: the camera sits behind or beside a character at hip height, so their midsection, the hip, the belt, a hanging arm or a hand, fills one side of the foreground while the real subject sits in the midground or background. The foreground person loses their head and face and becomes just a mass of body.\n\nThis frame differs from [[hip-level]] in that it needs two layers: a body that acts as a frame and a subject seen past it. It tends to appear when two characters are at different heights, one standing and the other sitting, kneeling or lying down, or when the important thing sits right at the hip: a gun in its holster, a sword, a ring of keys, a clenched hand. The most familiar image is the Western gunfight, a hand hovering beside the holster in the foreground and a tiny opponent at the end of the street.',
  purpose: [
    'Pointing at the threat: bringing the weapon or the hand about to act into the foreground, larger than the person in the distance, so the audience waits for the exact moment it moves.',
    'Showing a power imbalance: the standing person is reduced to a faceless mass blocking half the frame, while the person sitting or kneeling shrinks below.',
    'Dehumanizing the foreground figure: without a face, they become a function, an authority, a danger, rather than an individual.',
    'Putting the audience at the eye level of a small child or someone seated: the adult world appears from the waist down.',
    "Preserving spatial relationships when an OTS is impossible: when two people differ too much in height, the standing person's hip becomes the natural reference point in place of the shoulder.",
  ],
  whenToUse: [
    'Confrontations with weapons at the hip: gunfights, swords being drawn, a hand reaching for a baton or handcuffs.',
    'One person standing over another who sits, kneels or lies down: interrogation, punishment, pleading, a doctor at a hospital bedside.',
    "Scenes told from the world of children or animals, where adults don't need faces.",
    'When a detail in the hand matters more than the face of the person holding it: a trembling hand, a fist, an object hidden behind the back.',
    'Not suited to intimate dialogue between equals; this frame always carries a note of imbalance or threat.',
  ],
  howTo: [
    'Decide what will sit in the foreground and why: a holster, a hand, a body blocking the way. If there is nothing at the hip worth looking at, shoot over the shoulder.',
    'Lower the camera to 0.8–1.1 m off the ground for a standing person, using baby legs, a hi-hat on a riser, or a slider on an apple box. Keep the camera level, without much tilt up or down, to avoid turning it into a low angle.',
    'Place the camera behind and off to one side of the hip by about 0.5–1 m. The hip and hand fill 1/4 to 1/3 of the frame on one side, with the distant subject in the rest.',
    'Choose the focal length to match the intent: a wide 24–35mm lens stopped down to T5.6–T8 keeps both hand and opponent sharp in the Leone manner; or a 50–85mm lens wide open blurs the foreground into a dark mass.',
    'Choreograph the hand: fingers flexing, the hand inching toward the gun butt, closing into a fist. In this frame the hand is the actor and needs its own rehearsal.',
    'Light to separate the layers: keep the foreground one to two stops darker than the subject, or add a backlit rim so the shape of the hip and hand reads clearly.',
    'Shoot the reverse for the edit: a symmetrical over-the-hip frame in a duel, or a low angle from the seated person looking up at the one standing.',
    'Low-budget option: a sandbag on a stool is enough to reach the height; the foreground person can be any crew member in the right costume, since the face never shows.',
  ],
  pitfalls: [
    'A foreground that is just a meaningless patch of fabric: with nothing worth seeing at the hip, the frame looks like a misplaced camera. Always include a detail that leads the eye: a hand, a weapon, a belt.',
    'Accidentally creating a frame that reads as sexual or comic because the camera points at the hip area. Check composition, costume and offset before rolling.',
    'The foreground blocks the subject when the actor shifts their feet; mark positions and keep a fixed gap between arm and body.',
    'Confusing it with a low angle: tilting up too much makes the distant person look imposing, the opposite of the intent to put weight in the foreground.',
  ],
  specs: [
    { label: 'Camera height', value: '0.8–1.1 m (hip height of a standing person)' },
    { label: 'Lens', value: '24–35mm for deep focus, or 50–85mm for a soft foreground' },
    { label: 'Aperture', value: 'T5.6–T8 to keep both hand and opponent sharp' },
    { label: 'Foreground share', value: 'Hip and hand fill about 1/4–1/3 of the frame' },
    { label: 'Equipment', value: 'Baby legs, hi-hat, low slider or sandbag' },
  ],
  variants: [
    {
      name: 'Over the holster',
      text: 'The Western version: holster and hand in the foreground, the opponent at the end of the street. Usually shot wide with deep focus and intercut with extreme close-ups of eyes.',
    },
    {
      name: 'Standing and seated',
      text: 'Over the hip of a standing person looking down at someone sitting or kneeling. The standing figure becomes a faceless, dominating mass; this is the form used most in dialogue scenes.',
    },
    {
      name: "Child's eye level",
      text: "The camera at a child's height, with adults visible only from the waist down in the foreground. The adult world becomes strange and unpredictable.",
    },
    {
      name: 'Over the leg',
      text: 'The foreground is a pair of legs: the subject is seen through the gap between standing legs or beneath a raised, bent leg. Often used for menace or seduction.',
    },
  ],
  examples: [
    {
      film: 'The Good, the Bad and the Ugly',
      year: 1966,
      director: 'Sergio Leone',
      craft: 'Cinematography: Tonino Delli Colli',
      scene:
        'The three-way duel in Sad Hill cemetery. Between the wide shots and extreme close-ups of eyes come frames set at belt level: a holster and a hand inching toward the gun butt in the foreground, an opponent standing in the distance.',
      why: 'The audience is shown exactly where death will come from. The hand in the foreground becomes the countdown clock for the entire sequence.',
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: 'Cinematography: Robert Surtees',
      scene: 'Mrs. Robinson props one leg up on a bar stool. The camera sits low behind her leg, and Benjamin stands awkwardly in the doorway, swallowed up in the triangle beneath her bent knee.',
      why: "The most famous over-the-leg variation. The woman's body is both frame and trap; Benjamin is literally framed before he can voice what he suspects.",
    },
    {
      film: 'E.T. the Extra-Terrestrial',
      year: 1982,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Allen Daviau',
      scene:
        'For most of the film, adults other than the mother appear only from the waist down: the teacher walking between the desks during frog dissection, the team of agents with a ring of keys jangling at the hip.',
      why: "Spielberg keeps the camera at a child's eye level, so adult bodies become anonymous masses cutting across the frame. The audience stands firmly with the children and E.T., and adults get faces only once they can be trusted.",
    },
    {
      film: 'The Quick and the Dead',
      year: 1995,
      director: 'Sam Raimi',
      craft: 'Cinematography: Dante Spinotti',
      scene:
        'The gunfighting tournament in the town of Redemption: before each chime of the clock, the camera presses close to the holster and the flexing fingers, then looks past them toward the opponent across the street.',
      why: "Raimi pushes Leone's gunfight language to an almost cartoonish extreme. The film shows that the over-the-holster frame has become a convention audiences grasp instantly, established enough to be played with.",
    },
  ],
  history:
    "The over-the-hip shot has no clearly recorded moment of birth; it gradually split off from the over-the-shoulder shot when filmmakers needed to preserve the spatial relationship between two people of different heights. The American Western, where the gun worn at the hip sits at the heart of every conflict, had long been in the habit of placing the camera low to include the holster, and the [[cowboy-shot]] was born of exactly that need.\n\nThe filmmaker who turned the over-the-holster frame into a signature was [[sergio-leone|Sergio Leone]]. In the Westerns he shot in Italy and Spain in the mid-1960s, he exploited the wide Techniscope frame and deep focus to place a huge hand and gun in the foreground against a small figure in the distance, then intercut them with extreme close-ups of eyes. That formula was copied and parodied in countless action films, cartoons and commercials afterward.\n\nA second branch came from stories told at a child's eye level. The early Tom and Jerry cartoons almost always showed the woman of the house from the waist down, and Spielberg applied the same principle to the adults in E.T. (1982). The term over-the-hip caught on later than the image itself, mainly through online filmmaking tutorials.",
  milestones: [
    { year: '1930s–1950s', text: 'The American Western establishes the habit of lowering the frame to include the holster, paving the way for frames set at hip height.' },
    { year: '1940s', text: 'Tom and Jerry cartoons show adults mostly from the waist down, a prototype of the hip-level view.' },
    { year: '1966', text: 'The Good, the Bad and the Ugly brings the over-the-holster frame into the most famous gunfight sequence of the genre.' },
    { year: '1967', text: "The Graduate creates the classic over-the-leg frame, with Benjamin standing beneath Mrs. Robinson's knee." },
    { year: '1982', text: "E.T. keeps the camera at a child's height, turning adults into faceless bodies for most of the film." },
  ],
  artistry:
    'The power of the over-the-hip shot lies in metonymy: one part of the body stands in for the whole person and their intentions. A hand beside a holster speaks of imminent death more clearly than any face; the headless body of an adult speaks of an authority the child cannot comprehend. Leone understood that a giant foreground set against a tiny background creates tension within a single static frame, before any cut has even been made.\n\nIts limits are just as clear. This is a showy frame tied tightly to one genre, so it easily slides into parody: used earnestly in a modern setting, it can provoke unintended laughter. It is also a narrow frame in meaning, able to say almost only two things, menace and imbalance. That makes it better suited as an accent used once or twice in a film than as part of everyday coverage, and it works best when the thing in the foreground is truly about to do something.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 1 },
  moods: ['tension', 'power', 'vulnerability', 'dread'],
  related: [
    { id: 'over-the-shoulder', note: 'The same principle of a human body as foreground, but at shoulder level and used for dialogue between equals.' },
    { id: 'hip-level', note: 'Only describes camera height; the over-the-hip shot also requires a body in the foreground and a subject seen past it.' },
    { id: 'cowboy-shot', note: 'A shot size cut at mid-thigh to include the holster; often the opposing frame to the over-the-hip shot in a gunfight.' },
    { id: 'low-angle', note: 'Easily confused when the camera is low. A low angle tilts up to elevate the subject; over-the-hip keeps the camera nearly level and puts the weight in the foreground.' },
    { id: 'frame-within-frame', note: 'The arm, hip or legs in the foreground act as a secondary frame around the subject.' },
    { id: 'extreme-close-up', note: 'Leone cuts from the over-the-holster frame to an extreme close-up of eyes, a classic wide-and-tight contrast pair.' },
  ],
  references: [
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Analysis of foreground composition and power relationships within the frame.' },
    {
      title: 'Something to Do with Death',
      author: 'Christopher Frayling',
      year: 2000,
      kind: 'book',
      note: 'A biography of Sergio Leone, with analysis of the visual style of the gunfight sequences.',
    },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
