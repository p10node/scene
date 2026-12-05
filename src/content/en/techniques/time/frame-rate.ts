import type { Technique } from '../../../types';

export default {
  id: 'frame-rate',
  category: 'time',
  name: 'Frame Rate',
  nameVi: 'Tốc độ khung hình',
  abbr: 'fps',
  aliases: ['Frames per second', 'Cadence', 'HFR'],
  tagline: 'Twenty-four pictures a second: a compromise figure from the 1920s that has become cinema’s familiar breathing rhythm.',
  definition:
    'Frame rate is the number of frames recorded or played back per second, measured in fps. Cinema has used 24 fps as its standard since the arrival of sound; PAL television (Europe, Vietnam) uses 25 or 50 fps, NTSC television (the United States, Japan) uses 29.97 or 59.94 fps. Each value gives its own feel of motion: 24 fps has a slight blur and judder that audiences associate with a “cinematic look”, while 48 or 60 fps gives a smooth, crisp image like live television or video games.\n\nTwo concepts need to be kept apart: capture fps and playback fps. When the two are equal, movement appears as in life; capturing above the playback rate creates [[slow-motion]], capturing below it creates [[fast-motion]]. Frame rate always goes hand in hand with [[shutter-angle|shutter angle]], the setting that determines how much blur each frame carries.',
  purpose: [
    'Defining the “texture” of the image: 24 fps suggests cinema, 30 and 60 fps suggest television, news and sports; audiences feel the difference even if they cannot name it.',
    'Controlling time: the gap between capture fps and playback fps is the basis of every fast, slow and time-lapse effect.',
    'Increasing clarity in fast motion: high frame rates reduce blur and judder on pans, useful for 3D, sports and action.',
    'Evoking an era and a medium: the jerky movement of silent film or the “on twos” rhythm of animation are aesthetic signals that can be used deliberately.',
  ],
  whenToUse: [
    '24 fps (23.976 for video) for features, shorts and commercials that want a cinematic look.',
    '25 fps for projects broadcast in PAL countries such as Vietnam, or when shooting under 50 Hz mains power and you want the simplest way to avoid flicker.',
    '48–60 fps or higher for sports, games, 3D, virtual reality, or when you need gentle slow motion in post.',
    'Switching fps between scenes when you want each part of the film to have a different feel of motion, as in Avatar: The Way of Water.',
    'Do not choose a high frame rate for a feature just because the camera supports it: audiences used to 24 fps often find the image “looks like TV”.',
  ],
  howTo: [
    'Lock the project frame rate in preproduction according to the release platform: theatrical (DCP) 24 fps, PAL broadcast 25 fps, streaming platforms accept several standards. Every A camera, B camera and graphics element must follow the same rate.',
    'Check the mains frequency: Vietnam uses 50 Hz. Shooting 25 fps with a 1/50 second shutter is safe; at 24 fps, set the shutter to 172.8° (1/50 second) so the lights do not flicker.',
    'Separate capture fps from project fps for each shot that needs a speed change, and note clearly on the camera report which shots were filmed at 48, 120 or 12 fps so the cutting room does not interpret them wrongly.',
    'Keep a 180° shutter angle as the default relative to capture fps, and change it only with intent.',
    'At 24 fps, control panning speed to avoid strobing: an object should take a few seconds or more to cross the frame; consult the panning speed tables in the American Cinematographer Manual.',
    'Do not mix frame rates without conversion: dropping 30 fps footage onto a 24 fps timeline skips frames unevenly and causes judder. Converting 24 to 25 fps by speeding up about 4% requires correcting the audio pitch.',
    'In animation, choose the drawing rhythm: “on ones” (24 drawings per second) for smooth motion, “on twos” (12 drawings) for the familiar rhythm of hand-drawn animation, “on threes” for an economical style or deliberate choppiness.',
  ],
  pitfalls: [
    'Accidentally shooting 30 fps for a 24 fps project, or the reverse, by leaving the camera on its default. Check settings at the start of each shooting day.',
    'Light flicker from a mismatch with mains power, only spotted on a big screen. Shoot tests under every type of light in the scene.',
    'Fast pans at 24 fps cause unpleasant strobing. Pan more slowly, follow the subject, or keep enough blur through the shutter.',
    'Choosing a high frame rate just because it is “sharper”: as The Hobbit showed, many viewers find 48 fps makes sets and makeup look staged.',
    'Reviewing footage on a TV with motion smoothing turned on: the TV interpolates frames, giving 24 fps material a high-frame-rate look and skewing your judgment.',
  ],
  specs: [
    { label: 'Cinema', value: '24 fps (video: 23.976)' },
    { label: 'PAL television', value: '25/50 fps (Vietnam, Europe)' },
    { label: 'NTSC television', value: '29.97/59.94 fps (United States, Japan)' },
    { label: 'HFR', value: '48, 60, 120 fps' },
    { label: '35mm film at 24 fps', value: '90 feet per minute (16 frames per foot)' },
    { label: 'Shutter under 50 Hz mains', value: '172.8° at 24 fps; 180° at 25 fps' },
  ],
  variants: [
    {
      name: 'Silent-era speeds',
      text: 'Around 16–20 fps and inconsistent, generally rising over the 1920s; cameras were hand-cranked, so the speed could vary within a single scene.',
    },
    {
      name: '24 fps',
      text: 'The cinema standard since the arrival of sound, enough for seamless motion and good optical sound quality while still saving film stock.',
    },
    {
      name: '25 and 30 fps',
      text: 'Television standards tied to 50 Hz and 60 Hz mains power; with the arrival of color, NTSC moved to 29.97 fps for technical compatibility reasons.',
    },
    {
      name: 'HFR (high frame rate)',
      text: '48, 60 and 120 fps for a smooth, clear image with less blur in 3D. Experiments such as The Hobbit, Billy Lynn and Gemini Man were all controversial.',
    },
    {
      name: 'Variable frame rate',
      text: 'Switching fps between scenes within one film, for example 48 fps for underwater and action scenes, 24 fps for dialogue.',
    },
    {
      name: 'Animation on ones, twos, threes',
      text: 'The number of actual drawings per second in a 24 fps film; the drawing rhythm becomes an expressive tool, as in Spider-Man: Into the Spider-Verse.',
    },
  ],
  examples: [
    {
      film: 'Workers Leaving the Lumière Factory',
      year: 1895,
      director: 'Louis Lumière',
      scene: 'The gates of the Lumière factory in Lyon open and workers, most of them women, pour into the street in less than a minute. The hand-cranked Cinématographe ran at around 16 fps.',
      why: 'Projected at its original speed, the movement looks natural; projected at 24 fps, everyone looks hurried and jerky. This is why many modern viewers assume silent films naturally ran fast.',
    },
    {
      film: 'Oklahoma!',
      year: 1955,
      director: 'Fred Zinnemann',
      craft: 'Cinematography: Robert Surtees',
      scene:
        "From the opening scene, as Curly rides through the cornfield singing “Oh, What a Beautiful Mornin'”, every scene was shot twice: a Todd-AO 70mm version at 30 fps for special roadshow theaters and a CinemaScope 35mm version at 24 fps for regular theaters.",
      why: 'Todd-AO chose 30 fps for a smoother image with less flicker on its giant curved screen, one of Hollywood’s earliest high-frame-rate experiments. Cost and complexity soon brought the format back to 24 fps.',
    },
    {
      film: 'The Hobbit: An Unexpected Journey',
      year: 2012,
      director: 'Peter Jackson',
      craft: 'Cinematography: Andrew Lesnie',
      scene: 'Bilbo and the company of dwarves leave the Shire, crossing mountains and goblin caves; in HFR theaters, the entire film was projected in 3D at 48 fps.',
      why: 'The image is far smoother and clearer, especially on 3D pans, but many viewers and critics complained it looked like television or behind-the-scenes footage, because the clarity exposed sets and makeup.',
    },
    {
      film: "Billy Lynn's Long Halftime Walk",
      year: 2016,
      director: 'Ang Lee',
      craft: 'Cinematography: John Toll',
      scene: 'Young soldier Billy Lynn and his squad are paraded onto the stage of a football halftime show, intercut with memories of combat in Iraq. The film was shot at 120 fps, 4K, 3D.',
      why: 'Ang Lee wanted extreme clarity to put the audience inside Billy’s head, where stadium fireworks recall gunfire. Very few theaters could project the correct format, and the result sparked major debate over its “too real” look.',
    },
    {
      film: 'Spider-Man: Into the Spider-Verse',
      year: 2018,
      director: 'Bob Persichetti, Peter Ramsey, Rodney Rothman',
      scene:
        'Much of the film is animated “on twos”: each drawing holds for two frames within 24 fps, giving the movement of Miles Morales and the world around him a slight choppiness like a comic book page in motion.',
      why: 'Rather than chasing smoothness, the filmmakers chose a low drawing rate so the computer-generated imagery feels hand-drawn. Frame rate becomes an aesthetic choice, not just a technical setting.',
    },
    {
      film: 'Avatar: The Way of Water',
      year: 2022,
      director: 'James Cameron',
      craft: 'Cinematography: Russell Carpenter',
      scene: 'Underwater, flying and action scenes are projected at 48 fps, while many dialogue scenes drop back to 24 fps, all within the same 3D film.',
      why: 'Cameron uses HFR selectively: smoothness where clarity and immersion are needed, the familiar cinematic texture where emotion is needed. This hybrid approach partly avoided the “looks like TV” criticism that The Hobbit ran into.',
    },
  ],
  history:
    "Silent film had no standard speed. The Lumière brothers’ Cinématographe ran at around 16 fps, and over the next three decades hand-cranked speeds varied from about 16 to over 20 fps depending on the operator and the studio. Projectionists also adjusted projector speed themselves, often running faster to shorten screenings. To avoid flicker, projectors used two- or three-bladed shutters, showing each frame two or three times.\n\nSound film in the late 1920s forced the speed to be fixed, because sound recorded on film only plays at the right pitch when the film runs steadily. 24 fps, or 90 feet of 35mm film per minute, became the standard: fast enough for optical sound quality, slow enough to save stock. Television chose its rates according to mains power, 25 fps in 50 Hz countries and 30 fps in 60 Hz countries; with color, NTSC changed to 29.97 fps.\n\nHigh-frame-rate experiments have appeared periodically: Todd-AO shot Oklahoma! (1955) at 30 fps, and Douglas Trumbull developed the 60 fps Showscan system on 70mm film. The digital era made HFR easier: The Hobbit (2012) was projected at 48 fps, Ang Lee pushed to 120 fps with Billy Lynn's Long Halftime Walk (2016) and Gemini Man (2019), and James Cameron mixed 24 and 48 fps in Avatar: The Way of Water (2022). Even so, 24 fps remains the cinema standard, largely because audiences have come to associate that rhythm of motion with the feeling of “watching a movie”.",
  milestones: [
    { year: '1895', text: 'The Lumière brothers’ Cinématographe shoots and projects at around 16 fps.' },
    { year: 'Late 1920s', text: 'Sound film standardizes 24 fps, or 90 feet of 35mm film per minute.' },
    { year: '1953', text: 'NTSC color television in the United States moves to 29.97 fps for compatibility with black-and-white receivers.' },
    { year: '1955', text: 'Oklahoma! shoots a Todd-AO version at 30 fps alongside a 24 fps version.' },
    { year: '2012', text: 'The Hobbit: An Unexpected Journey is released in 3D at 48 fps, sparking debate over its “TV-like” look.' },
    { year: '2016', text: "Ang Lee’s Billy Lynn's Long Halftime Walk is shot at 120 fps, 4K, 3D." },
    { year: '2022', text: 'Avatar: The Way of Water switches between 48 and 24 fps from scene to scene within one film.' },
  ],
  artistry:
    'Frame rate is the least discussed choice, yet it affects every frame. 24 fps is not a technically perfect number but an economic compromise of the 1920s. After nearly a century, its slight blur and judder have become the signature of cinema, a thin veil between the audience and the world on screen that gives images the quality of fiction rather than documentary.\n\nThe HFR experiments showed that a clearer image does not mean stronger emotion: many viewers felt 48 or 120 fps stripped away that veil, making performances and sets look like behind-the-scenes footage. In the other direction, Into the Spider-Verse proved that a low drawing rate can be a powerful expressive choice. The most discerning filmmakers treat frame rate as part of their style, as [[christopher-nolan|Nolan]] does by sticking with 24 fps film or Cameron by mixing speeds scene by scene, rather than as a camera default.',
  ratings: { difficulty: 2, impact: 3, ubiquity: 5, cost: 2 },
  moods: ['realism', 'nostalgia', 'energy', 'dreamlike'],
  related: [
    { id: 'shutter-angle', note: 'An inseparable pair of settings: fps decides how many frames, the shutter decides how much blur each frame carries.' },
    { id: 'slow-motion', note: 'Capturing at a higher fps than playback to stretch time.' },
    { id: 'fast-motion', note: 'Capturing at a lower fps than playback to compress time.' },
    { id: 'time-lapse', note: 'The case of extremely low capture fps, with frames seconds or hours apart.' },
    { id: 'step-printing', note: 'Changing speed by repeating or skipping frames after shooting.' },
    { id: 'speed-ramping', note: 'Changing speed continuously within a single shot.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'American Cinematographer Manual', kind: 'book', note: 'Includes panning speed tables and fps and shutter data.' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book', note: 'Discusses camera and projection speeds in the silent era.' },
    { title: 'Frame rate', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Frame_rate' },
  ],
} satisfies Technique;
