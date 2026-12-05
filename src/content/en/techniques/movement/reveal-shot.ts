import type { Technique } from '../../../types';

export default {
  id: 'reveal-shot',
  category: 'movement',
  name: 'Reveal Shot',
  nameVi: 'Cú máy phát lộ',
  aliases: ['Reveal', 'Camera reveal', 'Pull-back reveal'],
  tagline: 'The camera moves, and something that was outside the frame or behind an obstacle suddenly appears, changing the meaning of the entire scene.',
  definition:
    'A reveal shot is a camera move designed to withhold and then unveil information within the same shot. The camera begins with a restricted frame, a detail, a face, an obstruction, then pans, rises, pulls back, arcs or pushes past the obstacle to reveal something the audience did not know: the true scale of the setting, a person standing right there, an object that changes the meaning of the situation. Its power lies in the interval between the moment the audience senses that something is about to be revealed and the moment they actually see it.\n\nUnlike a straight cut to a new shot, a reveal keeps the audience in a continuous space, so the information arrives as a discovery rather than a presentation. The technique uses many kinds of movement: craning up or pulling back ([[crane-shot]]) to reveal scale, panning ([[pan]]) to reveal someone standing nearby, pushing past the foreground to reveal the background. Some reveals need no camera movement at all, relying instead on light, a focus shift ([[rack-focus]]) or an actor stepping out of frame.',
  purpose: [
    'Deliver a controlled surprise: the information appears exactly when the director wants, in one continuous movement, so the audience feels they have discovered it themselves.',
    'Display scale: pulling back or rising from a character to a wide view overwhelms the audience with the magnitude of an event or a catastrophe.',
    'Create irony: the camera shows the audience something the character does not yet know, such as a danger right beside them.',
    'Change the meaning of a situation: a newly revealed detail forces the audience to reread everything they have just seen.',
    "Direct attention: moving from a wide view into a small detail, such as a key in a character's hand, signals that this is the real focus.",
  ],
  whenToUse: [
    'Opening or closing scenes that want to place the character in a situation bigger than themselves.',
    "Twist moments, when a piece of information reverses the audience's understanding.",
    'Horror and suspense: revealing a threat in the same frame as the character.',
    'Comedy: revealing an ironic situation the character is completely unaware of.',
    'Avoid telegraphing it too obviously; if the audience can guess what is about to be revealed, the shot loses its power.',
  ],
  howTo: [
    'Define the information to be withheld and why it must be revealed within the same shot rather than through a cut. A reveal must answer a question the audience already has, or raise a new one.',
    "Design the opening frame: restrict it with a tight shot size, the camera angle, a foreground obstruction (a pillar, a door, someone's back) or a character's eyeline leading out of frame.",
    'Choose the movement: crane up or pull back for scale; pan or arc for a person or object standing nearby; dolly past an obstacle for the background; a rising drone for wide exteriors.',
    'Set the speed: a slow reveal creates suspense and awe, a fast reveal creates a jolt. Ease in at the start and ease out at the end so the final frame has a clear composition.',
    'Compose the final frame as carefully as a separate shot, because that is the image the audience takes away. Check the off-screen space along the entire path so no crew or lights are exposed.',
    'Use sound to help: an off-screen noise or a moment of silence just before the reveal heightens anticipation.',
    'The budget option: a pan on a tripod, a pull-back on a slider, or an obstruction placed right in front of the lens with the camera pushed past it by hand.',
  ],
  pitfalls: [
    'Telegraphing too clearly: music, performance or composition that hint at what is coming let the audience guess in advance.',
    'Revealing too slowly in a scene that needs a fast pace, making the audience impatient rather than tense.',
    'A poorly composed final frame: the camera stops in an indecisive position and the revealed information does not read clearly.',
    'Overuse: a reveal in every scene wears the audience out and dulls their response to the revelations that truly matter.',
  ],
  specs: [
    { label: 'Movement', value: 'Crane, pull-back, pan, arc, push past an obstruction, rising drone' },
    { label: 'Duration', value: '3–20 seconds depending on the desired pace' },
    { label: 'Equipment', value: 'Crane, dolly, slider, tripod with fluid head, or drone' },
    { label: 'Ways to withhold information', value: 'Tight shot size, foreground obstruction, eyeline leading out of frame' },
  ],
  variants: [
    {
      name: 'Pull-back reveal',
      text: 'Pulling back or raising the camera from a detail to a wide view to reveal scale or circumstance, like the crane shot at the Atlanta rail yard in Gone with the Wind.',
    },
    {
      name: 'Push-in reveal',
      text: 'Moving the camera from a wide view into a key detail, like the crane shot descending to the hand holding the key in Notorious.',
    },
    {
      name: 'Pan reveal',
      text: 'Panning over to reveal a person or object standing beside the character; a familiar device in horror and comedy.',
    },
    {
      name: 'Reveal past an obstruction',
      text: 'The camera slides sideways or pushes past a pillar, door or wall to reveal the space behind; a drone rises over a line of trees or a hilltop to reveal the wide view.',
    },
    {
      name: 'Reveal without camera movement',
      text: "The information is revealed through light, a focus shift or an actor's movement, like Harry Lime's face appearing in a shaft of light in The Third Man.",
    },
  ],
  examples: [
    {
      film: 'Gone with the Wind',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Cinematography: Ernest Haller',
      scene:
        'Scarlett searches for the doctor in the Atlanta rail yard. The camera cranes up high and pulls back, revealing hundreds of wounded Confederate soldiers lying everywhere in the sun, and ends on a tattered Confederate flag.',
      why: 'The scene begins with one young woman and ends with an entire lost war. The crane shot lets the audience feel the scale of the catastrophe without a word of dialogue, and it became one of the most famous crane shots of classical Hollywood.',
    },
    {
      film: 'Notorious',
      year: 1946,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Ted Tetzlaff',
      scene: "Looking down from high above on a crowded party in the mansion, the camera cranes down across the hall and moves in on Alicia's hand, where she is clutching the key to the wine cellar.",
      why: 'From the social panorama to the smallest detail, Hitchcock tells the audience what really matters in the scene. From then on, every bottle of champagne emptied at the party feels like a ticking time bomb.',
    },
    {
      film: 'The Third Man',
      year: 1949,
      director: 'Carol Reed',
      craft: 'Cinematography: Robert Krasker',
      scene:
        'On a dark Vienna street, a cat rubs against the shoes of a man hidden in a doorway. Light from a window suddenly spills down, revealing the face of Harry Lime, the man everyone believed was dead.',
      why: "A reveal with no camera movement: light does the work of motion. Lime's smile appears just when the audience has accepted his death, reversing the entire story.",
    },
    {
      film: 'Planet of the Apes',
      year: 1968,
      director: 'Franklin J. Schaffner',
      craft: 'Cinematography: Leon Shamroy',
      scene:
        'The final scene: Taylor rides along a deserted beach and stops short. The last shots gradually reveal the remains of the Statue of Liberty half buried in the sand, and he falls to his knees.',
      why: 'A single image changes the meaning of the entire film: the alien planet is Earth after a catastrophe. The reveal works because the film has spent two hours hiding something the audience could have guessed.',
    },
    {
      film: 'Inglourious Basterds',
      year: 2009,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Robert Richardson',
      scene:
        "Hans Landa interrogates the farmer LaPadite at the kitchen table. The camera slowly descends beneath the wooden floorboards, revealing the Dreyfus family holding their breath in hiding right under the two men's feet.",
      why: "Once the audience knows where the fugitives are, the polite conversation turns into an agony of suspense. Hitchcock's bomb-under-the-table principle appears almost literally.",
    },
  ],
  history:
    "The reveal has no inventor; it was born the moment the camera could move. In the silent era directors already used pull-backs to reveal the scale of a setting, but it was only when the dolly and crane became standard Hollywood equipment in the 1930s that the reveal was staged as a showpiece. The crane shot at the Atlanta rail yard in Gone with the Wind (1939) showed that a single movement could tell the story of an entire war.\n\n[[alfred-hitchcock|Alfred Hitchcock]] was the one who systematized the reveal as a tool of suspense. He used the crane shot in Notorious (1946) to give the audience information the villain did not yet have, in keeping with his theory that suspense arises when the audience knows more than the characters. Film noir and horror exploited reveals through light and shadow, as in Harry Lime's appearance in the British film The Third Man (1949).\n\nThe [[new-hollywood]] generation, especially [[steven-spielberg|Spielberg]], made the reveal part of the grammar of the blockbuster: the camera often shows a character's astonished face first, then pans or rises to reveal what they are looking at. Today drones have made outdoor reveals easy and ubiquitous, from features to commercials, while directors such as Quentin Tarantino still use the classic reveal to build suspense in the Hitchcock manner.",
  milestones: [
    { year: '1939', text: "Gone with the Wind uses a pulling-back crane shot at the Atlanta rail yard to reveal the scale of the war's devastation." },
    { year: '1946', text: "Notorious: the crane shot from the wide view of the party down to the key in Alicia's hand." },
    { year: '1949', text: 'The Third Man reveals Harry Lime with nothing more than a shaft of light falling on a doorway.' },
    { year: '1968', text: 'The ending of Planet of the Apes becomes one of the most famous reveals in film history.' },
    { year: '2009', text: 'Inglourious Basterds lowers the camera beneath the floor to reveal the people in hiding.' },
    { year: '2010s', text: 'Drones popularize the outdoor reveal: rising over hilltops and treelines to reveal the wide view.' },
  ],
  artistry:
    "The reveal is where cinema exercises its greatest privilege: the power to decide what the audience sees and when. Unlike a novel, which must describe things in sequence, the frame can hide information right in front of the viewer and then unveil it with a single movement. The best reveals do not merely surprise; they change the meaning of what has already happened, forcing the audience to replay the scene in their heads.\n\nThe reveal's limitation is that it depends on a manipulation the audience can sense. When the camera is obviously hiding something, viewers start guessing and waiting, and if what is revealed does not live up to the wait, they feel cheated. The astonished-face-first, object-second reveal has become such a blockbuster formula that it is easy to parody. The reveals that are remembered, like the ending of Planet of the Apes, share one trait: what is revealed is bigger than an image; it is an idea.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 3 },
  moods: ['revelation', 'mystery', 'awe', 'tension'],
  related: [
    { id: 'crane-shot', note: 'Craning up or pulling back is the most common way to reveal scale.' },
    { id: 'pan', note: 'Panning over to reveal a person or object standing beside the character.' },
    { id: 'dolly-out', note: 'Pulling the camera back from a detail to a wide view is the basic form of the pull-back reveal.' },
    { id: 'rack-focus', note: 'A reveal without movement: shifting focus to reveal something on another plane of the space.' },
    { id: 'establishing-shot', note: 'A reveal often serves as a dramatic establishing shot, unveiling the setting bit by bit.' },
    { id: 'drone-shot', note: 'A drone rising past an obstruction is the most common outdoor reveal today.' },
  ],
  references: [
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock distinguishes surprise from suspense, the foundation for using reveals.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Crane shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Crane_shot' },
  ],
} satisfies Technique;
