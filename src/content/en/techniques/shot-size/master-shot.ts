import type { Technique } from '../../../types';

export default {
  id: 'master-shot',
  category: 'shot-size',
  name: 'Master Shot',
  nameVi: 'Cảnh chủ (master)',
  aliases: ['Master', 'Master scene shot', 'Cover shot'],
  tagline: 'One camera position wide enough to record the whole scene from the first line to the last, the skeleton for every closer shot that follows.',
  definition:
    'A master shot records an entire scene, start to finish, from a position wide enough to see every character and every major movement. In the most common shooting approach, known as the master scene method, the crew shoots the master first, then repeats the same performance at closer sizes such as medium shots, [[over-the-shoulder|over-the-shoulders]] and [[close-up|close-ups]], collectively called coverage. In the edit, the editor cuts from the master into the closer shots and returns to the master whenever the audience needs to be reoriented.\n\nThe master differs from the [[establishing-shot]] in that it contains action: the actors play the whole scene within the frame. It is usually a [[wide-shot|wide shot]] or medium wide, either static or moving with the actors. When a director uses only the master without cutting to coverage, the master becomes a scene-length [[long-take|long take]], what the French call a plan-séquence.',
  purpose: [
    'Insurance for the edit: the master guarantees there is always a complete version of the scene, even if coverage is missing or unusable.',
    "Spatial orientation: the audience understands who stands where and who moves in which direction, so cuts to closer shots don't confuse them.",
    'Keep the performance continuous: the actors play the whole scene, and the rhythm and emotion flow without being broken into pieces.',
    'Create observational distance: when the film stays in the master for a long time, the audience watches the full set of relationships between characters as a witness and chooses where to look.',
  ],
  whenToUse: [
    'Almost every multi-character scene in a traditionally shot film, as the starting point for coverage.',
    'Scenes with lots of movement and entrances and exits, which need a clear spatial map.',
    'Physical comedy or dance scenes, where the whole body and real time are the joke or the performance.',
    'Observational films, when the director wants the audience to read the scene for themselves without being steered by cuts.',
    'Avoid relying on the master alone for a scene whose turning point lies in a small change on a face, unless that is a deliberate stylistic choice.',
  ],
  howTo: [
    'Rehearse the whole scene with the actors first (blocking), marking positions and paths on the floor.',
    'Choose a master position that shows every entrance and exit and every character, placing the camera on one side of the axis of action that all coverage will respect.',
    'A 24–35mm lens (Super 35) at 4–8 m depending on the number of people and the width of the room; T4–T5.6 to hold focus on a group at different depths.',
    'Light for the master first, because it is the hardest size: lamps must stay out of frame and every source needs a motivation. Coverage afterward only needs fine-tuning.',
    'Shoot the full master several times until you have one take usable from start to finish, then move to closer sizes in order from wide to tight.',
    'Keep detailed continuity notes: when the glass is picked up, on which line the actor stands, so coverage matches the master in the edit.',
    'Short on money and time: stage the scene so the master can stand on its own (actors move closer to the camera on the key beats), reducing the coverage you need to shoot.',
  ],
  pitfalls: [
    'A master so distant or flat that nobody uses it in the edit. Find an angle with depth and foreground so the master can stand on its own.',
    'Actors changing their performance between the master and coverage, which makes matching cuts very difficult. Keep pacing and actions consistent across takes.',
    "Shooting a master out of reflex and then discarding it entirely in the edit, wasting lighting time and the actors' energy. Decide in advance which part the master will be used for.",
    'Leaning too heavily on coverage, staging without intent and planning to fix it in the edit. The film becomes fragmented and lacks style.',
  ],
  specs: [
    { label: 'Shot size', value: 'Wide or medium wide' },
    { label: 'Lens', value: '24–35mm (Super 35)' },
    { label: 'Distance', value: '4–8 m depending on the number of characters' },
    { label: 'Aperture', value: 'T4–T5.6 to hold focus on the whole group' },
    { label: 'Duration', value: 'The full scene, usually one to several minutes' },
  ],
  variants: [
    {
      name: 'Static master',
      text: 'The camera stays put in a covering position. The approach of many classic films and of observational filmmaking.',
    },
    {
      name: 'Moving master',
      text: 'The camera follows the actors on a dolly or Steadicam, changing shot size within a single take to build its own wide-and-close structure.',
    },
    {
      name: 'Mini-master',
      text: 'A master for one part of a long scene, when the scene moves through several different areas of the location.',
    },
    {
      name: 'Master without coverage',
      text: 'The director shoots only the master and uses it intact, never cutting to coverage. The French call it a plan-séquence.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland',
      scene:
        "Kane's mother signs the papers handing the boy over to the banker Thatcher as guardian. The camera pulls back from the window, where the boy is playing in the snow outside, into the room, and holds the mother, Thatcher and the father in one deep frame throughout the negotiation.",
      why: 'Thanks to deep focus, the boy outside the window remains present in the frame at the very moment his fate is decided. A single continuous master replaces an entire string of cuts, letting the audience connect the layers of meaning themselves.',
    },
    {
      film: 'Jeanne Dielman, 23 quai du Commerce, 1080 Bruxelles',
      year: 1975,
      director: 'Chantal Akerman',
      craft: 'Cinematography: Babette Mangolte',
      scene: 'Jeanne peels potatoes, washes dishes and cooks dinner in her kitchen. Each scene is a single fixed, frontal shot lasting the real time of the task.',
      why: 'With no close-ups to guide them, the audience is forced to watch in full the domestic chores that cinema usually cuts out. When the order within those masters begins to slip, the smallest change becomes an alarm.',
    },
    {
      film: 'Stranger Than Paradise',
      year: 1984,
      director: 'Jim Jarmusch',
      craft: 'Cinematography: Tom DiCillo',
      scene:
        'Willie, his friend Eddie and his cousin Eva, visiting from Hungary, sit in a New York apartment, watching TV, eating dinner, bickering. Each scene is a single shot, separated by a stretch of black.',
      why: 'By dropping coverage entirely, Jarmusch lets the silences and awkwardness between the characters speak for themselves. The static master turns scenes in which almost nothing happens into a kind of deadpan comedy.',
    },
    {
      film: 'Songs from the Second Floor',
      year: 2000,
      director: 'Roy Andersson',
      scene: 'A series of disconnected scenes in a gray Nordic city: offices, corridors, a party, a train station. Each scene is a wide static frame, meticulously staged in the studio.',
      why: 'Each master is composed like a painting: background and minor characters all have a purpose. With no cuts, the audience has to scan the frame to find the joke or the sorrow.',
    },
    {
      film: 'Hunger',
      year: 2008,
      director: 'Steve McQueen',
      craft: 'Cinematography: Sean Bobbitt',
      scene:
        'Bobby Sands and Father Dominic sit facing each other in the prison visiting room, arguing about the coming hunger strike. Most of the conversation is a single static shot looking across at the two men in profile, about seventeen minutes long.',
      why: "The uncut master hands complete control to the actors and the dialogue. The audience is held at an observational distance with no close-up to release them, so Sands's decision carries the weight of a real argument.",
    },
  ],
  history:
    'The master scene method took shape in the American studio system as breaking scenes into several sizes became standard. In the early sound era of the late 1920s, many studios shot with several cameras at once, housed in soundproof booths, to record a whole dialogue scene in one go, because the soundtrack could not yet be easily cut. Once cameras were blimped and sound recording became more flexible, crews went back to a single camera and repeated takes: master first, then medium shots, then close-ups.\n\nThis method gave great power to the cutting room and the producers, since there was plenty of material to choose from. Some directors responded by shooting little coverage: John Ford is often said to have cut in the camera, shooting only what he intended to use so the studio would find it hard to re-edit the film its own way. [[orson-welles|Orson Welles]] and [[gregg-toland|Gregg Toland]] in Citizen Kane (1941), along with William Wyler, used deep, long masters in place of cuts; André Bazin praised this approach because it let the audience choose where to look.\n\nFrom the 1970s, filmmakers such as Chantal Akerman, Hou Hsiao-hsien and later Roy Andersson made the static master without coverage the foundation of their style, linked to the tradition of [[slow-cinema|slow cinema]]. Commercial films in the digital era, by contrast, often shoot with two or three cameras at once, running master and coverage in parallel, and many films almost never return to the master in the final cut.',
  milestones: [
    { year: '1910s', text: 'Analytical editing takes shape; the covering wide shot becomes the base from which to cut into closer sizes.' },
    { year: 'c. 1929', text: 'Early sound films shoot a scene with multiple cameras in soundproof booths, recording the whole scene in one take.' },
    { year: '1930s', text: 'Cameras are blimped; the master-first, coverage-after process becomes the Hollywood standard.' },
    { year: '1941', text: 'Citizen Kane uses long, deep-focus masters in place of strings of cuts.' },
    { year: '1975', text: 'Jeanne Dielman builds almost the entire film out of static frontal masters.' },
    { year: '2008', text: 'Hunger holds a dialogue scene of about seventeen minutes in a single static master.' },
  ],
  artistry:
    'For André Bazin, not cutting was a choice about how to see the world: when the film stays in the master, the audience is free to scan the frame and draw its own meaning, rather than being told by the cut what to look at. The best masters, from Citizen Kane to Hunger, have composition and staging rich enough for one frame to hold several layers of action and relationship.\n\nIn industry practice, the master is often just insurance, shot to have it and then chopped up in the edit. That approach is safe but easily produces films with no visual point of view, because every decision is pushed to the editing room. On the other hand, a long uncut master can also become a showpiece or grow tiresome if the staging is poor. The value of the master lies in the director knowing what that frame holds that a string of cuts could not.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 2 },
  moods: ['objectivity', 'realism', 'calm'],
  related: [
    { id: 'establishing-shot', note: "Easily confused: the establishing shot introduces a place in a few seconds, while the master records the scene's full performance." },
    { id: 'wide-shot', note: 'The most common size for a master.' },
    { id: 'long-take', note: 'A master that never cuts to coverage becomes a scene-length long take.' },
    { id: 'deep-focus', note: 'Deep focus lets a master hold action on several planes, reducing the need to cut closer.' },
    { id: 'shot-reverse-shot', note: 'The most familiar coverage shot after the master in a dialogue scene.' },
    { id: '180-degree-rule', note: 'The master position sets the axis of action that all coverage must respect.' },
  ],
  references: [
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Essays on Welles, Wyler and the value of the uncut shot.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'The process of staging the master and coverage.' },
    { title: 'Master shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Master_shot' },
  ],
} satisfies Technique;
