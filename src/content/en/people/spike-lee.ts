import type { Person } from '../../types';

export default {
  id: 'spike-lee',
  name: 'Spike Lee',
  roles: ['director'],
  born: 1957,
  country: 'United States',
  tagline: 'Lets characters float toward the camera on a dolly, tilts the frame as tension boils over, and has them stare straight at the audience in challenge.',
  summary:
    "Spike Lee was born in Atlanta, grew up in Brooklyn, and studied at Morehouse College and then the film school of New York University (NYU). She's Gotta Have It (1986), a low-budget black-and-white film, opened the wave of African American independent cinema in the late 1980s. Do the Right Thing (1989), the story of one sweltering summer day in Bedford-Stuyvesant that ends in a riot, made him one of the most important political voices in American cinema.\n\nLee's images are bold and self-aware. With cinematographer Ernest Dickerson, a classmate from NYU, he developed the red and orange palette for the heat of Do the Right Thing, [[dutch-angle|Dutch angles]] that grow steeper as tension rises, and passages in which characters [[direct-address|speak straight into the lens]] to spew racial prejudice. His most recognizable signature is the [[double-dolly-shot|double dolly shot]]: the actor stands on the dolly with the camera and seems to glide through the world around them.\n\nLee has worked continuously across genres: the biopic Malcolm X (1992), the drama 25th Hour (2002), the bank heist film Inside Man (2006), the documentary When the Levees Broke (2006) about Hurricane Katrina, and BlacKkKlansman (2018), which won him the Oscar for adapted screenplay. He runs the production company 40 Acres and a Mule Filmworks and has taught film at NYU for many years.",
  signature: [
    'The double dolly shot: the character and the camera ride the same dolly, so they float forward while the surroundings recede; in Malcolm X, Malcolm glides down the street toward the Audubon Ballroom, where he will be assassinated, to Sam Cooke singing “A Change Is Gonna Come”.',
    "The escalating tilt: Do the Right Thing uses ever-steeper Dutch angles as the heat and racial conflict rise, especially in the confrontations in front of Sal's pizzeria.",
    'The insult montage straight into the lens: midway through Do the Right Thing, a series of characters from different communities take turns spewing racial slurs into the camera in wide-angle close-ups, as if cursing directly at the audience.',
    'The mirror monologue: in 25th Hour, Monty stares into a restroom mirror and unloads his rage on one New York community after another, and finally on himself, intercut with images of each group he names.',
    'Color as temperature: Do the Right Thing paints the street walls in reds, oranges and yellows and shoots under harsh sunlight so the air seems to shimmer with heat.',
    "Music as identity: Radio Raheem's boombox blasts Public Enemy's “Fight the Power” up and down the street in Do the Right Thing, turning the song into the voice of the character and of the whole film.",
  ],
  techniques: [
    {
      id: 'double-dolly-shot',
      note: "A signature repeated across many films, from Mo' Better Blues and Malcolm X to Inside Man and BlacKkKlansman, often at moments when a character is swept along by fate.",
    },
    {
      id: 'dutch-angle',
      note: 'Camera tilts that increase with the temperature of the conflict in Do the Right Thing, signaling a world losing its balance.',
    },
    {
      id: 'direct-address',
      note: "Characters answer as if interviewed in She's Gotta Have It and hurl insults straight into the camera in Do the Right Thing, pulling the audience into the argument.",
    },
    {
      id: 'mirror-shot',
      note: 'The mirror monologue in 25th Hour turns the mirror into the place where the character confronts his own prejudices.',
    },
    {
      id: 'color-symbolism',
      note: 'The hot palette of red, orange and yellow in Do the Right Thing turns the summer heat into an image of tension about to explode.',
    },
    {
      id: 'diegetic-sound',
      note: "Music that comes from within the scene, such as Radio Raheem's boombox or DJ Mister Señor Love Daddy's radio station in Do the Right Thing, ties songs to characters and the neighborhood.",
    },
  ],
  keyFilms: [
    {
      film: "She's Gotta Have It",
      year: 1986,
      note: 'Cinematography: Ernest Dickerson. A low-budget black-and-white film in which characters talk to the camera as if interviewed, with a single color sequence.',
    },
    {
      film: 'Do the Right Thing',
      year: 1989,
      note: 'Cinematography: Ernest Dickerson. One summer day in Brooklyn told through a hot palette, Dutch angles and speeches straight into the camera.',
    },
    {
      film: 'Malcolm X',
      year: 1992,
      note: 'Cinematography: Ernest Dickerson. A biopic of more than three hours starring Denzel Washington, with the double dolly shot just before the assassination.',
    },
    {
      film: '25th Hour',
      year: 2002,
      note: "Cinematography: Rodrigo Prieto. Post-9/11 New York seen through a drug dealer's last day of freedom, with the mirror monologue and an ending that imagines another life.",
    },
    {
      film: 'Inside Man',
      year: 2006,
      note: "Cinematography: Matthew Libatique. Lee's highest-grossing film, a bank heist intercut with interrogations of the hostages after the robbery.",
    },
    {
      film: 'BlacKkKlansman',
      year: 2018,
      note: 'Cinematography: Chayse Irvin. The true story of a Black police officer who infiltrated the Ku Klux Klan, ending with footage from Charlottesville in 2017; Oscar for adapted screenplay.',
    },
  ],
  schools: [],
  references: [
    {
      title: 'Do the Right Thing: A Spike Lee Joint',
      author: 'Spike Lee & Lisa Jones',
      year: 1989,
      kind: 'book',
      note: 'A production journal together with the screenplay.',
    },
    { title: 'Spike Lee: Interviews', author: 'Cynthia Fuchs (ed.)', year: 2002, kind: 'book' },
    { title: 'Spike Lee', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Spike_Lee' },
  ],
} satisfies Person;
