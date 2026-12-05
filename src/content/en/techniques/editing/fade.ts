import type { Technique } from '../../../types';

export default {
  id: 'fade',
  category: 'editing',
  name: 'Fade',
  nameVi: 'Mờ dần, hiện dần',
  aliases: ['Fade in', 'Fade out', 'Fade to black', 'Fade to white', 'Dip to black', 'Fondu au noir'],
  tagline: 'The image sinks slowly into darkness like an eyelid closing, or rises gradually out of black like a new morning.',
  definition:
    'A fade is a transition in which the image moves gradually from a solid color, usually black, into the picture (fade in), or from the picture down into the solid color (fade out). A fade out followed by a fade in forms a transition between two scenes, with a few frames or a few seconds of pure black in between. Besides black, a fade can go to white or to another color.\n\nA fade differs from a [[dissolve]] in that the two images never overlap: there is always a gap between them, like the full stop at the end of a paragraph. Unlike a cut to black, a fade happens gradually, giving the audience time to let the emotion settle. In the grammar of [[classical-hollywood|classical Hollywood]], the fade marks the end of an act or a large jump in time, a heavier mark than the dissolve; American screenplays still open with FADE IN and close with FADE OUT.',
  purpose: [
    'Marking the end of a chapter: a fade out tells the audience that one part of the story has closed, like a chapter break in a novel.',
    'Letting emotion settle: a few seconds of the image dimming and the black screen keep the audience with what just happened before moving on.',
    'Signaling a long passage of time: a fade between two scenes suggests a longer interval than a straight cut or a dissolve.',
    'Simulating consciousness: a character fainting, drifting off to sleep, dying or waking up is rendered as the image sinking into or emerging from darkness.',
    'Setting rhythm and atmosphere: a slow fade brings a solemn, nostalgic feeling, quite different from the immediacy of a straight cut.',
  ],
  whenToUse: [
    'Opening and closing the film, or at the boundaries between major acts.',
    'After a scene of enormous emotional weight (a death, a parting) when the audience needs room to breathe.',
    'When a character loses consciousness, falls asleep, dies or comes to.',
    'Moving to a distant point in time: many years later, another season, another generation.',
    'Avoid it between scenes within one continuous run of action: a fade kills momentum and makes the film look dated, like a television commercial break.',
  ],
  howTo: [
    "Decide at the rough cut: a fade is strong punctuation, so mark the film's chapter breaks in advance and limit how many you use.",
    'Choose an ending shot with some stillness: a static frame or slow movement, so the fade out does not cut across an action in progress.',
    'Set the duration: a fade out ending a scene usually runs 1–3 seconds (24–72 frames at 24 fps); a fade in opening a scene can be shorter. A dip to black between two scenes is usually 6–12 frames on each side.',
    "In the editing software, use a fade or dip to color effect, or keyframe the clip's opacity over a black background. Choose the curve: linear for an even fade, or an ease-out curve that slows toward the end for a fade that feels softer to the eye.",
    'Handle the sound to match: audio can fade with the picture, fade before it, or carry across the black as a bridge into the next scene.',
    'Decide how long the black lasts: a few frames for a light transition, a few seconds for a heavy chapter break. In the black, the audience is very sensitive to sound, so consider holding silence or a distinct tone.',
    'For fades to white or to a color, check on a calibrated monitor and in the DI: a fade to white that is too bright can glare, and a color fade must hit exactly the intended hue.',
  ],
  pitfalls: [
    'Fading between every scene: the film loses its rhythm and looks like old television or amateur video.',
    'Several fade outs in a row at the end make the audience think the film has ended several times, dragging out the conclusion.',
    'A fade that is too fast looks like a technical glitch, and one that is too slow makes the scene ponderous; try several durations and review on a big screen.',
    'Forgetting the sound: the picture has gone black but the audio is chopped off abruptly or is still loud, ruining the sense of settling.',
  ],
  specs: [
    { label: 'Scene-ending fade out', value: '1–3 seconds (24–72 frames at 24 fps)' },
    { label: 'Dip to black', value: '6–12 frames on each side' },
    { label: 'Black in between', value: 'A few frames to a few seconds, depending on the weight of the break' },
    { label: 'Target color', value: 'Black (most common), white, or a thematic color' },
    { label: 'Curve', value: 'Linear, or slowing toward the end for a softer feel' },
  ],
  variants: [
    {
      name: 'Fade to black',
      text: 'The standard form: the image sinks into black, usually to end a scene, an act or the whole film.',
    },
    {
      name: 'Fade to white',
      text: 'The image blooms gradually into white, often suggesting death, transcendence, memory or sensory overload.',
    },
    {
      name: 'Fade to color',
      text: "The image sinks into a thematic color, like the red in Bergman's Cries and Whispers, turning the transition into part of a symbolic color system.",
    },
    {
      name: 'Dip to black',
      text: 'A very quick fade out and fade in back to back, a few frames on each side, used as a light beat of separation in modern editing, documentaries and online video.',
    },
  ],
  examples: [
    {
      film: 'Sunset Boulevard',
      year: 1950,
      director: 'Billy Wilder',
      scene:
        'In the final scene, Norma Desmond, now completely mad, descends the staircase before the newsreel cameras, believing she is making a picture. She advances straight toward the lens until her face fills the frame, the image blurs and then melts into black.',
      why: "The fade out closes the film at the very peak of Norma's delusion, and the image vanishes just as her lost glory did. The audience is left with that face in the darkness, with no further scene to soften it.",
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      scene:
        "The film opens in black, with only the voice of the undertaker Bonasera saying that he believes in America. His face emerges slowly out of the darkness in close-up, then a very slow zoom out, lasting more than two minutes, gradually reveals Don Corleone's dim study.",
      why: "The dialogue arrives before the image, and the face rising out of darkness feels like the audience stepping into an underworld. The slow fade in immediately establishes the film's somber atmosphere and solemn rhythm.",
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      director: 'Ingmar Bergman',
      scene:
        'Three sisters are gathered at a manor house where Agnes, one of them, is dying. Many scenes end not with a fade to black but with a fade to deep crimson, the same red that covers the walls, carpets and curtains of the house.',
      why: "Bergman turns a technical punctuation mark into part of the color symbolism: each time the screen sinks into red, the audience feels plunged into the characters' inner lives. Bergman once explained that since childhood he had imagined the soul as having shades of red.",
    },
    {
      film: 'The Lord of the Rings: The Return of the King',
      year: 2003,
      director: 'Peter Jackson',
      craft: 'Editing: Jamie Selkirk',
      scene:
        "After the Ring is destroyed, the film closes its storylines one by one: Frodo waking in Minas Tirith, Aragorn's coronation, the hobbits returning to the Shire, the departure at the Grey Havens. Many scenes end with the image fading out, and then a new scene begins.",
      why: 'Each fade is a natural ending, so the audience feels the film end several times; this is the most familiar complaint about the film, though many fans see it as a necessary farewell after three installments. The example shows the power of the fade as punctuation, and the cost of placing too many full stops in a row.',
    },
  ],
  history:
    'In the silent era, fades were made in the camera: the operator gradually closed the aperture or an adjustable shutter during the take, so the image darkened on the negative. The fade, along with the [[iris-shot|iris]], appeared around the 1900s and became common in the 1910s, when feature films needed breaks between their parts. Because it was done in camera, every fade decision had to be made at the time of shooting.\n\nFrom the 1930s, labs and the optical printer made it possible to create fades and dissolves in post-production, and Hollywood developed a strict grammar: the straight cut for continuity within a scene, the dissolve for a short passage of time, the fade for the end of a sequence or a long jump. The fade became tied to the formal, unhurried storytelling rhythm of that period.\n\nFrom the late 1950s, the [[french-new-wave|French New Wave]] and then [[new-hollywood|New Hollywood]] gradually replaced optical transitions with straight cuts, and the fade became a deliberate choice rather than a default. Television kept the fade to black as the act break before commercials. In the era of nonlinear editing, the fade is just a drag-and-drop effect, so it is easily overused in amateur video; in professional films, it is usually reserved for openings, endings and moments that need a genuine pause.',
  milestones: [
    { year: '1900s–1910s', text: 'Fades are made in the camera by closing the aperture or shutter, and together with the iris become the break between parts of a film.' },
    { year: '1930s', text: 'The optical printer moves fades and dissolves into post-production; classical grammar reserves the fade for major breaks.' },
    { year: '1950', text: "Sunset Boulevard ends on Norma Desmond's face blurring and then fading into darkness." },
    { year: '1960s', text: 'The New Wave and other young movements gradually replace optical transitions with straight cuts; the fade is no longer the default.' },
    { year: '1972', text: "Bergman's Cries and Whispers replaces fades to black with fades to red, turning the transition into color symbolism." },
    { year: '1990s', text: 'Nonlinear editing turns the fade into a drag-and-drop effect, so common that it is easily overused.' },
    { year: '2003', text: 'The repeatedly fading ending of The Return of the King becomes the familiar example of the cost of too many fades.' },
  ],
  artistry:
    "The fade is cinema's punctuation, and like all punctuation, its value lies in where it is placed. In classical films it gives the story the breathing rhythm of a novel, divided into clear chapters. The black between two scenes is not empty: it is when the audience reflects on what they have just seen, and a good director knows how long that silence should last. Filmmakers like Bergman went further and made the fade part of their symbolic system, so that even the color of the empty screen carries meaning.\n\nToday the fade is seen as an old-fashioned, even clumsy choice when used between ordinary scenes; modern pacing favors straight cuts and the [[smash-cut|smash cut]]. Precisely because it is rare, a well-placed fade now carries more weight than before. Its limitation is that it always means an ending: use too many, as at the close of The Return of the King, and the audience will keep thinking the film is over.",
  ratings: { difficulty: 1, impact: 2, ubiquity: 4, cost: 1 },
  moods: ['calm', 'melancholy', 'nostalgia', 'dreamlike'],
  related: [
    { id: 'dissolve', note: 'Its closest relative: a dissolve superimposes two images, while a fade passes through a solid color; a dissolve usually signals a shorter passage of time.' },
    { id: 'standard-cut', note: 'The opposite in speed: a straight cut is instant and neutral, a fade slow and loaded with a sense of ending.' },
    { id: 'iris-shot', note: 'A parallel transition of the silent era: the image closes down through a circle instead of darkening evenly across the frame.' },
    { id: 'smash-cut', note: 'The opposite extreme: a smash cut strips away the pause that a fade gives the audience.' },
    { id: 'color-symbolism', note: 'A fade to a thematic color turns the transition into part of a symbolic color system.' },
    { id: 'silence', note: 'The black between fade out and fade in often comes with a stretch of silence, doubling the sense of settling.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'A history of transition technique, from in-camera fades to the optical printer.' },
    { title: 'Film transition', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Film_transition' },
  ],
} satisfies Technique;
