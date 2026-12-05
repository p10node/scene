import type { Technique } from '../../../types';

export default {
  id: 'under-lighting',
  category: 'lighting',
  name: 'Under Lighting',
  nameVi: 'Ánh sáng từ dưới lên',
  aliases: ['Underlighting', 'Uplighting', 'Horror lighting', 'Monster lighting'],
  tagline: 'Light thrown up from beneath the chin: the nose shadow shoots up the forehead, and a familiar face suddenly turns strange.',
  definition:
    "Under lighting places the source below the face, shining upward. Every shadow is reversed from what we are used to: the area under the chin, the sides of the nose and the cheekbones light up, while the shadows of the nose, brows and cheeks are thrown upward onto the forehead, the upper eyelids and the top of the head. The eye sockets stay lit but the upper part of the face grows darker, like a mask.\n\nIn nature, people almost only see light from above: the sun, the sky, ceiling lights. Light from below comes only from a campfire, a candle, the surface of water or a screen resting on someone's lap. Because it contradicts that visual experience, under lighting feels abnormal instantly. It is the opposite of [[top-lighting]], and it differs from the under-chin bounce of portrait photography (a light reflected fill) in that the source from below plays the main role.",
  purpose: [
    'Turning a person into a monster: reversed shadows disrupt the way the brain recognizes faces, so even a gentle actor looks fierce, scheming or ghostly.',
    'Evoking primal fear: campfire light thrown up onto the face of someone telling a ghost story is a shared memory across many cultures, and the audience recognizes the convention immediately.',
    'Creating intimacy around a small source: when it is soft and motivated, like a candle on a table, light from below gathers the characters around a warm point in the darkness.',
    'Showing that an object has a pull: light radiating from a box, a briefcase or a screen and thrown up onto the face of the person looking makes the object the center of power in the scene.',
    'Marking an unreal moment: without motivation, light from below signals that a character is crossing into another state, losing control or being possessed.',
  ],
  whenToUse: [
    'Scenes with a real low source: a campfire, candles on a table, a flashlight, a phone screen, a laptop, an aquarium, a swimming pool.',
    'Ghost stories, rituals, séances, or the first appearance of a frightening force.',
    "When a glowing object is the center of the scene and you want the audience to see it through the reaction on a character's face.",
    'Parodies and horror comedies, where the obviousness of the convention can be used deliberately for laughs.',
    "Avoid using it unmotivated in a realist drama: the audience will immediately see the filmmaker's hand.",
  ],
  howTo: [
    'Choose the motivation and decide how visible the effect should be: with a source in frame (candle, fire, screen) you can make it soft and natural; with no source, the effect will read as a stylistic choice.',
    'Place the source below the chin, angled up 20–60 degrees, 0.3–1.5 m from the face. For small sources hidden in frame, use palm-sized LEDs, slim tubes, or LED strips taped inside a box, behind a glass of water, under the edge of a table.',
    'Choose the quality of light to fit the intent: a small bare source like a flashlight for sharp, horror-style shadows; a source through tracing paper or a white card on the table for a softer, more believable candle or screen glow.',
    'Match the color to the motivation: fire and candles around 1,800–2,000K (full CTO gel or an LED set to a low color temperature), a phone screen around 6,500K, swimming pool water leaning cyan.',
    'Bring the source to life: fire and candles need flicker, from an LED flicker mode, a dimmer, or a hand or flag waved in front of the light; screens need brightness changes that follow what they display.',
    "Control the shadows behind: a low light throws the character's shadow large onto walls and ceiling. Cut it with flags, or deliberately make that giant shadow part of the image.",
    'Low-budget option: an LED flashlight wrapped in tracing paper, a phone showing a white screen, or a cluster of real candles; for wider shots, add a white bead board on the floor to bounce light back up from below.',
  ],
  pitfalls: [
    'Getting an unintended laugh: light from below that is too hard and too obvious in a serious scene recalls telling ghost stories around a campfire. Soften it and give the source a reason.',
    "Fire or candles that sit still like a bulb: firelight that doesn't flicker reads as fake instantly. Always add flicker and a little color variation.",
    'Implausible intensity: a real campfire lights only a few meters, so a character sitting far away but brightly lit is wrong. Keep the falloff with distance.',
    'The lamp or its reflection showing in frame because the source is too low and close to the edge: check the frame edges, eyeglasses and glossy tabletops.',
  ],
  specs: [
    { label: 'Source position', value: 'Below the chin, angled up 20–60°' },
    { label: 'Distance', value: '0.3–1.5 m from the face' },
    { label: 'Motivated color temperature', value: 'About 1,900K (candle, fire) to 6,500K (screen)' },
    { label: 'Equipment', value: 'Small LEDs, LED tubes, flashlights, white card, flicker mode' },
  ],
  variants: [
    {
      name: 'Horror lighting',
      text: 'A hard source with no motivation or vague motivation, shining straight up from below. Sharp shadows, a distorted face: the most blatant way to signal a monster.',
    },
    {
      name: 'Motivated low source',
      text: 'Campfire, candle, flashlight, screen. The light is softer, flickering, often warm. The unease is milder and can shift into intimacy.',
    },
    {
      name: 'Fill from below',
      text: "A white card or a very weak light under the chin only to open up the eye-socket shadows when the key is high, as in clamshell portrait lighting. The viewer doesn't notice the light coming from below.",
    },
    {
      name: 'Water reflections',
      text: 'Light bouncing up from a swimming pool, aquarium or puddle creates rippling streaks moving across the face, suggesting a dreamy or unstable feeling.',
    },
  ],
  examples: [
    {
      film: 'Kiss Me Deadly',
      year: 1955,
      director: 'Robert Aldrich',
      craft: 'Cinematography: Ernest Laszlo',
      scene:
        'The final scene in the beach house: the woman calling herself Lily Carver bends to open the lid of the mysterious box every faction has been fighting over. A blinding white light and an eerie shriek burst up onto her face; she screams and bursts into flames.',
      why: "Light from below shows the box's power through the reaction of the person looking at it, without ever showing what is inside. This box is often seen as an inspiration for the glowing briefcase in Pulp Fiction.",
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott',
      scene: 'Barry meets Lady Lyndon at a gambling table in an 18th-century salon. The only light comes from candles on the tabletop, thrown up onto the powdered faces.',
      why: 'Kubrick used a Zeiss 50mm f/0.7 lens to shoot by candlelight alone, so the light from below here is soft, warm and entirely motivated. It draws the characters into an intimate, calculating pool of light.',
    },
    {
      film: 'Pulp Fiction',
      year: 1994,
      director: 'Quentin Tarantino',
      craft: 'Cinematography: Andrzej Sekula',
      scene: "Vincent opens Marsellus Wallace's briefcase. A golden-orange glow from inside is thrown up onto his face, and he stares, transfixed and silent; the audience never sees what is inside.",
      why: 'Light from below turns the briefcase into a sacred object, a pure MacGuffin. Instead of frightening, it fascinates and mystifies, proving that under lighting can serve more emotions than horror.',
    },
    {
      film: 'The Lighthouse',
      year: 2019,
      director: 'Robert Eggers',
      craft: 'Cinematography: Jarin Blaschke',
      scene:
        'When Winslow insults his cooking, the old lighthouse keeper Wake leaps up at the dinner table and unleashes a curse calling on the sea god Triton. The camera pushes in on his bearded face, now lit from below by a storm lantern placed low.',
      why: 'Blaschke called this the “flashlight under the chin” moment of the classic ghost story: the storm lantern, fitted with a halogen bulb, was mounted on a C-stand and readjusted for each stage of the push-in. On near-square black-and-white film, the old horror convention turns a drunken old man into the image of the very sea god he invokes.',
    },
  ],
  history:
    "Before cinema, theater was already used to light from below. Footlights, from candles and oil lamps to the gas lights of the 19th century, lit actors from the edge of the stage. Audiences of the time considered it ordinary stage lighting, but it also left behind a store of images of faces lit from beneath by flame.\n\nAs cinema developed its own lighting language, especially Hollywood's [[three-point-lighting|three-point lighting]], light from above became the standard of the “natural.” Light from below therefore became a sign of the abnormal, and horror and expressionist films exploited it for monsters, witches and madmen. The slang name “horror lighting” reflects that role.\n\nFrom the 1970s, cinematographers looked for ways to use light from below with motivation rather than as a convention. Barry Lyndon (1975) shot its gambling scenes by candlelight alone, thanks to f/0.7 lenses originally built for NASA. Tarantino used the briefcase's glow in Pulp Fiction (1994) as a game with audience expectations. The smartphone era brought the most common source of light from below in history: the screen in a character's hand, making soft, cool under lighting a familiar image of contemporary life on screen.",
  milestones: [
    { year: '19th century', text: 'Gas-powered footlights light actors from the edge of the stage, making the image of an upward-lit face familiar to theater audiences.' },
    { year: '1955', text: "Kiss Me Deadly throws light radiating from a mysterious box onto a character's face, an image many later films echo." },
    { year: '1975', text: 'Barry Lyndon shoots interiors by candlelight alone, making low light a fully motivated main source.' },
    { year: '1980', text: 'The Fog opens with a ghost story told around a campfire, directly recreating the folk convention of light from below.' },
    { year: '1994', text: 'Pulp Fiction uses the glow from a briefcase to create fascination instead of fear.' },
    { year: '2010s', text: 'Phone and laptop screens become the most common source of light from below on screen.' },
  ],
  artistry:
    'Under lighting taps into a deep mechanism of perception: the human brain reads the shape of a face on the assumption that light comes from above. Reverse that assumption and the face distorts with no makeup or effects. That is why a flashlight under the chin is enough to frighten children, and also why the technique has lived so long in horror films.\n\nBut that power also makes it quick to become a cliché and easy to parody. Unmotivated light from below today often reads as a joke rather than as fear. The best practitioners move it into other emotional territory: Kubrick turns candlelight into an intimate, calculating space, Tarantino turns a glow into fascination. A simple test: if the audience notices the direction of the light before they register the emotion of the scene, the technique has overwhelmed the story.',
  ratings: { difficulty: 2, impact: 4, ubiquity: 2, cost: 1 },
  moods: ['dread', 'unease', 'mystery', 'intimacy'],
  related: [
    { id: 'top-lighting', note: 'The direct opposite: a light over the crown hides the eyes, a light from below throws the shadows up onto the forehead.' },
    { id: 'practical-lighting', note: 'Candles, fire and screens in frame are the most natural way to justify light from below.' },
    { id: 'low-key-lighting', note: 'Under lighting is often the only source in a low-key setup, amid a space sunk in shadow.' },
    { id: 'motivated-lighting', note: 'Whether or not it is motivated decides if light from below reads as realism or as style.' },
    { id: 'chiaroscuro', note: 'Also uses strong contrast to model form, but classical chiaroscuro usually takes raking light from above.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Section on lighting direction and the psychological effect of light placement.' },
    { title: 'Painting with Light', author: 'John Alton', year: 1949, kind: 'book', note: 'Classic book on lighting by a film noir cinematographer.' },
    { title: 'Stage lighting', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Stage_lighting', note: 'History of stage lighting, including footlights.' },
  ],
} satisfies Technique;
