import type { Technique } from '../../../types';

export default {
  id: 'elliptical-editing',
  category: 'editing',
  name: 'Elliptical Editing',
  nameVi: 'Dựng tỉnh lược',
  aliases: ['Ellipsis', 'Temporal ellipsis'],
  tagline: 'One cut and whole years vanish: the film skips what the audience can fill in for themselves to keep what is worth watching.',
  definition:
    "Elliptical editing is editing that leaves out part of the story's time, making the screen duration shorter than the time the events take. The omitted part may be just a few seconds of a character crossing a room, or a night, many years, or millions of years. The audience fills the gap based on what they see on either side of the cut: a character walks out of frame in the living room, and in the next shot they are already sitting in the car.\n\nAlmost every film uses ellipsis; what distinguishes styles is how the omission is marked. Classical films signal it with a [[dissolve]], a [[fade]], falling calendar pages or a [[montage]] sequence; modern films usually cut straight and trust the audience to understand. Ellipsis differs from the [[jump-cut]] in that a jump cut exposes the gap in the middle of a shot, whereas an ellipsis usually hides the gap behind a cut that seems natural.",
  purpose: [
    'Keeping the narrative moving: cutting out the walking, waiting and procedures so that every minute of film carries information or emotion.',
    'Leaving room for the audience to participate: viewers have to infer what happened, and that very inference makes them pay closer attention.',
    'Emphasis through absence: skipping a major event such as a wedding or a death makes the audience feel it through its consequences, sometimes more strongly than seeing it.',
    'Compressing long stretches of a life: a single cut or a short sequence can span decades, allowing an entire life to be told in two hours.',
    'Generating meaning through the leap: a cut that bridges an enormous span of time places two images side by side and forces the audience to compare them.',
  ],
  whenToUse: [
    'Every transition where the time in between contains nothing new about the characters or the story.',
    'Films spanning many years that need large jumps without disorienting the audience.',
    'When you want the most important event to happen offscreen so the audience feels it through its consequences.',
    'Montage sequences that compress a process: training, a romance, a marriage.',
    'Avoid eliding necessary cause-and-effect information: an audience confused about what has happened will stop participating and simply become frustrated.',
  ],
  howTo: [
    'At the script and storyboard stage, determine the time that passes between scenes and what the audience needs to know happened during it. List the traces that show time passing: hair growing longer, seasons changing, a wound that has healed, furnishings that have changed.',
    'On set, shoot clear entrances and exits: a character leaves frame and leaves it empty for a few seconds, or walks into an empty frame. These empty frames are the most natural places for an elliptical cut.',
    'In the edit, try cutting the beginning and end of each scene: enter the scene as late as possible, leave it as early as possible. If the audience still understands, what was cut was superfluous.',
    'Choose the punctuation according to the length of the omission: a straight cut for a few minutes to a few hours; a dissolve or fade when you want to emphasize the passage of time; a match cut when you want to join two distant moments by shape.',
    'Use sound as a bridge: a line of dialogue, a piece of music or a sound effect starting 0.5–2 seconds before the cut helps the audience accept the time jump more easily.',
    'Test with fresh viewers: ask them how much time passed between two scenes and what happened; if the answers differ from your intent, add a visual trace or a line of dialogue.',
  ],
  pitfalls: [
    'Eliding too much makes the audience lose the thread of cause and effect; keep at least one sign of what has changed.',
    'A large time jump with no traces in costume, light or season makes the audience assume the next scene follows directly from the previous one.',
    'Relying on a “Three years later” title instead of telling it in images; try letting the images speak for themselves before adding text.',
    'Keeping too much walking around because you cannot bear to lose a beautiful shot; every second with no new information slows the film down.',
  ],
  specs: [
    { label: 'Short omission', value: 'Straight cut, character exits or enters an empty frame' },
    { label: 'Long omission', value: 'Dissolve, fade, match cut, montage sequence' },
    { label: 'Scene entry/exit rule', value: 'Enter as late as possible, leave as early as possible' },
    { label: 'Sound bridge', value: "Next scene's audio comes in 0.5–2 seconds early" },
  ],
  variants: [
    {
      name: 'Ellipsis within a scene',
      text: 'Cutting out walking and waiting within a single scene, usually hidden behind a cutaway or an empty frame. Audiences hardly ever notice.',
    },
    {
      name: 'Ellipsis between scenes',
      text: 'Skipping a few hours or a few days between two scenes. Modern films usually do it with a straight cut, classical films with a dissolve or a fade.',
    },
    {
      name: 'Match-cut leap',
      text: 'Two images with similar shapes join two moments very far apart, like the bone and the satellite in 2001: A Space Odyssey.',
    },
    {
      name: 'Eliding the main event',
      text: 'The key event happens offscreen and is felt only through its consequences, like the absent wedding in Late Spring.',
    },
    {
      name: 'Time-compressing montage',
      text: 'A sequence of short shots, usually with music, that summarizes a long process, like the marriage in the opening of Up.',
    },
  ],
  examples: [
    {
      film: 'Late Spring',
      year: 1949,
      director: 'Yasujiro Ozu',
      craft: 'Editing: Yoshiyasu Hamamura',
      scene:
        'Noriko finally agrees to marry. The film shows her in her wedding attire bidding her father farewell before leaving home, then moves to the father sitting in a bar after the wedding reception. The wedding, and even the groom, never appear.',
      why: "By skipping the event other films would treat as the climax, Ozu shifts the focus to what truly matters to him: the father's emptiness. The gap in the story becomes the emptiness in the house.",
    },
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Editing: Anne V. Coates',
      scene:
        'In Cairo, Lawrence blows out a burning match held in his fingers. The cut goes straight to the desert horizon at sunrise, skipping the entire journey from the office to the Arabian Peninsula.',
      why: 'The cut joins the tiny flame to the blazing sun, at once a match cut and an ellipsis: with no scenes of boarding a ship or riding a camel, the audience immediately understands that Lawrence has stepped into the world he longs for.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Editing: Ray Lovejoy',
      scene: 'An ape-man hurls into the air the bone he has just used as a weapon. The bone spins, and the cut moves to a satellite drifting in space.',
      why: 'A leap of millions of years, often considered the largest in film history, is made with a single cut. The matching shapes turn the ellipsis into a thesis: from the first tool to space technology is one continuous line.',
    },
    {
      film: 'Up',
      year: 2009,
      director: 'Pete Docter',
      scene:
        "The “Married Life” sequence: Carl and Ellie's marriage, from the wedding, through the working years and the pain of being unable to have children, to old age and Ellie's death, is told in about four minutes with almost no dialogue.",
      why: 'Each cut leaps over several years, but a few recurring objects, such as the jar of savings for the trip to Paradise Falls, keep the thread unbroken. The audience fills in an entire life themselves, and because they fill it in themselves, it hurts like one of their own memories.',
    },
    {
      film: 'Boyhood',
      year: 2014,
      director: 'Richard Linklater',
      craft: 'Editing: Sandra Adair',
      scene:
        "The film was shot over twelve years with the same cast. The jumps across the years are made with straight cuts, with no titles announcing the year; the audience realizes time has passed through hairstyles, Mason's height, the phone in someone's hand or the song that is playing.",
      why: 'With no punctuation to signal it, the ellipsis in Boyhood resembles the way memory works: the years slip by without our noticing when. The audience becomes an observer of growing up, left to discover each change for themselves.',
    },
  ],
  history:
    "Ellipsis has existed since films first had more than one scene, but the earliest filmmakers did not yet trust audiences to understand jumps in time. According to most historians, the original version of Edwin S. Porter's Life of an American Fireman (1903) shows the same rescue twice, first from inside the house and then from outside, instead of cutting out the overlap. In the 1910s, as the conventions of [[continuity-editing|continuity editing]] took shape, filmmakers learned to drop tedious stretches of walking by having a character leave frame and then cutting to where they arrived.\n\n[[classical-hollywood|Classical Hollywood]] built a clear system of signals for each length of time: a straight cut for a few minutes, a dissolve for a few hours to a few days, a fade for a major transition, and montage sequences with superimpositions, calendar pages and headlines for long stretches. Citizen Kane (1941) compresses Kane's entire first marriage into a series of brief breakfasts joined by whip pans, a model of ellipsis that is endlessly cited.\n\nModern cinema pushed ellipsis further. [[yasujiro-ozu|Yasujiro Ozu]] often skipped key events; Robert Bresson tended to cut out the moment of action itself and show only its consequences; the [[french-new-wave|French New Wave]], with the jump cuts of Breathless (1960), brought ellipsis inside a single scene. From the 1960s, American films gradually abandoned dissolves and fades, cutting straight across time jumps and letting the audience orient themselves. Today, bold ellipses, such as the chapters set years apart in Moonlight (2016) or the twelve years of Boyhood (2014), are seen as a sign of trust in the audience.",
  milestones: [
    { year: '1903', text: 'Life of an American Fireman repeats the same action from two sides instead of using ellipsis, showing how young the grammar of time still was.' },
    { year: '1910s', text: 'Continuity editing takes shape; filmmakers learn to cut out walking by showing characters leaving frame.' },
    { year: '1941', text: 'Citizen Kane compresses an entire marriage into a series of brief breakfasts joined by whip pans.' },
    { year: '1949', text: "Ozu's Late Spring skips the wedding entirely, the central event of the story." },
    { year: '1968', text: '2001: A Space Odyssey leaps over millions of years with a single cut from a bone to a satellite.' },
    { year: '2014', text: "Boyhood uses straight cuts, with no titles announcing the year, for twelve years of its character's growing up." },
  ],
  artistry:
    "Ellipsis is the art of what is not on screen. Every editor knows that most of the job is cutting things out, but ellipsis at the level of art does not merely remove the superfluous; it chooses to remove precisely what the audience will feel most strongly in its absence. The absent wedding in Late Spring, Carl and Ellie's years passing in a few minutes: those gaps are filled by the audience with their own experience, and so they stay with them longer than any fully presented scene.\n\nThe limitation of ellipsis lies in trust. Too many gaps and the film becomes vague and hard to follow; too few and it becomes heavy and over-explained. The “many years later” leap with a title card has become a convenience rather than an art. Masters such as Ozu, Bresson and [[stanley-kubrick|Stanley Kubrick]] show that ellipsis is strongest when it comes with precise images on either side of the cut: the audience can only fill a gap when its two edges are placed exactly right.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 5, cost: 1 },
  moods: ['melancholy', 'nostalgia', 'revelation', 'calm'],
  related: [
    { id: 'jump-cut', note: 'A jump cut is an ellipsis exposed within a single shot; elliptical editing usually hides the gap behind a natural cut.' },
    { id: 'match-cut', note: 'A tool for large time jumps: two similar images join two distant moments.' },
    { id: 'montage', note: 'The montage sequence is the classical form of ellipsis, compressing a long process into a few dozen seconds.' },
    { id: 'dissolve', note: 'The traditional signal telling the audience that a stretch of time has been left out.' },
    { id: 'fade', note: 'A stronger break than a dissolve, usually reserved for large time jumps or the end of an act.' },
    { id: 'standard-cut', note: 'Modern films create ellipses mainly with straight cuts, with no other signal.' },
    { id: 'continuity-editing', note: 'The system of conventions that allows ellipsis within a scene without the audience losing the thread.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Distinguishes story duration, plot duration and screen duration.' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Ellipsis (narrative device)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Ellipsis_(narrative_device)' },
  ],
} satisfies Technique;
