import type { Technique } from '../../../types';

export default {
  id: 'sound-bridge',
  category: 'sound',
  name: 'Sound Bridge',
  nameVi: 'Cầu nối âm thanh',
  aliases: ['Sound advance', 'Pre-lap', 'Sound lag', 'Audio bridge', 'Sound match'],
  tagline: 'A train whistle shrieks while the woman’s mouth is still open to scream: sound crosses the cut ahead of the picture, binding two scenes into one.',
  definition:
    'A sound bridge is when the sound of one scene spills across the picture cut into the adjacent scene. It works in two directions: the sound of the next scene begins before the image changes (sound advance, usually marked PRE-LAP in scripts), or the sound of the previous scene carries over onto the image of the new one (sound lag). At the level of individual cuts within a scene, editors call the equivalent technique [[j-cut-l-cut|J-cuts and L-cuts]]; a sound bridge usually refers to the join between two scenes set at different times or places.\n\nA special form is the sound match: a sound at the end of one scene turns into a similar sound at the start of the next, like a scream becoming a train whistle or helicopter blades becoming a ceiling fan. It is the auditory version of the [[match-cut]]. Unlike visual transitions such as the [[dissolve]], a sound bridge keeps the picture cut clean and sharp while sparing the audience the jolt.',
  purpose: [
    'Maintaining flow: sound running across the cut makes two scenes feel like one continuous stream, leaving the audience no gap in which to lose focus.',
    'Pulling the audience forward: hearing the next scene before seeing it creates curiosity and momentum, like a promise about to be kept.',
    'Creating association and contrast: a line begun in one scene is completed in another, or a similar sound appears in two different worlds, generating new meaning.',
    'Compressing time: a sentence carried across years or places makes a leap in time smooth and resonant.',
    'Extending emotional resonance: letting the sound of a heavy scene linger into the next lets the emotion settle instead of being cut off.',
  ],
  whenToUse: [
    'Scene transitions where you want to keep the storytelling brisk and avoid a sense of stopping at the start of each new scene.',
    'Linking two lines of action in [[cross-cutting|cross-cutting]], or linking the present with flashbacks and memories.',
    'Large leaps in time: a line of dialogue or a song stretched across many years.',
    'Opening or closing a major sequence with an emblematic sound.',
    'Do not use it on every transition: when bridges become a habit, the film loses the breaks it needs and the picture cut loses all its force.',
  ],
  howTo: [
    'In the edit, cut picture first with sync sound, then unlink picture and sound at the transitions you plan to bridge.',
    'Sound advance: pull the in point of the next scene’s sound 6–48 frames (about a quarter of a second to 2 seconds) ahead of the picture cut. With pre-lap dialogue, sometimes an entire line is heard over the old image.',
    'Sound lag: extend the previous scene’s sound past the cut, then fade it out over 12–48 frames under the new scene’s sound, or end it cleanly at a natural break.',
    'Sound match: find two sounds with similar pitch, rhythm or timbre (a scream and a train whistle, a fan and a helicopter). Crossfade 2–10 frames at the junction, adjusting EQ and pitch so the two sounds meet.',
    'In the mix, treat the space of the bridge: the next scene’s sound, when it appears over the old image, is often made more distant or given a different reverb, then opens up just as the picture changes.',
    'Check the backgrounds on both sides: the ambience of the outgoing and incoming scenes needs its own crossfade, of a different length from the dialogue, so there are no holes or abruptly cut backgrounds.',
    'Review at real speed on big speakers. A bridge longer than a few seconds easily confuses; if the audience cannot tell whose line they are hearing, shorten it.',
  ],
  pitfalls: [
    'Pre-lap dialogue overlapping dialogue from the old scene makes both lines hard to hear; choose a point with a gap or lower the old scene’s sound.',
    'Bridging every transition: the film loses its breaks and the audience can no longer feel the rhythm of each scene.',
    'A forced sound match: the two sounds are not really alike, so the join sounds like a mistake. Try several options and adjust pitch and EQ before deciding.',
    'Forgetting room tone and ambience: a background that cuts off right at the picture cut exposes the join even though the dialogue carries over.',
  ],
  specs: [
    { label: 'Typical sound offset', value: '6–48 frames (about 0.25–2 seconds at 24 fps)' },
    { label: 'Sound match crossfade', value: '2–10 frames at the junction of the two sounds' },
    { label: 'Script notation', value: 'PRE-LAP for dialogue or sound leading picture' },
    { label: 'Tools', value: 'Unlink picture/sound in an NLE: Avid, Premiere, Resolve' },
  ],
  variants: [
    {
      name: 'Sound advance (pre-lap)',
      text: 'The next scene’s sound comes in before the picture. Creates momentum and curiosity; often uses dialogue, a phone ringing or music from the following scene.',
    },
    {
      name: 'Sound lag',
      text: 'The previous scene’s sound carries over onto the next scene’s picture. Creates resonance, holding the emotion for one more beat, often used with music and narration.',
    },
    {
      name: 'Sound match',
      text: 'Two similar sounds in two scenes joined into one. Showy and memorable, but also prone to becoming a gimmick.',
    },
    {
      name: 'Dialogue across scenes',
      text: 'A line begun in one scene and continued in another, by someone else or by the same person at a different time.',
    },
    {
      name: 'Music bridge',
      text: 'A song or music cue running continuously across several scenes, common in montages and act transitions.',
    },
  ],
  examples: [
    {
      film: 'The 39 Steps',
      year: 1935,
      director: 'Alfred Hitchcock',
      scene:
        'A cleaning woman opens the door, discovers the body in Hannay’s flat and opens her mouth to scream. The cut takes us to a train bursting out of a tunnel, and instead of the scream we hear the shriek of the train whistle.',
      why: 'One of the earliest and most famous sound matches. The whistle is both the scream and the train carrying Hannay on the run, compressing the shock and the escape into a single sound.',
    },
    {
      film: 'Citizen Kane',
      year: 1941,
      director: 'Orson Welles',
      craft: 'Editing: Robert Wise',
      scene:
        'Mr. Thatcher wishes the boy Charles Kane a “Merry Christmas”, and the boy answers curtly. The picture cuts to more than fifteen years later: Thatcher, now old, is dictating a letter to the newly adult Kane, and finishes the phrase: “...and a Happy New Year”.',
      why: 'A single greeting stretched across more than a decade compresses Kane’s entire youth into one cut. Welles brought his radio experience to cinema, where sound has to carry the transition on its own.',
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Sound: Walter Murch',
      scene:
        'The opening: a palm forest bursts into flames amid the sound of helicopters swirling back and forth. The image dissolves to Willard’s face as he lies in a hotel room in Saigon, and the beat of the helicopter blades gradually turns into the ceiling fan above him.',
      why: 'The sound match shows that the war is still spinning in Willard’s head even though he is behind the lines. The bridge does not just change scenes but moves from the outer world into the inner one, setting the hallucinatory tone for the whole film.',
    },
    {
      film: 'The Silence of the Lambs',
      year: 1991,
      director: 'Jonathan Demme',
      craft: 'Editing: Craig McKay',
      scene:
        'An FBI tactical team surrounds a house, and a disguised agent rings the doorbell. The film cuts to Buffalo Bill inside his house hearing the bell and going to answer, but the person standing outside is Clarice Starling, alone.',
      why: 'Cross-cutting with the doorbell as a bridge makes the audience believe the two spaces are one. When the door opens, the deception reverses the situation: the FBI team is at the wrong house, while Clarice faces the killer with no backup.',
    },
    {
      film: 'Atonement',
      year: 2007,
      director: 'Joe Wright',
      craft: 'Music: Dario Marianelli',
      scene: 'The opening: young Briony types the final words of her play. The clatter of the typewriter keys blends into the score like a percussion part, and returns in many later transitions.',
      why: 'A story sound turns into non-diegetic music, linking scenes through the act of writing itself, the core of a story about a girl who uses words to decide other people’s fates. Marianelli’s score won the Oscar for Best Original Score.',
    },
  ],
  history:
    'The sound bridge was born almost at the same time as sound film. Once sound was recorded on a separate track and multiple tracks were mixed at the re-recording stage in the early 1930s, editors could cut sound at a different point from the picture. Fritz Lang’s M (1931) cross-cuts a meeting of the police with a meeting of the underworld, so that the discussion on one side seems to continue on the other; [[alfred-hitchcock|Hitchcock]]’s The 39 Steps (1935) turns a scream into a train whistle.\n\n[[orson-welles|Orson Welles]], who came from theater and radio, exploited dialogue bridges systematically in Citizen Kane (1941), using sound to leap across years within a single sentence. In the 1960s, European filmmakers such as Alain Resnais let voices and images belong to different moments, blending the present with memory. The [[new-hollywood]] generation, especially [[walter-murch|Walter Murch]] on The Conversation (1974) and Apocalypse Now (1979), elevated the sound bridge into part of an overall sound design; Murch is also often regarded as the first person to receive a sound designer credit, for Apocalypse Now.\n\nNonlinear editing from the 1990s turned separating sound from picture into a simple mouse drag, so the sound bridge became the default in features, television and commercials. Today it is hard to find a feature film in which most transitions do not have a layer of sound carried across.',
  milestones: [
    { year: '1931', text: 'Fritz Lang’s M links meetings of the police and the underworld with discussion carried across the cut.' },
    { year: '1935', text: 'The 39 Steps turns the scream of the woman who finds the body into a train whistle, the classic sound match.' },
    { year: '1941', text: 'Citizen Kane uses a greeting carried across more than a decade to leap through time.' },
    { year: '1979', text: 'Apocalypse Now opens with helicopter blades turning into a ceiling fan; Walter Murch is credited as sound designer.' },
    { year: '1990s', text: 'Nonlinear editing makes J-cuts, L-cuts and sound bridges a default operation in the cutting room.' },
  ],
  artistry:
    'The sound bridge illustrates a principle Walter Murch has discussed many times: picture and sound do not need to travel together, and the very gap between them creates vitality. When the ear leads the eye, the audience is drawn into the next scene by curiosity rather than pushed into it by the cut. The best sound matches, like Hitchcock’s train whistle or Coppola’s ceiling fan, also do something images struggle to do: join two worlds through a physical sensation.\n\nYet in its default form, the sound bridge has become so invisible that it hardly counts as an artistic choice; it is grammar. Constant pre-lap dialogue in television sometimes makes every scene stick to the next with no room to breathe. Sound matches easily become a display of cleverness if the two scenes have no relationship in meaning. Good editors keep dry cuts, with no bridge, for the moments that need a rupture.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['energy', 'revelation', 'nostalgia', 'subjectivity'],
  related: [
    { id: 'j-cut-l-cut', note: 'The same principle at the level of the cut: a J-cut is sound leading, an L-cut is sound lingering; a sound bridge usually refers to scene transitions.' },
    { id: 'match-cut', note: 'The sound match is the auditory version of the match cut, and the two are sometimes used at once.' },
    { id: 'cross-cutting', note: 'Sound bridges make parallel editing lines flow, or deceive the audience as in The Silence of the Lambs.' },
    { id: 'dissolve', note: 'A soft visual transition; a sound bridge achieves a similar effect while keeping the picture cut clean.' },
    { id: 'offscreen-sound', note: 'The next scene’s sound heard over the old image is sound whose source has not yet appeared in the frame.' },
    { id: 'standard-cut', note: 'Sound bridges usually accompany straight cuts, softening the cut without any visual effect.' },
  ],
  references: [
    { title: 'In the Blink of an Eye', author: 'Walter Murch', year: 1995, kind: 'book' },
    {
      title: 'The Conversations: Walter Murch and the Art of Editing Film',
      author: 'Michael Ondaatje',
      year: 2002,
      kind: 'book',
      note: 'Murch discusses the relationship between picture and sound in editing.',
    },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'J cut', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/J_cut', note: 'The form of sound bridge where sound leads picture.' },
  ],
} satisfies Technique;
