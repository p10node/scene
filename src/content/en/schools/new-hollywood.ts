import type { School } from '../../types';

export default {
  id: 'new-hollywood',
  name: 'New Hollywood',
  nameVi: 'Tân Hollywood',
  period: '1967–1980',
  region: 'United States',
  tagline: 'Antiheroes, real streets, deep shadows and violence with weight: a generation of young directors took over Hollywood for more than a decade.',
  summary:
    "New Hollywood is the period from roughly 1967 to the early 1980s, when a generation of young directors won a degree of creative control rarely seen in the American studio system. Bonnie and Clyde (1967) and The Graduate (1967) are usually seen as the opening shots; Jaws (1975) and Star Wars (1977) ushered in the blockbuster era that gradually eclipsed it; and the financial failure of Heaven's Gate (1980) is commonly regarded as the end.\n\nThese directors grew up with European cinema and auteur theory, and many attended film school or got their start in Roger Corman's low-budget factory. They brought into Hollywood what they had learned from the [[french-new-wave|French New Wave]] and [[italian-neorealism|Italian Neorealism]]: shooting on real locations, antihero protagonists, open or bleak endings, and frank depictions of violence and sex.\n\nVisually, this was the era of cinematographers who dared to break studio norms. [[gordon-willis|Gordon Willis]] let Marlon Brando's eyes sink into darkness in The Godfather, Vilmos Zsigmond desaturated McCabe & Mrs. Miller by pre-flashing the negative, and Michael Chapman shot New York at night like a fever dream in Taxi Driver. Sound also became a storytelling language with [[walter-murch|Walter Murch]] and Robert Altman's overlapping dialogue.",
  context:
    "The classical studio system gradually collapsed after the 1948 Paramount decision forced the studios to sell their theater chains, and then television pulled audiences away from cinemas. In the late 1960s the majors lost heavily on expensive musicals such as Doctor Dolittle (1967) and Hello, Dolly! (1969); many were taken over by conglomerates (Gulf+Western bought Paramount in 1966, Transamerica bought United Artists in 1967). The Hays Code was replaced by the MPAA rating system in November 1968, opening the screen to violence and sex. The surprise success of Easy Rider (1969), made on a very low budget, convinced the studios that young audiences wanted something different and that they should hand money to young filmmakers.\n\nThe social context was decisive: the Vietnam War, political assassinations, the civil rights movement, the counterculture and later Watergate shook faith in institutions, and the films reflected that skeptical mindset. Technologically, light and quiet 35mm cameras such as the Arriflex 35BL and the Panaflex (early 1970s), better zoom lenses and faster negative stocks made it possible to shoot in the middle of the street with a compact crew. [[garrett-brown|Garrett Brown]]'s Steadicam debuted in 1976 in Bound for Glory, Rocky and Marathon Man.",
  traits: [
    'Real locations instead of soundstages: the streets of New York, Western highways, small provincial towns, with passersby and available light.',
    'Protagonists who are outsiders or antiheroes: criminals, drifters, disoriented veterans; motives are ambiguous, and outcomes usually end in failure or are left open.',
    'Direct violence with weight: blood, slow motion, drawn-out gunshots, as in the deaths of Bonnie and Clyde or the final shootout in The Wild Bunch.',
    'Dark images, deliberately underexposed, with desaturated or brownish color; cinematographers accepted dense blacks and visible grain in place of studio gloss.',
    "Telephoto lenses and zooms used as tools of observation: compressing space, following characters from afar through crowds, or probing with slow zooms as in Robert Altman's films.",
    'Layered sound: overlapping dialogue, existing rock and pop songs used as score, location sound built into an emotional texture.',
    'Editing influenced by Europe: jump cuts, flash cuts between scenes, parallel cutting to create contrasts of meaning.',
  ],
  techniques: [
    { id: 'zoom', note: 'Robert Altman used slow, continuous zooms in McCabe & Mrs. Miller and Nashville to let the camera search through the crowd instead of cutting to close-ups.' },
    {
      id: 'telephoto-lens',
      note: 'The Graduate has Benjamin running toward the camera on a long lens so that he seems to be running in place; telephoto lenses also made it possible to shoot in crowded streets in The French Connection.',
    },
    {
      id: 'handheld',
      note: "William Friedkin's The French Connection, shot by Owen Roizman, borrowed the reportage style: shoulder-mounted camera, little rehearsal, following the cops through the streets of Brooklyn.",
    },
    {
      id: 'slow-motion',
      note: 'Arthur Penn and Sam Peckinpah intercut slow motion with normal speed in the death scenes of Bonnie and Clyde and The Wild Bunch, stretching the moment of violence into ritual.',
    },
    {
      id: 'top-lighting',
      note: 'Gordon Willis placed the light source almost directly above the characters in The Godfather, so the eye sockets sink into shadow and the faces of power become hard to read.',
    },
    { id: 'cross-cutting', note: 'The baptism sequence at the end of The Godfather intercuts the church ritual with the string of killings Michael has ordered, creating a famous moral contrast.' },
    {
      id: 'steadicam',
      note: 'Introduced in 1976, the Steadicam combined the smooth movement of a dolly with the freedom of handheld; Rocky running up the steps of the Philadelphia Museum of Art is an early example.',
    },
    {
      id: 'sound-bridge',
      note: "At the opening of Apocalypse Now, the ceiling fan in a Saigon hotel room blends into the sound of helicopter rotors, linking memories of combat to Willard's present.",
    },
    { id: 'natural-light', note: 'Néstor Almendros shot Days of Heaven (1978) mostly with natural light, many scenes in the brief window of dusk.' },
  ],
  keyFilms: [
    {
      film: 'Bonnie and Clyde',
      year: 1967,
      director: 'Arthur Penn',
      note: 'A mix of comedy, romance and violence influenced by the French New Wave; the script had been sent to Truffaut and Godard. The final ambush, shot with multiple cameras at multiple speeds and edited by Dede Allen, stunned audiences.',
    },
    {
      film: 'Easy Rider',
      year: 1969,
      director: 'Dennis Hopper',
      note: 'A low-budget road movie about two bikers crossing the American South. Laszlo Kovacs shot most of it outdoors in natural light, with existing rock songs in place of a score; its huge box office sent the studios scrambling for young directors.',
    },
    {
      film: 'The Wild Bunch',
      year: 1969,
      director: 'Sam Peckinpah',
      note: 'A western about aging outlaws on the Mexican border. Editor Lou Lombardo and Peckinpah interwove a multitude of angles, normal speed and slow motion in the gunfights, setting a new standard for cutting violence.',
    },
    {
      film: 'McCabe & Mrs. Miller',
      year: 1971,
      director: 'Robert Altman',
      note: 'An anti-western set in a rainy, snowbound mining town. Vilmos Zsigmond pre-flashed the negative to wash out the color like an old photograph, while Altman let dialogue overlap and zoomed slowly through the crowd.',
    },
    {
      film: 'The Godfather',
      year: 1972,
      director: 'Francis Ford Coppola',
      note: 'Gordon Willis lit from above and underexposed, creating an amber-brown palette and faces sunk in shadow; its commercial success proved that an auteur film could still be a blockbuster.',
    },
    {
      film: 'The Conversation',
      year: 1974,
      director: 'Francis Ford Coppola',
      note: "Gene Hackman plays a surveillance expert obsessed with a recording. Walter Murch edited picture and sound, turning the repeated replaying of a conversation into the main thread of the story; Palme d'Or 1974.",
    },
    {
      film: 'Taxi Driver',
      year: 1976,
      director: 'Martin Scorsese',
      note: "Michael Chapman shot New York at night through wet car windows, neon lights and steam rising from the manholes; Bernard Herrmann's final score. Travis Bickle's warped psychology seeps into every frame.",
    },
    {
      film: 'Apocalypse Now',
      year: 1979,
      director: 'Francis Ford Coppola',
      note: "Vittorio Storaro used colored light and smoke to turn the Vietnam War into a delirium; Walter Murch designed the multichannel sound and is often said to be the first person credited as sound designer. Shared the Palme d'Or in 1979.",
    },
  ],
  people: ['martin-scorsese', 'steven-spielberg', 'brian-de-palma', 'terrence-malick', 'gordon-willis', 'vittorio-storaro', 'nestor-almendros', 'walter-murch', 'thelma-schoonmaker', 'garrett-brown'],
  otherFigures: [
    'Arthur Penn — director of Bonnie and Clyde',
    'Francis Ford Coppola — director of The Godfather, The Conversation, Apocalypse Now',
    'Robert Altman — director of MASH, McCabe & Mrs. Miller, Nashville',
    'William Friedkin — director of The French Connection, The Exorcist',
    'Dennis Hopper — director of Easy Rider',
    'Hal Ashby — director of Harold and Maude, Being There',
    'Peter Bogdanovich — director of The Last Picture Show',
    'George Lucas — director of American Graffiti, Star Wars',
    'Sam Peckinpah — director of The Wild Bunch',
    'Laszlo Kovacs — cinematographer on Easy Rider, Five Easy Pieces',
    'Vilmos Zsigmond — cinematographer on McCabe & Mrs. Miller, Close Encounters of the Third Kind',
    'Dede Allen — editor of Bonnie and Clyde, Dog Day Afternoon',
    'Pauline Kael — critic who championed Bonnie and Clyde in The New Yorker',
  ],
  legacy:
    "The New Hollywood generation both made itself and brought itself to an end. [[steven-spielberg|Steven Spielberg]] with Jaws and George Lucas with Star Wars proved that films released simultaneously in hundreds of theaters, heavily advertised on television and sold with merchandise tie-ins could earn many times over; the studios shifted to a summer blockbuster strategy and gradually took back directors' autonomy. After the failure of Heaven's Gate, United Artists was sold to MGM in 1981.\n\nEven so, much of the visual language of contemporary American film originates here: motivated lighting that accepts darkness, handheld camera and Steadicam in dramas, pop songs as score, sound as a storytelling layer of its own. [[martin-scorsese|Martin Scorsese]], [[brian-de-palma|Brian De Palma]] and [[terrence-malick|Terrence Malick]] kept making films for decades afterward; 1990s independent directors such as [[quentin-tarantino|Quentin Tarantino]] and [[paul-thomas-anderson|Paul Thomas Anderson]] show the clear influence of 1970s American cinema.",
  references: [
    { title: "Easy Riders, Raging Bulls: How the Sex-Drugs-and-Rock 'n' Roll Generation Saved Hollywood", author: 'Peter Biskind', year: 1998, kind: 'book' },
    { title: 'The Movie Brats: How the Film Generation Took Over Hollywood', author: 'Michael Pye & Lynda Myles', year: 1979, kind: 'book' },
    { title: 'Pictures at a Revolution: Five Movies and the Birth of the New Hollywood', author: 'Mark Harris', year: 2008, kind: 'book' },
    { title: 'Visions of Light', year: 1992, kind: 'film', note: 'A documentary about the art of cinematography, with a section devoted to the generation of 1970s cinematographers.' },
    { title: 'New Hollywood', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/New_Hollywood' },
  ],
} satisfies School;
