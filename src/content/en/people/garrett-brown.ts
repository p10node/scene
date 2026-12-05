import type { Person } from '../../types';

export default {
  id: 'garrett-brown',
  name: 'Garrett Brown',
  roles: ['inventor', 'cinematographer'],
  born: 1942,
  country: 'United States',
  tagline: 'The man who gave the camera legs: movement as smooth as a dolly on track, yet able to climb stairs, weave through crowds and glide down hotel corridors.',
  summary:
    "Garrett Brown (born 1942) is an American inventor and camera operator, the creator of the [[steadicam]]. In the early 1970s he built a system of a support vest, a spring-loaded arm and a balanced sled that isolated the camera from the operator's body movements, so the camera could follow actors as smoothly as on track without any track. The device was manufactured by Cinema Products Corporation under the name Steadicam from the mid-1970s.\n\nBrown's demo reel, which included a run up the steps of the Philadelphia Museum of Art, persuaded filmmakers to adopt the new device. In 1976 the Steadicam appeared in Hal Ashby's Bound for Glory, Marathon Man and Rocky, where Brown himself operated the camera following Rocky Balboa up those very steps. On [[stanley-kubrick|Stanley Kubrick]]'s The Shining (1980), he operated the low-to-the-floor shots following Danny's tricycle through the corridors of the Overlook Hotel and the chase through the maze.\n\nThe Steadicam changed the grammar of camera movement: [[long-take|long takes]] passing through multiple spaces, [[follow-shot|follow shots]] trailing characters from behind, movement without laying track. Brown went on to invent the Skycam, a camera system suspended on cables that flies above stadiums, along with many camera systems for sports television, and spent years training generations of Steadicam operators.",
  signature: [
    "Stepping off the crane: in Bound for Glory (1976), Brown stood on a crane platform as it descended into a migrant workers' camp, stepped off and kept walking through the crowd in the same shot, often cited as the Steadicam's debut.",
    'Running with the character: in Rocky (1976), the camera follows Rocky running through the streets of Philadelphia and up the museum steps, keeping the running rhythm and intimacy of a handheld camera without the shake.',
    "A camera at floor level: in The Shining (1980), the camera at a child's eye height follows close behind Danny's tricycle, the wheels sounding now on carpet, now on wooden floor, turning the hotel corridors into another maze.",
    'Undercranking to fake speed: for the speeder bike chase in Return of the Jedi (1983), Brown walked through a redwood forest with a Steadicam at a very low frame rate; projected at 24 fps, the trees rush past as if in flight.',
    'A camera flying on cables: Skycam suspends a camera on a computer-controlled cable system that flies above stadiums, extending the idea of freeing the camera from the ground.',
  ],
  techniques: [
    {
      id: 'steadicam',
      note: 'He invented the device, operated it on the first films that used it and trained the first generation of operators.',
    },
    {
      id: 'follow-shot',
      note: 'The Steadicam turned the shot that follows a character from behind through doors, up stairs and down corridors into a common technique.',
    },
    {
      id: 'tracking-shot',
      note: 'Delivers dolly-smooth movement where track cannot be laid: steps, rough terrain, tight spaces.',
    },
    {
      id: 'long-take',
      note: 'Freed from track and cranes, the camera can move continuously through several rooms, paving the way for the complex long takes that followed.',
    },
    {
      id: 'ground-level',
      note: 'The floor-level shots following Danny in The Shining show that the Steadicam can bring the camera down very low and still move smoothly.',
    },
    {
      id: 'crane-shot',
      note: 'The shot in Bound for Glory links a crane with the Steadicam, moving from a high vantage point down to walking through the crowd without a cut.',
    },
    {
      id: 'handheld',
      note: 'The Steadicam keeps the freedom of a handheld camera but removes the shake, so the two techniques feel almost opposite.',
    },
  ],
  keyFilms: [
    {
      film: 'Bound for Glory',
      year: 1976,
      director: 'Hal Ashby',
      note: 'The first feature to use the Steadicam; cinematographer Haskell Wexler won the Oscar, with the crane shot linking to Steadicam in the migrant camp.',
    },
    {
      film: 'Marathon Man',
      year: 1976,
      director: 'John Schlesinger',
      note: 'One of the three 1976 films that introduced the Steadicam to audiences, used for running and chase scenes.',
    },
    {
      film: 'Rocky',
      year: 1976,
      director: 'John G. Avildsen',
      note: 'Brown operated the Steadicam for the training runs, ending on the steps of the Philadelphia Museum of Art.',
    },
    {
      film: 'The Shining',
      year: 1980,
      director: 'Stanley Kubrick',
      note: 'Floor-level shots following the tricycle and the chase through the hedge maze, where the Steadicam becomes the voice of the hotel.',
    },
    {
      film: 'Return of the Jedi',
      year: 1983,
      director: 'Richard Marquand',
      note: 'Background plates for the speeder bike chase, shot with a Steadicam at a very low frame rate in a redwood forest.',
    },
  ],
  schools: [],
  references: [
    { title: 'Steadicam', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Steadicam' },
    { title: 'Skycam', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Skycam' },
    {
      title: "The Steadicam Operator's Handbook",
      author: 'Jerry Holway & Laurie Hayball',
      kind: 'book',
      note: 'A practical textbook for Steadicam operators.',
    },
  ],
} satisfies Person;
