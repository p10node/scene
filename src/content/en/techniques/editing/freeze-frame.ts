import type { Technique } from '../../../types';

export default {
  id: 'freeze-frame',
  category: 'editing',
  name: 'Freeze Frame',
  nameVi: 'Dừng hình',
  aliases: ['Freeze-frame shot', 'Hold frame', 'Stop frame', 'Arrêt sur image'],
  tagline: 'Motion stops abruptly, a character freezes mid-stride, and the film turns that moment into a photograph no one forgets.',
  definition:
    "A freeze frame is an effect that brings the motion on screen to a complete stop: a single frame is repeated continuously for several seconds while the film keeps running, and sound, music or narration may carry on. In the film era, the lab printed the same frame over and over on the optical printer; today the editing software simply holds a frame (hold frame).\n\nUnlike [[slow-motion|slow motion]], which stretches movement but still lets it happen, a freeze frame severs the flow of time in the film's world. Unlike inserting a still photograph, a freeze frame comes out of the running shot itself, so the audience clearly feels the interruption. It can end a film, introduce a character with an on-screen name, or punctuate a moment mid-scene before the image runs on.",
  purpose: [
    "Immortalizing a moment: the frozen image becomes the character's final portrait, staying in the audience's memory longer than any moving scene.",
    "Ending without ending: a freeze frame at the close of a film leaves the character's fate suspended, so the audience knows what is coming but does not have to witness it.",
    'Giving the narrator the power to stop time: in a narrated film, a freeze frame works like a pointing finger, “here, this person, this moment,” to introduce or comment.',
    'Creating a space for reflection: when motion stops, the audience steps out of the flow of events and sees the moment as a meaningful image.',
    'Generating comedy or accenting rhythm: freezing at the exact moment of an exaggerated expression or a pratfall turns it into a comic beat.',
  ],
  whenToUse: [
    "Ending a film when the character's fate is clear but you do not want to show it.",
    'Introducing an ensemble with narration and on-screen names in a film with a strong narrative voice.',
    'A turning point that the narrator needs to comment on before the story continues.',
    'Films with a memoir or memory quality, where a moment is looked back on like an old photograph.',
    'Avoid using it as an ending just because you do not know how to end: the closing freeze frame becomes a cliché without a truly striking image.',
  ],
  howTo: [
    'Think about the frozen frame while shooting: if you plan to freeze, give the shot a clearly expressive moment and a composition that can stand on its own as a still photograph.',
    'For moments of strong movement, shoot with a narrow shutter angle (90–180 degrees, or narrower) so the frozen frame is not blurred.',
    'In the edit, step frame by frame around the moment and choose the frame with the best expression and sharpness; being off by 1–2 frames can completely change the meaning of a face.',
    'Create a hold frame (Frame Hold in Premiere, Freeze Frame in Resolve) and decide its duration: 1–2 seconds for an accent, 3–6 seconds for a character introduction with an on-screen name, and through the end of the credits if it closes the film.',
    'Handle the transition: an instant hard freeze for shock; or slow down over a few frames before stopping (a speed ramp) for a softer feel.',
    'Treat the frozen image if needed: a slow push in on the subject, a shift to sepia or black and white, added film grain so the image reads as a photograph.',
    "Design the sound: letting the sounds of the film's world continue under the frozen image creates unease; cutting all sound and keeping only music or narration creates a pause.",
  ],
  pitfalls: [
    "The frozen frame has motion blur or the character's eyes are half closed; pick another frame or reshoot with a narrower shutter.",
    'The frozen image suddenly looks flat and dead because it has lost the moving grain; lay a layer of animated grain over it so the image still breathes.',
    "Using freeze-frame character introductions too often keeps interrupting the film's rhythm; limit them to the main characters or bundle them into an opening sequence.",
    'Ending a film on a freeze frame when the moment lacks enough weight: the audience feels the film has been cut short rather than left suspended.',
  ],
  specs: [
    { label: 'Hold duration', value: '1–2 seconds (accent), 3–6 seconds (introduction), longer to end a film' },
    { label: 'Shutter when shooting', value: '90–180 degrees so the frozen frame is sharp enough' },
    { label: 'Post-production', value: 'Frame Hold (Premiere), Freeze Frame (Resolve)' },
    { label: 'Film era', value: 'One frame printed repeatedly on the optical printer, 24 times for every second' },
  ],
  variants: [
    {
      name: 'Ending freeze frame',
      text: "The final image freezes and holds until the credits roll or the screen goes dark. It leaves the character's fate suspended, in the manner of The 400 Blows and Butch Cassidy and the Sundance Kid.",
    },
    {
      name: 'Introductory freeze frame',
      text: 'The image freezes on a character with an on-screen name or narration, then runs on. Common in crime films and comedies with a strong narrative voice, such as Trainspotting.',
    },
    {
      name: 'Mid-scene freeze',
      text: 'The image freezes for a beat so the narrator can comment, then continues, as in Goodfellas. It turns the narrator into the person controlling the reel.',
    },
    {
      name: 'Freeze frame with transformation',
      text: 'The image freezes and is then enlarged, shifted to sepia or faded to white, making clear that the moment has become memory or legend.',
    },
  ],
  examples: [
    {
      film: "It's a Wonderful Life",
      year: 1946,
      director: 'Frank Capra',
      scene:
        "The angels review George Bailey's life to prepare Clarence for his descent to Earth. When the adult George first appears, the image freezes on his face so Clarence can take a good look at the man he is about to save.",
      why: 'The freeze frame is explained within the story itself: the angels are the viewers and have the power to stop the film. The device makes the audience their accomplices, studying a human being together before the main story begins.',
    },
    {
      film: 'The 400 Blows',
      year: 1959,
      director: 'François Truffaut',
      craft: 'Editing: Marie-Josèphe Yoyotte',
      scene:
        "Antoine escapes from the reform school and runs without stopping across the countryside to the sea, which he has never seen. He wades to the water's edge, turns to look straight into the camera, and the image freezes, zooming in slowly on his face.",
      why: "One of the most famous freeze frames in film history does not answer the question of where Antoine will go. It holds him forever on the threshold between freedom and dead end, and his direct look into the camera makes that question the audience's own.",
    },
    {
      film: 'Charulata',
      year: 1964,
      director: 'Satyajit Ray',
      scene:
        'The final scene: after the marriage has cracked, Bhupati returns home; he and Charu reach out their hands toward each other. Just before the hands touch, the image freezes into a series of still frames.',
      why: 'Ray does not let the hands touch: the marriage is suspended at a moment when it might be mended or might never be. The freeze frame turns the ending into a question for the audience to take home.',
    },
    {
      film: 'Butch Cassidy and the Sundance Kid',
      year: 1969,
      director: 'George Roy Hill',
      scene:
        'Surrounded by the army in Bolivia, the two wounded outlaws burst out of their hiding place, guns in hand. The image freezes just as they charge out and gradually shifts to sepia brown, while the gunfire keeps ringing out.',
      why: 'The audience knows they will die but does not have to watch them fall. The freeze frame holds the two characters in a legendary pose, and the sepia tone wraps them in an old photograph of a West that has closed.',
    },
    {
      film: 'Gallipoli',
      year: 1981,
      director: 'Peter Weir',
      scene: 'Archy, the young sprinter, receives the order to charge out of the trench. He runs toward the machine guns, and the image freezes just as his body jerks backward from the bullets.',
      why: "The film ends on an image that is at once a death and a sprint that will never reach the finish line, tying back to the character's athletic dream. Many viewers are reminded of Robert Capa's famous photograph of a falling soldier.",
    },
    {
      film: 'Goodfellas',
      year: 1990,
      director: 'Martin Scorsese',
      craft: 'Editing: Thelma Schoonmaker',
      scene:
        'The opening: Henry stands looking at the car trunk where Tommy and Jimmy have just finished off a man, then slams the trunk shut. The image freezes on his face as the narration begins: as far back as he can remember, he always wanted to be a gangster.',
      why: 'The freeze frame hands the storytelling to Henry: he stops the story as if pausing a tape to explain himself to the audience. Throughout the film, freeze frames are the accents of his narration, turning violence into a memory with commentary.',
    },
    {
      film: 'City of God',
      year: 2002,
      director: 'Fernando Meirelles, Kátia Lund',
      craft: 'Cinematography: César Charlone; Editing: Daniel Rezende',
      scene:
        "Rocket, a boy growing up in the Cidade de Deus favela in Rio de Janeiro, dreams of becoming a photographer. Many moments freeze with the sound of a camera shutter, as when Rocket photographs Li'l Zé's gang, and in the finale, when he photographs the police taking money from Li'l Zé, and then Li'l Zé's own body.",
      why: "Each freeze frame is a picture Rocket has just taken: the frozen image coincides with the narrator's view through the lens. The device ties the narrative voice to the camera, the one thing that gives Rocket a way out of the cycle of violence his friends cannot escape.",
    },
  ],
  history:
    "The freeze frame was a lab technique before it was a storytelling one. To keep the screen still while the projector kept running, the optical printer had to print the same frame twenty-four times for every second of frozen image. Hitchcock's Champagne (1928) is often cited as one of the earliest known examples; Frank Capra's It's a Wonderful Life (1946) is a famous example from the classical era, in which the angels in the story themselves “stop the film” to look at George Bailey.\n\nThe moment that turned the freeze frame into language was the ending of The 400 Blows (1959). Truffaut froze on Antoine's face and slowly zoomed in, leaving an open ending that classical cinema rarely dared. The [[french-new-wave|French New Wave]] went on using it as free punctuation: in Jules and Jim (1962), Truffaut repeatedly froze the image on Catherine's face as if photographing her expressions. In India, Satyajit Ray ended Charulata (1964) with a series of freeze frames on two hands about to touch.\n\nFrom the late 1960s to the early 1980s, the closing freeze frame became fashionable: Butch Cassidy and the Sundance Kid (1969), Gallipoli (1981) and many other films ended on a frozen image. In the 1990s, [[martin-scorsese|Martin Scorsese]] and [[thelma-schoonmaker|Thelma Schoonmaker]] in Goodfellas (1990), and then Danny Boyle in Trainspotting (1996), turned the freeze frame into a tool of narrative voice: freezing to introduce, to comment, to let the narration cut in. Television and advertising quickly copied it, to the point that a freeze frame with the line “you're probably wondering how I got here” has become a familiar internet joke.",
  milestones: [
    { year: '1928', text: "Hitchcock's Champagne is often cited as one of the earliest known films with a freeze frame." },
    { year: '1946', text: "It's a Wonderful Life freezes on George Bailey's face, with the device explained within the story." },
    { year: '1959', text: "The 400 Blows ends on a freeze frame of Antoine's face, opening the way for the open endings of modern cinema." },
    { year: '1964', text: "Satyajit Ray's Charulata ends with a series of freeze frames on two hands about to touch." },
    { year: '1969', text: 'Butch Cassidy and the Sundance Kid ends on a freeze frame that shifts to sepia.' },
    { year: '1990', text: "Goodfellas turns the freeze frame into an accent of the narrative voice, tied to the character's narration." },
    { year: '1996', text: 'Trainspotting introduces its characters with freeze frames and on-screen names, a style widely copied.' },
  ],
  artistry:
    'The freeze frame touches the essence of cinema: film is a series of still images creating the illusion of motion, and the freeze frame reverses that illusion, turning the image back into a photograph. That gives it an almost metaphysical weight: it speaks of time, life and death. The ending of The 400 Blows is cited more than any other precisely because it resolves nothing, only holding a question in a gaze.\n\nBut few techniques become clichés as quickly as the closing freeze frame. By the 1980s, it had become the stock ending of television series and teen comedies, complete with upbeat music and rolling credits. The Trainspotting-style freeze-frame introduction also quickly became a formula of crime comedies. The value of the freeze frame lies in the choice of frame: when the moment held is strong enough to stand on its own as a photograph, like Archy in Gallipoli or the car in midair in Thelma & Louise, it transcends the formula.',
  ratings: { difficulty: 1, impact: 4, ubiquity: 3, cost: 1 },
  moods: ['revelation', 'nostalgia', 'melancholy', 'comedy'],
  related: [
    { id: 'slow-motion', note: 'Slow motion stretches movement; the freeze frame is slow motion taken to its limit, when movement stops entirely.' },
    { id: 'step-printing', note: 'Both repeat frames on the optical printer, but step printing repeats each frame to create jerky motion.' },
    { id: 'voice-over', note: 'Modern freeze frames usually come with narration: the narrator stops the story to comment.' },
    { id: 'speed-ramping', note: 'Slowing down gradually before stopping is a softer way into a freeze frame.' },
    { id: 'direct-address', note: 'Many classic freeze frames land exactly when a character looks straight into the camera, as at the end of The 400 Blows.' },
    { id: 'fade', note: 'A closing freeze frame is often followed by a fade to black or to white to close the story completely.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'The Technique of Film Editing', author: 'Karel Reisz, Gavin Millar', kind: 'book' },
    { title: 'Freeze-frame shot', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Freeze-frame_shot' },
  ],
} satisfies Technique;
