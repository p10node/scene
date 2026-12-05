import type { Technique } from '../../../types';

export default {
  id: 'trunk-shot',
  category: 'framing',
  name: 'Trunk Shot',
  nameVi: 'Cảnh từ cốp xe',
  aliases: ['Trunk POV', 'Boot shot'],
  tagline: 'The camera lies at the bottom of a car trunk looking up at faces peering down, framed by the lid and the sky behind them.',
  definition:
    'A trunk shot is a shot placed inside the trunk of a car, looking back up at the characters standing outside as the lid opens. The frame is almost always the same: one or several people looking down, light falling from above, the rim of the trunk and the lid forming a frame around them, with the sky or streetlights in the background. The low camera and wide lens make the characters look tall and overpowering.\n\nIn essence, it is a [[point-of-view|point-of-view shot]] of whatever lies in the trunk, usually a victim, a body, a bag of money or an arsenal, combined with a [[low-angle]]. It differs from an ordinary low angle in that the audience is locked into a specific, helpless position. The technique is so closely tied to [[quentin-tarantino|Quentin Tarantino]] that many consider it his signature.',
  purpose: [
    'Putting the audience in a position of being controlled: looking up from the bottom of the trunk, we occupy the place of the victim or the cargo, while those standing above hold all the power.',
    'Displaying power and menace: the low angle and wide lens make the characters loom large, their faces filling the frame as they weigh the fate of what lies below.',
    'Creating a natural [[frame-within-frame]]: the rim of the trunk and the lid gather the characters into a rectangle, neat for a group shot.',
    "Setting a darkly comic rhythm: trivial chatter taking place right above a victim's head makes violence chillingly ordinary.",
    'Revelation: the moment the lid opens is also the moment the audience learns what is being carried.',
  ],
  whenToUse: [
    'Crime and gangster films: opening the trunk to grab weapons, check on a hostage, stuff in a body.',
    "When you want the audience to feel the victim's position without showing the victim's face.",
    'Group scenes that need a tight, distinctive frame for several people looking down at the same thing.',
    'Comedies parodying action films, where the familiar frame evokes an entire genre.',
    'Avoid it if the film has no reason to look out from the trunk: it easily becomes an empty Tarantino-style quotation.',
  ],
  howTo: [
    'Choose a wide 14–24mm lens (Super 35) to fit the open lid and all the faces into one frame at a distance of only 0.8–1.2 m.',
    'Place the camera against the floor of the trunk, pointing up almost vertically, resting on a sandbag or hi-hat. Small cameras such as mirrorless or action cameras fit into a trunk more easily than large cinema cameras.',
    'If the trunk is too cramped, consider a fake trunk: a lid and trunk walls mounted on a stand in the studio, or remove the trunk floor panel to lower the camera further.',
    'Blocking: the actors stand close to the rim of the trunk, lean over and look at a specific mark at the bottom (the position of the victim or object), not into the lens unless you want them to address the audience directly.',
    'Lighting: by day, use the sky as the background and add a bounce board or soft light from inside the trunk to lift the faces out of shadow; at night, add a small lamp simulating the trunk light.',
    'Focus on the eyes of the nearest actor; stop down to T4–T5.6 so faces standing a few dozen centimeters apart are all sharp.',
    'Low-budget option: a phone or action camera mounted securely to the floor of the trunk, shooting wide and cropping in post.',
  ],
  pitfalls: [
    'Faces falling into silhouette because the sky is too bright. Expose for the skin and add light or a bounce from below.',
    "Excessive distortion when an ultra-wide lens sits right up against the actors' faces, turning characters into unintended caricatures.",
    "The camera, cables or the operator's hands showing at the rim of the trunk. Check the frame on a remote monitor, since the operator cannot look through the viewfinder.",
    'Using it as a quotation gimmick: the Tarantino-parody trunk shot is so familiar that, used in the wrong place, it pulls the audience out of the story.',
  ],
  specs: [
    { label: 'Lens', value: '14–24mm (Super 35)' },
    { label: 'Distance to faces', value: '0.8–1.2 m' },
    { label: 'Camera direction', value: 'Pointing up from the trunk floor, nearly vertical' },
    { label: 'Equipment', value: 'Sandbag or hi-hat, small camera, remote monitor; optionally a fake trunk' },
  ],
  variants: [
    {
      name: 'Classic trunk shot',
      text: 'The lid opens and the characters look down at whatever is being carried. The style Tarantino used in Reservoir Dogs and Pulp Fiction.',
    },
    {
      name: 'Inside the trunk',
      text: 'The camera lies with the characters locked in the dark trunk, the frame cramped and close. Out of Sight uses it for a romantic scene rather than a menacing one.',
    },
    {
      name: 'Ground-level view',
      text: 'The same grammar but without a trunk: the camera takes the place of a person pinned to the ground, looking up at the one standing over them, as in the ending of Inglourious Basterds.',
    },
    {
      name: 'Container view',
      text: 'A relative of the trunk shot: the camera sits inside a refrigerator, an oven, a locker or a mailbox and looks out when the door opens. Common in commercials and comedies.',
    },
  ],
  examples: [
    {
      film: 'Reservoir Dogs',
      year: 1992,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Andrzej Sekuła',
      scene:
        'Mr. Blonde leads Mr. White and Mr. Pink out to the car to show them a “present”: a police officer tied up in the trunk. The camera looks up from inside the trunk at the three men leaning over.',
      why: "From his very first feature, Tarantino used the trunk angle to put the audience in the victim's place. The three faces chatting above foreshadow the brutality about to unfold in the warehouse.",
    },
    {
      film: 'Pulp Fiction',
      year: 1994,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Andrzej Sekuła',
      scene:
        'Jules and Vincent open the trunk to get their guns before going up to an apartment to recover a briefcase for their boss. The camera lies in the trunk, looking up at the two hit men in black suits making small talk.',
      why: "The frame captures the film's whole tone: violence being prepared amid idle chatter. This is the trunk shot most often mentioned first whenever the technique comes up.",
    },
    {
      film: 'Jackie Brown',
      year: 1997,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Guillermo Navarro',
      scene:
        'Ordell persuades Beaumont to climb into the trunk of a car to help him “ambush” someone on a job. The whole negotiation is shot from inside the trunk, the camera looking back up at the two men standing at its rim, Ordell laughing and coaxing.',
      why: "The audience is already in Beaumont's place, so it senses what he doesn't yet dare believe: this is a ride with no return. The camera angle turns Ordell's friendliness into a threat.",
    },
    {
      film: 'Out of Sight',
      year: 1998,
      director: 'Steven Soderbergh',
      craft: 'Cinematography: Elliot Davis',
      scene:
        'After breaking out of prison, Jack Foley kidnaps federal marshal Karen Sisco, and the two are stuffed together into a car trunk. In the cramped darkness, they lie pressed together talking about old movies.',
      why: "Soderbergh takes a familiar crime-film space and changes its meaning: instead of menace, the trunk becomes a place of reluctant intimacy, where the two characters' relationship begins.",
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Robert Richardson',
      scene:
        "The final scene: Aldo Raine and Utivich pin Hans Landa to the ground in the woods. The camera takes Landa's position, looking back up as Aldo carves a swastika into his forehead, then leans down to look straight into the lens.",
      why: "There is no car, but the grammar is still that of the trunk shot: the defeated lies below, the victor stands above looking down. Tarantino lets the audience receive Aldo's final look as if they themselves were the one being marked.",
    },
  ],
  history:
    "No one can say for certain when the trunk shot first appeared; shots looking out from inside a container had turned up sporadically in crime films before. But its name and status are tied to Tarantino. In Reservoir Dogs (1992), he put the camera in Mr. Blonde's trunk, then repeated it in Pulp Fiction (1994) and Jackie Brown (1997), turning a camera-placement solution into an instantly recognizable signature.\n\nIts appeal rode the wave of American independent crime films in the 1990s. Many Tarantino-influenced films imitated both the idle dialogue and the trunk shot, and by the end of the decade the frame was familiar enough for Steven Soderbergh to invert its meaning in Out of Sight (1998). Tarantino himself kept varying it, as with the ground-level view in the ending of Inglourious Basterds (2009).\n\nWith bulky 35mm film cameras, fitting the camera into a real trunk was not easy, so crews might have to consider a fake trunk or remove part of the car body. Compact digital cameras, action cameras and phones from the 2010s made the view from inside a container cheap and widespread: car trunks, refrigerators, ovens and washing machines all became camera positions in commercials, music videos and comedies.",
  milestones: [
    { year: '1992', text: "Reservoir Dogs features Tarantino's first trunk shot, looking up at three robbers from Mr. Blonde's trunk." },
    { year: '1994', text: 'Pulp Fiction makes the frame of Jules and Vincent looking into a trunk a familiar image for mass audiences.' },
    { year: '1997', text: "Jackie Brown repeats the technique, confirming it as Tarantino's signature." },
    { year: '1998', text: 'Out of Sight puts the camera inside the trunk with two characters, turning a space of menace into one of intimacy.' },
    { year: '2009', text: 'Inglourious Basterds transposes the grammar of the trunk shot to the ground in its final scene.' },
    { year: '2010s', text: 'Action cameras and phones make the view from inside a container a common device in commercials and online video.' },
  ],
  artistry:
    "The trunk shot is a rare example of a camera angle defined almost entirely by one director. In Tarantino's hands it operates on two levels: on the surface, a cool, graphic frame that packs a group of characters into a rectangle; underneath, an uncomfortable moral position, because the audience is always in the place of the one who is locked up, talked about and disposed of. That blend of hipness and cruelty is the very voice of his films.\n\nBecause it is so tied to one auteur, the trunk shot quickly became a sign of quotation. When other films use it, audiences think of Tarantino before they think of the story, and many imitations amount to nothing more than a pose. The worthwhile variations are those that manage to change the frame's meaning: Soderbergh turned the trunk into a place of intimacy, and Tarantino himself took the view out of the car. The question to ask before every trunk shot is: who, or what, is lying where the camera is?",
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 2 },
  moods: ['vulnerability', 'power', 'tension', 'comedy', 'dread'],
  related: [
    { id: 'low-angle', note: 'The foundation of the trunk shot: a low camera looking up makes the characters overpowering.' },
    { id: 'point-of-view', note: 'The trunk shot is the POV of whatever lies in the trunk, usually a victim or cargo.' },
    { id: 'worms-eye-view', note: 'The extreme of the low angle; the trunk shot is a form of looking up from below with a specific frame.' },
    { id: 'frame-within-frame', note: 'The rim of the trunk and the lid form a secondary frame gathering the characters together.' },
    { id: 'wide-angle-lens', note: 'A wide lens is needed to fit the lid and the faces at close range, while also making them loom large.' },
    { id: 'group-shot', note: 'The trunk shot is often a group shot: several people looking down at the same thing.' },
  ],
  references: [
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Quentin Tarantino', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Quentin_Tarantino', note: 'Biography and style of the director most closely associated with the technique.' },
  ],
} satisfies Technique;
