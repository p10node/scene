import type { School } from '../../types';

export default {
  id: 'japanese-golden-age',
  name: 'Golden Age of Japanese Cinema',
  nameVi: 'Thời hoàng kim điện ảnh Nhật Bản',
  period: 'Late 1940s – early 1960s',
  region: 'Japan',
  tagline: 'Ozu lowered the camera to tatami level, Mizoguchi let it glide like a scroll being unrolled, Kurosawa drenched the frame in rain and wind.',
  summary:
    'The Golden Age of Japanese cinema ran from the late 1940s to the early 1960s, when the major studios were producing hundreds of films a year and three masters with completely different styles reached their peak at the same time: [[yasujiro-ozu|Yasujirō Ozu]], Kenji Mizoguchi and [[akira-kurosawa|Akira Kurosawa]]. It was not a movement with a manifesto but an industry at full maturity, where contract directors could work for years with the same familiar crew and refine a personal language over dozens of films.\n\nThe aesthetic range was enormous. Ozu told stories of middle-class families with a low, motionless camera, frontal cutting and quiet empty shots between scenes. Mizoguchi staged the tragedies of women in long, wide takes, the camera drifting gently like a scroll being unrolled. Kurosawa combined multiple cameras, telephoto lenses, wipes and violent weather to create an unprecedented action rhythm. Alongside them were Mikio Naruse, Kon Ichikawa, Masaki Kobayashi and Keisuke Kinoshita, together with popular genres such as the swordfight film (chanbara) and the monster film (kaiju).\n\nThe world discovered this period when Rashomon (1950) won the Golden Lion at the Venice Film Festival in 1951. In the years that followed, Japanese films kept winning prizes at the major festivals, and the images of cinematographers [[kazuo-miyagawa|Kazuo Miyagawa]], Asakazu Nakai and Yūharu Atsuta were studied as models.',
  context:
    "Defeat in 1945 placed Japan under American occupation until 1952. The occupation authorities censored films, restricting feudal themes such as revenge and absolute loyalty to one's lord, which shrank the period film (jidaigeki), while encouraging themes of democracy, equality and modern life. The Shochiku, Toho and Daiei studios survived the war and recovered quickly; Toho went through major strikes in the late 1940s, which led a group of staff to break away and found Shintoho. When the occupation ended, the period film returned in force, from Seven Samurai to Toei's run of swordplay films.\n\nThe appetite for entertainment in a society that was rebuilding sent attendance soaring, peaking in 1958. Each studio operated as a complete factory with directors, assistant directors, actors and technicians under contract, similar to the Hollywood studio system but giving directors more power. Noh and kabuki theater and ukiyo-e woodblock prints provided a distinctive aesthetic repertoire. From the early 1960s, the spread of television caused attendance to fall sharply, the studios contracted, and a younger generation including Nagisa Ōshima and Shōhei Imamura rose up against the masters' way of making films, opening the Japanese New Wave.",
  traits: [
    "In Ozu's films the camera sits low, at the eye level of someone seated on tatami, almost never moving; dialogue is shot frontally, with characters looking nearly straight into the lens.",
    'Empty shots between scenes, often called pillow shots: chimneys, corridors, washing lines, a train, giving the audience a breath before the story continues.',
    "One scene, one shot in Mizoguchi's films: the camera placed far back, gliding sideways or rising slowly with the characters, holding back on close-ups to keep a distance from the tragedy.",
    "Kurosawa's multi-camera action rhythm: several cameras rolling at once with telephoto lenses, fast cutting, wipes, crowds and horses in violent motion within the frame.",
    'Weather and nature create the atmosphere: torrential rain at the Rashomon gate and in the final battle of Seven Samurai, mist on the lake in Ugetsu.',
    "Themes of families breaking apart, generational conflict, women's sacrifice and people amid the postwar ruins, interspersed with historical tales of the feudal era.",
    'Traditional aesthetics: Noh-inspired acting and makeup in Throne of Blood (1957), compositions evoking scroll paintings and ukiyo-e, scores blending traditional instruments.',
  ],
  techniques: [
    { id: 'knee-level', note: "Ozu's camera sits low at the eye level of someone seated on the mat, stable and discreet, placing the audience in the position of a member of the family." },
    { id: 'static-shot', note: 'Ozu all but eliminated camera movement in his late films; the frame stays still like a room, with characters entering and leaving.' },
    {
      id: '180-degree-rule',
      note: "Ozu deliberately crossed the line when shooting dialogue, cutting between two people looking almost straight at the lens, breaking Hollywood's continuity rule without disorienting the audience.",
    },
    { id: 'cutaway', note: "Ozu's empty shots are cutaways with no characters, shifting space and time and keeping a quiet rhythm between scenes." },
    { id: 'long-take', note: 'Mizoguchi holds a scene in one long take, the camera pulled back and moving slowly, letting performance and space develop instead of cutting to close-ups.' },
    { id: 'crane-shot', note: "Ugetsu ends with a crane shot rising away from the child at his mother's grave to reveal the whole village, like a scroll being rolled up." },
    {
      id: 'telephoto-lens',
      note: 'From Seven Samurai on, Kurosawa used long telephoto lenses to compress space, stacking layers of men and horses in action scenes, while shooting from a distance to make the actors more natural.',
    },
    { id: 'wipe', note: 'The wipe is a Kurosawa signature, driving the narrative rhythm and evoking the feel of a classical tale.' },
    { id: 'slow-motion', note: 'Seven Samurai slows down the death of the thief at the start of the film, one of the early and influential examples of slow-motion violence.' },
    {
      id: 'natural-light',
      note: 'In Rashomon, Kazuo Miyagawa pointed the camera at the sun through the canopy and used mirrors to bounce sunlight onto the actors in the forest, creating dappled patterns of light and shadow.',
    },
  ],
  keyFilms: [
    {
      film: 'Late Spring',
      year: 1949,
      director: 'Yasujirō Ozu',
      note: "A daughter (Setsuko Hara) does not want to leave her widowed father (Chishū Ryū) to marry. The film opened Ozu's cycle of postwar family dramas with screenwriter Kōgo Noda; the shot of the vase in the Kyoto inn is still debated by critics.",
    },
    {
      film: 'Rashomon',
      year: 1950,
      director: 'Akira Kurosawa',
      note: 'A crime in the forest is recounted by four people in four contradictory versions. Cinematography by Kazuo Miyagawa, produced by Daiei; the Golden Lion at Venice in 1951 opened the world to Japanese cinema.',
    },
    {
      film: 'Ugetsu',
      year: 1953,
      director: 'Kenji Mizoguchi',
      note: "A ghost story set in a time of civil war, adapted from Ueda Akinari, shot by Kazuo Miyagawa. The boat drifting through mist on the lake and the long gliding shots are the summit of Mizoguchi's style; the film won the Silver Lion at Venice.",
    },
    {
      film: 'Tokyo Story',
      year: 1953,
      director: 'Yasujirō Ozu',
      note: "An elderly couple travel to Tokyo to visit their children and realize they are a burden. Cinematography by Yūharu Atsuta; in 2012 the film topped the directors' poll organized by Sight & Sound magazine.",
    },
    {
      film: 'Seven Samurai',
      year: 1954,
      director: 'Akira Kurosawa',
      note: 'Seven samurai defend a village against bandits. Cinematographer Asakazu Nakai worked with multiple cameras rolling at once; the final battle in rain and mud is a model for modern action scenes.',
    },
    {
      film: 'Sansho the Bailiff',
      year: 1954,
      director: 'Kenji Mizoguchi',
      note: 'A brother and sister are sold into slavery in the Heian period, while their mother is sent to Sado Island. Miyagawa shot long takes of restrained emotion, closing with the reunion on the seashore.',
    },
    {
      film: 'Floating Clouds',
      year: 1955,
      director: 'Mikio Naruse',
      note: 'A persistent love affair between a woman and a married man, beginning in wartime French Indochina and dragging on through postwar poverty. Hideko Takamine gives a career-defining performance; Naruse observes life quietly, without romanticizing it.',
    },
    {
      film: 'Floating Weeds',
      year: 1959,
      director: 'Yasujirō Ozu',
      note: "Ozu remade his own 1934 silent film for Daiei, with Kazuo Miyagawa shooting in color. The reds of the seaside town in summer and the argument across the street in the rain show Ozu's style fully alive in color.",
    },
  ],
  people: ['yasujiro-ozu', 'akira-kurosawa', 'kazuo-miyagawa'],
  otherFigures: [
    'Kenji Mizoguchi — director of The Life of Oharu, Ugetsu, Sansho the Bailiff',
    'Mikio Naruse — director of Floating Clouds, When a Woman Ascends the Stairs',
    'Kon Ichikawa — director of The Burmese Harp, Fires on the Plain',
    'Masaki Kobayashi — director of The Human Condition, Harakiri',
    'Keisuke Kinoshita — director of Twenty-Four Eyes',
    'Ishirō Honda — director of Godzilla',
    "Yūharu Atsuta — Ozu's cinematographer",
    'Asakazu Nakai — cinematographer on Ikiru, Seven Samurai',
    "Kōgo Noda — Ozu's screenwriting collaborator",
    'Fumio Hayasaka — composer of Rashomon, Seven Samurai, Ugetsu',
    "Toshiro Mifune — actor, the face of Kurosawa's films",
    "Setsuko Hara — actress, the face of Ozu's films",
    'Masaichi Nagata — head of Daiei, producer of Rashomon',
  ],
  legacy:
    "The international success of Japanese films in the 1950s set off a two-way current of influence. American and Italian westerns borrowed directly: The Magnificent Seven (1960) remade Seven Samurai, and [[sergio-leone|Sergio Leone]]'s A Fistful of Dollars (1964) followed Yojimbo so closely that it led to a dispute with Kurosawa's side. George Lucas acknowledged The Hidden Fortress as an inspiration for Star Wars (1977); [[steven-spielberg|Steven Spielberg]] helped Kurosawa find financing for Dreams (1990), in which [[martin-scorsese|Martin Scorsese]] plays Van Gogh.\n\nOzu's legacy went in the opposite direction: slow, still, humble. Wim Wenders made the documentary Tokyo-Ga (1985) in search of Ozu's world, Hou Hsiao-hsien made Café Lumière (2003) to mark the centenary of his birth, and that static camera, those empty shots and that long breathing rhythm are one of the roots of [[slow-cinema|slow cinema]]. Mizoguchi's long takes were championed by Cahiers du cinéma critics such as Jacques Rivette and Jean-Luc Godard.",
  references: [
    { title: 'The Japanese Film: Art and Industry', author: 'Joseph L. Anderson & Donald Richie', year: 1959, kind: 'book' },
    { title: 'Ozu and the Poetics of Cinema', author: 'David Bordwell', year: 1988, kind: 'book' },
    { title: 'The Films of Akira Kurosawa', author: 'Donald Richie', year: 1965, kind: 'book' },
    { title: 'Transcendental Style in Film: Ozu, Bresson, Dreyer', author: 'Paul Schrader', year: 1972, kind: 'book' },
    { title: 'Cinema of Japan', kind: 'wiki', url: 'https://en.wikipedia.org/wiki/Cinema_of_Japan' },
  ],
} satisfies School;
