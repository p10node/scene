import type { Technique } from '../../../types';

export default {
  id: 'dolly-out',
  category: 'movement',
  name: 'Dolly Out',
  nameVi: 'Kéo máy ra',
  aliases: ['Pull back', 'Pull out', 'Track out', 'Dolly back', 'Travelling arrière'],
  tagline: 'The camera retreats from a character, the frame widening until the world around them is revealed and they are just a small dot.',
  definition:
    'A dolly out moves the entire camera away from the subject, usually on a dolly running on track or on a crane. In the frame, the subject shrinks, the setting opens out on all four sides, and because the camera really changes position, foreground layers appear one after another from the frame edges. The move usually ends on a wide shot, where the character is placed in relation to the space, a crowd or nature.\n\nA dolly out differs from a [[zoom]] out in that a zoom only shrinks the image without adding foreground, and the perspective stays the same; a dolly out gives a real sense of moving away. A pull back that exposes unexpected information is a form of [[reveal-shot]]. It is the reverse of the [[dolly-in]], and when it rises on a crane, the boundary with the [[crane-shot]] blurs.',
  purpose: [
    'Reveal scale: start on one person and end on hundreds of people or an entire city, so the audience understands that an individual fate sits inside a larger tragedy.',
    'Separate the character from the world: the camera leaves while they stay where they are, suggesting loneliness, abandonment, or that they have reached the end.',
    'Change the meaning of the opening frame: what seemed to be the whole story turns out to be only one corner of a bigger picture.',
    "Close a scene or a film: pulling back is cinema's way of saying goodbye, returning the characters to their world.",
  ],
  whenToUse: [
    'The ending of a film or a chapter, when a personal story needs to be placed in a larger context.',
    'A character realizes they are alone, left behind, or have just lost everything.',
    'Revealing the aftermath of war, disaster or crime that a close-up cannot contain.',
    'Opening a scene on a detail and then pulling back to show where that detail is.',
    'Do not pull back when the audience needs to stay close to the character to read their emotions; an early pull back severs empathy.',
  ],
  howTo: [
    'Lock the final frame first: it is the picture the shot is heading toward. Everything in the final frame, including crowds and distant scenery, must be staged and lit in advance.',
    'Choose equipment by range: dolly and 3–10 m of track for a pull back inside a room; a crane or Technocrane for a pull back combined with a rise; a drone for a pull back of hundreds of meters outdoors.',
    'A 24–35mm lens helps the setting open up quickly; longer lenses make the pull back slower and more discreet.',
    'Plan the path back: the camera travels backward, so the dolly grip cannot see where they are going; clear the track, have a spotter guide them and mark the stop.',
    'The focus puller follows the increasing distance; on the final wide frame you can stop down for greater depth of field.',
    'Set the pace: a slow pull back of 10–30 seconds for an ending, faster when you want a sudden reveal. Hold the final frame for a few seconds before cutting or fading.',
    'On a budget: a gimbal with the operator walking backward guided by a spotter, or a drone for an outdoor pull back; in a small room, a 1 m slider is enough for a pull back from a face.',
  ],
  pitfalls: [
    'Crew, lights or track coming into view as the frame widens: check the final frame thoroughly before setting up the gear.',
    'Using a zoom out instead of a dolly out: no foreground emerges, the image is flat and the sense of moving away is weaker.',
    'A final frame with nothing worth seeing: the pull back only has value if the final wide frame brings new information or emotion.',
    'Dragging it out: the audience gets the point in a few seconds; a pull back that goes on and on drains the power of the ending.',
  ],
  specs: [
    { label: 'Equipment', value: 'Dolly + track, crane, Technocrane or drone' },
    { label: 'Distance', value: '3–10 m indoors; tens to hundreds of meters outdoors' },
    { label: 'Lens', value: '24–35mm for a setting that opens up quickly' },
    { label: 'Duration', value: '10–30 seconds for an ending' },
    { label: 'Camera crew', value: 'Operator, dolly or crane grip, focus puller, spotter' },
  ],
  variants: [
    {
      name: 'Pull back reveal',
      text: 'Pulling back to expose unexpected information outside the opening frame: a crowd, a corpse, someone watching. The information changes the meaning of the whole scene.',
    },
    {
      name: 'Closing pull back',
      text: 'A slow pull back, often combined with a rise, that returns the character to the world and lets the audience leave the film gradually.',
    },
    {
      name: 'Leading pull back',
      text: 'The camera retreats in front of a character walking forward, keeping the shot size constant. The audience sees their face and where they have been, but not where they are going.',
    },
  ],
  examples: [
    {
      film: 'Gone with the Wind',
      year: 1939,
      director: 'Victor Fleming',
      craft: 'Cinematography: Ernest Haller',
      scene:
        'Scarlett searches for the doctor in the Atlanta rail yard. The camera pulls back and gradually rises, revealing hundreds of wounded soldiers lying everywhere, and finally comes to rest on a tattered Confederate flag.',
      why: "The pull back changes the scale of the story: one young woman's worry becomes a tiny point amid the catastrophe of war. The flag in the final frame turns the image into an epitaph for a collapsing order.",
    },
    {
      film: 'Paths of Glory',
      year: 1957,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Georg Krause',
      scene:
        'Before the attack on the Anthill, Colonel Dax walks along the trench between two rows of soldiers pressed against the earthen walls as shells explode. The camera retreats on a dolly right in front of him, holding Kirk Douglas at an almost constant shot size, intercut with forward-moving shots from his point of view.',
      why: "This is the leading pull back: the audience sees Dax's face and the soldiers he is about to send into battle, but not what waits at the end of the trench. The camera's steady, unbroken movement turns the narrow passage into a corridor leading to death.",
    },
    {
      film: 'Contact',
      year: 1997,
      director: 'Robert Zemeckis',
      craft: 'Cinematography: Don Burgess',
      scene:
        'The film opens with a continuous pull back from Earth out through the solar system, the Milky Way and the universe as the sound of radio broadcasts fades away, ending when the frame becomes the eye of young Ellie.',
      why: "The digitally composited pull back measures the size of the universe in silence, then returns it to a human eye looking up. The film's central question is posed before the first line of dialogue.",
    },
    {
      film: 'The Pianist',
      year: 2002,
      director: 'Roman Polanski',
      craft: 'Cinematography: Paweł Edelman',
      scene:
        'Szpilman leaves his hiding place and steps out into the street. The camera pulls back and rises, revealing an entire district of Warsaw reduced to rubble, with him the only moving thing in the frame.',
      why: 'Alone in a dead city, the character shrinks until he almost disappears. The pull back says what he cannot yet say: he has survived, but his world is gone.',
    },
  ],
  history:
    'The pull back appeared as soon as dollies and camera cars became common in the 1910s and 1920s, but it truly became a storytelling tool when studios acquired large cranes in the 1930s. The pull back in the Atlanta rail yard in Gone with the Wind (1939) is one of the most frequently cited examples of the [[classical-hollywood|classical Hollywood]] era, combining a dolly back and a crane up to turn a personal scene into a historical panorama.\n\nFrom the 1960s, zoom lenses became widespread and many directors replaced the pull back with a zoom out because it was cheap and quick. [[stanley-kubrick|Stanley Kubrick]] exploited exactly that difference in Barry Lyndon (1975), using slow zoom outs to open from a detail onto a composition like an oil painting, flatter and stiller than a dolly move.\n\nMany directors use a slow pull back as an ending, so the audience leaves the film at the same moment as the camera. Digital effects and drones from the late 1990s on expanded the range infinitely: the camera can pull back from an eye to the edge of the universe, or leave a character for a view of an entire city in one continuous move.',
  milestones: [
    { year: '1939', text: 'Gone with the Wind pulls back and cranes up in the Atlanta rail yard, revealing hundreds of wounded soldiers.' },
    { year: '1957', text: 'Paths of Glory retreats on a dolly in front of Colonel Dax along the trench, a model of the leading pull back.' },
    { year: '1975', text: 'Barry Lyndon uses slow zoom outs instead of a dolly, showing that the two moves create two different feelings.' },
    { year: '1997', text: 'Contact opens with a digital pull back from Earth out to the entire universe.' },
    { year: '2002', text: 'The Pianist pulls back to reveal a ruined Warsaw around the survivor.' },
  ],
  artistry:
    "The dolly out is the movement of understanding and farewell. If the dolly in takes the audience inside a character's head, the dolly out takes them outside, placing the character within history, nature or the crowd. The pull backs that stay in memory usually end on a frame carrying information the opening frame could not hold: wounded soldiers, a ruined city, a silent universe.\n\nIts limit lies in the very act of leaving. Pulling back too early makes the audience lose its connection to the character, and the closing pull back with swelling music has become a familiar formula of commercial cinema. Those who use it best save the pull back for the moment when distance itself is the meaning, when what the audience needs to see is not the character's face but what the world has done to them.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 3 },
  moods: ['isolation', 'melancholy', 'revelation', 'awe', 'objectivity'],
  related: [
    { id: 'dolly-in', note: 'The opposite move: pushing the camera in to increase intimacy and tension.' },
    { id: 'zoom', note: 'A zoom out shrinks the image without adding foreground, flatter and stiller than a dolly out.' },
    { id: 'crane-shot', note: 'Big pull backs often combine with a crane rise, and then the dolly out and the crane merge into one.' },
    { id: 'reveal-shot', note: 'The pull back reveal is one of the most common ways to reveal.' },
    { id: 'extreme-wide-shot', note: 'A familiar destination for a pull back: the character is reduced to a small dot.' },
    { id: 'drone-shot', note: 'Drones allow pull backs of hundreds of meters outdoors at low cost.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book' },
    { title: 'Camera dolly', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_dolly' },
  ],
} satisfies Technique;
