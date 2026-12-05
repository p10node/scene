import type { Technique } from '../../../types';

export default {
  id: 'hard-vs-soft-light',
  category: 'lighting',
  name: 'Hard Light vs. Soft Light',
  nameVi: 'Ánh sáng cứng và ánh sáng mềm',
  aliases: ['Hard light', 'Soft light', 'Specular light', 'Diffused light'],
  tagline: 'A small source cuts shadows as sharp as a knife; a large source wraps the face in a falloff as soft as mist.',
  definition:
    'Light quality describes how the lit area transitions into shadow on the subject. Hard light comes from a source whose apparent size is small relative to the subject: direct sun, a Fresnel, a bare bulb. Shadows have crisp edges, the texture of skin and surfaces stands out, and specular highlights on the skin are bright. Soft light comes from a source that is large relative to the subject: an overcast sky, a north-facing window, a diffusion frame, light bounced off a white wall. The transition from light to dark is wide and gradual, skin looks smoother, and shadows almost melt away.\n\nWhat matters is relative size, not actual size: the sun is enormous but so far away that it gives hard light, while a 1 m softbox placed right next to the face gives very soft light, and pushing it back 10 m makes it progressively harder. Light quality is independent of contrast: a [[low-key-lighting|low-key]] scene can be soft, and a bright midday scene can be very hard.',
  purpose: [
    'Hard light creates drama and danger: crisp shadows divide the frame into distinct blocks of light and dark, and a shadow on the wall can become a character in its own right.',
    'Hard light exposes texture: wrinkles, sweat, dust and rough surfaces come forward, making the world look harsh and physical.',
    'Soft light creates tenderness and intimacy: smooth faces, gentle shadows, and the audience feels safe and close to the character.',
    'Soft light looks natural and invisible: it resembles light from an overcast sky or a large window, so the audience rarely notices the hand of the lighting.',
    'Shifting light quality tells a story: a character moving from a soft world into a hard one, or the reverse, reveals a change in circumstance or inner state.',
  ],
  whenToUse: [
    'Hard light for film noir, thrillers, urban night scenes, desert sun, or whenever shadows need to tell the story.',
    'Meticulously controlled hard light for classic glamour, when you want to sculpt cheekbones in the manner of 1930s Hollywood.',
    'Soft light for intimate dramas, romances, close-ups of older actors, or scenes played through small nuances.',
    'Soft light when simulating a window, an overcast sky or reflected light in an interior.',
    'Do not soften everything out of habit: the image becomes flat, loses modeling and loses character.',
  ],
  howTo: [
    'Decide the light quality from the story and the motivating source: direct sun, bare bulbs and headlights are hard; an overcast window, a lamp through a fabric shade and light bounced off a wall are soft.',
    'Create hard light with small sources: Fresnels, ellipsoidals for cutting shapes, PARs, LEDs with lenses. The farther from the subject, the sharper the shadow; use barn doors, flags and cutters to trim the edge of the light cleanly.',
    'Create soft light by increasing the size of the source: shoot through diffusion frames from 1.2 × 1.2 m up to 3.6 × 3.6 m (grid cloth, silk, tracing paper), use softboxes and lanterns, or bounce off white foam core or muslin.',
    'For the softest light, use a book light: aim the lamp into a bounce and send the reflected light through a further layer of diffusion. Place the soft source right at the edge of frame to make the transition on the face as wide as possible.',
    'Remember the inverse square law: a soft source placed close makes light fall off quickly from the face to the background, creating natural depth; placed far away, the background ends up nearly as bright as the subject.',
    'Keep modeling in soft light with negative fill: hang black fabric opposite the source to absorb bounce, and use egg-crates so the soft light does not spill all over the room.',
    'Check on the face: a nose shadow with a crisp edge means hard, a gradual one means soft. Watch the monitor at the actual shot size, because close-ups reveal light quality more clearly than wide shots.',
    "On a budget: sun through white curtains or a bedsheet gives soft light; work halogens or direct sun give hard light; a 1.2 × 2.4 m sheet of white insulation foam makes a bounce; outdoors in harsh sun, stretch a silk over the actor's head.",
  ],
  pitfalls: [
    'Several hard sources produce multiple overlapping shadows that give away the set immediately: keep one main hard direction and soften the rest.',
    'Flat soft light because it is diffused from every direction with no negative fill: the face loses its modeling and the image looks like studio television.',
    'Assuming that any diffusion means soft: a small silk placed far away still gives hard light. Apparent size relative to the subject is what decides.',
    'A large soft source placed too close spills onto the background and reflects as white patches in the eyes, on glasses and on glossy tabletops.',
    'Leaving actors under hard midday sun without treatment: squinting eyes, black eye sockets. Move into shade, fly a silk overhead, or change the shooting time.',
  ],
  specs: [
    { label: 'Hard sources', value: 'Fresnel, ellipsoidal, PAR, direct sun, bare bulbs' },
    { label: 'Soft sources', value: 'Softboxes, 1.2–3.6 m diffusion frames, bounce, overcast sky' },
    { label: 'Diffusion materials', value: 'Grid cloth, silk, tracing paper, opal, muslin' },
    { label: 'Core rule', value: 'The larger and closer the source relative to the subject, the softer the light' },
  ],
  variants: [
    {
      name: 'Direct hard',
      text: 'A small source shining straight on with no diffusion: sun, a Fresnel at full spot, a flashlight. The sharpest shadows and the most visible texture.',
    },
    {
      name: 'Diffused soft',
      text: 'Light passes through a translucent material such as silk, grid cloth or tracing paper. The source becomes the size of the diffusion frame, and direction is easy to control.',
    },
    {
      name: 'Bounced soft',
      text: 'Light is bounced off foam core, muslin, a ceiling or a white wall. Soft and natural, but it loses a lot of output and takes on the color of the bounce surface.',
    },
    {
      name: 'Book light',
      text: 'Bounce followed by an extra layer of diffusion, producing a very large and very even source. Often used for facial close-ups that need maximum softness.',
    },
  ],
  examples: [
    {
      film: 'Shanghai Express',
      year: 1932,
      director: 'Josef von Sternberg',
      craft: 'Cinematography: Lee Garmes',
      scene:
        'Marlene Dietrich as Shanghai Lily, draped in feathers, reclines in a railway carriage. A hard light placed high in front creates a small shadow under the nose, deeply hollowed cheekbones, and glistening eyes beneath the brim of her hat.',
      why: 'Classical Hollywood glamour was created with hard light controlled with extreme precision: move the lamp a few centimeters and the face changes. The film earned Lee Garmes the Oscar for cinematography.',
    },
    {
      film: 'The Third Man',
      year: 1949,
      director: 'Carol Reed',
      craft: 'Cinematography: Robert Krasker',
      scene: 'Night in Vienna, Harry Lime stands tucked into a dark doorway. A neighbor switches on a window light across the street, and a narrow beam falls straight onto his smiling face.',
      why: 'A small, distant source gives hard light, cutting Lime out of the darkness in an instant. Throughout the film, hard lamps throw giant shadows onto walls and wet cobblestones, drawing a postwar city full of hidden corners.',
    },
    {
      film: 'Cries and Whispers',
      year: 1972,
      director: 'Ingmar Bergman',
      craft: 'Cinematography: Sven Nykvist',
      scene:
        "Agnes lies dying in bed in a red-walled manor house, watched over by her two sisters and the maid Anna. The characters' faces are wrapped in soft light, the shadows almost dissolving into the skin.",
      why: 'Soft light reveals every small nuance on the face, exactly what a film that tells its story in close-ups needs. Nykvist won the Oscar for cinematography for this work.',
    },
    {
      film: 'The Revenant',
      year: 2015,
      director: 'Alejandro González Iñárritu',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene:
        'Hugh Glass drags himself through snowy forest and frozen riverbeds. Many scenes were shot under overcast skies or after the sun had dropped behind the mountains, with even light covering a face matted with snow-caked hair and beard.',
      why: 'Lubezki used only natural light, and the overcast sky became a giant diffusion source. The soft light does not flatter the character; it makes nature look cold, vast and merciless.',
    },
  ],
  history:
    "The first film studios shot under glass roofs hung with muslin to soften the sun, so soft, diffused light was cinema's first light quality. When arc lamps and incandescent lights replaced the sun, filmmakers had small, powerful, hard sources at their disposal. The stepped lens invented by Augustin Fresnel in 1822 for lighthouses was adopted for stage and film lights; by the 1930s, the Fresnel had become the standard lamp of the Hollywood studios.\n\nThe classical style was built on controlled hard light: a hard key sculpting the star's cheekbones, a hard backlight separating hair from background, flags and nets cutting the light piece by piece. Film noir pushed hard light to the limit with the shadows of venetian blinds and staircases.\n\nThe soft revolution unfolded from the late 1950s into the 1960s. [[sven-nykvist|Sven Nykvist]], [[raoul-coutard|Raoul Coutard]] and [[nestor-almendros|Néstor Almendros]] used bounced and diffused light to simulate windows and overcast skies, helped by increasingly fast film stocks. From the 1980s, softboxes mounted on lamps and Kino Flo fluorescent fixtures made soft light a mobile tool; in the 2010s, large LED panels made it almost the default. Today many cinematographers are deliberately returning to hard light as a way out of the uniform softness of contemporary images.",
  milestones: [
    { year: '1822', text: 'Augustin Fresnel invents the stepped lens for lighthouses, the basis of the most common hard light on film sets.' },
    { year: '1930s', text: "The Fresnel becomes Hollywood's standard lamp; controlled hard light shapes classic glamour." },
    { year: '1940s', text: "Film noir exploits hard light and cast shadows as the genre's primary language." },
    { year: '1960s', text: 'Nykvist, Coutard and Almendros popularize bounced and diffused light to simulate natural light.' },
    { year: '1980s', text: 'Lamp-mounted softboxes and Kino Flo fluorescent fixtures make soft light lightweight and easy to rig at any location.' },
    { year: '2010s', text: 'LED panels and large soft LEDs make soft light the default for film and television.' },
  ],
  artistry:
    'Choosing hard or soft is choosing a moral stance toward the image. Hard light admits it is light: it has direction and will, it exposes and it judges. Soft light is more modest: it embraces, forgives and disappears. Classical Hollywood built its stars with hard light calculated to the centimeter, while modern cinema from Bergman onward sought authenticity in soft light.\n\nThe dominance of soft light over the past two decades has come at a price. Many critics and cinematographers point out that contemporary films and television series tend to look alike: dark, soft, with blurry shadows and little personality. Good cinematographers do not consider one quality more correct than the other; they use the contrast between them: a soft key on the face with a hard rim, a soft world torn open by a hard shaft of sunlight. To understand light quality is to understand that it is not the amount of light but the shape of the darkness that decides the emotion.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['tension', 'intimacy', 'realism', 'elegance'],
  related: [
    { id: 'three-point-lighting', note: 'Each lamp in the three-point setup can be hard or soft; the combination of qualities defines the style more than the lamp positions.' },
    { id: 'low-key-lighting', note: 'Low-key is about the ratio of light to dark, not light quality: there is hard low-key in the noir manner and soft low-key in the manner of The Godfather.' },
    { id: 'butterfly-lighting', note: 'This classic glamour setup usually uses a hard key placed high in front of the face.' },
    { id: 'natural-light', note: 'An overcast sky is the largest soft source and direct sun the hardest source that filmmakers can use for free.' },
    { id: 'motivated-lighting', note: 'Light quality has to match the source in the set: an overcast window cannot cast crisp shadows.' },
    { id: 'silhouette', note: 'An extreme use of contrast: the subject is fully dark against a bright background, usually more readable with a hard edge.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book', note: 'Detailed explanation of light quality, diffusion and types of fixtures.' },
    { title: 'The Visual Story', author: 'Bruce Block', kind: 'book', note: 'Analyzes contrast and affinity in tone, including light quality.' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Documentary tracing the history of film lighting from the silent era to the 1980s.' },
    { title: 'Softbox', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Softbox' },
  ],
} satisfies Technique;
