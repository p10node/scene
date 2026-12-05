import type { Technique } from '../../../types';

export default {
  id: 'double-dolly-shot',
  category: 'movement',
  name: 'Double Dolly Shot',
  nameVi: 'Cú máy hai dolly',
  aliases: ['Double dolly', 'Spike Lee shot', 'Floating shot'],
  tagline: 'The character drifts forward without seeming to take a step, while the street glides past behind them as if in a dream.',
  definition:
    'A double dolly shot is a move in which both the camera and the actor are placed on dollies, either sharing a single dolly or on two dollies running in parallel on track. As the dolly moves, the actor stands still on the platform but travels through space at the same speed as the camera: they keep the same position and shot size in the frame while the setting and the people around them slide by behind. The character seems to glide, carried along rather than walking on their own feet.\n\nThe technique is so closely tied to [[spike-lee|Spike Lee]] that it is often called the “Spike Lee shot”. Unlike an ordinary [[follow-shot]] or [[tracking-shot]], where the actor walks and the body bobs with each step, the double dolly erases the stride and creates an unnatural movement. Unlike the [[snorricam]], the camera is not mounted on the actor, so the frame stays smooth and stable, but the sense of the character being detached from the world is similar.',
  purpose: [
    'Express a state of detachment: the character drifts through the world as if they no longer belong to it, because of shock, rapture or being swept along by fate.',
    "Externalize destiny: the movement is not the character's own decision, as if they were being pulled toward something unavoidable.",
    'Break realism deliberately: the conspicuous effect reminds the audience that this is cinema, a statement by the author.',
    'Mark a moment of transformation: placed at an emotional turning point, when the character crosses into a new state.',
  ],
  whenToUse: [
    'A character has just received shattering news and walks in a daze.',
    'A character is heading toward a fateful end that they know about or sense.',
    'Moments of rapture, drug highs or other unusual mental states.',
    "Use it sparingly, at key moments; outside Spike Lee's films it is easily read as a quotation.",
  ],
  howTo: [
    "Lay 10–30 m of dolly track along the character's path, on level ground for smooth movement.",
    'Single-dolly option: camera and actor on one large platform, with the actor standing at the front. Two-dolly option: two dollies side by side or in tandem, pushed at the same speed.',
    'Secure the actor safely: a standing platform with an out-of-frame handrail or a hip harness; frame from the chest or waist up to hide the platform and the feet.',
    'Use a 25–50mm lens at 1.5–3 m; choose a location with passersby or plenty of detail so the background movement reads clearly.',
    'Direct the actor: keep the lower body still but perform with the face and upper body; the character usually looks straight ahead.',
    "Have extras walk at a normal pace, in the same or opposite direction, to highlight the strangeness of the character's movement.",
    'The budget option: a wheelchair, a hand truck or a large skateboard carrying both the operator and the actor, pulled by hand over a smooth road surface.',
  ],
  pitfalls: [
    "The dolly platform or the actor's feet showing in the frame makes the effect clumsy; always check the bottom edge of the frame.",
    'Using it without an emotional reason: the effect is so eye-catching that in the wrong place it easily becomes comic.',
    'The actor swaying or losing balance as the dolly accelerates; accelerate and brake very gently.',
    "Repeating it out of habit: even with Spike Lee's films, critics sometimes complain that the technique is used as a mere signature.",
  ],
  specs: [
    { label: 'Equipment', value: 'One large-platform dolly or two speed-matched dollies, straight track' },
    { label: 'Track length', value: '10–30 m' },
    { label: 'Lens', value: '25–50mm' },
    { label: 'Framing', value: 'From the chest or waist up to hide the platform' },
    { label: 'Crew', value: '1–2 dolly grips, camera operator, focus puller' },
  ],
  variants: [
    {
      name: 'Single dolly',
      text: 'Camera and actor share one platform, with perfectly synchronized movement; the easiest to control.',
    },
    {
      name: 'Two dollies',
      text: 'Camera and actor on separate dollies, allowing the distance or angle between them to change during the move.',
    },
    {
      name: 'Drifting through a crowd',
      text: 'The character drifts forward while the people around them walk normally, emphasizing detachment from the world.',
    },
    {
      name: 'Several characters drifting together',
      text: 'Two or more actors stand on the platform and drift together in one frame, like the pair of characters at the end of BlacKkKlansman.',
    },
  ],
  examples: [
    {
      film: 'Malcolm X',
      year: 1992,
      director: 'Spike Lee',
      craft: 'Cinematography: Ernest Dickerson',
      scene:
        "On his last day, Malcolm is on his way to the Audubon Ballroom, where he will be assassinated. He drifts along a New York sidewalk, his face calm, while Sam Cooke's “A Change Is Gonna Come” plays.",
      why: "The shot turns a sense of destiny into movement: Malcolm does not walk but is carried toward the death he has foreseen. It is the most frequently cited double dolly shot of Spike Lee's career.",
    },
    {
      film: '25th Hour',
      year: 2002,
      director: 'Spike Lee',
      craft: 'Cinematography: Rodrigo Prieto',
      scene:
        'On the last night before Monty goes to prison, three double dolly shots follow one another: Jacob (Philip Seymour Hoffman), his student Mary (Anna Paquin) and Monty (Edward Norton, shot from behind) each drift along in turn as if swept away.',
      why: 'Each character is on the threshold of a bad decision or a loss. The three consecutive shots turn the farewell night into a sleepwalking state where no one is truly in control of their own steps.',
    },
    {
      film: 'Inside Man',
      year: 2006,
      director: 'Spike Lee',
      craft: 'Cinematography: Matthew Libatique',
      scene: 'After Dalton Russell appears to have killed a hostage, Detective Keith Frazier (Denzel Washington) drifts forward in panic and fury, the frame locked on his face.',
      why: "In the middle of a commercial heist movie, the shot abruptly takes the audience into Frazier's inner state: his anger seems to lift him off the ground and push him forward.",
    },
    {
      film: 'BlacKkKlansman',
      year: 2018,
      director: 'Spike Lee',
      craft: 'Cinematography: Chayse Irvin',
      scene:
        'Ron Stallworth and Patrice hear a knock at the door of the apartment. They draw their guns and drift together down the hallway toward the window, where they see a burning cross among hooded KKK figures.',
      why: 'A story that seemed closed is suddenly dragged back by history. The double dolly carries the two characters toward a threat that never goes away, leading into the ending made of news footage.',
    },
  ],
  history:
    "It is unclear who first put an actor on a dolly together with the camera; shots of actors standing on a sliding platform to create a gliding effect may have appeared here and there earlier. But it was Spike Lee and cinematographer Ernest Dickerson who turned it into an auteur signature, starting with Mo' Better Blues (1990). In that first shot Lee himself, playing Giant, still bobs his shoulders up and down as if walking, something he later dismissed as show-offy student-film stuff and dropped, keeping the character more or less still so the floating sensation would be complete.\n\nSince then most of Lee's films have included at least one double dolly shot: Jungle Fever (1991), Malcolm X (1992), Crooklyn (1994), He Got Game (1998), Summer of Sam (1999), Bamboozled (2000), 25th Hour (2002), Inside Man (2006), Red Hook Summer (2012), BlacKkKlansman (2018), Da 5 Bloods (2020). Lee has worked with many different cinematographers, from Dickerson to Rodrigo Prieto, Matthew Libatique and Chayse Irvin, but the principle of the shot has not changed.\n\nBecause it is so tied to one filmmaker, the double dolly is rarely used elsewhere without being seen as a quotation of Spike Lee. It has become a standard example in film classes of how a simple, cheap technique can become a personal signature when used consistently and with intent.",
  milestones: [
    { year: '1990', text: "Mo' Better Blues: Spike Lee and Ernest Dickerson use the double dolly for the first time." },
    { year: '1992', text: 'Malcolm X: the drift on the way to the Audubon Ballroom becomes the most famous double dolly shot.' },
    { year: '2002', text: "25th Hour uses three consecutive double dolly shots on Monty's last night." },
    { year: '2006', text: 'Inside Man brings the technique into a major commercial film with Denzel Washington.' },
    { year: '2018', text: 'BlacKkKlansman closes with a double dolly shot of Ron and Patrice.' },
  ],
  artistry:
    "The double dolly is a rare technique defined by an auteur rather than by a genre or a period. In Spike Lee's hands it is not merely an effect but a way of saying that there are moments when characters are no longer in control of their bodies: Malcolm carried toward death, Frazier lifted off the ground by rage, Ron and Patrice pulled toward the window by history. Its conspicuousness, the character visibly not walking, is intentional: it breaks realism exactly when emotion exceeds reality.\n\nCritics are divided over the technique. Admirers consider it one of the most distinctive visual signatures in contemporary American cinema; detractors argue that Lee sometimes uses it out of habit, in scenes that lack the weight for it, making the effect clumsy or comic. The lesson goes beyond Spike Lee: a cheap and simple technique can become a personal voice if it is tied to a consistent way of seeing characters.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 1, cost: 2 },
  moods: ['dreamlike', 'subjectivity', 'isolation', 'dread'],
  related: [
    { id: 'tracking-shot', note: 'An ordinary dolly on track, with the actor walking; the double dolly puts the actor on the platform too.' },
    { id: 'follow-shot', note: 'Both keep the character stable in the frame while moving, but the follow shot keeps the natural rhythm of walking.' },
    { id: 'snorricam', note: 'Also locks the character in the frame while the world drifts by, but by mounting the camera on the body and with shake.' },
    { id: 'dolly-in', note: 'The dolly part of the technique; in a double dolly the distance between camera and character stays constant.' },
    { id: 'dolly-zoom', note: 'Another “physically wrong” effect used to externalize an inner shock.' },
  ],
  references: [
    { title: 'Spike Lee', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Spike_Lee' },
    { title: 'Camera dolly', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Camera_dolly' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
  ],
} satisfies Technique;
