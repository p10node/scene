import type { Technique } from '../../../types';

export default {
  id: 'montage',
  category: 'editing',
  name: 'Montage',
  nameVi: 'Dựng montage',
  aliases: ['Montage sequence', 'Soviet montage'],
  tagline: 'Months of training, an entire marriage or an uprising compressed into a few minutes of images joined by music and by idea.',
  definition:
    "Montage has two meanings. In French and in European theory, montage simply means editing, and for the [[soviet-montage|Soviet montage]] school it is a principle: meaning arises from the collision between shots rather than residing in each shot on its own. In Hollywood usage and in today's industry, a montage is a sequence of many short shots, usually without dialogue and laid over music, that compresses a long process into a few dozen seconds or a few minutes.\n\nA montage sequence looks like a series of selected moments: punching a heavy bag, running up steps, sweat, a clock, a calendar page. Unlike [[cross-cutting]], montage does not follow parallel actions in real time; unlike [[elliptical-editing|elliptical editing]] within a scene, it abandons continuity altogether to tell the story through representative samples. This entry covers both meanings, because the Hollywood montage sequence is the pragmatic descendant of Soviet theory.",
  purpose: [
    'Compressing time: telling a process that lasts weeks or years (training, falling in love, building, decline) in a few minutes while the audience still feels its duration and effort.',
    'Generating meaning through collision: placing two images side by side so the audience draws a third idea, a concept no single image could contain.',
    'Building emotion through rhythm and music: shot length, cutting speed and the score build an emotional climax without dialogue.',
    'Summarizing a state: a chain of discrete images paints a city, an era, an addiction or a loneliness.',
    "Changing the film's pace: after long dialogue scenes, a montage sequence lets the audience breathe and pushes the story quickly into the next act.",
  ],
  whenToUse: [
    'A character needs to change over a long stretch (practicing, learning, falling) and the story does not need every concrete step.',
    'Recounting an entire life, relationship or historical period in the opening or at the transition between two acts.',
    'Conveying an abstract idea (power, violence, revolt) through visual association rather than dialogue.',
    'Depicting repetition and addiction: a chain of small actions repeated over and over, faster each time.',
    'Avoid using montage to skim over the most important character development: the audience will feel the change has not been earned.',
  ],
  howTo: [
    'Define the start and end points of the process to be compressed and a visual marker of progress: a falling endurance time, a house rising, hair turning gray.',
    'List 10–30 representative moments, each a short shot carrying one clear idea. Favor concrete details and close-ups over generic wide shots.',
    'Shoot each moment tightly but leave 2–3 seconds of handles at the head and tail. Change weather, costume and light between shots to mark the passage of time.',
    'Choose the music before editing, or cut to temp music: a Hollywood-style montage is usually cut on the beat, and the musical climax coincides with the moment of success.',
    'Assemble with a rising structure: shots of 2–4 seconds at the start, shrinking to 0.5–1 second at the climax. Place contrasting or similar images side by side to create meaning rather than simply arranging them in chronological order.',
    'Use supporting transitions where needed: dissolves for slowly drifting memories, whip pans or match cuts for a fast pace, superimpositions for flashback chains.',
    'Check the ending: the audience must see clearly that the character or situation has changed since the start of the sequence.',
  ],
  pitfalls: [
    'Cliché: jogging at dawn, calendar pages falling one by one, spinning newspapers have been used so often they have become a joke. Find expressions specific to the characters and the world of the film.',
    "Using montage to paper over something the script has not resolved, leaving the character's change unconvincing.",
    'Letting the music do all the work: the images merely illustrate the song, and without the music the sequence collapses. Every shot needs to carry a piece of information or a step forward.',
    'Lack of structure: shots of the same length and the same size with no progression make the sequence drag even if it lasts only two minutes.',
  ],
  specs: [
    { label: 'Number of shots', value: 'About 10–40 shots for a 1–4 minute sequence' },
    { label: 'Shot length', value: '2–4 seconds at the start, shrinking to 0.5–1 second at the climax' },
    { label: 'Sound', value: 'Music laid over the top, usually dropping or lowering production sound' },
    { label: 'Supporting transitions', value: 'Cutting on the beat, dissolves, whip pans, superimpositions' },
  ],
  variants: [
    {
      name: 'Metric montage',
      text: 'Cutting according to the absolute length of the shots, regardless of content within the frame; the shots grow shorter to raise the tempo. Eisenstein classed this as the most elementary form.',
    },
    {
      name: 'Rhythmic montage',
      text: 'Shot length is determined by movement within the frame, like the marching rhythm of the soldiers on the Odessa Steps.',
    },
    {
      name: 'Tonal montage',
      text: 'Joining shots by their shared emotional tone: light, mist, the rhythm of rippling water, creating a unified atmosphere.',
    },
    {
      name: 'Intellectual montage',
      text: 'Juxtaposing images to produce an abstract concept, like the three stone lions in Battleship Potemkin or the slaughterhouse scene in Strike.',
    },
    {
      name: 'Hollywood montage sequence',
      text: 'A sequence of many short shots laid over music that compresses time along a progression: training, romance, rise, decline. From the 1930s, the major studios had people and departments dedicated to making these sequences.',
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Editing: Sergei Eisenstein',
      scene: 'After the battleship shells the military headquarters in Odessa, Eisenstein joins three shots of three stone lions in three different poses: sleeping, raising its head, standing up.',
      why: 'Three motionless statues are edited into a single lion waking up, an image that exists nowhere but on the editing bench. The audience reads one idea: the people have risen. It is the classic example of montage creating meaning through juxtaposition.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Editing: Robert Wise',
      scene:
        "Kane's first marriage is told through a series of breakfasts at the same table, linked by fast whip pans. From affectionate, the couple gradually speak less, argue, and then fall silent, each holding a newspaper at opposite ends of the table.",
      why: 'Years of marriage are compressed into about two minutes. Because the same setting repeats, the audience can measure the estrangement through the length of the table, the gestures and the ever-shorter lines of dialogue.',
    },
    {
      film: 'Rocky',
      year: 1976,
      director: 'John G. Avildsen',
      craft: 'Editing: Richard Halsey, Scott Conrad',
      scene:
        "Rocky trains for the fight: running through the streets of Philadelphia at dawn, punching sides of beef hanging in a cold store, doing one-armed push-ups, then running up the steps of the Philadelphia Museum of Art and raising his arms at the top, to Bill Conti's “Gonna Fly Now.”",
      why: 'In just a few minutes, a washed-up boxer becomes a man ready to step into the ring. The first time he ran up the steps, earlier in the film, Rocky was exhausted; this time he reaches the top. The rising structure and the music made this sequence the template for every training montage that followed.',
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Editing: Jay Rabinowitz',
      scene:
        'Every time the characters take drugs, the film inserts an ultra-short chain of repeated extreme close-ups: a rolled banknote, white powder, a blood vessel, a dilating pupil, accompanied by exaggerated sound. The whole chain lasts only a few seconds.',
      why: 'The fast, repetitive montage turns addiction into a mechanical ritual. Each time the chain returns, the audience sees the characters losing more control, and toward the end of the film the cutting rhythm grows ever more frenzied.',
    },
    {
      film: 'Up',
      year: 2009,
      director: 'Pete Docter',
      craft: 'Editing: Kevin Nolting',
      scene:
        "The “Married Life” sequence tells the shared life of Carl and Ellie in about four minutes without dialogue: the wedding, fixing up the house, dreaming of a child and learning they cannot have one, saving for a trip to Paradise Falls, then old age and illness, set to Michael Giacchino's score.",
      why: 'The montage compresses several decades into a few minutes and still finds room for happiness, loss and a climax. The recurring musical theme changes color with each stage, while the savings jar broken open again and again counts each postponed dream.',
    },
  ],
  history:
    "The French word montage means assembly. In Soviet Russia in the early 1920s, Lev Kuleshov's experimental workshop showed that the same shot changes meaning when placed beside different shots, what later became known as the [[kuleshov-effect|Kuleshov effect]], and young directors came to see editing as the essence of cinema. [[sergei-eisenstein|Sergei Eisenstein]] developed a theory of montage as conflict: two shots collide to produce a new concept. In his writings of the late 1920s, he classified montage as metric, rhythmic, tonal, overtonal and intellectual. Vsevolod Pudovkin, by contrast, emphasized montage as linkage, building a scene brick by brick.\n\nHollywood took up montage pragmatically. From the 1930s, the major studios used montage sequences to compress time: falling calendar pages, spinning newspapers, a train running across a map. Slavko Vorkapich, a Serbian-American, became famous for such sequences in many MGM films, and Don Siegel headed the montage department at Warner Bros. before becoming a director.\n\nFrom the 1970s, the montage sequence became tightly bound to pop music and film scores: Rocky (1976) set the template for the training montage, and 1980s music videos brought cutting on the beat into popular visual language. By 2004, Team America: World Police featured an entire song mocking the training montage, a sign that the form had become a cliché. But the Soviet principle lives on in films such as Requiem for a Dream (2000), where montage is a way of rendering a psychological state rather than merely compressing time.",
  milestones: [
    { year: 'early 1920s', text: "Lev Kuleshov's experimental workshop in Moscow demonstrates that the meaning of a shot depends on the shot placed next to it." },
    { year: '1925', text: "Eisenstein's Strike and Battleship Potemkin bring the theory of montage as conflict to the screen." },
    { year: '1929', text: 'Eisenstein classifies the methods of montage: metric, rhythmic, tonal, overtonal and intellectual.' },
    { year: '1930s', text: 'Hollywood studios use montage sequences to compress time; Slavko Vorkapich becomes famous for his sequences at MGM.' },
    { year: '1976', text: 'Rocky sets the template for the training montage set to music.' },
    { year: '2004', text: 'Team America: World Police mocks the training montage with an entire song, a sign the form has become a cliché.' },
    { year: '2009', text: 'The “Married Life” sequence in Up proves that a montage can still be the most moving passage in a film.' },
  ],
  artistry:
    'Montage is where cinema declares itself different from photography and theater: meaning lies not in each image but in the space between them. For Eisenstein, it was the path that allowed film to express abstract ideas such as oppression or revolution. André Bazin countered that montage imposes an interpretation on the audience, and championed the [[long-take|long take]] for respecting the ambiguity of reality. That debate shaped film theory throughout the twentieth century.\n\nThe Hollywood montage sequence has a different value: it is the most efficient tool for compressing time, and when done well, as with “Married Life” in Up, it can be the most moving passage in the entire film. But it is also the technique most prone to cliché. Audiences know the formula by heart, the jogging, the swelling music, the triumphant final frame; a good montage today has to find images of its own, or become self-aware and play with that very staleness.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 5, cost: 2 },
  moods: ['energy', 'nostalgia', 'melancholy', 'awe'],
  related: [
    { id: 'kuleshov-effect', note: 'The foundational experiment of montage theory: the meaning of a shot changes with the shot placed next to it.' },
    { id: 'cross-cutting', note: 'Easily confused: cross-cutting preserves the time of parallel lines, while montage compresses a process through representative samples.' },
    { id: 'match-cut', note: 'Often used in montage to join moments through similar shapes or gestures.' },
    { id: 'elliptical-editing', note: 'Same goal of compressing time, but within a continuous scene and more discreetly.' },
    { id: 'dissolve', note: 'The traditional transition of the classical Hollywood montage sequence, suggesting time passing.' },
    { id: 'superimposition', note: 'Layering several images on top of one another was a familiar material of 1930s montage sequences.' },
  ],
  references: [
    { title: 'Film Form', author: 'Sergei Eisenstein', kind: 'book', note: 'Essays on montage as conflict and the methods of montage.' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'The argument for the long take as a counter to montage.' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Montage (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Montage_(filmmaking)' },
  ],
} satisfies Technique;
