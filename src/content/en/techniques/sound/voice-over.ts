import type { Technique } from '../../../types';

export default {
  id: 'voice-over',
  category: 'sound',
  name: 'Voice-over',
  nameVi: 'Lời dẫn',
  abbr: 'V.O.',
  aliases: ['Narration', 'Voiceover', 'Off-screen narration'],
  tagline: 'A voice heard over the images that comes from no one’s mouth in the scene: a narrator, a memory or a private thought.',
  definition:
    'Voice-over (marked V.O. in scripts) is a voice heard over the image that does not come from someone speaking within the space of the scene. It can be a character recounting their own story from a later point in time, private thoughts the character does not say aloud, or a narrator standing entirely outside the story. The voice is usually recorded close, dry and placed dead center, as if speaking directly into the audience’s ear.\n\nVoice-over differs from [[offscreen-sound|offscreen dialogue]] (O.S.): O.S. dialogue is heard within the scene, from someone present whom the camera does not show, whereas V.O. does not belong to the moment unfolding. Unlike [[direct-address]], the character does not look into the lens; voice and image are separate, and the gap between what is told and what is seen is exactly where voice-over creates meaning.',
  purpose: [
    'Taking the audience inside a character’s head: first-person narration lets us hear thoughts, judgments and feelings that performance and image cannot fully express.',
    'Compressing time and information: a few lines can sum up years, introduce a string of characters or settings without staging them.',
    'Setting the tone: a cold, sardonic, nostalgic or naive narrating voice determines through whose eyes the audience views the story.',
    'Creating distance or irony: when what is told does not match what is seen, the audience realizes the narrator is deceiving himself or lying.',
    'Framing the story: narration from the future turns every event into a flashback, often planting a sense of fate from the very start.',
  ],
  whenToUse: [
    'Literary adaptations where the narrator’s voice is the soul of the work.',
    'Noir, crime and autobiographical films told from the perspective of someone who has lived through it all.',
    'When you need an unreliable narrator: the images quietly contradict the words.',
    'Documentaries and essay films, where the filmmaker’s voice guides the reflection.',
    'Do not use it to rescue a confused cut or to explain what the images already show; narration added at the last minute to save a film usually shows.',
  ],
  howTo: [
    'Write the voice-over as a separate textual layer that does not repeat what the image says. Read it aloud against the cut to check the rhythm: each line needs space for the images to breathe.',
    'Record scratch narration with the voice of the director, editor or actor from the rough cut onward, to estimate timing and refine the wording before the main session.',
    'Record the final narration in a dry room (a booth or ADR stage) with a large-diaphragm condenser such as a Neumann U 87, or with the same type of shotgun used on set if you want the voice to match the dialogue. Work at 15–30 cm with a pop filter, recording at 24-bit/48 kHz.',
    'Let the actor watch picture while recording and capture several readings: whispered, storytelling, weary. Narration spoken softly and close to the mic usually feels more intimate than a voice projected for distance.',
    'In the edit, place the narration in the gaps between lines of dialogue and visual accents. A line can lead the image by a beat to guide it, or follow to comment on it.',
    'In the mix, keep the narration in the center channel, dry, without the reverb of the scene’s space so it is separated from the story world; lift the 2–5 kHz range slightly for intelligibility and duck music and backgrounds 3–6 dB under the voice.',
    'On a budget: a closet packed with clothes makes an acceptable makeshift dry booth; angle the mic slightly off the mouth to avoid plosives.',
  ],
  pitfalls: [
    'Narrating what is on screen: the line “I walked into the room” over a shot of the character walking into the room. Voice-over must add something the image does not have.',
    'Narration added later to rescue a confused cut: the audience can sense the patchwork. If you must use it, rewrite it into a consistent voice throughout the film.',
    'A voice recorded with room sound, different in texture from the scenes, sounding as if played through an external speaker. Record in a dry space and keep the mic chain consistent across sessions.',
    'Dense narration that fills every pause takes the storytelling away from the images. Leave the film some wordless passages.',
  ],
  specs: [
    { label: 'Script notation', value: 'V.O. (voice-over); O.S. for offscreen dialogue' },
    { label: 'Microphone', value: 'Large-diaphragm condenser or shotgun, 15–30 cm from the mouth' },
    { label: 'Recording room', value: 'Dry, very short reverb time, low noise floor' },
    { label: 'Position in the mix', value: 'Center channel, dry, slightly clearer than scene dialogue' },
  ],
  variants: [
    {
      name: 'First-person narration',
      text: 'A character recounts their own story, usually from a later point in time. Common in noir and autobiographical films such as Goodfellas.',
    },
    {
      name: 'Omniscient narrator',
      text: 'A voice standing outside the story that knows everything, like the narrator of Barry Lyndon or Amélie. Creates a literary, sometimes ironic tone.',
    },
    {
      name: 'Interior monologue',
      text: 'A character’s thoughts as events unfold, like Travis Bickle’s diary entries in Taxi Driver.',
    },
    {
      name: 'Documentary narration',
      text: 'The narrating voice of documentary, from the authoritative “voice of God” of 1930s newsreels to the subjective, hesitant voice of the essay film.',
    },
    {
      name: 'Multiple narrators',
      text: 'Narration that shifts between characters, like Henry and Karen in Goodfellas, or the voices of many soldiers in The Thin Red Line.',
    },
  ],
  examples: [
    {
      film: 'Double Indemnity',
      year: 1944,
      director: 'Billy Wilder',
      scene:
        'Walter Neff, a wounded insurance salesman, staggers into his office at midnight and dictates a confession into a recording machine for his colleague Keyes. His narration leads the audience through the entire story as a flashback.',
      why: 'From the start, the audience knows Neff has failed, so the suspense lies not in the outcome but in how he fell. The bitter, remorseful narrating voice became the template for voice-over in film noir.',
    },
    {
      film: 'Diary of a Country Priest',
      year: 1951,
      director: 'Robert Bresson',
      scene:
        'A young priest in a rural French parish keeps a diary. The film shows him writing, lets us hear his voice reading the diary entries, then shows the events being described, often repeating the same information.',
      why: 'The overlap between written word, voice and image is not redundant but creates a ritual rhythm of contemplation. André Bazin wrote a famous analysis of the film, seeing it as an adaptation faithful to the spirit of Georges Bernanos’s novel.',
    },
    {
      film: 'Taxi Driver',
      year: 1976,
      director: 'Martin Scorsese',
      scene: 'Travis Bickle drives his taxi through the New York night, his voice reading diary entries full of disgust for the city and for his own loneliness.',
      why: 'The narration takes the audience straight into the mind of a man increasingly cut off from reality. Because we hear only Travis, we are trapped inside his logic, and the violence at the end is frightening precisely because it makes sense in his head.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      scene:
        'Young Linda recalls the 1916 wheat harvest in Texas, when her brother and his lover became entangled in a love triangle with the farm owner. Her voice is guileless and digressive, talking about the end of the world and things unrelated to what is on screen.',
      why: 'The gap between a child’s voice and an adult tragedy creates poetry and sorrow. The narration, mostly recorded after shooting and relying heavily on Linda Manz’s improvisation, shows that voice-over can be a parallel layer of emotion rather than an explanation.',
    },
    {
      film: 'Amélie',
      year: 2001,
      director: 'Jean-Pierre Jeunet',
      scene:
        'The narrator introduces each character through a list of their likes and dislikes. Amélie likes plunging her hand into sacks of grain, cracking the caramelized crust of crème brûlée, skipping stones on the Canal Saint-Martin.',
      why: 'The fast, omniscient narration full of trivial detail creates the tone of a modern fairy tale. The voice-over does not delve into psychology but builds a world out of small pleasures, making the audience fond of the characters instantly.',
    },
  ],
  history:
    "Before talking pictures, the narrator’s role was filled by intertitles and sometimes by a live narrator standing in the theater, like the benshi in Japan. When sound arrived, the narrating voice first appeared in documentaries and newsreels: The March of Time series from 1935 popularized the deep, authoritative male voice that people in the industry call the “voice of God”.\n\nIn fiction film, voice-over flourished in 1940s Hollywood. [[alfred-hitchcock|Hitchcock]]’s Rebecca (1940) opens with the heroine’s voice recounting her dream of returning to Manderley; noir adaptations of first-person crime novels by James M. Cain and Raymond Chandler carried over their bitter narrating voices, as in Double Indemnity and Murder, My Sweet (1944). In Europe, Bresson turned voice-over into a vehicle for inner life, while the [[french-new-wave|New Wave]] played with it: [[jean-luc-godard|Godard]] whispers his own commentary in Two or Three Things I Know About Her (1967).\n\nIn the 1970s, [[terrence-malick|Terrence Malick]] with Badlands and Days of Heaven made voice-over a poetic layer running parallel to the image. There are also cases where voice-over is seen as a patch: the theatrical release of Blade Runner (1982) had narration demanded by the studio, removed in the 1992 Director's Cut. Screenwriting manuals often advise against voice-over, but films like Goodfellas, Amélie and Adaptation (2002) show it remains a powerful tool when written as a genuine voice.",
  milestones: [
    { year: '1935', text: 'The March of Time newsreel series popularizes the authoritative narrating style known as the “voice of God”.' },
    { year: '1940', text: 'Rebecca opens with the heroine’s narration, one of the most famous voice-overs of Classical Hollywood.' },
    { year: '1944', text: 'Double Indemnity and Murder, My Sweet establish the first-person flashback narration of film noir.' },
    { year: '1951', text: 'Diary of a Country Priest uses diary entries as an inner rhythm; André Bazin writes a famous analysis of the film.' },
    { year: '1978', text: 'Days of Heaven turns a young girl’s improvised narration into a poetic layer running parallel to the images.' },
    { year: '1992', text: "The Director's Cut of Blade Runner removes the studio-imposed narration, reviving debate over the value of voice-over." },
  ],
  artistry:
    'Voice-over is the most distrusted storytelling tool. Many screenwriting textbooks treat it as a shortcut for those who cannot tell a story with images; Adaptation (2002) even mocks this by having the screenwriting guru Robert McKee, as a character, condemn voice-over, in a film that uses its own protagonist’s voice-over. The criticism has a basis: voice-over easily becomes a crutch, explaining what the image already says, or added at the last minute to rescue a confused cut.\n\nBut in skilled hands, voice-over creates something only cinema can: two parallel streams of storytelling, word and image, that can harmonize or contradict each other. Billy Wilder uses it to plant fate, Bresson to open a door onto the soul, Malick to make poetry, Scorsese to let a criminal justify himself while the images indict him. A good voice-over has a voice of its own like a character, and always says what the audience cannot see for itself.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['subjectivity', 'nostalgia', 'intimacy', 'melancholy'],
  related: [
    { id: 'non-diegetic-sound', note: 'The words of a narrator outside the story are non-diegetic sound; a character’s voice-over sits on the boundary between the two levels.' },
    { id: 'offscreen-sound', note: 'Easily confused: O.S. dialogue is heard within the scene from someone outside the frame, whereas V.O. does not belong to the moment unfolding.' },
    { id: 'direct-address', note: 'Both speak to the audience, but in direct address the character looks into the lens and speaks within the scene.' },
    { id: 'point-of-view', note: 'First-person narration often accompanies POV shots so the audience both sees and thinks like the character.' },
    { id: 'sound-bridge', note: 'Voice-over often carries across cuts, linking disconnected scenes into a single narrative thread.' },
    { id: 'montage', note: 'Voice-over often accompanies montage to sum up a long stretch of time in a few lines.' },
  ],
  references: [
    { title: 'Invisible Storytellers: Voice-Over Narration in American Fiction Film', author: 'Sarah Kozloff', year: 1988, kind: 'book' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Includes the analysis of Diary of a Country Priest and Bresson’s style.' },
    { title: 'The Voice in Cinema', author: 'Michel Chion', kind: 'book' },
    { title: 'Voice-over', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Voice-over' },
  ],
} satisfies Technique;
