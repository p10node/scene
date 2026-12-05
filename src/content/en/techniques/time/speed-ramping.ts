import type { Technique } from '../../../types';

export default {
  id: 'speed-ramping',
  category: 'time',
  name: 'Speed Ramping',
  nameVi: 'Đổi tốc độ trong cú máy',
  aliases: ['Speed ramp', 'Time remapping', 'Ramping', 'Variable speed'],
  tagline: 'Action that is hurtling along suddenly slows at the moment of impact, then snaps back to real speed, without a single cut.',
  definition:
    'Speed ramping is changing the speed of motion within a single continuous shot: action running at real speed suddenly slows down at the moment of impact, then speeds back up, or the reverse. There is no cut, so the audience feels time being stretched and released like a rubber band.\n\nThere are two ways to do it. In camera, the camera changes fps during the take and automatically compensates exposure with the shutter or aperture. In post, the shot is filmed entirely at a high frame rate and the editor uses a time remapping curve to decide which parts play slow and which play fast. Speed ramping differs from pure [[slow-motion]] in that the speed changes continuously, and from [[freeze-frame]] in that time never stops completely, it only comes close.',
  purpose: [
    'Emphasizing the peak moment without losing momentum: a punch, an impact or the top of a jump is stretched, while what comes before and after keeps the energy of real speed.',
    'Creating a sense of power: the character seems to command time itself, especially in superhero and martial arts films.',
    'Conveying superhuman perception or calculation: the world slows as the character analyzes every detail, then snaps back to real speed when they act.',
    'Driving rhythm from music: the speed stretches and contracts with the beat, turning an action beat into choreography.',
  ],
  whenToUse: [
    'The climax of an action beat, when the impact needs to be seen clearly.',
    'A character’s entrance, when you want a commanding presence while keeping the energy up.',
    'Scenes where a character has special abilities or perceives time differently from ordinary people.',
    'Music videos, sports commercials and trailers, where the rhythm of the images tracks the rhythm of the music.',
    'Do not use it for every action beat in a film: constant repetition tires the audience and makes the rhythm predictable.',
  ],
  howTo: [
    'Plan the speed curve from the storyboard: which parts run at real speed, where the slowdown begins, the maximum slowdown, where it returns. Mark the peak moment, such as a fist landing on a face or the top of a jump.',
    'Shoot the entire shot at a frame rate sufficient for the slowest section: 120 fps for 5 times slower, 240 fps for 10 times slower on a 24 fps timeline. Compensate exposure accordingly, losing 1 stop for each doubling of fps.',
    'Choose the shutter relative to capture fps, for example around 1/250 second at 120 fps. Sections played back at real speed from high-frame-rate footage will have very little blur, looking crisp and slightly staccato; you can add motion blur in post for those parts.',
    'Direct actors and stunt performers at real speed, with decisive movement; camera moves also need to be strong and clearly directed so they still feel alive when slowed down.',
    'If ramping in camera: use a camera with a ramp function and automatic exposure compensation, check whether it compensates with the shutter (changing the blur) or the aperture (changing depth of field), then shoot a test.',
    'In post, use time remapping tools (Retime Curve in DaVinci Resolve, Time Remapping in Premiere Pro and After Effects); smooth the transition points with ease curves over about 4–12 frames so the speed changes gently rather than abruptly.',
    'Design the sound to follow the speed curve: a whoosh as it slows, a sustained low tone at the peak, an impact that bursts out on the return to real speed. Often the music itself decides where the ramp goes.',
    'The budget option: phones and mirrorless cameras shoot 120–240 fps at 1080p; ramp entirely in free editing software.',
  ],
  pitfalls: [
    'Abrupt speed changes with no transition: the image looks like an editing error. Use eased keyframes.',
    'Shooting at too low a frame rate and forcing the slowdown in post: the image judders or warps from interpolation at precisely the most important moment.',
    'A ramp that misses the peak of the action: the slow section lands where nothing is happening and the energy drops.',
    'Overusing it until it becomes a mannered signature: the slow-fast-slow ramp has become a cliché of action films and online videos.',
  ],
  specs: [
    { label: 'Capture speed', value: '120–240 fps for the slowest section (5–10 times slower at 24 fps)' },
    { label: 'Transition', value: 'About 4–12 frames, eased curve' },
    { label: 'Post tools', value: 'Time remapping, Retime Curve, optical flow interpolation' },
    { label: 'In-camera ramp', value: 'Camera with a ramp function, exposure compensated by shutter or aperture' },
  ],
  variants: [
    { name: 'Ramp down', text: 'From real speed slowing gradually into the peak moment, often to end a shot or provide a cut point to another scene.' },
    {
      name: 'Slow-fast-slow',
      text: 'One continuous action stretched at several points of impact, with accelerated sections in between. The signature style of the battles in 300.',
    },
    {
      name: 'Ramp to near standstill',
      text: 'Time slows until it almost stops while the camera keeps moving, close to [[bullet-time]].',
    },
    {
      name: 'In-camera ramp',
      text: 'The camera changes fps during the take and compensates exposure automatically. The result feels organic, but the decision must be made on set and is hard to fix later.',
    },
    {
      name: 'Post ramp',
      text: 'Shooting at a fixed high frame rate and deciding the curve in the edit. More flexible, and the most common method today.',
    },
  ],
  examples: [
    {
      film: 'The Matrix',
      year: 1999,
      director: 'Lana Wachowski, Lilly Wachowski',
      craft: 'Cinematography: Bill Pope',
      scene:
        'On a rooftop, Neo bends backwards to dodge an agent’s bullets. Time slows until the bullets’ trails can be seen spiraling through the air, the camera circles him, then the action snaps back to real speed.',
      why: 'The speed curve turns Neo’s ability into something the audience can feel: he is beginning to see the world the way the Matrix does, a place where time can be bent.',
    },
    {
      film: '300',
      year: 2006,
      director: 'Zack Snyder',
      craft: 'Cinematography: Larry Fong',
      scene:
        'Leonidas leads the Spartans into the Persian ranks. In one continuous shot, he cuts down opponent after opponent, the speed slowing at each spear thrust and sword stroke, then accelerating to the next blow.',
      why: 'The ramping turns the battle into a series of living comic panels, true to Frank Miller’s graphic novel source, and created a template widely imitated by action films.',
    },
    {
      film: 'Sherlock Holmes',
      year: 2009,
      director: 'Guy Ritchie',
      craft: 'Cinematography: Philippe Rousselot',
      scene:
        'In a bare-knuckle boxing match, Holmes plans each blow in advance in voice-over, the image running in extreme slow motion to show the weak points on his opponent’s body; then the whole sequence of blows is replayed at real speed in a few seconds.',
      why: 'The contrast in speed expresses Holmes’s analytical mind: slow is thought, fast is action. The technique becomes a visual signature of the character’s personality.',
    },
    {
      film: 'RRR',
      year: 2022,
      director: 'S. S. Rajamouli',
      craft: 'Cinematography: K. K. Senthil Kumar',
      scene:
        'Midway through the film, Bheem and a pack of wild animals storm a British party. According to cinematographer K. K. Senthil Kumar, the sequence was built around powerful slow-motion images, such as Bheem leaping from the back of a truck amid a ring of wild beasts, interwoven with stretches of action at close to real speed.',
      why: 'The constantly shifting speed works as a kind of epic emphasis: the heroic moment is held long enough for the audience to cheer, then the action rhythm immediately resumes. The film shows this use of speed has become a shared language of action blockbusters well beyond Hollywood.',
    },
  ],
  history:
    'In the film era, changing fps during a take was difficult: the camera needed a variable-speed motor, and the operator had to adjust the aperture at the same time to compensate exposure, or the image would flicker between bright and dark. So for decades, speed changes were mostly achieved by cutting between shots filmed at different speeds, as Sam Peckinpah did in The Wild Bunch (1969).\n\nFrom the 1990s, electronically controlled film cameras made it possible to program fps changes within a shot, with automatic exposure compensation via the shutter or aperture, and commercials and music videos quickly exploited it. In 1999, The Matrix combined speed changes with [[bullet-time]], bringing the idea of “bending time” into mainstream film language.\n\nIn the digital era, the method moved entirely into post: shoot at a fixed high frame rate, then draw the speed curve in editing software. Zack Snyder’s 300 (2006) made the slow-fast-slow ramp a signature that was imitated across action films and sports commercials. Today, high-speed cameras are far cheaper and phones can shoot 240 fps, making speed ramping one of the most common effects in social media video, while it remains a key tool of emphasis in action blockbusters from Hollywood to India.',
  milestones: [
    { year: '1969', text: 'The Wild Bunch creates a sense of speed change by intercutting cameras running at several different frame rates.' },
    { year: '1990s', text: 'Electronically controlled film cameras allow programmed fps changes within a shot with automatic exposure compensation.' },
    { year: '1999', text: 'The Matrix combines speed changes with bullet time in the scene where Neo dodges bullets.' },
    { year: '2006', text: '300 turns the slow-fast-slow ramp into a signature style of action cinema.' },
    { year: '2009', text: 'Sherlock Holmes uses speed contrast to convey the character’s analytical way of thinking.' },
    { year: '2010s', text: 'Phones and mirrorless cameras shoot 120–240 fps, and speed ramping spreads across social media.' },
  ],
  artistry:
    'Speed ramping is a technique of the digital age, when time on screen became a curve that can be redrawn at will. At its best, it is a form of emphasis like a dancer’s slight hesitation before a spin: the audience sees the beauty of the movement while keeping the sense of speed. The Matrix and Sherlock Holmes are convincing because the speed curve carries information about how the character perceives the world.\n\nThe problem with speed ramping is that it is too easy to do and too easy to spot. After 300, the slow-fast-slow ramp spread through trailers, commercials and online videos to the point where audiences can predict the rhythm, and any film that uses it for every fight is easily dismissed as mannered. The best practitioners show restraint: one or two ramps at exactly the peak moment carry more weight than dozens scattered evenly.',
  ratings: { difficulty: 3, impact: 4, ubiquity: 4, cost: 2 },
  moods: ['energy', 'power', 'tension', 'awe'],
  related: [
    { id: 'slow-motion', note: 'The main ingredient of most ramps; pure slow motion holds a single fixed speed.' },
    { id: 'fast-motion', note: 'The other end of the curve, when a ramp accelerates between two slow moments.' },
    { id: 'bullet-time', note: 'Often paired with ramping: time slows to near standstill while the viewpoint circles the subject.' },
    { id: 'frame-rate', note: 'Post ramps depend on capture fps; in-camera ramps change fps in real time.' },
    { id: 'shutter-angle', note: 'In-camera ramps often compensate exposure with the shutter, so blur changes with speed.' },
    { id: 'freeze-frame', note: 'The endpoint of a ramp down: time stops completely.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'American Cinematographer Manual', kind: 'book', note: 'Includes a section on variable-speed shooting and exposure compensation.' },
    { title: 'Slow motion', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Slow_motion', note: 'Background article on the mechanics of slow motion, the main ingredient of speed ramping.' },
  ],
} satisfies Technique;
