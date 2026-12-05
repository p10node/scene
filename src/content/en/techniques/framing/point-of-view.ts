import type { Technique } from '../../../types';

export default {
  id: 'point-of-view',
  category: 'framing',
  name: 'Point-of-View Shot',
  nameVi: 'Cú máy điểm nhìn',
  abbr: 'POV',
  aliases: ['POV shot', 'Subjective camera', 'First-person shot', 'Caméra subjective'],
  tagline: "The camera takes the exact place of a character's eyes: the audience sees what they see, from where they stand.",
  definition:
    'A point-of-view shot (POV) is a frame that shows exactly what a character is looking at, from the position and height of their eyes. It rarely stands alone. The standard form has three beats: the character looks off screen, the film cuts to what they see, then cuts back to the face to show how they react. Common markers include a handheld camera breathing slightly, a binocular or keyhole matte, a blurred image when the character is drunk or dazed, and other people looking straight into the lens when they speak.\n\nThe POV differs from the [[over-the-shoulder]] shot in that no one stands between the audience and the view: we are not behind the character but inside their head. When the POV lasts an entire scene or film without cutting back to the face, it is called the subjective camera, an experiment with its own history and its own limits.',
  purpose: [
    "Identification: seeing through a character's eyes is the shortest route for the audience to share their knowledge, desires and fears.",
    'Restricting information: we know only what the character sees, so anything outside their field of vision could be a threat.',
    "Concealing identity: a stalker's POV shows the victim without revealing the killer, forcing the audience into the predator's position.",
    'Conveying bodily states: drunkenness, delirium, nearsightedness or dying are translated into blur, distortion and flicker.',
    'Complicity: when we spy alongside the character, we share responsibility for that gaze.',
  ],
  whenToUse: [
    'Moments of discovery: the character sees a clue, a corpse, an old flame. Cut to the POV, then cut back to the reaction.',
    'Stalking, surveillance, peeping through a crack in the door, binoculars or a scope.',
    'Altered states of consciousness: waking up after surgery, being drugged, fainting.',
    'Horror and action films that want to put the audience directly in the position of being attacked or attacking.',
    "Don't hold a POV too long when the character's own emotion is what matters: when we see through their eyes, we no longer see their face.",
  ],
  howTo: [
    "Establish the look first: a frame of the character looking off screen, with a clear eyeline. Without it, the audience won't know whose view the next frame is.",
    "Place the camera exactly where the character's head is, at their eye height (about 1.2 m seated, about 1.6 m standing, lower for children), pointed along the established eyeline.",
    'Choose a focal length close to natural vision: 28–40mm (Super 35) for a sense of presence in the space. For binoculars or a scope, use a 135–300mm telephoto and add the matte in post.',
    'Move the camera like a body: handheld or Steadicam, panning at the speed of a head turn, stopping when the eye catches something. Avoid mechanical, even pans.',
    'Direct the other actors to look straight into the lens or just at the edge of the matte box; stick a small mark there as an eyeline point.',
    "If the character's hands or feet need to appear in frame, mount a small camera on the actor's helmet or chest rig, or let the operator put their own hands in.",
    "Cut back to the character's face to close the loop of looking, seeing and reacting. The reaction shot is what gives the POV its meaning.",
    'Low-budget option: a handheld mirrorless or action camera at eye level is enough; invest time in sound design such as breathing and heartbeat to sell the subjective feel.',
  ],
  pitfalls: [
    'A POV without an owner: with no shot establishing the look, or with the wrong height or direction, the audience takes it for an ordinary objective frame.',
    'Holding it too long: with no face to hold onto, the audience loses empathy and starts noticing the gimmick. This is the lesson of Lady in the Lake.',
    'Excessive camera shake causes nausea, especially on a big screen. The human eye stabilizes images far better than a handheld camera does.',
    'Actors looking off the lens in a dialogue POV instantly break the illusion of being looked at.',
  ],
  specs: [
    { label: 'Lens', value: '28–40mm for natural vision; telephoto for binoculars and scopes' },
    { label: 'Camera height', value: "The character's exact eye level: about 1.2 m seated, 1.6 m standing" },
    { label: 'Equipment', value: 'Handheld, Steadicam, helmet or chest rig, action camera' },
    { label: 'Editing structure', value: 'Look, see, react (three shots)' },
    { label: "Other actors' eyeline", value: 'Straight into the lens' },
  ],
  variants: [
    {
      name: 'Pure POV',
      text: "A short frame between two shots of a face, showing what the character just looked at. It is the most common form and the foundation of Hitchcock's storytelling.",
    },
    {
      name: 'Extended subjective camera',
      text: 'An entire scene or film in the first person, with the character revealed only through mirrors, hands and voice. Lady in the Lake, the opening of Dark Passage and Hardcore Henry belong to this type.',
    },
    {
      name: 'Device POV',
      text: "A matte shaped like binoculars, a scope, a keyhole or a camera screen, or a robot's data overlay. The matte instantly signals that this is someone's gaze.",
    },
    {
      name: 'Stalker POV',
      text: 'The camera drifts, breathes, hides behind foliage, never cutting back to the owner of the gaze. A horror specialty from Peeping Tom to Halloween and the shark in Jaws.',
    },
    {
      name: 'Distorted POV',
      text: 'The image is warped to convey an inner state: soft focus, blinking eyelids, wide-angle lenses, shifted color. Also called perceptual subjectivity.',
    },
    {
      name: 'Object POV',
      text: 'The camera takes the position of something without eyes: a bullet, the inside of a refrigerator, a car trunk. It belongs to no one but borrows the directness of a point of view.',
    },
  ],
  examples: [
    {
      film: 'Lady in the Lake',
      year: 1947,
      director: 'Robert Montgomery',
      craft: 'Cinematography: Paul Vogel',
      scene:
        "Almost the entire film is seen through the eyes of detective Philip Marlowe. Characters speak straight into the lens, Marlowe's hands reach into the frame, and his face appears only in mirrors.",
      why: "Hollywood's first thoroughgoing experiment with the subjective camera, and also proof of its limits: without seeing Marlowe's face, the audience struggles to sense what he is thinking.",
    },
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Robert Burks',
      scene:
        'Jeff, in a leg cast, sits by the window watching his neighbors through binoculars and then a telephoto camera lens. The film repeats the chain again and again: Jeff looks, the window opposite, Jeff reacts.',
      why: 'Hitchcock builds the entire film on the three-beat structure of the POV. The audience knows only what Jeff can see from his room, so they deduce with him, err with him and fear with him when the man being watched looks back.',
    },
    {
      film: 'Halloween',
      year: 1978,
      director: 'John Carpenter',
      craft: 'Cinematography: Dean Cundey',
      scene:
        'The opening is a long take seen through the eyes of an unknown figure: circling the house, taking a knife from the kitchen, putting on a mask, going upstairs and stabbing a girl. Only at the end of the scene does the film reveal a six-year-old boy.',
      why: "Shot with a Panaglide, the take traps the audience inside the killer's head before they know who he is. The mask matte blocks part of the image, making the gaze even more suffocating.",
    },
    {
      film: 'The Diving Bell and the Butterfly',
      year: 2007,
      director: 'Julian Schnabel',
      craft: 'Cinematography: Janusz Kamiński',
      scene:
        'The first part of the film stays entirely within the point of view of Jean-Dominique Bauby, who wakes after a stroke able to move only one eyelid. The image is blurred and out of focus, and we watch from inside as a doctor sews his right eye shut.',
      why: "Here the POV is not a gimmick but the character's condition: locked inside his own body. When the film finally cuts outside to show Bauby, it feels like a release.",
    },
    {
      film: 'Enter the Void',
      year: 2009,
      director: 'Gaspar Noé',
      craft: 'Cinematography: Benoît Debie',
      scene:
        "The film opens in Oscar's first-person view in Tokyo, complete with the screen going black when he blinks. After he is shot, the point of view leaves his body and floats above the city.",
      why: 'Noé uses the POV to build three states: body, memory and soul. Few films push the idea of the camera as consciousness so far.',
    },
    {
      film: 'Hardcore Henry',
      year: 2015,
      director: 'Ilya Naishuller',
      scene:
        "The entire action film is shot in the first person with GoPro cameras on head-mounted rigs worn by stunt performers: leaping from vehicles, climbing walls, shootouts, all with Henry's hands in frame.",
      why: 'The film translates the language of first-person shooter games into cinema. It shows that technology has solved the technical problem of the subjective camera, while the problem of empathy remains.',
    },
  ],
  history:
    "The point-of-view shot appeared very early. In 1900, George Albert Smith in England made Grandma's Reading Glass and As Seen Through a Telescope, cutting from a person looking to what they see inside a circular matte. By the 1920s, European silent cinema was fascinated with subjectivity: Abel Gance strapped the camera to a horse's back and hurled it into the middle of a snowball fight in Napoléon (1927), and Rouben Mamoulian opened Dr. Jekyll and Mr. Hyde (1931) with a long sequence seen through Jekyll's eyes.\n\nIn 1947, Hollywood tried to push the idea all the way. Lady in the Lake told nearly the whole film through Marlowe's eyes, and Dark Passage hid Humphrey Bogart's character behind the point of view for roughly the first third of the film. The results led most filmmakers to the same conclusion: the POV is strongest when intercut with a face. [[alfred-hitchcock|Hitchcock]] turned that conclusion into a method in Rear Window and Vertigo.\n\nThe Steadicam and similar systems of the mid-1970s let the POV glide through space, opening the way for the stalking gaze of Halloween. From the 1990s, first-person video games, found-footage films and small action cameras made audiences comfortable with extended first person, leading to Enter the Void and Hardcore Henry.",
  milestones: [
    { year: '1900', text: "George Albert Smith makes Grandma's Reading Glass, cutting to a view through a magnifying glass with a circular matte." },
    { year: '1927', text: "Abel Gance's Napoléon mounts the camera on a horse and takes a handheld camera into the crowd to capture a character's point of view." },
    { year: '1947', text: 'Lady in the Lake and Dark Passage experiment with the extended subjective camera in Hollywood film.' },
    { year: '1954', text: 'Rear Window perfects the look, see, react structure as the backbone of an entire film.' },
    { year: '1960', text: "Michael Powell's Peeping Tom places the audience behind the killer's camera viewfinder." },
    { year: '1978', text: 'Halloween opens with a long POV shot on a Panaglide, defining the stalker gaze of the horror film.' },
    { year: '2015', text: 'Hardcore Henry becomes a feature-length action film shot entirely in the first person on action cameras.' },
  ],
  artistry:
    "The POV touches cinema's most fundamental question: who is looking? Scholars have long pointed out a paradox: seeing through a character's eyes does not automatically make us empathize with them. Empathy comes from the face, and the extended subjective camera takes away exactly that. Hitchcock resolved the paradox through editing: the POV gives us information, the reaction shot gives us emotion, and the two interweave so tightly that the audience believes it has worked things out on its own.\n\nThe POV also carries an ethical burden. Rear Window and Peeping Tom interrogate the voyeurism that cinema itself feeds, while 1980s horror films were criticized for casually putting the audience behind the killer's eyes. Today, with the first person everywhere in games and online video, an extended POV no longer shocks; the memorable uses are those where the form is bound to the character's condition, like Schnabel's paralyzed man, rather than a mere display of technique.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['subjectivity', 'tension', 'dread', 'mystery', 'intimacy'],
  related: [
    { id: 'over-the-shoulder', note: 'Stands behind the character rather than inside their eyes; keeps the point of view while still showing part of the body.' },
    { id: 'eyeline-match', note: 'The edit that creates the POV: the eyeline in the first shot must match the camera position in the next.' },
    { id: 'reaction-shot', note: 'The third beat of the POV structure, where the audience learns how the character feels about what they just saw.' },
    { id: 'direct-address', note: 'In a POV, others look into the lens because they are looking at the character; in direct address, they look at the audience.' },
    { id: 'handheld', note: 'Handheld movement is the most common way to signal that the camera is a body.' },
    { id: 'steadicam', note: 'Lets the POV glide smoothly through space, creating the stalking gaze of horror films.' },
    { id: 'snorricam', note: 'The mirror image of the POV: the camera is mounted on the actor but faces back at them.' },
  ],
  references: [
    { title: 'Point of View in the Cinema', author: 'Edward Branigan', year: 1984, kind: 'book', note: 'A foundational theoretical study of point-of-view shot structure.' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock discusses how he built point of view in Rear Window.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Point-of-view shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Point-of-view_shot' },
  ],
} satisfies Technique;
