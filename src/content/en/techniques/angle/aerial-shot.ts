import type { Technique } from '../../../types';

export default {
  id: 'aerial-shot',
  category: 'angle',
  name: 'Aerial Shot',
  nameVi: 'Cảnh quay trên không',
  aliases: ['Helicopter shot', 'Air-to-air shot', 'Flycam'],
  tagline: 'The camera leaves the ground on a plane, helicopter or drone: the city shrinks to a map and people become moving dots.',
  definition:
    'An aerial shot is filmed from a flying platform: a balloon, an airplane, a helicopter, and today most often a drone. The camera usually sits anywhere from a few dozen to a few hundred meters up, looking down at an angle or straight down, and it reveals terrain, cities, roads and crowds at a scale no position on the ground can offer. It almost always moves, whether following, orbiting or flying in, so it sits at the intersection of camera angle and camera movement.\n\nAn aerial differs from a [[crane-shot|crane shot]], which is limited by the reach of the crane arm, and from an [[overhead-shot|overhead shot]], which only describes a lens pointed straight down, not where the camera is placed. The [[drone-shot|drone shot]] is one way to make an aerial shot, with a language of its own: flying low, skimming close to objects, rising from the ground into the sky in a single move.',
  purpose: [
    'Establishing scale and geography: the audience grasps at once how long the road is, how vast the city is, how far the character is from everything.',
    'Overwhelming the viewer: nature and cities seen from above carry a grandeur the human eye rarely gets to see.',
    'Making characters small: from the air, a person is just a dot in the landscape, which suggests loneliness or insignificance.',
    'Suggesting a godlike or surveilling gaze: the view of a deity, an angel, or someone watching.',
    'Capturing action in the air: dogfights, aircraft and parachute jumps can only be filmed from another flying platform.',
  ],
  whenToUse: [
    'Opening the film or a new chapter, to introduce the world of the story.',
    'Journey scenes: a car on a mountain road, a group crossing the desert.',
    'War, chase and dogfight sequences.',
    "Moments that need to stress a character's loneliness or smallness against nature.",
    "Don't drop in drone shots just because they look nice: aerials that are not tied to the story make a film feel like a travel video.",
  ],
  howTo: [
    'Choose the platform for the shot: a drone for low altitude and close passes over objects; a helicopter with an externally mounted gimbal for high altitude, high speed and heavy camera and lens packages; an airplane for dogfights.',
    'Apply for flight permits early: most countries tightly regulate airspace, with no-fly zones around airports, military sites and populated areas. Build permit time into the production schedule.',
    'Plan the flight path with the pilot and the camera operator: start point, altitude, speed, sun direction.',
    'Lenses: wide 18–35mm (Super 35) for sweeping terrain; a long zoom on a helicopter gimbal to track a car or person from a distance without disturbing the subject.',
    'Shoot when shadows are long, early morning or late afternoon, so the terrain has volume; midday light flattens the ground.',
    'Keep the movement slow, steady and purposeful: fly toward the subject, orbit around it, or rise to reveal the space.',
    'On a low budget: a consumer drone shooting 4K in a log color profile; leave extra room in the frame for stabilization and reframing in post.',
  ],
  pitfalls: [
    "Beautiful aerials that don't connect to the characters break the film's rhythm. Tie each flight to an action or a meaning.",
    'Movement that is too fast or shaky ruins the feeling of flight. Fly slower than you think.',
    'The shadow of the helicopter or drone creeps into frame when flying with the sun behind you. Check the sun direction before takeoff.',
    'Breaking flight regulations or flying over crowds: the legal and safety risks outweigh any visual payoff.',
  ],
  specs: [
    { label: 'Altitude', value: 'A few dozen to a few hundred meters' },
    { label: 'Lens', value: '18–35mm, or a long zoom on a gimbal' },
    { label: 'Equipment', value: 'Drone, helicopter with gimbal mount, airplane' },
    { label: 'Crew', value: 'Pilot, camera operator, safety supervisor' },
  ],
  variants: [
    {
      name: 'Helicopter',
      text: 'The dominant method for decades: high, fast and able to carry large cameras, but expensive, loud and dependent on a professional pilot.',
    },
    {
      name: 'Air-to-air',
      text: 'A camera on one aircraft films another aircraft, used for dogfights and aviation films.',
    },
    {
      name: 'Drone',
      text: 'Cheap, flexible, able to fly low and close to objects; common at every production level since the 2010s.',
    },
    {
      name: 'Straight-down aerial',
      text: 'The camera looks vertically down at the ground from high above, turning the landscape into a map or a pattern.',
    },
  ],
  examples: [
    {
      film: 'Wings',
      year: 1927,
      director: 'William A. Wellman',
      craft: 'Cinematography: Harry Perry',
      scene: 'Dogfights over the French front in World War I. Cameras mounted on airplanes capture real aircraft banking, firing and diving through the clouds.',
      why: "Wellman, a wartime pilot himself, insisted on real aerial photography instead of miniatures. The authentic sense of speed and altitude drives the film's appeal, and it won Best Picture at the first Academy Awards.",
    },
    {
      film: 'The Sound of Music',
      year: 1965,
      director: 'Robert Wise',
      craft: 'Cinematography: Ted D. McCord',
      scene: 'At the opening, the camera flies over the snowy peaks of the Alps, across lakes, forests and meadows, then descends toward the hilltop where Maria spins and begins to sing.',
      why: "The long flight links majestic nature to one small singing person, turning the establishing shot into a statement about the character's free spirit.",
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      craft: 'Cinematography: Vittorio Storaro',
      scene:
        "Kilgore's helicopter squadron flies over the sea blasting Wagner's Ride of the Valkyries from loudspeakers, then attacks a coastal village. The camera films from the air and from helicopters flying in formation.",
      why: 'The aerial view makes the attack both thrilling and terrifying: the audience is swept up in the exhilaration of the formation, then witnesses its destructive power on the ground.',
    },
    {
      film: 'Wings of Desire',
      year: 1987,
      director: 'Wim Wenders',
      craft: 'Cinematography: Henri Alekan',
      scene: 'Two angels, Damiel and Cassiel, watch over West Berlin. The camera glides over rooftops, streets and courtyards, then descends to hear the thoughts of ordinary people.',
      why: "The aerials here are not about establishing location but about the angels' point of view: observing and understanding without being able to touch. The film keeps that gaze in black and white and switches to color only when Damiel becomes human.",
    },
    {
      film: 'Dunkirk',
      year: 2017,
      director: 'Christopher Nolan',
      craft: 'Cinematography: Hoyte van Hoytema',
      scene: 'Pilot Farrier flies his Spitfire in pursuit of German planes over the English Channel. IMAX cameras mounted on real aircraft and on a parallel camera plane capture the dogfight.',
      why: "The open sky and sea in IMAX contrast with the cramped beach. The air storyline is one of the film's three timelines, so its altitude becomes a narrative rhythm of its own.",
    },
  ],
  history:
    "Aerial photography predates cinema: in 1858 the photographer Nadar photographed Paris from a balloon. Once the motion picture camera arrived, early filmmakers quickly took it up in balloons and airplanes. World War I pushed aerial photography forward for reconnaissance, and after the war Hollywood drew on both the pilots and that experience. William A. Wellman's Wings (1927) and Howard Hughes's Hell's Angels (1930) staged dogfights with real aircraft, at a cost that included fatal accidents during the filming of Hell's Angels.\n\nThe helicopter transformed aerial filming in the 1950s and 1960s: it could fly slowly, hover and drop low. Vibration-isolating mounts on the outside of the helicopter allowed large cameras and lenses while keeping the image steady. Openings like The Sound of Music (1965) and The Shining (1980) became models of the aerial establishing shot.\n\nFrom the 2000s, remote-controlled gyro-stabilized gimbals such as the Cineflex delivered even steadier images; the BBC documentary series Planet Earth (2006) used one to film wildlife from helicopters at a distance great enough not to frighten the animals. In the 2010s, drones carrying high-quality cameras made aerials far cheaper, bringing them to independent films, music videos and television. Because they are so easy to get, drone shots now slide easily into cliché, while directors such as [[christopher-nolan|Christopher Nolan]] still return to real aircraft for a physical sense of authenticity.",
  milestones: [
    { year: '1858', text: 'Nadar photographs Paris from a balloon, often credited as the first aerial photograph.' },
    { year: '1927', text: 'Wings stages dogfights with cameras mounted on real aircraft and wins Best Picture at the first Academy Awards.' },
    { year: '1930', text: "Howard Hughes's Hell's Angels stages dogfights on a massive scale, with fatal accidents during production." },
    { year: '1965', text: "The Sound of Music opens with a helicopter flight over the Alps to Maria's hilltop." },
    { year: '2006', text: "The BBC's Planet Earth uses a Cineflex gimbal on helicopters to film wildlife from a distance." },
    { year: '2010s', text: 'Drones carrying high-quality cameras make aerial shots common at every production level.' },
  ],
  artistry:
    'An aerial shot carries a point of view: to look from above is to look with distance, sometimes with power. Wenders uses it for the gaze of angels, Kubrick for a stalking gaze trailing the small car in The Shining, Coppola for the dangerous exhilaration of military might. Tied to a point of view like that, an aerial is not just beautiful but meaningful.\n\nDrones have democratized the technique and cheapened it at the same time. Golden-hour flights over a city or a beach appear in countless videos, and audiences have begun to read them as a sign of tourism advertising rather than cinema. A drone shot dropped in just to make a film look grand is often seen as a mark of visual laziness. The aerial shot is still powerful when it can answer the question of who is looking down from up there, and when the film saves it for a moment that only altitude can express.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 4 },
  moods: ['awe', 'isolation', 'objectivity', 'power'],
  related: [
    { id: 'drone-shot', note: 'The most common way to make one today, with its own language: flying low, skimming close to objects, rising from the ground into the sky.' },
    { id: 'crane-shot', note: 'Also lifts the camera high, but is limited by the reach of the crane arm, in exchange for precision and repeatability.' },
    { id: 'overhead-shot', note: 'An aerial looking straight down is an overhead shot on a large scale.' },
    { id: 'establishing-shot', note: 'Aerials are a familiar way to establish a city, mountains or a journey.' },
    { id: 'extreme-wide-shot', note: 'Most aerials are extreme wide shots in which people are tiny dots.' },
    { id: 'high-angle', note: 'On a smaller scale, a high angle also places the audience looking down on a character.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Wings (1927 film)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Wings_(1927_film)' },
    { title: 'Aerial photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Aerial_photography' },
  ],
} satisfies Technique;
