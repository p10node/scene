import type { Technique } from '../../../types';

export default {
  id: 'practical-lighting',
  category: 'lighting',
  name: 'Practical Lighting',
  nameVi: 'Đèn trong khung hình',
  aliases: ['Practicals', 'Practical light'],
  tagline: 'The desk lamp, the candle or the neon sign sitting right in the frame is both a prop and a real source lighting the scene.',
  definition:
    'A practical is any light source that appears in the frame as part of the set: a desk lamp, a ceiling fixture, a candle, an oil lamp, a neon sign, a TV screen, car headlights, an open fridge. Practical lighting means letting those sources do real work, actually lighting faces and space, instead of just sitting there as set dressing while movie lights outside the frame carry the load.\n\nThe technique sits between two neighboring concepts. [[natural-light|Natural light]] uses whatever is already there, whereas practicals are chosen, placed and dimmed with intent. [[motivated-lighting]] uses lamps outside the frame to fake a plausible source; the practical is that plausible source, visible on screen. In practice the two usually go together: the desk lamp in frame establishes the logic, and a small light hidden off-screen adds a little more to the face.',
  purpose: [
    'Creating a sense of reality: the audience sees the source and sees light falling from exactly that spot, so they believe in the space without having to think about it.',
    'Freeing the camera and the actors: when the lights are part of the set, the camera can turn 360° and hold long takes, and actors can move freely without revealing a stand.',
    'Building atmosphere through pools of light: each practical creates a small island of brightness in the dark, giving the frame depth and giving night scenes a cozy, private or lonely feel.',
    'Telling the story through props: a character switching on a lamp, blowing out a candle, opening the fridge or lighting a cigarette changes the light with the action, a way of shifting the state of the scene within the frame.',
    'Setting color and period: candles and oil lamps for the 18th century, yellow incandescent bulbs for an old apartment, neon and fluorescent tubes for the city at night.',
  ],
  whenToUse: [
    'Night interiors: bedrooms, bars, dinner tables, offices after hours.',
    'Long takes or handheld cameras moving all over the room, where there is nowhere left to hide a light.',
    'Period films that want to recreate the world before electricity.',
    'Low-budget, small-crew projects: a few good bulbs can replace an entire grip truck.',
    'Do not rely entirely on practicals when the scene needs a clear, beautiful face in the commercial sense; desk-lamp light usually sits low, is harsh, and changes with every step the actor takes.',
  ],
  howTo: [
    "Work with the production designer from prep: decide on the type of fixture, its position and its shade according to the blocking. A practical should be 0.5–1.5 m from the actor's face and sit behind or beside them relative to the camera, so the light models the face rather than flattening it.",
    'Swap the bulbs: use 25–60 W incandescent bulbs or LED bulbs with a CRI of 95 or higher at 2700–3200K, all running through dimmers. Test LEDs at the shutter speed you are using to avoid flicker and rolling bands.',
    'Set exposure for the face: camera at EI 800–1600, lens at T1.4–T2.8. Adjust the dimmer so the lampshade is about 2–3 stops brighter than the skin; check the waveform or false color, and do not let the shade clip.',
    'Treat the shade: line the half of the shade facing the camera with diffusion paper (such as 216) or ND gel, so the lens side of the lamp calms down while the side facing the actor stays bright. A bare bulb visible in frame can be sprayed with dulling spray or masked with black tape on the camera side.',
    'Supplement the light: hide a small source off-screen, from the same direction and in the same color as the practical (an LED tube, a small panel through diffusion, a paper lantern), and lift the face 0.5–1 stop. The audience will believe it is the light of the lamp in frame.',
    'Preserve contrast: set negative fill on the opposite side and use flags to cut spill on the walls. A room with three or four distinct pools of light looks better than an evenly lit one.',
    'With candles: use candles with two or three wicks for a bigger flame, place several close to the face, and open up to T1.3–T2 at EI 1600–3200. You can also hide a flickering LED strip at 1800–2000K.',
    'On a budget: household desk and floor lamps, string lights, paper lanterns, laptop screens, phones. Fit stronger bulbs, add inline dimmers and move the lamps for each shot size.',
  ],
  pitfalls: [
    "The lampshade blows out to white while the actor's face is underexposed: the audience's eye gets pulled to the lamp. Bring down the dimmer, line the shade with ND and lift the face with a hidden source.",
    'A lamp in frame that lights nothing: the light on the face comes from another direction or is a different color from the practical, and the logic of the scene breaks immediately.',
    'Unwanted color mismatch: cheap LED bulbs with a green cast, off-color fluorescents, every lamp at a different color temperature. Standardize the bulbs across the set or choose the mismatch deliberately.',
    'Flicker and rolling bands from cheap LED bulbs or dimmers, often only visible on playback. Shoot a test and check carefully before the actors arrive.',
    'Continuity errors: dimmer levels and lamp positions change between shots. Note the level of each lamp and photograph the set after every setup.',
  ],
  specs: [
    { label: 'Bulbs', value: '25–60 W incandescent or LED with CRI ≥ 95, 2700–3200K, on dimmers' },
    { label: 'Lampshade relative to skin', value: 'About 2–3 stops brighter, not clipping' },
    { label: 'Camera and lens', value: 'EI 800–3200, prime lenses at T1.3–T2.8' },
    { label: 'Lamp-to-face distance', value: '0.5–1.5 m' },
    { label: 'Tools', value: 'Dimmers, ND gel, 216 diffusion, negative fill, hidden LED tubes' },
  ],
  variants: [
    {
      name: 'Practical as key',
      text: 'The source in frame is the main light on the face, with no supplement. It requires a sensitive camera, fast lenses and blocking that stays close to the source.',
    },
    {
      name: 'Supplemented practical',
      text: 'The most common approach: the lamp in frame sets direction and color, and a source hidden off-screen raises the level on the face.',
    },
    {
      name: 'Fire and candles',
      text: 'Candles, oil lamps, fireplaces, torches. Warm, weak, flickering light; the emblem of this approach is the card-game scenes in Barry Lyndon.',
    },
    {
      name: 'Neon, fluorescent, screens',
      text: 'Urban sources with built-in color that both light and tint the scene. This is where practical lighting meets colored lighting.',
    },
    {
      name: 'Lights built into the set',
      text: 'Light panels, LED strips and luminous ceilings built into the set by the art department, like the interiors of 2001: A Space Odyssey.',
    },
  ],
  examples: [
    {
      film: '2001: A Space Odyssey',
      year: 1968,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: Geoffrey Unsworth',
      scene: 'The astronaut Bowman enters the Louis XVI-style room at the end of his journey. All the light rises from a floor of glowing white tiles, with no movie light anywhere in view.',
      why: 'The light source is part of the architecture, so the room feels both real and unnatural: the light comes from underfoot and casts none of the familiar shadows. Here Kubrick tested the idea of lighting with the set itself, which he took to its limit in Barry Lyndon.',
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott',
      scene: 'The card games and evening parties: powdered white faces seated around a table, lit only by clusters of candles on the table and in candelabra.',
      why: 'Kubrick shot with a Zeiss Planar 50mm f/0.7, a lens originally made for NASA, mounted on a modified Mitchell BNC, with no electric light. The soft, golden image with its razor-thin depth of field forced the actors to stay nearly still, giving the scenes the stillness of an 18th-century oil painting.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle, Mark Lee Ping-bing',
      scene:
        'The rented rooms, the narrow corridors and the newspaper office almost always have a fabric-shaded desk lamp or wall sconce in frame, spreading a yellow pool of light around Chow Mo-wan and Su Li-zhen.',
      why: 'The small pools of light shrink spaces that are already cramped and let the rest of the frame sink into darkness. The two characters seem trapped in their own separate halos, close to each other yet unable to touch.',
    },
    {
      film: 'The Assassination of Jesse James by the Coward Robert Ford',
      year: 2007,
      director: 'Andrew Dominik',
      craft: 'Cinematography: Roger Deakins',
      scene:
        "The night train robbery at Blue Cut. The gang waits in the woods with handheld lanterns; the locomotive's headlamp cuts through the trees and smoke, growing larger until the train stops in front of Jesse.",
      why: 'Every light has a visible source in the frame, so the darkness around it is truly black. The train appears like a glowing creature, and the faces, only partly revealed by the lanterns, keep the enigmatic air of legend.',
    },
    {
      film: 'Birdman',
      year: 2014,
      director: 'Alejandro G. Iñárritu',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene:
        'The camera follows Riggan through the dressing room, the backstage corridors and onto the stage of the St. James Theatre as if in a single take. The round bulbs around the mirror, the corridor fluorescents and the stage lights light him in turn.',
      why: 'The camera sees in every direction, so there is nowhere to put a light outside the frame; the light has to live in the set and change from space to space. That shift in the quality of light marks the boundary between the claustrophobic backstage and the stage.',
    },
  ],
  history:
    "The word “practical” comes from the theater, where it refers to a prop that actually works rather than just being looked at. For most of film history, lamps in frame lit almost nothing: film stock was far too slow, the desk lamp was just a prop, and the light on the actor's face came from arc lamps and Fresnels off-screen, arranged to look as if it came from that lamp.\n\nChange came with the faster negative stocks and fast lenses of the 1960s and 1970s. [[stanley-kubrick|Stanley Kubrick]], who started out as a photographer, pursued this approach most fiercely: the self-illuminated interiors of 2001: A Space Odyssey (1968), then the candlelit scenes of Barry Lyndon (1975), shot with the Zeiss Planar 50mm f/0.7 and film pushed an extra stop. By Eyes Wide Shut (1999), he lit many scenes with Christmas lights and desk lamps, pushing the film two stops.\n\nDigital cameras completed the shift. Collateral (2004) used HD cameras to capture the city lights of Los Angeles at night; the ARRI Alexa (2010), with its native EI 800, made using a desk lamp as the key an everyday choice. Color-changing LED bulbs with remote dimming let the lighting and art departments design lamps as part of the set, the precondition for films built on 360° long takes such as Birdman (2014).",
  milestones: [
    { year: '1968', text: '2001: A Space Odyssey lights many of its sets with light panels built into the interiors.' },
    { year: '1975', text: 'Barry Lyndon shoots night scenes by candlelight alone with the Zeiss Planar 50mm f/0.7 made for NASA.' },
    { year: '1999', text: 'Eyes Wide Shut uses Christmas lights and desk lamps as its main sources, with the film pushed two stops.' },
    { year: '2004', text: 'Collateral is shot largely on HD cameras to capture the available light of Los Angeles at night.' },
    { year: '2010', text: 'The ARRI Alexa launches with a native EI 800, making practicals strong enough to serve as key in ordinary production.' },
    { year: '2014', text: 'Birdman is lit almost entirely by lamps built into the set to serve its long takes.' },
  ],
  artistry:
    "Practical lighting changes the relationship between cinematography and production design: light is no longer added to a finished set but designed along with it. Done well, the result is light the audience does not recognize as movie lighting. Barry Lyndon remains the most cited milestone, not just for its technical feat but because real candlelight produces an image that is hard to fake: soft, warm, wavering with the actors' breath.\n\nIts limit is control. Desk lamps sit low and light from below or from the side, which does not flatter faces; the light falls off very quickly with distance, so one step and the actor loses their light. The approach also turns easily into a fad: frames strewn with filament bulbs, string lights and neon just to create bokeh, with no source actually saying anything. Skilled practitioners like [[roger-deakins|Roger Deakins]] still often add light hidden off-screen and treat the practical as the starting point of the logic, not a vow to give up movie lights.",
  ratings: { difficulty: 3, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['realism', 'intimacy', 'nostalgia', 'calm', 'romance'],
  related: [
    { id: 'motivated-lighting', note: 'The practical shows the source; motivated lighting uses lamps outside the frame to fake that source. The two almost always go together.' },
    { id: 'natural-light', note: 'The same spirit of using real sources, but practicals are chosen, placed and adjusted with intent.' },
    { id: 'low-key-lighting', note: 'A few weak practicals in a dark room naturally produce a low-key image with separate pools of light.' },
    { id: 'colored-lighting', note: 'Neon, signal lights and screens are colored practicals, the most plausible origin for colored light.' },
    { id: 'color-temperature', note: 'Each type of bulb has its own color temperature; mixing or matching them is an aesthetic decision.' },
    { id: 'bokeh', note: 'Practicals in an out-of-focus background become round highlights, which is why people like to scatter small lamps behind characters.' },
    { id: 'long-take', note: 'Long takes that turn in many directions force the light to live inside the set.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Stanley Kubrick: A Life in Pictures', author: 'Jan Harlan', year: 2001, kind: 'film', note: "Documentary on Kubrick's career, with a section on how Barry Lyndon was shot." },
    { title: 'Carl Zeiss Planar 50mm f/0.7', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Carl_Zeiss_Planar_50mm_f/0.7', note: 'The lens used for the candlelit scenes in Barry Lyndon.' },
    { title: 'Barry Lyndon', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Barry_Lyndon' },
  ],
} satisfies Technique;
