import type { Technique } from '../../../types';

export default {
  id: 'foley',
  category: 'sound',
  name: 'Foley',
  nameVi: 'Tiếng động Foley',
  aliases: ['Foley art', 'Foley effects'],
  tagline: 'Someone stands in a studio, eyes on the screen, stepping in time with an actor’s feet on a tray of gravel: sound effects performed again in sync with every frame.',
  definition:
    'Foley is the technique of recreating the sounds tied to characters’ movements by performing them in a studio in sync with the projected picture: footsteps, rustling clothes, a coffee cup set down on a table, keys, punches. The performer, called a Foley artist (or Foley walker), watches the picture on screen and uses feet, hands and props to perform the sound in front of a microphone. The technique is named after Jack Foley, who laid the foundations of the craft at Universal in the late 1920s.\n\nFoley differs from hard effects such as gunshots, explosions and vehicles, which usually come from libraries or are recorded separately, and from sound design, which creates sounds that do not exist. The goal of Foley is to make the [[diegetic-sound|diegetic]] world sound more real, detailed and intimate than production sound, which prioritizes dialogue and often lacks the small sounds.',
  purpose: [
    'Giving the film world a sense of touch: cloth, leather and footsteps with the right texture let the audience feel the characters’ bodies and the surfaces of the space.',
    'Controlling detail: separating each sound lets the mixer emphasize or play down individual actions, guiding the audience’s attention.',
    'Building character: a way of walking, the sound of shoes or jewelry reveals personality and state, like hurried high heels or a weary shuffle.',
    'Exaggerating for emotion: punches, breaking bones and knife strikes are made louder and richer than in real life so the audience feels the force and the pain.',
    'Serving international distribution: Foley is the core of the M&E (music and effects) track, keeping the effects intact when dialogue is dubbed into other languages.',
  ],
  whenToUse: [
    'Almost every professional feature film and television drama, because production sound is rarely detailed enough.',
    'Scenes where dialogue has been replaced with ADR: once production sound is dropped, all the accompanying effects must be redone.',
    'Close-ups of hands, objects and details that need close, clear, clean sound.',
    'Animation and effects-heavy films, where there is no real sound from set at all.',
    'Films that need an M&E for international markets.',
  ],
  howTo: [
    'After picture lock, the Foley supervisor watches the film with the director and supervising sound editor to build a cue list: every character, every stretch of footsteps, every prop to be performed, by timecode.',
    'Prepare the Foley stage: a floor with pits holding gravel, sand, dirt and dry leaves, along with wood, tile, concrete and metal surfaces; a closet of every kind of shoe and a prop store. The room must be very quiet and acoustically dead.',
    'Record footsteps (feet) first: the Foley artist watches the picture and walks in place in time with the actor, changing shoes and surfaces for each character. Each main character usually gets a separate track.',
    'Record the cloth layer (cloth, moves): rubbing and crumpling different fabrics near the mic to create continuous movement sound for the whole scene, even when a character barely shifts.',
    'Record props (props, specifics): cups and dishes, keys, papers, doors, weapons, body impacts. Props do not need to resemble the real object, only to sound right: snapping celery for breaking bones, slapping a leather glove for a punch.',
    'The Foley mixer records with a shotgun or condenser mic about 0.5–1.5 m from the source at 24-bit/48 kHz, changing mic distance to match the perspective of each shot size. The Foley editor then syncs each sound to the frame and cleans it up.',
    'In the mix, sit Foley under dialogue and music, adding reverb and EQ matched to the scene’s space so the effects do not sound pasted onto the picture. Check the M&E: every action must have sound once dialogue is pulled out.',
    'On a budget: a corner of a room lined with blankets, a few boards, a tray of gravel, a bag of cornstarch for footsteps in snow, a shotgun mic and plenty of patience are enough to do Foley for a short film.',
  ],
  pitfalls: [
    'Foley too loud or too clean for the space: footsteps sound like a studio rather than a street. Add space, lower the level, filter for distance.',
    'Sync off by a few frames: footsteps or impacts out of sync with picture are immediately obvious. Sync each sound to the frame during Foley editing.',
    'Using the same pair of shoes for every character makes them all sound alike. Choose shoes and a gait for each person.',
    'Leaving out the cloth layer: without fabric sounds a scene feels empty and fake even when the footsteps are complete.',
    'Forgetting the M&E: when dialogue is pulled out for dubbing, the small sounds buried in production sound disappear with it.',
  ],
  specs: [
    { label: 'Three Foley layers', value: 'Footsteps, cloth, props' },
    { label: 'Mic distance', value: 'About 0.5–1.5 m, depending on shot size' },
    { label: 'Foley stage crew', value: '1–2 Foley artists, 1 Foley mixer, Foley editor' },
    { label: 'Recording format', value: 'WAV 24-bit, 48 kHz, one track per character' },
    { label: 'Deliverable', value: 'Foley stem, included in the international M&E' },
  ],
  variants: [
    {
      name: 'Footsteps (feet)',
      text: 'The most important and labor-intensive layer. Each character has their own shoes, surface, weight and gait, performed step by step to picture.',
    },
    {
      name: 'Cloth',
      text: 'Fabric rubbing with body movement. Usually recorded in one pass for the whole scene, creating a living bed the audience is not consciously aware of.',
    },
    {
      name: 'Props',
      text: 'The sounds of objects characters hold, touch and throw: keys, cups, guns, paper. Studio props often differ from the real object but sound more convincing.',
    },
    {
      name: 'Exaggerated Foley',
      text: 'Sounds made louder, richer and clearer than in real life for dramatic or comic effect, like the punches in Hong Kong martial arts films or the objects in Jacques Tati’s films.',
    },
  ],
  examples: [
    {
      film: 'Playtime',
      year: 1967,
      director: 'Jacques Tati',
      scene:
        'Monsieur Hulot waits in the glass lobby of an office building. Monsieur Giffard, the man Hulot needs to see, approaches from the end of a long corridor, his shoes clicking steadily on and on as if forever; the upholstered chair lets out a hiss when Hulot sits down and then slowly puffs back up.',
      why: 'Tati built the sound in post and exaggerated small noises to mock a cold modern world. Foley here does not just make the scene more real, it is the very source of the comedy, turning objects into characters.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      director: 'Sergio Leone',
      scene:
        'The opening: three gunmen wait for a train at a deserted station. For nearly ten minutes there is no score and almost no dialogue: a creaking windmill, water dripping steadily onto a hat brim, a fly buzzing around a face, knuckles cracking.',
      why: 'As was customary in Italian cinema at the time, the film did not record sync sound, and the soundtrack was rebuilt in post. The small sounds are magnified and isolated, stretching the wait until it is suffocating and turning the silence of the West into a piece of musique concrète.',
    },
    {
      film: 'Monty Python and the Holy Grail',
      year: 1975,
      director: 'Terry Gilliam, Terry Jones',
      scene:
        'King Arthur “rides” across the English countryside without any horse: his servant Patsy runs behind him, banging two coconut halves together to make the sound of hooves. A castle guard even questions them about where they got the coconuts.',
      why: 'The joke works because the audience knows coconut shells are the classic hoofbeat trick of radio drama and the Foley stage. The film drags the studio’s tools out in front of the camera, turning them into a joke about cinema’s artifice.',
    },
    {
      film: 'Raging Bull',
      year: 1980,
      director: 'Martin Scorsese',
      craft: 'Sound: Frank Warner',
      scene: 'Jake LaMotta’s fights in the ring: every punch lands heavy, wet and distorted, mixed with the crowd and popping camera flashes, and at times the sound almost cuts out completely.',
      why: 'Frank Warner blended many different materials, including animal sounds, so that each punch sounds like a physical collision rather than a sporting blow, and kept his methods secret. The sound turns the ring into the place where Jake punishes himself.',
    },
    {
      film: 'Berberian Sound Studio',
      year: 2012,
      director: 'Peter Strickland',
      scene:
        'Gilderoy, a British sound engineer, goes to Italy to do post-production on a giallo horror film. In the studio, Foley artists stab, chop and twist all kinds of fruit and vegetables to create the sounds of killings synced to images the audience never gets to see.',
      why: 'The film takes Foley work itself as its subject: violence exists only through the sound of smashed vegetables, and the separation of sound from image gradually erodes the character’s mind. It shows that Foley can create real horror from the most harmless objects.',
    },
  ],
  history:
    'Before sound film, radio drama in the 1920s already had people creating effects live in the studio with coconut shells, cellophane and fake doors. When sound film arrived, microphones on set mainly served dialogue and often failed to pick up small sounds. Jack Foley (1891–1967), working at Universal, helped add sound to Show Boat (1929), a film shot silent and converted into a part-talkie. He and his colleagues watched the film projected on a screen and performed the effects live, recording them in a single pass onto one sound track.\n\nThe studios adopted the method and the name Foley gradually became the general term for the craft. From the 1950s, magnetic tape made recording and editing effects much easier. Postwar Italian cinema, which shot without sync sound, rebuilt the entire soundtrack in post, and Foley became indispensable. International distribution with an M&E for dubbing further strengthened the craft’s role.\n\nMultitrack recording from the 1970s, and then digital workstations such as Pro Tools from the 1990s, made it possible to separate every character and every prop onto its own track and sync to the frame. The Foley artist credit appeared more and more often. Today, despite huge sound effects libraries, almost all professional features still do Foley with real people, because no library can precisely match every footstep of a particular actor.',
  milestones: [
    { year: '1920s', text: 'Radio drama uses live sound effects performers in the studio, the forerunner of the Foley craft.' },
    { year: '1929', text: 'Jack Foley and his colleagues perform effects in sync with picture for Universal’s Show Boat.' },
    { year: '1950s', text: 'Magnetic tape allows flexible recording and editing of effects; Italian cinema builds its entire soundtracks in post.' },
    { year: '1967', text: 'Jacques Tati’s Playtime shows that performed, exaggerated effects can be comic material and a style.' },
    { year: '1990s', text: 'Digital audio workstations allow each Foley sound to be synced to the frame and split across dozens of tracks.' },
  ],
  artistry:
    'Foley is the most handcrafted art of post-production: no software can replace a person performing footsteps with exactly the weight, rhythm and emotion of the character. A good Foley artist does not merely imitate sounds but performs them, reading whether a character is hurried, afraid or drunk from how they set down their feet. The reward of the craft is invisibility: when Foley is good, the audience never knows that the sound of that jacket was made by someone else, in another room, months later.\n\nThe limit of Foley is the risk of overdoing it: loud, clean effects that sound the same from film to film create a standardized cinematic sound, far from real life. Some filmmakers pursue raw production sound, like the [[dogme-95|Dogme 95]] films, precisely to escape that polish. But the films of Tati, Leone and Scorsese show that Foley is not only a technique of reproduction but can be a style: effects exaggerated and stylized to say what the images do not.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 3 },
  moods: ['realism', 'intimacy', 'tension', 'comedy'],
  related: [
    { id: 'diegetic-sound', note: 'Foley creates most of the diegetic effects that audiences believe were recorded on location.' },
    { id: 'offscreen-sound', note: 'Footsteps and doors outside the frame are often made with Foley and placed in space during the mix.' },
    { id: 'silence', note: 'In a quiet scene, a few small Foley sounds such as breathing or cloth become the focal point of the sound.' },
    { id: 'insert-shot', note: 'Close-ups of objects need close, clear Foley matched to every movement of the hands.' },
    { id: 'slow-motion', note: 'Slow-motion footage has no real sound to go with it, so it almost always needs Foley or dedicated sound design.' },
  ],
  references: [
    { title: 'The Foley Grail: The Art of Performing Sound for Film, Games, and Animation', author: 'Vanessa Theme Ament', year: 2009, kind: 'book' },
    { title: 'Sound Design: The Expressive Power of Music, Voice, and Sound Effects in Cinema', author: 'David Sonnenschein', year: 2001, kind: 'book' },
    { title: 'Foley (filmmaking)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Foley_(filmmaking)' },
  ],
} satisfies Technique;
