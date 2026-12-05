import type { Technique } from '../../../types';

export default {
  id: 'diegetic-sound',
  category: 'sound',
  name: 'Diegetic Sound',
  nameVi: 'Âm thanh nội cảnh',
  aliases: ['Source sound', 'Source music', 'Actual sound'],
  tagline: 'The radio a character is listening to, shoes on a wooden floor: every sound whose source lies within the world of the story.',
  definition:
    'Diegetic sound is any sound whose source lies within the world of the story, something the characters could in principle hear as well: dialogue, footsteps, traffic in the street, music playing from a radio or a band performing in a bar. The source may be visible in the frame or lie outside it, as long as it belongs to the space and time of the story. The word “diegesis” comes from Greek and is used in film theory to refer to the fictional world a film constructs.\n\nIts opposite is [[non-diegetic-sound|non-diegetic sound]]: score, narration and effects that only the audience hears. The distinction matters because it determines what the characters know. When a song plays from a record player in the room, a character can react to it, turn it off or sing along; when the same song is score, it is the narrator’s commentary meant for the audience alone. Most diegetic sound on screen is not recorded on location but rebuilt in post to sound as if it were.',
  purpose: [
    'Anchoring the audience in reality: effects with the right texture and distance give the space on screen weight, temperature and size.',
    'Letting characters and audience hear together: when music comes from within the story, characters can react to it, making sound part of the action rather than mere commentary.',
    'Defining characters and environments: the music someone plays, the machinery where they work, the hum of their neighborhood tell us who they are without dialogue.',
    'Creating tension through restraint: when a film drops the score and keeps only story sound, the audience loses its familiar emotional lifeline and must read the situation on its own.',
    'Opening the way to irony: a cheerful song from a radio in the middle of violence sounds like the world’s indifference, creating [[contrapuntal-sound|contrapuntal sound]] that a score struggles to achieve.',
  ],
  whenToUse: [
    'Films pursuing a realist or documentary style that want the audience to believe it is hearing the space itself.',
    'Scenes where characters listen to music, sing, dance or play instruments: the music is their action.',
    'Suspense scenes that need the audience to listen closely: a creaking door, footsteps, a walkie-talkie instead of score.',
    'When you want to establish an era or place: a song on the radio, street vendors’ calls, neighborhood loudspeakers, a tram.',
    'Do not force every sound into the story just to be “real”: emotional climaxes sometimes need a score to lead, and a contrived radio will expose the intent.',
  ],
  howTo: [
    'On set, prioritize clean dialogue: a boom with a shotgun mic (for example a Sennheiser MKH 416 or MKH 50) just outside the frame line, 30–60 cm from the mouth, plus a lavalier as backup, recording at 24-bit/48 kHz. Turn off refrigerators, air conditioning and buzzing lights before each take.',
    'Record 30–60 seconds of room tone for each location with the whole crew standing still, along with wild tracks of characteristic sources (doors, vehicles, machinery) so the cutting room has material to bridge sound.',
    'For music characters listen or dance to: play back during the take so actors can find the beat, then cut the music when they speak or feed it to them through a small earpiece, so the dialogue track stays free of music. The clean track is laid back in during the mix.',
    'In post, split diegetic sound into layers: dialogue (dialogue edit, ADR when needed), Foley, hard effects and backgrounds (ambience). Each layer is a separate stem for mixing and for creating the M&E for international distribution.',
    'Place sources in space: distant sounds are quieter, with less high end and more reverb. Use convolution reverb with an impulse response of a similar space to simulate room size; close-up and wide dialogue should not sound identical.',
    'Music from a device in the story must sound as if it comes from that device: band-limit it (for example cutting below 300 Hz and above 4 kHz for an old radio), add a little distortion, or worldize it: play the music through real speakers in a room and re-record it with a distant mic.',
    'Pan according to source position: dialogue in the center channel, offscreen sources to the left, right or surrounds. Mix in a room calibrated to 85 dB SPL for theatrical or around 79 dB for TV, then check again on small speakers and headphones.',
    'On a budget: a boom with a mid-range shotgun, a separate recorder and the habit of recording room tone and wild tracks at every location solve most problems; a one-time-purchase ambience library fills in the rest.',
  ],
  pitfalls: [
    'Dialogue contaminated by music played on set: it cannot be cut because the music jumps at every edit. Always turn off playback when actors speak.',
    '“Too clean” sound: every effect is equally loud and close, and the space loses depth. Layer near and far with level, EQ and reverb.',
    'Sources that do not match picture: a radio on the left of frame but sound coming from the center, or a door slam a few frames late. Check sync and panning against picture in every scene.',
    'Backgrounds changing abruptly between shots in the same scene because they were recorded at different times. Lay a continuous ambience bed under the whole scene and fill gaps with room tone.',
    'Using copyrighted songs as source music without clearance: diegetic music still needs a sync license and a master license, just like score.',
  ],
  specs: [
    { label: 'Recording format', value: 'WAV/BWF 24-bit, 48 kHz, timecode synced to camera' },
    { label: 'Room tone', value: '30–60 seconds per location, whole crew silent' },
    { label: 'Boom position', value: 'Just outside the frame line, 30–60 cm from the mouth' },
    { label: 'Mix stems', value: 'Dialogue, Foley, effects, backgrounds, source music' },
    { label: 'Mix room calibration', value: '85 dB SPL for theatrical; around 79 dB for TV and streaming' },
  ],
  variants: [
    {
      name: 'Onscreen sound',
      text: 'The source appears in the image: a person speaking, a radio on a table, a band on stage. This is the most basic form, requiring frame-accurate sync.',
    },
    {
      name: 'Offscreen sound',
      text: 'The source belongs to the story world but lies outside the frame: traffic outside the window, footsteps in the next room. See [[offscreen-sound]].',
    },
    {
      name: 'Source music',
      text: 'Music with a source in the story: a radio, record player, band or singing character. Usually processed to sound as if played through a device or resonating in a real space.',
    },
    {
      name: 'Internal sound',
      text: 'What Bordwell and Thompson call internal diegetic sound: a voice of thought, a heartbeat, an echoing memory that only the character hears. It still belongs to the story world, but nobody else in the scene can hear it.',
    },
    {
      name: 'Trans-diegetic sound',
      text: 'A piece of music that starts on a radio and swells into score, or a score that unexpectedly turns out to have a source in the scene. The boundary between the two levels is deliberately erased.',
    },
  ],
  examples: [
    {
      film: 'Rear Window',
      year: 1954,
      director: 'Alfred Hitchcock',
      scene:
        'Jeff sits in his wheelchair looking across at the apartments opposite. Almost all the music in the film drifts over from the shared courtyard: the neighbors’ radios and record players, the party noise in the songwriter’s apartment, and the song he gradually composes over the course of the film.',
      why: 'The sound matches Jeff’s point of audition, so the audience is confined with him in the room and knows the world across the way only through what drifts over. The song comes together as the story progresses, like a parallel layer of narrative.',
    },
    {
      film: 'American Graffiti',
      year: 1973,
      director: 'George Lucas',
      craft: 'Sound: Walter Murch',
      scene: 'One night in the life of a group of teenagers in a California town in 1962. For almost the entire film, rock and roll plays from car radios, hosted by DJ Wolfman Jack.',
      why: 'Murch and Lucas played the songs through speakers in real spaces and re-recorded them (worldizing), so the music sounds as if it carries from car to car. The music is both the period setting and the thread that ties the characters’ storylines together.',
    },
    {
      film: 'Do the Right Thing',
      year: 1989,
      director: 'Spike Lee',
      scene: 'Radio Raheem carries his boombox all over the Brooklyn block, always blasting Public Enemy’s “Fight the Power”. The climax erupts when Sal smashes the machine in his pizzeria.',
      why: 'The song is the voice of the character and of the community. Because it has a clear source in the story, it can be attacked; when the boombox falls silent, the audience hears that silence as the start of violence.',
    },
    {
      film: 'No Country for Old Men',
      year: 2007,
      director: 'Joel Coen, Ethan Coen',
      craft: 'Sound: Skip Lievsay',
      scene:
        'Llewelyn Moss sits in a dark hotel room, gun in hand, waiting. The beep of the tracking device hidden in the case of money, footsteps in the corridor that stop, the shadow of feet under the door, then the hallway light goes out.',
      why: 'The film uses almost no score, so the audience loses its familiar support. All information about the threat comes from small sounds within the story, forcing viewers to strain their ears just like Moss.',
    },
    {
      film: 'Roma',
      year: 2018,
      director: 'Alfonso Cuarón',
      scene:
        'Cleo, a domestic worker in early-1970s Mexico City, walks through streets full of vendors’ calls, marching bands, planes overhead and the radio in her employers’ house. The film has no original score.',
      why: 'All the music comes from Cleo’s world and is spread across the surround field, so the audience seems to stand in the middle of the city. Without a score, emotion is not steered, true to the film’s calm, observational approach.',
    },
  ],
  history:
    'The word “diegesis” comes from Greek philosophy, where Plato used it for storytelling through a narrator’s words. Around 1950, the group of film scholars around Étienne Souriau in France used “diégèse” to name the fictional world of a film; Gérard Genette later brought the concept into narratology. In the 1980s, Claudia Gorbman’s Unheard Melodies (1987) and Bordwell and Thompson’s textbook Film Art popularized the diegetic and non-diegetic pair for film sound.\n\nIn practice, the distinction appeared with sound film. In the early years after The Jazz Singer (1927), music in films was often justified by a band, a record player or a character singing in the scene; it is often said that producers feared audiences would wonder where the music was coming from. Microphones of the time were cumbersome and all sound had to be recorded at once on set. As re-recording and mixing of multiple tracks developed in the early 1930s, non-diegetic score became common, and diegetic sound began to be rebuilt in post.\n\nIn the late 1950s, the portable Nagra recorder and directional microphones made recording sync sound on location more flexible, opening the way for [[cinema-verite]] and independent film. In the 1970s, [[walter-murch|Walter Murch]] and the [[new-hollywood]] generation treated story sound as creative material, for example with the worldizing technique in American Graffiti (1973). Today, formats such as Dolby Atmos allow each diegetic source to be placed precisely in the theater’s space.',
  milestones: [
    { year: '1927', text: 'The Jazz Singer opens the sound era; in the early years, music in films is often justified by a source within the scene.' },
    { year: 'c. 1950', text: 'Étienne Souriau and French film scholars use the word “diégèse” for the fictional world of a film.' },
    { year: '1954', text: 'Rear Window builds nearly its entire musical soundtrack from sounds drifting across the apartment courtyard.' },
    { year: 'Late 1950s', text: 'The portable Nagra recorder allows sync sound recording on location, paving the way for documentary and independent film.' },
    { year: '1973', text: 'Walter Murch re-records music played through speakers in real spaces (worldizing) for American Graffiti.' },
    { year: '1987', text: 'Claudia Gorbman publishes Unheard Melodies, systematizing the distinction between diegetic and non-diegetic music.' },
    { year: '2018', text: 'Alfonso Cuarón’s Roma uses no original score; all its music comes from the characters’ world.' },
  ],
  artistry:
    'Diegetic sound is the invisible foundation of a film: audiences rarely notice footsteps or traffic, but without them the image instantly looks fake. Its artistic value emerges when filmmakers are selective. Robert Bresson, Jacques Tati, the Coen brothers and Lucrecia Martel show that a few story sounds, kept and amplified, can say more than a full orchestra. Michel Chion calls this phenomenon “added value”: sound changes how we see the image, even as we believe we are only looking.\n\nIts limit lies in plausibility itself. To have music in the story, the script must create a pretext for a radio, a bar or a wedding, and repeated pretexts show. Many films exploit the grey zone between the two levels, letting a song start on a radio and swell into score, or, as Blazing Saddles (1974) does for a joke, revealing the score to be the Count Basie orchestra playing in the middle of the desert. Such level-shifting tricks only work because the audience implicitly understands the boundary between diegetic and non-diegetic.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['realism', 'objectivity', 'tension', 'intimacy'],
  related: [
    { id: 'non-diegetic-sound', note: 'The direct opposite: sound with no source in the story, heard only by the audience.' },
    { id: 'offscreen-sound', note: 'A branch of diegetic sound: the source exists in the story but lies outside the frame, stimulating the imagination of space.' },
    { id: 'foley', note: 'How most diegetic effects are created: performed again in the studio, synced to picture.' },
    { id: 'contrapuntal-sound', note: 'Story music that contrasts with the action often creates stronger counterpoint than score because it sounds like the world’s indifference.' },
    { id: 'silence', note: 'Dropping the score and thinning out diegetic sound is the path to silence.' },
    { id: 'sound-bridge', note: 'The diegetic sound of the next scene is often brought in before the cut to link the two scenes.' },
  ],
  references: [
    { title: 'Audio-Vision: Sound on Screen', author: 'Michel Chion', year: 1994, kind: 'book', note: 'English edition; the concept of added value and the levels of sound.' },
    { title: 'Unheard Melodies: Narrative Film Music', author: 'Claudia Gorbman', year: 1987, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book', note: 'Distinguishes diegetic, non-diegetic and internal sound.' },
    { title: 'Diegesis', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Diegesis' },
  ],
} satisfies Technique;
