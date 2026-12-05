import type { Technique } from '../../../types';

export default {
  id: 'time-lapse',
  category: 'time',
  name: 'Time-Lapse',
  nameVi: 'Tua nhanh thời gian',
  aliases: ['Timelapse', 'Time-lapse photography', 'Hyperlapse'],
  tagline: 'Each frame taken seconds or hours apart: clouds roll like waterfalls, flowers burst open, cities breathe to the rhythm of day and night.',
  definition:
    'Time-lapse is the technique of capturing single frames at regular intervals, from one second to several hours, then playing them back continuously at standard speed. A three-hour afternoon shrinks into ten seconds: clouds roll like waterfalls, sunlight sweeps across a building, crowds become a current, flowers open before your eyes. Processes too slow for the naked eye to notice suddenly take on shape and rhythm.\n\nIn principle, time-lapse is [[fast-motion]] pushed to the extreme, but the method of capture is entirely different: the camera does not film continuously but takes single frames via a timer (intervalometer). The compression factor often reaches hundreds or thousands of times, which changes the nature of the image: we are no longer watching an event but the workings of time itself.',
  purpose: [
    'Showing what the naked eye cannot see: plants growing, flowers opening, clouds forming, a city turning from day to night.',
    'Marking the passage of time: a time-lapse shot replaces a “years later” title, compressing a season or a year into a few seconds.',
    'Turning people into a system: accelerated crowds and traffic become flows, suggesting a society running like a machine.',
    'Creating awe at the scale of nature: a rotating sky, drifting stars and rising and falling tides place humans within the rhythm of the cosmos.',
    'Transitions and pacing: opening or closing a chapter with a changing space instead of with a character.',
  ],
  whenToUse: [
    'Openings or transitions, introducing a city or landscape through a movement of time.',
    'When you need to compress a long stretch of time: construction, harvests, aging, decay.',
    'Science and nature documentaries, or non-narrative films about the relationship between people and their environment.',
    'Scenes where a character stands still while the world around them rushes by, to express loneliness or being out of step.',
    'Do not use it as a default insert between sequences: the city time-lapse has become a cliché of television dramas and corporate videos.',
  ],
  howTo: [
    'Calculate the number of frames and the interval: frames = desired duration × fps; interval = event duration ÷ frames. Compressing one hour of drifting clouds into 10 seconds at 24 fps needs 240 frames, each taken 15 seconds apart.',
    'Choose the interval according to the subject: 1–2 seconds for traffic and crowds, 3–10 seconds for clouds, 5–15 seconds for sunsets, 20–30 seconds with long exposures for starry skies, several minutes to several hours for plants.',
    'Lock the camera down completely: a heavy tripod, a hanging sandbag, every joint tightened, lens stabilization turned off. Even a tiny shift between frames becomes a jolt in the final result.',
    'Switch everything to manual: exposure, white balance, focus. Auto modes make brightness and color jump between frames, causing flicker.',
    'Choose the shutter speed for the blur you want: exposing for about half the interval gives smooth motion, for example a 1 second exposure at a 2 second interval, using ND in daylight. A fast shutter gives a sharp image but jerky motion.',
    'If you want the camera to move, use a slider or motion control head that shifts slightly between frames. Day-to-night shots require gradual exposure adjustment and then deflickering with software such as LRTimelapse.',
    'Shoot RAW at a higher resolution than the output frame to leave room for cropping, stabilization or pan and zoom moves in post; assemble the image sequence into a 24 or 25 fps clip.',
    'The budget option: the time-lapse mode on a phone or action camera, on a small tripod, is enough for clouds, streets and sunsets.',
  ],
  pitfalls: [
    'Flicker from leaving auto modes on or from the mechanical aperture closing inconsistently between frames. Go fully manual and deflicker in post.',
    'The wrong interval: too short and the subject has not had time to change, too long and the motion becomes jerky. Shoot a test for a few minutes and review it before committing to a whole session.',
    'Running out of battery or filling the memory card in the middle of a scene lasting several hours. Use external power and calculate storage in advance.',
    'Overusing it as decorative filler: if it carries no meaning about time or scale, a time-lapse is just pretty wallpaper.',
  ],
  specs: [
    { label: 'Formula', value: 'Frames = output seconds × fps; interval = real time ÷ frames' },
    { label: 'Interval', value: '1–2 seconds for streets, 3–10 seconds for clouds, 20–30 seconds for starry skies' },
    { label: 'Shutter', value: 'About half the interval for smooth motion' },
    { label: 'Equipment', value: 'Intervalometer, heavy tripod, ND, motion control slider' },
  ],
  variants: [
    { name: 'Static time-lapse', text: 'The camera stays still and only the world within the frame changes. The basic and easiest form.' },
    {
      name: 'Motion time-lapse',
      text: 'The camera moves very slowly on a slider or motion control head between frames, creating a seamless slide or pan lasting hours.',
    },
    {
      name: 'Hyperlapse',
      text: 'The operator moves a large distance between frames, often walking along a street, then stabilizes the image in post; the camera seems to fly through space.',
    },
    {
      name: 'Day to night (holy grail)',
      text: 'Capturing the full transition of light from day to night or the reverse, which requires gradual exposure adjustment and careful deflickering.',
    },
    {
      name: 'Scientific time-lapse',
      text: 'Flowers, fungi and cells recorded over many days under controlled lighting; the foundation of science films since the early 20th century.',
    },
    {
      name: 'CGI time-lapse',
      text: 'Compressed time built entirely with visual effects when it cannot be shot for real, such as a building rising over several years.',
    },
  ],
  examples: [
    {
      film: 'The Birth of a Flower',
      year: 1910,
      director: 'F. Percy Smith',
      scene: 'A British science short: flowers bud and unfurl their petals one after another in a few seconds on screen, each captured frame by frame over many hours.',
      why: 'Audiences in 1910 saw plants “move” for the first time. Time-lapse turned an invisible process into spectacle and paved the way for the natural history film.',
    },
    {
      film: 'Koyaanisqatsi',
      year: 1982,
      director: 'Godfrey Reggio',
      craft: 'Cinematography: Ron Fricke',
      scene:
        'Clouds surge over cliffs like ocean waves, cloud shadows drift across the desert, then the city: traffic becomes streams of light, people on escalators and train platforms are herded along like goods on a conveyor belt, over Philip Glass’s repetitive score.',
      why: 'With no dialogue and no characters, time-lapse becomes an argument: compressed modern life shows humans swept up in an unbalanced machine, exactly as the title means in the Hopi language.',
    },
    {
      film: 'Baraka',
      year: 1992,
      director: 'Ron Fricke',
      craft: 'Cinematography: Ron Fricke',
      scene: 'Shot on 70mm film in more than twenty countries: clouds and sunlight glide over temples and mountains, and crowds in great cities flow like blood through veins.',
      why: 'Fricke used a self-built motion control system to keep the camera sliding slowly throughout the time-lapse shots, taking the technique to the largest film format. The film has no words but sets cultures side by side within the same rhythm of time.',
    },
    {
      film: 'Zodiac',
      year: 2007,
      director: 'David Fincher',
      craft: 'Cinematography: Harris Savides',
      scene:
        'Midway through the film, a time-lapse shot shows San Francisco’s Transamerica Pyramid being built from its foundations to its spire, while the hunt for the killer remains stuck in place.',
      why: 'Instead of a title card announcing the years, the rising tower lets the audience feel time passing through the body of the city itself, and see how long the characters’ obsession drags on.',
    },
  ],
  history:
    "The idea of capturing frames at intervals to compress time appeared almost at the same moment as cinema. One of the early examples often cited is Georges Méliès’s Carrefour de l'Opéra (1897), which recorded a Paris intersection at a very low speed. The British science filmmaker F. Percy Smith brought time-lapse to biology with The Birth of a Flower (1910), and for decades afterward the technique belonged mainly to science and educational films about plants, weather and insects.\n\nFiction films used time-lapse sporadically, mostly for time transitions. The turning point came with Koyaanisqatsi (1982) by Godfrey Reggio and cinematographer Ron Fricke, where time-lapse became the entire language of a film. Fricke went on with Baraka (1992) and Samsara (2011), building motion control systems so the camera could move throughout long time-lapse shots on 70mm film.\n\nIn the digital camera era, especially once DSLRs could shoot thousands of high-quality RAW images from the late 2000s, time-lapse became cheap and widespread. Deflickering software, affordable motion control sliders and time-lapse modes on phones turned it into a mass-market tool, from nature documentaries to travel videos. Fiction films also build time-lapses in CGI when they cannot be shot for real, like the Transamerica Pyramid rising in [[david-fincher|David Fincher]]’s Zodiac (2007).",
  milestones: [
    { year: '1897', text: "Georges Méliès’s Carrefour de l'Opéra is often cited as one of the earliest examples of time-lapse." },
    { year: '1910', text: 'F. Percy Smith makes The Birth of a Flower, starting the tradition of time-lapse in science films.' },
    { year: '1982', text: 'Koyaanisqatsi turns time-lapse into the main language of an entire film.' },
    { year: '1992', text: 'Ron Fricke’s Baraka brings motion-controlled moving time-lapse to 70mm film.' },
    { year: 'Late 2000s', text: 'DSLRs and deflickering software make high-quality time-lapse cheap and widespread.' },
    { year: '2007', text: 'Zodiac uses a CGI-built time-lapse to measure the time of an investigation spanning many years.' },
  ],
  artistry:
    'Time-lapse changes cinema’s scale of measurement: instead of following a character in real time, it lets us see from the vantage of clouds, mountains and cities. In Koyaanisqatsi, that shift in scale becomes critique: accelerated humans look like machines, and the audience draws its own conclusions about the pace of modern life without a word of commentary.\n\nBut precisely because it is instantly beautiful, time-lapse is one of the most overused techniques. Clouds drifting over a glass tower have become a formula of corporate videos, travel films and transitions in television dramas. The valuable uses in fiction film usually tie time-lapse to a character’s sense of time, as Zodiac uses a rising tower to measure an obsession lasting years, rather than simply filling the gap between two scenes.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 2 },
  moods: ['awe', 'calm', 'energy', 'objectivity'],
  related: [
    { id: 'fast-motion', note: 'The same principle of compressing time but filmed continuously, with far less acceleration.' },
    { id: 'frame-rate', note: 'Time-lapse is the case of extremely low capture fps, sometimes less than one frame per minute.' },
    { id: 'shutter-angle', note: 'The length of exposure relative to the interval decides whether motion is smooth or jerky.' },
    { id: 'motion-control', note: 'Allows the camera to move precisely over hours in a motion time-lapse.' },
    { id: 'establishing-shot', note: 'City time-lapses often serve as establishing shots.' },
    { id: 'slow-motion', note: 'The opposite extreme: stretching a moment instead of compressing hours.' },
  ],
  references: [
    { title: 'Koyaanisqatsi', author: 'Godfrey Reggio', year: 1982, kind: 'film', note: 'The film that turned time-lapse into its main language.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Time-lapse photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Time-lapse_photography' },
  ],
} satisfies Technique;
