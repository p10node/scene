import type { Technique } from '../../../types';

export default {
  id: 'j-cut-l-cut',
  category: 'editing',
  name: 'J-Cut and L-Cut',
  nameVi: 'Cắt lệch tiếng (J-cut, L-cut)',
  aliases: ['Split edit', 'J-cut', 'L-cut', 'Audio lead', 'Audio lag'],
  tagline: "We hear the train whistle before we see the train, or keep hearing the line after the picture has moved to the listener's face.",
  definition:
    "J-cuts and L-cuts are two forms of split edit: the audio cut point and the picture cut point do not coincide. In a J-cut, the sound of the incoming shot begins before its picture appears: we hear a train whistle while the image is still on the previous scene. In an L-cut, the sound of the outgoing shot continues after the picture has changed: character A's voice keeps talking while we look at character B's face. The names come from the shape of the edit on the timeline, where an audio track shifted to the left forms a J and one shifted to the right forms an L.\n\nIn dialogue, this is the default editing approach of professional films, so much so that audiences barely notice it. When the overlap joins two different scenes, the technique coincides with a [[sound-bridge|sound bridge]]. Unlike a [[standard-cut|straight cut]], where picture and sound change at the same moment like a wall, a split edit softens the join because the ear and the eye do not change scenes at the same instant.",
  purpose: [
    'Softening the join: the ear runs ahead of or behind the eye, so the cut is no longer an abrupt change and the scene flows more smoothly.',
    'Leading the audience into a new scene: a J-cut plants the sound of the place we are about to go, making the audience curious and ready for the next image.',
    "Keeping reactions on screen: an L-cut lets you stay on the listener's face while the line continues, and the reaction often tells more than the dialogue.",
    'Mimicking how we actually perceive: in real life we hear a sound and then turn our heads to look, and a J-cut recreates that reflex.',
    'Linking ideas between two scenes: a line, a sound or a piece of music spilling across the join turns two separate scenes into one flow.',
  ],
  whenToUse: [
    'Every dialogue scene, to cut to the listener before the speaker finishes the line, or to hear the answer before seeing the person answering.',
    'Transitions that need to be smooth without resorting to a dissolve: bring in the sound of the next scene 0.5–2 seconds early.',
    'When an off-screen sound is the motivation for the cut: a knock at the door, a phone ringing, someone calling a name.',
    "Interviews and documentaries: let the speaker's voice run over illustrative footage before cutting back to their face.",
    'Avoid it when you need a decisive break, such as a shock or the opening of a new section: then a straight cut of both picture and sound is stronger.',
  ],
  howTo: [
    'On set, record clean dialogue for every angle, including when the camera is on the listener (the other actor still delivers their lines for real), and record 30–60 seconds of room tone for each location as connective material.',
    'In the edit, first assemble with straight cuts, picture and sound cut at the same point, to establish the rhythm of the scene; only then create the split edits.',
    'To make an L-cut: unlink picture and sound, pull the picture cut point of the outgoing shot earlier, while the speaker is still talking, and leave the sound as it is. Use a roll edit on the picture track only.',
    "To make a J-cut: pull the head of the incoming shot's audio earlier so it overlaps the end of the outgoing shot. In dialogue the offset typically ranges from a few frames to about 1–2 seconds; in scene transitions it can be longer.",
    "Choose the picture cut point by reaction: cut to the listener when their face starts to change, not necessarily at the end of the speaker's sentence.",
    'Handle the sound in the overlap: a crossfade of a few frames between the two sources, continuous room tone, and slightly lower background sound from the next scene during the overlap so the audio does not get muddy.',
    'Review the whole scene at real speed, on both headphones and speakers: the rhythm is right when the audience notices no cut points and simply feels the conversation flowing.',
  ],
  pitfalls: [
    "Overlaps that run too long confuse the audience: they hear a voice without knowing who is speaking, or the new scene's sound comes in so early that it spoils the climax of the old one.",
    'Forgetting room tone: the overlap ends up with two different backgrounds or a patch of dead silence, exposing the join even more than a straight cut would.',
    'Mechanically splitting every cut for no reason: the scene loses its rhythm and the cuts turn mushy.',
    'Lip-sync errors: cutting the picture back to the speaker while the sound is offset leaves the lips out of sync with the words. Check sync wherever someone speaks on camera.',
  ],
  specs: [
    { label: 'Offset in dialogue', value: 'A few frames to about 1–2 seconds' },
    { label: 'Offset in transitions', value: 'About 0.5–3 seconds of sound from the next or previous scene' },
    { label: 'Audio crossfade', value: 'A few frames at the audio join' },
    { label: 'Room tone', value: '30–60 seconds per location' },
    { label: 'Tools', value: 'Unlink picture and sound, roll edit on a single track' },
  ],
  variants: [
    {
      name: 'J-cut',
      text: 'The sound of the incoming shot arrives before its picture. Leads the audience into a new space or to a new character, mimicking hearing before looking.',
    },
    {
      name: 'L-cut',
      text: "The sound of the outgoing shot extends over the picture of the next one. Often used to hold a line over the listener's face, or to let the resonance of one scene spill into the next.",
    },
    {
      name: 'Sound bridge between scenes',
      text: 'When the overlap joins two scenes in different times or places, the technique is usually called a sound bridge, like the scream that becomes a train whistle in The 39 Steps.',
    },
    {
      name: 'Split edits in documentary',
      text: "An interviewee's words run over illustrative footage before cutting back to their face, or vice versa, helping the interview and the footage merge into one.",
    },
  ],
  examples: [
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      scene:
        'Frau Beckmann waits for her daughter Elsie to come home from school and calls her name down the stairwell. The cry of “Elsie!” continues over a series of empty shots: the deserted stairwell, the attic with laundry hanging to dry, the empty place at the dinner table, a ball rolling out of the bushes, a balloon caught in the overhead wires.',
      why: "The mother's voice remains while the picture has moved far away, connecting the apartment with the place where Elsie was killed without showing the crime. The audience understands the worst before the mother does.",
    },
    {
      film: 'The 39 Steps',
      year: 1935,
      director: 'Alfred Hitchcock',
      scene:
        "A cleaning woman enters the apartment, discovers the woman's body and opens her mouth to scream. In place of the scream comes the shriek of a train whistle, and the picture cuts to a train bursting out of a tunnel, carrying the fleeing Hannay.",
      why: "The sound of the next scene intrudes on the picture of the previous one, turning the scream into a whistle and linking the discovery of the crime directly to the suspect on the run. A single split edit saves time, delivers a shock and carries Hitchcock's dark humor all at once.",
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Sound design: Walter Murch',
      scene:
        "At the start of the film, a palm jungle erupts in napalm amid the thud of helicopter rotors. Through slow dissolves and long superimpositions, Willard's face in a Saigon hotel room surfaces over the burning jungle and the helicopter blades merge into the ceiling fan above him, while the helicopter sound carries on and attaches itself to the image of the fan as he slowly wakes.",
      why: "Strictly speaking this is not an L-cut on a straight cut but a dissolve with lingering sound, though the principle is the same: the sound of the battlefield stays on once the picture has settled in the room, showing that even lying in a hotel, Willard is still trapped in the war. The way Murch extends and transforms sound across the transition turns an ordinary editing technique into a doorway into the character's mind.",
    },
    {
      film: 'The Social Network',
      year: 2010,
      director: 'David Fincher',
      craft: 'Editing: Kirk Baxter, Angus Wall',
      scene:
        'The film moves back and forth between two deposition rooms and events at Harvard a few years earlier. Many transitions between the two timeframes are joined by dialogue offset from the picture: the sound of the later timeframe comes in early, or a line from the earlier one is still heard after the picture has changed.',
      why: "Aaron Sorkin's dense dialogue flows continuously across the joins, so the audience can follow two timelines without captions. Testimony and memory seem to confront each other right at the cut point.",
    },
  ],
  history:
    'Split edits only became possible once films had synchronized sound in the late 1920s and editors could treat picture and sound as two separate strips. In the very first years of sound, directors such as Fritz Lang and [[alfred-hitchcock|Alfred Hitchcock]] were already exploiting sound that ran ahead of or lingered behind the picture: the cry of “Elsie!” in M (1931), the scream that becomes a train whistle in The 39 Steps (1935). In [[classical-hollywood|classical Hollywood]], dialogue editors routinely laid lines over shots of the listener, though the technique had no specific name yet; the trade called it simply an overlap or a split edit.\n\nOn a film editing bench, making a split edit meant separately cutting and splicing the magnetic sound strip and realigning it to the sync marks, which was laborious. From the 1970s, people such as [[walter-murch|Walter Murch]] regarded sound as the other half of editing, and Apocalypse Now (1979) showed that sound could slide across and transform through the joins.\n\nWhen nonlinear editing became widespread in the 1990s, separating picture and sound became a simple mouse operation, and the names J-cut and L-cut, taken from the shape of the edit on the timeline, came into common use. Today it is what editing students learn right after the straight cut, present in features, documentaries, television and online video alike.',
  milestones: [
    { year: '1927', text: 'The Jazz Singer opens the era of talking pictures; picture and sound become two materials the editor can offset from each other.' },
    { year: '1931', text: "Fritz Lang's M lets the mother's cry echo over empty spaces, a classic L-cut." },
    { year: '1935', text: "The 39 Steps replaces a scream with a train whistle, one of the most famous split edits of Hitchcock's British period." },
    { year: '1979', text: 'Apocalypse Now, with Walter Murch in charge of sound, shows that sound can slide and transform across a join.' },
    { year: '1990s', text: 'Nonlinear editing makes the split edit a simple operation; the names J-cut and L-cut become widespread.' },
  ],
  artistry:
    "J-cuts and L-cuts are textbook examples of invisible art: done right, nobody notices them, but without them a dialogue scene instantly looks amateurish, each line chopped off neatly at both ends like bricks stacked side by side. Their value lies in separating the audience's ear from their eye, so that each sense guides the other. Sound is usually perceived at a less conscious level than images, and the split edit is a way of working precisely at that level.\n\nAt its best, the split edit does not just soften a join but creates meaning: the mother's cry in M turns empty spaces into a death notice, the helicopter sound in Apocalypse Now turns a hotel room into a battlefield. The technique's limit lies in its very ubiquity: used reflexively at every cut point, it makes a scene go slack and erases the decisive breaks that a scene sometimes badly needs.",
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['realism', 'intimacy', 'calm', 'subjectivity'],
  related: [
    { id: 'sound-bridge', note: "Nearly identical when the overlap joins two different scenes; J-cut and L-cut are the editor's terms, sound bridge is the term from the sound side." },
    { id: 'standard-cut', note: 'The starting point: cut picture and sound at the same place, then offset the sound to soften it.' },
    { id: 'reaction-shot', note: 'The L-cut is the most natural way to bring a reaction shot into the middle of a line of dialogue.' },
    { id: 'shot-reverse-shot', note: 'Dialogue exchanges almost always use split edits to avoid a ping-pong rhythm.' },
    { id: 'offscreen-sound', note: 'A J-cut often begins with an off-screen sound, and then the picture catches up.' },
    { id: 'dissolve', note: 'Both soften transitions, but the split edit does it through the ear while the picture still cuts straight.' },
  ],
  references: [
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book' },
    { title: 'Audio-Vision', author: 'Michel Chion', kind: 'book', note: 'A theory of the relationship between sound and image on screen.' },
    { title: 'J cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/J_cut' },
    { title: 'L cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/L_cut' },
  ],
} satisfies Technique;
