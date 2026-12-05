import type { Person } from '../../types';

export default {
  id: 'wes-anderson',
  name: 'Wes Anderson',
  roles: ['director'],
  born: 1969,
  country: 'United States',
  tagline: 'The world as a dollhouse: perfectly symmetrical frames, snap 90-degree whip pans, pastel palettes and objects shot straight down from above.',
  summary:
    "Wes Anderson (born 1969 in Houston, Texas) is one of the few contemporary directors whose style can be recognized from a single frame. Starting with Bottle Rocket (1996), co-written with Owen Wilson, he defined his own language from Rushmore (1998) and The Royal Tenenbaums (2001) onward: characters placed dead center, the camera facing the backdrop head-on, camera movement only along clear horizontal and vertical axes. The scholar David Bordwell uses the term [[planimetric-composition|planimetric composition]] for this kind of frame that faces the plane behind it straight on, and Anderson is its most prominent contemporary example.\n\nRobert Yeoman shot all of his live-action films from Bottle Rocket to Asteroid City (2023). Together they built an almost fixed set of rules: [[center-framing|center framing]], moderately wide lenses that give the feel of a picture book page, [[whip-pan|whip pans]] to shift point of view instead of cutting, overhead inserts of hands handling objects, and [[slow-motion|slow motion]] paired with a pop song at moments of emotion. Sets are often built as dollhouse cross-sections, like the ship Belafonte in The Life Aquatic with Steve Zissou (2004), which the camera tracks across compartment by compartment.\n\nThis control extends into stop-motion animation with Fantastic Mr. Fox (2009) and Isle of Dogs (2018), and into format itself: Moonrise Kingdom (2012) was shot on Super 16mm film, and The Grand Budapest Hotel (2014) changes [[aspect-ratio|aspect ratio]] with each period of the story. Critics are split: some praise a watchmaker's precision that covers a sadness of loss and broken families, others say the style has become a formula. Both sides agree that few filmmakers have turned composition into so clear a signature.",
  signature: [
    'Central symmetry: characters stand in the middle of the frame, facing the camera or turned exactly 90 degrees to it, with backdrops parallel to the image plane; clearest in the hotel lobby and elevator in The Grand Budapest Hotel.',
    'Whip pans instead of cuts: from Rushmore onward, the camera snaps 90 or 180 degrees to move from speaker to listener or from one room to the next, keeping space continuous while creating comic rhythm.',
    'Lateral tracking across cross-sections: the camera dollies along sets built like dollhouses, as in the track across the compartments of the Belafonte in The Life Aquatic with Steve Zissou or through the rooms of the Bishop house at the start of Moonrise Kingdom.',
    'Overhead inserts: hands opening boxes, writing letters or laying out objects are filmed straight down from above like catalogue pages, a shot repeated in almost all of his films.',
    "Slow motion with pop music: Margot Tenenbaum steps off a bus in slow motion to Nico's These Days in The Royal Tenenbaums, a romantic moment stretched out through frame rate.",
    'Aspect ratio as a timeline: The Grand Budapest Hotel uses 1.37:1 for 1932, 2.40:1 for 1968 and 1.85:1 for the scenes closer to the present.',
  ],
  techniques: [
    {
      id: 'center-framing',
      note: 'Characters and the vanishing point sit dead center in almost every shot, turning symmetry into a narrative voice rather than mere decoration.',
    },
    {
      id: 'planimetric-composition',
      note: 'The camera is perpendicular to the back wall, with characters lined up side by side as if on a stage or in a group photo.',
    },
    {
      id: 'whip-pan',
      note: 'Whip pans connect two points of view within the same space, replacing ordinary shot-reverse-shot and adding a dry comic rhythm.',
    },
    {
      id: 'overhead-shot',
      note: "Straight-down inserts of objects, books, maps and hands, like pages from a character's notebook.",
    },
    {
      id: 'tracking-shot',
      note: 'Long lateral tracks across cross-section sets introduce an entire world like turning the pages of a picture book.',
    },
    {
      id: 'slow-motion',
      note: 'Slow motion paired with pop songs at moments when a character appears or says goodbye, drawing out emotions that are otherwise held in check.',
    },
    {
      id: 'aspect-ratio',
      note: 'Changes of aspect ratio mark the periods in The Grand Budapest Hotel, and The French Dispatch switches back and forth between ratios.',
    },
  ],
  keyFilms: [
    {
      film: 'Rushmore',
      year: 1998,
      note: 'Cinematography: Robert Yeoman. It established the toolkit: whip pans, overhead inserts, 1960s British rock and characters standing center frame.',
    },
    {
      film: 'The Royal Tenenbaums',
      year: 2001,
      note: 'Cinematography: Robert Yeoman. A family of fallen geniuses in a house like a stage, each character in a nearly unchanging costume.',
    },
    {
      film: 'The Life Aquatic with Steve Zissou',
      year: 2004,
      note: "Cinematography: Robert Yeoman. The Belafonte built as a cross-section and sea creatures made with Henry Selick's stop-motion animation.",
    },
    {
      film: 'Fantastic Mr. Fox',
      year: 2009,
      note: 'Stop-motion animation; Anderson applies his rules of symmetry and lateral tracking wholesale to a real world of puppets.',
    },
    {
      film: 'Moonrise Kingdom',
      year: 2012,
      note: 'Cinematography: Robert Yeoman, on Super 16mm. A late-summer palette of yellows and browns, and the opening shot moving through the rooms of the Bishop house.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      note: 'Cinematography: Robert Yeoman. Three aspect ratios for three periods, pinks and purples, and a hotel and landscapes built as miniatures.',
    },
    {
      film: 'The French Dispatch',
      year: 2021,
      note: 'Cinematography: Robert Yeoman. It switches between black and white and color and between aspect ratios, with a different style for each article.',
    },
  ],
  schools: [],
  references: [
    { title: 'The Wes Anderson Collection', author: 'Matt Zoller Seitz', year: 2013, kind: 'book' },
    { title: 'Wes Anderson', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Wes_Anderson' },
    { title: 'The Grand Budapest Hotel', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/The_Grand_Budapest_Hotel' },
  ],
} satisfies Person;
