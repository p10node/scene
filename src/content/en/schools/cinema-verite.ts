import type { School } from '../../types';

export default {
  id: 'cinema-verite',
  name: 'Cinéma vérité & Direct Cinema',
  nameVi: 'Điện ảnh sự thật',
  period: '1958–1970',
  region: 'France, United States, Canada',
  tagline: 'A 16mm camera on the shoulder, a tape recorder on the hip, no lights, no script: the lens walks into real life and waits for the truth to reveal itself.',
  summary:
    "Cinéma vérité is a way of making documentaries that emerged around 1960, when lightweight 16mm cameras and portable magnetic tape recorders first made it possible to record picture and synchronized sound in the middle of everyday life. The name translates Dziga Vertov's Kino-Pravda (cinema truth); the sociologist Edgar Morin used it in 1960 to introduce Chronicle of a Summer, the project he made with the ethnographer Jean Rouch. The filmmakers did not stage scenes, did not write narration in advance and did not light: they took the camera to where things were happening and let real people speak in their own voices.\n\nAt the same time a twin branch took shape in the United States, pursued by Robert Drew, Richard Leacock, D. A. Pennebaker and the Maysles brothers, and later called direct cinema. The two branches shared the technology but differed in attitude. Direct cinema wanted to be a “fly on the wall”: no interviews, no intervention, waiting for the moment to reveal itself. Rouch's cinéma vérité treated the camera as a catalyst: the director appears in the frame, asks questions, provokes, and the very presence of the camera exposes a different kind of truth. Today many people use the term cinéma vérité for both.\n\nThe aesthetic core is the acceptance of roughness as a sign of authenticity: shaky images, slipping focus, flickering exposure, location noise, zooms that hunt for their subject. The structure of the film is discovered at the editing table from many hours of footage rather than written beforehand.",
  context:
    "Before 1960, shooting sync sound on location required heavy 35mm cameras wrapped in soundproof blimps and cabled to bulky recorders; documentaries were therefore usually silent images paired with narration read in a studio. From around 1958 to the early 1960s, a series of devices changed the situation: Stefan Kudelski's portable Nagra tape recorder, quiet 16mm cameras that could be carried on the shoulder such as the Éclair model designed by André Coutant, the Angénieux 12–120mm zoom, faster film stocks, and precise speed control that let camera and recorder run in sync without a connecting cable. The crew shrank to two people: one shooting, one recording sound.\n\nDemand also came from television. In the United States, Robert Drew, a former Life magazine reporter, was backed by Time Inc. to make television reportage in the manner of photojournalism: staying close to subjects in crisis, such as candidate Kennedy in Primary (1960). In Canada, crews at the National Film Board (NFB) had already experimented with candid shooting in the late 1950s with the Candid Eye series and the short Les Raquetteurs (1958) by Michel Brault and Gilles Groulx; Rouch invited Brault himself to Paris to shoot Chronicle of a Summer. In France, Rouch brought his experience of ethnographic filmmaking in West Africa, where he let his subjects improvise and comment on themselves in Moi, un noir (1958). The climate of the 1960s, from the civil rights movement to the Algerian War, gave the movement both its subjects and its audience.",
  traits: [
    'Handheld or shoulder-mounted camera following subjects through corridors, crowds and vehicles; slight shake and constantly adjusted framing are kept as evidence of presence.',
    'Sync sound recorded on the spot with a single directional microphone, accepting noise, overlapping dialogue and unfinished sentences; the direct cinema branch almost never used narration or score.',
    'Available light: office ceiling fixtures, window light, stage lighting; fast stocks produce coarse grain, crushed shadows and blown highlights when conditions are poor.',
    'The zoom replaces moving the camera: the operator pushes in on a face or pulls back to a wide shot without interrupting the event, with focus searches left visible on film.',
    'Long takes, rolling continuously to the end of the magazine so that real moments emerge from waiting; narrative structure is found at the editing table, not written in advance.',
    'In the French branch, the director and the filmmaking process are exposed: street interviews, subjects watching their own footage and debating it on camera.',
    'The subject is contemporary life and people under pressure: politicians on the campaign trail, musicians on tour, door-to-door salesmen, patients in a psychiatric institution.',
  ],
  techniques: [
    {
      id: 'handheld',
      note: "The movement's signature: a 16mm camera on the shoulder, the operator moving with the subject, as in the shot following Kennedy through the crowd into the hall in Primary.",
    },
    {
      id: 'zoom',
      note: 'The Angénieux zoom allowed shot size to change without relocating, keeping the operator far enough away not to disrupt the event; the zoom that searches while rolling became a visual signature.',
    },
    { id: 'natural-light', note: 'No lights, or just one small bulb: the films accept dark areas, mixed light and windows burned to white in exchange for an unobtrusive presence.' },
    {
      id: 'long-take',
      note: 'A 400-foot roll of 16mm runs about 11 minutes; operators let the camera roll almost to the end of the roll, waiting for subjects to forget the lens, and many key scenes stay close to real time.',
    },
    { id: 'diegetic-sound', note: 'All sound is recorded on the spot, in sync with picture; street noise, crackling microphones and overlapping dialogue are part of the material.' },
    { id: 'direct-address', note: "Rouch and Morin let subjects speak straight into the camera or answer the filmmakers' questions, something American direct cinema tried to avoid." },
    { id: 'jump-cut', note: 'When compressing a long conversation, the editor cuts straight within the same angle; the jump cut becomes an acceptable trace of condensing real time.' },
    {
      id: 'follow-shot',
      note: "The camera trails behind the subject through backstage areas, hotel corridors and cars, as with Bob Dylan in Don't Look Back, putting the audience in the position of an entourage member.",
    },
  ],
  keyFilms: [
    {
      film: 'Primary',
      year: 1960,
      director: 'Robert Drew',
      note: 'Follows John F. Kennedy and Hubert Humphrey in the Wisconsin primary. The crew, including Richard Leacock, D. A. Pennebaker and Albert Maysles, used 16mm cameras and portable sync sound; often regarded as the first direct cinema film.',
    },
    {
      film: 'Chronicle of a Summer',
      year: 1961,
      director: 'Jean Rouch & Edgar Morin',
      note: 'In Paris in the summer of 1960, passersby are asked, “Are you happy?” The film ends with the subjects watching the cut and arguing about how truthful they appear, followed by the two directors assessing their experiment. It gave the whole movement its name.',
    },
    {
      film: "Don't Look Back",
      year: 1967,
      director: 'D. A. Pennebaker',
      note: 'Follows Bob Dylan on his 1965 tour of England. The opening, in which Dylan flips cue cards bearing the lyrics of Subterranean Homesick Blues, is often called a forerunner of the music video; the rest is backstage life, hotel rooms and prickly interviews.',
    },
    {
      film: 'Titicut Follies',
      year: 1967,
      director: 'Frederick Wiseman',
      note: "Records life in a psychiatric hospital for criminal inmates at Bridgewater, Massachusetts, with no narration and no interviews. The Commonwealth of Massachusetts sued and the film's exhibition was restricted for more than two decades.",
    },
    {
      film: 'Salesman',
      year: 1969,
      director: 'Albert & David Maysles, Charlotte Zwerin',
      note: 'Follows four Bible salesmen going door to door. The film is cut with a structure close to fiction, centered on Paul Brennan as he loses his touch, showing that direct cinema could have characters and drama like a feature film.',
    },
    {
      film: 'Gimme Shelter',
      year: 1970,
      director: 'Albert & David Maysles, Charlotte Zwerin',
      note: "Begun as a film about The Rolling Stones' tour, it captured the killing at the Altamont concert. The scene of Mick Jagger watching that moment on the editing table turns the film into a meditation on looking and recording.",
    },
  ],
  people: [],
  otherFigures: [
    'Jean Rouch — ethnographer, co-director of Chronicle of a Summer, Moi, un noir',
    'Edgar Morin — sociologist, co-director of Chronicle of a Summer, popularized the term cinéma vérité',
    'Robert Drew — producer, founder of Drew Associates, Primary',
    'Richard Leacock — cinematographer on Primary, developer of portable sync filming equipment',
    "D. A. Pennebaker — director of Don't Look Back, Monterey Pop",
    'Albert & David Maysles — directors of Salesman, Gimme Shelter, Grey Gardens',
    'Charlotte Zwerin — editor, co-director of Salesman, Gimme Shelter',
    'Frederick Wiseman — director of Titicut Follies, High School',
    'Michel Brault — Canadian cinematographer, Les Raquetteurs, Chronicle of a Summer',
    'Dziga Vertov — Soviet director, originator of the Kino-Pravda concept',
  ],
  legacy:
    "The language of cinéma vérité quickly spilled over into fiction. The [[french-new-wave|French New Wave]] was already shooting in the streets with light cameras; Gillo Pontecorvo's The Battle of Algiers (1966) restaged the war in grainy images that looked like newsreel. From the 1970s on, handheld camera, searching zooms and available light became the code for “truth” in fiction films, all the way to Paul Greengrass's political films such as United 93 (2006). [[thelma-schoonmaker|Thelma Schoonmaker]] received an Oscar nomination for editing Woodstock (1970), a concert film made in the observational mode. Reality television, mockumentaries such as This Is Spinal Tap (1984) or The Office, and even [[dogme-95|Dogme 95]] all borrow its conventions.\n\nIn theory, the debate between observation and intervention remains unresolved: can the camera ever be invisible, and is editing a form of fiction? Frederick Wiseman went on making observational films about institutions for more than half a century, while Errol Morris with The Thin Blue Line (1988) and Joshua Oppenheimer with The Act of Killing (2012) went the opposite way, deliberately staging events in order to uncover the truth.",
  references: [
    { title: 'Documentary: A History of the Non-Fiction Film', author: 'Erik Barnouw', year: 1974, kind: 'book' },
    { title: 'Cinema Verite in America: Studies in Uncontrolled Documentary', author: 'Stephen Mamber', year: 1974, kind: 'book' },
    {
      title: 'Introduction to Documentary',
      author: 'Bill Nichols',
      year: 2001,
      kind: 'book',
      note: 'Distinguishes the observational and participatory modes, corresponding to direct cinema and cinéma vérité.',
    },
    { title: 'Cinéma vérité', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cinéma_vérité' },
    { title: 'Direct cinema', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Direct_cinema' },
  ],
} satisfies School;
