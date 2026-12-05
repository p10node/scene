import type { Technique } from '../../../types';

export default {
  id: 'offscreen-sound',
  category: 'sound',
  name: 'Offscreen Sound',
  nameVi: 'Âm thanh ngoài khung hình',
  abbr: 'O.S.',
  aliases: ['Off-screen sound', 'Acousmatic sound', 'Hors-champ sonore'],
  tagline: 'Footsteps behind a closed door, a call echoing down the stairs: the source exists in the story, but the frame does not show it.',
  definition:
    'Offscreen sound is diegetic sound whose source lies outside the current frame: a character who has not yet appeared speaking, traffic outside the window, noise in the next room. The source belongs to the story world and the characters hear it; the camera simply does not show it. In a script, dialogue of this kind is marked O.S. (off-screen), as distinct from the V.O. of [[voice-over|voice-over narration]], which does not come from the space of the scene.\n\nMichel Chion calls sound that is heard without its source being seen “acousmatic”, a term borrowed from the composer Pierre Schaeffer. When an invisible voice persists and holds power over the story, Chion calls it an acousmêtre. Offscreen sound differs from [[non-diegetic-sound|non-diegetic sound]] in that it has a real source in the story: the camera need only pan over to see it. It is this possibility of being seen, without yet being seen, that creates its pull.',
  purpose: [
    'Expanding space: a few offscreen sounds make a small set feel as if it sits in the middle of a whole city, a battlefield or a forest without having to film them.',
    'Creating curiosity and suspense: the audience hears the threat before seeing it, imagination fills the gap and is usually more frightening than any image.',
    'Keeping the audience at the character’s point of audition: we know only what the character hears through the wall or the door, just as they do.',
    'Giving power to an invisible character: a disembodied voice seems to be everywhere and to know everything, until it is revealed.',
    'Economy and subtlety: instead of staging an explosion or a brawl, the film lets it happen offscreen and focuses on the character’s reaction.',
  ],
  whenToUse: [
    'Horror and thrillers: noises in the dark, behind a door, in the attic before the source is revealed.',
    'Scenes that need a large setting on a small budget: crowds, traffic, aircraft or combat placed offscreen.',
    'When a character’s reaction matters more than the event: hold on the listener’s face while something terrible happens outside the frame.',
    'Announcing a character about to enter: a voice or footsteps arrive a few seconds ahead of the image.',
    'Do not hide the source forever when the story needs the audience to understand what is happening: prolonged mystery without a payoff becomes frustrating.',
  ],
  howTo: [
    'In the script and shot list, mark dialogue O.S. and note clearly the sources that must be heard but not seen. Deciding early what exists only as sound saves shooting time.',
    'On set, give actors a real stimulus to react to: the AD calling a cue, sound played through a small speaker, or a scene partner reading lines off camera. Record O.S. dialogue separately with a boom at a distance appropriate to the distance in the story.',
    'Record wild tracks or source from libraries for offscreen sources, favoring recordings with real space (recorded at a distance, recorded through a wall) over close-miked recordings.',
    'In the mix, place sources directionally: pan them to the left, right or surround speakers; with Dolby Atmos you can place objects on the ceiling or behind the audience. Avoid putting offscreen sound in the center channel, where audiences hear it as coming from the screen.',
    'Simulate obstruction and distance: sound behind a wall loses high end with a low-pass around 800 Hz–2 kHz, a lower level and the reverb of the adjoining room; distant exterior sound gets long reflections and reduced clarity.',
    'Time the reveal: let the sound precede the image by 2–10 seconds before panning or cutting to the source. Once the source is revealed, shift the sound onscreen, increasing clarity and presence to match the shot size.',
    'On a budget: even in stereo, a hard pan to one side and filtering the highs is enough to suggest “the other side”; a few barking dogs, passing cars and distant horns fill the world outside the frame at very little cost.',
  ],
  pitfalls: [
    'Offscreen sound that is too clean, as if close-miked, breaks the illusion of distance. Always treat obstruction and space.',
    'A source in the wrong direction relative to the character’s eyeline: the actor turns left but the sound comes from the right. Check panning against eyelines and the axis.',
    'Using offscreen sound for blatant exposition, like a radio reading exactly the news report the plot needs. The audience immediately spots the screenwriter’s hand.',
    'Revealing the source too early, or revealing something less impressive than what the audience imagined: consider holding the mystery longer or revealing only part of it.',
  ],
  specs: [
    { label: 'Script notation', value: 'O.S. (off-screen); television sometimes uses O.C.' },
    { label: 'Obstruction filter', value: 'Low-pass around 800 Hz–2 kHz for sound behind a wall' },
    { label: 'Position in the mix', value: 'Left, right, surround speakers or Atmos objects' },
    { label: 'Sound leading picture', value: 'Usually 2–10 seconds before the source is revealed' },
  ],
  variants: [
    {
      name: 'Temporarily offscreen',
      text: 'A source about to appear or just departed from the frame, like someone walking into a room. The sound leads the next pan or cut.',
    },
    {
      name: 'Permanently offscreen',
      text: 'A world that is never shown: distant combat, a camp behind a wall, the city outside the window. Sound is the only way the audience knows about it.',
    },
    {
      name: 'Acousmêtre',
      text: 'A character who exists only as a voice for most of the film, like the mastermind in The Testament of Dr. Mabuse (1933) or the mother in Psycho. Their power collapses once the voice is attached to a body.',
    },
    {
      name: 'Sound through a device',
      text: 'A voice over a phone, walkie-talkie or tape recorder: the speaker is far away but the device is visible in the scene, sitting between onscreen and offscreen.',
    },
  ],
  examples: [
    {
      film: 'M',
      year: 1931,
      director: 'Fritz Lang',
      scene:
        'Little Elsie’s mother calls her daughter’s name down the stairwell and out of the window. The call echoes over empty frames: the stairwell, the drying loft, the empty chair at the dinner table, a balloon caught in telegraph wires.',
      why: 'In his first sound film, Lang uses sound to say what the images do not show. The unanswered call over empty spaces tells the audience Elsie has been murdered without any scene of the killing.',
    },
    {
      film: 'A Man Escaped',
      year: 1956,
      director: 'Robert Bresson',
      scene:
        'Fontaine, an imprisoned Resistance fighter, spends almost the entire film in a cramped cell. The outside world reaches him through sound: trams, train whistles, guards’ keys rapping on railings, footsteps in the corridor, gunshots in the courtyard.',
      why: 'Bresson keeps the frame tight and lets sound expand the space. The audience hears as Fontaine hears: every noise is both information for planning the escape and a reminder of the freedom just beyond the wall.',
    },
    {
      film: 'The Conversation',
      year: 1974,
      director: 'Francis Ford Coppola',
      craft: 'Sound: Walter Murch',
      scene:
        'Harry Caul, a surveillance expert, rents the hotel room next to the one where he believes a murder will take place and listens through the wall. What happens on the other side reaches him and the audience only as muffled sound.',
      why: 'The whole film revolves around hearing without seeing, and the hotel scene pushes that to its extreme. Because the source is unseen, Harry and the audience must interpret for themselves, and the misinterpretation is the film’s tragedy.',
    },
    {
      film: 'Jurassic Park',
      year: 1993,
      director: 'Steven Spielberg',
      craft: 'Sound: Gary Rydstrom',
      scene:
        'Two cars stop beside the T. rex paddock on a rainy night. Deep thuds sound steadily from the darkness, and a cup of water on the dashboard ripples with each beat before the dinosaur appears.',
      why: 'The offscreen footsteps let the audience feel the creature’s enormous mass before seeing it. The image of the rippling water makes the sound visible and stretches the wait until it is breathless.',
    },
    {
      film: 'The Zone of Interest',
      year: 2023,
      director: 'Jonathan Glazer',
      craft: 'Sound: Johnnie Burn',
      scene:
        'The family of Auschwitz commandant Rudolf Höss lives an ordinary life in a house with a flower garden right against the camp wall. While they eat, swim in the river and tend the garden, gunshots, screams and the drone of the crematoria carry over from the other side of the wall.',
      why: 'The film almost never shows the inside of the camp; the crimes exist only as offscreen sound, so constant that the characters no longer hear it. The gap between the peaceful image and the horrifying sound forces the audience to imagine for themselves, and to question indifference.',
    },
  ],
  history:
    'Offscreen sound could only exist once film had synchronized sound. Filmmakers in the early 1930s soon realized that a voice did not have to be tied to the face speaking it: René Clair, Fritz Lang and [[alfred-hitchcock|Hitchcock]] experimented with letting sound lead or replace the image. M (1931) showed that an offscreen call could tell an entire murder, and The Testament of Dr. Mabuse (1933) built a mastermind who is present only as a voice behind a curtain.\n\nOn the theoretical side, Noël Burch in Theory of Film Practice divided offscreen space into six zones: the four edges of the frame, behind the camera and behind the set, while stressing the role of sound in evoking them. From the 1980s, Michel Chion borrowed Pierre Schaeffer’s concept of the “acousmatic” to analyze invisible voices and coined the term acousmêtre in La Voix au cinéma (1982).\n\nTechnology has changed how the technique is used. Early mono sound came only from a speaker behind the screen, so “offscreen” was largely a convention created by level and reverb. Multichannel sound for 70mm film in the 1950s, then Dolby Stereo with a surround channel popularized by Star Wars (1977), allowed sound to genuinely come from the sides and behind the audience. Dolby Digital 5.1 (1992) and Dolby Atmos (2012) lifted sources to the ceiling and placed them precisely around the auditorium, turning offscreen space into an area sound designers can paint on.',
  milestones: [
    { year: '1931', text: 'Fritz Lang’s M uses an offscreen call over empty frames to tell a murder that is never shown.' },
    { year: '1933', text: 'The Testament of Dr. Mabuse builds a mastermind present only as a voice, the classic example of the acousmêtre.' },
    { year: '1956', text: 'Robert Bresson’s A Man Escaped builds the world outside the cell almost entirely through sound.' },
    { year: '1977', text: 'Star Wars popularizes Dolby Stereo with a surround channel, and offscreen sound begins to truly come from beside and behind the audience.' },
    { year: '1982', text: 'Michel Chion coins the concept of the acousmêtre in his book La Voix au cinéma.' },
    { year: '2012', text: 'Dolby Atmos allows sources to be placed as free objects in space, including on the ceiling.' },
    { year: '2023', text: 'The Zone of Interest tells of genocide almost entirely through sound carrying over the camp wall.' },
  ],
  artistry:
    'Offscreen sound is where cinema makes the best use of the audience’s imagination. Robert Bresson noted that the eye is superficial while the ear is profound and inventive, and he was willing to let a sound replace an image. Horror filmmakers from Val Lewton to M. Night Shyamalan understand that what is unseen is always bigger than what is seen, and The Zone of Interest proves that principle can carry the heaviest moral subject of all.\n\nThe technique’s limits are the audience’s patience and the quality of the viewing setup. On TV speakers or phones, most directional information is lost, so filmmakers cannot put the whole story in the surround channels. It becomes a cliché when a noise in the dark exists only to scare and then turns out to be the cat, a trick horror audiences know by heart. It works best when offscreen sound carries meaning rather than just sensation: it tells us what the character is ignoring, or what the film refuses to show.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['mystery', 'tension', 'dread', 'unease', 'subjectivity'],
  related: [
    { id: 'diegetic-sound', note: 'Offscreen sound is a branch of diegetic sound: the source exists in the story, just not in the frame.' },
    { id: 'non-diegetic-sound', note: 'Easily confused: non-diegetic sound has no source in the film world, while offscreen sound does, it just has not been shown yet.' },
    { id: 'voice-over', note: 'Scripts distinguish O.S. (speaking offscreen within the scene) from V.O. (narration that does not belong to the space of the scene).' },
    { id: 'reaction-shot', note: 'Often paired: holding on the listener’s face while the event unfolds offscreen.' },
    { id: 'reveal-shot', note: 'Offscreen sound often sets up the shot that reveals its source.' },
    { id: 'sound-bridge', note: 'The sound of the next scene heard before the cut is also a form of temporarily offscreen sound.' },
  ],
  references: [
    { title: 'The Voice in Cinema', author: 'Michel Chion', kind: 'book', note: 'Where Chion develops the concept of the acousmêtre.' },
    { title: 'Theory of Film Practice', author: 'Noël Burch', kind: 'book', note: 'Analyzes the six zones of offscreen space.' },
    { title: 'Audio-Vision: Sound on Screen', author: 'Michel Chion', kind: 'book' },
    { title: 'Acousmatic sound', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Acousmatic_sound' },
  ],
} satisfies Technique;
