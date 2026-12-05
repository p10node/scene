import type { Technique } from '../../../types';

export default {
  id: 'negative-space',
  category: 'composition',
  name: 'Negative Space',
  nameVi: 'Không gian âm',
  aliases: ['Empty space', 'Ma'],
  tagline: 'Most of the frame is left empty, sky, wall, darkness or water, and that emptiness speaks for the character.',
  definition:
    'Negative space is the part of the frame that does not contain the subject: a stretch of sky, a bare wall, a floor, fog, darkness, or a uniform out-of-focus area. In a composition built on negative space, this part dominates the frame, usually two thirds of it or more, while the subject (the positive space) is made small or pushed into a corner or against an edge.\n\nThe emptiness here is not leftover space but a mass with visual weight, its shape and tonality carefully calculated. It differs from ordinary [[headroom-lead-room]] in degree: the empty space goes far beyond what balance requires and becomes the content of the frame. It also differs from [[frame-within-frame]]: instead of surrounding the character with objects, it leaves the character stranded in emptiness.',
  purpose: [
    'Express loneliness: a small figure in an empty frame immediately shows the audience the distance between that person and everyone and everything else.',
    'Create invisible pressure: a large empty space above or behind a character weighs down on them like an institution, a faith, the past, or a threat that has not yet shown itself.',
    'Make room for what is absent: an empty half of the frame beside a person evokes the one who should have been there.',
    'Soften and slow down: little information in the frame lets the eye rest, suiting a contemplative rhythm.',
    'Create suspense: a dark or empty area behind the character makes the audience wait for something to fill it.',
    'Emphasize scale: the vast emptiness of a desert, an ocean or outer space makes people small without any need for commentary.',
  ],
  whenToUse: [
    'After a loss: a character alone in a room, the empty space taking the place of the one who has gone.',
    'A character facing a force greater than themselves: a church, a court, nature, the void.',
    'Horror and thriller scenes that need the audience to imagine what is lurking in the empty area.',
    'Minimalist and slow films, where each frame needs time to be looked at.',
    'A quiet moment before or after a climax, to let the emotion settle.',
    'Avoid it when the scene needs information and a fast pace: an empty frame will read as slow and hollow.',
  ],
  howTo: [
    'Find a clean background: a bare wall, a cloudless or evenly overcast sky, water, a field, an empty parking lot. Clear every stray object from the area you plan to leave empty.',
    'Move the camera back or use a 24–35mm wide lens so the subject takes up only 5–20% of the frame. For close-ups, keep the shot size but tilt or pan to push the person to the edge and open up the empty space.',
    'Decide where the empty space goes: above the head suggests pressure from above, behind the head suggests unease, in front of the face suggests waiting, all around suggests being lost.',
    'Keep the empty space uniform in tone and color. Meter it so it does not blow out to white or crush to solid black unless intended; a difference of 1–2 stops from the subject is enough to separate them.',
    'Place the subject where contrast with the background is highest: dark clothing against a bright wall, a lit face against a dark background. The subject is small but must read instantly.',
    'Hold the frame long enough, usually 5–10 seconds or more, and limit camera movement, so the audience has time to feel the emptiness.',
    'On a low budget: shoot up at the sky from a low angle, use a plain painted wall, or open up wide on a telephoto so the background melts into a field of color.',
  ],
  pitfalls: [
    'Visual clutter in the empty space: power outlets, signs, stains or a stray cloud pull the eye away from the subject. Clean up the location or change the angle.',
    'The subject disappears into the background for lack of contrast. The audience sees only an empty frame and does not know where to look.',
    'Emptiness without a dramatic reason: a frame as pretty as a design magazine cover but saying nothing about the character. The empty space must be tied to the state of the scene.',
    'Not accounting for crops for other screens: when cut from 2.39:1 to 16:9 or 9:16, the empty space vanishes or the subject gets cut off.',
    'Repeating it in every scene kills its effect. Empty space is strongest when set beside full frames.',
  ],
  specs: [
    { label: 'Subject area', value: 'About 5–20% of the frame; the rest is a uniform background' },
    { label: 'Lens', value: '24–35mm for wide shots; a fast telephoto wide open to blur the background' },
    { label: 'Contrast with background', value: '1–2 stops, enough to separate the subject while keeping detail in the background' },
    { label: 'Hold duration', value: 'Usually 5–10 seconds or more' },
    { label: 'Suitable backgrounds', value: 'Sky, bare walls, water, fog, darkness, snow' },
  ],
  variants: [
    {
      name: 'Bright empty space',
      text: 'A white or evenly bright background: snow, fog, whitewashed walls, a white room. Suggests sterility, emptiness, the surreal or purity.',
    },
    {
      name: 'Dark empty space',
      text: 'The character is an island of light in a sea of black. Suggests isolation, mystery, danger. Usually paired with low-key lighting.',
    },
    {
      name: 'Empty space above',
      text: 'The character at the bottom of the frame, with ceiling, sky or wall above. An extreme form of headroom, suggesting pressure from above.',
    },
    {
      name: 'Empty space behind',
      text: 'The character looks toward the near edge of the frame, with a large empty area behind their head. A form of short-siding, suggesting unease and being watched.',
    },
    {
      name: 'Empty frame',
      text: 'No subject at all: a room or a street after the character has gone. The emptiness becomes the entire content.',
    },
  ],
  examples: [
    {
      film: 'The Passion of Joan of Arc',
      year: 1928,
      director: 'Carl Theodor Dreyer',
      craft: 'Cinematography: Rudolph Maté',
      scene: 'The faces of Joan and her judges are shot in close-up against bare, almost white walls, with no furniture and no depth, the faces sometimes pushed right against the edge of the frame.',
      why: 'Stripping away the setting, Dreyer leaves only faces and white space. Joan seems to stand in a void, with nothing to shield her from the men judging her.',
    },
    {
      film: "L'Eclisse",
      year: 1962,
      director: 'Michelangelo Antonioni',
      craft: 'Cinematography: Gianni Di Venanzo',
      scene:
        "The film's final seven minutes: the camera returns to the street corner where the lovers arranged to meet, but neither of them comes. All that remains is the sidewalk, an unfinished building, a water barrel, streetlights slowly coming on.",
      why: "The characters' absence becomes the main event. These empty frames speak about the dissolved affair more clearly than any breakup scene could.",
    },
    {
      film: 'THX 1138',
      year: 1971,
      director: 'George Lucas',
      scene: "The film's prison is an endless white void with no walls and no horizon. The prisoners, dressed in white with shaved heads, float like small dots in the frame.",
      why: 'There are no bars; the emptiness itself is the prison. The audience loses every point of reference and feels the total control of a society that has erased all difference.',
    },
    {
      film: 'Gravity',
      year: 2013,
      director: 'Alfonso Cuarón',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene:
        'After debris destroys the shuttle, Ryan Stone is flung off the robotic arm and tumbles, growing smaller, into the pitch-black void, with only the sound of her breathing inside the helmet.',
      why: 'Space is absolute negative space: no up or down, nothing to hold on to. A body shrinking into the blackness shows the fear of being left behind in its purest form.',
    },
    {
      film: 'Under the Skin',
      year: 2013,
      director: 'Jonathan Glazer',
      craft: 'Cinematography: Daniel Landin',
      scene: 'Men follow the female protagonist into a black room with no visible walls or floor, then slowly sink beneath the surface of a glossy black liquid.',
      why: 'The uniform darkness erases all familiar space. The audience cannot gauge how big the room is, and that emptiness makes the predator all the more unfathomable.',
    },
  ],
  history:
    "The concept of negative space comes from fine art and design, where artists are taught to see the shape of the empty space around objects. East Asian traditions valued it very early: Chinese ink-wash painting has the practice of liubai, “leaving white”, using blank paper as clouds, water and void; Japanese aesthetics has the concept of ma, the interval and pause between things.\n\nEarly cinema rarely left the frame empty, because the 1.33:1 frame was fairly cramped and every meter of film was expensive. The great exception is The Passion of Joan of Arc (1928), for which Dreyer had expensive sets built and then shot almost nothing but faces against bare walls. Widescreen from 1953 changed the calculation: a 2.35:1 frame was too wide for a single face, and directors had to decide what to do with the rest. Westerns and epics filled it with landscape; Michelangelo Antonioni left it empty, placing his characters beside walls, buildings and deserted streets in his trilogy L'Avventura, La Notte and L'Eclisse (1960–1962).\n\nFrom then on, negative space became a hallmark of modern and minimalist cinema, from [[yasujiro-ozu|Ozu]], with his empty frames inserted between scenes, to the current of [[slow-cinema|slow cinema]]. The 2010s saw a wave of extreme use: Ida (2013) pushed its characters to the bottom of a 1.37:1 frame, and the television series Mr. Robot (2015) shoved people into the corners of the widescreen frame to express paranoia.",
  milestones: [
    { year: '1928', text: 'The Passion of Joan of Arc shoots faces against bare walls, discarding almost all of the setting.' },
    { year: '1953', text: 'CinemaScope widescreen creates a new problem: what to do with the excess frame around the character.' },
    { year: '1960–1962', text: "Antonioni's trilogy turns empty walls and deserted streets into images of modern alienation." },
    { year: '1971', text: 'THX 1138 builds a prison out of an endless white void.' },
    { year: '2013', text: 'Gravity, Under the Skin and Ida are released, each using a different kind of emptiness: the black of space, the black of the void, the gray of the Polish sky.' },
    { year: '2015', text: 'The television series Mr. Robot popularizes pushing characters into the corner of the frame with large empty space behind them.' },
  ],
  artistry:
    "Negative space demands that filmmakers trust the silence of the image. It goes against the instinct to fill the frame, and so it is often the mark of a confident auteur: Dreyer, Antonioni, Ozu, and later Glazer or Pawlikowski. Critics value the technique because it hands the work to the audience. The frame does not say the character is lonely; it lets the viewer feel the distance for themselves.\n\nIts weakness is that it turns into a mannerism very easily. A tiny figure in the corner of the frame against a concrete wall has become a familiar image in art films and high-end advertising, to the point of being predictable. Empty space only means something when it corresponds to something specific in the story: the absent lovers in L'Eclisse, God in Ida, death in Gravity. It is also picky about screens: on a phone, a character occupying 5% of the frame all but disappears, something online content creators need to consider.",
  ratings: { difficulty: 2, impact: 4, ubiquity: 3, cost: 1 },
  moods: ['isolation', 'melancholy', 'calm', 'vulnerability', 'dread'],
  related: [
    { id: 'headroom-lead-room', note: 'The convention for the usual amount of space above the head and in front of the face; negative space is when you go far beyond it.' },
    { id: 'extreme-wide-shot', note: 'The shot size that most easily creates negative space: a person reduced to a dot in the landscape.' },
    { id: 'rule-of-thirds', note: 'Placing the subject on a third line is a moderate amount of empty space; negative space pushes that proportion much further.' },
    { id: 'frame-within-frame', note: 'The opposite way to isolate: surrounding the character with objects instead of leaving them in emptiness.' },
    { id: 'low-key-lighting', note: 'Darkness is the cheapest and most powerful source of negative space in interior scenes.' },
    { id: 'silhouette', note: 'A subject silhouetted against an empty bright background; the two techniques often appear together.' },
    { id: 'static-shot', note: 'A static camera and a long-held frame give the empty space time to take effect.' },
  ],
  references: [
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Discusses space, balance and the contrast between full and empty frames.' },
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Negative space', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Negative_space' },
  ],
} satisfies Technique;
