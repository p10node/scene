import type { Person } from '../../types';

export default {
  id: 'martin-scorsese',
  name: 'Martin Scorsese',
  roles: ['director'],
  born: 1942,
  country: 'United States',
  tagline: 'A camera that rushes after characters into their world: a Steadicam through a nightclub kitchen, freeze frames mid-narration, rock music laid over violence.',
  summary:
    "Martin Scorsese grew up in Little Italy, New York, studied film at New York University (NYU) and became one of the central figures of the 1970s [[new-hollywood|New Hollywood]] with Mean Streets (1973) and Taxi Driver (1976). His films are often set in closed worlds he knows well, the Italian neighborhood, the mob, the boxing ring, and revolve around sin, violence and a longing for redemption with a Catholic coloring.\n\nScorsese's style combines the energy of the [[french-new-wave|French New Wave]], the staging of classical Hollywood and the fervor of a film obsessive. His camera rarely stays still: it [[tracking-shot|glides after]] characters, rushes toward faces, looks down on a scene from above. [[voice-over|Voice-over]] narration, freeze frames and existing rock and pop songs serve as parallel layers of storytelling, sometimes in opposition to the image.\n\nHis collaboration of more than fifty years with editor [[thelma-schoonmaker|Thelma Schoonmaker]], unbroken from Raging Bull (1980) to Killers of the Flower Moon (2023), produced a distinctive editing rhythm: fast cutting, leaps forward, then a sudden pause in a long take. Cinematographers Michael Chapman, Michael Ballhaus, Robert Richardson and Rodrigo Prieto each shaped a different period. Beyond filmmaking, he founded The Film Foundation in 1990 to preserve and restore older films.",
  signature: [
    "The Steadicam through the back door: in Goodfellas, Henry leads Karen into the Copacabana nightclub through the kitchen entrance in one continuous shot, down the corridor and through the kitchen to a table set right in front of the stage, showing his power through the camera's route itself.",
    'Freeze frames mid-narration: Goodfellas freezes on Henry as he slams the car trunk in the opening scene, just as the voice-over begins about his childhood dream of being a gangster, and repeats the device at decisive moments.',
    'The camera walking away from the character: in Taxi Driver, when Travis calls Betsy and is turned down, the camera slides off to an empty hallway as if it cannot bear the awkwardness of the scene.',
    "Subjective slow motion: Raging Bull uses slow motion for Jake's jealous gaze at Vickie and for the punches in the ring, stretching and compressing time according to the character's state of mind.",
    'The view from above: Taxi Driver closes the massacre with a shot looking down from the ceiling, gliding slowly across the scene, a camera angle he would repeat in many later films.',
    "Existing songs as commentary: Mean Streets opens with The Ronettes' “Be My Baby”; Goodfellas lays the piano coda of “Layla” over the discovery of the bodies, creating an ironic gap between music and image.",
  ],
  techniques: [
    {
      id: 'steadicam',
      note: 'The Copacabana shot in Goodfellas, operated by Larry McConkey, is one of the most analyzed Steadicam shots.',
    },
    {
      id: 'tracking-shot',
      note: 'The camera glides with characters through bars and corridors, introducing an entire world in a single move, as when Henry greets one gangster after another in the bar in Goodfellas.',
    },
    {
      id: 'freeze-frame',
      note: 'Freezing the image to stress a fateful moment and to let the narration break in, especially in Goodfellas.',
    },
    {
      id: 'voice-over',
      note: 'Narration from multiple narrators in Goodfellas and Casino, sometimes contradicting what the audience sees.',
    },
    {
      id: 'slow-motion',
      note: "Slow motion in Raging Bull and Taxi Driver renders the characters' warped perception, such as the passersby seen through Travis's windshield.",
    },
    {
      id: 'overhead-shot',
      note: 'The shot looking down from the ceiling at the end of Taxi Driver, like a judging gaze from above after the violence.',
    },
    {
      id: 'direct-address',
      note: 'Henry Hill turns to speak directly to the audience in the middle of the courtroom at the end of Goodfellas; Jordan Belfort narrates The Wolf of Wall Street looking into the lens.',
    },
    {
      id: 'snorricam',
      note: "Charlie's drunk scene in Mean Streets mounts the camera on Harvey Keitel's body so the room reels around his face.",
    },
  ],
  keyFilms: [
    {
      film: 'Mean Streets',
      year: 1973,
      note: "Cinematography: Kent Wakeford. Handheld camera, red bar light and existing pop songs; Scorsese's first collaboration with Robert De Niro.",
    },
    {
      film: 'Taxi Driver',
      year: 1976,
      note: "Cinematography: Michael Chapman. New York at night through a cab windshield, slow motion, Bernard Herrmann's score and the overhead shot after the massacre; winner of the Palme d'Or.",
    },
    {
      film: 'Raging Bull',
      year: 1980,
      note: 'Cinematography: Michael Chapman; Editing: Thelma Schoonmaker (Oscar winner). Shot in black and white, with the fights filmed from inside the ring and time stretched out.',
    },
    {
      film: 'Goodfellas',
      year: 1990,
      note: "Cinematography: Michael Ballhaus. The Copacabana Steadicam shot, freeze frames, dual narration and the accelerating cutting of Henry's last day.",
    },
    {
      film: 'The Age of Innocence',
      year: 1993,
      note: 'Cinematography: Michael Ballhaus. 19th-century New York, where violence hides beneath social ritual, with transitions that flood the screen with a single color.',
    },
    {
      film: 'The Departed',
      year: 2006,
      note: 'Cinematography: Michael Ballhaus. A Boston cop and mole thriller that won Scorsese his first Oscar for directing.',
    },
    {
      film: 'Killers of the Flower Moon',
      year: 2023,
      note: 'Cinematography: Rodrigo Prieto. The tragedy of the Osage in 1920s Oklahoma, ending with a radio show in which Scorsese himself appears.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    { title: 'Scorsese on Scorsese', author: 'David Thompson & Ian Christie (eds.)', year: 1989, kind: 'book' },
    { title: 'Conversations with Scorsese', author: 'Richard Schickel', year: 2011, kind: 'book' },
    {
      title: 'Easy Riders, Raging Bulls',
      author: 'Peter Biskind',
      year: 1998,
      kind: 'book',
      note: 'A history of the New Hollywood generation in which Scorsese is a central figure.',
    },
    { title: 'Martin Scorsese', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Martin_Scorsese' },
  ],
} satisfies Person;
