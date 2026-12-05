import type { Technique } from '../../../types';

export default {
  id: 'fisheye-lens',
  category: 'lens',
  name: 'Fisheye Lens',
  nameVi: 'Ống kính mắt cá',
  aliases: ['Fish-eye lens'],
  tagline: 'Takes in nearly the whole hemisphere in front of it in one frame, at the cost of bending every straight line as if seen through a door peephole.',
  definition:
    'A fisheye lens is an ultra-wide lens with a field of view of about 180 degrees, achieved by accepting barrel distortion: every straight line that does not pass through the center of the frame bows outward, more strongly toward the edges. On full frame, a circular fisheye has a focal length of about 8mm and produces a circle in the middle of a black field; a full-frame fisheye that fills the frame is around 15–16mm. On Super 35 or 16mm the equivalent numbers are shorter, roughly 4–10mm.\n\nWhat separates it from an ordinary [[wide-angle-lens|wide-angle lens]] is the projection, not the focal length. A rectilinear wide lens keeps straight lines straight and stretches objects at the edges; a fisheye keeps the size of edge objects roughly correct but bends straight lines. Anything right up against the front element swells like a balloon, and the horizon sags or bulges depending on whether the camera tilts up or down.',
  purpose: [
    'Simulating a non-human gaze: a security camera, a door peephole, a machine, an animal. The audience understands at once that these are not human eyes.',
    'Externalizing a distorted state of mind: drugs, panic and paranoia are translated into a world that is literally warped.',
    'Caricature and comedy: a face pushed up to the lens swells at the nose and shrinks at the body, turning the character into a puppet.',
    'Trapping characters in space: walls, ceiling and floor curve around them like the sides of a fishbowl.',
    'Amplifying energy: movement close to the camera becomes extremely fast and aggressive, which is why skate videos and 1990s hip-hop loved this lens.',
  ],
  whenToUse: [
    'Shots through a peephole, a surveillance camera, the screen of an artificial intelligence or a tracking device.',
    'A few climactic frames of a hallucination, a panic attack or a drunken spell.',
    'Films about confinement and prying, where the architecture needs to look like a cage.',
    'Music videos, extreme sports and action scenes that need the feeling of a camera stuck to the body.',
    'Avoid it in scenes where the audience needs to believe in a real space: the curvature instantly draws attention to the lens.',
  ],
  howTo: [
    'Choose the image type first: a circular fisheye (a circle on a black field, for example 8mm on full frame) gives a peephole feel; a full-frame fisheye (15–16mm full frame, 8–10mm Super 35) gives a curved rectangle.',
    "Check the lens's image circle against the sensor: putting a lens designed for 16mm on a Super 35 camera produces a round black vignette, which can be a mistake or a choice.",
    'Get the camera really close: the main subject 20–60 cm from the front element. Any farther and everything shrinks, leaving the effect as nothing more than an empty curved frame.',
    'Put whatever must stay straight at the center of the frame and on axes passing through the center; put the horizon dead center if you do not want it to sag.',
    "Clear the set for 180 degrees: stands, lights, crew and even the operator's feet slip in easily. Light with practicals or rig fixtures overhead and behind the camera.",
    'Protect the front element: the convex glass cannot take a front filter and scratches very easily when shooting close; use a rear gel filter if the lens has a slot.',
    'On a budget: a manual-focus 8mm or 7.5mm fisheye from a third-party maker, or an action camera; you can straighten or exaggerate the curvature in post.',
  ],
  pitfalls: [
    'Using it like an ordinary wide lens to “fit everything in”: gratuitously bent architecture distracts the audience.',
    'Using it too long: such a strong effect wears out quickly, and after a few minutes it is merely uncomfortable.',
    'Placing a face at the edge of the frame so the head bends and stretches, which looks bad even when unease is the goal.',
    "Getting the camera's shadow, stands and gear in frame because the field of view is so wide; check every edge of the image on the monitor before each take.",
    'Flare and veiling glare when a strong light source is in frame, because the convex front element cannot be shaded by a lens hood.',
  ],
  specs: [
    { label: 'Field of view', value: 'About 180° (diagonally, for the frame-filling type)' },
    { label: 'Focal length (full frame)', value: '8mm circular; 15–16mm frame-filling' },
    { label: 'Focal length (Super 35)', value: 'About 4–6mm circular; 8–10mm frame-filling' },
    { label: 'Distance to subject', value: '20–60 cm for the strongest effect' },
    { label: 'Depth of field', value: 'Almost the entire frame sharp from a few tens of centimeters to infinity' },
  ],
  variants: [
    {
      name: 'Circular fisheye',
      text: 'The image circle is smaller than the sensor, so the picture is a round disc on a black field, covering a full 180 degrees in every direction. Evokes a peephole, a periscope, a spy hole.',
    },
    {
      name: 'Full-frame fisheye',
      text: 'The image circle covers the whole sensor and reaches 180 degrees only on the diagonal. A complete but curved rectangle, the most common type in films and music videos.',
    },
    {
      name: 'Dome fisheye',
      text: 'Dome projection systems such as OMNIMAX (1973) shoot and project with fisheye lenses to fill a hemispherical dome; here the curvature is cancelled out by the shape of the screen itself.',
    },
  ],
  examples: [
    {
      film: 'Seconds',
      year: 1966,
      director: 'John Frankenheimer',
      craft: 'Cinematography: James Wong Howe',
      scene:
        "The final scene: Rock Hudson's character, strapped to a gurney, struggles as he is wheeled down the corridor to the operating room. An ultra-wide lens is pressed close to his face, and the walls and ceiling curve in around him.",
      why: 'James Wong Howe used an ultra-wide, fisheye-style lens to distort face and space, turning the terror of a man who realizes he is about to be eliminated into an image.',
    },
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Geoffrey Unsworth',
      scene: 'Shots from the point of view of the HAL 9000 computer, such as when Bowman holds up his sketches for HAL to see: the astronaut and the cabin appear in a curved, round frame.',
      why: "The fisheye curvature marks a gaze that is not human, one that sees everything and never blinks. The audience shares the machine's point of view at the very moment it decides to kill.",
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Cinematography: Matthew Libatique',
      scene: "Sara Goldfarb, by now hooked on diet pills, sits in the doctor's office. The fisheye makes the room bulge around her while everyone around her moves unnaturally fast.",
      why: 'The curved image and the skewed rhythm of time show that Sara has slipped out of shared reality. The viewer sees the world the way she sees it: warped, rushed and indifferent.',
    },
    {
      film: 'The Favourite',
      year: 2018,
      director: 'Yorgos Lanthimos',
      craft: 'Cinematography: Robbie Ryan',
      scene: 'Abigail and Sarah walk through the palace corridors and bedrooms. A 6mm lens takes in the whole room from floor to ceiling, the walls curving in like the inside of a glass globe.',
      why: "The court appears as a fishbowl: vast yet without an exit. The absurd curvature of the image suits the film's black comedy and its mocking view of power.",
    },
    {
      film: 'Poor Things',
      year: 2023,
      director: 'Yorgos Lanthimos',
      craft: 'Cinematography: Robbie Ryan',
      scene: "Many scenes in Godwin Baxter's house and along Bella's adventures appear in a circular frame with a black border, as if seen through a keyhole or a ship's porthole.",
      why: 'A 4mm lens designed for a smaller film format produces the round image with dark edges. That porthole view turns Bella into an object under observation while also evoking her own childlike curiosity.',
    },
  ],
  history:
    "The name “fisheye” comes from the physicist Robert W. Wood. In 1906 he built a water-filled pinhole camera to find out how a fish sees the world above the water's surface. In 1924, Robin Hill and the Beck company in London made the “Hill Sky Lens,” the first manufactured glass fisheye, used to photograph the entire sky for meteorology. Throughout the first half of the 20th century it was a scientific instrument rather than an artistic tool.\n\nIn the early 1960s, Nikon brought an interchangeable 8mm fisheye to its 35mm SLR system, and curved images quickly appeared in photojournalism and on rock album covers. Cinema picked it up alongside the wave of visual experimentation of the mid-1960s: James Wong Howe used an ultra-wide lens for the paranoid nightmare of Seconds (1966), and [[stanley-kubrick|Kubrick]] used it for HAL's eye in 2001: A Space Odyssey (1968). In 1973 the OMNIMAX dome projection system arrived, built entirely around fisheye lenses.\n\nIn the 1990s the fisheye became an emblem of street culture: skate videos shot on handheld cameras with a fisheye pushed close to the board, and the hip-hop videos of director Hype Williams. After a period of being seen as a dated fad, it returned in art-house cinema in the late 2010s through Yorgos Lanthimos's The Favourite and Poor Things, this time to depict suffocating spaces of power.",
  milestones: [
    { year: '1906', text: "Robert W. Wood builds a water-filled camera simulating a fish's view and coins the name “fish-eye.”" },
    { year: '1924', text: 'Robin Hill and the Beck company (London) build the Hill Sky Lens to photograph the whole sky for meteorology.' },
    { year: 'early 1960s', text: 'Nikon releases an interchangeable 8mm fisheye for 35mm cameras, bringing the fisheye look into the press and popular culture.' },
    { year: '1966', text: 'Seconds: James Wong Howe uses an ultra-wide, fisheye-style lens for the paranoid scenes.' },
    { year: '1968', text: '2001: A Space Odyssey ties the fisheye image to the point of view of the HAL 9000 machine.' },
    { year: '1990s', text: 'Skate videos and hip-hop videos turn the fisheye into a sign of street culture.' },
    { year: '2018', text: 'The Favourite brings a 6mm lens into a period film, reopening the debate about fisheyes in art-house cinema.' },
  ],
  artistry:
    "The fisheye is the least neutral of all lenses. It never lets the audience forget that an optical device stands between them and the character, so its value lies in the moments when that very presence is the point: the gaze of a machine, of a watcher, of a mind that no longer sees the world straight. Kubrick's HAL eye remains the model use because the curvature has an absolute narrative reason.\n\nLanthimos's use of it divided critics. Admirers argued that the curved image exposes the absurdity and confinement of the court without the dialogue having to spell it out; detractors saw it as attention-seeking mannerism, repeated until it lost its effect. Both sides agree on one point: the fisheye cannot survive being gratuitous. In music videos and sports, where energy matters more than the credibility of the space, it has a lasting home; in narrative film it should be used like a pungent spice.",
  ratings: { difficulty: 2, impact: 4, ubiquity: 1, cost: 2 },
  moods: ['unease', 'chaos', 'subjectivity', 'comedy', 'dreamlike'],
  related: [
    { id: 'wide-angle-lens', note: 'Same short-focal-length family but keeps straight lines straight; the fisheye trades straightness for a 180-degree view.' },
    { id: 'point-of-view', note: 'The fisheye often marks the point of view of a machine, a surveillance camera or someone looking through a peephole.' },
    { id: 'dutch-angle', note: 'Another way to throw the world off balance; the two techniques are often layered in hallucination scenes.' },
    { id: 'snorricam', note: "A camera rigged to the actor's body often uses a very wide or fisheye lens to keep both face and surroundings in frame." },
    { id: 'deep-focus', note: 'The extremely short focal length keeps almost everything in the frame sharp, whether you want it or not.' },
    { id: 'handheld', note: 'The fisheye hides shake very well, making it a natural partner for a handheld camera running close to the subject.' },
  ],
  references: [
    { title: "The Filmmaker's Eye: The Language of the Lens", author: 'Gustavo Mercado', year: 2019, kind: 'book', note: 'The section on optical distortion as an expressive tool.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Fisheye lens', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Fisheye_lens' },
  ],
} satisfies Technique;
