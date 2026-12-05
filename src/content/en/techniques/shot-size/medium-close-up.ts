import type { Technique } from '../../../types';

export default {
  id: 'medium-close-up',
  category: 'shot-size',
  name: 'Medium Close-Up',
  nameVi: 'Trung cận',
  abbr: 'MCU',
  aliases: ['Bust shot', 'Head and shoulders', 'Plan rapproché poitrine'],
  tagline: 'From mid-chest up: the face is now the focus, but the shoulders and a slice of the setting are still there.',
  definition:
    'A medium close-up frames a character from around mid-chest, at shirt-pocket level, up to the top of the head. The face draws most of the attention, the shoulders and upper chest form the base of the frame, and the background is still visible though usually soft. Joseph V. Mascelli describes this size as a frame cut roughly halfway between the waist and the shoulders, tight enough to read expression while still keeping the character in a space.\n\nIt is one step tighter than the [[medium-shot]]: the hands have left the frame, and gesture gives way to the eyes and the movement of the mouth. It is wider than the [[close-up]], which keeps only the head and part of the neck. Sitting between those two sizes, the medium close-up is the hardest-working size in dialogue films and television: news broadcasts, interviews and two-way exchanges mostly live here.',
  purpose: [
    "Read emotion without intruding: the audience clearly sees the eyes, a frown, the corners of the mouth, but there is still a buffer so the character isn't put under a microscope.",
    'Keep the character in context: the shoulders and a slice of background tell us where they are, what they are wearing and what the light is like there.',
    'Create smooth dialogue rhythm: a pair of reverse medium close-ups allows continuous cutting back and forth without jarring, because the frame is close enough to see reactions and wide enough not to lose orientation.',
    'Create the sense of being addressed directly: this is the size of the newscast and the interview, so when a character looks close to the lens axis in a medium close-up, the audience feels spoken to.',
  ],
  whenToUse: [
    'The core of a dialogue scene, after a medium shot has established where the characters are.',
    'Interviews, testimony, monologues, when the words and the face matter equally.',
    'Reaction shots: a character hears news or sees something, and the audience needs to see how they take it in.',
    'When a small screen (phone, television) or a vertical frame makes a medium shot too distant.',
    'Avoid it when hand gestures or props are the focus: the medium close-up cuts off the hands, and the action will happen out of frame.',
  ],
  howTo: [
    'Put the bottom edge of the frame around mid-chest or at the shirt pocket. Avoid cutting right at the armpits or right on the shoulder line, which makes the body look chopped off.',
    'With a Super 35 sensor: a 50mm lens at about 1.8–2 m, an 85mm at about 3 m. A longer lens slims the face and gives a soft, clean background; a 35mm placed close enlarges the nose and widens the background, so use it only when you want the character slightly distorted and unsettling.',
    'Place the camera at eye level or a few centimeters lower. Keep the eyes around the upper third line, with only a thin strip of headroom.',
    'Leave lead room on the side the character is looking toward. In a dialogue scene, place the two people in mirrored halves of the frame to hold the axis.',
    'T2–T2.8 separates the face from the background. Pull focus to the eye nearer the lens; at 85mm and T2, depth of field is only a few tens of centimeters, and the actor leaning back is enough to lose focus.',
    'Lighting: a soft key light 30–45 degrees off axis, slightly above the eyes; the background about 1–2 stops darker than the face, or add a rim light to separate the shoulders from the background.',
    'When shooting both sides, keep the same focal length, distance and camera height for both actors so the two frames match in size in the edit.',
    "On a tight budget: a 50mm f/1.8 lens on a stills camera, with the person at least 2 m from the background wall so it goes soft and doesn't catch shadows.",
  ],
  pitfalls: [
    'Cutting right at the armpits or across the shoulders makes the frame look truncated. Lower the bottom edge to the shirt pocket, or raise it to make a proper close-up.',
    'Too much headroom drops the eyes to the middle of the frame and the character looks lost. Raise the frame so only a thin strip remains above the hair.',
    'Mismatched sizes in a two-way exchange: one side in medium close-up, the other nearly a close-up, and the audience unconsciously feels one person matters more. Record the distance and focal length for each side.',
    'Using it as the default size for every dialogue scene, especially on television. The film becomes a string of talking heads, and space and body disappear.',
  ],
  specs: [
    { label: 'Cut point', value: 'Mid-chest, at the shirt pocket' },
    { label: 'Lens', value: '50–85mm (Super 35)' },
    { label: 'Distance', value: '1.8–3 m' },
    { label: 'Camera height', value: 'Eye level or a few centimeters lower' },
    { label: 'Aperture', value: 'T2–T2.8' },
  ],
  variants: [
    {
      name: 'Frontal medium close-up',
      text: 'The character looks close to the lens axis or straight into the lens, like a news anchor or an interviewee. The words seem aimed directly at the audience.',
    },
    {
      name: 'Off-axis medium close-up',
      text: 'The character looks out of frame toward the other person, placed off to one side. The standard size for a two-way dialogue pair.',
    },
    {
      name: 'Over-the-shoulder medium close-up',
      text: "A slice of the other person's shoulder or the back of their head sits in the foreground. Tighter than a medium over-the-shoulder, it keeps the spatial relationship while staying focused on the face.",
    },
  ],
  examples: [
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks',
      scene:
        'Jeff, one leg in a cast, sits in a wheelchair by his apartment window watching the neighbors across the courtyard. The film keeps cutting between a medium close-up of his face and what he sees.',
      why: 'Hitchcock often used this cutting pattern to explain the Kuleshov effect: the same James Stewart face changes meaning according to the image cut next to it. The medium close-up is close enough to read the smallest reaction while still keeping Jeff inside the room that confines him.',
    },
    {
      film: 'Winter Light',
      year: 1963,
      director: 'Ingmar Bergman',
      craft: 'Cinematography: Sven Nykvist',
      scene:
        "Märta, the schoolteacher in love with the pastor Tomas, reads the letter she wrote to him. The film doesn't illustrate the letter: Ingrid Thulin looks straight into the lens and speaks its entire contents in a single take lasting several minutes.",
      why: "The frontal medium close-up strips away everything else and puts the audience in the place of the letter's reader, the man forced to hear a confession he doesn't want to receive. No cut comes to rescue either of them.",
    },
    {
      film: 'The Fog of War',
      year: 2003,
      director: 'Errol Morris',
      scene:
        "Robert McNamara, former U.S. Secretary of Defense, recounts his decisions, including the Vietnam War. He looks straight into the lens thanks to the Interrotron, a device that projects the director's image onto a glass plate in front of the lens.",
      why: 'The frontal medium close-up has McNamara speaking directly to the audience rather than to someone off-screen. His explanations and self-justifications become harder to dodge as a result, for him and for the viewer alike.',
    },
    {
      film: 'Good Night, and Good Luck.',
      year: 2005,
      director: 'George Clooney',
      craft: 'Cinematography: Robert Elswit',
      scene:
        'Edward R. Murrow sits in front of a CBS television camera, cigarette in hand, reading a commentary attacking Senator Joseph McCarthy. The black-and-white film keeps the exact framing of a 1950s newscast.',
      why: 'The medium close-up was the language of television at the time, so every time Murrow goes on air, the audience is both watching the film and seemingly watching the original broadcast. The fixed, composed frame gives his words added weight.',
    },
    {
      film: "The King's Speech",
      year: 2010,
      director: 'Tom Hooper',
      craft: 'Cinematography: Danny Cohen',
      scene:
        "Bertie sits on the sofa in Lionel Logue's consulting room, in front of a mottled wall. The framing pushes him to the very edge of the frame, leaving most of the image empty for the wall.",
      why: 'The shot size is still the familiar medium close-up, which makes the off-center placement all the more striking. The character is pushed into a corner of the frame, exactly how it feels to have something to say and be unable to get it out.',
    },
  ],
  history:
    "The medium close-up was born along with analytical editing. When American directors in the 1910s began breaking a scene into wide, medium and close shots, they needed intermediate steps so the cut wouldn't be too abrupt. The chest-up frame became a common step in romantic and dialogue scenes, where silent actors had to convey emotion with their faces before the intertitle appeared.\n\nSound films from the late 1920s made the medium close-up even more common. Audiences needed to see lips moving in sync with the words, and the pair of reverse medium close-ups became the standard way to shoot dialogue in [[classical-hollywood|classical Hollywood]]. Stars were lit individually at this size, with a soft key light and a backlight separating the hair from the background.\n\nTelevision made the medium close-up the default size. The small screens and low resolution of 1950s TV made wide shots hard to read, so news, talk shows and TV dramas relied on the head-and-shoulders frame. That habit flowed back into cinema once films were made to be shown on both kinds of screens.\n\nFrom the 2000s, phones and online video pulled overall shot sizes toward the medium close-up and the close-up once again. At the same time, some directors used that very familiarity to break the rules: Errol Morris had his interviewees look straight into the lens, and Tom Hooper pushed his character well off center in The King's Speech.",
  milestones: [
    { year: '1910s', text: 'Analytical editing takes shape in the United States; the chest-up frame becomes an intermediate step between the medium shot and the close-up.' },
    { year: '1927', text: 'Sound films arrive; the pair of reverse medium close-ups gradually becomes the standard way to shoot dialogue.' },
    { year: '1950s', text: 'Television spreads across the United States, and the head-and-shoulders frame becomes the standard for news and interviews.' },
    { year: '1963', text: 'Winter Light holds Ingrid Thulin in a frontal medium close-up throughout a letter-reading monologue several minutes long.' },
    { year: '2003', text: 'The Fog of War brings the look-into-the-lens interview via the Interrotron to a wide audience and wins the Oscar for documentary feature.' },
  ],
  artistry:
    "The medium close-up is the shot size of listening. It is close enough for small-scale acting to read, but not so close that the face becomes a landscape as in the close-up. Film actors are often judged precisely at this size: a glance, a breath before a line is enough, with no need for hand gestures or a raised voice.\n\nThe medium close-up's weakness is that it is too convenient. Television and rushed productions use it as the default setup, cutting back and forth between two talking heads until the scene ends, so that space and body disappear. The memorable uses usually come with a clear choice: Bergman makes the audience face a single face head-on for minutes, Hooper pushes his character to the edge of the frame, Hitchcock turns Stewart's silent face into a mirror reflecting everything he sees.",
  ratings: { difficulty: 1, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['intimacy', 'realism', 'tension'],
  related: [
    { id: 'medium-shot', note: 'One step wider: cuts around the waist, keeping the hands and gestures.' },
    { id: 'close-up', note: 'One step tighter: only the head and neck remain, and the setting nearly disappears.' },
    { id: 'over-the-shoulder', note: 'The over-the-shoulder medium close-up is the most familiar dialogue frame in talk-driven films.' },
    { id: 'shot-reverse-shot', note: 'The pair of reverse medium close-ups is the backbone of a dialogue exchange.' },
    { id: 'reaction-shot', note: 'The most common size for reaction shots, close enough to read the face.' },
    { id: 'direct-address', note: 'When a character looks straight into the lens, the medium close-up is the most common size, inherited from the television newscast.' },
  ],
  references: [
    { title: "The Five C's of Cinematography", author: 'Joseph V. Mascelli', year: 1965, kind: 'book', note: 'Definitions of the shot sizes, including the medium close-up.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    {
      title: 'Hitchcock/Truffaut',
      author: 'François Truffaut',
      year: 1966,
      kind: 'book',
      note: 'Hitchcock discusses Rear Window and cutting the face of the person looking with the scene being looked at.',
    },
    { title: 'Close-up', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Close-up' },
  ],
} satisfies Technique;
