import type { Technique } from '../../../types';

export default {
  id: 'magic-hour',
  category: 'lighting',
  name: 'Magic Hour',
  nameVi: 'Giờ vàng',
  aliases: ['Golden hour', 'Blue hour', 'Heure bleue'],
  tagline: 'A few dozen minutes around sunrise and sunset, when the light is low and soft, turning golden and then blue.',
  definition:
    'Magic hour is the short window around dawn and dusk when the sun sits right on or just below the horizon. Filmmakers usually split it into two phases. Golden hour is when the sun is still low above the horizon: its light passes through a thick layer of atmosphere, so it is weak and warm, with long, soft shadows. Blue hour is when the sun has set but the sky is still bright: there are no direct rays left, the whole dome of the sky becomes one enormous, gentle, almost shadowless source, tinted blue.\n\nIn the strict sense used by [[nestor-almendros|Néstor Almendros]], magic hour refers only to the second phase, and he noted that the word “hour” is an exaggeration: in practice you get about 20–25 minutes. The technique is a branch of [[natural-light|natural light]], distinguished by the fact that the entire schedule has to revolve around a very narrow time window.',
  purpose: [
    'Making everything beautiful: low, soft light erases skin blemishes, rims the hair and bathes the landscape in a single unified color. It is the most flattering light there is, and it costs not a single lamp.',
    'Evoking nostalgia and transience: the audience knows this light lasts only minutes, so the scene carries a built-in regret for something about to be lost.',
    'Marking a threshold: day turning into night is a ready-made image for every turning point, the end of a chapter, a love affair, a life.',
    'Balancing sky and ground: at dusk the brightness of the sky drops close to that of house lights, car headlights and signs. The camera can record both without anything blowing out or falling away.',
    'Creating a surreal feel: the shadowless light of blue hour makes the scene seem suspended, unanchored in time, suited to dreams and memory.',
  ],
  whenToUse: [
    'Scenes of love, parting and reunion, moments when characters pause in the middle of their journey.',
    'Wide shots of nature or the city that need maximum beauty: opening shots, establishing shots.',
    'Wide night exteriors that cannot be lit: shoot at dusk to see both the sky and the lights (dusk-for-night).',
    'Flashbacks, childhood memories, passages that need a sense of time gone by.',
    'Avoid it for long dialogue scenes with many angles unless you have several evenings to shoot; light that changes by the minute will wreck continuity.',
  ],
  howTo: [
    'Check the time and direction: use a sun-path app to find the sunset time, the direction of the sunset and the length of twilight at the location. In Vietnam, usable golden hour lasts about 30–45 minutes before sunset, and blue hour only about 20–25 minutes after.',
    'Rehearse all afternoon: set the camera, lay the track, mark focus and finish rehearsing blocking and dialogue before the light arrives. When the sun hits the threshold, all the crew has left to do is roll.',
    'Order the shots: shoot the wide shots that see the sky first, close-ups later. Close-ups can be supplemented with a soft source or continued the next evening.',
    'Golden hour: put the sun behind or three-quarter behind the actor as a backlight and bounce light onto the face with white bounce 1–2 m away. Low sun straight into the face looks beautiful, but actors tend to squint.',
    'Blue hour: shoot the actor facing the part of the sky that is still bright, meaning west after sunset. The whole sky then becomes a gigantic soft box.',
    'Chase the light: after sunset you lose about 1 stop every 3–5 minutes. Start at T4 and open gradually to T1.4; pull the ND filters; raise the EI from 800 to 1600 and then 3200. Assign one person to read the light continuously.',
    'Lock the white balance at 5600K. Leave it on auto and the camera will neutralize all the gold and blue you have been waiting for.',
    'Extending and rescuing: close-ups you did not get in time can be faked with a large soft source gelled with 1/2 to full CTO as low sun. Dawn is the second chance of the day, with fewer people around and clearer air.',
  ],
  pitfalls: [
    'Waiting for the light before preparing: 20 minutes slip by while the track is still being adjusted and the dialogue fixed. Everything must be ready at least 30 minutes before golden hour.',
    'Mismatched light between shots: the first shot is blazing gold, the last a grayish blue, and cut together they look like two different scenes. Shoot in editing order or split the scene across several evenings in the same window.',
    'Auto white balance and auto exposure wipe out the color and the atmosphere. Lock both manually.',
    'Pushing on after the light is gone: noisy images, muddy color and soft focus from shooting wide open. Know when to stop and come back the next day.',
    'Gratuitous beauty: every film seems to have a backlit sunset scene. If the moment in the story has nothing to do with transience or transition, golden hour is just wrapping paper.',
  ],
  specs: [
    { label: 'Duration', value: 'Golden hour 30–60 minutes; blue hour 20–30 minutes, shorter near the equator' },
    { label: 'Color temperature', value: 'Golden hour about 2500–3500K; blue hour 9000K and above' },
    { label: 'Rate of light loss', value: 'About 1 stop every 3–5 minutes after sunset' },
    { label: 'Lenses', value: 'Fast primes, T1.3–T2' },
    { label: 'White balance', value: 'Locked at 5600K, never on auto' },
  ],
  variants: [
    {
      name: 'Golden hour',
      text: 'The sun is still above the horizon, lower than about 6°. The light is warm and directional with long shadows; ideal for backlight and flare.',
    },
    {
      name: 'Blue hour',
      text: 'The sun has set but the sky is still bright. The light is soft, cool and shadowless; artificial lights in the frame glow orange against a deep blue sky.',
    },
    {
      name: 'Dawn',
      text: 'The same two phases in reverse order. The air is clearer and colder, often misty, the streets empty; in exchange, the crew has to be on location in the middle of the night.',
    },
    {
      name: 'Dusk-for-night',
      text: 'Shooting night scenes at dusk to keep detail in the sky and landscape. There are only about 10–15 minutes when sky and lights are in balance.',
    },
    {
      name: 'Fake golden hour',
      text: 'A strong source placed low and far away, gelled with CTO, plus light haze to fake late-afternoon sun. It allows shooting all day but loses the enveloping skylight.',
    },
  ],
  examples: [
    {
      film: 'Lawrence of Arabia',
      year: 1962,
      director: 'David Lean',
      craft: 'Cinematography: Freddie Young',
      scene: 'Lawrence blows out a match, and the film cuts straight to the desert at dawn. In a wide shot held for a very long time, the red edge of the sun slowly rises above the flat horizon.',
      why: 'The first light of day turns the desert into an almost abstract space made of two bands of color. The audience grasps the pull this place has on Lawrence before a single line of dialogue.',
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      director: 'Terrence Malick',
      craft: 'Cinematography: Néstor Almendros; additional photography: Haskell Wexler',
      scene: 'Laborers harvest wheat in a vast field after the sun has set. The sky is still bright, the figures and threshing machines printed against it, and no one casts a shadow.',
      why: "Most of the film's exteriors were shot in roughly 20 minutes after sunset each day. That sourceless, shadowless light lends the story the feel of a paradise about to be lost, just as the title suggests.",
    },
    {
      film: 'Sicario',
      year: 2015,
      director: 'Denis Villeneuve',
      craft: 'Cinematography: Roger Deakins',
      scene:
        'The task force walks toward the entrance of a border tunnel at dusk. Each man is a black silhouette against a sky shifting from orange to deep blue, and one by one they sink below the horizon.',
      why: 'Blue hour here is not romantic but a threshold: the last light of day goes out just as the characters descend into a world without rules.',
    },
    {
      film: 'La La Land',
      year: 2016,
      director: 'Damien Chazelle',
      craft: 'Cinematography: Linus Sandgren',
      scene:
        'Mia and Sebastian dance “A Lovely Night” on a hillside road in Griffith Park, overlooking Los Angeles as its lights come on. The sky behind them turns pink and violet in a single long take.',
      why: 'The whole number was really shot during the twilight window, with each evening allowing only a few takes. The real sky gives the song-and-dance the magic of old studio musicals while keeping the two characters in a real city.',
    },
    {
      film: 'Burning',
      year: 2018,
      director: 'Lee Chang-dong',
      craft: 'Cinematography: Hong Kyung-pyo',
      scene:
        "In front of Jong-su's house in the countryside near the border, Hae-mi takes off her top and dances alone against the fading sunset sky to a Miles Davis trumpet track. Her figure slowly darkens into a silhouette.",
      why: "The light dies in real time within the shot, so Hae-mi's sense of freedom already carries an omen of disappearance. After that evening, she is never seen in the film again.",
    },
    {
      film: 'Nomadland',
      year: 2020,
      director: 'Chloé Zhao',
      craft: 'Cinematography: Joshua James Richards',
      scene: "Fern walks through the nomads' van camp at dusk, greeting her neighbors. The camera follows her in a long take under a desert sky as the sun goes down.",
      why: 'Zhao and Richards scheduled most of the exteriors at golden and blue hour with a very small crew. The last light of day sets the beauty of the American West beside the twilight years of its characters without any need for commentary.',
    },
  ],
  history:
    "Painters and photographers had long known the value of late-day light, but for decades cinema could not exploit it: slow film stock needed a great deal of light, and at dusk the light is weak and fades fast. Studios typically used this window only for a few wide shots or to fake night scenes. The real desert sunrises of Lawrence of Arabia (1962), shot on 65mm film, were a costly exception.\n\nFaster color negative stocks in the late 1960s and fast lenses paved the way for the next step. Néstor Almendros was already used to shooting with available light on the films of Éric Rohmer and François Truffaut; when he made Days of Heaven (1978) with [[terrence-malick|Terrence Malick]], the two decided to shoot most of the exteriors after sunset. According to Almendros's memoir, the crew prepared all day to shoot for about 20 minutes; he removed the 85 filter, used the fastest lenses and pushed the film in processing to gain every extra stop. The film won the Oscar for cinematography and brought “magic hour” into common vocabulary.\n\nSensitive digital cameras stretched the window by a few precious minutes and allowed instant playback. [[emmanuel-lubezki|Emmanuel Lubezki]] and Malick made low light a governing principle for The New World (2005) and The Tree of Life (2011); a later generation, including Chloé Zhao, built entire films around it. Since then, backlit sunset light has spread into commercials and music videos to the point of becoming a cliché.",
  milestones: [
    { year: '1962', text: 'Lawrence of Arabia puts real desert sunrises on 65mm film.' },
    { year: '1968', text: 'Kodak releases Eastman 5254 color negative rated at 100 ASA, making color shooting in low light easier.' },
    { year: '1978', text: 'Days of Heaven shoots most of its exteriors in about 20 minutes after sunset each day; the term “magic hour” becomes widely known.' },
    { year: '2005', text: 'The New World: Lubezki and Malick establish the principle of shooting with natural light, favoring a low sun.' },
    { year: '2016', text: 'La La Land shoots the “A Lovely Night” number for real at twilight in Griffith Park.' },
    { year: '2020', text: 'Nomadland builds nearly all its exteriors around golden and blue hour with a minimal crew.' },
  ],
  artistry:
    "Magic hour is nature's greatest free gift to filmmakers, and also the one that demands the most discipline. Days of Heaven remains the benchmark: on release it was criticized for letting beauty overwhelm the story, yet that dying light is exactly what carries the film's theme, a paradise that exists only for a moment. There, beauty does not decorate the content; it is the content.\n\nBecause it makes beauty so easy, golden hour is also the most overused technique in lighting. A backlit field, a few streaks of flare, a hand brushing the tops of the grass have become the formula of commercials and Malick imitations. The memorable uses tie the light to time within the story: the descent into the tunnel in Sicario, Hae-mi's dance in Burning, Fern's walk around the camp. In those scenes the audience feels the day running out, and that means something to the characters.",
  ratings: { difficulty: 4, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['nostalgia', 'romance', 'melancholy', 'awe', 'dreamlike'],
  related: [
    { id: 'natural-light', note: 'Magic hour is the most precious window of the natural-light approach.' },
    { id: 'backlight', note: 'A low sun behind the actor is the most common way to use golden hour.' },
    { id: 'silhouette', note: 'The sky after sunset is an ideal bright background for silhouettes, as in Sicario and Burning.' },
    { id: 'day-for-night', note: 'Dusk-for-night uses blue hour to shoot night scenes instead of faking night in broad daylight.' },
    { id: 'color-temperature', note: 'Golden hour and blue hour are the warm and cool extremes of daylight; the white balance must be locked to keep them.' },
    { id: 'lens-flare', note: 'A low sun shining straight into the lens produces flare, often kept as part of the nostalgic look.' },
  ],
  references: [
    {
      title: 'A Man with a Camera',
      author: 'Néstor Almendros',
      year: 1984,
      kind: 'book',
      note: 'Almendros describes how Days of Heaven was shot and why the magic “hour” lasts only about 20–25 minutes.',
    },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Documentary about the art of cinematography, with a section on Days of Heaven.' },
    { title: 'Golden hour (photography)', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Golden_hour_(photography)' },
    { title: 'Blue hour', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Blue_hour' },
    { title: 'Days of Heaven', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Days_of_Heaven' },
  ],
} satisfies Technique;
