import type { Technique } from '../../../types';

export default {
  id: 'lens-flare',
  category: 'lens',
  name: 'Lens Flare',
  nameVi: 'Loé sáng ống kính',
  aliases: ['Flare', 'Veiling glare', 'Ghosting'],
  tagline: 'Light aimed straight into the lens bounces between the glass elements, leaving a haze, a chain of colored spots and streaks of light across the image.',
  definition:
    'Lens flare occurs when light from a strong source, in the frame or just outside its edge, reflects and scatters inside the lens instead of traveling straight to the sensor. It takes three main forms. Veiling flare lays a bright haze over the image and lowers contrast. Ghosts are a chain of round or polygonal spots in the shape of the aperture, lined up through the center of the frame. Streaks are rays stretching through the light source, horizontal and often blue with an [[anamorphic-lens|anamorphic lens]].\n\nFlare is a trace of the recording equipment itself: it exists only because a lens stands between the world and the image. That is why for decades it was treated as a fault to be flagged off, and also why, from the late 1960s, it has been used deliberately to give images the feel of something caught in real life.',
  purpose: [
    'Creating a sense of reality: flare suggests a real camera standing under a real sun, which is exactly what animation and computer-generated effects imitate to look less fake.',
    'Conveying heat and glare: the sun flaring into the lens makes the audience almost squint and feel a heat no thermometer could describe.',
    'Evoking nostalgia and memory: the haze washes out color and softens contrast, like backlit family snapshots.',
    'Underlining moments of transcendence or revelation: light floods over the character as if something larger than them has just touched them.',
    'Heightening technological light sources: headlights, spaceship lights and stage lights flaring into streaks make a science fiction world look dazzling and dynamic.',
  ],
  whenToUse: [
    'Exterior scenes shot into a low sun, when you want to keep the light natural rather than flag everything off.',
    'Scenes of memory, childhood, summer and first love, where a warm, hazy image matches the emotion.',
    'Science fiction, music and sports films that need visual energy from the light sources in the scene.',
    'Visual effects shots that need to blend computer imagery with live action: adding flare that matches the light sources helps the two layers stick together.',
    "Avoid it when the actor's face and eyes are the heart of the scene: flare covers exactly what the audience needs to read.",
  ],
  howTo: [
    'Choose lenses by flare character: older lenses with few coatings flare strongly and warmly with lots of haze; modern multi-coated lenses barely flare; anamorphics give horizontal streaks. Test each lens with a flashlight before deciding.',
    'Place the light source: a low sun behind the actor, or a lamp pointed at the camera just inside or just outside the frame edge. Flare is strongest when the source sits at the edge of the frame.',
    'Control it by flagging: take off the lens hood, then use a hand or a small flag to gradually cut the source and dial in the amount of flare. Let an actor or tree branches partly block the source for a natural on-off rhythm.',
    'Change the aperture to change the shape: stopping down to f/11–f/16 turns the source into a many-pointed star and sharpens the ghosts; shooting wide open gives soft haze and round spots.',
    'Create flare deliberately in interiors: someone holding a strong flashlight or a small LED stands out of frame and shines it into the front element in time with the scene.',
    "Compensate the exposure on the face: veiling flare lifts the shadows, so keep enough fill from the front that the actor's face does not sink into a gray patch.",
    'Keep the front element clean if you want tidy flares; dust and fingerprints turn flare into a dirty fog. Conversely, some people deliberately use old scratched filters to spread the haze.',
    'On a budget: cheap 1960s–1970s vintage lenses often flare beautifully; flare added in post should track the position of a real light source in the scene.',
  ],
  pitfalls: [
    "Flare covering the actor's face on an important line; rehearse the blocking and mark the position of the light source.",
    'Piling it on with no reason so the audience sees nothing but the effect, the lesson of the late-2000s science fiction films.',
    'Mismatched post flares: no light source in the scene, spots that do not move with the camera, or stock flare presets the eye already recognizes.',
    'Veiling flare killing contrast until the image goes flat and cannot be rescued in the grade; watch the waveform while shooting.',
    'Flare jumping across cuts: one angle flares heavily while the reverse has none, exposing the lack of lighting continuity.',
  ],
  specs: [
    { label: 'Light source position', value: 'In frame or just outside the edge, pointed at the lens' },
    { label: 'Lens', value: 'Older, lightly coated lenses; anamorphics for horizontal streaks' },
    { label: 'Aperture', value: 'f/11–f/16 for starbursts; wide open for soft haze' },
    { label: 'Time of day (exteriors)', value: 'Low sun, early or late in the day' },
    { label: 'Control tools', value: 'Small flags, a hand, a flashlight, a handheld LED' },
  ],
  variants: [
    {
      name: 'Veiling flare',
      text: 'A bright haze over the whole frame that lowers contrast and saturation. Suggests harsh sun, memory, a dazzled eye.',
    },
    {
      name: 'Ghosting',
      text: 'A chain of round or polygonal spots lined up through the center of the frame, shaped by the aperture blades. They move opposite to the light source when the camera pans.',
    },
    {
      name: 'Anamorphic streak',
      text: 'A long horizontal streak, often blue, created by cylindrical elements. Associated with science fiction and action films since the 1970s.',
    },
    {
      name: 'Starburst',
      text: 'Sharp rays spreading from a point source due to diffraction at the aperture blades when stopped down; the number of rays depends on the number of blades.',
    },
    {
      name: 'Synthetic flare',
      text: 'Flare drawn in software for animation, visual effects and video games, simulating optical flaws so that artificial images look photographed.',
    },
  ],
  examples: [
    {
      film: 'Rashomon',
      year: 1950,
      director: 'Akira Kurosawa',
      craft: 'Cinematography: Kazuo Miyagawa',
      scene: 'The woodcutter walks deep into the forest. The camera tilts up and tracks through the canopy, and the sun flashes directly into the lens through gaps in the leaves.',
      why: 'Pointing the camera straight at the sun was taboo at the time for fear of ruining the image. Kurosawa and Miyagawa broke the rule so that blinding, broken light becomes an image of a truth that cannot be looked at directly.',
    },
    {
      film: 'Cool Hand Luke',
      year: 1967,
      director: 'Stuart Rosenberg',
      craft: 'Cinematography: Conrad Hall',
      scene: 'Prisoners work on a road under the Southern sun. The sun flares into the lens and spots drift across the frame as the camera pans with the sweat-soaked men.',
      why: 'Conrad Hall deliberately kept the flare, which the studios then considered a technical error. The heat and exhaustion come straight through the lens, and the audience bakes in the sun alongside the characters.',
    },
    {
      film: 'Easy Rider',
      year: 1969,
      director: 'Dennis Hopper',
      craft: 'Cinematography: László Kovács',
      scene:
        'Wyatt and Billy ride their motorcycles across the American Southwest. The camera shoots from a vehicle running alongside, and the sun sweeps across the lens, sending a chain of spots dancing over the image.',
      why: 'Flare becomes a sign of freedom and of a way of filmmaking outside the studio, with no flags and no permits. After this film, flare was no longer seen as a mistake.',
    },
    {
      film: 'Saving Private Ryan',
      year: 1998,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Janusz Kamiński',
      scene: "The Omaha Beach landing: a grayish-white sky glares into the lens, the image is bleached, and highlights bleed around helmets and the water's surface.",
      why: 'Kamiński had the coatings stripped from the lenses so the image would flare and soften like 1940s newsreel footage. The optical flaws give the sequence a documentary feel.',
    },
    {
      film: 'Star Trek',
      year: 2009,
      director: 'J.J. Abrams',
      craft: 'Cinematography: Dan Mindel',
      scene: 'On the bridge of the Enterprise, blue-white streaks keep cutting across the frame, sometimes even over the faces of the characters who are speaking.',
      why: 'The crew shone strong flashlights into the anamorphic lenses from outside the frame to create flare on set. Abrams wanted a future so bright it spilled out of the frame, and later admitted he had overdone it.',
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      director: 'Terrence Malick',
      craft: 'Cinematography: Emmanuel Lubezki',
      scene:
        "The O'Brien children run and play around their Texas yard in the late afternoon. The camera is always turned toward the sun, which flares over shoulders, through hair and through the trees.",
      why: 'Malick and Lubezki shot into the light for almost the whole film. Flare here is not an effect but the presence of light itself, like a grace laid over childhood memories.',
    },
  ],
  history:
    "For the first half of the 20th century, flare was the enemy. Every uncoated glass surface reflected back a few percent of the light, so images went hazy and spotty whenever a strong source appeared. Hollywood fought it with lens hoods, matte boxes, flags and a rule never to point the camera at a lamp. In 1935 Alexander Smakula at Zeiss developed an anti-reflective coating, and after the war the technology spread widely, making lenses much brighter and clearer.\n\nThe first rule-breakers did it on purpose. In Rashomon (1950), [[kazuo-miyagawa|Kazuo Miyagawa]] aimed the camera straight at the sun through the leaves. In the late 1960s, the [[new-hollywood|New Hollywood]] generation of cinematographers, such as Conrad Hall, László Kovács and Vilmos Zsigmond, kept flare in Cool Hand Luke (1967) and Easy Rider (1969) as a statement against studio gloss. From the 1970s, the horizontal flare of anamorphic lenses became part of the look of science fiction and action films.\n\nThe second turning point came from computers. In the 1990s, graphics software gained flare filters and dedicated tools, and visual effects and animation added fake flare so synthetic images would look as if shot with a real camera. In 2009, J.J. Abrams's Star Trek pushed flare to unprecedented levels and stirred controversy; in 2013 Abrams himself apologized for overusing it. Today many cinematographers seek out vintage or “detuned” lenses to give digital images a flare of their own.",
  milestones: [
    { year: '1935', text: 'Alexander Smakula (Zeiss) develops anti-reflective coating, the main weapon against flare.' },
    { year: '1950', text: 'Rashomon: Kazuo Miyagawa points the camera straight at the sun through the leaves, breaking a taboo of cinematography.' },
    { year: '1967', text: 'Cool Hand Luke: Conrad Hall keeps the flare in the sunlit roadwork scenes.' },
    { year: '1969', text: 'Easy Rider: László Kovács turns flare into a visual emblem of freedom on the road.' },
    { year: '1990s', text: 'Flare filters in graphics and effects software bring fake flare into computer imagery, animation and games.' },
    { year: '2009', text: "J.J. Abrams's Star Trek uses dense anamorphic flare, spawning both a trend and a wave of mockery." },
    { year: '2013', text: 'J.J. Abrams publicly apologizes for overusing flare, after having an effects house remove some of it in Star Trek Into Darkness.' },
  ],
  artistry:
    "The history of flare is the history of a flaw that changed meaning. Classical studio aesthetics wanted the image to be a transparent window; flare smudged that window and reminded the viewer that a machine was filming. The generation of the late 1960s reversed the values: the trace of the machine was proof of truth, because it showed that the crew had really stood there, under that sun. From a defect, flare became a language of authenticity, then of nostalgia, and then, with [[terrence-malick|Malick]], of something close to the spiritual.\n\nA paradox emerged when computers learned to draw flare. An effect that once meant “this is real” is now added to hide the fact that the image is fake. Abrams's use of it was criticized because the flares had no source, no reason and no letup. The most convincing flare is still one with a cause in the scene and a meaning in the story: the sun scorching a prisoner, the last light of a lost childhood.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 4, cost: 1 },
  moods: ['nostalgia', 'realism', 'dreamlike', 'awe', 'energy'],
  related: [
    { id: 'anamorphic-lens', note: 'The source of the blue horizontal streak; choosing anamorphic is partly choosing this kind of flare.' },
    { id: 'backlight', note: 'Backlight is the condition for flare; push the backlight slightly into frame and flare appears.' },
    { id: 'magic-hour', note: 'The low late-day sun slips easily into frame and gives the warmest, softest flare.' },
    { id: 'natural-light', note: 'Shooting with natural light and no flags often means accepting and exploiting flare.' },
    { id: 'silhouette', note: 'Both start from backlight: expose for the background to get a silhouette, let the source into the lens to get flare.' },
    { id: 'soft-focus', note: 'Flare haze and diffusion filters both lower contrast and soften the image, but by different mechanisms.' },
    { id: 'bokeh', note: 'Flare ghosts and bokeh discs both take the shape of the aperture and are easily confused.' },
  ],
  references: [
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Documentary in which cinematographers of the 1960s and 1970s talk about breaking studio rules.' },
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: "The Filmmaker's Eye: The Language of the Lens", author: 'Gustavo Mercado', year: 2019, kind: 'book', note: 'Has a dedicated section on flare as an expressive tool.' },
    { title: 'Lens flare', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Lens_flare' },
  ],
} satisfies Technique;
