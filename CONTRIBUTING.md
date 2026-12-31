# Contributing

Corrections are the most useful thing you can send: a wrong year, a wrong credit, a film example that does not
show the technique, a step that would not work on a set, a sentence that reads badly in English or Vietnamese.
The articles were drafted and fact-checked by AI models, and no person has checked them line by line against the
sources, so there is work to do.

## The quick way

[Open a correction](https://github.com/p10node/scene/issues/new?template=correction.yml) and say what is wrong,
what it should be, and where that can be read. Someone will make the change. Or write to team@p10node.com.

## Changing an article yourself

Every article is a TypeScript file that exports one object. Vietnamese is the original, English the translation,
and the two trees mirror each other:

| Kind      | Vietnamese                               | English                                     |
| --------- | ---------------------------------------- | ------------------------------------------- |
| Technique | `src/content/techniques/<group>/<id>.ts` | `src/content/en/techniques/<group>/<id>.ts` |
| Movement  | `src/content/schools/<id>.ts`            | `src/content/en/schools/<id>.ts`            |
| Person    | `src/content/people/<id>.ts`             | `src/content/en/people/<id>.ts`             |
| Timeline  | `src/content/timeline/<period>.ts`       | `src/content/en/timeline/<period>.ts`       |
| Glossary  | `src/content/glossary/<group>.ts`        | `src/content/en/glossary/<group>.ts`        |

The fields and what each one is for are documented in [src/content/types.ts](src/content/types.ts). A film example
looks like this:

```ts
{
  film: 'Vertigo',
  year: 1958,
  director: 'Alfred Hitchcock',
  craft: 'Cinematography: Robert Burks; effect created by Irmin Roberts',
  scene: 'Scottie looks down the stairwell of the bell tower as he chases Madeleine…',
  why: "For the first time, the audience sees through the character's own fear of heights…",
},
```

### Rules

- **Change both languages.** A fact corrected in one file and not the other is still wrong on half the site. If
  you only write one of the two languages, say so in the pull request and someone will do the other.
- **Only what is documented.** A film, a year, a credit or a scene goes in when it can be read in a book, an
  interview or a credit list. If you are not sure who shot or cut a film, leave `craft` out.
- **No invented quotes, anecdotes or numbers.** Where the origin of something is disputed, say so: "often said
  to be", "one of the earliest".
- **Describe scenes in your own words.** No long quotes of dialogue, no frames from films.
- **Web addresses are Wikipedia only.** In `references`, `url` must be an English or Vietnamese Wikipedia page.
  Other sources are cited by title, author and year, without an address.
- **Link by id.** Inside any text, `[[dolly-zoom]]` or `[[gregg-toland|Gregg Toland]]` links to a technique, a
  movement or a person. The ids are listed in [src/content/taxonomy.ts](src/content/taxonomy.ts).
- **Plain strings.** No Markdown inside the strings; a new paragraph is `\n\n`. Vietnamese files use single
  quotes, English files double quotes (English has more apostrophes).

The full guides: [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) for writing the Vietnamese original,
[docs/TRANSLATION_GUIDE.md](docs/TRANSLATION_GUIDE.md) for translating it into English.

### Then

```sh
bun scripts/validate-content.ts src/content/en/techniques/movement/dolly-zoom.ts    # one file or folder
bun run content:check                                                               # everything
bun run dev                                                                         # look at it
```

The validator checks that every field is there, that lengths and list sizes are within their limits, that every
`[[id]]` exists, that addresses are Wikipedia pages and that an English file has no Vietnamese left in it. CI
runs it on every pull request.

## Adding a technique, a movement or a person

1. Add the id to [src/content/taxonomy.ts](src/content/taxonomy.ts). An id is lower case with hyphens and becomes
   the address of the page, so do not rename one lightly.
2. Write the article in both trees.
3. A technique also needs its simulation: a camera move in `src/engine/shots.ts`, or a spec in
   `src/demos/editSpecs.ts`, `timeSpecs.ts` or `colorSpecs.ts`. The text shown inside a simulation is written in
   Vietnamese there and translated in `src/demos/i18n/en.ts`.

Open an issue first if you plan to add more than a few: the handbook is readable because it leaves things out.

## Changing the code

```sh
bun install
cp .env.example .env
bun run dev
bun run check                      # type-check, Biome, content validator, unit tests
bun run build && bun run pages     # the built site, served the way Cloudflare Pages will
bun run test:browser               # the built site, opened in Chrome
```

- TypeScript is strict and `bun run check` must pass: CI runs it, then `bun run test:browser` on the build.
- A bug fix comes with a test that fails without it (`tests/unit/`, or `tests/browser/` when it takes a browser).
- There are no automated tests yet. Say in the pull request how you checked the change, and in which browsers.
- Interface text exists in both languages: `tx('tiếng Việt', 'English')`.
- The site sends a strict Content-Security-Policy (`scripts/pages-files.ts`): no inline styles in HTML, no
  scripts or fonts from other hosts. `bun run pages` serves the build with those headers, so a violation shows
  up in the browser console.
- Every page is rendered to HTML at build time (`scripts/prerender.ts`) and hydrated in the browser. The first
  render of a component must give the same HTML in both places: read `window`, `localStorage` or a media query
  in an effect, not while rendering. `style={{ … }}` is fine: the build moves it out of the static HTML.

## Licence of contributions

By contributing you agree that your code is under the [MIT licence](LICENSE) and your changes to the articles and
text under [CC BY 4.0](LICENSE-CONTENT.md).
