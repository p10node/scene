import type { Person } from '../../types';

export default {
  id: 'terrence-malick',
  name: 'Terrence Malick',
  roles: ['director'],
  born: 1943,
  country: 'United States',
  tagline: 'Films nature like a prayer: a camera gliding through the twilight, voices whispering offscreen, editing that drifts between memories like a stream of consciousness.',
  summary:
    "Terrence Malick studied philosophy at Harvard and Oxford, translated an essay by Heidegger into English and taught philosophy at MIT before enrolling at the American Film Institute (AFI). His first two films, Badlands (1973) and Days of Heaven (1978), made him the enigmatic figure of the [[new-hollywood|New Hollywood]]; he then disappeared for twenty years until The Thin Red Line (1998). Since The Tree of Life (2011), winner of the Palme d'Or, he has worked at a quicker pace and in a looser style.\n\nMalick's visual thinking relies on natural light and treats nature as a subject in its own right. Days of Heaven, shot by [[nestor-almendros|Néstor Almendros]], captured many exteriors during the brief [[magic-hour|magic hour]] around sunset, when the sky is the only soft source of light. Characters tell the story less through dialogue than through [[voice-over|interior voice-over]], sometimes poetic, sometimes digressive, laid beneath images of swaying grass, insects and sunlight through leaves.\n\nFrom The New World (2005), Malick has worked with [[emmanuel-lubezki|Emmanuel Lubezki]] under a set of self-imposed rules: almost exclusively natural light, wide-angle lenses, a handheld or Steadicam camera always in motion, and a preference for shooting into the light. He shoots enormous amounts of footage and then finds the film in the editing room over months, sometimes years, giving his films an associative rather than linear structure. The style is revered and also widely parodied, especially the image of a character twirling in a meadow at dusk.",
  signature: [
    "Magic hour as the light source: Days of Heaven shot many scenes in the short window after the sun had set, when skylight is soft and casts almost no shadows, making the film's wheat fields look like a painting.",
    "Naive narration in counterpoint: in Badlands, Holly recounts the couple's killing spree in a calm voice, as if reading from a romance magazine; in Days of Heaven, young Linda's voice sees everything through a child's limited understanding, opening a gap between word and image.",
    'Whispered voices like prayer: The Thin Red Line and The Tree of Life weave together the inner voices of many characters, often questions addressed to God or to nature, in place of expository dialogue.',
    'A camera that never stands still: from The New World onward, Lubezki follows the characters on Steadicam and handheld with wide-angle lenses, circling them, tilting up to the treetops and sky, shooting into the sun.',
    'Nature breaking into violence: in the middle of the battle on the grassy hills of Guadalcanal in The Thin Red Line, the camera leaves the soldiers to linger on tall grass, a wounded baby bird, sunlight through the canopy.',
    "From the cosmos to the family: The Tree of Life sets the story of a 1950s Texas family beside a long sequence on the formation of the universe and of life, made with Douglas Trumbull's involvement using practical effects with fluids and chemicals rather than relying mainly on CGI.",
  ],
  techniques: [
    {
      id: 'magic-hour',
      note: 'Days of Heaven is the classic example of magic hour shooting; Almendros won the Oscar for cinematography for it.',
    },
    {
      id: 'natural-light',
      note: 'Studio lighting almost entirely eliminated, even for interiors, accepting deep shadows and blown-out windows to preserve a sense of lived reality.',
    },
    {
      id: 'backlight',
      note: 'A preference for shooting into the light, with the sun behind the characters creating rim light around hair and grass and flaring the lens.',
    },
    {
      id: 'voice-over',
      note: "Holly's narration in Badlands, Linda's in Days of Heaven, then the many-voiced whispers from The Thin Red Line onward.",
    },
    {
      id: 'steadicam',
      note: 'The camera is always moving on Steadicam in the films with Lubezki, circling the actors like an invisible observer.',
    },
    {
      id: 'wide-angle-lens',
      note: 'Wide-angle lenses placed close to the actors hold both sky and ground in the same frame, especially from The Tree of Life onward.',
    },
    {
      id: 'elliptical-editing',
      note: 'Elliptical editing that jumps between moments and memories, letting emotion and association connect the scenes instead of cause and effect.',
    },
  ],
  keyFilms: [
    {
      film: 'Badlands',
      year: 1973,
      note: "His debut, about a young couple on the run after a string of murders, with Holly's detached narration laid over vast plains landscapes.",
    },
    {
      film: 'Days of Heaven',
      year: 1978,
      note: "Cinematography: Néstor Almendros, who won the Oscar. Magic hour, wheat fields, a plague of locusts and young Linda's narration.",
    },
    {
      film: 'The Thin Red Line',
      year: 1998,
      note: 'Cinematography: John Toll. The Battle of Guadalcanal becomes a many-voiced meditation on death and nature.',
    },
    {
      film: 'The New World',
      year: 2005,
      note: 'Cinematography: Emmanuel Lubezki. The story of Pocahontas and John Smith, shot almost entirely in natural light with the camera constantly moving.',
    },
    {
      film: 'The Tree of Life',
      year: 2011,
      note: "Cinematography: Emmanuel Lubezki. Childhood memories in Texas set beside the history of the universe; winner of the Palme d'Or.",
    },
    {
      film: 'A Hidden Life',
      year: 2019,
      note: 'Cinematography: Jörg Widmer. The Austrian farmer Franz Jägerstätter refuses to serve in the Nazi army, filmed with wide-angle lenses among the mountains.',
    },
  ],
  schools: ['new-hollywood'],
  references: [
    {
      title: 'A Man with a Camera',
      author: 'Néstor Almendros',
      year: 1984,
      kind: 'book',
      note: "Almendros' professional memoir, including a section on shooting Days of Heaven.",
    },
    {
      title: 'The Cinema of Terrence Malick: Poetic Visions of America',
      author: 'Hannah Patterson (ed.)',
      year: 2003,
      kind: 'book',
    },
    { title: 'Terrence Malick', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Terrence_Malick' },
  ],
} satisfies Person;
