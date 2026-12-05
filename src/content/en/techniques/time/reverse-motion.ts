import type { Technique } from '../../../types';

export default {
  id: 'reverse-motion',
  category: 'time',
  name: 'Reverse Motion',
  nameVi: 'Chuyển động ngược',
  aliases: ['Reverse action', 'Backwards motion', 'Rewind effect'],
  tagline: 'The last frame plays first and the first frame last: a fallen wall rebuilds itself, a bullet flies back into the barrel, the dead get up.',
  definition:
    'Reverse motion means running a shot backwards: the last frame plays first, the first frame last. A collapsed wall stands back up, water flows back into a glass, a person leaps from the ground onto a roof. In the film era, the effect was achieved by running the camera in reverse, shooting with the camera upside down, or printing the frames in reverse order; today it takes a single command in editing software.\n\nThere are two almost opposite uses. Used overtly, reverse motion creates physically impossible images for magic, dreams or time running backwards. Used discreetly, it is a safety trick: film a car backing away from an actor, then play it in reverse so it rushes forward and stops right beside them. Reverse motion differs from reverse-chronology storytelling, where scenes are arranged from end to beginning, in that the movement within the frame itself runs backwards.',
  purpose: [
    'Breaking the laws of physics: smoke, water and debris moving backwards make the audience instantly feel that this world is not normal.',
    'Evoking magic and dreams: objects fly back into a hand, people rise in unnatural ways, suited to surreal worlds.',
    'Expressing memory and regret: time runs backwards like a wish to undo what has happened.',
    'Comedy: everyday actions reversed, such as eating, getting dressed or diving into water, become absurd and funny.',
    'Ensuring safety and precision: a dangerous action is filmed moving away and then reversed so the object stops exactly on its mark.',
  ],
  whenToUse: [
    'Dream scenes, supernatural scenes, the afterlife, places where ordinary rules no longer apply.',
    'An opening or transition that rewinds an event back to its starting point.',
    'Dangerous beats that need an object to stop precisely close to an actor or the camera.',
    'Comic gags, music videos, scenes that need a striking image.',
    'Avoid overt use when the audience needs to believe the scene is real: a single wisp of smoke running backwards breaks the illusion.',
  ],
  howTo: [
    'Decide on the mode: overt, where the audience must notice, or discreet, where nobody should. The two require opposite staging.',
    'List the giveaways: smoke, fire, water, dust, hair and clothing in the wind, pedestrians in the background, birds, traffic. For the discreet mode, remove or hide them; for the overt mode, place them in the frame deliberately.',
    'For safety shots, start the object at the desired stopping point (the car next to the actor, the spear tip at the face) and pull it away; played in reverse, it becomes a forward rush that stops precisely.',
    'If you want a character to look normal in a world running backwards, rehearse the actor to perform the entire action in reverse: walking backwards, moving in reverse, even speaking dialogue transcribed phonetically backwards. Once reversed, the character moves forward while the environment runs backwards.',
    'Plan camera moves in reverse: a dolly in becomes a dolly out after reversal. Diagram the direction of movement before shooting so the result matches the storyboard.',
    'You can shoot at a slightly higher frame rate (30–48 fps) for extra smoothness and to adjust speed when reversing in the edit.',
    'In post, reverse the clip in the editing software and design the sound separately: reversed sound, such as reversed reverb, to heighten the strangeness, or new effects matched to picture for the discreet mode.',
    'In the film era: shoot with the camera upside down and flip the strip end to end in the edit, use a camera with a reverse-running mode, or print the frames in reverse order on an optical printer.',
  ],
  pitfalls: [
    'Background giveaways expose a safety shot: one person walking backwards or a leaf drifting upward is enough. Check the whole frame before shooting.',
    'An actor’s movement looks wrong when reversed: footsteps, sitting down and standing up carry their weight the wrong way. If the character must look natural, keep them still or rehearse the reverse performance thoroughly.',
    'Using reversed production sound for a scene that should feel real: reversed audio always sounds odd. Replace it with newly recorded sound.',
    'Overusing it as a “rewind” gimmick in videos: the effect loses its power to surprise very quickly.',
  ],
  specs: [
    { label: 'Tools', value: 'Reverse command in an NLE; in the film era: inverted camera, reverse-running camera, optical printing' },
    { label: 'Capture speed', value: '24–48 fps; higher if you want to reverse and slow down at once' },
    { label: 'Safety shot', value: 'Start at the stopping point, pull away, play in reverse' },
    { label: 'Sound', value: 'Redesign it; use reversed sound only for overt effects' },
  ],
  variants: [
    { name: 'Overt reversal', text: 'A world clearly running backwards to create magic, comedy or a surreal feeling.' },
    { name: 'Discreet reversal', text: 'A safety or precision trick the audience must not notice, common in stunts and commercials.' },
    { name: 'Reverse performance', text: 'Actors perform the action backwards during the take, so after reversal they move forward within an environment running backwards.' },
    {
      name: 'Reversed dialogue',
      text: 'Actors speak lines transcribed phonetically backwards, then the footage is reversed, producing speech that is intelligible but distorted, as in the Red Room of Twin Peaks.',
    },
    {
      name: 'Reversal as story mechanic',
      text: 'Objects and people move backwards in time within the film’s world, coexisting with forward motion, as in Tenet.',
    },
  ],
  examples: [
    {
      film: "Démolition d'un mur",
      year: 1896,
      director: 'Louis Lumière',
      scene:
        'A group of workers bring down a wall with sledgehammers and levers amid a cloud of dust. At screenings, the projectionist ran the reel backwards, and the wall rose up again from the rubble.',
      why: 'One of cinema’s earliest special effects was born almost by accident from the projector. Audiences saw time run backwards for the first time, something only film could do.',
    },
    {
      film: 'Orpheus',
      year: 1950,
      director: 'Jean Cocteau',
      craft: 'Cinematography: Nicolas Hayer',
      scene:
        'To pass through the mirror into the other world, the character puts on Death’s gloves; the gloves seem to slide onto his hands by themselves, a movement filmed as the gloves were pulled off and then played in reverse.',
      why: 'Reverse motion has a smooth, weightless quality that audiences sense but struggle to name, perfectly suited to Cocteau’s surreal poetry: the world behind the mirror runs by different rules.',
    },
    {
      film: 'Twin Peaks: Fire Walk with Me',
      year: 1992,
      director: 'David Lynch',
      craft: 'Cinematography: Ron Garcia',
      scene:
        'In the Red Room, with its velvet curtains and zigzag floor, the Man from Another Place speaks in a distorted voice and moves as if running backwards. The actor spoke phonetically reversed dialogue and performed in reverse, then the footage was flipped.',
      why: 'The speech and movement are nearly right but unsettlingly wrong, turning the space into a nightmare: the audience can understand the words, yet everything is skewed from reality.',
    },
    {
      film: 'Memento',
      year: 2000,
      director: 'Christopher Nolan',
      craft: 'Cinematography: Wally Pfister',
      scene:
        'The opening scene: a hand holds a Polaroid of a corpse, and the image fades instead of developing. Then a shell casing flies back into the gun, the bullet returns to the barrel, and the man who was shot comes back to life.',
      why: 'In a few dozen seconds, Nolan teaches the audience how to read the whole film: the story runs backwards, and each scene must be understood from consequence back to cause.',
    },
    {
      film: 'Tenet',
      year: 2020,
      director: 'Christopher Nolan',
      craft: 'Cinematography: Hoyte van Hoytema',
      scene:
        'In a laboratory, the protagonist sees an inverted bullet fly from the table into his hand for the first time. Later, fights and car chases unfold with people and objects moving in both directions of time within the same frame.',
      why: 'Nolan turns reverse motion from an effect into a physical law of the film’s world. Many scenes were rehearsed and performed in reverse by the actors and shot for real rather than simply reversed in post, so the backwards movement has genuine weight.',
    },
  ],
  history:
    "Reverse motion is one of cinema’s first effects. The Lumière brothers realized that running Démolition d'un mur (1896) backwards through the projector would make the fallen wall stand up again, and screenings often showed it both ways. In the early 20th century, trick films in Britain and France exploited it for gags such as people leaping backwards up to a height or objects putting themselves back in order.\n\nAvant-garde and surrealist artists brought reverse motion into poetry. Jean Cocteau used it many times, most famously in Orpheus (1950), to give the world behind the mirror its smooth, unreal movements. In mainstream film, it became a familiar stunt safety trick: filming objects moving away, then reversing them so they stop precisely beside the actor.\n\nFrom 1990, David Lynch used reversed dialogue and movement for the Red Room in Twin Peaks, turning the technique into the stuff of nightmares. Coldplay’s music video for The Scientist (2002) filmed the singer performing the song backwards and then reversed it. [[christopher-nolan|Christopher Nolan]] put reverse motion at the heart of two films: Memento (2000) opens with a scene running backwards that foreshadows the story’s reverse structure, while Tenet (2020), shot by [[hoyte-van-hoytema|Hoyte van Hoytema]], makes time inversion a physical law of the entire film world.",
  milestones: [
    { year: '1896', text: "The Lumières’ Démolition d'un mur is projected in reverse, and the fallen wall rebuilds itself before the audience." },
    { year: 'Early 20th century', text: 'Trick films in Britain and France use reverse projection for gags and magic tricks.' },
    { year: '1950', text: 'Jean Cocteau’s Orpheus uses reverse motion to create the world behind the mirror.' },
    { year: '1990', text: 'David Lynch’s Twin Peaks uses reversed dialogue and movement in the Red Room.' },
    { year: '2000', text: 'Memento opens with a scene running backwards, foreshadowing the reverse structure of the whole film.' },
    { year: '2020', text: 'Tenet turns reverse motion into a physical mechanism of the film’s world.' },
  ],
  artistry:
    'Reverse motion exposes a fundamental truth of cinema: time on film is just a sequence of images that can be read in either direction. When the Lumières’ audience saw the wall rise again, they experienced something no earlier art form could deliver. In the hands of directors like Cocteau and Lynch, the “nearly right but wrong” feel of reversed movement becomes the stuff of dreams and nightmares, because the viewer’s body registers the broken law before the mind can make sense of it.\n\nThe technique’s limit is that its capacity to surprise runs out quickly: a plain reversal has become a stock trick of music videos and social media. Tenet shows both the strength and the weakness of pushing it into the mechanism of an entire film: the fights across two directions of time are rare feats, but many viewers and critics found the inversion logic so hard to follow that it overwhelmed the emotion.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 1 },
  moods: ['dreamlike', 'unease', 'comedy', 'mystery'],
  related: [
    { id: 'slow-motion', note: 'Often combined: reversing a slow-motion shot makes the backwards movement smoother and stranger.' },
    { id: 'fast-motion', note: 'From the same family of time effects dating back to silent film, often used for comic gags.' },
    { id: 'freeze-frame', note: 'Stops time instead of reversing it; the two often sit side by side at the point where time changes direction.' },
    { id: 'speed-ramping', note: 'Can ramp from forward to reverse in music videos and commercials.' },
    { id: 'superimposition', note: 'Likewise an in-camera and optical-printer trick dating from the first trick films.' },
  ],
  references: [
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Includes a section on special effects in early cinema.' },
    { title: 'Reverse motion', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Reverse_motion' },
  ],
} satisfies Technique;
