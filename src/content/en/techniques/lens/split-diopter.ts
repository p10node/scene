import type { Technique } from '../../../types';

export default {
  id: 'split-diopter',
  category: 'lens',
  name: 'Split Diopter',
  nameVi: 'Kính diopter nửa khung',
  aliases: ['Split-field diopter', 'Split-focus diopter', 'Split diopter shot'],
  tagline: 'Half a close-up lens gives two planes of focus in one frame: a face at the camera and a person across the room are both sharp, with a blurred seam between them.',
  definition:
    'A split diopter is a close-up diopter cut in half and mounted in front of the main lens so that it covers only half of the frame. The half of the frame seen through the close-up lens can focus very near, usually 0.3–1 m; the other half looks straight through the main lens and focuses far away as normal. The result is two separate zones of focus in a single image: an object right at the camera on one side, a character far away on the other, both sharp.\n\nThe telltale sign is the seam: a blurred band running where the edge of the glass cuts across the frame. Unlike true [[deep-focus|deep focus]], the space between the two planes of focus stays blurred, so the image looks unnatural, a little like two shots stuck together. Unlike a [[rack-focus|rack focus]], the two subjects are seen clearly at the same time rather than one after the other.',
  purpose: [
    'Placing two events side by side in the same moment: the speaker and the eavesdropper, hunter and prey, action and reaction, without cutting back and forth.',
    'Building tension with double information: the audience sees clearly what is in the background while the character in the foreground does not turn to look, or the reverse.',
    'Creating a sense of wrongness: two zones of focus coexisting against visual experience give the scene an air of paranoia and surveillance.',
    'Binding a detail to a person: evidence, a phone or a weapon right at the camera and the person concerned far away share one visual sentence.',
    'Standing in for deep focus when light is short: you keep a wide aperture, a long focal length or anamorphic lenses and still get two sharp layers.',
  ],
  whenToUse: [
    'Scenes of eavesdropping, surveillance and waiting, where two characters are at two distances and only one knows about the other.',
    'Scenes of investigation, research or work with equipment: a screen or object right at the camera and the person operating it behind.',
    'Thrillers, horror and paranoid films in a 1970s spirit, when you want the image to have a touch of deliberate mannerism.',
    'When the blocking includes a natural boundary in the frame, such as a wall edge, a pillar, a door frame or a dark area, to hide the seam.',
    'Avoid it if actors or the camera must move across the middle of the frame: anything crossing the seam will instantly expose the trick.',
  ],
  howTo: [
    'Choose the diopter strength by the foreground distance. With the main lens focused far, a +1 gives focus at about 1 m, a +2 at about 0.5 m, a +3 at about 0.33 m. A set usually includes +1/2, +1, +2 and +3.',
    'Mount the diopter in the rotating tray of the matte box, with the glass covering the half of the frame that holds the near object. Rotate the tray so the seam runs vertically, horizontally or diagonally to suit the composition.',
    'Compose first, focus second: put the near subject in one half of the frame and the far subject in the other, leaving a neutral band in the middle. Hide the seam along a wall edge, pillar, curtain, shadow or plain background.',
    "Focus the background with the main lens's focus ring. Focus the foreground by moving the object or actor a few centimeters back or forth, since the focal plane of the diopter half is nearly fixed.",
    'Choose focal length and aperture to soften the seam: 50mm or longer on full frame at a wide aperture gives a broad, hard-to-see transition; a wide lens stopped down turns the seam into a distinct line.',
    'Balance the light in both halves and lock off the camera: keep the frame static or push in very slowly along the axis. A pan drags the seam across the scenery.',
    'Direct the foreground actor to hold their head position; leaning just a few centimeters takes them out of focus or into the other half.',
    'On a budget: buy a cheap round close-up lens and cut it in half, or shoot two passes on a locked-off tripod with two focus points and composite them with a matte in post.',
  ],
  pitfalls: [
    'A visible seam: an object with sharp lines straddling the middle of the frame, half sharp and half blurred. Remove the object or move the seam to a plain area.',
    'An actor stepping across the seam during the take, their body split in two in terms of focus.',
    'The two halves mismatched in brightness or color because the diopter slightly changes the light and contrast in its half.',
    'The two subjects so different in size, with no eyeline or action connecting them, that the image looks like two shots pasted together.',
    'Using it several times in a row: the effect is very easy to spot and quickly becomes a technical show-off.',
  ],
  specs: [
    { label: 'Diopter strength', value: '+1/2, +1, +2, +3 diopter' },
    { label: 'Foreground focus distance', value: 'About 1 m (+1), 0.5 m (+2), 0.33 m (+3)' },
    { label: 'Main lens focal length', value: '50mm or longer (full frame) for a soft seam' },
    { label: 'Camera movement', value: 'Static frame or a very slow push along the axis; avoid pans' },
    { label: 'Mounting', value: 'Rotating tray in the matte box, glass covering half the frame' },
  ],
  variants: [
    {
      name: 'Vertical seam',
      text: 'The classic form: foreground on the left or right, background in the other half. Suits widescreen frames, where each half has room for one subject.',
    },
    {
      name: 'Horizontal or diagonal seam',
      text: 'The diopter is rotated so the near focus zone sits in the lower part of the frame, for example a tabletop with objects, and the upper part is focused far. Less common and harder to hide.',
    },
    {
      name: 'Full-field diopter',
      text: "A whole close-up lens covering the entire frame, used only to focus closer than the lens's limit. The original tool from which the split diopter is cut, often used with anamorphic lenses.",
    },
    {
      name: 'Simulated split diopter',
      text: 'Compositing two passes with different focus points, or simulating it with a virtual camera in computer animation, sometimes even adding the blurred seam to keep the optical feel.',
    },
  ],
  examples: [
    {
      film: 'The Andromeda Strain',
      year: 1971,
      director: 'Robert Wise',
      craft: 'Cinematography: Richard H. Kline',
      scene:
        'In the underground Wildfire laboratory, many frames hold a face or a piece of equipment right at the camera in one half and other scientists working at the far end of the room in the other, all in focus.',
      why: 'Wise used the split diopter almost systematically in this film. Two sharp layers suit a story about observation: people scrutinize the specimen, and the film scrutinizes the people.',
    },
    {
      film: 'Jaws',
      year: 1975,
      director: 'Steven Spielberg',
      craft: 'Cinematography: Bill Butler',
      scene:
        'On the beach, a local strikes up a conversation while Chief Brody tries to look past his shoulder at the water. The face at the camera and the face behind it are both sharp, each in its own half of the frame.',
      why: "The audience sees, at the same time and with equal clarity, the small talk blocking the view and the worry on Brody's face. The character's restlessness becomes the structure of the frame.",
    },
    {
      film: "All the President's Men",
      year: 1976,
      director: 'Alan J. Pakula',
      craft: 'Cinematography: Gordon Willis',
      scene:
        'Woodward sits at his desk making a string of phone calls to trace a check. He is sharp in the foreground; in the other half of the frame, at the far end of the newsroom, colleagues gathered around a television are sharp too. The camera pushes in very slowly for several minutes.',
      why: "The split diopter places a reporter's quiet work beside the noise of the news the whole newsroom is watching. What really matters is happening in the half of the frame nobody is paying attention to.",
    },
    {
      film: 'Carrie',
      year: 1976,
      director: 'Brian De Palma',
      craft: 'Cinematography: Mario Tosi',
      scene:
        "In class, the teacher reads Tommy Ross's poem. Tommy's face fills the foreground while Carrie sits at the back of the class in the other half of the frame, and both are sharp as she mumbles that the poem is beautiful.",
      why: 'De Palma connects two students from two worlds within one frame before the plot connects them. The blur between them is the very social distance the film will shatter.',
    },
    {
      film: 'Star Trek: The Motion Picture',
      year: 1979,
      director: 'Robert Wise',
      craft: 'Cinematography: Richard H. Kline',
      scene: 'On the bridge of the Enterprise, many frames have an officer right at the camera and Kirk or Spock behind, both sharp, as the whole crew looks up at the main viewscreen.',
      why: 'The film was shot with anamorphic lenses on a dark set, with a very thin focus zone. The split diopter let Wise keep several crew members sharp in the group reaction shots.',
    },
    {
      film: 'Blow Out',
      year: 1981,
      director: 'Brian De Palma',
      craft: 'Cinematography: Vilmos Zsigmond',
      scene:
        'Jack stands on a bridge in the park at night, aiming his microphone to record sounds. An owl fills half the frame right at the camera, while a tiny Jack stands in the other half, both sharp.',
      why: 'Each split-diopter frame pairs a sound source with the person listening to it. De Palma turns the act of listening, which is invisible, into a visible composition.',
    },
    {
      film: 'Toy Story 4',
      year: 2019,
      director: 'Josh Cooley',
      craft: 'Cinematography (virtual camera): Patrick Lin',
      scene:
        'In the antique shop, the conversation between the doll Gabby Gabby and Forky includes frames that hold focus on one character right at the camera and another deep in the background at the same time, with a blurred transition between them.',
      why: 'A computer could have made both characters sharp, but Patrick Lin chose to simulate a split diopter because it is the only way to get that frame in real life. Its unnatural quality also makes the conversation with Gabby Gabby creepier.',
    },
  ],
  history:
    "Close-up lenses mounted in front of the taking lens are an old photographic accessory; the half version was used sporadically in films from around the 1960s. The need arose from a specific problem: slow color stocks and widescreen anamorphic lenses thinned the focus zone, making Gregg Toland's black-and-white deep focus almost impossible to repeat. The split diopter was a workaround: two sharp layers without extra light.\n\nDirector Robert Wise, who had edited Citizen Kane, and cinematographer Richard H. Kline used it heavily in The Andromeda Strain (1971) and later in Star Trek: The Motion Picture (1979). In the mid-1970s the device appeared in many major [[new-hollywood|New Hollywood]] films: Jaws, and All the President's Men with [[gordon-willis|Gordon Willis]]. But the director whose name is attached to it is [[brian-de-palma|Brian De Palma]]. From Carrie (1976) through Dressed to Kill, Blow Out and The Untouchables to Casualties of War, he used the split diopter as part of a visual system about voyeurism and double information.\n\nIn the 1990s, [[quentin-tarantino|Quentin Tarantino]] revived it as a salute to the previous generation, starting with Reservoir Dogs (1992). Today, sensitive cameras and digital post produce deep focus without a trace, so the split diopter is no longer a necessary solution. It survives as a deliberate stylistic choice: people use it precisely because the blurred seam and the unnatural look recall 1970s cinema.",
  milestones: [
    { year: '1960s', text: 'Widescreen color films thin the focus zone; cut-in-half diopters start being used as a substitute for deep focus.' },
    { year: '1971', text: 'The Andromeda Strain: Robert Wise and Richard H. Kline use the split diopter throughout a film.' },
    { year: '1976', text: "Carrie and All the President's Men come out the same year, bringing the device into both horror and newspaper drama." },
    { year: '1981', text: 'Blow Out: De Palma makes the split diopter a signature, pairing sound with listener in frame after frame.' },
    { year: '1992', text: 'Reservoir Dogs: Tarantino revives the split diopter as a quotation of 1970s cinema.' },
    { year: '2019', text: 'Toy Story 4 simulates a split diopter in computer animation, a sign that the device has become a stylistic marker.' },
  ],
  artistry:
    "The split diopter is an optical lie that does not bother to hide. The human eye never sees two distances in focus at once, so the image always has something wrong about it, and skilled users turn that wrongness into meaning. In De Palma's films it is the visual form of divided consciousness: the character is here, but their mind is fixed on something over there. It is closer to split screen than to deep focus, because it places two images side by side rather than merging them into one space.\n\nCritics are therefore split. Admirers see it as pure cinema, where composition tells the story by itself; detractors see it as mannerism that pulls the audience out of the film. The line lies in motivation: Willis's frame in All the President's Men goes almost unnoticed as a trick because it fully serves the idea of the scene. Used as a nostalgic wink, the split diopter is only a quotation; used when two events truly need to be seen at once, it still has no substitute.",
  ratings: { difficulty: 4, impact: 4, ubiquity: 1, cost: 1 },
  moods: ['tension', 'unease', 'mystery', 'revelation', 'dread'],
  related: [
    { id: 'deep-focus', note: 'What the split diopter imitates: true deep focus keeps the space in between sharp and has no seam.' },
    { id: 'rack-focus', note: 'The alternative: show the two layers one after the other instead of at once.' },
    { id: 'split-screen', note: 'The same spirit of placing two images side by side; De Palma often uses both in one film.' },
    { id: 'shallow-focus', note: 'The conditions that gave birth to the split diopter: the thin focus zone of long lenses, wide apertures and anamorphic lenses.' },
    { id: 'anamorphic-lens', note: '1970s anamorphic films are where the split diopter was used most.' },
    { id: 'depth-staging', note: 'The split diopter is an optical tool serving near-and-far staging.' },
    { id: 'two-shot', note: 'A special kind of two-shot: two characters in the same frame but on separate planes of focus.' },
  ],
  references: [
    { title: 'Cinematography: Theory and Practice', author: 'Blain Brown', kind: 'book', note: 'The section on diopters and close-up optical accessories.' },
    { title: "The Filmmaker's Eye: The Language of the Lens", author: 'Gustavo Mercado', year: 2019, kind: 'book' },
    { title: 'De Palma', author: 'Noah Baumbach & Jake Paltrow', year: 2015, kind: 'film', note: 'Documentary in which Brian De Palma looks back on his own films and techniques.' },
    { title: 'Split-focus diopter', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Split-focus_diopter' },
  ],
} satisfies Technique;
