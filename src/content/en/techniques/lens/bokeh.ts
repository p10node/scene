import type { Technique } from '../../../types';

export default {
  id: 'bokeh',
  category: 'lens',
  name: 'Bokeh',
  nameVi: 'Bokeh',
  aliases: ['Boke', 'Out-of-focus highlights'],
  tagline: 'Streetlights, headlights and raindrops behind a character dissolve into floating discs of light: the beauty of the part of the image that is not in focus.',
  definition:
    "Bokeh describes the aesthetic quality of the blur outside the plane of focus, that is, how a lens renders what it is not focused on. It shows most clearly in points of light: every highlight outside the focus zone appears as a disc in the shape of the aperture. Whether the disc is round or polygonal, soft-edged or harsh, is determined by the optical design and the number of aperture blades. Anamorphic lenses produce vertical ovals; toward the edges of the frame, discs are often clipped into a cat's-eye shape.\n\nBokeh is not the same thing as [[shallow-focus|shallow focus]]. Shallow focus is about quantity: how much blur there is. Bokeh is about quality: what that blur looks like. Two lenses at the same focal length and the same stop blur the background equally, yet one renders it smooth as watercolor while the other gives a busy background with double-edged outlines. Discs are largest with a long lens, a wide aperture and highlights far from the plane of focus.",
  purpose: [
    "Turning the background into pure light: a city at night stops being a specific place and becomes only color and rhythm, leaving the character's face as the only thing with a defined shape.",
    'Building a romantic, dreamlike mood: warm floating discs evoke festivals, summer nights, moments outside everyday life.',
    'Suggesting urban loneliness: a dazzling world sits right behind the character but stays out of reach, nothing more than faceless glows.',
    'Adding depth and texture to the frame: layers of discs in the foreground and background create a sense of dense space without any detail.',
    "Carrying the lens's signature: the shape and personality of the bokeh are part of why a cinematographer picks one set of lenses over another.",
  ],
  whenToUse: [
    'Urban night scenes with many point sources: streetlights, signs, headlights, the windows of tall buildings.',
    'Emotional close-ups that need a beautiful background that must not compete for attention: string lights, candles, decorative lamps placed far behind.',
    'Rain scenes or shots through wet glass, where every drop catches light and becomes a disc.',
    'Opening a scene on a fully blurred frame before racking focus to the character, as a gentle way into the scene.',
    'Do not rely on bokeh when the setting is information the audience needs: a beautiful but anonymous background makes the scene feel like it could be happening anywhere.',
  ],
  howTo: [
    'Prepare point sources in the background: string lights, small bulbs, car lights, or wet and metallic surfaces reflecting light. The smaller the highlight and the stronger its contrast against a dark background, the more defined the disc.',
    'Stretch the distances: actor 1.5–3 m from camera, light sources at least 5–10 m behind the actor. The distance between the plane of focus and the highlight determines how big the disc gets.',
    'Use a long lens at a wide aperture: an 85mm at f/1.4 on full frame, focused at 2 m, turns a distant lamp into a disc about 7% of the frame width. A 35mm at the same stop gives much smaller discs.',
    'Shoot wide open for round discs. Stop down one or two stops and the blades show, turning the discs into polygons; only do this if you want that exact shape. Cinema lenses with many curved blades keep the discs round for longer.',
    'Test to choose lenses by bokeh character: hang a string of lights 10 m away, shoot the same frame with each lens under consideration and compare the disc edges, the texture inside them and their shape at the frame edges.',
    'Expose to keep the color: a disc that clips to white loses the color of its source. Underexpose by about half a stop to a stop relative to the face reading if needed, then bring the face up with its own light.',
    'Add foreground bokeh: hang string lights or a reflective object 20–50 cm from the lens at the edge of the frame for a layer of large, soft discs in front of the character.',
    'On a budget: a 50mm f/1.8 and a string of decorative LED lights are enough; spray water on the street or on a pane of glass in front of the lens to multiply the highlights.',
  ],
  pitfalls: [
    'Busy bokeh: branches, fences and backlit foliage through some lenses produce double-edged outlines and a jittery background that pulls the eye away from the character. Change the background or change the lens.',
    'Unwanted polygonal discs from stopping down and forgetting that the lens has only five or six straight blades.',
    'Dust and smudges on the glass show up clearly inside large discs; clean the lens before night scenes.',
    'The background becomes the star: discs that are too big, too bright or too colorful overpower the face. Lower the output or cut some sources.',
    'Using bokeh in place of production design in every scene, so the whole film floats in a haze of lights with no address.',
  ],
  specs: [
    { label: 'Lens', value: '50–135mm full frame, f/1.2–f/2' },
    { label: 'Distance to light sources', value: '5–10 m or more behind the subject' },
    { label: 'Disc shape', value: 'Round (wide open), polygonal (stopped down), oval (anamorphic)' },
    { label: 'Light sources', value: 'Small highlights against a dark background: string lights, streetlights, reflections on water' },
    { label: 'Size example', value: '85mm f/1.4, focused at 2 m: a distant lamp becomes a disc about 7% of the frame width' },
  ],
  variants: [
    {
      name: 'Smooth round bokeh',
      text: 'Round discs with soft edges and even brightness, the background melting like watercolor. The goal of most modern portrait and cinema lenses.',
    },
    {
      name: 'Anamorphic oval bokeh',
      text: 'Discs stretched vertically by the cylindrical elements. A familiar sign of widescreen films, now often chosen specifically for that shape.',
    },
    {
      name: 'Polygonal bokeh',
      text: 'Five-, six- or eight-sided discs following the blade count when stopped down, even triangles on some 1970s cinema lenses. Instantly evokes the look of that era.',
    },
    {
      name: 'Swirly and soap-bubble bokeh',
      text: 'Some vintage lenses make the background swirl around the center of the frame or give discs a bright rim like a soap bubble. Once seen as a flaw, now hunted down for character.',
    },
    {
      name: 'Donut bokeh',
      text: 'Mirror (catadioptric) lenses have a secondary mirror blocking the center, so every disc becomes a ring. Very recognizable, hard to use subtly.',
    },
    {
      name: 'Simulated bokeh',
      text: "Animation, games and phone portrait modes draw bokeh in software. Modern animated films imitate even the flaws, such as cat's-eye shapes and color fringing, so the image looks as if it were photographed.",
    },
  ],
  examples: [
    {
      film: 'Le Bonheur',
      year: 1965,
      director: 'Agnès Varda',
      craft: 'Cinematography: Jean Rabier and Claude Beausoleil',
      scene:
        "The title sequence: a sunflower sharp in the foreground, and behind it the main character's family walking through a summer field, nothing more than blurred patches of color coming closer.",
      why: 'Varda opens the film with an image in which family happiness is the part that is out of focus. The vivid blur is as beautiful as an Impressionist painting and also warns that this happiness has no firm outline.',
    },
    {
      film: 'Taxi Driver',
      year: 1976,
      director: 'Martin Scorsese',
      craft: 'Cinematography: Michael Chapman',
      scene:
        "The opening: through the rain-soaked windshield of the cab, New York's street lights smear into slowly drifting patches of red, green and yellow, intercut with close-ups of Travis Bickle's eyes.",
      why: "The city appears not as a place but as a fever of color. The audience sees New York through Travis's mind before knowing who he is: beautiful, dirty and untouchable.",
    },
    {
      film: 'Eyes Wide Shut',
      year: 1999,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Larry Smith',
      scene: "At the Zieglers' Christmas party, Alice dances with a stranger. Behind them, curtains of string lights dissolve into a wall of golden specks.",
      why: 'Kubrick shot wide open using the practical light in the scenes, so the decorative lights became a layer of bokeh across the whole film. That shimmer keeps the story suspended between reality and dream.',
    },
    {
      film: 'Your Name',
      year: 2016,
      director: 'Makoto Shinkai',
      scene: 'In many close shots in Tokyo and the town of Itomori, the background is painted as a layer of blur with round discs and flares, as if shot through a real fast lens.',
      why: 'Animation has no lens and therefore no natural bokeh; Shinkai deliberately paints it in. This shows that bokeh has become an emotional sign that audiences read instantly, detached from its optical origin.',
    },
    {
      film: 'The Batman',
      year: 2022,
      director: 'Matt Reeves',
      craft: 'Cinematography: Greig Fraser',
      scene: 'Gotham on a rainy night: headlights, streetlights and water on glass turn into red and orange oval discs ringing Batman and Selina Kyle, with most of the frame soft and blurred.',
      why: 'Fraser used custom-tuned anamorphic lenses for a very narrow focus zone and dense bokeh. The city becomes a mass of dirty light surrounding the characters, fitting a Batman who sees everything through obsession.',
    },
  ],
  history:
    "Blur has existed as long as lenses have, but for most of film history nobody gave it a name. Classical cinematographers knew which lenses softened a background nicely, but that was word-of-mouth experience. Large out-of-focus highlights rarely appeared, because film stock was slow and night scenes had to be lit heavily.\n\nConditions changed in the 1960s and 1970s. Telephoto lenses, ultra-fast primes and faster stocks made it possible to shoot night streets by available light, and out-of-focus city lights became a familiar image of [[new-hollywood|New Hollywood]] cinema, most famously in the opening of [[martin-scorsese|Scorsese's]] Taxi Driver. The aperture blades of each generation of lenses left their mark on film: hexagonal and octagonal discs, sometimes triangles, and the ovals of anamorphic lenses.\n\nThe word “bokeh” itself comes from the Japanese boke, meaning blur or haze; Japanese photographers used it to discuss the “flavor” of each lens's blur. In 1997 the American magazine Photo Techniques, under editor Mike Johnston, ran a series of articles introducing the concept and added the “h” so English speakers would pronounce it correctly. From then on, manufacturers began designing and marketing lenses on the quality of their bokeh. Full-frame stills cameras that shot video brought blurred backgrounds to low-budget filmmakers from 2008, phones began faking it in software from 2016, and the vogue for vintage lenses turned kinds of bokeh once considered flaws into sought-after traits.",
  milestones: [
    { year: '1930s', text: 'Hollywood star close-ups are shot on long lenses at wide apertures with soft backgrounds, though there is no name yet for the quality of the blur.' },
    { year: '1970s', text: 'Ultra-fast primes and faster stocks bring out-of-focus city lights into the look of American films, as in Taxi Driver (1976).' },
    { year: '1997', text: 'Photo Techniques magazine, edited by Mike Johnston, popularizes the word “bokeh” in English.' },
    { year: '2008', text: 'Full-frame stills cameras that shoot video make blurred backgrounds with large discs a mainstream look for low-budget films.' },
    { year: '2016', text: 'Phones get portrait modes that create bokeh in software from depth data.' },
    { year: '2020s', text: 'Vintage lenses and custom-tuned anamorphics are prized for bokeh with character, as in The Batman (2022).' },
  ],
  artistry:
    'Bokeh is a rare case where the part of the image that carries no information carries the most emotion. A disc of light does not tell you what lamp it is, where, or whose; it only says that there is light out there and the character is not in it. That is why it fits, strangely well, both extremes: the romance of two people who forget everything around them and the loneliness of someone the city has forgotten. Films about the urban night, from Scorsese to [[wong-kar-wai|Wong Kar-wai]], lean heavily on these two meanings.\n\nOnce it had a name, bokeh also attracted a cult. It gets discussed as a criterion for scoring lenses, detached from storytelling, and “a blurred background with specks of light” has become the cheapest way to make a frame look expensive. The fact that animation and phones imitate it shows that bokeh has become a sign of “cinematic-ness.” Bokeh earns its place when the blurred background is the very thing the character is being cut off from, not when it fills in for a setting nobody thought through.',
  ratings: { difficulty: 2, impact: 2, ubiquity: 5, cost: 2 },
  moods: ['romance', 'dreamlike', 'isolation', 'melancholy', 'nostalgia'],
  related: [
    { id: 'shallow-focus', note: 'Shallow focus creates the blur; bokeh is how you judge and design what that blur looks like.' },
    { id: 'anamorphic-lens', note: 'The source of vertical oval discs of light.' },
    { id: 'telephoto-lens', note: 'A long focal length at a wide aperture gives the largest discs at a given distance.' },
    { id: 'practical-lighting', note: 'Practicals placed far behind the character are the main raw material of bokeh.' },
    { id: 'soft-focus', note: 'Diffusion filters soften the whole frame and change the edges of the discs.' },
    { id: 'lens-flare', note: 'Flare ghosts also take the shape of the aperture, but they come from reflections inside the lens, not from highlights outside the focus zone.' },
    { id: 'rack-focus', note: 'Pulling focus from a frame full of bokeh onto the subject is a familiar way to open a scene.' },
  ],
  references: [
    { title: "The Filmmaker's Eye: The Language of the Lens", author: 'Gustavo Mercado', year: 2019, kind: 'book' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Bokeh', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Bokeh' },
  ],
} satisfies Technique;
