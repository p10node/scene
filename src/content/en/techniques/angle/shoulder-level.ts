import type { Technique } from '../../../types';

export default {
  id: 'shoulder-level',
  category: 'angle',
  name: 'Shoulder-Level Shot',
  nameVi: 'Góc ngang vai',
  aliases: ['Shoulder level', 'Shoulder height'],
  tagline: "The camera drops 20-odd centimeters below the eyes, to the character's shoulder: still nearly level, but the character now stands a bit more solidly than the viewer.",
  definition:
    "A shoulder-level shot places the camera at the character's shoulder height, about 20–25 cm below the eyes, with the lens axis nearly level or tilted up very slightly. At medium or medium close-up distance, that small difference is enough to make the chin and jawline more prominent, and the character looks a little more solid than with the camera at eye level, without the dominating feel of a [[low-angle|low angle]].\n\nThe shoulder-level shot is often lumped in with the [[eye-level|eye-level shot]], and in practice many dialogue scenes described as eye level are actually shot at shoulder or chin height. It is also the natural height for shots following a character from behind and for the [[over-the-shoulder|over-the-shoulder]] frame, with the lens placed right next to the other person's shoulder.",
  purpose: [
    'Equal but steady: the character is slightly larger than the viewer, radiating confidence and trustworthiness without becoming dominant.',
    "Natural and discreet: the offset is so small the audience doesn't notice the angle, so the scene keeps its neutrality.",
    'Placing the audience beside the character: when the camera follows behind the shoulder, the audience walks with them and looks in the same direction instead of observing from afar.',
    "Bringing the eyeline close to the lens axis: placing the camera beside the other person's shoulder makes the character's gaze point almost toward the audience.",
  ],
  whenToUse: [
    'Ordinary dialogue scenes, when you want the character a little more solid than at eye level.',
    'Shots following a character from behind or alongside, through corridors, crowds, workplaces.',
    'Over-the-shoulder frames in a two-way exchange.',
    'Interviews, when you want the subject to look confident without being overly elevated.',
    'Not the right choice when you want the audience to clearly look down or up: the offset is too small to carry meaning about power.',
  ],
  howTo: [
    "Measure the actor's shoulder height (usually 1.3–1.5 m for a standing adult) and raise or lower the tripod column or pedestal to match.",
    'Keep the lens axis nearly level; tilting up more than 5–10 degrees starts turning it into a low angle.',
    'A 35–50mm lens (Super 35) for medium shots, 50–85mm for medium close-ups; a wide lens placed close makes the height difference more visible.',
    "With two actors of very different heights, put the camera at each one's shoulder height in their own frame so both sides of the exchange are balanced.",
    "Shoulder-mounted camera: with an operator of average height, the lens usually lands near the actor's eye level; for shoulder level, crouch slightly, use a low handle or a gimbal.",
    "Following from behind: keep the camera 0.5–1.5 m from the character's shoulder on a 25–40mm lens, so the nape and shoulder form the foreground while the direction of travel opens up ahead.",
    'On a budget: an ordinary photo tripod with the legs dropped one section; with a gimbal, lock the tilt axis level.',
  ],
  pitfalls: [
    'Confusing shoulder level with a low angle: tilting the lens up too much makes the character unintentionally dominant.',
    'Camera height changing between the two sides of an exchange: one person at shoulder level, the other at eye level, and the audience subconsciously senses a power imbalance.',
    "Following behind the shoulder too long without showing the character's face, so the audience loses the emotional connection. Cut in a frontal frame at the right moment.",
    'A low ceiling or ceiling lights creeping into the top edge of the frame when the camera tilts up slightly. Check before every camera setup.',
  ],
  specs: [
    { label: 'Camera height', value: "The character's shoulder, about 1.3–1.5 m" },
    { label: 'Tilt', value: '0–5 degrees upward' },
    { label: 'Lens', value: '35–85mm (Super 35)' },
    { label: 'Equipment', value: 'Tripod, pedestal, gimbal, shoulder-mounted camera' },
  ],
  variants: [
    {
      name: 'Frontal shoulder level',
      text: 'The camera faces the character, slightly below the eyes. Used for dialogue scenes and interviews.',
    },
    {
      name: 'Behind the shoulder',
      text: 'The camera follows close behind the character at shoulder height, with the nape and shoulder as foreground. The signature style of the Dardenne brothers and of Son of Saul.',
    },
    {
      name: 'Over the shoulder',
      text: "The lens sits beside the other person's shoulder, with a sliver of shoulder in the foreground. The most common variant in dialogue scenes.",
    },
  ],
  examples: [
    {
      film: 'Rosetta',
      year: 1999,
      director: 'Jean-Pierre Dardenne, Luc Dardenne',
      craft: 'Cinematography: Alain Marcoen',
      scene:
        'At the opening, Rosetta is fired and storms through the factory, the corridors, the locker room. The handheld camera stays right behind her back and shoulder, practically running with her every step.',
      why: 'The camera is at shoulder height and so close that the audience cannot step back and judge Rosetta from a distance. We are swept up in her breathing and her rage, seeing the world almost from where she stands.',
    },
    {
      film: 'The Son',
      year: 2002,
      director: 'Jean-Pierre Dardenne, Luc Dardenne',
      craft: 'Cinematography: Alain Marcoen',
      scene:
        'Olivier, a carpentry instructor at a center for young offenders, quietly watches a new trainee. For most of the film, the camera stays right behind his neck and shoulder in very tight frames.',
      why: "The audience sees the back of Olivier's head more than his face and for a long time doesn't know why the boy obsesses him. The shoulder-level angle narrows the view to exactly the character's own field of vision, keeping the secret through the camera position itself.",
    },
    {
      film: 'Elephant',
      year: 2003,
      director: 'Gus Van Sant',
      craft: 'Cinematography: Harris Savides',
      scene: 'An ordinary day at a high school before the shooting. The camera walks behind each student through long corridors in unbroken takes, at their shoulder height.',
      why: 'A shoulder-level camera walking behind turns the audience into a companion rather than a judge. The ordinariness of the footsteps in the corridor makes the coming tragedy all the heavier.',
    },
    {
      film: 'The Wrestler',
      year: 2008,
      director: 'Darren Aronofsky',
      craft: 'Cinematography: Maryse Alberti',
      scene:
        'Randy “The Ram” walks through the cold storage corridor to start his shift at the supermarket deli counter. The handheld camera follows behind him at shoulder height, as when he walks out to the ring, and the roar of a crowd rises in his head.',
      why: "The same behind-the-shoulder angle is used for the walk to the ring and the walk to the deli counter, so the audience feels the character's decline through the repetition of the image itself.",
    },
    {
      film: 'Son of Saul',
      year: 2015,
      director: 'László Nemes',
      craft: 'Cinematography: Mátyás Erdély',
      scene:
        'Saul, a Sonderkommando prisoner at Auschwitz, searches the camp for a rabbi to bury a boy. The camera stays close to his face or behind his shoulder throughout the film, in a nearly square frame, with everything around him blurred.',
      why: "At shoulder height and very close, the camera shows only what enters Saul's field of vision; the surrounding brutality appears at the edges of the frame and through sound. The restricted point of view becomes the film's moral stance.",
    },
  ],
  history:
    "The shoulder-level shot has no birthday. It grew out of cinematographers' habits in choosing camera height. Since [[classical-hollywood|classical Hollywood]], many cinematographers have placed the camera slightly below the actors' eyes, at chin or shoulder height, for dialogue scenes, because this height makes characters look steady while remaining discreet. Textbooks such as Joseph V. Mascelli's The Five C's of Cinematography (1965) discuss camera height relative to the actor's eyes, though without treating shoulder level as a separate category.\n\nThe shoulder-mounted camera changed the meaning of this height. From the 1960s, light, quiet-running 16mm cameras such as the Éclair NPR let operators follow characters in direct documentary. In the 1970s and 1980s, shoulder-mounted cameras and electronic television cameras spread, bringing an aesthetic of following characters at close range. The [[steadicam|Steadicam]], introduced in 1976, made smooth follow shots from behind possible at any height.\n\nFrom the late 1990s, the Dardenne brothers turned the shot that follows right behind a character's shoulder into a style: Rosetta (1999) and The Son (2002) barely leave the protagonist's nape. Son of Saul (2015) pushed the approach to its extreme. Today's camera angle charts for filmmakers usually list shoulder level as a separate entry, distinct from eye level.",
  milestones: [
    { year: '1960s', text: 'Light, quiet-running 16mm cameras make shoulder-mounted shooting possible for following characters in direct documentary.' },
    { year: '1976', text: 'The Steadicam debuts, allowing smooth follow shots behind characters at shoulder height.' },
    { year: '1999', text: "The Dardenne brothers' Rosetta stays close behind its protagonist's shoulder for almost the entire film and wins the Palme d'Or." },
    { year: '2015', text: "Son of Saul keeps the camera at Saul's shoulder and face throughout, winning the Cannes Grand Prix and the Oscar for Best Foreign Language Film." },
  ],
  artistry:
    "The value of the shoulder-level shot lies in being almost invisible. Audiences rarely notice that the camera is a couple of dozen centimeters below the character's eyes, but the film as a whole leaves the impression of steadier, more trustworthy characters. It is the kind of visual decision that works without showing off, something classical cinematographers prized.\n\nIn its behind-the-shoulder form, the angle becomes a stance. The Dardenne brothers and László Nemes use it to refuse the overview: the audience knows only what the character knows, sees only what they see, and has to endure that limitation. The downside is that when it is imitated as a ready-made formula for authenticity, the shot from behind the nape easily becomes a cliché, producing only shake and hard-to-read images without any dramatic reason forcing the audience to stick to the character.",
  ratings: { difficulty: 1, impact: 2, ubiquity: 4, cost: 1 },
  moods: ['realism', 'subjectivity', 'intimacy'],
  related: [
    { id: 'eye-level', note: 'Slightly higher and completely neutral; shoulder level makes the character very slightly more solid.' },
    { id: 'low-angle', note: 'When the lens tilts up noticeably, shoulder level turns into a low angle and carries a meaning of power.' },
    { id: 'over-the-shoulder', note: "The lens placed beside the other person's shoulder: the natural height of the over-the-shoulder frame." },
    { id: 'follow-shot', note: 'Shots following behind a character are usually placed at shoulder height.' },
    { id: 'handheld', note: 'The shoulder-mounted camera brought this height into the aesthetic of following characters.' },
    { id: 'hip-level', note: 'One step lower: hip height, with a more noticeable sense of looking up.' },
  ],
  references: [
    { title: "The Five C's of Cinematography", author: 'Joseph V. Mascelli', year: 1965, kind: 'book', note: "The section on camera angles and camera height relative to the actor's eyes." },
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Camera angle', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_angle' },
  ],
} satisfies Technique;
