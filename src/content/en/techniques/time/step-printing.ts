import type { Technique } from '../../../types';

export default {
  id: 'step-printing',
  category: 'time',
  name: 'Step Printing',
  nameVi: 'In lặp khung',
  aliases: ['Stretch printing', 'Skip printing', 'Step-frame', 'Smear motion'],
  tagline: 'Each frame is printed several times over: people and neon lights smear into streaks, and movement stutters in steps while staying close to real time.',
  definition:
    'Step printing is a way of changing the speed of motion at the printing stage: an optical printer copies each frame of the original negative, but can print each frame two or three times (stretch printing, to slow down) or skip some frames (skip printing, to speed up). Unlike true slow motion, no new frames are created: motion is only stretched or compressed by repeating or dropping frames that already exist.\n\nIn contemporary film language, step printing usually refers to a distinctive look associated with [[wong-kar-wai|Wong Kar-wai]] and [[christopher-doyle|Christopher Doyle]]: shooting at a low frame rate with a slow shutter, then printing each frame repeatedly so the running time returns to near real time. Characters move at close to normal speed, but the image smears into streaks and motion advances in jerky steps, quite unlike the smoothness of [[slow-motion]].',
  purpose: [
    'Expressing subjective, disordered time: the world passes both fast and slow, like memory, drunkenness or exhaustion.',
    'Separating a character from the crowd: when character and environment move at different rhythms, the blur pushes the crowd into an anonymous flow around them.',
    'Turning violence into impression rather than information: blows smear into streaks of color and light, and the audience feels the energy rather than following each move.',
    'Creating a raw, improvised texture: the stepped stutter recalls amateur film and the rhythm of street life, with a spontaneous feel.',
  ],
  whenToUse: [
    'Chases or brawls where you want an impression of chaos rather than a clear view of every blow.',
    'Scenes of a character lost in a crowded city, feeling out of step with the world.',
    'Flashbacks, drunkenness, sleepwalking states.',
    'Low-budget films that need a strong visual signature without expensive equipment.',
    'Avoid it when the audience needs to understand the action precisely, such as an action beat with complex spatial logic.',
  ],
  howTo: [
    'Choose the look: repeat frames to slow existing footage (stretch), drop frames to speed it up (skip), or go for Wong Kar-wai’s smeared stutter (low frame rate, slow shutter, printed back to real time).',
    'For the smeared stutter, shoot at 6–12 fps and open the shutter angle as wide as the camera allows, 180° or more: 8 fps at 180° equals 1/16 second, enough for movement to leave trails.',
    'Compensate exposure in the opposite direction from slow motion: a low frame rate and slow shutter gain several stops of light, so add ND or stop down. This becomes an advantage when shooting night streets with only available light.',
    'Let actors and crowds move normally; a handheld camera and light sources such as neon signs and car headlights thicken the trails. To make the lead character clearer amid a blurred crowd, have them stand still or move very slowly.',
    'Work out the repeat factor: 24 divided by capture fps. Shoot at 8 fps and each frame is printed 3 times, shoot at 12 fps and it is printed twice, so the running time returns to real time while motion only updates 8 or 12 times per second.',
    'In digital post, place the clip on a 24 fps timeline with frame duplication and turn off all interpolation such as frame blending or optical flow, because they erase the characteristic stutter.',
    'Plan the sound: the running time stays close to real time, so music and effects sync easily, but a camera running at a low frame rate does not record sync sound, so record it separately or rebuild it in post.',
    'The budget option: shoot 24 fps with a 360° shutter (1/24 second) if the camera allows, then use a frame-hold effect such as Posterize Time in After Effects to drop to around 8 frames per second.',
  ],
  pitfalls: [
    'Letting the software interpolate frames automatically: the image blurs softly and loses its stepped stutter. Always check the clip’s retime mode on the timeline.',
    'A shutter that is too fast: the image stutters without smearing and looks like a signal dropout rather than a deliberate choice.',
    'Using it for scenes where the action must read clearly: the audience loses its spatial bearings and cannot tell who is doing what to whom.',
    'Imitating Wong Kar-wai without an emotional reason: smeared streaks against Hong Kong neon have become an overly familiar quotation.',
  ],
  specs: [
    { label: 'Capture speed', value: '6–12 fps for the smeared stutter' },
    { label: 'Repeat factor', value: '24 ÷ capture fps (8 fps: each frame printed 3 times)' },
    { label: 'Shutter', value: '180° or more (8 fps at 180° = 1/16 second)' },
    { label: 'Equipment', value: 'Optical printer in the film era; frame duplication in editing software' },
    { label: 'Post', value: 'Turn off frame blending and optical flow' },
  ],
  variants: [
    {
      name: 'Stretch printing',
      text: 'Repeating each frame to slow down footage shot at normal speed; the motion is slow but jerky, quite different from true slow motion.',
    },
    {
      name: 'Skip printing',
      text: 'Dropping frames at regular intervals to speed up or shorten a shot at the printing stage, instead of undercranking.',
    },
    {
      name: 'Silent film conversion',
      text: 'Silent films shot at around 16–18 fps had some frames printed twice so they could be projected at 24 fps without the motion running fast.',
    },
    {
      name: 'Wong Kar-wai smear',
      text: 'Low frame rate, slow shutter, printed back to real time; motion becomes blurred streaks updating in steps.',
    },
    {
      name: 'Digital frame hold',
      text: 'A frame-hold effect in editing software simulates step printing on normal-speed footage, cheap but with less smear.',
    },
  ],
  examples: [
    {
      film: 'As Tears Go By',
      year: 1988,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Andrew Lau',
      scene:
        'Wong Kar-wai’s debut feature about Wah, a small-time gangster in Mong Kok, and his hotheaded sworn brother Fly. In the street brawls, movement smears and stutters in steps instead of being staged with clarity.',
      why: 'This is often cited as the first time Wong Kar-wai used step printing, turning the fights of a gangster film into emotional eruptions rather than displays of martial arts.',
    },
    {
      film: 'Chungking Express',
      year: 1994,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle, Andrew Lau',
      scene:
        'At the start of the film, Cop 223 chases a suspect through the packed corridors of Chungking Mansions, while the woman in the blonde wig is also rushing through the crowd. People, neon and corridors smear into streaks of color that stutter in steps.',
      why: 'The smeared motion evokes a Hong Kong moving too fast to grasp, where people brush past each other by a hair’s breadth. The technique carries both the energy of action and the loneliness of the city.',
    },
    {
      film: 'Ashes of Time',
      year: 1994,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle',
      scene: 'The sword fights in the desert: instead of coherent martial arts moves, the audience sees streaks of bodies, blades, sand and light moving in jerks.',
      why: 'Wong Kar-wai inverts the conventions of the wuxia film: action is no longer a display of skill but a blurred impression, like the memories of weary wanderers.',
    },
    {
      film: 'Fallen Angels',
      year: 1995,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle',
      scene:
        'A hitman carries out jobs in diners and corridors of nighttime Hong Kong; a wide-angle lens hugs the characters’ faces, and gunfire and running figures smear into stuttering streaks of light.',
      why: 'Violence is turned into visual rhythm rather than an ordered sequence of actions. Combined with the wide-angle lens, the smear creates a city that is both intimately close and alien.',
    },
    {
      film: 'My Blueberry Nights',
      year: 2007,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Darius Khondji, Kwan Pun Leung',
      scene:
        'Wong Kar-wai’s first English-language film. In a small New York café, Elizabeth drops by every night to eat blueberry pie and talk with the owner, Jeremy; the moments between them are stretched with slow motion and step printing. The kiss at the counter alone was shot around 150 times over three days, at various speeds and angles.',
      why: 'The critic at Offscreen considered step printing Wong Kar-wai’s most recognizable signature and felt it channels the attraction between the two characters into the image. But quite a few other critics, such as those at Reverse Shot, argued he was repeating his own habits: transplanted to New York, the smeared stutter once tied to the labyrinth of Hong Kong became more a quotation than a new way of seeing.',
    },
  ],
  history:
    'Step printing was born with the optical printer, a device that copies film frame by frame using a projector facing a camera. From the 1930s, optical printers were used for transitions, special effects and speed changes. An early and widespread use was converting silent films to sound speed: films shot at around 16–18 fps had one frame in every few printed twice so they could be projected at 24 fps without running fast.\n\nIn fiction film, stretch printing was used to slow down shots that had not been filmed at a high frame rate, or to extend a brief action. Because the motion looks jerkier than true slow motion, for decades it was regarded as a stopgap fix from the effects department rather than an aesthetic choice.\n\nIn Hong Kong in the late 1980s and early 1990s, [[wong-kar-wai|Wong Kar-wai]] and cinematographers Andrew Lau and [[christopher-doyle|Christopher Doyle]] turned that weakness into a style: shooting at a low frame rate with a slow shutter and then step printing, creating the distinctive smeared stutter of Chungking Express (1994), Ashes of Time (1994) and Fallen Angels (1995). The look quickly spread to music videos and commercials and became associated with the image of the [[hong-kong-new-wave|Hong Kong New Wave]]. In the digital era, the optical printer disappeared, but the effect is easily recreated with frame duplication in editing software.',
  milestones: [
    { year: '1930s', text: 'The optical printer becomes an effects-house tool for transitions and speed changes.' },
    { year: '1940s', text: 'Linwood Dunn’s Acme-Dunn optical printer goes into series production and becomes standard Hollywood equipment.' },
    { year: '1988', text: 'As Tears Go By, Wong Kar-wai’s debut, is often cited as the first time he used step printing.' },
    { year: '1994', text: 'Chungking Express turns the smeared stutter into an iconic image of 1990s Hong Kong.' },
    { year: '1995', text: 'Fallen Angels pushes step printing together with wide-angle lenses into night scenes and violence.' },
    { year: '2000s', text: 'Editing software replaces the optical printer; the effect is achieved with frame duplication.' },
  ],
  artistry:
    'Step printing is a rare example of a technical flaw becoming a style. Jerky, smeared motion was exactly what effects technicians tried to avoid, but in the hands of Wong Kar-wai and Christopher Doyle it became an image of subjective time: 1990s Hong Kong appears as a city moving too fast, where encounters leave only streaks of light behind. The technique is cheap, needs a small crew and suits guerrilla shooting on the streets, so it is also a lesson in turning budget limits into a language.\n\nThe technique’s limit is that it is tied too closely to one auteur. Smeared streaks against neon lights almost certainly make audiences think of Chungking Express, so it is very hard to use without it becoming a quotation. It also sacrifices the clarity of the action; for films that need coherent space, that price is too high.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 2, cost: 1 },
  moods: ['chaos', 'dreamlike', 'subjectivity', 'melancholy'],
  related: [
    { id: 'slow-motion', note: 'Slows down using real frames shot at a high frame rate, so it is smooth; step printing only repeats existing frames, so it stutters.' },
    { id: 'fast-motion', note: 'Skip printing is a way of speeding up at the printing stage, instead of undercranking.' },
    { id: 'frame-rate', note: 'The smeared stutter relies on the gap between a low capture fps and 24 fps playback.' },
    { id: 'shutter-angle', note: 'A slow shutter decides the length of the smear in each frame.' },
    { id: 'handheld', note: 'Often paired: a shaking camera thickens the smear and heightens the sense of spontaneity.' },
    { id: 'speed-ramping', note: 'Changes speed continuously and smoothly, the opposite of step printing’s stepped stutter.' },
  ],
  references: [
    {
      title: 'Planet Hong Kong: Popular Cinema and the Art of Entertainment',
      author: 'David Bordwell',
      year: 2000,
      kind: 'book',
      note: 'Analyzes the style of Hong Kong cinema, with a section on Wong Kar-wai.',
    },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'Optical printer', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Optical_printer' },
  ],
} satisfies Technique;
