import type { Technique } from '../../../types';

export default {
  id: 'insert-shot',
  category: 'shot-size',
  name: 'Insert Shot',
  nameVi: 'Cảnh chèn',
  aliases: ['Insert', 'Cut-in'],
  tagline: 'The letter in a hand, the clock hand about to hit twelve, the key in a palm: the detail the audience needs to see to understand the scene.',
  definition:
    "An insert shot is a close shot of a detail belonging to the scene in progress, usually an object or part of the body, cut in between wider sizes to deliver a specific piece of information: the words on a letter, a phone screen, a gun under the table, a trembling hand. It is usually framed as a [[close-up|close-up]] or [[extreme-close-up|extreme close-up]], but it is defined by function, not by size.\n\nAn insert differs from a [[cutaway]] in that the detail sits within the scene's own space and time: the letter the character is reading, not an image from somewhere else. It differs from a facial close-up in that what it emphasizes is information rather than emotion. In production, inserts are usually shot separately after the main scene, often using a double's hands or by a second unit.",
  purpose: [
    "Deliver precise information: the audience can read the text, see the number, recognize the object that a wider shot can't show clearly.",
    'Plant a detail that will pay off later: the gun, the key, the scratch is emphasized early so the audience remembers it when it comes back.',
    'Create rhythm and tension: repeatedly cutting in details such as clock hands or a finger on a trigger draws out the wait.',
    "Show what the character notices: an insert cut after a character's look becomes their point of view, and the audience knows what they are paying attention to.",
    'Bridge and compress: inserts help join two parts of a performance, cover continuity errors or compress the time of a long action.',
  ],
  whenToUse: [
    'When the audience has to read or recognize something to follow the plot: a message, a photo, a piece of evidence.',
    'Countdown suspense scenes, when time or a device is the threat.',
    'Scenes of skilled handiwork: pickpocketing, assembling a gun, cooking, picking a lock.',
    'When a repeated sequence of actions needs to be compressed into a few seconds.',
    'Avoid inserting details the audience has already seen clearly or that serve no purpose: gratuitous inserts make a scene choppy and noisy.',
  ],
  howTo: [
    'List the inserts at the storyboard stage: which details need to be shown, at what size, from what angle, cut after whose look.',
    'Take reference photos while shooting the main scene: object positions, left hand or right hand, the water level in a glass, so inserts shot later still match.',
    "A 50–100mm or macro lens at 30 cm–1 m depending on the object's size; T4–T8 to keep the whole detail sharp.",
    'Match the lighting direction, color temperature and eyeline of the main scene. Inserts shot on a makeshift table next to the set very easily drift off in lighting.',
    'For text on paper or a screen: hold the image long enough to read it aloud twice, and design the text large, sparse and easy to read on screen.',
    "If hands appear, use the lead actor's hands or a double matched for skin tone, rings, nails and sleeves.",
    'On a tight budget: inserts are the easiest thing to pick up later and can be shot afterward with a stills camera and a macro lens on a table at home, as long as lighting and props match.',
  ],
  pitfalls: [
    'Continuity errors: the cigarette is shorter, the object is held in the other hand. Have someone in charge of continuity check against the reference photos.',
    'An insert too short to read or so long it sags the pace. Time it by reading the content of the frame out loud.',
    'Lighting and color clearly different from the main scene, so the audience can tell the insert was shot somewhere else.',
    'Overusing inserts as decorative punctuation, turning a scene into a product commercial.',
  ],
  specs: [
    { label: 'Shot size', value: 'Close-up or extreme close-up of objects or hands' },
    { label: 'Lens', value: '50–100mm or macro' },
    { label: 'Distance', value: '30 cm–1 m' },
    { label: 'Aperture', value: 'T4–T8' },
    { label: 'Duration', value: '1–3 seconds, or long enough to read the text twice' },
  ],
  variants: [
    {
      name: 'Information insert',
      text: 'A letter, a screen, a newspaper, a number. The main purpose is for the audience to read and understand.',
    },
    {
      name: 'Action insert',
      text: "A hand turning a key, a finger pulling a trigger, a foot hitting the brake. Shows an operation that a wider shot can't make clear.",
    },
    {
      name: 'Point-of-view insert',
      text: "A detail cut immediately after a character's look, becoming what they are looking at.",
    },
    {
      name: 'Rapid insert sequence',
      text: 'Several short inserts cut together to compress a process, such as packing up or a working day.',
    },
  ],
  examples: [
    {
      film: 'Notorious',
      year: 1946,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Ted Tetzlaff',
      scene: "During the party at Sebastian's mansion, a crane shot glides from high above the crowded foyer all the way down to Alicia's hand, stopping on the wine cellar key she is clutching.",
      why: 'Instead of cutting to a separate insert, Hitchcock leads the audience from the wide view to the detail in one shot, connecting the crowded room to the secret in her palm. The key becomes the focus of suspense for the whole sequence that follows.',
    },
    {
      film: 'High Noon',
      year: 1952,
      director: 'Fred Zinnemann',
      craft: 'Cinematography: Floyd Crosby',
      scene:
        'Marshal Will Kane goes all over town looking for help while the outlaw is due to arrive on the noon train. The film keeps cutting in images of clocks, the minute hand creeping toward twelve.',
      why: 'Story time nearly matches running time, and the clock inserts turn that into visible pressure. Each time it returns, the clock is like a character drawing closer.',
    },
    {
      film: 'Pickpocket',
      year: 1959,
      director: 'Robert Bresson',
      craft: 'Cinematography: Léonce-Henri Burel',
      scene:
        "At the Gare de Lyon, Michel and his accomplices pick passengers' pockets in a relay. The camera follows the hands pulling wallets and passing them along, in a continuous series of close-ups of hands.",
      why: "Bresson tells the action through hands rather than faces. The insert sequence turns pickpocketing into a precise dance and reveals Michel's almost ritual concentration on the craft.",
    },
    {
      film: 'Hot Fuzz',
      year: 2007,
      director: 'Edgar Wright',
      craft: 'Cinematography: Jess Hall',
      scene:
        'Whenever Nicholas Angel gets down to business, from the train ride to the village of Sandford to the paperwork at the station, the film tells it in a series of inserts a few frames long: pen writing, stamp, door closing, with amplified sound effects.',
      why: 'Wright applies action-movie cutting to the most boring tasks, getting laughs from the mismatch. The insert sequences also compress time, pushing the story along quickly without losing information.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Cinematography: Hong Kyung-pyo',
      scene:
        "The Ki-taek family schemes to get the Parks' housekeeper fired by exploiting her peach allergy. The montage cuts in extreme close-ups of a peach, its fuzz being scraped off, a hand sprinkling it on her.",
      why: 'Inserts magnifying the tiny peach fuzz turn a harmless detail into a weapon. Heist-movie cutting makes the audience enjoy the ingenuity while also recognizing the cruelty of the plan.',
    },
  ],
  history:
    "The insert was born almost alongside the idea of breaking a scene into shots. In Grandma's Reading Glass (1900), George Albert Smith cut magnified images seen through a magnifying glass into a wide scene, one of the early examples of leading the audience's eye to a detail. In the 1910s, along with analytical editing, close-ups of objects such as letters, telegrams and clocks became a familiar storytelling tool, especially valuable in the silent era because they let the audience read information without an intertitle.\n\nIn the Hollywood studio system, the insert was a separate stage of production: usually shot last, sometimes by a second unit or a dedicated insert crew, with a double's hands. [[alfred-hitchcock|Hitchcock]] put inserts and camera moves onto details at the center of his suspense storytelling, from the key in Notorious (1946) to the lighter in Strangers on a Train (1951).\n\nRobert Bresson went in the opposite direction from star cinema: in Pickpocket (1959) and many other films, he let hands and objects carry most of a scene, as a way of avoiding expressive acting. From the 1990s and 2000s, the fast cutting of music videos and commercials produced insert sequences a few frames long, which [[edgar-wright|Edgar Wright]] and Darren Aronofsky developed into a style. In the smartphone era, screen inserts became so common that many films switched to displaying text messages directly in the frame instead of cutting to them.",
  milestones: [
    { year: '1900', text: "Grandma's Reading Glass cuts magnified images of objects into wide scenes." },
    { year: '1910s', text: "Analytical editing spreads; close-ups of letters and clocks become the silent era's way of delivering information." },
    { year: '1946', text: "Notorious craning down from a wide view of the foyer to the key in Alicia's hand." },
    { year: '1952', text: 'High Noon uses clock inserts to count down to noon.' },
    { year: '1959', text: "Bresson's Pickpocket tells the story of pickpocketing mainly through hands." },
    { year: '2000s', text: 'Insert sequences a few frames long become a signature of directors such as Edgar Wright.' },
  ],
  artistry:
    "The insert is often treated as a purely functional shot, something the second unit picks up at the end of the day. But in the hands of good directors, it is where cinema tells stories through objects. Hitchcock turns a key into the center of suspense; Bresson makes hands the protagonist, stripping away facial performance; Bong Joon-ho turns peach fuzz into a weapon in a class war.\n\nThe insert's weakness is that it easily says too much. A detail cut in with emphatic music can turn foreshadowing into an announcement, letting the audience guess what is about to happen. Gratuitous inserts, borrowed from the language of advertising, make a scene choppy and noisy. The best inserts are tightly tied to a character's look or action, arriving exactly when the audience needs to know and leaving before they get bored.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['tension', 'mystery', 'revelation'],
  related: [
    { id: 'cutaway', note: 'Easily confused: a cutaway cuts to something outside the main action, while an insert emphasizes a detail within the scene.' },
    { id: 'extreme-close-up', note: 'Many inserts are framed at extreme close-up size; the extreme close-up emphasizes image, the insert emphasizes information.' },
    { id: 'close-up', note: 'Object inserts are usually framed as close-ups.' },
    { id: 'point-of-view', note: "An insert cut after a character's look becomes a point-of-view shot." },
    { id: 'eyeline-match', note: 'Cutting from a look to an insert is a familiar application of the eyeline match.' },
    { id: 'macro-shot', note: 'Inserts of very small objects need a macro lens.' },
    { id: 'montage', note: 'Rapid insert sequences are the raw material of time-compressing montage.' },
  ],
  references: [
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock describes the crane shot down to the key in Notorious.' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Insert (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Insert_(filmmaking)' },
  ],
} satisfies Technique;
