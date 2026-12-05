import type { Technique } from '../../../types';

export default {
  id: 'contrapuntal-sound',
  category: 'sound',
  name: 'Contrapuntal Sound',
  nameVi: 'Âm thanh đối vị',
  aliases: ['Audiovisual counterpoint', 'Sound counterpoint', 'Anempathetic sound', 'Ironic music'],
  tagline: 'A cheerful tune plays while violence unfolds: sound runs against the image so the audience shudders at the mismatch.',
  definition:
    'Contrapuntal sound is sound, usually music, whose emotion or meaning runs counter to the image it accompanies: a sweet song over a torture scene, a nostalgic ballad over the apocalypse, a hymn over an assassination. Instead of doubling the emotion of the scene as a conventional score does, sound and image pull in two directions, and the meaning of the scene lies in the gap between them.\n\nThe term is borrowed from counterpoint in music, where two independent melodies run in parallel. Michel Chion calls a closely related form “anempathetic” sound: music or noise that keeps flowing with indifference, as if unaware of the tragedy on screen. Contrapuntal sound can be [[diegetic-sound|diegetic]], like a song on the radio in a torture room, or [[non-diegetic-sound|non-diegetic]], like a score the filmmaker chooses as commentary.',
  purpose: [
    'Shocking through mismatch: when the ear hears joy and the eye sees horror, the audience cannot settle emotionally, and violence becomes more disturbing than any horror score could make it.',
    'Irony and commentary: the music becomes the narrator’s critique, exposing the hypocrisy, cruelty or absurdity of the action on screen.',
    'Conveying the indifference of the world: a song on the radio stays cheerful while a character suffers, showing that life does not stop for personal tragedy.',
    'Revealing a character’s psychology: a perpetrator singing or dancing to music while committing evil shows his sickness or his pleasure.',
    'Imprinting memory: the unexpected pairing of music and image is so memorable that the song takes on a new meaning for the audience forever.',
  ],
  whenToUse: [
    'Violent scenes where you want the audience to feel revulsion rather than excitement.',
    'Political or war satire, where upbeat music exposes the absurdity of power.',
    'Moments of loss amid a festival or party atmosphere, when life carries on around the character.',
    'Building a villain who takes pleasure in crime through his favorite song.',
    'Do not use it just to look cool: if the mismatch carries no meaning, it becomes a stock trick of post-Tarantino crime films.',
  ],
  howTo: [
    'Define the meaning of the mismatch before choosing the music: who is being mocked, what is being exposed, or is it simply the world’s indifference. The meaning decides whether the music should be diegetic or non-diegetic.',
    'If the music is diegetic, establish the source in the script and shot list (radio, record player, band), shoot with playback so actors can react or dance, then cut the music for dialogue to record clean sound.',
    'Clear rights early: an existing song needs both a sync license (for the composition) and a master license (for the recording). Have a fallback if the cost is too high.',
    'In the edit, let the music run continuously at its own pace rather than cutting to the action; the music’s very indifference creates the counterpoint. Avoid landing the beats on the blows, which turns the scene into a performance.',
    'In the mix, keep diegetic music sounding as if it comes from a device (band-limited, placed correctly, with room reverb), and decide whether the sounds of violence bleed through or are drowned out by the music.',
    'Plan the stopping point: cutting the music abruptly, leaving silence or bare effects, is often the final blow of a contrapuntal scene.',
    'On a budget: public domain classical music only requires recording it yourself or licensing a recording; or ask a composer to write a cheerful piece in a period style.',
  ],
  pitfalls: [
    'Meaningless counterpoint: choosing a cheerful song only because it sounds unusual, tied to neither character nor theme, makes the audience feel the filmmaker is showing off.',
    'Cutting picture to the beat like a music video makes violence beautiful and appealing, the opposite of the critical intent.',
    'Choosing a song already tied to a classic scene: the audience thinks of the other film instead of yours.',
    'Overuse: using counterpoint throughout the film drains its weight; once or twice at key moments is far stronger.',
  ],
  specs: [
    { label: 'Music source', value: 'Diegetic (radio, record player) or a curated score' },
    { label: 'Song licensing', value: 'Sync license and master license' },
    { label: 'Editing approach', value: 'Music runs at its own pace, not cut to the action' },
    { label: 'Scene ending', value: 'Often stops the music abruptly, leaving silence' },
  ],
  variants: [
    {
      name: 'Diegetic counterpoint',
      text: 'Music playing within the story, which characters hear and sometimes sing along to. Suggests the world’s indifference or the perpetrator’s pleasure.',
    },
    {
      name: 'Non-diegetic counterpoint',
      text: 'A score chosen by the filmmaker as commentary or irony, such as a nostalgic song playing over the apocalypse.',
    },
    {
      name: 'Anempathetic sound',
      text: 'Music or mechanical noise that keeps going steadily, indifferent to tragedy, like the shower still running after the murder in Psycho, as analyzed by Chion.',
    },
    {
      name: 'Sacred counterpoint',
      text: 'Hymns, church music or religious ritual laid over sinful action, contrasting the sacred with violence.',
    },
  ],
  examples: [
    {
      film: 'Drunken Angel',
      year: 1948,
      director: 'Akira Kurosawa',
      craft: 'Music: Fumio Hayasaka',
      scene:
        'The yakuza Matsunaga, sick with tuberculosis and losing his grip on power, wanders through the black market. From a loudspeaker comes the jaunty “Cuckoo Waltz”, in harsh contrast with his despair.',
      why: 'Kurosawa recounts in his autobiography that the idea came from personal experience: hearing cheerful music in a moment of grief made the grief heavier. The indifferent waltz makes the character’s loneliness crueler than any sad music could.',
    },
    {
      film: 'Dr. Strangelove',
      year: 1964,
      director: 'Stanley Kubrick',
      scene: "At the end of the film, nuclear explosions follow one after another in mushroom clouds, over Vera Lynn crooning “We'll Meet Again”, a World War II song about the promise of reunion.",
      why: 'A sweet promise to meet again laid over humanity’s self-destruction is the film’s ironic peak. The nostalgic song turns the apocalypse into a black joke, true to Kubrick’s satirical tone.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      scene:
        'Michael Corleone stands as godfather at his nephew’s baptism, repeating the renunciation of Satan amid the church organ. The film intercuts it with a series of assassinations of rival family heads ordered by Michael.',
      why: 'The sacred sound of the ritual runs straight through the killings, turning the oath before God into the character’s greatest lie. The counterpoint between Mass and blood marks the moment Michael truly becomes the Godfather.',
    },
    {
      film: 'Reservoir Dogs',
      year: 1992,
      director: 'Quentin Tarantino',
      scene: 'Mr. Blonde turns on the radio, Stealers Wheel’s “Stuck in the Middle with You” comes on, and he bobs along to the music while torturing the policeman tied to a chair.',
      why: 'The diegetic song, chosen by the torturer himself, shows that he relishes the violence. The camera drifts away at the cruelest moment, leaving only the catchy pop song, so the audience imagines what it cannot see and is all the more disturbed.',
    },
    {
      film: 'Parasite',
      year: 2019,
      director: 'Bong Joon-ho',
      craft: 'Music: Jung Jae-il',
      scene:
        'The Ki-taek family stages an elaborate scheme to get the Parks’ housekeeper fired, exploiting her allergy to peach fuzz. The whole smooth sequence is cut to a stately baroque-style piece.',
      why: 'The solemn, classical music dresses a petty scheme in the grandeur of a military campaign. The mismatch is funny and also warns that this escalation will not end well.',
    },
  ],
  history:
    "As soon as sound film arrived, [[soviet-montage|Soviet]] filmmakers worried that synchronized sound would turn cinema into filmed theater. In 1928, [[sergei-eisenstein|Sergei Eisenstein]], Vsevolod Pudovkin and Grigori Alexandrov signed a statement on sound film arguing that sound would only open new artistic possibilities if used asynchronously, as a contrapuntal line against the image. Pudovkin later tested this idea in Deserter (1933).\n\nIn practice, counterpoint became a familiar tool in many national cinemas. [[akira-kurosawa|Kurosawa]] and composer Fumio Hayasaka set cheerful music against a character’s mood in Drunken Angel (1948). [[stanley-kubrick|Stanley Kubrick]] made it a signature with Dr. Strangelove (1964) and A Clockwork Orange (1971), where Alex sings “Singin' in the Rain” while assaulting a family.\n\nFrom the 1970s, existing pop songs became the main source of counterpoint. The [[new-hollywood]] generation laid rock and pop over violent scenes, and Quentin Tarantino’s Reservoir Dogs (1992) turned 1970s pop over a torture scene into a widely imitated motif. Michel Chion systematized these cases under the concept of anempathetic sound, and today counterpoint is a familiar part of the grammar of crime films, war films and satire.",
  milestones: [
    { year: '1928', text: 'Eisenstein, Pudovkin and Alexandrov sign a statement on sound film championing sound used in counterpoint to the image.' },
    { year: '1948', text: 'Kurosawa’s Drunken Angel lays the jaunty Cuckoo Waltz over a character in despair.' },
    { year: '1964', text: "Dr. Strangelove ends with the song We'll Meet Again over a series of nuclear explosions." },
    { year: '1972', text: 'The baptism in The Godfather is intercut with assassinations, sacred ritual in counterpoint to violence.' },
    { year: '1992', text: 'Reservoir Dogs turns catchy pop over a torture scene into a widely imitated motif.' },
  ],
  artistry:
    "Contrapuntal sound is one of the clearest proofs of the montage school’s ambition: meaning lies not in each element but arises from the collision between them. When it works, it creates unforgettable scenes and permanently changes how the audience hears a song: it is very hard to hear “Singin' in the Rain” or “Stuck in the Middle with You” without thinking of Kubrick and Tarantino.\n\nBut after Reservoir Dogs, catchy pop over violence became a cliché for a whole generation of crime films, where the song is there just to look cool. Critics also point to a paradox: counterpoint can make violence appealing and rewatchable, the opposite of the critical intent. The most convincing uses, like the baptism in The Godfather or the waltz in Drunken Angel, tie the mismatch to the character’s inner life and the work’s themes rather than merely to the effect.",
  ratings: { difficulty: 3, impact: 5, ubiquity: 3, cost: 3 },
  moods: ['unease', 'dread', 'comedy', 'tension'],
  related: [
    { id: 'diegetic-sound', note: 'Diegetic counterpoint is often stronger because the song belongs to the story world, sounding as if the world itself is indifferent.' },
    { id: 'non-diegetic-sound', note: 'A score usually doubles the emotion; contrapuntal sound is when the score runs against it.' },
    { id: 'montage', note: 'Sound counterpoint extends Soviet montage theory: meaning arises from the collision between elements.' },
    { id: 'cross-cutting', note: 'Continuous sound running across parallel editing lines, like the baptism in The Godfather, creates sustained counterpoint.' },
    { id: 'silence', note: 'Contrapuntal scenes often end by cutting the music abruptly, leaving silence.' },
    { id: 'leitmotif', note: 'A familiar theme returning in a contrasting situation also creates a contrapuntal effect.' },
  ],
  references: [
    { title: 'Film Form', author: 'Sergei Eisenstein', kind: 'book', note: 'Includes essays on montage and the statement on sound film.' },
    { title: 'Audio-Vision: Sound on Screen', author: 'Michel Chion', kind: 'book', note: 'The concept of anempathetic sound.' },
    { title: 'Something Like an Autobiography', author: 'Akira Kurosawa', year: 1982, kind: 'book' },
    { title: 'Soviet montage theory', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Soviet_montage_theory' },
  ],
} satisfies Technique;
