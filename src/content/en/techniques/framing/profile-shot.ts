import type { Technique } from '../../../types';

export default {
  id: 'profile-shot',
  category: 'framing',
  name: 'Profile Shot',
  nameVi: 'Cảnh nghiêng',
  aliases: ['Profile', 'Side profile'],
  tagline: 'The face turned at a right angle to the lens, nose pointing at the edge of the frame: we see the character but never meet their eyes.',
  definition:
    "A profile shot frames a character from directly to one side, their line of sight perpendicular to the axis of the lens. The face appears like the outline on a coin: forehead, bridge of the nose, lips and chin printed against the background, with only one eye visible, and that eye looks out of the frame rather than toward the camera. A profile shot can come in any size, from a close-up of a face to a wide shot of someone crossing the frame.\n\nMost frames in narrative film place characters at a three-quarter angle: turned from the lens just enough for the audience to read both eyes. The profile shot pushes that angle to its limit, so it always feels more distant, more formal or colder. It differs from the [[over-the-shoulder]] shot, where the camera stands behind one person to look into the other's face, and it is the opposite pole of [[direct-address]], where the character looks straight into the lens. Two faces in profile facing each other in the same frame form a balanced kind of [[two-shot]] often called the “50-50.”",
  purpose: [
    'Keeping distance: with no gaze directed toward the audience, the character becomes an object to observe rather than someone to empathize with directly.',
    'Creating formality and symbolism: the outline of the face evokes portraits on coins, medals and Renaissance paintings, turning the character into an icon.',
    'Hiding half: seeing only one side of the face, the audience cannot fully read what the character is thinking, which suits mysterious characters or those concealing something.',
    'Staging a balanced confrontation: two faces in profile at opposite edges of the frame show two equal forces, with neither favored by the camera.',
    'Emphasizing direction of movement and gaze: the nose and eye point clearly to where the character is headed, especially when walking, running or driving across the frame.',
  ],
  whenToUse: [
    'Confrontations or negotiations between two evenly matched people, when both need to be held in one frame.',
    'Introducing a character as an icon: a king, an ideal lover, an enigmatic stranger.',
    'A character lost in thought, gazing out a window or at the horizon, not engaging with anyone.',
    'Driving, walking or running scenes alongside a camera on a dolly or camera car.',
    'Not suited to moments when the audience needs to read the full emotion; a three-quarter or frontal angle works better then.',
  ],
  howTo: [
    "Place the camera perpendicular to the actor's eyeline. Give the actor a specific mark to look at off screen, such as a piece of tape or the other actor's head, so their head doesn't drift toward the camera.",
    "Use a 50–100mm lens (Super 35) for a profile close-up so the line of the nose and chin isn't distorted; a wide lens placed close will enlarge the nose and make the face less attractive.",
    'Leave more space in front of the face (nose room) than behind the head, with the character filling about a third of the frame on the side opposite their gaze; reverse it deliberately for a feeling of being cornered.',
    'Choose a background that separates cleanly from the outline of the face: a dark background behind a lit face or the reverse. A rim light placed behind the actor, angled toward the camera, makes the contours stand out.',
    'To push fully into silhouette, expose for the background and let the face fall into darkness.',
    'For two people in profile facing each other, place them at opposite edges of the frame, camera at eye level, on a 35–50mm lens to preserve the real distance between them.',
    'Low-budget option: a window beside the actor as the key light, with black fabric on the opposite side to add contrast to the outline.',
  ],
  pitfalls: [
    'The actor reflexively turns toward the camera, and the frame slides into a halfhearted three-quarter angle. Mark the eyeline point very clearly.',
    "Too little space in front of the face makes the character seem to crash into the edge of the frame when that isn't the intent.",
    'A background the same tone as the skin loses the outline, and the profile shot becomes just a face that is hard to read.',
    'Too many profile shots in a dialogue scene that needs empathy push the audience out, unable to get inside the character.',
  ],
  specs: [
    { label: 'Angle to eyeline', value: '90 degrees; about 60–80 degrees is a partial profile' },
    { label: 'Lens', value: '50–100mm for profile close-ups; 35–50mm for two people' },
    { label: 'Nose room', value: 'About 2/3 of the frame width on the side the character faces' },
    { label: 'Lighting', value: 'Rim light or a contrasting background to separate the outline' },
  ],
  variants: [
    {
      name: 'Profile close-up',
      text: 'A face in profile fills the frame, with the outline as the subject. Often used for formal or contemplative moments, or to idealize a character.',
    },
    {
      name: 'Two in profile (50-50)',
      text: 'Two faces facing each other at opposite edges of the frame, with the space between left empty. It creates balance and is common in confrontations and love scenes.',
    },
    {
      name: 'Profile silhouette',
      text: 'The face completely dark against a bright background, leaving only the outline. It pushes the character toward symbol or anonymity.',
    },
    {
      name: 'Profil perdu',
      text: 'A painting term for a face turned away beyond 90 degrees, so only the line of the cheek and the eyelashes remain visible. It suggests distance, as if the character were leaving us.',
    },
    {
      name: 'Moving profile',
      text: 'The camera travels alongside a character who is walking, running or driving, keeping them in profile throughout the journey.',
    },
  ],
  examples: [
    {
      film: 'Ivan the Terrible, Part I',
      year: 1944,
      director: 'Sergei Eisenstein',
      craft: 'Cinematography: Eduard Tisse, Andrei Moskvin',
      scene:
        'At the end of Part I, Ivan leaves Moscow for Aleksandrova Sloboda and waits for the people to come and beg him to return. His enormous profile with its pointed beard fills one side of the frame, while the procession winds in a long line across the snow in the background.',
      why: "The composition places the ruler and the crowd on entirely different scales: the head in profile like the image on a coin, the people as small as ants. The profile shot turns Ivan into a symbol of power, in keeping with the film's monumental character.",
    },
    {
      film: 'Vertigo',
      year: 1958,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks',
      scene:
        "At Ernie's restaurant, Scottie sees Madeleine for the first time. When she walks past and stops just behind him, her face appears as a profile close-up against the red wall, the light on her outline seeming to brighten.",
      why: "Scottie doesn't dare look directly, and the audience too sees Madeleine only as a portrait in profile: beautiful, distant and out of reach. The profile shot presents the character as an ideal image rather than a real person, true to the nature of the story.",
    },
    {
      film: 'Vivre sa vie',
      year: 1962,
      director: 'Jean-Luc Godard',
      craft: 'Cinematography: Raoul Coutard',
      scene: 'The opening credits run over the face of Nana (Anna Karina) in shadow, shown in left profile, then frontally, then in right profile, recalling a set of file photos.',
      why: "Before the story even begins, the audience has been placed in the position of someone observing a subject. The cold profile frames foreshadow how the film will regard Nana's fate: attentively, but at a distance.",
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Geoffrey Unsworth',
      scene:
        "Dave and Frank shut themselves inside a pod to discuss disconnecting HAL, believing the computer cannot hear them. Through the pod window, the framing cuts back and forth between the lips of the two faces in profile, matching HAL's lip-reading gaze.",
      why: 'Here the profile shot is the point of view of a spy: HAL needs no sound, only lips moving along the outline of a face. The audience discovers the secret is out at the same moment as the machine.',
    },
    {
      film: 'Portrait of a Lady on Fire',
      year: 2019,
      director: 'Céline Sciamma',
      craft: 'Cinematography: Claire Mathon',
      scene:
        "Marianne has been hired to paint Héloïse's wedding portrait without her knowledge, so she must pose as a walking companion. On the windswept cliffs of Brittany, the camera favors Héloïse's profile, at times with the two women standing so close that Marianne cannot look straight at her.",
      why: "Mathon has said that filming the “language of the gaze” between the two women was one of the central concerns of her work, and the two-shots were staged with millimeter precision in the positioning of the faces. The profile is what Marianne secretly memorizes to paint later, so the audience looks at Héloïse through the painter's own eyes.",
    },
  ],
  history:
    "The profile shot has ancestors far older than cinema. Roman coins bore portraits of emperors in profile; early Renaissance painting favored profile portraits, such as Piero della Francesca's diptych of the Duke and Duchess of Urbino. The eighteenth century had the art of the cut-paper profile silhouette. In all these traditions, the profile was associated with formality, memory and power.\n\nEarly cinema inherited the habits of the stage: actors stood angled toward the audience to show their faces, and as continuity editing took shape, the three-quarter angle became standard. The profile shot was reserved for particular effects. [[sergei-eisenstein|Eisenstein]] used it to sculpt characters like monuments in Ivan the Terrible; Hitchcock used it to turn his heroine into a mirage in Vertigo; French New Wave directors used it to keep an analytical distance from their characters.\n\nFrom the 1960s, as [[planimetric-composition]] spread through modern European cinema and later to directors such as Wes Anderson, the profile shot became part of a frontal, perpendicular approach to staging. In contemporary television and advertising, two people in profile facing each other is a familiar way to hold an entire two-person dialogue scene in a single frame.",
  milestones: [
    { year: 'c. 1472–1475', text: 'Piero della Francesca paints the profile diptych of the Duke and Duchess of Urbino, a model of the Renaissance profile portrait.' },
    { year: '1944', text: "Ivan the Terrible, Part I closes on Ivan's enormous profile before the procession in the snow." },
    { year: '1946', text: 'Notorious stages its famous long kiss with two faces in profile pressed close in a single shot.' },
    { year: '1958', text: 'Vertigo introduces Madeleine in a profile close-up against a red wall.' },
    { year: '1962', text: 'Vivre sa vie opens with a portrait of Anna Karina in left profile, frontal view and right profile.' },
    { year: '1968', text: '2001: A Space Odyssey uses two faces in profile as the point of view of HAL reading their lips.' },
  ],
  artistry:
    "The power of the profile shot lies in what it takes away. When the character's gaze no longer points toward us, the thread of direct empathy is cut, and the face becomes a shape, an outline, an image. The best practitioners all exploit that transformation: Eisenstein turned a man into a monument, Hitchcock turned a woman into a mirage that Scottie and the audience gaze at together, and [[jean-luc-godard|Godard]] turned a character into the subject of a study.\n\nIts limit is that very distance. A profile held too long in an emotional dialogue scene easily leaves the audience outside, and the beautiful rim-lit profile close-up has become a formula of perfume commercials and music videos. The profile shot is most valuable when it has a reason in the story: the character cannot, dares not or will not face someone, and the audience is placed exactly in the position of one who can only look from the side.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 3, cost: 1 },
  moods: ['isolation', 'mystery', 'elegance', 'objectivity', 'power'],
  related: [
    { id: 'over-the-shoulder', note: 'The over-the-shoulder shot looks into the face of the person opposite; the profile shot looks across both people, favoring neither.' },
    { id: 'two-shot', note: 'Two people in profile facing each other form a balanced two-shot, often called a 50-50.' },
    { id: 'direct-address', note: 'The opposite pole: the profile shot avoids the gaze entirely, while looking into the lens hands the gaze to the audience.' },
    { id: 'silhouette', note: 'The profile shot pushed to its extreme: only a dark outline against a bright background.' },
    { id: 'planimetric-composition', note: 'Composition perpendicular to the background plane often places characters in full profile or face-on.' },
    { id: 'headroom-lead-room', note: 'The space in front of the face decides whether a profile shot feels open or cramped.' },
  ],
  references: [
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Shot (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shot_(filmmaking)' },
  ],
} satisfies Technique;
