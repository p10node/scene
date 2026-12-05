import type { Technique } from '../../../types';

export default {
  id: 'cross-cutting',
  category: 'editing',
  name: 'Cross-Cutting',
  nameVi: 'Dựng song song',
  aliases: ['Crosscutting', 'Parallel editing', 'Intercutting'],
  tagline: 'The robbers are breaking down the door, the husband is racing home: two places, one moment, and every cut pulls the two lines closer together.',
  definition:
    'Cross-cutting is the technique of alternating shots of two or more actions taking place in different locations, usually at the same time. The film moves back and forth between the lines: the victim inside the house, the intruder at the door, the rescuer on the way. The audience knows more than any single character because it can stand everywhere at once, and that information gap is precisely what generates suspense.\n\nThe term is often used interchangeably with parallel editing, but many textbooks draw a distinction: cross-cutting joins simultaneous actions that will converge, while parallel editing can set side by side lines from different times that are related only thematically. Intercutting usually refers to alternation within a single scene, such as the two ends of a phone call. Unlike [[montage]], cross-cutting keeps each line running on its own timeline; unlike [[split-screen]], it shows the lines one after another rather than simultaneously within one frame.',
  purpose: [
    'Building suspense through time: two lines heading toward a rendezvous, and the question of who will get there first keeps the audience on the edge of their seats.',
    "Letting the audience know more than the characters: they see a danger the character has not yet seen, so every second of the character's hesitation hurts.",
    'Creating contrast and irony: placing ritual beside crime, luxury beside poverty, so the two lines comment on each other.',
    'Compressing and controlling pace: every time you leave a line is a chance to drop its excess, and progressively shortening the shots accelerates the whole sequence.',
    'Misleading the audience: because viewers assume intercut lines are spatially related, the editor can plant a surprising truth.',
  ],
  whenToUse: [
    'Rescue, chase or ticking-bomb climaxes, when two sides are both racing against the clock.',
    "When you want two events to illuminate each other's meaning: a baptism and a string of assassinations, a banquet and hunger.",
    'Films with multiple character lines or timelines that need to keep the audience following all of them without losing track of any.',
    'Phone calls or long-distance communication, where reactions at both ends need to be seen.',
    'Avoid cross-cutting when one line is not compelling enough: the audience will grow impatient waiting to return to the other and lose interest in both.',
  ],
  howTo: [
    'From the script, identify the point where the lines converge and a shared clock (a bomb, an arriving train, an intruder breaking in). Each line needs a clear goal so the audience knows what is at stake.',
    'When shooting, keep the screen direction consistent for each line: the rescuer always moves left to right, the target on the other side, so the audience feels the two sides closing in on each other.',
    'Give each line its own visual signature (color of light, terrain, shot size, camera texture) so the audience does not get lost when shots shrink to 1–2 seconds.',
    'In the edit, assemble each line completely on its own before intercutting. Start with blocks of 20–40 seconds per line, then shorten them progressively as you approach the climax, possibly down to under 1 second per shot.',
    'Switch lines at the end of a beat or right at a hanging question (the door starts to splinter, the car stalls), so the audience carries that question into the other line.',
    'Use sound to connect: a piece of music running across the lines, or similar sounds in two places (a doorbell, a gunshot), so every join has a reason.',
    'Check the time logic: if one line moves much faster than the other, the audience will find it implausible. Note the assumed elapsed time of each section while editing.',
  ],
  pitfalls: [
    'Disorientation: lines that look alike in space, lighting and costume leave the audience unsure where they are. Differentiate them clearly through color, location and shot size.',
    'Mechanically regular alternation: line A for 5 seconds, line B for 5 seconds, repeat. Length must follow the drama, not a formula.',
    'One line that is too weak: if the audience is only waiting for the other line, shorten or cut back the weak line rather than trying to balance them.',
    'Overusing the misdirection trick: audiences are used to believing two lines share a location only to find they do not, so the deception must be set up with real detail, not by cheaply withholding information.',
  ],
  specs: [
    { label: 'Number of lines', value: '2–3 is common; 4 or more lines need very clear visual signatures' },
    { label: 'Block length', value: '20–40 seconds per line at first, shrinking to under 1 second at the climax' },
    { label: 'Screen direction', value: 'Each line keeps a stable direction so the sides are seen closing in' },
    { label: 'Sound connection', value: 'Music running across lines, or similar sounds in two places' },
  ],
  variants: [
    {
      name: 'Last-minute rescue',
      text: "Griffith's classic pattern: the victim is besieged, the rescuer is on the way, and the shots grow shorter until the two lines meet.",
    },
    {
      name: 'Conceptual parallel editing',
      text: 'Setting side by side lines that do not share the same time or space so they comment on one another, like the four stories from four eras in Intolerance.',
    },
    {
      name: 'Intercutting within a scene',
      text: 'Alternating the two ends of a phone call or long-distance exchange: two spaces, one conversation.',
    },
    {
      name: 'Multiple time scales',
      text: 'Lines that run at different speeds of time but are intercut as if simultaneous, like the dream levels in Inception or the land, sea and air lines in Dunkirk.',
    },
    {
      name: 'Deceptive cross-cutting',
      text: 'The audience is led to believe two lines share a location or are about to converge, and then the final cut overturns that expectation, as in the house sequence in The Silence of the Lambs.',
    },
  ],
  examples: [
    {
      film: 'The Lonely Villa',
      year: 1909,
      director: 'D. W. Griffith',
      scene:
        'Robbers trick the husband into leaving home, then break into the villa, where the wife and daughters lock themselves in a room. The wife phones for help; Griffith intercuts three lines: the mother and daughters holding out, the robbers breaking through door after door, and the husband rushing back.',
      why: 'Three parallel lines with progressively shorter shots turn a simple story into a race against time. It is one of the earliest and clearest examples of the last-minute rescue pattern that Griffith reused throughout his career.',
    },
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      scene:
        "The police and the city's criminal underworld each hold meetings on how to catch a child murderer. Lang intercuts the two meetings in two smoke-filled rooms, matching the shots so closely that a line or gesture in one room seems to be completed in the other.",
      why: 'Parallel editing turns the two opposing camps into two halves of the same machine, suggesting that the law and the underworld operate in the same way. Here cross-cutting serves not suspense but an argument.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Editing: William Reynolds, Peter Zinner',
      scene:
        "Michael Corleone stands in a church as godfather to his nephew, answering the priest that he renounces Satan. Intercut with the ceremony is a string of assassinations of rival bosses carried out by Michael's men at the same time.",
      why: "The vow of purity and the gunshots alternate so that each line comments on the other: Michael renounces evil in words at the very moment he becomes it in deed. The organ music and the priest's voice run through the killings, binding every space into a single ritual.",
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Editing: Craig McKay',
      scene:
        'An FBI tactical team surrounds a house and rings the doorbell, while elsewhere Jame Gumb hears his own doorbell ring. The intercutting leads the audience to believe the FBI is standing at his door, until the door opens and the person there is Clarice Starling, alone.',
      why: "The editor exploits the audience's habit of assuming that intercut lines will converge. When the deception is revealed, the fear changes direction instantly, because the only person facing the killer is the one with no backup.",
    },
    {
      film: 'Inception',
      year: 2010,
      director: 'Christopher Nolan',
      craft: 'Editing: Lee Smith',
      scene:
        'At the climax, the film intercuts the dream levels: the van falling off a bridge in extreme slow motion, the weightless hotel corridor, the fortress on the snowy mountain, and limbo. The deeper the level, the slower time passes.',
      why: 'Cross-cutting is pushed to its limit: the lines are not only in different places but run at different speeds of time, and all must reach a synchronized kick. The audience can follow because each level has its own color, terrain and rhythm of action.',
    },
  ],
  history:
    'Some French and American short films before 1908 already moved back and forth between two lines of action, but history ties the technique to D. W. Griffith. In the hundreds of shorts he made for Biograph between 1908 and 1913, Griffith turned parallel editing into a dramatic formula: The Lonely Villa (1909) and The Lonedale Operator (1911) intercut a besieged victim with a rescuer racing to the scene, the shots getting shorter as the lines draw closer. Intolerance (1916) pushed the idea to its most ambitious form: four stories from four eras intercut and accelerating together at the climax.\n\nThe [[soviet-montage|Soviet]] filmmakers learned from Griffith but shifted the emphasis from suspense to meaning: in Strike (1925), [[sergei-eisenstein|Eisenstein]] intercut the massacre of workers with the slaughter of a bull in an abattoir. In M (1931), Fritz Lang used parallel editing to compare the police and the underworld. From then on, cross-cutting existed in two forms: a tool for suspense and a tool for commentary.\n\n[[new-hollywood|New Hollywood]] films combined the two, as in the baptism sequence of The Godfather (1972). Multi-character television made parallel editing the default structure of every episode. In recent decades, [[christopher-nolan|Christopher Nolan]] has experimented with intercutting lines that run at different time scales, from Inception (2010) to Dunkirk (2017), turning cross-cutting into the way an entire film organizes time.',
  milestones: [
    { year: 'before 1908', text: 'Some French and American short films already move back and forth between two lines of action, but not yet systematically.' },
    { year: '1909', text: "Griffith's The Lonely Villa establishes the last-minute rescue pattern with three intercut lines." },
    { year: '1916', text: 'Intolerance intercuts four stories from four eras, parallel editing on the scale of an entire film.' },
    { year: '1925', text: "Eisenstein's Strike intercuts the massacre of workers with an abattoir, parallel editing used to create an idea." },
    { year: '1972', text: 'The Godfather intercuts a baptism with a string of assassinations, the model of ironic cross-cutting.' },
    { year: '1991', text: 'The Silence of the Lambs uses cross-cutting to mislead the audience at the climax.' },
    { year: '2017', text: 'Dunkirk intercuts three lines spanning a week, a day and an hour as if they were happening in parallel.' },
  ],
  artistry:
    "Cross-cutting is the invention that took cinema beyond theater: no theater audience can sit in two places at once. It gives the filmmaker absolute control over information, and therefore over suspense. [[alfred-hitchcock|Hitchcock]] distinguished surprise from suspense with the image of a bomb under a table that the audience knows about and the characters do not; cross-cutting is the most direct way of giving the audience that knowledge.\n\nBut that power easily hardens into formula. The last-minute rescue soon became a stock pattern of silent film, and today's action films often intercut three or four climactic lines until none of them has time to sink in. Cross-cutting is at its best when the lines do not merely run in parallel but change each other's meaning, as when Michael Corleone's renunciation of Satan rings out over the bodies, or when it turns to deceive the audience itself, as in The Silence of the Lambs.",
  ratings: { difficulty: 3, impact: 5, ubiquity: 5, cost: 2 },
  moods: ['tension', 'energy', 'revelation', 'objectivity'],
  related: [
    { id: 'montage', note: 'Montage compresses a process through representative samples; cross-cutting preserves the time of several lines running in parallel.' },
    { id: 'split-screen', note: 'The alternative: showing the lines simultaneously within one frame instead of one after another.' },
    { id: 'match-cut', note: 'Often paired: the switch between lines is frequently smoothed by a similar shape, gesture or sound.' },
    { id: 'sound-bridge', note: 'Sound running across the lines, like the organ music in The Godfather, holds the different spaces together as one sequence.' },
    { id: 'continuity-editing', note: 'Cross-cutting emerged alongside the continuity system and relies on it for the audience to understand the lines as simultaneous.' },
    { id: 'elliptical-editing', note: 'Every departure from a line is a chance to drop some of its time without the audience noticing.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock distinguishes surprise from suspense through the example of the bomb under the table.' },
    { title: 'Cross-cutting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cross-cutting' },
  ],
} satisfies Technique;
