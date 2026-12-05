import type { Technique } from '../../../types';

export default {
  id: 'long-take',
  category: 'movement',
  name: 'Long Take',
  nameVi: 'Cú máy dài',
  aliases: ['Oner', 'Plan-séquence', 'Sequence shot', 'One-shot', 'Single take'],
  tagline: 'The camera does not stop and nothing is cut: a whole scene, sometimes a whole film, plays out in a single breath.',
  definition:
    'A long take is a shot that runs unusually long relative to the overall editing rhythm, typically a minute or more, in which a scene or a chain of action unfolds continuously without a cut. The camera may stay still, as in the films of Tsai Ming-liang or Chantal Akerman, or move intricately through several spaces on a dolly, crane or Steadicam; the French then call it a plan-séquence, a single shot that replaces an entire sequence.\n\nThe long take (a matter of duration) must be distinguished from the long shot (a distant shot size), two concepts that are often confused. A long take also differs from the “one-shot film” in the manner of Rope, Birdman or 1917, where several shots are joined with concealed cuts ([[invisible-cut]]) to look continuous. The opposite of the long take is [[montage]] and fast cutting, where meaning arises from the collision between shots rather than from time within a single shot.',
  purpose: [
    'Respect real time: the audience lives through every second with the characters, with no cut to release them, so tension or fatigue genuinely accumulates.',
    "Preserve space: positions, distances and paths are kept intact, and the audience grasps the scene's geography by feel rather than by assembly.",
    'Give the audience the power of choice: with no close-up dictating attention, viewers decide for themselves where to look in the frame, something André Bazin championed.',
    'Immerse in the action: a long mobile take through a battle or an ambush leaves the audience no way out, just like the characters.',
    'Showcase the performance: actors and crew carry it off in one continuous run, and the audience clearly feels both the “reality” and the feat.',
  ],
  whenToUse: [
    'Scenes of mounting tension where a cut would release the pressure too soon: ambushes, negotiations, waiting.',
    'A character moving through several spaces where the journey itself carries meaning: entering a nightclub, crossing a battlefield.',
    "Contemplative films and slow cinema that want the audience to live in the characters' time.",
    'Opening scenes that need to introduce both the setting and several characters in a single movement.',
    'Avoid it just to show off technique: if the scene needs a fast pace or a pointed reaction close-up, a cut does the job better.',
  ],
  howTo: [
    "Write and draw detailed blocking: a diagram of the camera's and actors' paths, the stopping points that form compositions like “shots” within the shot, and timing marks tied to dialogue or music.",
    'Choose the means of movement: a tripod for a static long take; dolly and crane for precise movement; Steadicam or gimbal for paths through doors and up stairs; the camera can even be handed off between rigs within the shot.',
    'Light for every direction: hide lights in the set, use practicals and ceiling-rigged fixtures, because the camera may turn in any direction.',
    'Rehearse many times with the whole crew: actors, focus puller, prop movers, extras. Note when each person hits their mark.',
    'Account for recording limits: a 1000-foot 35mm magazine runs about 11 minutes at 24 fps; digital cameras are limited by cards and batteries. Plan for several complete takes.',
    "If an unbroken take is impossible, plan hidden cuts: pan across a dark object, someone's back or a pillar, or use fast movement to join two shots in post.",
    'Sound: a boom is hard to keep up in a large space, so use wireless lavalier mics on the actors and multitrack recording.',
    'The budget option: a static long take on a tripod with strong performances and good blocking; change shot size by having the actors move toward or away from the camera.',
  ],
  pitfalls: [
    'The show-off long take: a long shot with no storytelling reason, so the audience focuses on the feat instead of the characters.',
    'Sagging rhythm: in a long scene, every lapse in the performances is exposed. Rehearse thoroughly and build internal accents through blocking.',
    'One small mistake ruins the whole take: budget enough takes and prepare backup points for a hidden cut.',
    'Loose composition during transitions: the camera moves between stopping points without holding a meaningful frame; every second of the shot must be designed.',
  ],
  specs: [
    { label: 'Duration', value: 'Usually from 1 minute; famous long takes run 3–10 minutes; whole films over 90 minutes' },
    { label: '35mm magazine limit', value: 'About 11 minutes with a 1000-foot roll at 24 fps' },
    { label: 'Equipment', value: 'Tripod, dolly, crane, Steadicam or gimbal depending on the path' },
    { label: 'Lighting', value: 'Lights hidden in the set, practicals, ceiling-rigged fixtures' },
    { label: 'Rehearsal', value: 'From a few hours to several days for a complex shot' },
  ],
  variants: [
    {
      name: 'Static long take',
      text: 'The camera stays still or nearly still and the scene plays out in a fixed frame. Characteristic of slow cinema: Chantal Akerman, Tsai Ming-liang, and Béla Tarr in many scenes.',
    },
    {
      name: 'Mobile plan-séquence',
      text: 'The camera moves through several spaces, continuously changing shot size and viewpoint, replacing an entire edited sequence. Examples: the opening of Touch of Evil, the Copacabana in Goodfellas.',
    },
    {
      name: 'True one-shot film',
      text: 'An entire film shot continuously without a cut, possible only with digital cameras: Russian Ark (2002), Victoria (2015).',
    },
    {
      name: 'Fake one-shot film',
      text: 'Several long takes joined by hidden cuts to look like one: Rope (1948), Birdman (2014), 1917 (2019).',
    },
    {
      name: 'Action long take',
      text: 'A long take in a fight or raid that leaves the audience no way out: Children of Men (2006), the corridor fight in Oldboy (2003).',
    },
  ],
  examples: [
    {
      film: 'Rope',
      year: 1948,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Joseph Valentine, William V. Skall',
      scene:
        'Two young men murder a friend and then throw a party right beside the chest hiding the body. The whole film consists of about ten long takes of up to nearly ten minutes; some are joined by having the camera glide into the back of a dark suit jacket, others by ordinary cuts.',
      why: 'Hitchcock wanted to preserve a theatrical feel: real time, a closed space, an audience unable to leave the room. The experiment shows both the power and the limits of the long take when there is no cut to punctuate the rhythm.',
    },
    {
      film: 'Touch of Evil',
      year: 1958,
      director: 'Orson Welles',
      craft: 'Cinematography: Russell Metty',
      scene:
        'The opening: a time bomb is placed in the trunk of a car. The camera on a crane rises and descends, following the car through a town on the US–Mexico border while the Vargas couple walk nearby, until the bomb explodes at the first cut.',
      why: 'The audience knows about the bomb and the characters do not: for more than three minutes without a cut, every second is a wait for the explosion. The long take here is a suspense machine, exactly the bomb under the table that Hitchcock once described.',
    },
    {
      film: 'Sátántangó',
      year: 1994,
      director: 'Béla Tarr',
      craft: 'Cinematography: Gábor Medvigy',
      scene:
        'The opening scene: a herd of cows ambles out of a barn and across the muddy yard of a collective farm for about eight minutes. The camera slowly tracks sideways with the herd, with no characters and no dialogue.',
      why: 'Before the story begins, the audience is forced to accept the time rhythm of a decaying village. The film, more than seven hours long, is built almost entirely from long takes like this, and the opening scene is a pact about how to watch.',
    },
    {
      film: 'Children of Men',
      year: 2006,
      director: 'Alfonso Cuarón',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene:
        "Theo, Julian, Kee and their companions are ambushed in a car on a country road. The camera rotates inside the car, capturing the attacking mob, Julian's death and the escape in a single shot of about four minutes.",
      why: "A special camera rig mounted in a modified car let the camera move freely between the seats. There is no cut to let the audience step back to safety, so Julian's sudden death hits them just as it hits the people in the car.",
    },
    {
      film: 'Victoria',
      year: 2015,
      director: 'Sebastian Schipper',
      craft: 'Cinematography: Sturla Brandth Grøvlen',
      scene:
        'A young Spanish woman leaves a Berlin nightclub just before dawn, falls in with a group of local guys and gets swept into a bank robbery. All 138 minutes were shot continuously in one take, across more than 20 locations.',
      why: "With no cuts, every mistake becomes part of the story. The character's sense of a long night with no way out coincides exactly with the real time the audience lives through.",
    },
  ],
  history:
    "The Lumière brothers' first films were single continuous shots of about 50 seconds, so in the beginning every shot was literally a long take. As editing developed, with the [[soviet-montage|Soviet montage]] school and Hollywood's continuity system, the average shot length shrank and the long take became a deliberate choice. F. W. Murnau, Kenji Mizoguchi and Max Ophüls developed long, mobile shots to sustain a scene's rhythm and atmosphere.\n\nAfter World War II the long take gained a theoretical foundation. André Bazin praised the long takes and [[deep-focus]] of Welles, Wyler and [[italian-neorealism|Italian neorealism]] because they respected the continuity of reality and let the audience choose where to look. Hitchcock tried making an entire film as one shot with Rope (1948); [[orson-welles|Orson Welles]] opened Touch of Evil (1958) with a crane shot of more than three minutes. In the 1960s and 1970s, Miklós Jancsó in Hungary and Theo Angelopoulos in Greece built entire films from long takes staged like choreography, while [[andrei-tarkovsky|Tarkovsky]] used them to “sculpt in time”.\n\nThe limits of the film magazine and the weight of cameras held the long take back throughout the 20th century. The Steadicam (1975) opened up complex mobile shots such as the Copacabana in Goodfellas (1990). Digital cameras removed the magazine limit: Russian Ark (2002) is a single 96-minute shot, and Victoria (2015) was shot in one continuous 138-minute take. In parallel, the [[slow-cinema]] of Béla Tarr and Tsai Ming-liang made the long take an aesthetic foundation, while Hollywood turned the mobile long take into a showpiece, from Children of Men (2006) to Birdman (2014) and 1917 (2019).",
  milestones: [
    { year: '1895', text: "The Lumière brothers' films are single continuous shots of about 50 seconds, before editing existed." },
    { year: '1948', text: "Hitchcock's Rope experiments with making an entire film as one continuous shot." },
    { year: '1958', text: 'Touch of Evil opens with a crane shot of more than three minutes, the model of the plan-séquence.' },
    { year: '1994', text: "Béla Tarr's Sátántangó runs more than seven hours and is built almost entirely from long takes." },
    { year: '2002', text: 'Russian Ark is often considered the first feature film shot entirely in a single take.' },
    { year: '2006', text: 'Children of Men brings the long take into action with the car ambush and the battle in Bexhill.' },
    { year: '2015', text: 'Victoria is shot continuously for 138 minutes through the streets of Berlin in a single take.' },
  ],
  artistry:
    'The long take is where cinema argues about its own nature. For André Bazin, the long take is more faithful to reality than editing, because it does not chop time and space into fragments to impose meaning; for Eisenstein, on the contrary, meaning arises from the collision between cuts. Contemplative directors such as Tarkovsky, Angelopoulos and Béla Tarr use the long take to make the audience feel the weight of time, sometimes to the point of discomfort, and that discomfort is the experience.\n\nThe downside is that the long take easily becomes a technical stunt. Hitchcock later admitted to Truffaut that Rope was merely a risky experiment, and many critics argue that “one-shot” films such as 1917 make the audience pay more attention to the feat than to the characters. The best long takes do not make viewers wonder “how did they shoot that”; they make them forget they are not being cut away from anything, until the scene ends and they realize they have been holding their breath since the beginning.',
  ratings: { difficulty: 5, impact: 5, ubiquity: 3, cost: 4 },
  moods: ['tension', 'realism', 'calm', 'objectivity'],
  related: [
    { id: 'montage', note: 'The theoretical opposite: meaning arises from the cut rather than from continuous time within a shot.' },
    { id: 'invisible-cut', note: 'The way several shots are joined to fake a long take, as in Rope or Birdman.' },
    { id: 'steadicam', note: 'The main tool for mobile long takes through several spaces.' },
    { id: 'deep-focus', note: "The long take's companion in Bazin's theory: neither depth nor time is cut." },
    { id: 'tracking-shot', note: 'A mobile long take is often a continuous chain of tracking moves.' },
    { id: 'master-shot', note: 'A master shot also covers the whole scene but is usually intercut with close-ups in the edit; a long take stays intact.' },
  ],
  references: [
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'Essays defending the long take and depth of field.' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock discusses the Rope experiment.' },
    { title: 'Sculpting in Time', author: 'Andrei Tarkovsky', year: 1986, kind: 'book' },
    { title: 'Long take', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Long_take' },
  ],
} satisfies Technique;
