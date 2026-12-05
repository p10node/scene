import type { Technique } from '../../../types';

export default {
  id: 'cutting-on-action',
  category: 'editing',
  name: 'Cutting on Action',
  nameVi: 'Cắt theo hành động',
  aliases: ['Match on action', 'Cut on action'],
  tagline: 'A hand turns the doorknob in the wide shot, the door swings open in the close-up: movement bridges the join so the eye never catches the cut.',
  definition:
    "Cutting on action means placing the cut point in the middle of a movement: the gesture begins in the first shot and is completed in the second, filmed from a different angle or shot size. A character starts to stand in a medium shot and is fully upright in the wide; a ball leaves the foot in a close-up and flies into the net in a wide shot. Because the viewer's eye is tracking the movement, they barely notice that the frame has just changed.\n\nThis is a pillar of [[continuity-editing|continuity editing]] and the most effective way to hide a join. Unlike a [[match-cut]], which matches a gesture or shape across two different scenes to create an association, cutting on action joins two views of the same action in the same time and space. The term match on action is often used as a synonym, emphasizing that the position and speed of the gesture must match on both sides of the join.",
  purpose: [
    'Hiding the join: movement attracts attention, so the cut happens while the eye is busy, and the audience perceives one continuous action.',
    'Maintaining momentum and energy: the action is never interrupted and the scene keeps moving forward, which is especially important in action scenes.',
    'Changing viewpoint without changing the experience: the editor moves from wide to close exactly when the gesture reaches its most important point.',
    'Emphasizing impact: cutting to another angle at the precise moment of contact makes a punch, a fall or a slammed door hit harder.',
    'Orienting the audience in space: a direction of movement that continues across two shots helps the audience understand where the character is coming from and going to.',
  ],
  whenToUse: [
    'Whenever a character stands up, sits down, turns, opens a door, enters or exits the frame, and you need to change shot size.',
    'Action, fight, sports and chase scenes, where every cut needs to preserve momentum.',
    "Moving from a wide master into a close-up without the audience sensing the editor's intervention.",
    'When you need to join two different takes: the movement masks small discrepancies in position or props.',
    'Avoid it when you want the audience to feel a rupture, as in a disorienting scene or a dream: then a jump cut or smash cut is a better fit.',
  ],
  howTo: [
    'On set, perform the complete gesture from every camera angle, not just the portion you intend to use. The actor repeats the gesture with the same hand, at the same speed, at the same point in the dialogue; the script supervisor logs the details.',
    'Have each angle overlap the other by at least a few seconds of action (overlapping action) so the editor can choose a cut point anywhere within the gesture.',
    'Change angle or shot size decisively: at least 30 degrees or one step in shot size, or the cut will turn into a jump cut.',
    'In the edit, place the cut point between one third and halfway through the gesture, once the direction of movement is clear. Cutting just as the gesture begins or after it has stopped completely tends to expose the join.',
    'Fine-tune frame by frame: many editors let the gesture repeat by 1–3 frames in the incoming shot because the eye needs a moment to reorient. Repeat too much and it feels like a stutter backward; drop frames and it feels like something is missing.',
    'Maintain screen direction according to the 180-degree rule: if the character moves left to right in the first shot, they must keep moving in that direction in the next.',
    'Use sound to lock the join: a footstep, a door, an impact placed exactly at the cut point makes the two shots feel like one.',
  ],
  pitfalls: [
    'Mismatched posture or hands between takes: the character holds the cup in the right hand in the wide shot and in the left hand in the close-up. Prevent this with a script supervisor and reference photos.',
    'Cutting after the gesture has finished: there is no movement left to hide the join, and the audience clearly sees the frame change.',
    'Unintended repeated or missing action: an arm rises twice, or the middle of the movement is skipped. Check at real speed, never scrubbing.',
    'Cutting too densely in an action scene without matching direction and position: the audience loses orientation and sees only a jumble of movement with no idea who is hitting whom.',
  ],
  specs: [
    { label: 'Cut point', value: 'Roughly one third to halfway through the gesture' },
    { label: 'Action overlap', value: '0–3 frames in the incoming shot, depending on movement speed' },
    { label: 'Minimum angle change', value: '30 degrees or one step in shot size' },
    { label: 'Overlap when shooting', value: 'Perform the complete gesture from every camera angle' },
  ],
  variants: [
    {
      name: 'Seamless cut',
      text: 'The standard form in continuity editing: the gesture joins perfectly, with no extra or missing time, and the audience does not notice the join.',
    },
    {
      name: 'Expanded action',
      text: 'Deliberately repeating part of a gesture across several shots to stretch out the moment, as in the scene of the sailor smashing a plate in Battleship Potemkin.',
    },
    {
      name: 'Repeated impact',
      text: "A blow or fall shown two or three times from different angles, a familiar approach in Hong Kong action cinema, especially prominent in Jackie Chan's films.",
    },
  ],
  examples: [
    {
      film: 'Battleship Potemkin',
      year: 1925,
      director: 'Sergei Eisenstein',
      craft: 'Editing: Sergei Eisenstein',
      scene:
        'A sailor washing dishes reads the inscription on a plate, a prayer for daily bread, then angrily smashes it. Eisenstein breaks the swing of his arm into several short shots from different angles, repeating part of the movement.',
      why: 'It cuts on the gesture but deliberately avoids seamlessness: the action is stretched and multiplied, turning a small outburst of anger into the spark of an entire uprising. It is the classic example of editing stretching real time.',
    },
    {
      film: 'Raging Bull',
      year: 1980,
      director: 'Martin Scorsese',
      craft: 'Editing: Thelma Schoonmaker',
      scene:
        "Jake LaMotta's fights are shot from inside the ring and assembled from a great many short shots: a glove lunging forward, a head snapping back, blood spraying, flashbulbs popping. The cut points often fall mid-punch.",
      why: 'Cutting mid-gesture carries the momentum of each punch across the join, so the audience feels the force of impact as if standing in the ring. Schoonmaker prioritized the feel of the blows over spatial accuracy, and won the Oscar for editing for this film.',
    },
    {
      film: 'The Bourne Ultimatum',
      year: 2007,
      director: 'Paul Greengrass',
      craft: 'Editing: Christopher Rouse',
      scene:
        'In Tangier, Bourne and the assassin Desh fight hand to hand in a cramped apartment, using even a book and a towel as weapons. The scene is shot handheld and edited into a chain of very short shots, each cut latching onto a strike or a block.',
      why: 'Even with very short shots, cutting on action lets the audience feel the flow of the fight. Christopher Rouse won the Oscar for editing for this film, and the style strongly influenced action cinema of the 2000s.',
    },
    {
      film: 'The Raid',
      year: 2011,
      director: 'Gareth Evans',
      scene:
        "An Indonesian SWAT team is trapped in a drug lord's apartment block and must fight its way through floor by floor. The pencak silat fights are shot wide enough to show the whole body, and the cut usually falls right as a strike or a fall is happening.",
      why: 'Unlike the rapid-fire Bourne style, the film holds its shots longer and cuts only when a gesture needs a new angle to hit harder. The action is therefore both readable and forceful, showing that cutting on action does not have to mean cutting fast.',
    },
  ],
  history:
    "Cutting on action emerged with the need to join multiple shots within a scene. Around 1900, British filmmakers such as George Albert Smith and James Williamson were already experimenting with cutting in the middle of an action to change shot size. In the 1910s, as Hollywood standardized continuity editing, carrying a gesture across the join became a rule of the craft: cut while the character is standing up, opening a door, turning around, so the audience's eye follows the movement rather than seeing the cut.\n\nThe [[soviet-montage|Soviet]] filmmakers of the 1920s used the same principle in the opposite direction: [[sergei-eisenstein|Eisenstein]] deliberately repeated gestures across several shots to stretch and emphasize them, as with the smashed plate in Battleship Potemkin (1925). In Japan, [[akira-kurosawa|Kurosawa]] was renowned for cutting on movement and, from Seven Samurai (1954) onward, shot with multiple cameras simultaneously, so that the angles matched the action perfectly.\n\nEdward Dmytryk, a director who had started as an editor, summed it up in his book On Film Editing (1984) with the advice to cut on movement whenever possible. Hong Kong action cinema of the 1980s developed the practice of cutting and repeating impacts, influencing Hollywood from the 1990s. The 2000s saw the ultra-fast action cutting of The Bourne Ultimatum, followed by a backlash in films such as The Raid (2011) and John Wick (2014), which hold shots longer and cut only when the action truly requires it.",
  milestones: [
    { year: 'c. 1900', text: 'British filmmakers such as George Albert Smith experiment with cutting in the middle of an action to change shot size.' },
    { year: '1910s', text: 'Hollywood standardizes cutting on movement as a rule of continuity editing.' },
    { year: '1925', text: 'Battleship Potemkin repeats the plate-smashing gesture across several shots, turning cutting on action into a tool for stretching time.' },
    { year: '1954', text: "Kurosawa's Seven Samurai is shot with multiple cameras at once, giving cutting angles that match the action perfectly." },
    { year: '1984', text: 'Edward Dmytryk publishes On Film Editing, advising editors to cut on movement whenever possible.' },
    { year: '2007', text: 'The Bourne Ultimatum wins the Oscar for editing with its relentless action cutting on every gesture.' },
  ],
  artistry:
    "Cutting on action is the pinnacle of invisible editing: its success is measured by the fact that no one notices it. It exploits a feature of vision: when the eye is tracking movement, the brain pays little attention to changes in the surrounding scene. This is how classical cinema could divide an action into many shots while the audience still felt it was watching one continuous stream of time.\n\nThe current debate centers on action scenes. The ultra-fast cutting of the 2000s, cutting on every gesture, has been called chaotic by many critics: the audience feels the energy but can no longer tell who is doing what. Jackie Chan's films and The Raid prove the opposite: cut less, cut on the right gesture, let the performers actually execute the action within the frame, and the sensation is stronger. Cutting on action is at its best when the editor respects movement instead of using the cut to manufacture it.",
  ratings: { difficulty: 3, impact: 2, ubiquity: 5, cost: 1 },
  moods: ['energy', 'realism', 'elegance', 'tension'],
  related: [
    { id: 'continuity-editing', note: 'Cutting on action is one of the pillars of the continuity editing system.' },
    { id: 'match-cut', note: 'Easily confused: a match cut matches a gesture across two different scenes to create an association, while cutting on action joins two angles of the same action.' },
    { id: 'invisible-cut', note: "Same goal of hiding the join, but an invisible cut usually relies on an object passing the lens or a camera move rather than the character's gesture." },
    { id: '30-degree-rule', note: 'The two joined angles must be different enough, or cutting on action turns into a jump cut.' },
    { id: '180-degree-rule', note: 'Keeps screen direction consistent across the join so space does not flip.' },
    { id: 'jump-cut', note: 'The opposite: a jump cut flaunts the discontinuity that cutting on action tries to hide.' },
  ],
  references: [
    { title: 'On Film Editing', author: 'Edward Dmytryk', year: 1984, kind: 'book', note: 'Principles for choosing cut points, including the advice to cut on movement.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    { title: 'Jackie Chan - How to Do Action Comedy', author: 'Every Frame a Painting', kind: 'video', note: 'Analysis of how Jackie Chan repeats impacts and cuts on action.' },
    { title: 'Cutting on action', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cutting_on_action' },
  ],
} satisfies Technique;
