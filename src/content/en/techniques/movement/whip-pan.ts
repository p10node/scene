import type { Technique } from '../../../types';

export default {
  id: 'whip-pan',
  category: 'movement',
  name: 'Whip Pan',
  nameVi: 'Lia máy nhanh',
  aliases: ['Swish pan', 'Flash pan', 'Zip pan', 'Flick pan'],
  tagline: "A pan so fast the frame dissolves into a horizontal smear, flinging the audience's eye from one point to another.",
  definition:
    'A whip pan is a horizontal pan executed so fast that everything between the start frame and the end frame is reduced to streaks of blurred light. At 24 fps the blur typically lasts only 4–10 frames, under half a second. The audience sees the starting point clearly and the destination clearly, while the space in between is erased.\n\nThat is the difference from an ordinary [[pan]], which exists so the viewer can read the space it sweeps across. A whip pan has two uses: within a single shot, it links two subjects in the same location; in the edit, two pans in the same direction are joined at their blurriest point to move to another place or another time, or to hide a cut.',
  purpose: [
    'Transmit energy: the smear is the visual trace of speed, and even a still scene gains momentum just from the way the camera leaves it.',
    'Link cause and effect instantly: from thrower to target, from a question to the face of the person being asked, as fast as a cut but keeping both people in one continuous space.',
    'Compress time and place: used as a transition, the pan feels like being swept away rather than led across, which suits montages and summary sequences.',
    'Hide a cut: a few blurred frames are where two takes can be joined into one long shot that looks seamless.',
    'Punctuate comedy: a pan that snaps to a stop on a deadpan face works like the full stop at the end of a joke.',
  ],
  whenToUse: [
    'Fast dialogue between two people standing far apart, when cutting back and forth is too ordinary and you want to keep a ping-pong rhythm.',
    'Transitions in a montage: travel, preparation, years passing in the same place.',
    'Action or music scenes where the images need to land on the beat.',
    'Joining the sections of a long take shot in several locations or on several different days.',
    'Avoid it in scenes where the audience needs a clear grasp of the geography: a whip pan erases exactly that spatial information.',
  ],
  howTo: [
    'Set up the start and end frames as two complete compositions. Pick a physical landmark for the stop, or put a tape mark on the base of the head.',
    'Release all the pan drag on the fluid head and lock the tilt axis so the smear runs perfectly horizontal. For something rougher and more urgent, go shoulder-mounted or handheld.',
    'Keep a 180° shutter (1/48 s at 24 fps) or open it wider. Outdoors in sun you will need ND filters, because a fast shutter makes the image stutter in steps instead of blurring.',
    'Turn with your whole body, launch decisively and brake cleanly at the end: roughly 90° in 6–8 frames. Rehearse five to ten times before rolling.',
    'Preset focus for the destination frame. If the two subjects are at different distances, the focus puller racks during the pan, while the audience can see nothing.',
    'For a transition: end scene A with a whip out and open scene B with a whip in, in the same direction and at the same speed, then join them on the two or three blurriest frames.',
    "Add sound: a short whoosh, or letting the next scene's sound come in a few frames early, helps the pan feel continuous.",
    'On a budget: shoot handheld with a small camera or a phone, and if the smear is not strong enough, add directional blur in post.',
  ],
  pitfalls: [
    'Sliding past the stop and correcting back: the pan loses all its snap. Set a mark, rehearse, and accept doing several takes.',
    'The two halves of a transition differ in direction or speed, and the join shows up as a jerk. Shoot both with the same lens and the same direction of rotation.',
    'A shutter that is too fast kills the motion blur: instead of a soft smear, the audience sees a flickering string of separate images.',
    "Overuse turns it into a tic: by the tenth one the audience's eyes are tired and the effect no longer emphasizes anything. Save it for places where the rhythm needs to change.",
  ],
  specs: [
    { label: 'Blur duration', value: '4–10 frames at 24 fps' },
    { label: 'Angle of rotation', value: 'Usually 60–180°; 90° for a right-angle pan' },
    { label: 'Shutter', value: '180° or wider to keep motion blur' },
    { label: 'Equipment', value: 'Fluid head with all drag released, or handheld, shoulder rig, Steadicam' },
    { label: 'Lens', value: '24–50mm makes it easy to land the frame; long lenses are very hard to stop precisely' },
  ],
  variants: [
    {
      name: 'In-scene whip pan',
      text: 'A whip from subject A to subject B in the same location, with no cut. It preserves real time and the positional relationship between the two people.',
    },
    {
      name: 'Swish-pan transition',
      text: 'Two pans joined in the blur to move to another scene. Functionally it replaces a dissolve or a wipe, but it is faster and has more momentum.',
    },
    {
      name: 'Whip pan as hidden cut',
      text: 'The blur is used as the join between two takes to create the illusion of one continuous long shot, a familiar technique in films made to look like a single take.',
    },
    {
      name: 'Whip tilt',
      text: 'The same principle on the vertical axis: the camera whips up or down, often to link a person to something above their head or below their feet.',
    },
  ],
  examples: [
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Cinematography: Gregg Toland; Editing: Robert Wise',
      scene:
        'The breakfast montage of Kane and Emily: several short exchanges at the same breakfast table, linked by whip pans. With each pan, years go by, the couple sit farther apart, and in the end they silently read rival newspapers.',
      why: 'An entire marriage withers in about two minutes. The whip pan is both a time marker and a feeling that those years were swept away before anyone could hold on to them.',
    },
    {
      film: 'Boogie Nights',
      year: 1997,
      director: 'Paul Thomas Anderson',
      craft: 'Cinematography: Robert Elswit',
      scene:
        'The opening Steadicam shot travels from the sign on the street into the Hot Traxx nightclub, then whips from one person to the next on the dance floor to introduce the cast of characters one by one.',
      why: 'Each pan is a short, crisp introduction, right on the beat of the disco music. The audience meets nearly a dozen characters in one shot and still feels they all belong to the same world.',
    },
    {
      film: 'Hot Fuzz',
      year: 2007,
      director: 'Edgar Wright',
      craft: 'Cinematography: Jess Hall',
      scene:
        'Nicholas Angel is transferred from London to the village of Sandford. The long journey by taxi and train is compressed into a string of very short close-ups joined by whip pans and whooshes.',
      why: 'Wright applies the language of action films to the most boring task imaginable, and the mismatch is the joke. The pans also do real storytelling work: a whole journey is done in a few seconds.',
    },
    {
      film: 'The Grand Budapest Hotel',
      year: 2014,
      director: 'Wes Anderson',
      craft: 'Cinematography: Robert Yeoman',
      scene: 'In many dialogue scenes, the camera sits square to the set and then whips exactly 90° from M. Gustave to the person opposite, stopping on another symmetrical frame.',
      why: "The right-angle pan preserves Anderson's tidy, boxlike world while still giving a quick rhythm. It replaces shot/reverse shot and gives each reply a comic beat.",
    },
    {
      film: 'Whiplash',
      year: 2014,
      director: 'Damien Chazelle',
      craft: 'Cinematography: Sharone Meir',
      scene: 'During the closing performance of Caravan, the camera whips back and forth between Andrew behind the drum kit and Fletcher conducting, faster and faster with the drumming.',
      why: 'The two characters do not say a word to each other; the pans speak for them: this is a duel. The camera becomes one more instrument in the band, and the final communion between teacher and student emerges through the rhythm of the pans.',
    },
  ],
  history:
    'The whip pan appeared fairly early as a kind of transition, alongside the fade, the dissolve and the wipe. The most classic example from the early period is the breakfast montage in Citizen Kane (1941), where [[orson-welles|Orson Welles]] uses it to leap across the years of a marriage.\n\nIn the 1960s, the lightweight handheld cameras of [[cinema-verite]] documentaries and the [[french-new-wave|French New Wave]] made quick pans between two people talking a familiar sight, while television used the swish pan as a transition marker, most famously in the spy series The Man from U.N.C.L.E. In the 1970s, Hong Kong martial arts films combined whip pans with the [[crash-zoom]] into a very recognizable way of shooting action.\n\nFrom the 1990s on, a generation of directors who grew up on those films made the whip pan a signature: [[paul-thomas-anderson|Paul Thomas Anderson]] in his Steadicam shots, [[edgar-wright|Edgar Wright]] in comic montages, [[wes-anderson|Wes Anderson]] with his 90° pan. Digital technology gave it another role: Birdman (2014) hid many joins inside fast pans so the whole film looks like a single shot.',
  milestones: [
    { year: '1941', text: 'Citizen Kane uses whip pans to link the sections of the breakfast montage, each pan a leap in time.' },
    { year: '1964', text: 'The television series The Man from U.N.C.L.E. adopts the swish pan as its signature transition.' },
    { year: '1970s', text: 'Hong Kong martial arts films combine whip pans with crash zooms in their fight scenes.' },
    { year: '1997', text: 'Boogie Nights: the whip pans in the opening Steadicam shot become a Paul Thomas Anderson trademark.' },
    { year: '2004', text: "Shaun of the Dead brings to the big screen the whip-pan montages of everyday tasks that Edgar Wright had used on the sitcom Spaced." },
    { year: '2014', text: 'Birdman hides cuts in fast pans; the same year, Whiplash builds its climax on whip pans timed to the drums.' },
  ],
  artistry:
    'The whip pan sits between camera movement and editing. It has the speed of a cut but stays committed to real space: the camera really did turn from here to there. That commitment is what makes it suit comedy and music, where distance and rhythm are everything. Edgar Wright and Damien Chazelle use it as punctuation, while Paul Thomas Anderson uses it to keep a long take from ever going slack.\n\nThe drawback is that it shows. Audiences always notice a whip pan, so overdoing it makes a film look like it is trying too hard to be lively, a familiar complaint about musicals and online videos. It is also hard to fake: brake a few centimeters off and the shot is ruined, and blur added in post rarely has the roughness of a real turn. It works best when the pan answers a question the previous frame has just asked.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 3, cost: 1 },
  moods: ['energy', 'comedy', 'chaos', 'tension'],
  related: [
    { id: 'pan', note: 'The same rotating move; a pan lets the audience read the space in between, a whip pan erases it.' },
    { id: 'crash-zoom', note: 'Its sibling on the depth axis: instead of flinging the frame sideways, it hurls the frame at the subject. The two often go together.' },
    { id: 'smash-cut', note: 'The same goal of an abrupt change of scene; a smash cut has no blur to bridge it, so it is harsher.' },
    { id: 'invisible-cut', note: 'The blur of a whip pan is one of the most common places to hide a cut.' },
    { id: 'long-take', note: 'A whip pan lets a long take switch subjects quickly without cutting, or join several takes into one.' },
    { id: 'wipe', note: 'As a transition, the swish pan is a kind of wipe created by the camera itself.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    {
      title: 'Edgar Wright - How to Do Visual Comedy',
      author: 'Tony Zhou (Every Frame a Painting)',
      year: 2014,
      kind: 'video',
      note: 'Analysis of how Edgar Wright uses whip pans and crash zooms for comedy.',
    },
    { title: 'Whip pan', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Whip_pan' },
  ],
} satisfies Technique;
