# Writing content for Scene

Scene is an encyclopedic handbook of film language (shot sizes, camera angles, camera movement, lenses, composition, lighting, editing, colour, time, sound, history, movements, people). Its readers are filmmakers, film students, people who make video content and people who love films. They read to understand **why** a technique exists and **how** to apply it.

This guide is about the Vietnamese text, which is the original. The English text is translated from it: see [TRANSLATION_GUIDE.md](TRANSLATION_GUIDE.md).

## Read before you write

1. `src/content/types.ts` — the schema. Every field has a comment.
2. `src/content/taxonomy.ts` — the list of standard ids (techniques by group, `MOODS`, `SCHOOL_IDS`, `PERSON_IDS`). You may only link to ids that are in this file.
3. `src/content/techniques/movement/dolly-zoom.ts` — **the model article**. Yours has to match its depth, its level of detail and its voice.

## File rules

- Techniques: one file per technique, `src/content/techniques/<category>/<id>.ts`, `export default { ... } satisfies Technique;` with `import type { Technique } from '../../types';`
- Movements: `src/content/schools/<id>.ts`, `export default { ... } satisfies School;` (`import type { School } from '../types';`)
- People: `src/content/people/<id>.ts`, `export default { ... } satisfies Person;`
- History: `src/content/timeline/<period-name>.ts`, `export default [ ... ] satisfies TimelineEvent[];`
- Glossary: `src/content/glossary/<group>.ts`, `export default [ ... ] satisfies GlossaryTerm[];`
- Write each file in one go, as a write of its own. Do NOT change any file other than the ones assigned to you (leave types.ts, taxonomy.ts, the scripts, package.json and the files of other groups alone).
- TypeScript strings: use single quotes; when a string contains a single quote, use a template literal or escape it. Start a new paragraph with `\n\n` inside the same string. No Markdown in strings (no `**`, no `#`, no bullet points).

## Required check

After every few files, run this and fix what it reports until it is clean:

```
bun scripts/validate-content.ts <path to your file or folder>
```

