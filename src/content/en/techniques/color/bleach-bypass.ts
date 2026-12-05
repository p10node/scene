import type { Technique } from '../../../types';

export default {
  id: 'bleach-bypass',
  category: 'color',
  name: 'Bleach Bypass',
  nameVi: 'Bỏ tẩy bạc',
  aliases: ['Skip bleach', 'Silver retention', 'ENR', 'CCE'],
  tagline: 'Leave the silver on color film: colors fade, blacks thicken, grain coarsens, as if the world has just been drained of life.',
  definition:
    'Bleach bypass is a lab process for color film that skips, or shortens, the bleach step. Normally this step converts the metallic silver in the emulsion into silver salts so the fixer can wash them away, leaving only the color dyes. When the bleach is skipped, the silver stays on the film and forms a black-and-white image laid over the color image.\n\nOn screen, the result is markedly reduced color, higher contrast, denser shadows, highlights that blow out more easily and coarser grain. Skin turns gray, and metal and concrete look cold and heavy. Bleach bypass differs from simply lowering saturation in [[color-grading]] because it changes contrast and grain at the same time; it also differs from [[black-and-white]] because the color does not disappear entirely, it is only overlaid with a layer of silver.',
  purpose: [
    'A harsh, color-drained world: battlefields, decaying cities and totalitarian regimes appear as if their life has been sucked out.',
    'A raw, documentary texture: heavy grain and hard contrast recall press photography and old newsreels.',
    'A heavier atmosphere: dense shadows and gray skin make the audience feel cold, oppressed and uneasy without any colored light.',
    'Marking a different time or state: used for part of a film to set a memory, a storyline or a world apart from the rest.',
  ],
  whenToUse: [
    'War films, films about totalitarian regimes or dystopian worlds.',
    'Crime films and urban thrillers that need a dark, rotting atmosphere.',
    'Period films that want color like a faded old photograph without going fully black and white.',
    'A storyline or sequence that needs an image texture completely different from the rest.',
    'Avoid it for films that need beautiful, warm skin tones and meaningful color: the silver layer will smother those color cues.',
  ],
  howTo: [
    'Decide whether to process the negative or the print. On the negative, the retained silver adds density to the highlights, contrast and grain increase, and the effect is baked into every copy. On the print, the silver thickens the shadows, colors become more muted, and it can be applied to only some release prints.',
    "Choose the strength: skip the bleach entirely for the strongest effect, or use the partial silver retention processes developed by individual labs, such as Technicolor's ENR or Deluxe's CCE, to adjust the amount of silver as required.",
    "Shoot tests before principal photography: gray scale, color chart and the lead actors' skin tones at several exposures, then run them through the lab's exact process. The retained silver changes negative density, so the correct exposure point can shift.",
    'Design sets and costumes knowing that color will be reduced: choose stronger colors than you want if they still need to read, and avoid relying on pale hues to tell the story.',
    'Light with a lower contrast ratio than usual: because the process thickens shadows and hardens highlights, add fill to hold detail in the eyes and in the shadow side of the face.',
    'Emulate it in the digital grade: duplicate the image into a black-and-white layer, composite it over the color image in overlay or luminosity mode at about 30–60%, then readjust the contrast curve, lower saturation and add grain.',
    'Low-budget option: many editing and grading applications have built-in presets or LUTs that emulate bleach bypass; use one as a starting point and then refine skin tones shot by shot.',
  ],
  pitfalls: [
    'Not testing through the exact process: results on film are hard to reverse, especially when processing the negative itself.',
    'Corpse-gray skin: acceptable in a war film, not in a romance. Use warmer makeup, or isolate skin when emulating digitally.',
    'Windows and skies blow out to white because the process increases contrast at both ends. Knock windows down with ND gel and meter carefully.',
    'Overusing it as a “gritty film” filter on every scene: an entire film in drab gray tires the audience and loses all emphasis.',
  ],
  specs: [
    { label: 'Skipped step', value: 'Bleach in the ECN-2 (negative) or ECP-2 (print) process' },
    { label: 'Effect', value: 'Lower saturation, higher contrast, coarser grain, dense blacks' },
    { label: 'Partial silver retention', value: 'ENR (Technicolor), CCE (Deluxe): adjustable strength' },
    { label: 'Digital emulation', value: 'Black-and-white layer in overlay at 30–60%, lower saturation, add grain' },
  ],
  variants: [
    {
      name: 'On the negative',
      text: 'Silver remains in the dense areas of the negative, which are the highlights of the scene. Contrast and grain increase sharply, and the effect is in every print and cannot be removed.',
    },
    {
      name: 'On the print',
      text: 'Silver remains in the shadow areas of the release print, giving deep blacks and muted colors. The cost is per print, so sometimes only some of the release prints are processed.',
    },
    {
      name: 'Partial silver retention',
      text: 'Proprietary processes such as ENR and CCE let the lab retain a controlled amount of silver, so the cinematographer can choose the strength instead of accepting the maximum effect.',
    },
    {
      name: 'Digital emulation',
      text: 'Since the DI era, the look has been recreated entirely on the computer by overlaying a black-and-white layer, adjustable shot by shot and reversible at any time.',
    },
  ],
  examples: [
    {
      film: 'Her Brother',
      year: 1960,
      director: 'Kon Ichikawa',
      craft: 'Cinematography: Kazuo Miyagawa',
      scene:
        'A Taishō-era story about an older sister who looks after her unruly younger brother, then stays by his side when he falls ill with tuberculosis. The colors of the kimonos, the wooden houses and the streets are all pulled toward muted brown-grays, almost monochrome.',
      why: "Miyagawa developed the silver retention technique for this film so that its color would recall the old photographs of the story's era. It is often considered the first deliberate use of bleach bypass in a feature film.",
    },
    {
      film: 'Nineteen Eighty-Four',
      year: 1984,
      director: 'Michael Radford',
      craft: 'Cinematography: Roger Deakins',
      scene:
        "Winston Smith lives among crumbling flats, canteens and Oceania's Two Minutes Hate gatherings; telescreens, work clothes and concrete walls appear in a washed-out palette of gray and brown.",
      why: 'The exhausted palette becomes an image of a society stripped of all joy. The silver retention process keeps the world of Oceania cold and gray, like a faded old photograph.',
    },
    {
      film: 'Seven',
      year: 1995,
      director: 'David Fincher',
      craft: 'Cinematography: Darius Khondji',
      scene: 'Detectives Somerset and Mills track crime scenes through a city of endless rain; flashlights sweep through pitch-dark apartments full of garbage and mold.',
      why: "A few hundred release prints were given Deluxe's CCE silver retention, thickening the shadows and making the colors look rotten. The nameless city becomes an accomplice to the crimes.",
    },
    {
      film: 'Three Kings',
      year: 1999,
      director: 'David O. Russell',
      craft: 'Cinematography: Newton Thomas Sigel',
      scene: "Four American soldiers after the Gulf War cross the Iraqi desert in search of Saddam's gold; sand, sky and skin burn bright, with color drained almost to monochrome.",
      why: 'Combining cross-processed reversal stock with silver retention, the images evoke battlefield reporting in newspapers and on television, breaking the familiar glossiness of the Hollywood war film.',
    },
    {
      film: 'Minority Report',
      year: 2002,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Janusz Kamiński',
      scene:
        'Washington in 2054: John Anderton investigates crimes that have not yet happened inside PreCrime headquarters, where everything is bathed in cold blue-white light and skin looks almost silver.',
      why: 'Overexposed images processed with bleach bypass create a future that is clean but soulless, fitting a world where free will has been replaced by prediction.',
    },
  ],
  history:
    "Bleach bypass was born in Japan. In 1960, [[kazuo-miyagawa|Kazuo Miyagawa]] and the lab experimented with skipping the bleach step when developing Kon Ichikawa's Her Brother, seeking muted colors like old photographs of the Taishō era. The technique was called silver retention and for many years remained a rare experiment, because labs were reluctant to alter standard processes and the results were hard to control.\n\nFrom the early 1980s, the major labs gradually turned it into a controlled service. Technicolor Rome developed the ENR process, associated with films shot by [[vittorio-storaro|Vittorio Storaro]]; Deluxe only arrived with CCE in the mid-1990s, followed by ACE. [[roger-deakins|Roger Deakins]] used silver retention for Nineteen Eighty-Four (1984), and the 1990s saw a wave of American films seeking a color-drained, high-contrast look, from Seven (1995) to Three Kings (1999).\n\nWhen DI became standard in the early 2000s, cinematographers could recreate the look on the computer, adjusting it shot by shot without gambling on the lab. The term bleach bypass survives, but today it mostly refers to a look: low saturation, high contrast, dense blacks, built in [[color-grading]] and available as a preset in almost every application.",
  milestones: [
    { year: '1960', text: "Kazuo Miyagawa uses silver retention for Kon Ichikawa's Her Brother." },
    { year: '1980s', text: 'Technicolor Rome introduces the ENR process: silver retention becomes a controlled service.' },
    { year: '1984', text: 'Roger Deakins uses silver retention for the exhausted palette of Nineteen Eighty-Four.' },
    { year: '1995', text: 'Deluxe launches its CCE process on Seven: a few hundred prints get silver retention, defining the look of the dark crime film.' },
    { year: '2000s', text: 'DI makes it possible to emulate bleach bypass in software, adjustable shot by shot.' },
  ],
  artistry:
    'Bleach bypass is one of the few ways to change the image at the chemical level, and in the film era it carried real risk: the results were unpredictable, hard to fix, and required trust between director, cinematographer and lab. That very risk gave the early uses a strong authorial stamp, from Miyagawa to Deakins.\n\nBy the late 1990s, the color-drained, high-contrast look had become the default for war films, crime films and dark science fiction, and was overused to the point of cliché. When a preset is all it takes, the artistic question shifts from “can it be done” to “why do it”. The films that use it best all tie the draining of color to the theme: a world losing its vitality, a society stripped bare, an era that survives only in old photographs.',
  ratings: { difficulty: 3, impact: 3, ubiquity: 3, cost: 3 },
  moods: ['realism', 'dread', 'unease', 'melancholy'],
  related: [
    { id: 'color-grading', note: 'Where the effect is emulated in the digital era, controllable shot by shot.' },
    { id: 'black-and-white', note: 'The retained silver is itself a black-and-white image laid over the color one; pushed all the way, color disappears entirely.' },
    { id: 'monochromatic-color', note: 'Also aims for a narrow palette, but monochrome chooses one dominant hue rather than draining color overall.' },
    { id: 'technicolor', note: 'The opposite extreme: saturated, dense, clean color instead of gray and grain.' },
    { id: 'low-key-lighting', note: 'Often paired in crime films, since the process makes the shadows even denser.' },
    { id: 'teal-and-orange', note: 'The next popular color trend of the DI era, opposite in saturation.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book' },
    { title: 'American Cinematographer Manual', kind: 'book', note: "The American Society of Cinematographers' handbook, with a section on lab processing." },
    { title: 'Bleach bypass', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Bleach_bypass' },
  ],
} satisfies Technique;
