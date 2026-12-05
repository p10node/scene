import type { Technique } from '../../../types';

export default {
  id: 'butterfly-lighting',
  category: 'lighting',
  name: 'Butterfly Lighting',
  nameVi: 'Ánh sáng cánh bướm',
  aliases: ['Paramount lighting', 'Glamour lighting', 'Clamshell lighting'],
  tagline: 'A light placed high directly in front of the face casts a small butterfly-shaped shadow under the nose and carves the cheekbones like a 1930s screen goddess.',
  definition:
    "Butterfly lighting is a portrait lighting style in which the key light sits almost on the camera axis, directly in front of and above the face, angled down about 30–50°. Light falls evenly on both sides of the face, and the only distinct shadow is a small butterfly-shaped patch just under the nose, along with shadows beneath the cheekbones and under the chin. The face looks symmetrical, with high cheekbones, a slim jaw and smooth skin.\n\nAdd a reflector or a second soft light just below the chin, bouncing upward, and it is called clamshell lighting: the two sources hold the face like the halves of a shell, softening the shadows under the eyes and chin. Butterfly differs from [[rembrandt-lighting]] and [[split-lighting]] in that it doesn't divide the face into a lit side and a dark side. It differs from [[top-lighting]] in that the light stays in front, low enough to reach the eyes.",
  purpose: [
    'Idealizing beauty: a symmetrical face, sculpted cheekbones, smooth skin, bright eyes, exactly the star standard of the studio system.',
    'Creating worshipful distance: the character looks like an icon, a portrait, more than an ordinary person in the same room as the audience.',
    'Hiding flaws: frontal light from above smooths skin texture, the lines beside the nose and dark circles under the eyes, especially with a reflector below.',
    'Evoking Hollywood nostalgia: this light carries the instant stamp of the golden age of female stars and can be used to evoke the style of the 1930s to 1950s.',
  ],
  whenToUse: [
    'Close-ups of characters who need to look alluring, radiant, star-like: a first appearance, a moment of being gazed at.',
    'Cosmetics and fashion commercials, music videos, portraits against a plain background.',
    'Films recreating or parodying the classical Hollywood aesthetic.',
    'Presenters, portraits of characters looking straight into the lens.',
    'Avoid it for round, broad faces you want to look angular, or for dramatic scenes that need shadow and conflict: this light is too flat and glamorous.',
  ],
  howTo: [
    'Have the actor look straight or nearly straight into the lens. Place the key directly above the lens, no more than 5–10° to the side.',
    'Raise the key above eye level, angled down 30–50°. Watch the nose shadow: it should sit between the nose and the upper lip without touching the lip.',
    'Choose the source: a small 300–650 W Fresnel with light diffusion for the classic Hollywood look; a beauty dish, a 90–120 cm octabox or a small diffusion frame for a softer modern look.',
    'Add fill from below: a silver or white reflector at chest height, tilted up, or a second soft light 1–2 stops below the key. That is the clamshell setup.',
    'Add a hair light or backlight to separate the hair from the background, especially against dark backgrounds.',
    'Check the catchlights: with clamshell, the eyes have two catchlights, one above and one below. For a more natural look, reduce the lower reflector.',
    'On a low budget: put an LED with a softbox on a boom stand right above the camera, and have the actor hold or rest a white bead board on their lap to bounce light up.',
  ],
  pitfalls: [
    'Key too high: the eye sockets sink into shadow, the nose shadow stretches down to the lip, and the face looks tired. Lower the light until the eyes have catchlights.',
    'Key off axis: the nose shadow slides to one side, symmetry is lost, and it turns into loop lighting. Keep the light directly above the lens.',
    'Reflector below too strong: the light from below overpowers the key and the face looks ghoulish. The lower fill must be at least 1 stop under the key.',
    'Using it for every scene: flat, glamorous light distances the character and robs dramatic scenes of depth.',
  ],
  specs: [
    { label: 'Key position', value: 'Directly on the camera axis, at most 5–10° off' },
    { label: 'Key height', value: 'Angled down 30–50°, nose shadow not touching the lip' },
    { label: 'Fill (clamshell)', value: 'Reflector or soft light below the chin, 1–2 stops under the key' },
    { label: 'Light source', value: 'Small Fresnel, beauty dish, 90–120 cm octabox' },
  ],
  variants: [
    {
      name: 'Paramount lighting',
      text: 'The classic studio style of the 1930s: a hard or lightly diffused Fresnel, a distinct butterfly shadow, deeply sculpted cheekbones, often with a strong hair light.',
    },
    {
      name: 'Clamshell',
      text: 'A soft key from above plus a reflector or soft light from below. Shadows nearly vanish and the skin looks very smooth. The standard for cosmetics ads and magazine covers.',
    },
    {
      name: 'Ring light',
      text: 'A ring of light around the lens, fully on axis, shadows almost gone, circular catchlights in the eyes. Common in fashion and social media video.',
    },
  ],
  examples: [
    {
      film: 'Shanghai Express',
      year: 1932,
      director: 'Josef von Sternberg',
      craft: 'Cinematography: Lee Garmes',
      scene:
        'The close-ups of Marlene Dietrich as Shanghai Lily: light from high in front hollows her cheeks, a small shadow sits under her nose, and her eyes shine beneath a feathered hat and veil.',
      why: "Sternberg and Garmes turn Dietrich's face into an icon sculpted in light. The film won the Oscar for cinematography, and this lighting became the template for the star portrait.",
    },
    {
      film: 'Queen Christina',
      year: 1933,
      director: 'Rouben Mamoulian',
      craft: 'Cinematography: William Daniels',
      scene:
        "The final scene: Greta Garbo stands at the ship's prow, her face motionless as the camera moves in to an extreme close-up. Daniels keeps the key high in front, as he was used to lighting Garbo, while Mamoulian had a graduated series of diffusion glass fitted in front of the lens so the softness matched each shot size as the camera moved in.",
      why: "Idealized light combined with a face left blank on Mamoulian's “tabula rasa” instruction turns the final shot into a portrait the audience fills with their own emotion. William Daniels was Garbo's regular cinematographer on nearly twenty films.",
    },
    {
      film: 'Far from Heaven',
      year: 2002,
      director: 'Todd Haynes',
      craft: 'Cinematography: Edward Lachman',
      scene:
        "Cathy Whitaker, a 1950s suburban housewife, amid vividly colored interiors and autumn leaves. To recreate studio melodrama, Lachman used the incandescent lights, lighting techniques and lens filters of the period, and Julianne Moore's face is lit brightly and evenly in the manner of a classic female star.",
      why: "The film deliberately recreates the language of Douglas Sirk's melodramas. The glamorous, flawless light becomes a shell around a life cracking apart inside.",
    },
    {
      film: 'Mank',
      year: 2020,
      director: 'David Fincher',
      craft: 'Cinematography: Erik Messerschmidt',
      scene:
        'The dinner parties in the dining hall of Hearst Castle: the whole room is lit mainly from above, as though by the chandeliers and candles, while Marion Davies (Amanda Seyfried) gets her own key in 1930s glamour style.',
      why: "Messerschmidt has said this was a stylistic choice, not strictly realistic. In a room lit by its real sources, a face lit like a screen goddess sets Marion apart as a studio star, exactly her place in Hearst's world.",
    },
  ],
  history:
    "This style took shape in the portrait studios and Hollywood soundstages of the 1920s and 1930s, when the star system demanded that every leading lady have a perfect, instantly recognizable face. The name Paramount lighting is tied to the Paramount studio, where Josef von Sternberg and cinematographers Lee Garmes and Bert Glennon built Marlene Dietrich's image across a series of films from Morocco (1930) to The Scarlet Empress (1934). Light from high in front that brought out the cheekbones and created the butterfly shadow became Dietrich's signature.\n\nStudio portrait photographers such as George Hurrell at MGM developed the same glamour lighting in parallel for publicity stills, and the soundstages applied it to close-ups of actresses throughout [[classical-hollywood|classical Hollywood]]. Each star usually had a personal cinematographer who knew how to light their face, as William Daniels did for Greta Garbo.\n\nWhen the cinematographers of the 1960s and 1970s moved toward realistic lighting, butterfly retreated from drama but lived on in fashion photography, cosmetics advertising and television. The clamshell and ring light variants carried it everywhere, from magazine covers to social media video. In film, it usually appears when a director wants to recall or comment on the classic star aesthetic.",
  milestones: [
    { year: '1930', text: 'Morocco opens the series of Sternberg and Dietrich films at Paramount, where lighting from high in front takes shape.' },
    { year: '1932', text: "Shanghai Express wins Lee Garmes the Oscar for cinematography, and Dietrich's face becomes the template for glamour." },
    { year: '1930s', text: 'George Hurrell and other studio photographers popularize glamour lighting in star publicity stills.' },
    { year: '1960s–1970s', text: 'Realistic lighting takes over, and butterfly retreats to fashion photography, advertising and television.' },
    { year: '2010s', text: 'Ring lights and clamshell setups spread on social media, bringing this style to mainstream content creators.' },
  ],
  artistry:
    "Butterfly lighting is the light of worship. It doesn't describe a space but a face as the filmmaker wants the audience to see it: symmetrical, perfect, out of reach. Sternberg's portraits of Dietrich are still considered a peak of the art of lighting the face, because the light there doesn't hide anything but shapes an icon.\n\nModern criticism also sees the downside: this is light tied to the male gaze on women's bodies, turning the character into an object to be looked at. Used today, it can easily look like a commercial or a pastiche of the past. The subtle uses, such as Far from Heaven, exploit that artificial perfection to say the opposite: a glamorous surface hiding a life that is falling apart.",
  ratings: { difficulty: 2, impact: 3, ubiquity: 3, cost: 2 },
  moods: ['elegance', 'romance', 'nostalgia', 'power'],
  related: [
    { id: 'rembrandt-lighting', note: 'Move the key to 45° and lower it a little, and the nose shadow joins the cheek shadow, forming the Rembrandt triangle.' },
    { id: 'split-lighting', note: 'The opposite extreme: the key 90° to the side, splitting the face instead of keeping it symmetrical.' },
    { id: 'top-lighting', note: 'Raise the key all the way overhead and the light no longer reaches the eyes, turning beauty into gloom.' },
    { id: 'high-key-lighting', note: 'Clamshell against a bright background is the standard of high-key advertising.' },
    { id: 'backlight', note: "A hair light is butterfly's familiar companion in classic star portraits." },
    { id: 'soft-focus', note: 'Classical Hollywood often combined butterfly with softening lenses or filters to idealize the face.' },
  ],
  references: [
    { title: 'Motion Picture and Video Lighting', author: 'Blain Brown', kind: 'book' },
    { title: 'Film Style and Technology: History and Analysis', author: 'Barry Salt', kind: 'book' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'Includes a section on lighting stars in the studio era, covering the films of Sternberg and Dietrich.' },
    { title: 'Portrait photography', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Portrait_photography', note: 'Section on portrait lighting setups, including butterfly.' },
  ],
} satisfies Technique;
