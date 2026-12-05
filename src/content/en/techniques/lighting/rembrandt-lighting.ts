import type { Technique } from '../../../types';

export default {
  id: 'rembrandt-lighting',
  category: 'lighting',
  name: 'Rembrandt Lighting',
  nameVi: 'Ánh sáng Rembrandt',
  aliases: ['Rembrandt light', 'Lasky lighting', 'Short lighting 45°'],
  tagline: 'The main light sits high and to one side, leaving a small triangle of light on the shadowed cheek just below the eye.',
  definition:
    'Rembrandt lighting is a portrait lighting style in which the key light sits about 45° off the camera axis and about 30–45° above the head, angled down across the face. One side of the face is lit; the other falls into shadow except for a triangular patch of light on the cheekbone, pinched between the nose shadow and the cheek shadow. The telltale signs: the triangle is no wider than the eye, no longer than the nose, and the eye on the shadow side still has a catchlight.\n\nIt sits between two other styles: move the key closer to the camera axis and higher and the nose shadow shrinks into [[butterfly-lighting]]; move the key all the way to 90° and the triangle disappears, splitting the face in half into [[split-lighting]]. The name comes from the Dutch painter Rembrandt van Rijn, who often painted portraits lit by a high window to one side.',
  purpose: [
    'Modeling that keeps the face alive: one dark side gives depth and drama, while the triangle of light keeps the shadowed eye from disappearing, so the audience can still read the expression.',
    'Creating a grave, contemplative feel: this light is tied to classical portrait painting and suggests a character with inner depth and a past.',
    'Suggesting moderate conflict: half the face in shadow says the character has something not yet revealed, without the extremity of a face split into light and dark.',
    'Controlled naturalism: it resembles light from a high window, so it looks motivated while still being flattering.',
  ],
  whenToUse: [
    'Dramatic close-ups: a character thinking, confessing, facing a decision.',
    'Period films, biopics, scenes in rooms with high windows or candlelight from one side.',
    'Documentary interviews that want more depth than ordinary flat lighting.',
    'Portraits of male characters or figures of authority in films with a classical feel.',
    'Avoid it when you need a youthful, radiant, flawless face: the shadows bring out skin texture and wrinkles.',
  ],
  howTo: [
    'Have the actor turn slightly away from camera, about 15–30°. Place the key on the side of the face turned away from camera (the short side) so the side nearer camera falls into shadow.',
    'Place the key about 45° off the camera axis, raised 0.5–1 m above the head so the beam angles down 30–45°.',
    'Adjust in small increments until the nose shadow joins the cheek shadow, closing off a triangle on the shadowed cheek. The triangle should reach the eye and extend no lower than the tip of the nose.',
    'Choose the quality of light: a bare Fresnel for a crisp, classic triangle; a 60–90 cm softbox or a 4×4 ft diffusion frame placed close for a softer, more modern falloff.',
    'Fill to taste: no fill or negative fill for a dramatic 8:1 ratio; a weak reflector for 3:1 to 4:1, enough to see detail in the shadows.',
    "Check the catchlights in both eyes; if the shadow-side eye has no catchlight, lower the key slightly or turn the actor's face toward the light.",
    'On a low budget: place the actor beside a window, about 45° off, and block the bottom half of the window with black card so the light comes from high up. This is exactly how Rembrandt got his light.',
  ],
  pitfalls: [
    "A triangle that doesn't close: the nose shadow and cheek shadow don't meet, leaving ordinary loop lighting. Move the key farther to the side or raise it higher.",
    "A triangle that is too small, the shadow-side eye losing its catchlight so it looks like an empty socket. Lower the key or turn the actor's head into the light.",
    'The actor turning off the mark while performing, so the triangle vanishes or lands in the wrong place. Mark the eyeline and use a softer source so the effect is less sensitive to movement.',
    'Using a hard source on heavily lined skin: the shadows bring out every mark. Switch to a large soft source placed close.',
  ],
  specs: [
    { label: 'Horizontal key angle', value: 'About 45° off the camera axis, on the side of the face turned away from camera' },
    { label: 'Key height', value: 'Above the head, angled down 30–45°' },
    { label: 'Key-to-fill ratio', value: '3:1 to 8:1 depending on the level of drama' },
    { label: 'Signature', value: 'A triangle of light on the shadowed cheek, no wider than the eye' },
  ],
  variants: [
    {
      name: 'Hard Rembrandt',
      text: 'A bare Fresnel, sharp shadow edges, a crisply defined triangle. The look of classic black-and-white film and studio portrait photography.',
    },
    {
      name: 'Soft Rembrandt',
      text: 'A large soft source placed close, a smooth falloff, a gently feathered triangle. Common in modern film and documentary interviews.',
    },
    {
      name: 'Loop lighting',
      text: "The key moves closer to the camera axis, about 30°, and the nose shadow becomes a small loop that doesn't touch the cheek shadow. A halfway point between butterfly and Rembrandt, flattering and common in portraiture.",
    },
  ],
  examples: [
    {
      film: 'The Cheat',
      year: 1915,
      director: 'Cecil B. DeMille',
      craft: 'Cinematography: Alvin Wyckoff',
      scene: "The scenes in Tori's room, where the characters are lit by a directional source from one side, half the face and the surrounding space falling into shadow.",
      why: 'At a time when films were usually lit flat and even, the “Lasky lighting” of DeMille and Wyckoff used one-sided light for drama, laying the groundwork for the term “Rembrandt lighting” in cinema.',
    },
    {
      film: 'Rembrandt',
      year: 1936,
      director: 'Alexander Korda',
      craft: 'Cinematography: Georges Périnal',
      scene:
        "Charles Laughton as the painter, in rooms that Vincent Korda's sets and Périnal's lighting built on the principles of Rembrandt's paintings: north light from high to one side, face and hands emerging from a dark background.",
      why: "A British film that draws directly on Rembrandt's painting for its images, showing that the lighting style named after him can speak of old age, loneliness and a person's inner depth.",
    },
    {
      film: 'Casablanca',
      year: 1942,
      director: 'Michael Curtiz',
      craft: 'Cinematography: Arthur Edeson',
      scene:
        "Late at night after closing, Rick in his white tuxedo sits pouring himself drinks alone, waiting for Ilsa. Bogart's face is lit with a hard key off to one side, high contrast, deep shadows. Ilsa, by contrast, is usually lit from the left side Ingrid Bergman preferred, through gauze, with sparkling catchlights in her eyes.",
      why: 'Classical Hollywood lit men and women by two conventions: shadow and angular modeling for the wounded man, idealized light for the woman.',
    },
    {
      film: 'Nightwatching',
      year: 2007,
      director: 'Peter Greenaway',
      craft: 'Cinematography: Reinier van Brummelen',
      scene:
        'Rembrandt and the militiamen who commission The Night Watch, staged on theatrical sets steeped in darkness. Each frame is a tableau, the characters arranged and lit the way Rembrandt himself lit his sitters.',
      why: "Greenaway turns Rembrandt's light into the language of the whole film: who is lit and who is hidden is the very question the film asks about the painting.",
    },
  ],
  history:
    "Rembrandt van Rijn (1606–1669) often painted portraits and self-portraits under light from a high window to one side, leaving half the face in shadow and a small patch of light on the dark cheek. In the 19th century, portrait studios with north-facing skylights recreated exactly this light, and it became one of the standard setups of portrait photography.\n\nIn cinema, the name is usually linked to Cecil B. DeMille and cinematographer Alvin Wyckoff at the Lasky company around 1915. According to an anecdote DeMille tells in his autobiography, when his partner Samuel Goldwyn saw The Warrens of Virginia (1915) and worried that exhibitors would pay only half price because they could see only half of the actors' faces, DeMille replied that it was “Rembrandt lighting”; Goldwyn promptly changed his tune, saying exhibitors would have to pay double. Though the details may be embellished, the dramatic one-sided lighting of DeMille and Wyckoff, also called Lasky lighting, is one of the early examples of directional lighting in American film.\n\nWhen [[classical-hollywood|classical Hollywood]] standardized [[three-point-lighting]], Rembrandt became a familiar key position, especially for male actors and dramatic scenes. Today it is many cinematographers' default choice for documentary interviews and contemplative close-ups, usually with a large soft source in place of a bare Fresnel.",
  milestones: [
    { year: '1630s–1660s', text: 'Rembrandt paints portraits lit by a high window to one side, creating a triangle of light on the shadowed cheek.' },
    { year: '1800s', text: 'Portrait studios use skylights to recreate this light, standardizing it in photography.' },
    { year: '1915', text: 'DeMille and Alvin Wyckoff popularize one-sided lighting at the Lasky company, linked to the name “Rembrandt lighting.”' },
    { year: '1930s', text: 'Classical Hollywood adds Rembrandt to its conventions for lighting stars, especially male actors.' },
    { year: '2000s', text: 'Large soft sources and LEDs make soft Rembrandt a popular choice for interviews and dramatic close-ups.' },
  ],
  artistry:
    "Rembrandt lighting is popular because it balances two opposing demands: drama and readability. Half the face in shadow gives form and depth, while the triangle of light preserves the eye, the window to the soul. It evokes painting without showing off and looks motivated while still being sculpted, which makes it suitable for most dramatic films.\n\nThat very popularity is its limit. In documentary interviews and corporate video, soft Rembrandt against a dark background has become a formula, to the point that every expert on screen looks the same. The style also carries old Hollywood gender conventions, shadow for men and soft light for women, which many modern cinematographers deliberately break. It works best when the light's position comes from the space of the scene, a window, a lamp, rather than from habit.",
  ratings: { difficulty: 3, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['melancholy', 'intimacy', 'mystery', 'elegance'],
  related: [
    { id: 'split-lighting', note: 'Move the key to 90° and the triangle disappears, splitting the face into light and dark.' },
    { id: 'butterfly-lighting', note: 'Move the key close to the camera axis and raise it, and the shadow shrinks to a small patch under the nose.' },
    { id: 'chiaroscuro', note: 'The painting tradition that gave rise to this style; Rembrandt was one of its masters.' },
    { id: 'three-point-lighting', note: 'Rembrandt is a specific key position within the three-point setup.' },
    { id: 'natural-light', note: 'A window 45° off with its lower half blocked is the most natural way to get Rembrandt lighting.' },
    { id: 'low-key-lighting', note: 'Rembrandt with no fill is a form of low-key for portraits.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Discusses Lasky lighting and directional lighting in American films of the 1910s.' },
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book' },
    { title: 'Rembrandt lighting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Rembrandt_lighting' },
  ],
} satisfies Technique;
