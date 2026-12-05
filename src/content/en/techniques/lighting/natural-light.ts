import type { Technique } from '../../../types';

export default {
  id: 'natural-light',
  category: 'lighting',
  name: 'Natural Light',
  nameVi: 'Ánh sáng tự nhiên',
  aliases: ['Available light', 'Ambient light', 'Existing light'],
  tagline: 'No added lamps: the sun, the sky, windows and fire are the only sources, and the cinematographer just chooses the hour and the position.',
  definition:
    "Shooting with natural light means using only sources the crew did not bring: the sun, diffused skylight, the moon, fire. The cinematographer adds no lamps and works instead by choosing the time of day, the camera direction and the actors' positions, shaping the existing light with bounce boards, diffusion and black fabric. The image's contrast and color shift with the hour, shadows fall consistently in one direction, and sometimes there are blown-out highlights or crushed shadows a studio would never allow.\n\nThe broader concept is available light: using every source already present at the location, including streetlights, house lamps and signs. Both differ from [[motivated-lighting]], where movie lights pretend to be a window or the sun, and from practical lighting, where sources in the frame are chosen and adjusted on purpose.",
  purpose: [
    'Authenticity: the light carries the true logic of the place and the hour, and the audience feels they are in a real location rather than on a set.',
    'Freedom for actors and camera: no stands, no cables, no mandatory marks. Wherever the actors go, the camera follows, which suits improvisation and handheld work.',
    "Tying characters to nature and time: the light changes with the clouds, the seasons and the hour, making the film's world feel alive independently of the story.",
    'Creating unrepeatable beauty: sunlight through mist, the sky after rain, a campfire in the wind are things no lamp can fully fake.',
    'Economy and agility: a small crew, fast moves, access to locations where you cannot run power.',
  ],
  whenToUse: [
    'Films shot in vast natural landscapes, where no lighting rig could ever light an entire valley.',
    'Realist and documentary-style films, or films with non-professional actors who need freedom to move.',
    'Day interiors with large windows, good light direction and a schedule that can be built around the sun.',
    'Low-budget projects with a crew of 3–5 people shooting many locations quickly.',
    'Avoid it when a scene with many pages of dialogue has to be shot all day facing one direction, or when the schedule cannot wait for the weather.',
  ],
  howTo: [
    'Scout by the sun: visit the location at the exact time you plan to shoot and use a sun-tracking app (Sun Seeker, PhotoPills) to know where the sun will come from and when. Schedule by the light, not by script order.',
    'Turn the setup to the sun: put the sun behind or three-quarter behind the actor, so the face sits in soft shade. Shoot the wide shots first, when the light is best; close-ups come later because they are easier to shape.',
    'Fill with bounce: white foam core or a 1.2 × 1.2 m bead board placed 1–2 m from the face sends sunlight back; a silver reflector gives a stronger but harsher light. White muslin laid on the ground is enough to lift the eye area.',
    'Create contrast with negative fill: on overcast days light comes from everywhere and faces look flat. Set a 1.2 × 1.2 m or 2.4 × 2.4 m black solid close to one side of the face to bring back the shadow.',
    'Soften hard sunlight: fly a 2.4 × 2.4 m silk or grid cloth over the actor for midday close-ups, or move the scene into the shade of a building or trees.',
    'Interiors: bring the actor to 1–2 m from the window and switch off all the room lights to avoid mixed color. Sheer curtains act as diffusion, white bedsheets as bounce, and black fabric on the room side holds the contrast.',
    'Exposure: protect the highlights and use ND filters to shoot at T2.8–T4 in the sun. As the light fades, open up to T1.4–T2 and raise the EI from 800 to 1600–3200. Lock the white balance at 5600K to keep the true warmth or coolness of each hour.',
    'Maintain continuity: log the time and cloud conditions for every shot. Split long scenes across several days within the same time window, as the crew of The Revenant did.',
  ],
  pitfalls: [
    'Overhead noon sun: at midday the light comes straight down, the eye sockets go black and the nose casts a shadow onto the lips. Avoid this window for scenes with faces, or fly a silk overhead.',
    'Mismatched light within one scene: clouds come and go, the sun moves, and a shot filmed at 9 a.m. does not match one filmed at 11. Work fast, shoot the wide shots first and be ready to wait.',
    'Confusing “natural” with “doing nothing”: leave the light alone and the image looks flat and muddy. Beautiful natural light on screen has almost always been chosen by hour and direction and shaped with bounce and black fabric.',
    'Pushing on after the light is gone: the image is badly underexposed, and lifting it in post only shows noise and lost color.',
    'Mixed color temperatures indoors: 5600K daylight through a window mixed with 3200K incandescent lamps makes skin half blue, half orange. Switch off the house lights or deliberately choose one source as dominant.',
  ],
  specs: [
    { label: 'Color temperature', value: 'Midday sun about 5600K; shade 7000–10000K; low afternoon sun 2500–3500K' },
    { label: 'Best hours', value: 'About 2 hours after sunrise and 2 hours before sunset' },
    { label: 'Shaping tools', value: 'White bounce, reflectors, 2.4 × 2.4 m silk, black solids, ND filters' },
    { label: 'Camera and lens', value: 'EI 800–3200, prime lenses at T1.4–T2 for low light' },
  ],
  variants: [
    {
      name: 'Pure natural light',
      text: 'Only the sun, skylight, moonlight and fire; no bounce, no flagging. Rare in practice, close to documentary shooting.',
    },
    {
      name: 'Shaped natural light',
      text: 'No added lamps, but bounce, diffusion and negative fill control the contrast ratio. Most films described as shot with natural light fall into this category.',
    },
    {
      name: 'Available light',
      text: 'Using every source present at the location, including streetlights, fluorescent tubes and signs. Common in street films and digital night shooting.',
    },
    {
      name: 'Window light',
      text: 'An interior lit only by one window, soft and directional like a Vermeer painting. Easy to do and easy to make beautiful, but dependent on the time of day.',
    },
    {
      name: 'Firelight',
      text: 'A campfire, torches or a fireplace as the only source for a night scene. It needs a very sensitive camera and an acceptance of flickering light.',
    },
  ],
  examples: [
    {
      film: 'Pather Panchali',
      year: 1955,
      director: 'Satyajit Ray',
      craft: 'Cinematography: Subrata Mitra',
      scene:
        'Durga and her little brother Apu run through a field of kash grass to see a train for the first time. The Bengal sky turns the white plumes of grass bright against the black smoke of the locomotive.',
      why: 'The film was shot outdoors on a tiny budget with a cinematographer who was new to the job. The real light of the countryside gives the scene a clarity a studio could hardly match, and it opened the way for a realist cinema in India.',
    },
    {
      film: 'Breathless',
      year: 1960,
      director: 'Jean-Luc Godard',
      craft: 'Cinematography: Raoul Coutard',
      scene:
        'Michel and Patricia walk along the Champs-Élysées among real passersby as she hawks the New York Herald Tribune. The camera moves with them under the Paris sky, with no lights and no street closures.',
      why: 'Coutard used high-speed Ilford HPS still film spliced into rolls so he could shoot in available light. The rough, grainy image with its erratic exposure became a manifesto of the New Wave: cinema could walk out into the street with a camera on its shoulder.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      craft: 'Cinematography: Néstor Almendros; additional photography: Haskell Wexler',
      scene: "In the farmer's house amid the wheat fields, the characters sit near the windows, one side of the face lit, the other fading into shadow. No lamp fills the dark side.",
      why: 'Almendros took Vermeer and silent films as his models and let the windows serve as the main source for day interiors. The images have a painterly depth of light and shade and give the story the feel of a distant memory.',
    },
    {
      film: 'The Celebration',
      year: 1998,
      director: 'Thomas Vinterberg',
      craft: 'Cinematography: Anthony Dod Mantle',
      scene:
        "The father's 60th birthday party at the family hotel. As night falls, the rooms are lit only by candles and house lamps, and the images from the handheld mini DV camera fill with noise.",
      why: 'This is the first Dogme 95 film, bound by the vow to use no special lighting. The light degrades just as the family secrets break open, giving the audience the sense of watching a home video no one was supposed to see.',
    },
    {
      film: 'The Revenant',
      year: 2015,
      director: 'Alejandro G. Iñárritu',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene: "The opening raid: the Arikara attack the trappers' camp on the riverbank in the cold gray light of the forest. The wide-angle camera weaves among men falling in long takes.",
      why: 'Lubezki shot with natural light, mainly on wide 12–21mm lenses. Each day offered only a few hours of suitable light, so the whole crew rehearsed thoroughly and then shot in a short window. Real skylight on snow, water and breath turns the cold into something the audience feels on their skin.',
    },
  ],
  history:
    "Cinema began entirely with natural light because there was no alternative. Edison's Black Maria studio (1893) had an opening roof, and the whole building rotated on a circular track to follow the sun; the studios of the early 20th century were glasshouses hung with muslin. By the 1920s, enclosed stages with electric lights allowed total control, and natural light came to be seen as the stuff of newsreels and cheap pictures.\n\nIt returned as an aesthetic choice after World War II. [[italian-neorealism|Italian Neorealism]] took the camera into bombed-out streets because the studios were no longer usable. The [[french-new-wave|French New Wave]], with Raoul Coutard, used the fast film of photojournalism to shoot without lights. In the 1970s, [[nestor-almendros|Néstor Almendros]] brought the approach into American film: Days of Heaven (1978) shot interiors by window light and exteriors at dusk, and won him an Oscar.\n\nIn 1995 the [[dogme-95|Dogme 95]] manifesto turned shooting without lights into a rule. Sensitive digital cameras then removed most of the technical barriers: [[emmanuel-lubezki|Emmanuel Lubezki]] shot The New World (2005) with Terrence Malick using almost no movie lights, then The Revenant (2015) in the forests and mountains of Canada and Argentina, partly on the large-format Alexa 65.",
  milestones: [
    { year: '1893', text: 'Edison builds the Black Maria, a studio with an opening roof that rotates to follow the sun.' },
    { year: '1945', text: 'Rome, Open City is shot on the real streets of Rome, launching Italian Neorealism.' },
    { year: '1960', text: 'Breathless uses Ilford HPS still film to shoot Paris in available light.' },
    { year: '1978', text: 'Days of Heaven shows that natural light can rival painting; Néstor Almendros wins the Oscar for cinematography.' },
    { year: '1995', text: 'The Dogme 95 manifesto by Lars von Trier and Thomas Vinterberg bans special lighting.' },
    { year: '2015', text: 'The Revenant is shot with natural light on digital cameras; Emmanuel Lubezki wins his third consecutive Oscar.' },
  ],
  artistry:
    "Natural light is often talked about as a virtue: honest, humble, non-interventionist. In reality it is a stricter discipline than lighting with lamps. A cinematographer who does not create light has to wait for it, and the whole crew has to organize itself around a few dozen minutes each day. Almendros's memoir A Man with a Camera shows that he treated observing real light as the starting point of every decision; his images prove that “natural” is the result of choices, not of giving up.\n\nThe limits are just as clear. Natural light cannot be repeated, is hard to keep continuous, and depends on the weather to the point of blowing up budgets; The Revenant is famous partly for its extended schedule and brutal working conditions. The approach also slides easily into a marketing label: many films claim to be shot with natural light while still using large bounces, black solids and heavy grading. That is not wrong, as long as one understands that the value lies in the result on screen, the sense of a real world, rather than in keeping a vow.",
  ratings: { difficulty: 4, impact: 3, ubiquity: 4, cost: 2 },
  moods: ['realism', 'calm', 'awe', 'objectivity', 'intimacy'],
  related: [
    { id: 'magic-hour', note: 'The most beautiful window of natural light, brief and demanding a schedule built around it.' },
    { id: 'motivated-lighting', note: 'The next step when natural light is insufficient or unstable: use lamps that imitate that same natural source.' },
    { id: 'practical-lighting', note: 'Available light at night is mostly practicals: house lamps, streetlights, signs.' },
    { id: 'backlight', note: 'Putting the sun behind the actor is the basic arrangement when shooting exteriors without lights.' },
    { id: 'hard-vs-soft-light', note: 'Direct sun is a hard source, overcast sky and shade are soft sources; choosing the hour also means choosing the quality of light.' },
    { id: 'color-temperature', note: 'Natural light shifts color temperature throughout the day, from orange at dawn to blue in the shade.' },
    { id: 'handheld', note: 'They often go together: no lights, no tripod, a small crew following the actors.' },
  ],
  references: [
    {
      title: 'A Man with a Camera',
      author: 'Néstor Almendros',
      year: 1984,
      kind: 'book',
      note: 'Craft memoir by the cinematographer of Days of Heaven, describing how he worked with available light.',
    },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Documentary about the art of cinematography, with a section on Days of Heaven.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Available light', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Available_light' },
    { title: 'Dogme 95', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Dogme_95' },
  ],
} satisfies Technique;
