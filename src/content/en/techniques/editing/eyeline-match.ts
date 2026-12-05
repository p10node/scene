import type { Technique } from '../../../types';

export default {
  id: 'eyeline-match',
  category: 'editing',
  name: 'Eyeline Match',
  nameVi: 'Khớp hướng nhìn',
  aliases: ['Eye-line match', 'Glance-object cut'],
  tagline: 'A character glances off-screen, the cut shows us what they see, and the two images are instantly tied together by an invisible thread.',
  definition:
    "An eyeline match is a cut that joins a shot of a character looking off-screen with a shot of what they are looking at, so that the direction and height of their gaze match the position of the object. If the character looks up to the right, the next shot shows something high up, filmed from a correspondingly low angle. The audience links the two images as a relationship of looking and being looked at, even though the two shots may have been filmed in different places on different days.\n\nThe technique differs from a [[point-of-view|point-of-view shot]]: a POV shot places the camera exactly where the character's eyes are, whereas an eyeline match only requires the second shot to show the object in the corresponding direction, possibly from a neutral angle. It is the foundation of [[shot-reverse-shot|shot/reverse shot]] and the mechanism through which the [[kuleshov-effect|Kuleshov effect]] operates: what the character sees determines how we read their face.",
  purpose: [
    'Orienting the audience in space: viewers understand the relative positions of character and object without needing a wide shot.',
    "Sharing the character's attention: we look at what they look at, and so we share their curiosity, fear or desire.",
    'Building suspense and revelation: delaying the object shot after the glance, or revealing it piece by piece, makes the audience wait for what the character has already seen.',
    'Giving meaning to a face: the same gaze placed next to different objects produces different emotions.',
    'Connecting two distant spaces: someone looks through a window, through binoculars or across a crowd, and the cut takes us to where they are looking while preserving spatial logic.',
  ],
  whenToUse: [
    'A character notices something, a person, an object, a sign, that the audience needs to see at the same moment they do.',
    'Scenes of observation, surveillance or voyeurism, where the act of looking itself is the heart of the scene.',
    'Building desire or temptation: a gaze returning again and again to one object shows that the character is being drawn to it.',
    'Constructing space through editing when the character and the object cannot be filmed in the same frame (dangerous scenes, visual effects, two different locations).',
    'Avoid it when you want the audience to doubt what the character sees and there is no other cue: a clear glance leads the audience to automatically trust the object shot.',
  ],
  howTo: [
    "Determine the object's position relative to the character on the floor plan: left or right, high or low, far or near. Every subsequent camera setup follows this plan.",
    "Shoot the look: place a mark (colored tape, an assistant's hand, the top of a light stand) at the exact direction and height of the object for the actor to look at. For a distant object the eyes are almost parallel; for a near one the eyes converge and fall clearly off the lens.",
    'Shoot the object with a consistent camera angle: if the character looks down, the object shot usually tilts slightly down; if they look up, the camera angles slightly up. Stay on the same side of the axis as the look shot.',
    'Leave space in front of the gaze (lead room) in the look shot so the direction of the eyes reads clearly before the cut.',
    'In the edit, cut once the eyes have settled fully on the object or as the expression is just beginning to change; avoid cutting while the eyes are still moving.',
    'For a reveal, arrange the rhythm as look, see, react; you can repeat this sequence several times with progressively tighter object shots to build tension.',
  ],
  pitfalls: [
    'An eyeline on the wrong side or at the wrong height: the character looks up but the object is on the ground, and the audience becomes disoriented or misreads the scene.',
    'An object shot that crosses the line, flipping the space relative to the look shot.',
    'An actor staring into empty space for lack of a mark: the gaze drifts and loses focus, and the audience does not believe they are looking at something specific.',
    'Using it uniformly in every scene turns the film into a monotonous chain of looking and seeing; sometimes keeping the character and the object in the same frame is stronger.',
  ],
  specs: [
    { label: 'Structure', value: 'Look shot, object shot, optionally a reaction shot' },
    { label: 'Eyeline mark', value: 'Placed at the exact direction and height of the object' },
    { label: 'Object shot angle', value: 'Matches the height and direction of the gaze' },
    { label: 'Axis', value: 'Both shots on the same side of the axis of action' },
  ],
  variants: [
    {
      name: 'Objective eyeline match',
      text: "The object shot is filmed from a neutral angle rather than from the character's eye position; the audience knows the character is looking but does not see through their eyes.",
    },
    {
      name: 'Point-of-view shot (POV)',
      text: "The object shot is placed exactly at the character's eye position, sometimes with shake or a masking frame (binoculars, a keyhole) to emphasize its subjectivity.",
    },
    {
      name: 'Reverse eyeline match',
      text: 'The object appears first, and only then does the film cut to the person looking at it, creating surprise about who is watching.',
    },
    {
      name: 'Mutual gaze',
      text: 'Two people look at each other across a distance, their eyelines pointing in opposite directions; this is the basic form of shot/reverse shot.',
    },
  ],
  examples: [
    {
      film: 'Bicycle Thieves',
      year: 1948,
      director: 'Vittorio De Sica',
      scene:
        "After a whole day of fruitless searching, Antonio sits on the curb near a stadium. His gaze keeps shifting between an unattended bicycle propped in a building's doorway and the stream of cyclists pouring past.",
      why: 'Each time he looks, the cut shows either the lone bicycle or the hundreds of bicycles belonging to others, and the audience understands the temptation growing in him without any dialogue. The eyeline match turns a moral decision into a chain of glances.',
    },
    {
      film: 'The Birds',
      year: 1963,
      director: 'Alfred Hitchcock',
      craft: 'Editing: George Tomasini',
      scene:
        'Melanie sits waiting on a bench outside the schoolhouse, a jungle gym behind her. One by one, crows land on the frame without her noticing. When she follows a bird in flight with her eyes, the cut reveals the jungle gym now thick with crows.',
      why: "The audience knows before Melanie does, so each return to the increasingly crowded jungle gym is another beat of suspense. When her gaze and the object shot finally meet, the character's discovery coincides with the fear that has been building in the audience.",
    },
    {
      film: 'Jaws',
      year: 1975,
      director: 'Steven Spielberg',
      craft: 'Editing: Verna Fields',
      scene:
        'Chief Brody sits on a crowded beach, straining to watch the sea. Each time he looks, the cut shows something that might be the shark: a girl screaming as she plays with her boyfriend, a dark head breaking the surface that turns out to be an old man in a swimming cap, a dog swimming.',
      why: "The chain of eyeline matches puts the audience in Brody's state of alertness, so the false alarms both make our hearts jump and wear us out as they do him. When the real attack comes, the audience is already on edge, and Brody's gaze is cut straight into the famous dolly zoom.",
    },
    {
      film: 'Carol',
      year: 2015,
      director: 'Todd Haynes',
      craft: 'Editing: Affonso Gonçalves',
      scene:
        'In the final scene, Therese walks into a hotel dining room, searching among the crowded tables. The shot following her gaze glides across the crowd and stops on Carol, who looks up and returns her gaze.',
      why: "The whole film is built on discreet glances between two women in a society that will not let them be open. When Therese's gaze is returned in a complete eyeline match, the moment carries the weight of the entire story without a word.",
    },
  ],
  history:
    "One of the early examples of the eyeline match is George Albert Smith's short Grandma's Reading Glass (1900): a boy looks at objects through a magnifying glass, and the film cuts to enlarged close-ups inside a circular mask, as if seen through the lens. In the same period, Smith made As Seen Through a Telescope with a similar structure. These films showed that audiences were ready to understand a cut as “what the character is seeing.”\n\nIn the 1910s, as [[continuity-editing|continuity editing]] was standardized in Hollywood, the eyeline match became one of the main tools for connecting spaces, along with the axis rule and cutting on action. In the Soviet Union, Kuleshov's experiments showed that a gaze could connect any face with any object, and that meaning arose from that very connection.\n\n[[alfred-hitchcock|Hitchcock]] exploited the eyeline match more systematically than anyone, treating the look, see, react sequence as the basis of subjective cinema, from Rear Window (1954) to The Birds (1963). The term eyeline match became widespread in academia through the books of David Bordwell and Kristin Thompson. Today, when visual effects allow actors to be composited with things that were never on set, the eyeline match is more important than ever: a correctly placed gaze is what makes the audience believe that a digital creature is really standing in front of the character.",
  milestones: [
    { year: '1900', text: "George Albert Smith's Grandma's Reading Glass connects a boy holding a magnifying glass with what he sees, one of the early examples of the eyeline match." },
    { year: '1910s', text: 'The eyeline match becomes a key tool of Hollywood continuity editing for connecting spaces.' },
    { year: '1948', text: "Bicycle Thieves uses a chain of glances to convey the character's temptation without dialogue." },
    { year: '1954', text: 'Rear Window builds an entire film on the look, see, react sequence.' },
    { year: '1963', text: 'The Birds uses a delayed eyeline match for the scene of crows on the jungle gym.' },
    { year: '1975', text: "Jaws turns Brody's chain of glances on the beach into a suspense sequence." },
  ],
  artistry:
    "The eyeline match is a modest technique that nevertheless carries a large share of cinema's storytelling power: it turns the act of looking into narrative. Each time we see a character look and then see what they see, we receive not only information but the stance of the person looking: curiosity, fear, longing. In her 1975 essay on visual pleasure, Laura Mulvey analyzed how classical cinema used the chain of looking and being looked at to place the audience in the gaze of the male character, showing that a seemingly neutral technique can carry an entire ideology.\n\nIn the hands of skilled directors, the eyeline match is a subtle instrument for controlling suspense: delaying the object shot, letting the audience see before the character does, or reversing it so the watcher turns out to be watched. Its limit lies in repetition: a film made only of chains of looking and seeing becomes passive, its characters reduced to pairs of guiding eyes instead of people who act.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 1 },
  moods: ['subjectivity', 'mystery', 'revelation', 'tension'],
  related: [
    { id: 'point-of-view', note: "The most subjective form of the eyeline match: the object shot is placed exactly at the character's eye position." },
    { id: 'shot-reverse-shot', note: 'Two opposing eyeline matches joined together form a shot/reverse shot.' },
    { id: 'kuleshov-effect', note: 'The underlying psychological principle: what the character sees determines how the audience reads their face.' },
    { id: 'reaction-shot', note: 'Often closes the look-and-see sequence with a reaction.' },
    { id: '180-degree-rule', note: "Keeps both shots on the same side of the axis so the eyeline and the object's position do not flip." },
    { id: 'headroom-lead-room', note: 'Space in front of the gaze helps the eyeline read clearly before the cut.' },
    { id: 'insert-shot', note: 'The object shot is often an insert: a letter, a clock, an item the character has just noticed.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell, Kristin Thompson', kind: 'book' },
    {
      title: 'The Classical Hollywood Cinema',
      author: 'David Bordwell, Janet Staiger, Kristin Thompson',
      year: 1985,
      kind: 'book',
      note: 'A history of how continuity editing conventions took shape, including the eyeline match.',
    },
    { title: 'Visual Pleasure and Narrative Cinema', author: 'Laura Mulvey', year: 1975, kind: 'article' },
    { title: 'Eyeline match', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Eyeline_match' },
  ],
} satisfies Technique;
