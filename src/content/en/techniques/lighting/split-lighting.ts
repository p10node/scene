import type { Technique } from '../../../types';

export default {
  id: 'split-lighting',
  category: 'lighting',
  name: 'Split Lighting',
  nameVi: 'Ánh sáng chia đôi',
  aliases: ['Side lighting', 'Half lighting', 'Hatchet lighting'],
  tagline: 'A single light placed at 90° splits the face in two: one half clearly lit, the other sunk in darkness.',
  definition:
    "Split lighting is a portrait lighting style in which the key light sits to the side of the subject, about 90° off the camera axis, at face height or slightly above. The light falls on only half of the face; the boundary runs down the bridge of the nose, and the other half lies in shadow. Without fill, the dark half goes almost black, with only a touch of light at the edge of the eye or the rim of the ear.\n\nIt is the end point of the key light's range of travel: from [[butterfly-lighting]] on the camera axis, through loop and [[rembrandt-lighting]] at 45°, to split at 90°, where the triangle of light on the shadowed cheek disappears completely. It differs from [[silhouette]] in that half the face still shows clear detail, and from [[chiaroscuro]] in that it is a specific setup for a face rather than a philosophy for composing the whole frame.",
  purpose: [
    'Expressing a divided self: half light, half dark is the most direct image for a character with two faces, living two lives or torn between two choices.',
    "Creating mystery and menace: the half of the face the audience can't see always holds something unknown, making the character unpredictable.",
    'Maximum drama in form and texture: raking side light brings out every wrinkle, scar and hair of stubble, suiting weathered faces.',
    'Isolating the character: a face half swallowed by darkness suggests someone drifting away from the world around them, or standing on the line between life and death, good and evil.',
  ],
  whenToUse: [
    'Moments when a character reveals a dark side, betrays someone, or must choose between two paths.',
    'Film noir, crime, thrillers, psychological drama; interrogation, conspiracy and confession scenes.',
    'Night scenes with a plausible side source: a side window, a desk lamp, the glow of a screen, a streetlight spilling through a doorway.',
    'Films about doubles, split personalities, clones.',
    "Avoid it for intimate, warm scenes or characters who need the audience's trust: half a face in darkness always suggests something suspect.",
  ],
  howTo: [
    'Place the key to the side of the subject, 90° off the camera axis, at eye level or 10–20° above. The actor looks straight or nearly straight into the lens.',
    'Move the light forward or back in small steps until the light-dark boundary runs exactly down the bridge of the nose. If you see a triangle on the shadowed cheek, the light is too far forward.',
    'Choose the quality of light: a Fresnel or spotted LED for a sharp, noir-style boundary; a soft source such as a 4×4 ft diffusion frame or a window with sheer curtains for a smoother, gentler falloff.',
    'Decide on the fill level: no fill plus black negative fill on the shadow side for a nearly black dark half; a weak reflector if you want to faintly see the eye on the dark side, a ratio of about 4:1.',
    'Add a weak kicker or rim light from behind on the dark side to edge the cheek and shoulder, keeping the outline of the face from dissolving into the background.',
    'Keep the background dark on the lit side of the face and slightly brighter on the dark side if you want the two halves to separate more clearly.',
    'Direct the actor to hold their head position: a turn of just 10° shifts the boundary. You can also deliberately have the actor turn into and out of the light as a beat in the performance.',
    'On a low budget: a side window in a dark room is ready-made split lighting. At night, a desk lamp or a laptop screen placed to the side is enough.',
  ],
  pitfalls: [
    'Using it as an overly obvious symbol: when every villain is half lit and half dark, the metaphor becomes a cliché. Save it for moments of change.',
    "Losing the dark-side eye completely when the audience needs to read emotion. Add a little fill or turn the actor's face slightly toward the light.",
    'A hard source making the skin look rough, with every flaw standing out. Use a large soft source unless you deliberately want a weathered look.',
    'The boundary jumping between shots because the actor changes position. Mark positions and check before every take.',
  ],
  specs: [
    { label: 'Key angle', value: 'About 90° off the camera axis' },
    { label: 'Key height', value: 'Eye level to 10–20° above' },
    { label: 'Key-to-fill ratio', value: '4:1 with light fill, 8:1 or more with no fill' },
    { label: 'Tools', value: 'Fresnel or soft source, negative fill, weak kicker' },
  ],
  variants: [
    {
      name: 'Hard split',
      text: 'A spotted source, a sharp boundary down the bridge of the nose, the dark half pitch black. The look of film noir and crime films, strong and highly symbolic.',
    },
    {
      name: 'Soft split',
      text: 'A large diffused source or a window, the light falling off gradually across the cheekbone. Less symbolic, closer to natural light, suited to drama.',
    },
    {
      name: 'Split with kicker',
      text: 'Adds a streak of light from behind on the dark side, edging the cheek and ear. Keeps the shape of the face while leaving most of the other half in shadow.',
    },
  ],
  examples: [
    {
      film: 'Persona',
      year: 1966,
      director: 'Ingmar Bergman',
      craft: 'Cinematography: Sven Nykvist',
      scene:
        "The nurse Alma delivers the same monologue twice about the actress Elisabet's child: first the camera watches Elisabet, then Alma. According to Bergman, he and Nykvist agreed to let half of each woman's face sink completely into darkness, with no fill at all. The scene ends with the famous image merging the two half-faces into one.",
      why: '[[sven-nykvist|Sven Nykvist]] and [[ingmar-bergman|Bergman]] use faces divided by light to tell of two selves dissolving into each other. The metaphor of division becomes the very subject of the film.',
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: John L. Russell',
      scene:
        'Norman Bates talks with Marion in the parlor behind the motel office, among stuffed birds. A table lamp is the only source: Marion sits near the lamp, lit warmly and evenly, while Norman sits farther away and off to one side, a light-dark boundary cutting down his face and a harsh shadow on the wall behind him.',
      why: "The light foreshadows what the audience doesn't yet know: the polite, awkward young man in front of Marion has another half. [[alfred-hitchcock|Hitchcock]] plants the character's secret in his very face.",
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Vittorio Storaro',
      scene: 'Colonel Kurtz talks with Willard in a dark room. His face is revealed only in parts under a single source, the rest belonging to darkness.',
      why: '[[vittorio-storaro|Storaro]] uses the division of light and dark to show a man who has gone too far into his own darkness, so that Kurtz only ever appears by halves.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        "Chow and Mrs. Chan's trips to buy noodles in the alley at night: a streetlight is almost the only source, hitting hard from one side, so their faces and bodies are often only partly lit, the rest sinking into shadow.",
      why: 'Half-lit faces suit a love that is never spoken aloud: each character always keeps part of their feelings in the dark.',
    },
  ],
  history:
    'Light that splits the face in half has long been present in painting, as an extreme variant of chiaroscuro, and in 19th-century portrait photography, when photographers placed sitters side-on to a window. Cinema took it up through [[german-expressionism|German Expressionism]] in the 1920s, where side light and harsh shadows were used to express abnormal psychological states.\n\nIn 1940s [[film-noir|film noir]], split lighting became a familiar visual code: morally ambiguous characters, traitors and weary detectives were often half lit through venetian blinds, by a desk lamp or by neon outside the window. Classical Hollywood used it more sparingly, mostly for villains or moments when a character faces temptation, because star conventions demanded a fully lit face.\n\nEuropean art cinema of the 1960s, such as Persona, pushed the metaphor of division into questions of identity. From the 1970s, cinematographers such as Gordon Willis and Vittorio Storaro brought darkness into major drama, and split lighting became a common tool. Today, with sensitive sensors and compact LED sources, it is often created with real sources in the scene such as windows or screens, and it remains the most concise way to say that a character has two faces.',
  milestones: [
    { year: '1920s', text: 'German Expressionism uses side light and harsh shadows to express psychology.' },
    { year: '1940s', text: 'Film noir turns the half-lit, half-dark face into the visual code for morally ambiguous characters.' },
    { year: '1960', text: "Psycho uses side light to plant a secret in Norman Bates's face." },
    { year: '1966', text: 'Persona makes the metaphor of the divided face the central subject of a film.' },
    { year: '1979', text: 'Apocalypse Now builds the character of Kurtz almost entirely out of fragments of light amid darkness.' },
  ],
  artistry:
    'Split lighting is the most bluntly symbolic lighting style: it states outright, in images, that a character has two faces. Its power lies in its simplicity; a single light placed to the side is enough to turn a face into a question. Used at the right moment, when a character first reveals their dark side, it lingers longer than any line of dialogue.\n\nBecause it is so direct, it easily becomes a cliché. When every villain is half lit and half dark, the audience reads the metaphor before they have a chance to feel it. Good cinematographers often soften it with a large source, hide it in a real window or lamp, or let the actor move gradually into the light, turning the division into a process instead of a label.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 3, cost: 1 },
  moods: ['mystery', 'tension', 'unease', 'isolation'],
  related: [
    { id: 'rembrandt-lighting', note: 'Move the key from 90° back to 45° and a triangle of light appears on the shadowed cheek.' },
    { id: 'butterfly-lighting', note: 'The opposite extreme: the key on the camera axis, the face symmetrical, not divided.' },
    { id: 'chiaroscuro', note: 'Split is the simplest expression of the light-and-shadow principle applied to a single face.' },
    { id: 'low-key-lighting', note: 'Split with no fill is a form of low-key for close-ups.' },
    { id: 'silhouette', note: 'Drop the lit half too and the face becomes a dark shape against the background.' },
    { id: 'practical-lighting', note: 'Desk lamps, screens and side windows are ways to create split lighting with a plausible source in the scene.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    {
      title: 'Photographic lighting',
      kind: 'wiki',
      url: 'https://en.wikipedia.org/wiki/Photographic_lighting',
      note: 'The Basic lighting patterns section describes split lighting with the key placed about 90 degrees to the side.',
    },
  ],
} satisfies Technique;
