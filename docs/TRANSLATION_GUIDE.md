# Translating Scene's content into English

The Vietnamese text (`src/content/<kind>/...`) is the original. The English text lives in the parallel tree `src/content/en/<same path>` and uses exactly the schema in `src/content/types.ts`. On the site, English is at the root (`/techniques/...`) and Vietnamese under `/vi/...`; an article without an English file falls back to the Vietnamese one.

## Files

| Original                               | English                                   | Type import                                         |
| -------------------------------------- | ----------------------------------------- | --------------------------------------------------- |
| `src/content/techniques/lens/bokeh.ts` | `src/content/en/techniques/lens/bokeh.ts` | `import type { Technique } from '../../../types';`  |
| `src/content/schools/film-noir.ts`     | `src/content/en/schools/film-noir.ts`     | `import type { School } from '../../types';`        |
| `src/content/people/orson-welles.ts`   | `src/content/en/people/orson-welles.ts`   | `import type { Person } from '../../types';`        |
| `src/content/timeline/3-studio.ts`     | `src/content/en/timeline/3-studio.ts`     | `import type { TimelineEvent } from '../../types';` |
| `src/content/glossary/camera.ts`       | `src/content/en/glossary/camera.ts`       | `import type { GlossaryTerm } from '../../types';`  |

Keep the structure `export default { ... } satisfies X;` (or the array). English has many apostrophes (Hitchcock's), so **every string in the English text uses double quotes** `"..."`; inside the text, use curly quotes “ ” when you need to quote. A new paragraph is still `\n\n`.

## Keep as is, do not translate

- `id`, `category`, `abbr`, `ratings`, `moods`, the ids in `related`, `[[id]]`.
- Film examples: `film`, `year`, `director` (international film titles stay as in the original).
- The years of `milestones`; the number and order of the items of every array (`purpose`, `howTo`, `examples`, `variants`, `specs`...).
- `nameVi`: keep the Vietnamese name as in the original. `name`: the English name, unchanged.
- `references`: `title`, `author`, `year`, `kind` and `url` stay the same (a `vi.wikipedia.org` URL becomes the matching `en.wikipedia.org` page if you are sure it exists).
- History: `id`, `year`, `yearLabel` (translate only the words, if any, e.g. "Khoảng 1930" → "c. 1930"), `kind`, `techniques`, `people`, `schools`.
- Glossary: `term`, `vi`, `group`, `see`.

## Translate

- All prose: `tagline`, `definition`, `purpose`, `whenToUse`, `howTo`, `pitfalls`, `specs` (label and value), `variants` (name and text), `examples.scene`, `examples.why`, `history`, `milestones.text`, `artistry`, the notes of `related`, the notes of `references`.
- `craft`: "Quay phim: X" → "Cinematography: X", "Dựng phim: X" → "Editing: X", "Âm thanh: X" → "Sound: X", "Nhạc: X" → "Music: X".
- `aliases`: keep the English and international names, drop the purely Vietnamese ones (they are already in the Vietnamese text).
- Movements: `period` (only the words), `region`, `tagline`, `summary`, `context`, `traits`, the notes of `techniques`, the notes of `keyFilms`, the roles in `otherFigures` ("Name — role"; keep the — in this format), `legacy`.
- People: `country` (in English: "United States", "Japan"...), `tagline`, `summary`, `signature`, the notes of `techniques`, the notes of `keyFilms`.
- `[[id|label]]`: keep the `id`, translate the label.
- History: `title`, `text`. Glossary: `def`.

## Voice

- Natural, precise English, written by someone who writes about cinema for filmmakers and film students. Translate the meaning, not word for word; active, concrete sentences.
- Craft terms as people in the trade use them (key light, dolly grip, focus puller, coverage...).
- Do not join clauses with an em dash (—); use a comma, a colon, or split the sentence. No emoji, no Markdown.
- The same length and depth as the original. The validator relaxes the minimum lengths by 25% for English, but do not summarise.

## Accuracy

This is a translation: do not add, drop or "fix" facts, and keep the hedges ("thường được cho là", "theo một số nguồn" → "often said to", "according to some sources"). If a fact looks wrong, still translate what it says and note it in your final report.

## Check

```sh
bun scripts/validate-content.ts src/content/en/<path to your file or folder>
```

On top of the rules for the original, the validator reports an English file that still repeats the Vietnamese text verbatim, or that still contains a whole Vietnamese passage.
