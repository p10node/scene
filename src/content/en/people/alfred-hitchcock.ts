import type { Person } from '../../types';

export default {
  id: 'alfred-hitchcock',
  name: 'Alfred Hitchcock',
  roles: ['director'],
  born: 1899,
  died: 1980,
  country: 'United Kingdom, United States',
  tagline: 'Master of suspense: tell the audience more than the characters know, then make them wait, with every emotion planned on the storyboard.',
  summary:
    "Alfred Hitchcock entered the industry during the silent era in Britain, worked at a German studio in the mid-1920s, moved to Hollywood in 1939 and became one of the rare directors whose name the mass audience remembered. He called his ideal pure cinema: a story should be told through the size of the frame, the camera position and the order of shots, with dialogue as just one layer of sound among others. His habit of drawing detailed storyboards before shooting grew out of that belief.\n\nThe core of his method was controlling information. In conversation with François Truffaut, he distinguished surprise from suspense: a bomb that goes off without warning gives the audience a few seconds of shock, while a bomb they know about and the characters do not gives them minutes of anxiety. His main tool was [[point-of-view|point of view]]: a three-shot chain of the viewer, the thing viewed and the viewer's reaction, a direct application of the [[kuleshov-effect|Kuleshov effect]], which makes the audience complicit with the voyeur in Rear Window (1954) or the obsessive in Vertigo (1958).\n\nWithin the framework of [[classical-hollywood|classical Hollywood]], Hitchcock experimented with technique constantly: a film staged as near one continuous take in Rope, the [[dolly-zoom]] in Vertigo, the fragmented shower scene in Psycho, electronic sound in place of a score in The Birds. Key collaborators included cinematographer Robert Burks, editor George Tomasini and composer Bernard Herrmann. The [[new-hollywood|New Hollywood]] generation learned much of its craft by rewatching his films.",
  signature: [
    'Suspense through unequal information: the audience knows about a danger the characters do not. In Rope, the corpse lies in the chest used as the buffet table for the whole film; in Sabotage, a boy carries a package bomb onto a bus without knowing it.',
    "The three-beat point-of-view chain: the viewer, the object viewed, the reaction. Rear Window is built almost entirely from Jeff's apartment looking across at the building opposite, and the audience deduces along with him from wordless fragments.",
    "Crane from wide to detail: in Notorious, the camera descends from a high balcony over the party all the way down to the key in Ingrid Bergman's hand; Young and Innocent ends a crane shot on the twitching eyes of the drummer.",
    'Fragmented editing: the shower scene in Psycho is often cited at around 78 camera setups and 52 cuts for roughly 45 seconds; the knife almost never touches skin on screen.',
    "Dolly zoom: the camera tracks in while the lens zooms out so the stairwell stretches beneath Scottie's feet in Vertigo, turning a fear of heights into a distortion of perspective.",
    "Long takes with hidden cuts: Rope consists of long takes running nearly the length of a film reel, with many of the joins hidden by pushing the camera into the back of a character's jacket.",
  ],
  techniques: [
    {
      id: 'point-of-view',
      note: "The backbone of Hitchcock's language: alternating objective shots with shots through a character's eyes so the audience shares their desire and fear.",
    },
    {
      id: 'kuleshov-effect',
      note: "He explained the effect many times and used it as a working principle: James Stewart's face changes meaning depending on what he sees across the courtyard in Rear Window.",
    },
    {
      id: 'dolly-zoom',
      note: 'The effect was born in Vertigo, executed by Irmin Roberts on a model of the stairwell, to convey vertigo.',
    },
    {
      id: 'crane-shot',
      note: "He used the crane to narrow from a wide space down to the object holding the scene's secret, like the key in Notorious.",
    },
    {
      id: 'cross-cutting',
      note: "Strangers on a Train cross-cuts Guy's tennis match with Bruno's hand straining for the lighter in the storm drain, two timelines racing each other.",
    },
    {
      id: 'overhead-shot',
      note: 'A straight-down view appears abruptly at the moment of catastrophe, as when detective Arbogast is attacked at the top of the stairs in Psycho.',
    },
    {
      id: 'invisible-cut',
      note: "Rope hides the joins between reels in moments when the frame goes dark as the camera passes across an actor's back.",
    },
    {
      id: 'insert-shot',
      note: 'Extreme close-up inserts of plot-bearing objects, like the glowing glass of milk in Suspicion or the key in Notorious, lit and framed as if they were characters.',
    },
  ],
  keyFilms: [
    {
      film: 'Notorious',
      year: 1946,
      note: 'A spy film told through objects: the key, the wine bottle, the poisoned coffee cup; the crane shot down to the hand is a model of directing the eye.',
    },
    {
      film: 'Rope',
      year: 1948,
      note: 'His first color film, staged as one continuous shot in a single apartment, with movable walls on the set to let the camera pass.',
    },
    {
      film: 'Rear Window',
      year: 1954,
      note: 'Cinematography: Robert Burks. The entire film is seen from one room; the most complete lesson in point-of-view editing.',
    },
    {
      film: 'Vertigo',
      year: 1958,
      note: "The dolly zoom, a haunting green, and shots trailing behind cars; the character's obsession translated into geometry.",
    },
    {
      film: 'North by Northwest',
      year: 1959,
      note: 'The crop duster chasing Roger Thornhill across an empty field reverses convention: fear arrives in broad daylight, in open space, with no score.',
    },
    {
      film: 'Psycho',
      year: 1960,
      note: "Shot in black and white with his television crew; the shower scene and Bernard Herrmann's shrieking violins changed the limits of violence on screen.",
    },
    {
      film: 'The Birds',
      year: 1963,
      note: 'No score, only bird sounds generated electronically, plus hundreds of composite effects shots.',
    },
  ],
  schools: ['classical-hollywood'],
  references: [
    {
      title: 'Hitchcock/Truffaut',
      author: 'François Truffaut',
      year: 1966,
      kind: 'book',
      note: 'A long series of interviews in which Hitchcock analyzes each of his films himself, including the distinction between suspense and surprise.',
    },
    { title: "Hitchcock's Films Revisited", author: 'Robin Wood', year: 1989, kind: 'book' },
    { title: 'Hitchcock/Truffaut', author: 'Kent Jones', year: 2015, kind: 'film', note: 'A documentary based on the book of the same name.' },
    { title: 'Alfred Hitchcock', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Alfred_Hitchcock' },
  ],
} satisfies Person;
