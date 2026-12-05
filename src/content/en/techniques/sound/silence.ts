import type { Technique } from '../../../types';

export default {
  id: 'silence',
  category: 'sound',
  name: 'Silence',
  nameVi: 'Khoảng lặng',
  aliases: ['Dead silence', 'Sound dropout'],
  tagline: 'The whole theater suddenly goes mute in the middle of a battle: pulling sound away so the audience hears the emptiness itself.',
  definition:
    'Silence in film sound is the deliberate thinning out or complete removal of sound at a given moment: the score stops, effects vanish, dialogue ceases. It is rarely absolute silence in the technical sense. Most silences on screen still keep a layer of room tone, wind or very faint breathing, because a completely empty stretch of digital audio sounds like a technical fault or a speaker that has just died.\n\nSilence only has meaning next to sound: it is felt as an absence, a hole after the noise. One can distinguish objective silence (the story space is genuinely quiet, as in outer space), subjective silence (a character is temporarily deafened, in shock or losing their hearing) and pulling the score just when the audience expects it to swell. Silence is not the same as a scene without dialogue: a wordless scene can still be full of sound.',
  purpose: [
    'Creating extreme tension: when all sound recedes, the audience holds its breath, hears every tiny noise and waits for what is about to happen.',
    'Placing the audience inside the character’s body: sound that muffles and then cuts out simulates shock, trauma or hearing loss.',
    'Emphasizing scale: an explosion, a death or a momentous event becomes more overwhelming when accompanied by silence instead of noise.',
    'Creating contrast: a few seconds of silence make the next sound hit many times harder, the foundation of the horror jump scare.',
    'Giving the audience room to reflect: pulling the score in an emotional scene lets the audience feel for itself instead of being led by the music.',
  ],
  whenToUse: [
    'Just before a shock or a jump scare, so the next sound lands as hard as possible.',
    'Scenes where a character is in shock, concussed by a blast or losing their hearing: subjective sound recedes with them.',
    'Scenes in space or airless environments, when the film is pursuing realism.',
    'Moments of great loss, where any music would be superfluous.',
    'Avoid long silences when the film will mostly be watched on phones or broadcast television: a long silence is easily mistaken for lost audio if the image does not make the intent clear.',
  ],
  howTo: [
    'Plan from the script and the cut: mark where the silence falls, how long it lasts, and what sound comes before and after it. Silence needs a dense stretch of sound leading into it to create contrast.',
    'On set, record 30–60 seconds of room tone at every location. This is the raw material of “silence” in film, not digital emptiness.',
    'In post, choose how to pull the sound: cut abruptly to silence for shock, or fade it out over 1–3 seconds combined with a low-pass sweeping from around 20 kHz down to a few hundred Hz to simulate sound muffling inside the character’s head.',
    'Keep a minimum layer depending on the point of audition: room tone, breathing, a heartbeat, or tinnitus (a very faint high tone around 4–8 kHz). Use absolute digital silence only when you truly want the whole theater to freeze.',
    'In the mix, listen to the silence at theatrical calibration and on small speakers; every hiss or hum from the recordings or the temp mix must be cleaned out completely.',
    'Decide how to exit the silence: bring sound back gradually to return the character to reality, or bring it back abruptly with a loud sound. This is often the accent of the whole sequence.',
    'Note it clearly in the delivery documents and inform the distributor if there is a prolonged total silence, so theater or broadcast technicians do not assume it is a fault.',
  ],
  pitfalls: [
    'Unintended absolute digital silence: a gap in the background track sounds like lost audio. Always lay room tone under the whole scene.',
    'A silence too long for the image to sustain: the audience loses focus, starts whispering, or assumes the film is broken.',
    'Pulling subjective sound without making clear whose it is: a close-up or a cue is needed to tie the silence to a character.',
    'Placing a silence before every jump scare: the audience learns the pattern and anticipates it, and the scare loses its effect.',
  ],
  specs: [
    { label: 'Minimum bed', value: 'Room tone, breathing or very faint tinnitus' },
    { label: 'Subjective dropout', value: 'Fade + low-pass over 1–3 seconds' },
    { label: 'Location room tone', value: '30–60 seconds per location' },
    { label: 'Format', value: 'Digital audio has a far lower noise floor than optical soundtracks' },
  ],
  variants: [
    {
      name: 'Objective silence',
      text: 'The story world genuinely has no sound, as in outer space, or when all the characters hold their breath hiding from an enemy.',
    },
    {
      name: 'Subjective silence',
      text: 'Sound recedes with the character’s state: temporary deafness after an explosion, shock, hearing loss. The audience hears through the character’s ears.',
    },
    {
      name: 'Pulling the score',
      text: 'Non-diegetic music stops just when the audience expects it to swell, leaving the scene to stand on diegetic sound or silence.',
    },
    {
      name: 'Film without a score',
      text: 'An entire film refuses a score, like No Country for Old Men; every silence becomes heavier because nothing cushions it.',
    },
    {
      name: 'Silence in dialogue',
      text: 'Pauses between lines, or a character’s refusal to speak, like the actress Elisabet who stops speaking in Bergman’s Persona.',
    },
  ],
  examples: [
    {
      film: 'Rififi',
      year: 1955,
      director: 'Jules Dassin',
      scene:
        'Four thieves cut through the ceiling of a jewelry store from the apartment above and crack the safe. The sequence runs about half an hour, with almost no dialogue and no music; there is only breathing, tools and the small noises they try to stifle.',
      why: 'Because the characters must keep absolutely quiet, the audience holds its breath too. Every small noise, like a crumb of plaster falling, becomes as dangerous as a gunshot. The sequence became the template for later safecracking films.',
    },
    {
      film: 'Bande à part',
      year: 1964,
      director: 'Jean-Luc Godard',
      scene:
        'Three characters sitting in a café decide to keep silent for one minute. Godard cuts all the film’s sound, including the background, while the three look at one another and around the café; the actual silence on screen lasts only about 36 seconds.',
      why: 'The silence breaks the conventions of film sound, making the audience aware that every sound before it was the filmmaker’s choice. It is both the characters’ game and a game with the language of cinema itself, true to the spirit of the [[french-new-wave|New Wave]].',
    },
    {
      film: 'Saving Private Ryan',
      year: 1998,
      director: 'Steven Spielberg',
      craft: 'Sound: Gary Rydstrom',
      scene:
        'In the middle of the Omaha Beach landing, Captain Miller is stunned by an explosion. The gunfire is suddenly muffled, leaving only a ringing and distant sounds, while soldiers keep falling around him.',
      why: 'The subjective silence places the audience inside Miller’s shocked body. After minutes of violent sound, the sudden void makes the slaughter feel unreal and more horrifying, before the noise crashes back in.',
    },
    {
      film: 'A Quiet Place',
      year: 2018,
      director: 'John Krasinski',
      craft: 'Sound: Erik Aadahl, Ethan Van der Ryn',
      scene:
        'A family survives in a world hunted by monsters that track their prey by sound. When the film shifts to the point of audition of Regan, the deaf daughter, sound almost disappears entirely.',
      why: 'Silence is both the story’s condition for survival and Regan’s subjective experience. Audiences in the theater keep quiet themselves, turning the whole auditorium into part of the tense game.',
    },
    {
      film: 'Sound of Metal',
      year: 2019,
      director: 'Darius Marder',
      craft: 'Sound: Nicolas Becker',
      scene: 'Ruben, the drummer of a metal band, suddenly loses his hearing. The film keeps switching between normal sound and the muffled, distorted, near-silent sound that Ruben hears.',
      why: 'The audience experiences the loss with its own ears. At the end of the film, when Ruben removes his hearing device and sits in stillness, the silence shifts in meaning from loss to peace.',
    },
  ],
  history:
    'Silent films were rarely silent: theaters had pianos, organs, orchestras and sometimes even live sound effects performers. Paradoxically, deliberate silence only appeared once film had sound; Robert Bresson noted that it was sound film that invented silence. In the early years, optical soundtracks had a noticeable noise floor, so a silence was in fact still hiss, and many producers were so wary of empty space that they filled it with music.\n\nPostwar European filmmakers exploited silence as a material: Rififi (1955) with its wordless safecracking sequence, [[ingmar-bergman|Ingmar Bergman]] with films about muteness such as The Silence (1963) and Persona (1966), [[jean-luc-godard|Godard]] with a “minute of silence” in Bande à part (1964) that actually lasts about 36 seconds. [[stanley-kubrick|Stanley Kubrick]] in 2001: A Space Odyssey (1968) left the scenes outside the spacecraft completely silent, or with only the breathing inside an astronaut’s helmet.\n\nDolby noise reduction from the 1970s and digital sound from the early 1990s lowered the noise floor and widened dynamic range, so silence in the theater could be deeper than ever. Contemporary films use subjective silence to simulate trauma and hearing loss, from Saving Private Ryan (1998) to Sound of Metal (2019), and some films even make silence the rule of the game, like A Quiet Place (2018).',
  milestones: [
    { year: '1955', text: 'Rififi builds a safecracking sequence of about half an hour with no dialogue and no music.' },
    { year: '1964', text: 'Godard’s Bande à part cuts all sound for the characters’ “minute of silence” game, which lasts about 36 seconds.' },
    { year: '1968', text: '2001: A Space Odyssey leaves outer space silent, against the habit of giving spacecraft engine roars and explosions.' },
    { year: '1970s', text: 'Dolby noise reduction lowers the hiss of optical soundtracks, allowing cleaner silences.' },
    { year: '1998', text: 'Saving Private Ryan uses muffled sound and tinnitus to simulate a soldier’s shock.' },
    { year: '2018', text: 'A Quiet Place turns silence into a rule of survival for the story and for the entire auditorium.' },
    { year: '2019', text: 'Sound of Metal brings the audience into the world of a person losing his hearing through subjective sound design.' },
  ],
  artistry:
    'Silence is the cheapest tool in film sound and also the hardest to use. It costs no equipment, but it demands that filmmakers be confident enough to remove every support and trust the image. In 1951, the composer John Cage stepped into an anechoic chamber and still heard the sounds of his own body; cinema is the same, there is no absolute silence, only degrees of absence. The moments that stay with us, like the hush on Omaha Beach or Godard’s “minute of silence”, show that absence can resonate louder than an explosion.\n\nThe limit of silence lies in the viewing environment. On TV, on a phone or in a noisy theater, it is easily swallowed or mistaken for a fault, and many home devices apply dynamic range compression by default. Silence becomes a cliché when it is merely the wait before a jump scare, a horror formula worn thin by use. The best practitioners, like Bresson, Bergman and the Coen brothers, treat silence as part of the narrative rhythm rather than an effect.',
  ratings: { difficulty: 3, impact: 5, ubiquity: 3, cost: 1 },
  moods: ['tension', 'dread', 'isolation', 'subjectivity', 'awe'],
  related: [
    { id: 'non-diegetic-sound', note: 'Pulling the score just as the audience expects it to swell is the most common form of silence.' },
    { id: 'diegetic-sound', note: 'Silence gains meaning through contrast with the diegetic sound before and after it.' },
    { id: 'contrapuntal-sound', note: 'Both break sound expectations; contrapuntal scenes often end with a sudden silence.' },
    { id: 'slow-motion', note: 'Often paired: slow-motion images with receding sound create a sense of suspended time, as in battlefield shock.' },
    { id: 'point-of-view', note: 'Subjective silence is the auditory version of the POV shot.' },
    { id: 'smash-cut', note: 'Cutting abruptly from noise to silence, or the reverse, is a kind of sound smash cut.' },
  ],
  references: [
    { title: 'Notes on the Cinematographer', author: 'Robert Bresson', kind: 'book', note: 'Bresson’s notes on sound and silence.' },
    { title: 'Audio-Vision: Sound on Screen', author: 'Michel Chion', kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Silence', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Silence' },
  ],
} satisfies Technique;
