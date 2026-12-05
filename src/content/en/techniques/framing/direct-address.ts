import type { Technique } from '../../../types';

export default {
  id: 'direct-address',
  category: 'framing',
  name: 'Direct Address',
  nameVi: 'Phá vỡ bức tường thứ tư',
  aliases: ['Breaking the fourth wall', 'Fourth-wall break', 'Camera look'],
  tagline: 'A character turns to the lens and speaks, or simply looks, straight at the viewer: the invisible wall between film and audience disappears.',
  definition:
    "Direct address, or breaking the fourth wall, is the moment a character looks straight into the lens and acknowledges the audience's presence: speaking to them, commenting, explaining, threatening, or simply looking at them in silence. In the frame, the actor's gaze lands exactly on the center of the lens, so on screen the character seems to look into the eyes of each viewer. The effect is powerful precisely because conventional narrative film forbids actors from looking into the camera.\n\nDirect address differs from [[voice-over]]: a voice-over narrator is not present in the frame while speaking, whereas direct address is a character inside the scene turning to talk to us. It also differs from the [[point-of-view|point-of-view shot]], where a character looks into the lens because the lens is standing in for another character; in direct address, the one being looked at is the audience itself.",
  purpose: [
    "Complicity: the character pulls the audience onto their side, sharing secrets and joking behind the other characters' backs.",
    "Critical distance: in the spirit of Bertolt Brecht's theater, acknowledging the audience is a reminder that this is a constructed work, forcing viewers to think rather than become absorbed.",
    'Comedy: a helpless look into the camera after an ironic turn of events is one of the most classic comic beats.',
    'Intimacy and confession: a face speaking straight to us as if to the only friend it can trust.',
    'Pressure and accusation: a direct gaze turns the audience into someone under interrogation, an accomplice or a target.',
  ],
  whenToUse: [
    'Films narrated by the protagonist that need to guide the audience through a complex or questionable story.',
    'Comedy, especially when one sane character stands in the middle of an absurd world.',
    'Moments that force the audience to reconsider their role as spectators, such as before or during violence.',
    'Open endings: a look into the camera leaves the audience with a question instead of an answer.',
    'Avoid it when the film is building continuous immersion and has not set up a fourth-wall convention beforehand; one stray break will jolt the audience out of the story.',
  ],
  howTo: [
    'Establish the convention early: if the film will break the wall several times, do it within the first ten minutes so the audience accepts the rules.',
    'Have the actor look at the exact center of the lens, not the edge of the matte box or the operator. Stick a small mark right beside the front element, or use a beam-splitter device such as a teleprompter or Interrotron so they look at a face while still hitting the lens.',
    'A 32–50mm lens (Super 35), the camera at eye level and 1–2 m from the actor give a natural conversational feel; a wide lens close to the face makes the speech overbearing or comic.',
    'Direct dialogue needs its own rhythm: the actor speaks as if to a specific person, with pauses as if waiting for a reply, not like a stage monologue.',
    'Decide how to enter and exit: the character turns from the scene to the camera within the shot, or the film cuts to a separate frontal frame. A dolly or tracking shot following the character as they walk and talk keeps the energy up.',
    'Low-budget option: a locked-off camera, the actor speaking straight into the lens, intercut with the story scenes; this is enough for short films and talking-head documentaries.',
  ],
  pitfalls: [
    'A gaze a few degrees off the center of the lens makes viewers feel the character is looking over their shoulder, and the effect is lost entirely.',
    'Using it to explain what the images have already shown: breaking the wall just to explain makes the film heavy-handed.',
    'Breaking the wall a single time without setup leaves the audience unsure whether it is intentional or a mistake.',
    'Overplaying the wit: winking at the audience too often drains the story of weight and turns the character into a show host.',
  ],
  specs: [
    { label: 'Eyeline', value: 'Exact center of the lens' },
    { label: 'Lens', value: '32–50mm for conversation; a wide lens close to the face to overwhelm' },
    { label: 'Distance', value: '1–2 m, camera at eye level' },
    { label: 'Support tools', value: 'Eyeline mark on the lens, teleprompter or Interrotron' },
  ],
  variants: [
    {
      name: 'Spoken address',
      text: 'The character speaks full sentences to the audience, like a narrator present inside the scene. The approach of Annie Hall or The Wolf of Wall Street.',
    },
    {
      name: 'Silent look',
      text: 'No words, just a look into the camera, usually at the end of a scene or the end of a film, leaving the viewer with a question.',
    },
    {
      name: 'Aside',
      text: 'A short line tossed to the audience mid-scene, inherited from the theatrical aside. Common in comedy.',
    },
    {
      name: 'Mock documentary interview',
      text: 'The character sits and talks to the camera as in a documentary (a talking head), the convention of mockumentary film and television.',
    },
    {
      name: 'Breaking the wall through the medium',
      text: 'The character does not just look at the audience but intervenes in the film itself: rewinding it, commenting on the story structure, as in Funny Games.',
    },
  ],
  examples: [
    {
      film: 'The Great Train Robbery',
      year: 1903,
      director: 'Edwin S. Porter',
      scene: 'A standalone shot that exhibitors could place at the beginning or end of the film: an outlaw (Justus D. Barnes) in medium close-up points his gun straight into the lens and fires.',
      why: 'The shot belongs to no story; it exists to make the audience jump. It is a defining example of early cinema, when looking at and acting directly on the viewer was still perfectly normal.',
    },
    {
      film: 'The 400 Blows',
      year: 1959,
      director: 'François Truffaut',
      craft: 'Cinematography: Henri Decaë',
      scene: "Antoine escapes from the reform school and runs all the way to the seashore. He wades to the water's edge, turns to look straight into the camera, and the image freezes.",
      why: 'The wordless look hands the audience a question the film does not answer: where will this boy go now? The freeze frame turns that look into an interrogation that lasts forever.',
    },
    {
      film: 'Annie Hall',
      year: 1977,
      director: 'Woody Allen',
      craft: 'Cinematography: Gordon Willis',
      scene:
        'The film opens with Alvy Singer standing against a plain backdrop, talking directly to the audience about aging and his recently failed relationship. Later, waiting in line at a movie theater, he turns to complain to the audience about the man behind him.',
      why: "Spoken address turns the film into a confession that admits it is a subjective, biased recollection. The audience is invited to be the listener, and also Alvy's judge.",
    },
    {
      film: 'Do the Right Thing',
      year: 1989,
      director: 'Spike Lee',
      craft: 'Cinematography: Ernest Dickerson',
      scene:
        'Midway through the film, a string of characters from different communities take turns looking straight into the lens and spewing racial slurs at other groups, until radio DJ Señor Love Daddy calls for it to stop.',
      why: 'The audience is not allowed to stand aside: every hateful line is aimed squarely at the viewer. Spike Lee uses the fourth-wall break as a social mirror, forcing the audience to recognize prejudices so familiar they have become reflexes.',
    },
    {
      film: 'Funny Games',
      year: 1997,
      director: 'Michael Haneke',
      craft: 'Cinematography: Jürgen Jürges',
      scene:
        'Paul, one of the two men torturing a small family, repeatedly turns to wink at and question the audience. When the wife grabs the shotgun and kills his partner, Paul picks up a remote control and rewinds the film itself.',
      why: 'Haneke turns breaking the wall into an indictment: the audience is singled out as the accomplice who wants the violence to continue. The rewind also strips away the catharsis that genre films usually promise.',
    },
    {
      film: 'The Wolf of Wall Street',
      year: 2013,
      director: 'Martin Scorsese',
      craft: 'Cinematography: Rodrigo Prieto',
      scene: "Jordan Belfort walks across the trading floor while talking to the audience, begins explaining an IPO, then drops it because he figures the audience doesn't need to understand.",
      why: 'Spoken address places the audience in the position of the people Jordan bewitches: he seduces us just as he seduces investors. That complicity makes the film uncomfortable, exactly as intended.',
    },
  ],
  history:
    'Actors speaking directly to the audience goes back to ancient theater: the chorus in Greek tragedy, the soliloquies and asides of Shakespeare. The idea of the “fourth wall,” the invisible wall separating stage from auditorium, is usually associated with Denis Diderot in the eighteenth century and became the foundation of nineteenth-century realist theater.\n\nEarly cinema, what scholar Tom Gunning called the “cinema of attractions,” had no qualms about looking into the camera: performers bowed and gestured, and the outlaw in The Great Train Robbery (1903) fired straight at the audience. As the continuity storytelling of [[classical-hollywood|classical Hollywood]] took shape, looking into the lens came to be seen as a mistake, with only comedy exempt: Oliver Hardy gazed wearily at the camera, Groucho Marx tossed asides to the audience.\n\nThe 1960s turned breaking the wall into a manifesto. [[french-new-wave|The French New Wave]] used it to shatter illusion: Michel in Breathless (1960) talks to the audience while driving, and [[jean-luc-godard|Godard]] later had characters deliver speeches straight into the camera in a Brechtian spirit. British films such as Tom Jones (1963) and Alfie (1966) used it to create complicity. From Annie Hall (1977) on, direct address became a familiar tool of comedy and narrated films, then spread to television with mockumentary series, House of Cards and Fleabag.',
  milestones: [
    { year: '1903', text: 'The outlaw in The Great Train Robbery aims and fires his gun straight at the audience.' },
    { year: '1930s', text: 'The comedies of Laurel & Hardy and the Marx Brothers keep the camera look alive after narrative film has banned it.' },
    { year: '1959', text: "The 400 Blows ends with Antoine's look into the camera and a freeze frame." },
    { year: '1977', text: "Annie Hall opens with Alvy Singer's monologue delivered straight to the camera." },
    { year: '1989', text: 'Do the Right Thing uses a string of slurs spoken straight into the lens as a social mirror.' },
    { year: '1997', text: 'Funny Games turns breaking the wall into an accusation of the audience, complete with a rewind of the film itself.' },
    { year: '2013', text: 'The Wolf of Wall Street and the American House of Cards bring direct address into the mainstream.' },
  ],
  artistry:
    "Direct address is the weightiest rule-breaking in the grammar of cinema, because the entire classical storytelling system rests on the convention that characters do not know they are being watched. A single look into the lens instantly changes the relationship: the audience is no longer an invisible onlooker but someone being spoken to, invited in or interrogated. Truffaut used it to leave a question behind, [[spike-lee|Spike Lee]] to force the audience to face prejudice, Haneke to indict the very desire to watch violence.\n\nBut that power wears off quickly with repetition. In many recent films and TV series, a character winking at the audience has become a witty habit rather than an event, and spoken address is often used to explain what the script doesn't know how to show. Direct address is most valuable when it changes something in the relationship between the film and the viewer, not merely to make characters look smarter than their own story.",
  ratings: { difficulty: 2, impact: 4, ubiquity: 2, cost: 1 },
  moods: ['intimacy', 'comedy', 'unease', 'subjectivity'],
  related: [
    { id: 'voice-over', note: 'Both speak to the audience, but voice-over is absent from the frame while direct address looks straight at us.' },
    { id: 'point-of-view', note: 'A character looking into the lens in a POV shot is looking at another character; in direct address, at the audience.' },
    { id: 'freeze-frame', note: 'A frequent pairing at the ending: the look into the camera is frozen, as in The 400 Blows.' },
    { id: 'close-up', note: 'The shot size that makes a direct gaze strongest, with the face seemingly right in front of the viewer.' },
    { id: 'mirror-shot', note: 'Speaking to a mirror brings the gaze close to the lens, an indirect form of breaking the wall.' },
    { id: 'profile-shot', note: "The opposite pole: the profile shot avoids the audience's gaze entirely." },
  ],
  references: [
    {
      title: 'The Cinema of Attractions: Early Film, Its Spectator and the Avant-Garde',
      author: 'Tom Gunning',
      year: 1986,
      kind: 'article',
      note: 'The concept of the cinema of attractions, in which performers acknowledge the audience.',
    },
    { title: 'Brecht on Theatre', author: 'Bertolt Brecht, trans. John Willett', year: 1964, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Fourth wall', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Fourth_wall' },
  ],
} satisfies Technique;
