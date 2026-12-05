import type { Technique } from '../../../types';

export default {
  id: 'cutaway',
  category: 'framing',
  name: 'Cutaway',
  nameVi: 'Cảnh cắt xen',
  aliases: ['Cutaway shot', 'Cut-away', 'B-roll'],
  tagline: 'A cut that leaves the main action to look at something else, then returns as if it had never left.',
  definition:
    "A cutaway is a shot that interrupts the main line of action to show something outside the scene's center of attention: a clock on the wall, a crowd outside, a person somewhere else, a metaphorical image. After the cutaway, the film usually returns to the original action. The cutaway can belong to the same space as the main scene or to an entirely different place, and it can last a few frames or several dozen seconds.\n\nThe cutaway is often confused with the [[insert-shot]]. An insert magnifies a detail that sits inside the action, such as the letter in a character's hand or the finger squeezing a trigger, while a cutaway leaves the action altogether to look at something else. It also differs from [[cross-cutting]], which alternates between two parallel lines of action of equal weight; a cutaway is just a brief sidestep before returning. The [[reaction-shot|reaction shot]] is the most common kind of cutaway.",
  purpose: [
    'Hiding the cut: placing a different image between two parts of the same take lets the editor tighten, remove a flubbed line or join two takes without exposing a [[jump-cut]].',
    'Compressing or stretching time: when the film returns after a cutaway, the audience accepts that time has passed, even though the main action was off screen for only a few seconds.',
    "Adding context: it shows what the character hasn't noticed, such as the bomb under the table or the crowd closing in, putting the audience in a position to know more than the character.",
    'Commentary and metaphor: setting a non-diegetic image beside the action forces the audience to compare, the way Soviet montage set slaughterhouse footage next to a massacre.',
    'Comedy: a cutaway to a fantasy, a memory or an absurd explanation breaks the flow to create surprise.',
  ],
  whenToUse: [
    'When a long stretch of dialogue or action needs shortening but only one continuous take exists.',
    'When time is the pressure in the scene: clocks, deadlines, a countdown.',
    'Documentary interviews: B-roll covers the cuts in an answer and shows the audience what the subject is describing.',
    'Narrated films: cutting to an example, a memory or a fantasy to illustrate a brief point before coming back.',
    'Avoid it when a scene is building emotion continuously: a misplaced cutaway deflates the tension a long take has accumulated.',
  ],
  howTo: [
    'Build a cutaway list at the shot-listing stage: things in the location that can be inserted (clocks, windows, passersby, objects) and images outside the location that the script calls for.',
    'Shoot cutaways on the same day and under the same lighting setup as the main scene if they belong to the same space, so color and light direction match when cut in.',
    'Hold each cutaway for at least 5–10 seconds on set, even if only 1–2 seconds will be used on screen, so the editor has room to choose in and out points.',
    "Respect eyelines and direction of movement: if the cutaway is what the character sees, place the camera along their eyeline; if it shows traffic or a crowd, keep screen direction consistent with the scene's axis.",
    "In the edit, place the cutaway where a line of thought has just completed; letting the main scene's sound run continuously under the cutaway keeps the sidestep from breaking the flow.",
    'Documentary and news: after the interview, shoot close-ups of hands, objects, places the subject mentioned, and shots of the reporter listening.',
    'Low-budget option: a phone or second camera picks up location details while the main camera shoots the dialogue; available light is usually enough for short cutaways.',
  ],
  pitfalls: [
    'Irrelevant cutaways that exist only to hide a cut leave the audience wondering why the camera is looking there. Every cutaway should carry information or emotion.',
    'Continuity errors: the clock in the cutaway shows a different time than the dialogue mentions, or it is already dark while the main scene is still sunny.',
    'Wrong screen direction makes the cutaway seem to take place somewhere else or makes the character appear to look the wrong way.',
    'Overuse fragments the scene and kills momentum; in comedy, formulaic repeated cutaways lose their surprise.',
  ],
  specs: [
    { label: 'Screen duration', value: '1–3 seconds when covering a cut; longer when it carries its own meaning' },
    { label: 'Length on set', value: 'At least 5–10 seconds per cutaway' },
    { label: 'Sound', value: 'Main scene audio usually runs through to bridge the cut' },
    { label: 'Equipment', value: 'Same as the main scene; a second camera or phone for details' },
  ],
  variants: [
    {
      name: 'Cover cutaway',
      text: 'Inserted to hide the join between two takes or a trim in the dialogue. The audience is not supposed to notice it.',
    },
    {
      name: 'Time cutaway',
      text: 'Clocks, calendar pages, a candle burning down: images that mark the passage of time or the pressure of a deadline.',
    },
    {
      name: 'Metaphorical cutaway',
      text: "An image from outside the story world placed beside the action to create a comparison, in the spirit of Eisenstein's intellectual montage.",
    },
    {
      name: 'Comic cutaway',
      text: 'A jump to a memory, a fantasy or an absurd example, followed by an immediate return. The animated series Family Guy turned it into a formula.',
    },
    {
      name: 'B-roll',
      text: 'In documentary and news, illustrative footage laid over interview audio, both hiding the cuts and showing what is being described.',
    },
  ],
  examples: [
    {
      film: 'Strike',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Cinematography: Eduard Tisse',
      scene: 'The finale: soldiers open fire on striking workers. Intercut with the massacre are shots of a bull being slaughtered in an abattoir.',
      why: 'The bull does not belong to the world of the story; it is there to turn the massacre into a human slaughterhouse. This is one of the earliest and most famous examples of the metaphorical cutaway.',
    },
    {
      film: 'High Noon',
      year: 1952,
      director: 'Fred Zinnemann',
      craft: 'Cinematography: Floyd Crosby',
      scene: 'Marshal Will Kane goes all over town looking for help before the train carrying his enemy arrives at noon. The film keeps cutting to clocks in the saloon, the office and the station.',
      why: "Story time runs nearly parallel to screen time, and each cut to a clock reminds the audience that the pressure is mounting. The cutaways turn time into Kane's second enemy.",
    },
    {
      film: 'Amélie',
      year: 2001,
      director: 'Jean-Pierre Jeunet',
      craft: 'Cinematography: Bruno Delbonnel',
      scene:
        'One evening, looking out over Paris, Amélie wonders how many people are having an orgasm at that very moment. The film immediately cuts to a series of couples across the city, then returns to her smiling face.',
      why: "The cutaway answers the question in the character's head with images, short and light, perfectly matched to the film's playful narration. Sidesteps like this bring the audience inside Amélie's imagination.",
    },
    {
      film: 'The Big Short',
      year: 2015,
      director: 'Adam McKay',
      craft: 'Cinematography: Barry Ackroyd',
      scene:
        'When the story reaches financial concepts like mortgage bonds, the film cuts to celebrities explaining them directly to the audience, such as Margot Robbie in a bubble bath or chef Anthony Bourdain in a kitchen.',
      why: 'The cutaway works as an annotation: the film openly admits the material is dry and solves the problem with a deliberately comic sidestep, then returns to the story once the audience understands enough.',
    },
  ],
  history:
    'The cutaway was born almost alongside editing itself. As films moved beyond the one-scene, one-shot approach in the early twentieth century, filmmakers realized they could leave the main action to show something else and come back without losing the audience, who would even accept that time had been skipped during the absence. In the 1920s, [[soviet-montage|the Soviet montage filmmakers]] pushed the cutaway into a tool of argument: [[sergei-eisenstein|Eisenstein]] intercut slaughterhouse footage with the massacre in Strike (1925) and set a gilded mechanical peacock beside Kerensky in October (1928).\n\n[[classical-hollywood|Classical Hollywood]] used the cutaway in the opposite direction: to make it invisible. The studio coverage system always required extra cutaways so the editor could tighten, reorder, hide flawed performances and control pacing without showing the seams. Television and documentary made it a production habit: a single-camera interview needs cutaways and “noddies” to cut the answers.\n\nFrom 1960, French New Wave films such as Breathless deliberately dropped the covering cutaway, letting the jump cut show as a statement of style. In another direction, comedy and animation turned the cutaway into a routine: Family Guy (from 1999) built an entire comic style on absurd sidesteps. Today, online video often replaces the cover cutaway with the jump cut, while narrative features use the cutaway most of all as a deliberate annotation.',
  milestones: [
    { year: '1925', text: 'Strike intercuts slaughterhouse footage with the massacre of workers, one of the earliest famous metaphorical cutaways.' },
    { year: '1928', text: "Eisenstein's October sets a gilded mechanical peacock beside Kerensky to mock the vanity of power." },
    { year: '1952', text: 'High Noon uses cutaways to clocks to turn near real time into dramatic pressure.' },
    { year: '1960', text: 'Breathless exposes jump cuts instead of covering them with cutaways, challenging the habits of continuity editing.' },
    { year: '1999', text: 'Family Guy premieres and makes the comic cutaway the trademark of a TV animated series.' },
    { year: '2015', text: 'The Big Short uses celebrity cutaways to explain financial jargon directly to the audience.' },
  ],
  artistry:
    "Most cutaways in film history are purely technical tools, and they work best when no one notices them: a well-placed cutaway gives the editor control over time, pacing and performance without the audience ever knowing. Yet the cutaway is also one of the clearest ways for a filmmaker to speak up. From the bull in Strike to Amélie's sidesteps, every time a film leaves its story it is telling the audience: compare, remember, think.\n\nThe cutaway's limit lies in the way it fragments space and time. Theorists who championed realism, such as André Bazin, saw that fragmentation as an intervention in the event, and preferred the long take that keeps it whole. A metaphorical cutaway easily turns preachy if the image is too obvious; a comic cutaway repeated too often easily becomes a formula. The memorable cutaway is usually one that could only sit in that exact place, and when the film returns, the main scene has taken on a different meaning.",
  ratings: { difficulty: 1, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['tension', 'comedy', 'objectivity', 'revelation'],
  related: [
    { id: 'insert-shot', note: 'The most common confusion: an insert magnifies a detail within the action, a cutaway leaves the action to look elsewhere.' },
    { id: 'reaction-shot', note: 'The most common kind of cutaway: a sidestep to the face of someone watching.' },
    { id: 'cross-cutting', note: 'Parallel editing of two equal lines of action; a cutaway is just a brief sidestep before returning.' },
    { id: 'jump-cut', note: 'What the cover cutaway is used to hide; dropping the cutaway exposes the jump cut.' },
    { id: 'continuity-editing', note: 'The continuity system relies heavily on cutaways to control pacing and time.' },
    { id: 'montage', note: 'The metaphorical cutaway is a branch of Soviet intellectual montage.' },
    { id: 'elliptical-editing', note: 'The cutaway is the classic way to omit time without revealing a gap.' },
  ],
  references: [
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Film Form', author: 'Sergei Eisenstein', kind: 'book', note: 'Theory of intellectual montage and metaphorical imagery.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Cutaway (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cutaway_(filmmaking)' },
  ],
} satisfies Technique;
