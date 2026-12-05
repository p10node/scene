import type { Technique } from '../../../types';

export default {
  id: 'non-diegetic-sound',
  category: 'sound',
  name: 'Non-diegetic Sound',
  nameVi: 'Âm thanh ngoài truyện',
  aliases: ['Nondiegetic sound', 'Extra-diegetic sound', 'Commentary sound', 'Score', 'Underscore'],
  tagline: 'Strings swell as two people kiss, yet there is no instrument in that room: sound that only the audience can hear.',
  definition:
    'Non-diegetic sound is sound that has no source in the world of the story and that the characters do not hear. The most common kind is the score, followed by narration from a narrator outside the story, and commentary effects such as a whoosh on a transition or a low rumble signaling danger. Audiences accept a symphony orchestra playing in the middle of a desert without asking where it comes from, because it is a convention that dates back to accompanied silent film.\n\nUnlike [[diegetic-sound|diegetic sound]], non-diegetic sound is the voice of the narrator: it tells the audience what to feel, where to look and what genre the scene belongs to. The boundary between the two levels is not fixed. A song can start on a radio and swell into score, while a character’s [[voice-over|voice-over]] recounting their own story sits in between: the voice belongs to someone in the story, but the narration comes from another moment in time.',
  purpose: [
    'Guiding emotion: the score tells the audience whether a moment is tragic, comic, romantic or threatening, often before the image does.',
    'Creating continuity: a piece of music running across many cuts turns disconnected shots into a unified sequence, especially in a [[montage]].',
    'Driving pace: the tempo and intensity of the music speed up or slow down the perception of time, building to a climax or giving the audience room to breathe.',
    'Establishing genre and era: a symphony orchestra, jazz, synths or folk music instantly place a film within a tradition and an atmosphere.',
    'Saying what characters do not say: music can reveal inner life, foreshadow tragedy or ironize the very action on screen.',
  ],
  whenToUse: [
    'Scenes that need emotion lifted beyond what the performances and images carry on their own: partings, reunions, victories.',
    'Montage sequences, long journeys or heavily cut action that need a through line.',
    'Openings and endings: opening music sets the tone, closing music resolves the emotion and leads the audience out of the film.',
    'When you need to foreshadow a danger the characters do not yet know about, with a [[leitmotif]] or a low drone.',
    'Do not lay music under every scene: wall-to-wall music numbs the audience, and good dialogue scenes are often stronger left bare.',
  ],
  howTo: [
    'Lay a temp track in the edit to test pacing, but label it clearly as temporary. Directors and editors easily get so used to the temp that the original score is forced into a copy.',
    'Hold a spotting session with the director, composer and music editor after picture lock: watch the film, note the timecode in and out points of each cue, the emotional intent and the sync points that must hit picture.',
    'The composer writes to picture with a click track calculated by BPM and frames, using streamers and punches to mark accents. Demos built with sample libraries are approved before the live recording.',
    'Record on a scoring stage or record sections separately. Deliver the music as stems: strings, brass, percussion, synths, choir, so the mix can adjust each part around the dialogue.',
    'The music editor conforms the score to the final cut, handles picture changes made after recording and edits cues when needed.',
    'In the mix, dialogue always comes first: duck the music 3–8 dB under lines or carve EQ out of the music around the 1–4 kHz range where the voice sits. Bring music in under a sound effect or a cut so the audience does not hear it “start”.',
    'On a budget: use library music with clear licensing (a one-time fee) or work with a composer using virtual instruments; still hold a spotting session and ask for stems.',
  ],
  pitfalls: [
    'Music that speaks for the scene: sad music under a scene that is already sad makes the audience feel pushed to cry. Try muting the music; if the scene still stands, the music needs restraint or a different job.',
    'Music burying dialogue: melodic lines in the same frequency range as the voice make dialogue hard to hear. Write sparsely under dialogue and carve EQ in the mix.',
    'Unintended mickey-mousing: music hitting every movement makes a serious scene feel like a cartoon.',
    'Temp track addiction: the original score is forced to copy a famous piece, sometimes to the point of copyright risk.',
    'Obvious music starts and stops, cut off mid-phrase. Place in and out points under a sound effect, a cut or a long enough fade.',
  ],
  specs: [
    { label: 'Music unit', value: 'Cue, numbered by reel: 1M1, 1M2, 2M1…' },
    { label: 'Sync', value: 'Click track by BPM, sync points by timecode and frame' },
    { label: 'Stems delivered to the mix', value: 'Strings, brass, percussion, synths, choir separated' },
    { label: 'Music level under dialogue', value: 'Usually ducked 3–8 dB under lines' },
    { label: 'Spotting session', value: 'Director, composer, music editor, after picture lock' },
  ],
  variants: [
    {
      name: 'Original score',
      text: 'Music composed specifically for the film, written to fit each scene: from Max Steiner’s symphony orchestra to Vangelis’s synths or Jonny Greenwood’s strings.',
    },
    {
      name: 'Compiled score',
      text: 'Existing pieces or songs used as score, like the classical music in 2001: A Space Odyssey or the Simon & Garfunkel songs in The Graduate.',
    },
    {
      name: 'Non-diegetic effects',
      text: 'Transition whooshes, drones, stingers for jump scares. They have no source in the story and serve only pace and emotion.',
    },
    {
      name: 'Non-diegetic narrator',
      text: 'The voice of an omniscient narrator who does not belong to the film world, like the narrators of Barry Lyndon or Amélie, standing above the story and commenting on it.',
    },
  ],
  examples: [
    {
      film: 'King Kong',
      year: 1933,
      director: 'Merian C. Cooper, Ernest B. Schoedsack',
      craft: 'Music: Max Steiner',
      scene:
        'After the opening music, almost the entire New York section plays without music. Steiner’s orchestra only truly comes in as the ship sails into the fog surrounding Skull Island, and from then on it barely stops.',
      why: 'The score marks the passage from the real world into a fantastical one. The film’s success is often seen as the milestone that convinced Hollywood studios of the value of original symphonic scores for sound films.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Music: Bernard Herrmann',
      scene: 'Marion is attacked in the shower. Violins shriek in stabs, high and piercing, matching each blow of the knife.',
      why: 'Herrmann wrote the entire score for strings alone, creating a cold, monochrome tone color like the black-and-white images. The shrieks have no source in the story but work like a second scream. According to many accounts, Hitchcock originally wanted the scene to have no music.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      scene: 'A shuttle slowly approaches and docks with a rotating space station, to Johann Strauss II’s waltz “The Blue Danube”.',
      why: 'There is no sound in space, so non-diegetic music replaces sound entirely. Kubrick discarded the score he had commissioned from Alex North in favor of existing classical music, turning a technical docking maneuver into a dance.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: "Music: Michael Galasso; Yumeji's Theme by Shigeru Umebayashi",
      scene:
        "Su Li-zhen, in a cheongsam, carries a thermos to buy noodles, brushing past Chow Mo-wan in a narrow passage. The image is in slow motion as the string melody of “Yumeji's Theme” plays, a theme repeated many times throughout the film.",
      why: 'The music does not belong to the characters’ world but turns everyday trips for noodles into ritual. Each time the theme returns, the audience feels the longing the two never voice. The piece was originally written for Seijun Suzuki’s film Yumeji (1991).',
    },
    {
      film: 'There Will Be Blood',
      year: 2007,
      director: 'Paul Thomas Anderson',
      craft: 'Music: Jonny Greenwood',
      scene:
        'At the start of the film, Daniel Plainview digs alone in a deep shaft in barren hills, for about fifteen minutes almost without dialogue. Over the images come layered, dissonant, sustained string chords.',
      why: 'Greenwood’s music does not push emotion in the familiar way but sows unease from the start, as if the earth itself were groaning. The audience feels the character’s obsession before understanding who he is.',
    },
  ],
  history:
    'Silent film was never silent: from the very first screenings, films were accompanied by piano, organ or an orchestra in the theater. Distributors issued cue sheets so accompanists could choose suitable pieces, and major films such as The Birth of a Nation (1915) had scores compiled specifically for orchestra. Non-diegetic music was therefore a convention audiences were used to before sound film arrived.\n\nIn the early years of talkies, direct recording and crude mixing techniques kept scores sparse. From the early 1930s, re-recording made it possible to mix music with dialogue, and King Kong (1933), with its score by Max Steiner, is often considered the milestone for original symphonic film music. In the [[classical-hollywood|Classical Hollywood]] era, Steiner, Erich Wolfgang Korngold, Alfred Newman and Franz Waxman shaped a post-Romantic style that covered films almost from start to finish.\n\nFrom the 1950s, jazz, experimental music and pop songs broadened the palette: A Streetcar Named Desire (1951) used Alex North’s jazz-inflected score, The Graduate (1967) used existing songs. [[jean-luc-godard|Godard]] and many European filmmakers cut music off abruptly to expose the narrator’s presence. John Williams revived the symphony orchestra with Jaws (1975) and Star Wars (1977), while Vangelis’s synths opened up electronic sound for Chariots of Fire (1981) and Blade Runner (1982). The 21st century has seen hybrid scores blending orchestra, electronics and sound design, where the line between music and effects gradually blurs.',
  milestones: [
    { year: '1915', text: 'The Birth of a Nation is screened with a score compiled for orchestra, setting the standard for major silent films.' },
    { year: '1933', text: 'King Kong, with music by Max Steiner, establishes the role of original symphonic scores in sound film.' },
    { year: '1951', text: 'A Streetcar Named Desire is one of the first Hollywood films to use a jazz-inflected score.' },
    { year: '1968', text: '2001: A Space Odyssey replaces its commissioned score with existing classical music, popularizing the compiled score.' },
    { year: '1977', text: 'Star Wars, with music by John Williams, puts the symphony orchestra back at the center of commercial film.' },
    { year: '1982', text: 'Blade Runner, with Vangelis’s synth score, shows that electronic music can carry the atmosphere of an entire film.' },
  ],
  artistry:
    'The score is the most powerful and the most distrusted element of film sound. Claudia Gorbman describes classical film music as “unheard” melodies: audiences are rarely aware of it, and that is precisely why it steers emotion so effectively. Great composers such as Bernard Herrmann, Nino Rota, Ennio Morricone and Toru Takemitsu do not merely decorate but restructure how audiences read the image.\n\nOn the other side, many directors see the score as an imposition. Robert Bresson almost eliminated non-diegetic music late in his career, the Dardenne brothers barely use it, and the [[dogme-95|Dogme 95]] manifesto banned it outright. Cliché sets in when music merely doubles an emotion that is already there, when the strings surge just as the tears fall. Good scores usually do what the images cannot: foreshadow, ironize, or hold on to an emotion the character is suppressing.',
  ratings: { difficulty: 3, impact: 5, ubiquity: 5, cost: 3 },
  moods: ['romance', 'tension', 'awe', 'melancholy', 'energy'],
  related: [
    { id: 'diegetic-sound', note: 'The direct opposite: sound with a source in the story world, which the characters also hear.' },
    { id: 'leitmotif', note: 'The principal compositional technique of the score: tying a theme to a character, place or idea.' },
    { id: 'voice-over', note: 'Narration by a narrator outside the story is non-diegetic sound in the form of speech.' },
    { id: 'contrapuntal-sound', note: 'When the score runs against the emotion of the image instead of doubling it.' },
    { id: 'montage', note: 'Non-diegetic music is often the glue that holds a montage sequence together.' },
    { id: 'silence', note: 'Pulling the score out at the right moment is the strongest way to leave the audience feeling bereft.' },
  ],
  references: [
    { title: 'Unheard Melodies: Narrative Film Music', author: 'Claudia Gorbman', year: 1987, kind: 'book' },
    { title: 'Composing for the Films', author: 'Theodor W. Adorno, Hanns Eisler', year: 1947, kind: 'book', note: 'Criticizes the habits of Hollywood film music.' },
    { title: 'Audio-Vision: Sound on Screen', author: 'Michel Chion', kind: 'book' },
    { title: 'Film score', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Film_score' },
  ],
} satisfies Technique;
