import type { Technique } from '../../../types';

export default {
  id: 'frame-within-frame',
  category: 'composition',
  name: 'Frame Within a Frame',
  nameVi: 'Khung trong khung',
  aliases: ['Frame within frame', 'Sub-framing', 'Internal framing', 'Surcadrage'],
  tagline: 'A doorway, window, mirror or gap in the scene builds a second, smaller frame around the character, right inside the larger one.',
  definition:
    "Frame within a frame uses an element already present in the location to border the subject: a door frame, a window, an archway, a mirror, a car window, the gap between two people standing in the foreground, tree branches, even a pool of light in a dark background. The camera's frame now contains a second, smaller frame, and the subject sits inside it.\n\nThe technique narrows the field of view without changing lenses or cutting. The area outside the small frame is not wasted: it becomes wall, darkness, the distance between the viewer and the viewed. Unlike [[negative-space]], which leaves the space around the subject empty, a frame within a frame actively surrounds the subject with a border that has a shape and a meaning.",
  purpose: [
    'Focus attention: the inner border works like an arrow pointing in from four sides, holding the eye on the subject even when the outer frame is very wide.',
    'Imprison: a character caught in a doorway, behind window bars or in a narrow corridor looks trapped by their circumstances, their routines or their marriage.',
    "Put the audience in the voyeur's position: looking through a crack in a door, a window or a curtain creates the sense of seeing something not meant for us.",
    'Divide space and relationships: the person inside the frame and the person outside it belong to two worlds, and a threshold is enough to say who belongs where.',
    'Add depth: a border in the foreground, the subject in the middle ground and the background behind create three clear layers in a flat image.',
    'Change the aspect ratio temporarily: a narrow vertical gap turns a widescreen image into a portrait frame, suited to a portrait or a stifling moment.',
  ],
  whenToUse: [
    'When a character is trapped, being watched, or isolating themselves.',
    'Scenes of spying or eavesdropping, or when the point of view belongs to an outsider.',
    'Moments of crossing a threshold: leaving home, coming back, having a door shut in your face.',
    "Wide shots that need to keep the setting but still want the audience's eye to settle on one person.",
    'Two lines of action at once in a single shot: each line gets its own frame, for example one person in the inner room, another in the outer room.',
    'Avoid it when the foreground border is brighter or more detailed than the subject: the eye will stop at the border.',
  ],
  howTo: [
    'Scout the location for openings: doors, windows, mirrors, arches, open bookshelves, car windows. Step back into the next room and look through before deciding on the camera position.',
    'Place the camera 1.5–4 m from the framing element. The farther back you go and the longer the focal length (50–85mm), the tighter the border hugs the subject; a 24–35mm wide lens shows more wall around the doorway.',
    'Decide whether the border is sharp or soft. A sharp border (T5.6–T8) emphasizes the architecture and the sense of confinement; a soft border (T2–T2.8, with the border right against the lens) feels more voyeuristic and gentler.',
    'Light the subject at least 1.5–2 stops brighter than the border. A dark border or a silhouette is the safest choice; turn off the lights in the room with the camera and light only the room with the actors.',
    'Block the actors so they stop exactly inside the frame on the key line. Mark their positions, because 20–30 cm off and a shoulder or face is already cut by the edge of the door.',
    'Square up the border: the edges of the door must be truly vertical and parallel to the edges of the frame. Use a bubble level, adjust the tilt, and avoid lenses so wide they distort.',
    'If you want the frame to change during the scene, give one element movement: a door slowly closing, someone crossing to block part of it, a lateral dolly that slides the doorway across the character.',
    'On a low budget: use two extras standing with their backs to camera in the foreground, a curtain, or hold an object (a leaf, the edge of a piece of glass) right against the lens to create a soft border.',
  ],
  pitfalls: [
    'The border draws the eye more than the subject because it is brighter, more colorful or sharper. Bring it down in brightness, soften it or simplify it.',
    "The edge of the border cuts through the character's face or at the neck or knee joints because of a missed mark. Rehearse the blocking again and mark the floor.",
    'The border is slightly tilted relative to the edges of the frame, which looks like careless camera placement. Either make it perfectly parallel or tilt it decisively on purpose.',
    "Using it as decoration: every scene shot through a doorway with no one watching and no one trapped. The technique loses its meaning and slows the film's pace.",
  ],
  specs: [
    { label: 'Distance to the border', value: '1.5–4 m; for a soft border, 10–50 cm in front of the lens' },
    { label: 'Lens', value: '50–85mm for a tight border; 24–35mm to show the whole wall' },
    { label: 'Lighting ratio', value: 'Subject 1.5–2 stops or more brighter than the border' },
    { label: 'Aperture', value: 'T5.6–T8 for a sharp border; T2–T2.8 for a soft border' },
    { label: 'Framing elements', value: 'Doors, windows, mirrors, arches, car windows, people in the foreground' },
  ],
  variants: [
    {
      name: 'Architectural frame',
      text: 'Doors, windows, archways, corridors. The most common form, usually signifying a threshold or confinement.',
    },
    {
      name: 'Mirror and glass frame',
      text: 'The character appears in a mirror, a rearview mirror, a glass door. It both borders and doubles the image, often used for two-faced characters. See also mirror shot.',
    },
    {
      name: 'Body frame',
      text: 'The gap between two people standing in the foreground, under an arm, through a bent leg. Emphasizes the power relationship between the one forming the frame and the one inside it.',
    },
    {
      name: 'Light frame',
      text: 'No physical border, only a pool of light in the darkness: a flashlight beam, a patch of light falling through a door. Close to the iris device of silent cinema.',
    },
    {
      name: 'Screen frame',
      text: 'A television, surveillance monitor, phone or viewfinder within the scene. Raises questions about watching and being recorded.',
    },
  ],
  examples: [
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks',
      scene: 'Jeff sits in his wheelchair looking across at the building opposite. Each window is a small frame holding a story: the dancer, the composer, the lonely woman, the Thorwalds.',
      why: 'The whole film is a chain of frames within frames that turns film viewing itself into the subject. The audience peeps along with Jeff and has to ask whether they have the right to look.',
    },
    {
      film: 'The Searchers',
      year: 1956,
      director: 'John Ford',
      craft: 'Cinematography: Winton C. Hoch',
      scene:
        'The film opens with a door swinging open from inside a dark house onto a sunlit Monument Valley, and closes with Ethan standing in that same doorway, then turning his back and walking away before the door shuts.',
      why: 'The door frame separates home from wilderness. Ethan brings everyone else inside but stays outside himself, and a single doorway says all of it.',
    },
    {
      film: 'The Graduate',
      year: 1967,
      director: 'Mike Nichols',
      craft: 'Cinematography: Robert Surtees',
      scene: "Benjamin stands awkwardly at the far end of the room, seen through the triangle formed by Mrs. Robinson's raised leg in the foreground.",
      why: "The woman's body is literally the frame enclosing the young man. The composition makes clear who controls the situation before the dialogue has a chance to say it.",
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Gordon Willis',
      scene:
        "The final scene: from the outer room, Kay looks through the door frame of the study and sees the men kissing Michael's hand. One of them walks over and closes the door, shutting her out.",
      why: "The door frame is the boundary between family and business that Michael promised to keep. The closing door shows Kay being shut out of her husband's real world.",
    },
    {
      film: 'Raise the Red Lantern',
      year: 1991,
      director: 'Zhang Yimou',
      craft: 'Cinematography: Zhao Fei',
      scene: 'Songlian and the other wives always appear amid the layered gates, walls and square courtyards of the Chen family compound, shot head-on and symmetrically.',
      why: "The courtyard-house architecture is itself a system of frames within frames. The women never step out of the frame, just as they can never step out of the family's rules.",
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle, Mark Lee Ping-bing',
      scene: 'The two leads are constantly shot through door cracks, window bars, curtains, mirrors and the cramped corners of the corridors in a 1960s Hong Kong rooming house.',
      why: "The camera behaves like a nosy neighbor. The unconsummated affair is surrounded by other people's eyes, and the two can only be together in narrow little spaces.",
    },
  ],
  history:
    "European painting used frames within frames long before cinema: 17th-century Dutch painters such as Pieter de Hooch and Vermeer painted rooms seen through a doorway into another room, drawing the viewer's eye into the depths of private life. The theater has its proscenium arch, already a frame around the action.\n\nSilent cinema found its own version through masks and irises: D. W. Griffith and cameraman Billy Bitzer masked off the frame into a circle or a narrow strip to emphasize a detail. When this approach went out of fashion, directors moved the framing into the set itself. [[yasujiro-ozu|Ozu]] used sliding doors, corridors and the layered partitions of Japanese houses to frame his characters in almost every interior scene. John Ford made the door frame the central motif of The Searchers (1956). [[alfred-hitchcock|Hitchcock]] built all of Rear Window (1954) around its windows.\n\nFrom the 1960s, European modernists such as Antonioni used windows, columns and walls to divide characters who could no longer talk to each other. Chinese-language cinema of the late 20th century, from Zhang Yimou to [[wong-kar-wai|Wong Kar-wai]], explored traditional architecture and cramped rooming houses in the same spirit. Today, screens within the scene (phones, surveillance cameras, video calls) are the newest form of the frame within a frame.",
  milestones: [
    { year: '17th century', text: 'Dutch interior paintings by de Hooch and Vermeer look through a doorway into the next room, a forerunner of the frame within a frame.' },
    { year: '1910s', text: 'Griffith and Billy Bitzer use irises and masks to narrow the frame around a detail that needs emphasis.' },
    { year: '1954', text: 'Rear Window turns its windows into little screens and makes looking the subject of the film.' },
    { year: '1956', text: 'The Searchers opens and closes with the same doorway, the most quoted image of this technique.' },
    { year: '1972', text: "The Godfather ends with a door closing in Kay's face." },
    { year: '2000', text: 'In the Mood for Love uses door cracks, mirrors and narrow corridors in almost every scene.' },
  ],
  artistry:
    "Frame within a frame is one of the few composition techniques that comes with a built-in metaphor: every doorway is a threshold, every window has someone looking and someone being looked at. That is why it suits directors who tell stories about boundaries: Ford with home and wilderness, Hitchcock with voyeuristic desire, Wong Kar-wai with gossip and public opinion. It is also cinema's most natural self-reflexive technique, because it reminds the audience that they too are looking through a frame.\n\nThat very richness of meaning makes it easy to overuse. In many recent television series and art films, shooting through a doorway has become the cheapest way to make a dialogue scene look thoughtful. The sign of good use is that the frame changes or has consequences: the door closes, the character steps out of the frame, or the frame returns at the end of the film with a different meaning. A frame within a frame that appears once, at the right moment, is usually stronger than ten pretty ones scattered evenly.",
  ratings: { difficulty: 2, impact: 4, ubiquity: 4, cost: 1 },
  moods: ['isolation', 'intimacy', 'mystery', 'tension', 'melancholy'],
  related: [
    { id: 'mirror-shot', note: 'A mirror is a special kind of frame: it both borders and doubles the character.' },
    { id: 'depth-staging', note: 'A foreground border is the first layer of staging in depth.' },
    { id: 'negative-space', note: 'Both make the character smaller, but one uses empty space and the other uses a surrounding object.' },
    { id: 'point-of-view', note: 'Looking through a crack in a door or binoculars is usually read as the point of view of a character who is watching.' },
    { id: 'silhouette', note: 'A dark border against a bright background, or a character silhouetted in a bright doorway, is the most natural way to light this technique.' },
    { id: 'iris-shot', note: 'The optical ancestor: narrowing the frame with a mask in the camera instead of with the set.' },
    { id: 'aspect-ratio', note: 'A frame within a frame changes the effective aspect ratio within the scene without changing the format.' },
  ],
  references: [
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Cinematic Storytelling', author: 'Jennifer Van Sijll', year: 2005, kind: 'book', note: 'Has a dedicated section on frame within a frame with script and image examples.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Framing (visual arts)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Framing_(visual_arts)' },
  ],
} satisfies Technique;
