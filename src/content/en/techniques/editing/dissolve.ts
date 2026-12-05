import type { Technique } from '../../../types';

export default {
  id: 'dissolve',
  category: 'editing',
  name: 'Dissolve',
  nameVi: 'Chồng mờ',
  aliases: ['Cross-dissolve', 'Lap dissolve', 'Mix', 'Fondu enchaîné'],
  tagline: 'The old image fades as the new one emerges, and in that moment of overlap two points in time share a single frame.',
  definition:
    'A dissolve is a transition in which the outgoing shot fades away while the incoming shot fades up, the two images overlapping for a short stretch. At the midpoint of the transition, each image is at roughly half strength, and the highlights of one show through the shadows of the other. Common durations run from 12 to 48 frames, half a second to two seconds at 24 fps; a slow dissolve can last five or six seconds.\n\nUnlike the instant, neutral [[standard-cut|straight cut]], the dissolve carries meaning of its own: in classical grammar it signals that time has passed or the location has changed, while also suggesting a soft, associative relationship between the two images. Unlike a [[fade]], a dissolve does not pass through black, so it does not feel like a full stop. Unlike [[superimposition]], the overlap here is only transitional: by the end, the old image always disappears completely.',
  purpose: [
    'Signaling the passage of time: audiences are used to reading a dissolve as “a little later” or “many years later,” so the editor needs no extra title card or line of dialogue to explain.',
    'Linking two images by association: during those few seconds of overlap, the two images are read together, a face and a landscape, an object and a memory, producing a comparison that a cut cannot.',
    'Softening the rhythm: a dissolve slows the perceived pace of a passage, letting the audience breathe after a heavy scene or easing them into a dreamy state.',
    'Leading into a flashback or a dream: in classical films, a dissolve with a musical transition is the familiar signal that the story is leaving the present.',
    'Compressing a long process: a chain of dissolves packs a journey, a harvest season or a career into a few dozen seconds while keeping a sense of continuity.',
  ],
  whenToUse: [
    'Moving between two scenes separated by a significant interval of time that you want the audience to feel.',
    'Montage sequences that compress time: training, travel, construction, changing seasons.',
    'The entrances and exits of flashbacks, dreams and hallucinations.',
    'When two images are related in shape or meaning and you want them to coexist for a moment (a match dissolve).',
    'Avoid using it to patch a bad cut between two shots in the same scene: a dissolve within a continuous scene will be read as “time has passed” and will confuse the flow.',
  ],
  howTo: [
    'Plan it on set: if you intend to dissolve, let the camera run at least 2–3 extra seconds at the end of the outgoing shot and the start of the incoming one, because the overlapping footage comes from exactly those extra seconds.',
    'Choose two images whose compositions complement each other: place the dark areas of one over the bright subject of the other so the midpoint does not turn into a murky gray mass. For a match dissolve, match the position, shape and direction of movement of the subject between the two frames.',
    'In the editing software (Avid, Premiere, Resolve), place a Cross Dissolve at the edit point; center it on the cut, or offset it entirely to one side depending on which image you want to appear earlier.',
    'Choose the duration by meaning: 8–12 frames for a smooth transition that is almost a cut; 24–48 frames for a classical scene transition; 3–6 seconds for a flashback or lyrical passage.',
    'Adjust the opacity curve: a linear dissolve sometimes makes the brightness dip in the middle; try an additive or film dissolve, or keyframe the opacity of each layer to keep the brightness even.',
    "Move the sound with the picture: crossfade effects and music over the same duration, or bring in the next scene's audio a few frames early to lead the audience through the transition.",
    'Review at real speed on a big screen: a dissolve that looks fine on the timeline can reveal banding, grain noise, or two faces overlapping in an unintentionally comic way.',
  ],
  pitfalls: [
    'Dissolving between every scene makes the film sluggish and dated; save it for places where the passage of time truly matters.',
    'Overlapping two images that both have many bright details turns the midpoint into an illegible smear. Try reversing the order of the shots or choosing frames with large dark areas.',
    'Using a dissolve to hide a performance or continuity error within a single scene: the audience will wrongly understand that time has just passed.',
    'Missing handles force the software to repeat a frozen frame at the edge, causing a stutter mid-transition. Always shoot extra and keep the handles when exporting the EDL.',
  ],
  specs: [
    { label: 'Transition length', value: '8–12 frames (smooth), 24–48 frames (classical), 3–6 seconds (lyrical)' },
    { label: 'Required handles', value: "At least half the dissolve's length on each side of the edit point" },
    { label: 'Alignment', value: 'Centered on the cut, starting at the cut, or ending at the cut' },
    { label: 'Sound', value: "Crossfade of the same length, or lead in the next scene's audio a few frames early" },
    { label: 'Film era', value: 'Made in camera or on the optical printer, with the length decided in advance' },
  ],
  variants: [
    {
      name: 'Standard cross-dissolve',
      text: 'The two images change opacity in opposite directions over the same stretch. The default on every editing program, used for time transitions.',
    },
    {
      name: 'Match dissolve',
      text: 'The two images share a shape or position, like the drain and the eye in Psycho. The resemblance turns the transition into a metaphor.',
    },
    {
      name: 'Dissolve chain',
      text: 'Many consecutive dissolves link short shots into a montage, usually to compress a journey or a long process into a few dozen seconds.',
    },
    {
      name: 'Slow dissolve',
      text: 'Stretched over several seconds, to the point where the two images coexist like a temporary superimposition. Suited to flashbacks, lyrical passages, or moments when you want the audience to compare two points in time.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Editing: Robert Wise',
      scene:
        'The opening sequence: the camera advances past the iron fence, the No Trespassing sign and the desolate grounds of the Xanadu estate in a chain of dissolves. Through each transition, the single lit window of the castle stays in almost the same position in the frame.',
      why: "The dissolve chain carries the audience over a long distance while holding a fixed visual anchor, creating the feeling of being drawn steadily toward Kane's secret before the film enters the room where he dies.",
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Editing: George Tomasini',
      scene:
        'After Marion is murdered, the camera moves in on the drain where water mixed with blood swirls away, then slowly dissolves to an extreme close-up of her wide, motionless eye, the camera rotating and pulling back.',
      why: "The swirl of the drain and the iris of the eye line up during the overlap, as if Marion's life had just slipped down the drain. The match dissolve links the two images by shape and turns association into a chill down the spine.",
    },
    {
      film: 'La Jetée',
      year: 1962,
      director: 'Chris Marker',
      scene:
        "The film consists almost entirely of still photographs. In the passage where the woman lies sleeping, close-ups of her face dissolve into one another, the differences between images growing ever smaller, until the picture turns into the film's only moving shot: she opens her eyes and blinks.",
      why: 'Here the dissolve does the work of motion itself: it fills the gaps between frozen moments. When the chain of dissolves reaches real movement, the audience feels life returning like a miracle.',
    },
    {
      film: 'The Godfather Part II',
      year: 1974,
      director: 'Francis Ford Coppola',
      craft: 'Editing: Peter Zinner, Barry Malkin, Richard Marks',
      scene:
        'The film interweaves two timelines forty years apart: Michael in the 1950s and the young Vito in New York. One typical transition: Michael asks whether the child he has just lost was a boy or a girl, and the image slowly dissolves to the young Vito anxiously tending little Fredo, who has pneumonia.',
      why: 'The slow dissolve holds both fathers on screen in the same moment, forcing the audience to compare them. Many critics have noted that later, once Michael has lost his family, the transitions to the past are no longer dissolves but cuts.',
    },
    {
      film: 'The Holdovers',
      year: 2023,
      director: 'Alexander Payne',
      craft: 'Editing: Kevin Tent',
      scene:
        'Over the Christmas break of 1970 at a boarding school, Paul Hunham yells at a student at the dinner table over a remark about Mary, the head cook who has just lost her son in Vietnam. His furious face lingers on screen for a long time as the image dissolves to him out in the hallway.',
      why: "Editor Kevin Tent has said that at first some people thought the unusually long transition was a mistake; he kept it deliberately because he did not want to leave Paul Giamatti's face too soon. The character's anger and embarrassment have not yet faded before they spill into the next scene. Tent said the team always used dissolves, but a few of the very long transitions in the film were inspired by Hal Ashby's The Last Detail (1973), helping to give it the look of 1970s American cinema.",
    },
  ],
  history:
    'Before cinema, the effect already lived in nineteenth-century magic lantern shows under the name “dissolving views”: two lanterns aimed at the same screen, and the operator gradually covered one while uncovering the other so that a landscape by day turned into night, summer into winter. Cinema inherited both the effect and that way of reading it. Georges Méliès was one of the first to use dissolves to link scenes, as in Cendrillon (1899) and A Trip to the Moon (1902).\n\nIn the silent era, dissolves were made in the camera: the operator gradually closed the shutter at the end of a shot, wound the film back exactly the right number of frames, then gradually opened it while shooting the next shot. A few turns of the crank off and both scenes were ruined. When the optical printer became standard lab equipment in the 1930s, dissolves were created from two separate rolls of film; the editor only had to mark the starting point and the length.\n\nIn the [[classical-hollywood|classical Hollywood]] system, the dissolve became standard punctuation: the cut for continuity within a scene, the dissolve for “a little later,” the fade for the end of an act. Montage sequences of the 1930s and 1940s were woven almost entirely from dissolves. From the 1960s, the [[french-new-wave|French New Wave]] and modern American films leaned toward straight cuts, trusting the audience to understand that time had passed; the dissolve gradually took on a classical, lyrical or nostalgic flavor.\n\nNonlinear editing turned the dissolve into a ready-made effect requiring a single click, leading to overuse in amateur video. In feature films, it is used less but more deliberately: for flashbacks, for lyrical passages, or as a consistent stylistic choice.',
  milestones: [
    { year: '19th century', text: 'Magic lantern shows popularize “dissolving views,” transitions made with two overlapping lanterns.' },
    { year: '1899', text: 'Méliès uses dissolves to link the scenes of Cendrillon, one of the early examples of the dissolve as a transition.' },
    { year: '1930s', text: 'The optical printer moves the dissolve from the camera into the lab; Hollywood standardizes it as the sign of time passing.' },
    { year: '1941', text: 'Citizen Kane opens with a chain of dissolves advancing toward the lit window of Xanadu.' },
    { year: '1960s', text: 'The New Wave and modern American films switch to straight cuts between scenes; dissolves grow sparse.' },
    { year: '1990s', text: 'Nonlinear editing makes the dissolve the default effect in every editing program.' },
  ],
  artistry:
    "The dissolve is cinema's way of saying “and then” in pictures. Its power lies not at either end of the transition but in the middle, when the two images coexist and the audience is forced to read them as one. The dissolves people remember all exploit that middle ground: the drain becoming an eye in Psycho, two fathers touching across forty years in The Godfather Part II, still photographs coming to life in La Jetée.\n\nThe weakness of the dissolve is that it easily becomes a habit and easily dates a film. A modern film that dissolves between every scene will seem slow, soft, even sentimental; the long dissolve with piano music has become a cliché of romantic television dramas and wedding videos. Because the straight cut is the default today, every dissolve becomes an accent the audience can feel, so it needs a reason. The best users of the dissolve treat it as a decision about meaning, not a way to soften a join.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['nostalgia', 'dreamlike', 'melancholy', 'calm'],
  related: [
    { id: 'standard-cut', note: 'The opposite: a straight cut changes the image instantly and neutrally, while a dissolve stretches the change out and carries its own meaning of time passing.' },
    { id: 'fade', note: 'From the same family of optical transitions, but a fade passes through black and creates a stronger break; a dissolve joins the two images directly.' },
    { id: 'superimposition', note: 'A dissolve is a fleeting superimposition; a superimposition is a dissolve held so the two images coexist for a long time.' },
    { id: 'match-cut', note: 'The match dissolve is a sibling of the match cut: both link two images by shape, but the dissolve lets them overlap for a moment.' },
    { id: 'montage', note: 'Classical time-compressing montage sequences are usually joined by consecutive dissolves.' },
    { id: 'elliptical-editing', note: 'The dissolve is one of the traditional signals telling the audience that a stretch of time has been left out.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Definition and role of the dissolve within the system of transitions.' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Dissolve (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Dissolve_(filmmaking)' },
  ],
} satisfies Technique;