The validator checks that every field is present, minimum and maximum lengths, the number of items, that linked ids are valid and that URLs are Wikipedia only. Read `scripts/validate-content.ts` if you need the exact thresholds. Run the validator on your own files only (other groups' files are being written in parallel, and errors there are not your job). Run no other command (no build, no tests, no git).

## Voice

- Natural, precise, concrete Vietnamese; active sentences; no clichés, no openings such as "Trong thế giới điện ảnh…" ("In the world of cinema…"), no endings such as "tóm lại" ("in short").
- Keep craft terms in English when that is what people in the trade call them (close-up, dolly, rack focus, key light…); the first time one appears, the Vietnamese name may be given with it. Film titles keep the familiar international release title (usually English): "In the Mood for Love", "Seven Samurai", "The 400 Blows", "Battleship Potemkin".
- Concrete beats clever: give the focal length (mm), the distance (m), the camera height, the aperture (T-stop), the fps, the equipment, the position of the lights and the size of the crew where they matter.
- Do not join clauses with an em dash (—); use a comma, a colon, or split the sentence.
- No emoji.

## Accuracy (the most important part)

- Only give facts you are sure of: film title, year, director, cinematographer and scene must be classic, widely documented examples. If you are not sure of the cinematographer's or editor's name, leave the `craft` field out. If you are not sure a scene really uses the technique, pick another example.
- Do not invent quotations, anecdotes or numbers. Where an origin is disputed, say so: "thường được cho là" ("often said to be"), "một trong những ví dụ sớm" ("one of the early examples").
- Describe a scene in your own words; do not copy long stretches of dialogue.
- `references`: books, channels and documentaries that really exist, with the right author. The `url` field may ONLY be an English or Vietnamese Wikipedia page that you are sure exists (`https://en.wikipedia.org/wiki/...`). Other sources are cited by name, without a URL. Every technique should have one entry with `kind: 'wiki'`.
  Books often used: Blain Brown, "Cinematography: Theory and Practice"; Joseph V. Mascelli, "The Five C's of Cinematography" (1965); David Bordwell & Kristin Thompson, "Film Art: An Introduction"; Steven D. Katz, "Film Directing Shot by Shot" (1991); Gustavo Mercado, "The Filmmaker's Eye" (2010); Bruce Block, "The Visual Story"; Walter Murch, "In the Blink of an Eye"; John Alton, "Painting with Light" (1949); Jennifer Van Sijll, "Cinematic Storytelling" (2005); Sergei Eisenstein, "Film Form"; André Bazin, "What Is Cinema?"; François Truffaut, "Hitchcock/Truffaut" (1966); Barry Salt, "Film Style and Technology: History and Analysis"; Karel Reisz & Gavin Millar, "The Technique of Film Editing"; Michel Chion, "Audio-Vision"; Patti Bellantoni, "If It's Purple, Someone's Gonna Die"; David Bordwell, "On the History of Film Style"; the documentaries "Visions of Light" (1992), "The Cutting Edge: The Magic of Movie Editing" (2004), "Side by Side" (2012); the channel "Every Frame a Painting".

## Cross-links

- In text fields (definition, history, artistry, purpose, summary…), insert a wiki link `[[id]]` or `[[id|label]]` to a technique, a movement or a person when you mention one. For example: `phong trào [[french-new-wave|Làn sóng mới Pháp]]`, `[[gregg-toland|Gregg Toland]]`, `khác với [[zoom]]`. Use them in moderation: 2–6 links per article, only at the first mention.
- `related`: 3–7 techniques that are truly related (opposites, easily confused, often paired); `note` says what the relationship is.

## Requirements for each TECHNIQUE (Technique)

| Field        | Requirement                                                                                                                                                       |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`       | The standard English name                                                                                                                                         |
| `nameVi`     | The Vietnamese name people in the trade use (e.g. "Cận cảnh", "Góc máy thấp", "Lia máy")                                                                          |
| `abbr`       | If there is a standard abbreviation (ECU, CU, MS, OTS, POV…)                                                                                                      |
| `aliases`    | Other names (may be empty)                                                                                                                                        |
| `tagline`    | 1 sentence, 30–170 characters, stating the essence through a concrete image                                                                                       |
| `definition` | 2 paragraphs, 80–160 words: what it is, what it looks like in the frame, how it differs from the techniques close to it                                           |
| `purpose`    | 3–6 items, each in the form "Main point: explanation" — the narrative and psychological effect on the audience                                                    |
| `whenToUse`  | 3–6 concrete situations where it should be used (1 item may be when NOT to use it)                                                                                |
| `howTo`      | 4–8 steps in the order they are done, with numbers: lens, distance, height, equipment, actor blocking, a low-budget option                                        |
| `pitfalls`   | 3–5 common mistakes + how to avoid them                                                                                                                           |
| `specs`      | 2–6 typical specs `{label, value}`, label ≤ 28 characters                                                                                                         |
| `variants`   | Optional, 2–7 variants or sub-types if the technique has them                                                                                                     |
| `examples`   | 4–7 films. At least 1 film before 1970, 1 film after 2000, and at least 1 film from outside Hollywood (Asia, Europe, Latin America…) when there is a sure example |
| `history`    | 2–4 paragraphs, 130–280 words: who, when and why it appeared, which technology made it possible, how it changed over the eras                                     |
| `milestones` | 3–7 milestones `{year, text}` in chronological order                                                                                                              |
| `artistry`   | 2 paragraphs, 90–200 words: artistic value, critical view, limits, when it becomes a cliché, who uses it best                                                     |
| `ratings`    | Scale of 1–5: `difficulty` (how hard to do), `impact` (emotional intensity), `ubiquity` (how common), `cost` (cost in equipment and crew)                         |
| `moods`      | 2–5 ids from `MOODS` — the feelings or intents the technique serves best                                                                                          |
| `related`    | 3–7 items                                                                                                                                                         |
| `references` | 2–5 items                                                                                                                                                         |

For the editing, sound, colour and time groups: write `howTo` as the workflow of that stage (the editing bench, the mix room, DI/colour grading, camera settings); `specs` uses the fitting measures (number of frames, fps, length of a transition, LUT…); `craft` in the examples reads "Dựng phim: …" (editing), "Âm thanh: …" (sound), "Nhạc: …" (music).

## Requirements for a MOVEMENT (School)

`summary` 2–3 paragraphs (what it is, its aesthetic core); `context` 2 paragraphs (the historical, social, economic and technological context that produced it); `traits` 4–8 concrete visual or storytelling hallmarks; `techniques` 4–10 closely tied techniques, each with a note on how it is used; `keyFilms` 4–8 films; `people` ids of people that are in `PERSON_IDS`; `otherFigures` other important figures in the form "Name — role"; `legacy` 1–2 paragraphs on its later influence; `references` 2–5.

## Requirements for a PERSON (Person)

`summary` 2–3 paragraphs (their place in history, how they think in images); `signature` 3–6 signature devices in the form "Name of the device: concrete description with a film"; `techniques` 3–8 techniques, each with a note on how they use it; `keyFilms` 3–7 films; `schools` movement ids (may be empty); `references` 2–4. Do not invent quotations of things they said.

## Requirements for HISTORY (TimelineEvent)

Each milestone: `title` as short as a newspaper headline; `text` 40–110 words on what happened and how it changed film language; `kind`: `invention` (an invention or a piece of equipment), `film` (a landmark film), `movement` (a movement), `technique` (a technique is born), `industry` (an industry standard or a format); `techniques` lists the ids of related techniques (may be empty); `people`, `schools` where they fit.

## Requirements for the GLOSSARY (GlossaryTerm)

`term` in English, as people in the trade say it; `vi` the Vietnamese term, if there is one; `def` 1–3 clear sentences, enough for a newcomer to understand; `group` according to `GlossaryGroup`; `see` related ids, if any.
