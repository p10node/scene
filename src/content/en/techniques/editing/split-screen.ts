import type { Technique } from '../../../types';

export default {
  id: 'split-screen',
  category: 'editing',
  name: 'Split Screen',
  nameVi: 'Chia màn hình',
  aliases: ['Multi-screen', 'Polyvision'],
  tagline: 'The frame is divided into two or more panels, and the audience sees at once what is happening in different places.',
  definition:
    'Split screen is the technique of dividing the frame into two or more areas, each showing its own image at the same time. The dividing line can be vertical, horizontal or diagonal, or the areas can be bordered panels like a comic book page. Two characters at either end of a phone line, a hunter and its prey in two different rooms, or the same event seen from two camera angles can all appear side by side.\n\nUnlike [[cross-cutting]], which alternates two lines of action over time, split screen places them in the same moment on screen and lets the audience choose where to look. Unlike [[superimposition]], the images do not bleed into each other but occupy separate areas. Another form is the invisible split screen: two takes of the same frame are joined along a carefully hidden line, letting one actor play a pair of twins.',
  purpose: [
    'Emphasizing simultaneity: two events happening at the same time are seen at the same time, not inferred through editing; the audience directly feels the coincidence or the irony.',
    'Comparison and contrast: placing two reactions, two lifestyles, or expectation and reality side by side turns the frame into a comparison.',
    'Building suspense: the audience sees the threat approaching in one panel while the victim remains oblivious in the other, knowing more than the characters.',
    'Compressing information and driving the rhythm: many panels at once create a sense of urgency and multiple dimensions, which suits sports films, heist films and event documentaries.',
    'Connecting two people far apart: the dividing line both separates and connects, like a telephone wire, suggesting the closeness or the distance between them.',
  ],
  whenToUse: [
    "A phone call or video call in which both people's reactions matter.",
    'Suspense scenes in which the threat and the victim, in two different spaces, converge on the same moment.',
    'Direct comparisons: expectation and reality, two versions of a memory, two characters doing the same thing.',
    'Heist films, sports films and event documentaries that need to show several things happening at once.',
    "Avoid it when one of the panels has nothing worth watching: the audience's attention is divided with nothing in return.",
  ],
  howTo: [
    'Design it in pre-production: storyboard each panel in its actual post-split aspect ratio (half of a 2.39:1 frame is only about 1.2:1), because a composition meant for the full frame will lose its important parts when cropped.',
    'Compose each panel toward the dividing line: two characters on a phone call should look toward each other across the line, so the frame reads as a conversation rather than two separate video clips.',
    'Match lighting, color and shot size between panels if you want unity; deliberately make them differ (warm and cool, wide and tight) if you want contrast.',
    'For an invisible split screen with one actor playing two roles: lock the camera on a solid tripod without changing focal length, aperture or focus; shoot two passes on the two halves of the frame, place the seam along an existing edge such as a door frame or the corner of a wall, and use a double with their back to camera as an eyeline.',
    'In the edit, cut each panel as its own sequence and then combine them with crops or masks; decide whether the dividing line is a hard edge, a black border of a few pixels or an invisible soft edge.',
    'Guide attention with sound: at any given moment only one panel carries the main audio, or the audio moves back and forth, so the audience knows where to look.',
    'Test the duration: split screen is more tiring for the eye than a single frame; hold the split just long enough for the comparison or simultaneity to register, then return to a single frame.',
  ],
  pitfalls: [
    'All panels have strong movement and dialogue at once, and the audience does not know where to look; give priority to one panel at a time through sound or movement.',
    'The original composition did not anticipate the split, so characters have their heads cut off or sit right against the dividing line; shoot wider or design the frame for each panel from the start.',
    'Mismatched lighting between the two passes of an invisible split screen exposes the seam; lock the lights, shoot the two passes back to back, and avoid changing natural light.',
    'Using split screen as decoration with no meaning of comparison or simultaneity gives the film the look of a music video.',
  ],
  specs: [
    { label: 'Common panel count', value: '2 vertical panels; 3–4 panels for simultaneous action in several places' },
    { label: 'Dividing line', value: 'Hard edge, black border of a few pixels, or invisible soft edge' },
    { label: 'Invisible split screen', value: 'Camera locked off, seam along an existing edge in the set' },
    { label: 'Sound', value: 'One panel carries the main audio at any given moment' },
    { label: 'Film era', value: 'Mask half the frame while shooting, rewind, shoot the other half; or combine on the optical printer' },
  ],
  variants: [
    {
      name: 'Telephone split',
      text: 'Two people at either end of the line occupy the two halves of the frame, usually looking toward each other across the dividing line. The most familiar form, especially in romantic comedies.',
    },
    {
      name: 'Multi-screen',
      text: 'Many panels at once, some small and some large, creating a driving rhythm. Fashionable in the late 1960s with The Thomas Crown Affair and Woodstock.',
    },
    {
      name: 'Invisible split screen',
      text: 'Two takes of the same frame are joined along a hidden line so that one actor appears twice, like Hayley Mills in The Parent Trap (1961).',
    },
    {
      name: 'Polyvision',
      text: 'Three screens placed side by side and projected by three synchronized projectors, sometimes joining into one panorama, sometimes showing three different images. Used by Abel Gance in Napoléon.',
    },
    {
      name: 'Multiple real-time panels',
      text: 'Each panel is a continuous shot filmed simultaneously, and the audience edits the film with their own eyes. The most extreme form is Timecode (2000), with four panels.',
    },
  ],
  examples: [
    {
      film: 'Napoléon',
      year: 1927,
      director: 'Abel Gance',
      scene:
        'In the final section on the Italian campaign, the screen expands into three screens side by side, projected by three synchronized projectors. At times the three images join into one extremely wide panorama of the army, at other times three different images stand side by side like a triptych.',
      why: 'Gance called the system Polyvision. Three images side by side allowed him to place images in parallel rather than in sequence, turning editing from sequential into simultaneous, an idea decades ahead of its time.',
    },
    {
      film: 'Pillow Talk',
      year: 1959,
      director: 'Michael Gordon',
      scene:
        'Jan (Doris Day) and Brad (Rock Hudson) are forced to share a party line. The screen splits in two as they argue over the phone, including a scene in which both are lying in the bathtub in their separate apartments, composed so that they seem to be lying side by side.',
      why: 'Split screen lets the romantic comedy put two people who have never met in the same frame, creating an intimacy that is both innocent and suggestive within the censorship limits of the time.',
    },
    {
      film: 'Carrie',
      year: 1976,
      director: 'Brian De Palma',
      craft: 'Editing: Paul Hirsch',
      scene:
        "At the prom, after being drenched in pig's blood, Carrie unleashes her rage through her telekinetic powers. The screen splits in two: on one side Carrie's face, standing motionless; on the other, doors slamming shut, fire hoses spraying and chaos in the gym.",
      why: "Split screen joins cause and effect in the same frame: Carrie's gaze in one panel, the destruction in the other. The audience sees her power at work directly, without any explanatory scene.",
    },
    {
      film: 'Annie Hall',
      year: 1977,
      director: 'Woody Allen',
      craft: 'Editing: Ralph Rosenblum',
      scene:
        'Alvy and Annie each tell their own therapist about their sex life at the same time. The two therapy rooms sit side by side: Alvy complains it is hardly ever, maybe three times a week; Annie complains it is constantly, three times a week.',
      why: 'One number, two points of view. The split screen makes the comparison instantly, something that editing would take several seconds to do, and the laugh lands right in the gap between the two panels.',
    },
    {
      film: 'Kill Bill: Vol. 1',
      year: 2003,
      director: 'Quentin Tarantino',
      craft: 'Editing: Sally Menke',
      scene: 'Elle Driver, disguised as a nurse, walks down a hospital corridor preparing a syringe of poison on one half of the screen; on the other half, the Bride lies comatose in a hospital bed.',
      why: 'The audience sees the approaching threat and the helpless victim at the same time, a kind of suspense Tarantino borrowed straight from De Palma. The split screen stretches out the wait without cutting back and forth.',
    },
    {
      film: '(500) Days of Summer',
      year: 2009,
      director: 'Marc Webb',
      scene:
        "Tom goes to a party at Summer's apartment hoping to rekindle things. The screen splits in two with captions: on the left, expectations; on the right, reality, two versions of the same evening playing out in parallel.",
      why: 'The two panels start out almost identical and then gradually drift apart, and the audience hurts along with Tom as the reality panel diverges from the expectations panel bit by bit. The gap between dream and truth becomes something you can see.',
    },
  ],
  history:
    "Split screen goes back a very long way. British filmmaker George Albert Smith combined two image areas within one frame in Santa Claus (1898). In the early days, the method was to mask part of the frame while shooting, rewind the film and then shoot the remaining part. Lois Weber and Phillips Smalley's Suspense (1913) divided the frame into several panels, some of them triangular, to show at once the call for help and the intruder in the house. In 1927, Abel Gance pushed the idea to its extreme with Polyvision in Napoléon.\n\nIn the [[classical-hollywood|classical Hollywood]] era, split screen mainly served two purposes: phone calls in romantic comedies such as Pillow Talk (1959), and the invisible split screen for one actor playing two roles, like Hayley Mills in The Parent Trap (1961). In the late 1960s, multi-screen exploded along with the aesthetics of the era: Grand Prix (1966), The Thomas Crown Affair (1968) and the documentary Woodstock (1970), where [[thelma-schoonmaker|Thelma Schoonmaker]] and [[martin-scorsese|Martin Scorsese]] were among the team editing hours of multi-camera footage into parallel panels.\n\n[[brian-de-palma|Brian De Palma]] made split screen his own signature, from Sisters (1972) to Carrie (1976) and Snake Eyes (1998). Digital cameras opened up new experiments: Mike Figgis's Timecode (2000) split the screen into four, each panel a continuous shot filmed simultaneously in real time. As audiences grew used to multi-panel video call screens, split screen began appearing frequently again in feature films and television series.",
  milestones: [
    { year: '1898', text: 'George Albert Smith combines two image areas in one frame in Santa Claus, one of the earliest examples.' },
    { year: '1913', text: "Lois Weber and Phillips Smalley's Suspense uses a multi-panel frame for a suspense scene involving a phone call." },
    { year: '1927', text: 'Abel Gance screens Napoléon with Polyvision, three screens placed side by side.' },
    { year: '1961', text: 'The Parent Trap uses an invisible split screen so Hayley Mills can play both twin sisters.' },
    { year: '1968', text: 'The Thomas Crown Affair makes multi-screen a fashionable style.' },
    { year: '1976', text: "Brian De Palma's Carrie uses split screen for the prom scene." },
    { year: '2000', text: "Mike Figgis's Timecode splits the screen into four continuous shots filmed simultaneously." },
  ],
  artistry:
    "Split screen raises a question that traditional editing avoids: what if the audience were free to choose where to look? In that sense, it is closer to the spirit of [[deep-focus|deep focus]] than to editing, even though it achieves this by combining images. At its best, as in De Palma's films, split screen creates a kind of suspense that cross-cutting cannot: two timelines run in parallel without interruption, and the audience watches the distance between them shrink second by second.\n\nIts limitation is human attention. The eye can only read one area closely at a time, so split screen easily becomes tiring or decorative when the panels do not genuinely speak to each other. The multi-screen of the 1960s quickly went out of fashion and remains firmly tied to its era; the phone-call split screen easily becomes a cliché. The technique is most valuable when the dividing line itself carries meaning: the distance between two people, between expectation and reality, between hunter and prey.",
  ratings: { difficulty: 3, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['tension', 'comedy', 'energy', 'objectivity'],
  related: [
    { id: 'cross-cutting', note: 'Both tell two parallel lines of action, but cross-cutting alternates them over time while split screen shows them at the same moment.' },
    { id: 'superimposition', note: 'Superimposition lets two images bleed into each other; split screen places them in two separate areas.' },
    { id: 'split-diopter', note: 'Easily confused by name: a split diopter divides the zones of focus within a single shot rather than combining two images.' },
    { id: 'deep-focus', note: 'It shares the goal of letting the audience choose where to look, but deep focus does it within a single unified space.' },
    { id: 'frame-within-frame', note: 'The bordered panels of split screen are a form of frame within the frame created in post-production.' },
    { id: 'wipe', note: 'A wipe frozen halfway creates a split screen; many films use a wipe to open or close a split-screen passage.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Split screen effect', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Split_screen_(video_production)' },
  ],
} satisfies Technique;
