import type { Technique } from '../../../types';

export default {
  id: 'shallow-focus',
  category: 'lens',
  name: 'Shallow Focus',
  nameVi: 'Lấy nét nông',
  aliases: ['Shallow depth of field', 'Selective focus'],
  tagline: 'Only a thin slice of space is in focus, usually the eyes, while everything in front of and behind it melts into patches of color.',
  definition:
    'Shallow focus is a way of shooting with a small depth of field: only a narrow plane, sometimes a few centimeters deep, is sharp, while the foreground and background are blurred. Four factors together determine the amount of blur: the wider the aperture, the longer the focal length, the closer the focus point and the larger the sensor (at the same shot size and stop), the thinner the focus zone. An 85mm lens at f/1.4 on full frame, focused at 2 m, gives a focus zone less than 5 cm deep: with the eyes sharp, the ears are already soft.\n\nShallow focus separates the subject from the background and shows the audience where to look, the opposite of [[deep-focus|deep focus]]. Unlike [[soft-focus|soft focus]], which softens the whole frame, the in-focus part here stays completely sharp. The aesthetic quality of the blurred area has its own name: [[bokeh]].',
  purpose: [
    'Absolute control of the eye: the eye naturally seeks out the sharpest area, so the cinematographer decides what the audience looks at moment by moment.',
    'Creating intimacy: the background falls away, leaving a single face, so the audience is alone with the character and can read every small change.',
    'Isolating the character: the world around them is there but does not reach them, suiting loneliness, shock or self-absorption.',
    'Concealing and suggesting: what sits in the blur is known to be present but cannot be seen clearly, creating menace or mystery.',
    'Cleaning up the frame: a cluttered background, a poor location or one you cannot control turns into a pleasant wash of color.',
  ],
  whenToUse: [
    "Close-ups and medium close-ups for a character's key emotional moments.",
    'Subjective point-of-view shots of someone who is dazed, drunk or in pain and can see only one thing clearly.',
    'Real locations where the background cannot be dressed: streets, cafés, private homes.',
    'Low-light night scenes that force a wide aperture, turning the blur into an aesthetic choice as well.',
    'Avoid it when the setting, the spatial relationship between characters or an action in the background is information the audience needs.',
  ],
  howTo: [
    'Open up: T1.3–T2.8 is the common working range. Outdoors in sunlight, use ND filters (ND 0.9 to 1.8, cutting 3–6 stops) to hold a wide aperture without overexposing.',
    'Choose a longer focal length and back the camera off: 50–135mm on full frame, 35–85mm on Super 35. At the same shot size and stop, a longer lens gives a blurrier, larger background.',
    'Stretch the distances: put the actor at least 3–5 m from the background. The farther the background is from the plane of focus, the blurrier it gets; with the actor against a wall, no aperture will separate them.',
    'Add blurred foreground: shoot over a shoulder, through leaves, a door frame or glasses placed 20–50 cm from the lens so the focus zone is sandwiched between two soft layers.',
    'Focus on the eyes, the near eye if the face is in profile. At f/1.4, being 3–4 cm off ruins the shot, so you need a focus puller with a wireless follow focus and a dedicated monitor with peaking and magnification.',
    'Block to keep focus: limit actors rocking back and forth, mark positions on the floor, rehearse movements. Scenes with a lot of movement should stop down to T2.8–T4.',
    'Two-shots: put both people on the same plane parallel to the sensor if you want them both sharp, or deliberately choose one and let the other blur.',
    'On a budget: a 50mm f/1.8 or 85mm f/1.8 prime on a full-frame camera; with a small sensor, use a longer lens, get closer to the subject and push the background farther away.',
  ],
  pitfalls: [
    "Focus landing on the ear or nose, or drifting with the actor's breathing; check with magnification after each take instead of trusting a small screen.",
    'Blurring the background in every scene: the film loses all sense of place, and every scene becomes a face against a wash of color. Save shallow focus for when it is needed.',
    'A two-shot where only one person is sharp for no dramatic reason, because the two are standing off the same focal plane.',
    'Shooting wide open on cheap lenses gives soft images, purple fringing around highlights and vignetting; stopping down half a stop to a stop is often much sharper.',
    'Forgetting ND outdoors and having to raise the shutter speed to compensate, making movement look choppy.',
  ],
  specs: [
    { label: 'Aperture', value: 'T1.3–T2.8' },
    { label: 'Focal length (full frame)', value: '50–135mm; about 35–85mm on Super 35' },
    { label: 'Focus zone example', value: '85mm, f/1.4, at 2 m: about 4–5 cm deep (full frame)' },
    { label: 'Distance to background', value: 'At least 3–5 m behind the subject' },
    { label: 'Accessories', value: 'ND filters, wireless follow focus, monitor with peaking' },
    { label: 'Key crew', value: 'Focus puller (first assistant camera)' },
  ],
  variants: [
    {
      name: 'Portrait shallow focus',
      text: 'Close-ups on a 75–135mm lens wide open, the background dissolving into color. The most common form, dating back to Hollywood star close-ups of the 1930s.',
    },
    {
      name: 'Long-lens shallow focus from a distance',
      text: 'The camera stands far back with a telephoto, the character sharp while both foreground and background blur. Carries a sense of observation and surveillance, associated with the 1960s and 1970s.',
    },
    {
      name: 'Close wide-lens shallow focus',
      text: 'A 25–40mm lens at a very wide aperture placed less than 1 m from the actor: the character is sharp, and the surroundings are still recognizable but soft. The way Son of Saul locks the audience inside one person.',
    },
    {
      name: 'Large-format shallow focus',
      text: 'Large-format sensors and 65mm film give a thin focus zone even in wide shots, creating the distinctive sense of dimensionality in many films after 2015.',
    },
    {
      name: 'Computational shallow focus',
      text: 'Phones build a depth map and then blur the background in software, letting you change the focus point after shooting. Easily exposed at hair edges and transparent objects.',
    },
  ],
  examples: [
    {
      film: 'Red Desert',
      year: 1964,
      director: 'Michelangelo Antonioni',
      craft: 'Cinematography: Carlo Di Palma',
      scene:
        'Giuliana in her green coat walks her son through the factory district of Ravenna. She is sharp in the foreground, while the smokestacks, tanks and striking workers behind her blur into blocks of color.',
      why: "Antonioni uses long lenses and a thin focus zone to show the world through Giuliana's state of mind: the industrial landscape is there but never takes shape, as if she cannot get a grip on reality.",
    },
    {
      film: 'Barry Lyndon',
      year: 1975,
      director: 'Stanley Kubrick',
      craft: 'Cinematography: John Alcott',
      scene: 'Barry and Lady Lyndon sit at a card table by candlelight. The characters are almost motionless, their warm golden faces floating against a soft dark background.',
      why: 'The Zeiss 50mm f/0.7 made it possible to shoot by candlelight alone, but the focus zone was so thin that the actors had to limit their movements. That enforced stillness is what gives the scene its oil-painting look.',
    },
    {
      film: 'In the Mood for Love',
      year: 2000,
      director: 'Wong Kar-wai',
      craft: 'Cinematography: Christopher Doyle and Mark Lee Ping-bing',
      scene:
        'Chow and Su brush past each other in the narrow corridors and stairwells of the rooming house. The camera looks through door frames, curtains and shoulders; the foreground is blurred, and only a thin layer around the two of them is sharp.',
      why: "The narrow focus zone and the layers of obstruction in front make the audience feel they are spying on a forbidden love affair. The couple's privacy is built out of blur.",
    },
    {
      film: 'Son of Saul',
      year: 2015,
      director: 'László Nemes',
      craft: 'Cinematography: Mátyás Erdély',
      scene:
        'The camera stays close to Saul as he herds people into the gas chamber and then clears away the bodies. His face is sharp, while the bodies and flames around him are only blurred shapes at the edges of the frame.',
      why: 'Shallow focus here is a moral choice: the film refuses to display what cannot be displayed. The audience hears everything and understands everything, but is allowed to see only one human being clearly.',
    },
    {
      film: 'Joker',
      year: 2019,
      director: 'Todd Phillips',
      craft: 'Cinematography: Lawrence Sher',
      scene: 'Arthur Fleck sits at a makeup mirror, rides the bus, stands in the elevator. In the close-ups only his gaunt face is sharp, and Gotham behind him dissolves into dirty light.',
      why: 'The large-format cameras give a thin focus zone even when the frame is not especially tight. Arthur is cut off from the city in every frame, true to a story about a man nobody sees.',
    },
  ],
  history:
    "Shallow focus became the Hollywood standard in the late 1920s. Panchromatic stock and incandescent lighting gave lower light levels than arc lamps, cinematographers opened up, and the soft-focus aesthetic of the time favored a star's face floating over a hazy background. Close-ups shot on 75–100mm lenses with blurred backgrounds are a familiar image of the 1930s. In the early 1940s, [[gregg-toland|Gregg Toland]] and the deep-focus movement challenged this standard, and for some twenty years the two approaches coexisted.\n\nThe 1960s brought shallow focus back by another route: zoom and telephoto lenses shooting from a distance. Antonioni, Lelouch and the directors of [[new-hollywood|New Hollywood]] used the thin focus zone of long lenses as a sign of distance or of a documentary gaze. In the 1970s, ultra-fast primes around T1.4 and faster stocks made it possible to shoot at night with available light; Kubrick went to the extreme with an f/0.7 lens in Barry Lyndon (1975).\n\nEarly digital video used small sensors, so everything was sharp, and “shallow focus” became what separated film from video. In 2008 the Canon 5D Mark II shot video on a full-frame sensor at the price of a stills camera, ushering in the era of mass background blur. In the mid-2010s, large-format cameras pushed the trend into big productions, while phones faked it in software. A backlash followed too: many cinematographers deliberately stop down to win back the setting.",
  milestones: [
    { year: 'late 1920s', text: 'Panchromatic stock, incandescent lighting and the soft-focus aesthetic make wide-aperture, blurred-background shooting the Hollywood standard.' },
    { year: '1964', text: 'Red Desert: Antonioni uses long lenses and shallow focus to turn an industrial landscape into a psychological state.' },
    { year: '1975', text: 'Barry Lyndon shoots candlelit scenes on a Zeiss f/0.7 lens originally made for NASA, with an unprecedentedly thin focus zone.' },
    { year: '2008', text: 'The Canon 5D Mark II brings shallow-focus full-frame video to low-budget filmmakers.' },
    { year: 'mid-2010s', text: 'Large-format digital cinema cameras appear, bringing shallow focus even to the wide shots of big productions.' },
    { year: '2016', text: "Phones get portrait modes that blur the background in software, putting shallow focus in everyone's pocket." },
  ],
  artistry:
    "Shallow focus is a tool of attention. It does to space what the close-up does to the body: it cuts away everything except what matters now. In the hands of Antonioni or [[wong-kar-wai|Wong Kar-wai]], the blur is not the discarded part but half of the image, carrying as much emotion as the sharp part. Son of Saul pushes this into a principle for an entire film and shows that withholding a clear view can be more powerful than any direct image.\n\nBut since shallow focus became cheap, it has also become a shortcut. “Looking cinematic” has been equated with a blurred background, and a great many films are shot almost entirely wide open, criticized as flat and placeless, with actors who seem to stand in front of a green screen. André Bazin's argument for deep focus is still the best rebuttal: when the camera always chooses for the audience, the viewer has nothing left to discover. Shallow focus has value when it is a decision for each scene, not the camera's default setting.",
  ratings: { difficulty: 3, impact: 4, ubiquity: 5, cost: 2 },
  moods: ['intimacy', 'isolation', 'subjectivity', 'romance', 'melancholy'],
  related: [
    { id: 'deep-focus', note: 'The direct opposite: every layer is sharp, and the audience chooses where to look.' },
    { id: 'rack-focus', note: 'Only meaningful with a thin focus zone: racking between two layers is a way of telling the story with this very shallowness.' },
    { id: 'bokeh', note: 'The name for the aesthetic quality of the blur that shallow focus produces.' },
    { id: 'soft-focus', note: 'Easily confused: soft focus softens the whole frame, while shallow focus keeps one plane completely sharp.' },
    { id: 'telephoto-lens', note: 'A long focal length is one of the four factors that thin the focus zone, along with aperture, distance and sensor size.' },
    { id: 'close-up', note: 'A close-up against a blurred background is the most common use of shallow focus.' },
    { id: 'split-diopter', note: 'A trick for getting two layers sharp when shooting conditions force a thin focus zone.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'Explains the factors that determine depth of field.' },
    { title: 'Film Art: An Introduction', author: 'David Bordwell & Kristin Thompson', kind: 'book' },
    { title: 'What Is Cinema?', author: 'André Bazin', kind: 'book', note: 'The classic argument for deep focus, useful for understanding the limits of shallow focus.' },
    { title: 'Shallow focus', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Shallow_focus' },
    { title: 'Depth of field', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Depth_of_field' },
  ],
} satisfies Technique;
