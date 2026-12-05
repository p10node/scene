import type { Technique } from '../../../types';

export default {
  id: 'extreme-close-up',
  category: 'shot-size',
  name: 'Extreme Close-Up',
  nameVi: 'Đặc tả',
  abbr: 'ECU',
  aliases: ['XCU', 'Detail shot', 'Très gros plan'],
  tagline: 'An eye, a pair of lips, a finger on a trigger: a detail magnified until it fills the entire screen.',
  definition:
    'The extreme close-up is the tightest shot size: the frame holds only part of a face or a very small detail of an object, such as an eye, the lips, a dilating pupil, a finger resting on a trigger, the hands of a clock. That detail is magnified many times its real size, to the point where surface and texture, eyelashes, skin grain, a bead of sweat, become part of the content.\n\nThe extreme close-up is tighter than the [[choker-shot]], which still holds eyes, nose and mouth together. It differs from the [[insert-shot]] in function more than in size: an insert is a cutaway that delivers information within the flow of a scene, while an extreme close-up can stand alone as an image. When the detail is smaller than an ordinary lens can focus on, the extreme close-up moves into the territory of [[macro-shot|macro photography]].',
  purpose: [
    'Magnify a key detail: something the audience might miss in a wider shot becomes impossible not to see.',
    'Detach from reality: cutting a detail away from the whole makes it strange, almost abstract, sometimes frightening.',
    'Stretch time and tension: a series of extreme close-ups of eyes, hands and gun draws a brief moment out.',
    'Touch bodily sensation: extreme close-ups of sweat, breath or pupils make the audience feel through their skin rather than just observe.',
    'Suggest mystery: show only a fragment, hide the rest, and force the audience to assemble the whole picture themselves.',
  ],
  whenToUse: [
    'The peak of a standoff, when a look decides who moves first.',
    'A key plot detail: a code, a bloodstain, a ring, a pill.',
    'Subjective scenes of drug highs, obsession, repetitive habits.',
    'Opening a film or a scene with a mysterious image before pulling back to show the whole picture.',
    'Avoid it for information the audience has already seen clearly in a wider shot: a gratuitous extreme close-up makes the film look showy.',
  ],
  howTo: [
    'Work out the real size of the detail: a human eye is about 3 cm wide; for it to fill most of a Super 35 frame, you need a magnification of roughly 1:3 to 1:2.',
    'Use a 50–100mm macro lens, or a standard lens with extension tubes or a diopter for close focus. A 100mm macro gives more working distance, casting fewer shadows and making the actor less uncomfortable.',
    'Stop down to T5.6–T11: at high magnification, depth of field is only a few millimeters. Compensate with more light.',
    "Light with a small, soft source placed close but clear of the lens; for eyes, create a clear catchlight so the eye doesn't look dead.",
    'Mount the camera on a solid tripod or a macro focusing rail; a few millimeters of vibration at this size becomes a big shake on screen. Have the actor rest their head against an out-of-frame support if needed.',
    'Usually shot separately once the other sizes are done; many productions hand this to a second unit or an insert unit.',
    'On a tight budget: a +2 to +4 diopter screwed onto a 50mm lens, a small LED with diffusion, and the camera on a tripod with a remote trigger.',
  ],
  pitfalls: [
    'Losing focus because the depth of field is so thin. Stop down, measure focus with a tape and keep the subject fixed.',
    "An extreme close-up with no context: the audience doesn't know whose detail it is or where it is. Place it next to a wider shot just before or after.",
    "Continuity errors: a finger's position or the level of water in a glass differs between the extreme close-up and the wider shot. Keep careful continuity notes when shooting separately.",
    'Overusing it as a stylistic effect: a dense string of extreme close-ups turns a scene into a commercial.',
  ],
  specs: [
    { label: 'Cut point', value: 'Part of the face or a detail of an object' },
    { label: 'Lens', value: '50–100mm macro or a standard lens + diopter' },
    { label: 'Distance', value: '15–50 cm from the subject' },
    { label: 'Aperture', value: 'T5.6–T11' },
    { label: 'Equipment', value: 'Macro focusing rail, solid tripod, small lights' },
  ],
  variants: [
    {
      name: 'Eye extreme close-up',
      text: 'One or both eyes stretched across the frame. A classic of the Italian western and the horror film.',
    },
    {
      name: 'Mouth extreme close-up',
      text: 'Lips speaking, screaming or eating. Used to emphasize speech, panic or sensuality.',
    },
    {
      name: 'Object extreme close-up',
      text: "Clock hands, a gun's hammer, a pill. Close to an insert but emphasizing surface texture over information.",
    },
    {
      name: 'Rapid extreme close-up sequence',
      text: "A run of extreme close-ups a few frames long cut back to back, like Darren Aronofsky's hip-hop montage, to compress a repeated action.",
    },
  ],
  examples: [
    {
      film: 'Un Chien Andalou',
      year: 1929,
      director: 'Luis Buñuel',
      scene:
        "At the very start of the film, a man sharpens a razor and then slices across a woman's eye. The cut is shown in extreme close-up; the eye actually sliced is usually said to have been that of a dead calf.",
      why: "The extreme close-up won't let the audience pull back or look away. The image is so shocking that it is still cited as a manifesto of surrealist cinema: a direct attack on the very eye that is watching the film.",
    },
    {
      film: 'Psycho',
      year: 1960,
      director: 'Alfred Hitchcock',
      craft: 'Cinematography: John L. Russell',
      scene:
        "After the shower scene, water and blood swirl into the drain. The image dissolves into an extreme close-up of Marion's staring eye, then the camera spirals back away from her face as she lies on the floor.",
      why: 'Matching the drain with the eye turns death into cold geometry. The extreme close-up keeps the audience right next to the protagonist at the very moment the film strips her from the story, before it is even halfway through.',
    },
    {
      film: 'Once Upon a Time in the West',
      year: 1968,
      director: 'Sergio Leone',
      craft: 'Cinematography: Tonino Delli Colli',
      scene:
        'The final gunfight between Harmonica and Frank. Leone cuts between a wide shot of the two men facing each other and extreme close-ups of eyes stretched across the widescreen frame, before a flashback reveals the origin of the feud.',
      why: 'The widescreen frame turns a single eye into an entire landscape. The contrast between the widest shot and the tightest extreme close-up is the cutting structure Leone uses to stretch one second into several minutes.',
    },
    {
      film: 'Blade Runner',
      year: 1982,
      director: 'Ridley Scott',
      craft: 'Cinematography: Jordan Cronenweth',
      scene: 'The opening: after wide views of Los Angeles in 2019 with columns of fire shooting into the sky, the film cuts to an extreme close-up of an eye reflecting that same landscape.',
      why: 'The eye introduces the theme of the whole film: seeing and being seen, and the question of whether a gaze can prove humanity, which the Voight-Kampff test measures through extreme close-ups of the pupil.',
    },
    {
      film: 'Requiem for a Dream',
      year: 2000,
      director: 'Darren Aronofsky',
      craft: 'Cinematography: Matthew Libatique',
      scene: 'Every time a character uses drugs, the film repeats a very fast series of extreme close-ups: a rolled-up bill, a syringe, a dilating pupil, with exaggerated sound.',
      why: 'Cuts lasting a few frames turn drug use into a mechanical ritual. Repeated almost identically throughout the film, the sequence makes the audience feel the loop of addiction.',
    },
  ],
  history:
    "The extreme close-up has been around since cinema's earliest days as a curious magnification trick. Filmmakers of the Brighton school in Britain, such as George Albert Smith, used a circular mask imitating a magnifying glass to enlarge a watch or an old woman's eye in Grandma's Reading Glass (1900). These images were presented as the view through an optical instrument, not yet as a step in the language of editing.\n\nIn the 1920s, avant-garde filmmakers turned the extreme close-up into an expressive tool. The [[soviet-montage|Soviet montage]] school used very tight images of objects and faces as units combined into sentences; in Battleship Potemkin (1925), [[sergei-eisenstein|Eisenstein]] cut them into the rhythm of the Odessa Steps sequence. The surrealists pushed the extreme close-up to the point of shock in Un Chien Andalou (1929).\n\nClassical Hollywood used the extreme close-up more sparingly, mainly for objects and moments of horror; Marion's eye in Psycho (1960) is a famous exception. The Italian westerns of [[sergio-leone|Sergio Leone]] in the 1960s brought the extreme close-up of the eyes to the widescreen and made it iconic. From the 1990s on, better macro lenses, small cameras and the fast cutting of music videos and commercials made the extreme close-up more common than ever; Darren Aronofsky called his ultra-fast sequences of extreme close-ups hip-hop montage.",
  milestones: [
    { year: '1900', text: "Grandma's Reading Glass magnifies a watch and an eye through a magnifying-glass mask." },
    { year: '1925', text: 'Battleship Potemkin cuts very tight images into the rhythm of the Odessa Steps sequence.' },
    { year: '1929', text: 'Un Chien Andalou opens with an extreme close-up of an eye being sliced, the classic shock of surrealist cinema.' },
    { year: '1960', text: "Psycho matches the drain with an extreme close-up of Marion's eye." },
    { year: '1960s', text: 'Sergio Leone makes the widescreen extreme close-up of the eyes a signature of the Italian western.' },
    { year: '2000', text: 'Requiem for a Dream repeats a few-frame sequence of extreme close-ups every time a character uses drugs.' },
  ],
  artistry:
    "The extreme close-up is where cinema comes closest to abstract painting. Cut off from the whole, an eye or a patch of skin is no longer someone's detail but shape, texture and light. The surrealists and the Soviets understood this very early, and Leone proved that a series of widescreen extreme close-ups of eyes could generate more tension than a gunshot.\n\nBut the extreme close-up is also the shot size most prone to becoming a gimmick. Commercials and music videos use it to make products seductive, and feature films picked up the habit, cutting to extreme close-ups of a coffee cup or a pair of shoes just to create rhythm. The extreme close-up is valuable when the detail truly carries meaning and when the film gives the audience enough context to understand what they are looking at. Hitchcock, Leone and Aronofsky all use it as the far end of a scale of shot sizes, not as a default unit.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 3, cost: 2 },
  moods: ['tension', 'mystery', 'subjectivity', 'dread'],
  related: [
    { id: 'choker-shot', note: 'One step wider: keeps the whole zone of eyes, nose and mouth.' },
    { id: 'close-up', note: 'A close-up keeps the whole face; an extreme close-up keeps only part of it.' },
    { id: 'insert-shot', note: 'An insert delivers information within the scene, while an extreme close-up emphasizes image and texture, though many inserts are framed at extreme close-up size.' },
    { id: 'macro-shot', note: 'When the detail is very small, the extreme close-up needs a macro lens and close-focus technique.' },
    { id: 'montage', note: 'Rapid sequences of extreme close-ups are a familiar ingredient of time-compressing montages.' },
    { id: 'extreme-wide-shot', note: 'The opposite end of the shot-size scale; Leone often cuts straight from it to an extreme close-up.' },
  ],
  references: [
    { title: "The Filmmaker's Eye", author: 'Gustavo Mercado', year: 2010, kind: 'book', note: 'Analysis of the extreme close-up and its use in composition.' },
    { title: 'Hitchcock/Truffaut', author: 'François Truffaut', year: 1966, kind: 'book', note: 'Hitchcock discusses how he cut the shower scene in Psycho.' },
    { title: 'Close-up', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Close-up' },
  ],
} satisfies Technique;
