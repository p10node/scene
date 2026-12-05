import type { Technique } from '../../../types';

export default {
  id: 'medium-shot',
  category: 'shot-size',
  name: 'Medium Shot',
  nameVi: 'Trung cảnh',
  abbr: 'MS',
  aliases: ['Mid shot', 'Waist shot', 'Plan rapproché taille'],
  tagline: 'From the waist up: the distance at which two people stand talking to each other in real life.',
  definition:
    'A medium shot frames a character from around the waist up to the top of the head. The bottom edge sits just above or just below the waistline, avoiding a cut across the elbows or wrists when the arms hang down. The frame holds the face, shoulders, both arms and part of the background. The viewer can read both the facial expression and the hand gestures, two things people always use together in conversation.\n\nIt is tighter than the [[cowboy-shot]], which cuts at mid-thigh and still keeps the stance, and wider than the [[medium-close-up]], which cuts across the chest and leaves the hands out. Because it is close to everyday conversational distance, about 1.5–3 m, the medium shot is the most neutral shot size: it emphasizes nothing, and for that very reason it becomes the baseline against which other sizes create meaning when the film moves away from it.',
  purpose: [
    'Recreate conversational distance: the audience feels they are in the same room as the character, not so far as to be indifferent, not so close as to feel smothered.',
    'Keep both face and hands: gestures, hand props, the way a character folds their arms or pours water all stay in frame.',
    'Serve as a neutral baseline: when most of a scene plays in medium shots, a cut to a close-up immediately carries weight.',
    'Hold two people comfortably: two characters framed at the waist fit one frame, close enough to see the relationship between them.',
  ],
  whenToUse: [
    'Most ordinary dialogue scenes, especially when characters use their hands while they talk.',
    "Scenes of two people sitting or standing side by side, when the relationship between them matters more than each one's individual reaction.",
    'Interviews, documentaries, tutorial videos that need to show hand movements.',
    'The beginning and middle of a scene, saving the close-up for the climax.',
    'Avoid holding it through an entire scene with an emotional turning point: staying in one neutral size flattens the climax.',
  ],
  howTo: [
    "Put the bottom edge of the frame just above or below the waist. If the character's arms hang down, check that the frame doesn't cut right at the wrists or elbows: either include the whole hand or cut mid-forearm.",
    'With a Super 35 sensor: a 35mm lens at about 2.5 m, a 50mm at about 3.5 m. The 50mm renders the face more naturally, the 35mm keeps more of the background.',
    "Place the camera at the character's eye level or slightly lower, between chin and chest, for a level gaze.",
    "Keep the character's eyes around the upper third line of the frame, leaving space in front of the face in the direction they are looking.",
    'T2.8–T4 separates the character from the background while keeping the setting readable. Open up further only when you want to erase the setting entirely.',
    'When shooting both sides of a dialogue scene, keep the same focal length, distance and height for both so the two frames match in the edit.',
    'On a tight budget: a fast 35mm or 50mm lens on a tripod, with a lavalier mic or a boom just above the frame line. The medium shot is the easiest size to record sound for.',
  ],
  pitfalls: [
    'Cutting right at a joint: elbows, wrists or exactly at the waistline make the body look trimmed. Shift the frame up or down a few centimeters.',
    'Too much headroom from placing the eyes in the middle of the frame. Tilt the camera down so the eyes sit on the upper third.',
    'Hands constantly entering and leaving the bottom edge of the frame is distracting. Either loosen the frame to include the full gesture or tighten to a medium close-up.',
    'Shooting the whole film in medium shots because it feels safe. The film will be monotonous like rushed television, with no emphasis.',
  ],
  specs: [
    { label: 'Cut point', value: 'Around the waist, avoiding elbows and wrists' },
    { label: 'Lens', value: '35–50mm (Super 35)' },
    { label: 'Distance', value: '2.5–3.5 m' },
    { label: 'Camera height', value: "Character's eye level to chest level" },
    { label: 'Aperture', value: 'T2.8–T4' },
  ],
  variants: [
    {
      name: 'Medium two-shot',
      text: 'Two characters framed at the waist in one frame. The standard size for scenes of two friends, two lovers, two rivals sharing a table.',
    },
    {
      name: 'Medium single',
      text: "One character alone in the frame, with no sliver of the other person's shoulder. Used in a pair of reverse shots when you want to separate the two people emotionally.",
    },
    {
      name: 'Medium over-the-shoulder',
      text: "A medium shot with the other person's shoulder and the back of their head at the edge of frame, preserving the spatial relationship between the two throughout the conversation.",
    },
  ],
  examples: [
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujirō Ozu',
      craft: 'Cinematography: Yūharu Atsuta',
      scene: 'The elderly Hirayama couple sit on tatami mats talking with their children. The camera is placed very low, each person seen from the waist up, looking almost straight toward the lens.',
      why: 'Ozu shot nearly the whole film on a 50mm lens and kept to a composed, even-tempered shot size. No close-up demands tears, so the sadness reaches the viewer on its own.',
    },
    {
      film: 'The 400 Blows',
      year: 1959,
      director: 'François Truffaut',
      craft: 'Cinematography: Henri Decaë',
      scene: "Antoine sits behind a desk answering a psychologist's questions at the juvenile center. The camera shows only the boy, never the questioner, and his answers are joined by dissolves.",
      why: "The frame holds both his face and his hands fidgeting on the desk. The boy's openness comes through without staging, like a real interview.",
    },
    {
      film: 'Before Sunrise',
      year: 1995,
      director: 'Richard Linklater',
      craft: 'Cinematography: Lee Daniel',
      scene:
        'Jesse and Céline sit side by side at the back of a Vienna streetcar, playing a question game to get to know each other. The whole conversation plays out in a single take lasting several minutes.',
      why: 'The uncut medium two-shot lets the audience watch the two actors genuinely listening to each other. The attraction between them grows in real time.',
    },
    {
      film: 'The Social Network',
      year: 2010,
      director: 'David Fincher',
      craft: 'Cinematography: Jeff Cronenweth',
      scene: 'The opening scene: Mark and Erica sit across from each other in a crowded bar, talking very fast. The film cuts back and forth between two medium over-the-shoulder frames.',
      why: 'The regular, balanced framing brings out the rhythm of the dialogue and how out of sync the two are. When Erica walks out, Mark is left sitting alone in that very same frame.',
    },
    {
      film: 'A Separation',
      year: 2011,
      director: 'Asghar Farhadi',
      craft: 'Cinematography: Mahmoud Kalari',
      scene: 'The opening scene: Simin and Nader sit side by side before a judge, arguing about their divorce. The camera is placed where the judge sits, and the two speak straight toward the lens.',
      why: "The medium two-shot puts the audience in the judge's seat. The film gives neither of them a closer shot than the other, and throughout the film we are never allowed to take sides easily.",
    },
  ],
  history:
    "The medium shot was present in the very first American films. In Edison's Black Maria studio, the Kinetograph filmed performers at much closer range than the Lumière films: Fred Ott's sneeze (1894) and the kiss between May Irwin and John Rice (1896) both framed their subjects from the chest or waist up. But once films began to tell longer stories, theatrical staging with actors seen full-figure took over again throughout the 1900s.\n\nThe camera gradually moved closer from around 1909, and by the mid-1910s, when D.W. Griffith and his colleagues standardized cutting from wide to close within a scene, the medium shot became the bridge between the wide shot and the close-up. Sound films from 1927 consolidated that position: dialogue scenes needed a size close enough to see lips moving and wide enough to hold two actors in one frame. The medium two-shot became the most familiar image of [[classical-hollywood|classical Hollywood]].\n\n[[yasujiro-ozu|Ozu]] built an entire style on this shot size with a low camera and a 50mm lens. From the 1960s, commercial films leaned increasingly toward closer sizes, but the medium shot remains the foundation of most dialogue scenes and the standard size for interviews, television and online video.",
  milestones: [
    { year: '1894', text: "Fred Ott sneezes in front of Edison's Kinetograph, filmed at close range rather than full-figure." },
    { year: '1896', text: "Edison's The Kiss frames its two actors from the chest up, causing controversy for being too close." },
    { year: '1910s', text: 'Analytical editing takes shape: wide shot, medium shot and close-up are joined within a single scene.' },
    { year: '1927', text: 'Sound films arrive, and the medium two-shot becomes the standard size for dialogue scenes.' },
    { year: '1953', text: 'Tokyo Story: Ozu uses low-camera medium shots on a 50mm lens for nearly every conversation.' },
  ],
  artistry:
    'The medium shot rarely gets praise because it rarely draws attention to itself. It is the shot size of moderation, and most of the running time of most films lives here. Its artistic value is therefore structural: it is the level ground from which the other sizes rise. A director who holds back in medium shots for ten minutes will get a close-up many times more powerful when finally cutting in.\n\nSome filmmakers turn that neutrality into a stance. Ozu, Richard Linklater and Asghar Farhadi keep a medium-shot distance as a way of respecting their characters: not prying, not judging, letting the actors and the dialogue do the work. The downside is that, without intent, the medium shot becomes the default setup of rushed productions, where every scene looks the same. The difference between the two lies in whether the director knows what they are holding in reserve.',
  ratings: { difficulty: 1, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['realism', 'objectivity', 'calm', 'intimacy'],
  related: [
    { id: 'cowboy-shot', note: 'One step wider: cuts at mid-thigh, keeping the stance and whatever sits at hip level.' },
    { id: 'medium-close-up', note: 'One step tighter: cuts across the chest, the hands leave the frame and the face becomes the focus.' },
    { id: 'two-shot', note: 'The medium shot is the most common size for a two-shot.' },
    { id: 'over-the-shoulder', note: 'A pair of medium over-the-shoulders is the most familiar way to shoot dialogue.' },
    { id: 'shot-reverse-shot', note: 'The medium shot is the starting size for most two-way dialogue exchanges.' },
    { id: 'eye-level', note: 'The natural companion camera height, creating a level gaze.' },
    { id: 'normal-lens', note: 'A 35–50mm lens gives a perspective close to the human eye at conversational distance.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Film Directing Shot by Shot', author: 'Steven D. Katz', year: 1991, kind: 'book', note: 'How to stage and shoot dialogue scenes size by size.' },
    { title: "The Five C's of Cinematography", author: 'Joseph V. Mascelli', year: 1965, kind: 'book' },
    { title: 'Medium shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Medium_shot' },
  ],
} satisfies Technique;
