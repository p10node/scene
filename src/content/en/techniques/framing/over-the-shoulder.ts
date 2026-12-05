import type { Technique } from '../../../types';

export default {
  id: 'over-the-shoulder',
  category: 'framing',
  name: 'Over-the-Shoulder Shot',
  nameVi: 'Cảnh qua vai',
  abbr: 'OTS',
  aliases: ['OTS', 'Over shoulder', 'Dirty shot', 'Third-person shot'],
  tagline: 'The camera stands behind one person, using their shoulder and the back of their head as foreground to look straight at the person opposite.',
  definition:
    "An over-the-shoulder shot (OTS) frames one character past the shoulder of another. The person nearer the camera has their back turned, revealing only part of a shoulder, the back of the head, sometimes one cheek, usually softer and darker, filling about a quarter to a third of the frame on one side. The person opposite faces the camera, in sharp focus, and is the real subject of the frame.\n\nThe OTS sits between the [[two-shot]] and the [[single-shot|single]]: it keeps both people present along with the real distance between them, while still concentrating attention on one face. It also differs from the [[point-of-view]] shot: the audience does not see through the character's eyes but stands right behind them, like a third party eavesdropping on the conversation. Two opposing OTS frames, cut back and forth, are the most common way of shooting dialogue in the history of narrative film.",
  purpose: [
    "Linking two people: one person's shoulder always sits in the other's frame, so even when cutting back and forth, the audience sees them sharing a space and talking to each other.",
    'Spatial orientation: the patch of shoulder at the edge of the frame is a reference point showing who sits on which side and how far apart, keeping the cut from disorienting the audience.',
    'Creating depth: a soft foreground, a sharp midground and a receding background give the frame three layers that a clean single lacks.',
    "Placing the audience on one person's side: we lean toward whoever we stand behind, while scrutinizing the person opposite.",
    'Applying pressure: the more the foreground shoulder and head intrude, the more the person opposite is pushed into a corner of the frame, suited to interrogation, threats and intimidation.',
  ],
  whenToUse: [
    'Two-person dialogue scenes where the interaction matters as much as each face: negotiation, flirtation, interrogation.',
    'The early part of a scene, while two characters are still connected; later, switch to clean singles to mark the moment they drift apart.',
    "When something needs hiding: concealing a character's face, hiding the mouth so dialogue can be replaced in post, or using a stand-in with their back to camera.",
    "A person facing an object or event: over the character's shoulder toward a screen, a letter, a fire in the distance.",
    'Avoid it when you want a character to look isolated; the foreground shoulder is a constant reminder that someone else is there.',
  ],
  howTo: [
    "Set up the dialogue axis according to the [[180-degree-rule]]: draw a line between the two actors and place both camera positions on the same side of that line, each behind one person's shoulder.",
    'Choose a 50–85mm lens (Super 35), with the camera about 0.6–1 m from the foreground person. A longer lens (100–135mm) from farther back compresses the two people together and renders the foreground shoulder smoothly soft; a 35mm lens widens the distance between them.',
    "Place the camera at the subject's eye level, 15–30 degrees off the dialogue axis. A small offset brings the gaze close to the lens, intimate; a large one turns it toward profile, distant.",
    'Let the shoulder and part of the foreground head fill about 1/4 to 1/3 of the frame width. The foreground actor sometimes has to sit off-center, lean, be raised or lowered (a cheat) to make the composition work.',
    'Open up to T2–T2.8 if you want the foreground fully soft; stop down to T4–T5.6 if you want the shoulder to keep its shape. Focus on the eyes of the person opposite.',
    'Match the pair: the reverse OTS uses the same focal length, the same distance, the same height and a symmetrical offset, so the two frames cut together evenly.',
    'With two cameras, cross-shoot both sides simultaneously to preserve a single performance, accepting compromised lighting. With one camera, shoot all of one side before turning the lights around.',
  ],
  pitfalls: [
    "The foreground blocks the subject: the shoulder is too big or the head covers the other person's mouth. Slide the camera a few centimeters sideways or cheat the foreground actor.",
    'Mismatched sides: 50mm on one side and 85mm on the other, one high and one low, so the cuts jump. Measure and log the settings before moving the camera.',
    'Continuity errors on the foreground person: the hand holding a glass, head position or hair changes between the OTS and the reverse. The person with their back to camera still has to repeat every action exactly.',
    'Crossing the line when moving the camera makes both characters look in the same screen direction.',
    "Using OTS for every dialogue scene out of habit turns the framing into a TV formula. Use it only when the other person's presence means something.",
  ],
  specs: [
    { label: 'Lens', value: '50–85mm is common; 100–135mm for telephoto compression' },
    { label: 'Foreground share', value: 'Shoulder and head fill about 1/4–1/3 of the frame width' },
    { label: 'Offset from dialogue axis', value: '15–30 degrees' },
    { label: 'Aperture', value: 'T2–T2.8 for a soft foreground; T4–T5.6 to keep its shape' },
    { label: 'Camera height', value: "The subject's eye level" },
  ],
  variants: [
    {
      name: 'Tight OTS',
      text: 'A close-up of the subject with a very soft sliver of shoulder or hair at the edge of the frame, shot on a long lens. Close to a dirty single, usually reserved for the climax of a dialogue scene.',
    },
    {
      name: 'Wide OTS',
      text: "Takes in most of the foreground person's back and the full or half figure of the person opposite, along with the setting. Often used to open a scene or for confrontations at a distance.",
    },
    {
      name: 'Cross-shot OTS',
      text: 'Two cameras placed opposite each other, shooting both sides in a single take. It preserves chemistry and natural interruptions, at the cost of lighting that is hard to optimize for both faces.',
    },
    {
      name: 'OTS on an object',
      text: "Over the character's shoulder toward what they are looking at: a screen, a page, a distant sight. A hybrid of the over-the-shoulder and point-of-view shots, familiar from third-person video games.",
    },
    {
      name: 'Face-hiding OTS',
      text: "Shows only a character's back and shoulder for an entire scene or film, never shooting the reverse, so that the person becomes a deliberate absence.",
    },
  ],
  examples: [
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Cinematography: Arthur Edeson',
      scene:
        "Ilsa returns to Rick's café after closing time to explain what happened in Paris. The conversation is broken into symmetrical over-the-shoulder frames, intercut with close-ups of each of them.",
      why: 'This is the model of studio-era dialogue coverage: the audience always knows where the two are sitting, and each time the film drops the foreground shoulder for a clean close-up, the emotion rises.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Gordon Willis',
      scene:
        "The opening scene: Bonasera's face, pleading for justice, fills the frame. The lens zooms out very slowly for nearly three minutes until Vito Corleone's shoulder and hand appear as a dark silhouette in the foreground.",
      why: 'A single close-up gradually turns into an over-the-shoulder frame, and power reveals itself as a silhouetted back. The audience meets Don Vito for the first time from exactly the position of the man sitting behind the desk.',
    },
    {
      film: 'Heat',
      year: 1995,
      director: 'Michael Mann',
      craft: 'Cinematography: Dante Spinotti',
      scene:
        'Hanna and McCauley sit across from each other drinking coffee in a diner. The dialogue is cut almost entirely from two tight over-the-shoulder frames, shot simultaneously with two cameras.',
      why: "The two men are on opposite sides of the law, yet each one's shoulder is always in the other's frame, exactly the point of the scene: they understand each other better than anyone else does. Shooting with two cameras preserved every genuine reaction between Pacino and De Niro.",
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle, Mark Lee Ping-bing',
      scene: "Mr. Chow's wife and Mrs. Chan's husband appear only from behind: a shoulder, a head of hair, a voice off screen, while the camera looks past them at the betrayed spouse.",
      why: 'The two adulterers never get faces, so the film belongs entirely to the two left behind. Here the over-the-shoulder frame is no longer coverage but a way of refusing to show.',
    },
    {
      film: 'The Dark Knight',
      year: 2008,
      director: 'Christopher Nolan',
      craft: 'Cinematography: Wally Pfister',
      scene: 'Batman interrogates the Joker in the interrogation room. The scene begins with over-the-shoulder frames across the table, then grows tighter and shakier as Batman loses his composure.',
      why: "The black mass of shoulder and cowl in the foreground bears down on the Joker's frame like a threat, yet his face stays calm. The composition announces what the scene will prove: physical strength is useless here.",
    },
  ],
  history:
    "The over-the-shoulder shot was born together with reverse-angle cutting in dialogue scenes. According to Barry Salt's research, American films began using reverse-angle cutting increasingly from the mid-1910s, and letting the listener's shoulder slip into the foreground gradually became a habit during the 1920s. When sound forced dialogue scenes to grow longer, [[classical-hollywood|classical Hollywood]] made the OTS pair the standard: open the scene on a wide frame, move into a two-shot, then over-the-shoulders and close-ups.\n\nThe OTS has endured because it neatly solves several problems at once. It keeps the audience oriented, gives the star a flattering close-up, and allows for concealment: the person with their back to camera can be a stand-in, and lines can be rewritten and dubbed later because no one sees the mouth. When widescreen arrived in 1953, the foreground shoulder also helped fill the empty part of the frame beside a face.\n\nFrom the 1970s, telephoto and zoom lenses allowed the camera to sit farther back, blurring the foreground into a smear of color. Directors such as Michael Mann, Ridley Scott and Tony Scott cross-shot with multiple cameras on long lenses, and the tight OTS with a soft background became the familiar look of today's features and television dramas alike.",
  milestones: [
    { year: 'mid-1910s', text: 'Reverse-angle cutting in dialogue scenes spreads through American film, laying the groundwork for the paired over-the-shoulder frame.' },
    { year: '1930s', text: "Sound lengthens dialogue scenes; the OTS pair becomes the studios' coverage formula." },
    { year: '1953', text: 'Widescreen arrives, and the foreground shoulder becomes a way to fill the frame around a face.' },
    { year: '1972', text: 'The Godfather opens with a slow zoom-out that ends on an over-the-shoulder frame of Don Vito.' },
    { year: '1995', text: 'The diner scene in Heat is shot with two simultaneous over-the-shoulder cameras, becoming a classic example of cross-shooting.' },
    { year: '2000', text: "In the Mood for Love uses over-the-shoulder frames to hide two characters' faces for the entire film." },
  ],
  artistry:
    'The OTS is the most invisible technique in cinema: audiences have watched tens of thousands of over-the-shoulder frames and rarely noticed one. That invisibility is precisely its value within the continuity system, where the goal is for viewers to forget the camera and follow the people. In the hands of someone with intent, the ratio between foreground mass and face becomes an expressive variable: Gordon Willis turned it into an image of power, [[wong-kar-wai|Wong Kar-wai]] turned it into absence.\n\nBut the OTS is also the emblem of formulaic filmmaking. Many critics and directors see the chain of over-the-shoulder, reverse, over-the-shoulder as a sign of unimaginative staging, a safe solution for getting a cuttable dialogue scene without having to think. Filmmakers such as [[yasujiro-ozu|Ozu]] and [[wes-anderson|Wes Anderson]] almost refuse it, choosing clean frontal frames instead. The question worth asking before every over-the-shoulder frame is: is that shoulder saying anything?',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['intimacy', 'tension', 'realism', 'objectivity'],
  related: [
    { id: 'shot-reverse-shot', note: 'The editing structure the OTS serves: two opposing over-the-shoulder frames cut back and forth with the dialogue.' },
    { id: 'single-shot', note: 'Drop the foreground shoulder and it becomes a clean single; keep a small sliver and it is a dirty single.' },
    { id: 'two-shot', note: 'A two-shot treats both people as subjects; the OTS takes only one, using the other as a frame.' },
    { id: 'over-the-hip', note: 'The same principle but with the camera lowered to hip level, the foreground a hip or hand instead of a shoulder.' },
    { id: 'point-of-view', note: "Easily confused: the OTS stands behind the character like a third party, POV sees through the character's own eyes." },
    { id: '180-degree-rule', note: 'The axis rule determines where the two over-the-shoulder camera positions go so that eyelines match.' },
    { id: 'eyeline-match', note: "The subject's gaze in an OTS must point exactly at the position of the foreground person's head." },
  ],
  references: [
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Data on the spread of reverse-angle cutting in the 1910s and 1920s.' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Over-the-shoulder shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Over-the-shoulder_shot' },
  ],
} satisfies Technique;
