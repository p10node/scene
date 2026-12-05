import type { Technique } from '../../../types';

export default {
  id: 'motivated-lighting',
  category: 'lighting',
  name: 'Motivated Lighting',
  nameVi: 'Ánh sáng có động cơ',
  aliases: ['Source lighting', 'Motivated light'],
  tagline: "Every streak of light on a character's face has a reason in the film's world: a window, a desk lamp, firelight or a screen.",
  definition:
    'Motivated lighting is the principle of placing lights so that every source on set imitates a plausible source in the world of the film: a window, a ceiling fixture, a desk lamp, firelight, car headlights, a screen. That source may appear in the frame or only be implied off-screen, but the direction, height, color and quality of the movie light must match it. The audience never sees the lamps, only a room with light in it.\n\nUnlike [[practical-lighting]], which consists of the real lamps sitting in the frame, motivation is a logic: real lamps are usually too weak, so they have to be reinforced by movie lights placed in the same direction. Unlike [[natural-light]], motivated lighting is still created entirely with equipment. It also stands in opposition to the star lighting of classical Hollywood, where the key light was placed wherever it best flattered the face, regardless of what sources the room had.',
  purpose: [
    'Building belief: when light has a clear origin, the audience forgets the set and accepts the space as a real place.',
    'Keeping light direction consistent across cuts: once you know where the window is, every shot in the scene is lit from that side, and the space does not jump when cutting from wide to close.',
    'Turning changes in light into events: a lamp going out, a door opening, a car passing, the sun setting all become storytelling actions rather than mere technique.',
    'Evoking period, time of day and social class: 18th-century candlelight, office fluorescents and sodium streetlights all speak about the world the characters live in.',
    'Allowing exaggeration without giving the game away: a window can blow out, moonlight can be bluer than reality, as long as the direction and logic of the source hold.',
  ],
  whenToUse: [
    'Dramas, realist films and period pieces that want to recreate the feel of light in a given era.',
    'Scenes with changes in light within the scene: switching a lamp on or off, dawn, a thunderstorm, a car passing a window.',
    'Night interiors, where every pool of light needs a reason so the space does not look like a stage.',
    'Long takes or a camera moving through 360 degrees, when movie lights cannot stand on the floor and have to be hidden in the set itself.',
    'Not required in expressionist films, musicals or supernatural horror, where illogical light is precisely the point.',
  ],
  howTo: [
    'Read the script and scout the location to map the sources: which way the windows face, which lamps are in the room, what time the scene takes place, what the weather is. Draw a lighting plot for each scene.',
    'For each source, place a movie light in the same direction and at the same height: for a daytime window, an HMI or high-output LED outside, shining through a 2.4–3.6 m silk frame; for a desk lamp, a small LED hidden in the shade or a brighter bulb on a dimmer.',
    'Keep a plausible falloff with distance: the area near the window is bright, the far corner of the room gets progressively darker. Do not let the back wall be as bright as the face of a character standing right next to the source.',
    'Match color temperature to the source: candles around 1,900K, incandescent bulbs around 2,700–3,200K, daylight around 5,600K, sodium lamps leaning orange, old fluorescents with a green cast. Decide which to keep accurate and which to exaggerate.',
    'Fill needs motivation too: light bouncing off pale walls, a tabletop, a sheet of paper, the floor. Use bounce boards and reflectors instead of a fill light set next to the camera.',
    'Block to the source: have actors turn toward the window at key moments and turn away when you want them harder to read; move them through different pools of light to create rhythm.',
    'Program lighting events with dimmers and a DMX console: a lamp coming on exactly when the actor hits the switch, a rotating gobo for the shadow of a passing car, flicker for TVs and fire. Rehearse the timing with the actors before shooting.',
    'On a budget: use the real window as the key, bounce with white foam core, replace practical bulbs with brighter LEDs, and schedule the shoot for the hours when the sun comes from the right direction.',
  ],
  pitfalls: [
    'Practicals blowing out or too dim for the scene: bring them down on a dimmer, wrap ND inside the shade, or swap in a bulb of the right wattage.',
    'Light direction jumping between shots because each angle was relit to look pretty: keep to the source map and check it again before every setup.',
    'Multiple shadows for a single source: one desk lamp and a character with three shadows, and the logic collapses. One source, one main shadow.',
    'Turning motivation into a prison: sticking too rigidly to reality leaves actors lost in shadow or the image flat. Motivation is the starting point; the cinematographer is still allowed to push and pull.',
    'Moonlight as bright as day and as blue as stage lighting: lower the intensity, reduce the saturation and keep most of the frame dark.',
  ],
  specs: [
    { label: 'Daylight through a window', value: 'HMI or high-output LED outside the window, through a silk frame' },
    { label: 'Source color temperature', value: 'From about 1,900K (candle) to 5,600K (daylight)' },
    { label: 'Control', value: 'Dimmers, DMX console, flags, gobos, flicker effects' },
    { label: 'Documentation', value: 'Lighting plot for each scene, location scout photos' },
  ],
  variants: [
    {
      name: 'Source in frame',
      text: 'A lamp, a candle or a screen appears in the image and is reinforced by a movie light from the same direction. The audience sees both the source and its effect.',
    },
    {
      name: 'Off-screen source',
      text: 'A window, streetlight, moonlight or sign sits outside the frame and is only implied by the direction, color and shape of the light on the walls and faces.',
    },
    {
      name: 'Event lighting',
      text: 'Changes in light tied to action: a lamp switched on, a door opening, a car sweeping past, a lightning strike. The light takes part directly in the story.',
    },
    {
      name: 'Heightened motivation',
      text: 'Keeping the direction and logic of the source but pushing intensity, color or contrast far beyond reality to serve the emotion, such as blue moonlight or a blown-out window.',
    },
  ],
  examples: [
    {
      film: 'Winter Light',
      year: 1963,
      director: 'Ingmar Bergman',
      craft: 'Cinematography: Sven Nykvist',
      scene:
        'Pastor Tomas holds a service in a country church before a handful of chilly parishioners on a winter midday. The light is gray and soft, as if coming from the windows, and casts almost no shadow on the faces.',
      why: 'Nykvist recalled that he and Bergman sat in a real church for hours watching the winter light change, then recreated it instead of using a hard classical key light. That light without dramatic source is the very atmosphere of a faith going out.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      craft: 'Cinematography: Néstor Almendros; additional photography: Haskell Wexler',
      scene:
        "The interiors of the farmer's wooden house in Texas: light enters through windows on one side, falling across the characters' faces and letting the depths of the room sink gradually into shadow.",
      why: 'Almendros kept the interiors faithful to the one-sided logic of the windows, close to the way classical painting lit interiors. The images look as if they were lit by that very day, and their beauty comes from the simplicity of a single source.',
    },
    {
      film: 'No Country for Old Men',
      year: 2007,
      director: 'Joel Coen & Ethan Coen',
      craft: 'Cinematography: Roger Deakins',
      scene:
        'Llewelyn sits in a dark hotel room, gun aimed at the door. Through the gap under the door, he sees the shadows of two feet standing in the hallway, then the strip of light abruptly goes out.',
      why: 'All the tension is told through one real source: the hallway light. When the strip of light quietly vanishes, the audience understands the killer is right on the other side of the door, and the disappearance of light becomes the most frightening event in the scene.',
    },
    {
      film: 'Skyfall',
      year: 2012,
      director: 'Sam Mendes',
      craft: 'Cinematography: Roger Deakins',
      scene:
        'Bond chases an assassin to the upper floors of a glass tower in Shanghai. The room is dark, the only light coming from giant advertising screens outside, turning the two men into black shapes fighting in front of shimmering moving images.',
      why: 'Instead of lighting the actors, Deakins let the screens outside do all the lighting. The result is entirely plausible and highly theatrical at once, proof that motivated does not mean bland.',
    },
  ],
  history:
    "Classical Hollywood lit for the star first and the room second. The [[three-point-lighting|three-point]] setup let the key light stand wherever it made the face most beautiful, and audiences accepted evenly lit rooms with no clear source. Film noir and certain cinematographers such as John Alton used real sources like streetlights and window blinds as a starting point, but they remained the exception.\n\nThe big shift came from Europe in the late 1950s and 1960s. The location shooting of the [[french-new-wave|French New Wave]] forced cinematographers such as [[raoul-coutard|Raoul Coutard]] to bounce lights off ceilings and walls to simulate natural light. [[sven-nykvist|Sven Nykvist]] and Bergman abandoned hard classical lighting in search of a soft light with a clear origin. [[nestor-almendros|Néstor Almendros]], who shot for Rohmer, Truffaut and later Malick, turned source logic into a principle of professional ethics and set it out in his craft memoir A Man with a Camera.\n\nThe 1970s carried this thinking into Hollywood: Barry Lyndon (1975) shot its night interiors by candlelight alone, and Days of Heaven (1978) kept its light faithful to the windows. Faster film stocks, then digital cameras, small LEDs and wireless control made hiding lights in the set ever easier. Today motivated lighting is the default for most dramas, and the cinematographer's first question before every scene is usually: where is this light coming from?",
  milestones: [
    {
      year: '1949',
      text: 'John Alton, cinematographer of many noirs, publishes Painting with Light, one of the earliest books on the craft of lighting written by a working Hollywood cinematographer.',
    },
    { year: '1960s', text: 'Raoul Coutard and the New Wave cinematographers bounce light off ceilings and walls to recreate natural light in real locations.' },
    { year: '1963', text: 'Winter Light: Nykvist and Bergman recreate the winter light of a church in place of a hard key light.' },
    { year: '1975', text: 'Barry Lyndon shoots its night interiors by candlelight alone thanks to an f/0.7 lens, pushing motivated lighting to its limit.' },
    { year: '1978', text: "Almendros's Days of Heaven keeps its interiors faithful to window logic and becomes a benchmark for the next generation." },
    { year: '2010s', text: 'Small LEDs, battery power and wireless control make it possible to hide light sources in the set even in complex long takes.' },
  ],
  artistry:
    'Motivated lighting is the art of invisibility. At its best, the audience never thinks about lamps; they simply feel that the afternoon is waning, the room is stifling, or the fire is dying down. The most respected cinematographers of the second half of the 20th century, from Nykvist and Almendros to [[roger-deakins|Roger Deakins]], built their styles on the question of the source and proved that obeying logic does not mean giving up beauty.\n\nThe limit of the principle is that it can harden into a mechanical realism. Some critics and cinematographers point out that the obsession with being “true to source” has made many contemporary films dark, flat and alike, while the illogical light of expressionist films or musicals keeps a power of its own. The best way to use it is to treat motivation as grammar: know the rules well enough to bend them on purpose, as when moonlight is bluer than reality or a window glows twice as bright to tell a moment.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 3 },
  moods: ['realism', 'intimacy', 'calm', 'tension'],
  related: [
    { id: 'practical-lighting', note: 'The real lamp in frame is the most visible motivation; motivated lighting is the entire reinforcement system built around it.' },
    { id: 'natural-light', note: 'Uses only existing light; motivated lighting imitates that logic with equipment so it can be controlled.' },
    { id: 'three-point-lighting', note: 'The opposite mindset: place lights for the face first, for the sources in the set second.' },
    { id: 'hard-vs-soft-light', note: 'The quality of light must match the source: direct sun is hard, an overcast window is soft.' },
    { id: 'color-temperature', note: 'Every source has its own color; matching color temperature is half the job of motivated lighting.' },
    { id: 'low-key-lighting', note: 'A low-key scene is most convincing when each of its rare pools of light has a clear source.' },
  ],
  references: [
    { title: 'A Man with a Camera', author: 'Néstor Almendros', year: 1984, kind: 'book', note: "Almendros's craft memoir, setting out his philosophy of lighting from real sources." },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Documentary on the history of the art of cinematography, in which many cinematographers discuss how they light.' },
    { title: 'Winter Light', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Winter_Light' },
  ],
} satisfies Technique;
