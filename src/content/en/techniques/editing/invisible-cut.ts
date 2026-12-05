import type { Technique } from '../../../types';

export default {
  id: 'invisible-cut',
  category: 'editing',
  name: 'Invisible Cut',
  nameVi: 'Cắt giấu',
  aliases: ['Hidden cut', 'Stealth cut', 'Digital stitch'],
  tagline: 'The camera glides past a dark jacket, a pillar or a fast pan, and two shots are welded into one as if the camera had never stopped.',
  definition:
    'An invisible cut is a cut disguised so that the audience does not notice there are two shots. The filmmaker places the join at a moment when the frame has lost almost all its information: the camera passes close to a dark surface such as the back of a jacket or a wall, an object crosses and covers the lens completely, or a fast pan blurs the whole frame. The two shots are filmed with matching camera movement so that when they are joined, the lens seems never to have stopped.\n\nThe concept is narrower than [[continuity-editing|continuity editing]], which is sometimes also called “invisible editing”: continuity editing lets the audience see the cut without minding it, whereas the invisible cut wants the audience to believe there was no cut at all. It is the main tool for creating the illusion of a [[long-take|long take]] or of an entire one-shot film, unlike a genuine long take such as Russian Ark (2002), shot continuously in one go with no joins at all.',
  purpose: [
    'Preserving the illusion of real time: the audience feels they are living every second with the characters, with no stretch skipped.',
    'Overcoming physical limits: film reel length, memory card capacity, locations spread across several places, dangerous scenes that cannot be shot continuously, all stitched into a single flow.',
    'Creating immersion and tension: with no cut to breathe through, the audience is held inside the action as if trapped with the characters.',
    'Deliberately showcasing craft: a scene that seems to unfold in a single breath makes a strong impression, and is usually reserved for an opening or a climax.',
  ],
  whenToUse: [
    'A long take that the performances, the weather or the sheer complexity make impossible to capture in one attempt.',
    'A film designed as one continuous shot that needs to join footage shot on different days and at different locations.',
    'Moving the camera from outside to inside, from a real location onto a soundstage, or from live-action footage into a CGI shot.',
    'Action scenes where you want the audience to believe the actors performed everything in one unbroken run.',
    'Avoid it when an ordinary cut tells the story better: maintaining the illusion of a single shot is very costly and can draw attention to technique instead of story.',
  ],
  howTo: [
    'Plan the hiding points at the storyboard stage: mark the moments when the frame will pass across a dark area, an occluding object or a fast pan. Each hiding point must be designed into the blocking; it cannot wait to be found in the edit.',
    'Shoot the outgoing shot so that it ends on the occluding object and the incoming shot so that it starts from that same object, with the same lens, the same camera height and the same speed of movement. Record focal length, aperture, focus distance and dolly or gimbal position to match the two shooting days.',
    'The simplest hiding method: the camera glides close to the back of an actor wearing dark clothes or past a pillar, covering the frame for about 4–8 frames. The second method: a whip pan of 6–12 frames whose first half and second half belong to two different shots.',
    'In post, place the edit on the most fully covered frame; if there is no completely dark frame, use a mask that follows the edge of the occluding object or morph a few frames to bridge the join.',
    'For two shots with no occluding object, use a digital stitch: overlay the two clips, match the movement with tracking, then gradually replace regions of one shot with the other.',
    'Match color and light on both sides of the join meticulously in the color grade; small differences in color temperature or exposure are what most easily give the cut away.',
    'Run the sound seamlessly across the join: the same ambience, a piece of music or a line of dialogue carried over, so the ear does not detect what the eye has missed.',
  ],
  pitfalls: [
    'The occluding object does not cover the whole frame or covers it too briefly, and the audience catches the edge of the join; rehearse and count the fully covered frames on the monitor.',
    'Mismatched camera movement between the two shots: a different speed or height creates a jolt even though the image was covered. Use floor marks, a remote head or motion control where possible.',
    'Actors change position, props, breathing or speech rhythm between the two shots; the script supervisor must take notes as for the most demanding continuity scene.',
    'Repeating the same hiding method over and over, until the audience starts guessing where the joins are; vary between occluding objects, whip pans and digital stitches.',
    "Sacrificing the story for the trick: the film's rhythm is forced to obey the no-cut requirement, and scenes drag on in places that should have been cut.",
  ],
  specs: [
    { label: 'Covered stretch', value: 'About 4–8 frames with the frame fully or almost fully covered' },
    { label: 'Bridging whip pan', value: '6–12 frames of motion blur' },
    { label: 'Hiding methods', value: 'Dark surface, passing object, whip pan, digital stitch' },
    { label: 'Parameters to match', value: 'Focal length, camera height, speed of movement, aperture, color' },
  ],
  variants: [
    {
      name: 'Cut through a dark surface',
      text: 'The camera glides close to the back of a jacket, a wall or a dark object until the frame is almost black, and the next shot starts from that same dark surface. The method of Rope (1948).',
    },
    {
      name: 'Cut within a whip pan',
      text: 'The first half of the whip pan belongs to the outgoing shot and the second half to the incoming one; the motion blur covers the join. Often used to link two locations.',
    },
    {
      name: 'Cut behind a passing object',
      text: 'A person, a car or a pillar passes close to the lens and covers the frame for a few frames, much like a natural wipe.',
    },
    {
      name: 'Digital stitch',
      text: 'Two shots with similar movement are tracked and blended into each other region by region, with no black frame needed. The foundation of Birdman and 1917.',
    },
  ],
  examples: [
    {
      film: 'Rope',
      year: 1948,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: Joseph Valentine, William V. Skall',
      scene:
        "The whole film takes place in one apartment and was shot as about ten long takes, each up to nearly ten minutes, the length of a reel of film. About half of the joins are hidden by having the camera glide close to the back of a character's dark suit jacket or the lid of the chest; the rest are straight cuts.",
      why: 'Hitchcock wanted the film to look as if it unfolded continuously in real time, true to its origins as a stage play. The crude hidden cuts are still visible to a sharp eye, but they are the blueprint for every “one-shot” film that followed.',
    },
    {
      film: 'Birdman',
      year: 2014,
      director: 'Alejandro González Iñárritu',
      craft: 'Cinematography: Emmanuel Lubezki; Editing: Douglas Crise, Stephen Mirrione',
      scene:
        'Almost the entire film looks like a single continuous shot following Riggan through the corridors, dressing rooms, stage and streets around the theater over several days. The separate takes are joined at moments when the camera passes through darkness, walls or whip pans, combined with digital stitching.',
      why: "With no cuts, the audience is locked into the character's anxious rhythm, with nowhere to hide. Even stretches of time spanning several days are joined into a single flow, as if Riggan's mind never got a rest.",
    },
    {
      film: 'Irréversible',
      year: 2002,
      director: 'Gaspar Noé',
      craft: 'Cinematography: Benoît Debie, Gaspar Noé; Editing: Gaspar Noé',
      scene:
        'The French film tells the story of one night in Paris in reverse chronological order, through more than a dozen segments that each look like a single continuous shot: the camera spins and tumbles, drifts through corridors and glides between characters without stopping. In fact many segments are assembled from several shots; the film was shot on Super 16, transferred to 2K digital data to stitch the joins, then printed back to 35mm.',
      why: 'Noé said he chose the one-shot-per-scene approach because he had to finish shooting in six weeks. Thanks to cuts hidden through digital processing, the separate takes still appear as an inescapable flow, and the audience has no cut through which to avoid the hardest scenes to watch.',
    },
    {
      film: '1917',
      year: 2019,
      director: 'Sam Mendes',
      craft: 'Cinematography: Roger Deakins; Editing: Lee Smith',
      scene:
        "Two British lance corporals cross the front lines to deliver an urgent order. The film is presented as two continuous shots, broken only once, visibly, when Schofield is knocked unconscious. Within each part, the takes are joined where the camera passes through dark dugouts, behind occluding objects or close to the characters' bodies.",
      why: 'The invisible cuts turn the journey into a real-time experience: the audience walks every step with the characters, and no cut allows them to skip past danger. The one visible break carries meaning: it coincides with the moment the character loses consciousness.',
    },
  ],
  history:
    "The need to hide cuts arose from the limits of the medium. A 1,000-foot reel of 35mm film runs only about ten minutes at 24 fps, so when [[alfred-hitchcock|Alfred Hitchcock]] decided to shoot Rope (1948) as one continuous action, he had to join the reels together. His solution was to have the camera move into a dark area on a character's back at the end of a reel and start the new reel from that same dark area. The technique was crude, but it was the blueprint for every invisible cut that followed.\n\nFor decades afterward, the invisible cut was mostly a local trick within individual scenes: a whip pan linking two locations, a person crossing the lens, a dark wall as the camera moved between rooms. Viewers rarely knew about it, and filmmakers seldom built an entire film around it.\n\nDigital technology changed the scale. From the 2000s, tracking and compositing software made it possible to join two shots without a black area, needing only similar camera movement. Birdman (2014), shot by [[emmanuel-lubezki|Emmanuel Lubezki]], pushed it to the point where almost the entire film looks like a single shot. Sam Mendes's Spectre (2015) and 1917 (2019), the latter shot by [[roger-deakins|Roger Deakins]], brought the approach to large-scale action and war films.\n\nIn parallel ran the opposite trend: films shot as a genuine single take with no hidden cuts, such as Aleksandr Sokurov's Russian Ark (2002) or Sebastian Schipper's Victoria (2015). Their existence clarifies what the invisible cut is: an illusion of continuity, not real continuity.",
  milestones: [
    { year: '1948', text: "Hitchcock's Rope hides the joins between reels behind a character's dark jacket." },
    { year: '2002', text: 'Russian Ark is shot as a genuine single take with no cuts, becoming the benchmark against which fake one-shot films are measured.' },
    { year: '2014', text: 'Birdman uses invisible cuts and digital stitching so that almost the entire film looks like a single shot.' },
    { year: '2015', text: 'The opening of Spectre joins the streets of Mexico City with a Pinewood soundstage into one continuous shot.' },
    { year: '2019', text: '1917 presents the mission as two continuous shots with a single visible break.' },
  ],
  artistry:
    "The invisible cut is the paradox of the editor's craft: the highest skill shows in the fact that no one sees it. Its artistic value lies in the experience it makes possible: unbroken time, space explored as a real person walks through it, tension with no release valve. In 1917, the absence of cuts matches the theme: war does not let a soldier skip past danger.\n\nEven so, critics have grown increasingly wary of the “one-shot film” trend. When the audience knows they are watching a magic trick, they tend to hunt for the joins instead of following the story, and seamlessness turns into showing off. Hitchcock himself, in conversation with Truffaut, looked back on Rope as a technical experiment rather than a storytelling choice. The invisible cut works best when it serves feeling rather than records: the audience leaves the theater remembering the sensation of being swept along, not the number of minutes without a cut.",
  ratings: { difficulty: 4, impact: 4, ubiquity: 2, cost: 4 },
  moods: ['tension', 'realism', 'subjectivity', 'energy'],
  related: [
    { id: 'long-take', note: 'The invisible cut is a way of creating the illusion of a long take; a genuine long take has nothing to hide.' },
    { id: 'continuity-editing', note: 'Continuity editing makes the cut smooth but still present; the invisible cut erases that presence entirely.' },
    { id: 'whip-pan', note: 'The motion blur of a whip pan is one of the most common places to hide a join.' },
    { id: 'wipe', note: 'The natural wipe, when a person or object crosses the lens, is a form of invisible cut.' },
    { id: 'steadicam', note: "Most of today's long takes with hidden joins are shot on a Steadicam or gimbal." },
    { id: 'cutting-on-action', note: 'It shares the goal of masking the join, but cutting on action still lets the audience see the change of camera angle.' },
  ],
  references: [
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock discusses how Rope was shot and its limitations.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Long take', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Long_take' },
  ],
} satisfies Technique;
