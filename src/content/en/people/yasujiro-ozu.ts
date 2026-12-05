import type { Person } from '../../types';

export default {
  id: 'yasujiro-ozu',
  name: 'Yasujirō Ozu',
  roles: ['director'],
  born: 1903,
  died: 1963,
  country: 'Japan',
  tagline: 'A camera low at tatami level, one 50mm lens, almost no movement: restraint that turns everyday life into ritual.',
  summary:
    "Yasujirō Ozu spent almost his entire career at the Shochiku studio, starting with silent comedies influenced by Hollywood and then stripping away his tools one by one until only a very narrow, very personal formal system remained. In his late films, from Late Spring (1949) to An Autumn Afternoon (1962), he told one story again and again: a Japanese family slowly coming apart as the children marry and the parents grow old. He was a pillar of the [[japanese-golden-age|golden age of Japanese cinema]], yet he went in the opposite direction from the action-rich storytelling of [[akira-kurosawa|Kurosawa]].\n\nThat system consists of a few self-imposed rules. The camera always sits low, at or below the eye level of someone seated on a mat, on a custom-built tripod. He used the 50mm lens almost exclusively. The camera rarely pans or tracks; scenes change only by straight cuts, with dissolves and fades abandoned entirely. In dialogue scenes he ignores the [[180-degree-rule|180-degree rule]] and places the camera anywhere around the characters in a 360-degree space, with actors looking almost straight into the lens. Between scenes he inserts still, unpeopled frames: smokestacks, laundry lines, empty corridors.\n\nThe repetition is not decoration. Because the frame is so stable, a tiny change, an empty chair or a forced smile, becomes an event. Scholars such as David Bordwell and Paul Schrader treat Ozu as proof that a complete film language can be built outside Hollywood's continuity editing conventions.",
  signature: [
    'The tatami shot: the camera sits less than a meter off the floor, at the eye level of someone kneeling on a mat, almost never tilting down or up. In Tokyo Story, the family is seen from this height whether they are sitting, standing or walking.',
    'The pillow shot: a few still, unpeopled frames inserted between scenes, such as smokestacks, signs, laundry lines or a kettle. The term was coined by the critic Noël Burch; these shots both bridge scenes and let emotion settle.',
    'Breaking the 180-degree line: in dialogue, the camera jumps across the axis and actors look almost directly into the lens, so two people talking in Late Spring or Tokyo Story seem to face the same direction, with the audience sitting between them.',
    'One lens, a still camera: nearly all of the late films were shot on a 50mm lens on a fixed tripod; Tokyo Story has almost only a single tracking shot.',
    'Eliding the main event: the wedding in Late Spring is never shown, and the audience sees only the house before and after. The big event is skipped, and what remains is its aftermath.',
    'The red accent: from his move to color with Equinox Flower (1958), he often placed a red object, such as a kettle, in his subdued interior compositions.',
  ],
  techniques: [
    {
      id: 'static-shot',
      note: 'The static frame is the default; in the late color films, the camera hardly moves at all.',
    },
    {
      id: 'normal-lens',
      note: 'A 50mm lens for every shot size, keeping perspective stable and avoiding distortion of Japanese interior spaces.',
    },
    {
      id: 'knee-level',
      note: 'A very low camera height, often under a meter, creates the tatami shot; it differs from an ordinary low angle in that the camera barely tilts up.',
    },
    {
      id: '180-degree-rule',
      note: 'He deliberately disregarded it: the camera could be placed at any point on a circle around the characters, often rotating in multiples of 45 degrees.',
    },
    {
      id: 'shot-reverse-shot',
      note: "Dialogue covered in frontal singles, each person speaking almost straight into the lens instead of looking off past the other's shoulder.",
    },
    {
      id: 'cutaway',
      note: 'The pillow shot is a cutaway that serves no plot function: empty spaces, objects and landscapes slipped in between scenes with people.',
    },
    {
      id: 'elliptical-editing',
      note: 'He skips the most dramatic events, such as weddings or deaths, showing only before and after, joined by straight cuts.',
    },
    {
      id: 'frame-within-frame',
      note: 'Sliding doors, shoji screens and the corridors of Japanese houses divide the frame into nested rectangles.',
    },
  ],
  keyFilms: [
    {
      film: 'I Was Born, But...',
      year: 1932,
      note: 'A silent film about two boys who discover their father groveling before his boss; it shows his comic roots and the tracking shots he would later abandon.',
    },
    {
      film: 'Late Spring',
      year: 1949,
      note: "The start of his late period and Setsuko Hara's first turn as Noriko; the shot of the vase at the Kyoto inn is the most debated image in Ozu's work.",
    },
    {
      film: 'Tokyo Story',
      year: 1953,
      note: "An elderly couple travels to Tokyo to visit their children. It topped the directors' poll of Sight and Sound magazine in 2012.",
    },
    {
      film: 'Floating Weeds',
      year: 1959,
      note: 'A color film made at Daiei with cinematographer [[kazuo-miyagawa|Kazuo Miyagawa]], remaking one of his own silent films.',
    },
    {
      film: 'Good Morning',
      year: 1959,
      note: 'A color comedy about two boys who take a vow of silence to get their parents to buy a TV; frontal compositions and red accents at their most playful.',
    },
    {
      film: 'An Autumn Afternoon',
      year: 1962,
      note: 'His last film, shot by Yuharu Atsuta: the entire formal system in its most distilled form.',
    },
  ],
  schools: ['japanese-golden-age'],
  references: [
    { title: 'Ozu and the Poetics of Cinema', author: 'David Bordwell', year: 1988, kind: 'book' },
    { title: 'Ozu', author: 'Donald Richie', year: 1974, kind: 'book' },
    {
      title: 'Transcendental Style in Film: Ozu, Bresson, Dreyer',
      author: 'Paul Schrader',
      year: 1972,
      kind: 'book',
    },
    { title: 'Yasujirō Ozu', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Yasujir%C5%8D_Ozu' },
  ],
} satisfies Person;
