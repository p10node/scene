# Scene

[![CI](https://github.com/p10node/scene/actions/workflows/ci.yml/badge.svg)](https://github.com/p10node/scene/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/p10node/scene)](https://github.com/p10node/scene/releases)
[![Code: MIT](https://img.shields.io/badge/code-MIT-262625)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-262625)](LICENSE-CONTENT.md)

A handbook of film language: 158 filmmaking techniques, each explained with a simulation you can play, in English and Vietnamese.

**Open it: <https://scene.p10node.org>** · Tiếng Việt: <https://scene.p10node.org/vi>

[![The dolly zoom page: a 3D viewfinder playing the shot, next to the article](docs/technique.jpg)](https://scene.p10node.org/techniques/dolly-zoom)

Shot sizes, camera angles, moves, lenses, light, cuts, colour and sound are all choices made for a reason. Scene
explains each one: what it looks like, why filmmakers use it, how to do it, where it goes wrong, and which films
to watch for it.

| In it                                  | Count |
| -------------------------------------- | ----- |
| Techniques, in 11 groups               | 158   |
| Films cited as examples                | 398   |
| Filmmakers                             | 42    |
| Film movements                         | 14    |
| Milestones in the history of technique | 92    |
| Glossary terms                         | 226   |

## What you can do with it

- **Look up a technique.** Every page has a simulation that plays the shot (a 3D viewfinder with a plan and a side
  view of the camera, an editing bench for cuts and sound, a time demo, a colour room), then the article: what it
  is, why use it, when, how to do it step by step, common mistakes, film examples and history.
- **Place the camera yourself.** In the [lab](https://scene.p10node.org/lab), drag the sliders for focal length,
  distance and height. Scene names the shot size, the angle and the lens you just made.
- **Start from a feeling.** [Intents](https://scene.p10node.org/intents) lists 22 things you may want the audience
  to feel (tension, isolation, awe…) and the techniques that usually get you there.
- **Follow the history.** A [timeline](https://scene.p10node.org/history) of 92 milestones, 14 movements from
  German Expressionism to Slow Cinema, and 42 directors, cinematographers and editors.
- **Search everything.** Press `⌘K` or `/` and type an English or Vietnamese name, an abbreviation, a film or a
  director.

![The lab: sliders place the camera, and the site names the shot](docs/lab.jpg)

## How far to trust it

- The articles were drafted by an AI model, following the rules in [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md),
  and fact-checked by AI models in several passes. No person has checked them line by line against the sources,
  and the last pass still found mistakes, so some surely remain: [correct what is wrong](#correcting-the-content).
- The Vietnamese text is the original. The English text is a translation of it.
- No picture on the site is a frame from a film. Every illustration is a simulation or a diagram drawn by the
  site, and film examples are described in words. "Find this scene" opens a YouTube search, not a video.
- The ratings (difficulty, emotional impact, how common, cost) are editorial judgements, not measurements.
- Sources are cited by title and author. The only web addresses in the articles are Wikipedia pages: the
  validator rejects anything else.

## Correcting the content

Every article is a plain TypeScript file, one per technique, movement or person:

```text
src/content/techniques/movement/dolly-zoom.ts       Vietnamese, the original
src/content/en/techniques/movement/dolly-zoom.ts    English, the translation
```

```ts
examples: [
  {
    film: 'Vertigo',
    year: 1958,
    director: 'Alfred Hitchcock',
    craft: 'Cinematography: Robert Burks; effect created by Irmin Roberts',
    scene: 'Scottie looks down the stairwell of the bell tower as he chases Madeleine. The stairwell suddenly…',
    why: "For the first time, the audience sees through the character's own fear of heights…",
  },
],
```

Change the same thing in both files, run `bun run content:check`, open a pull request.
[CONTRIBUTING.md](CONTRIBUTING.md) has the format and the rules. No time for that?
[Open a correction](https://github.com/p10node/scene/issues/new?template=correction.yml) or write to
team@p10node.com.

## Run it

Needs [Bun](https://bun.sh) 1.4.

```sh
bun install
cp .env.example .env    # the ports; the dev server refuses to start without them
bun run dev             # the app, on VITE_DEV_PORT
bun run check           # type-check, lint, validate the content
bun run build           # the whole site into dist/
bun run pages           # serve dist/ the way Cloudflare Pages will, on PAGES_PORT
```

| Script                  | What it does                                                                            |
| ----------------------- | --------------------------------------------------------------------------------------- |
| `bun run dev`           | Vite dev server; rebuilds the content index when an article changes                     |
| `bun run build`         | content index, `tsc`, `vite build`, one HTML file per page, `_headers` and `_redirects` |
| `bun run preview`       | serves the built app with Vite (no headers, no redirects)                               |
| `bun run pages`         | serves `dist/` with Cloudflare's local Pages runtime                                    |
| `bun run check`         | `typecheck`, `lint`, `content:check`, `sounds:check` and `test` in a row (CI runs it)   |
| `bun run test`          | unit tests: addresses, camera maths, the data of every simulation                       |
| `bun run test:browser`  | opens the built site in Chrome (after `bun run build`); `CHROME_PATH` = another browser |
| `bun run typecheck`     | content index, then `tsc -b`                                                            |
| `bun run lint`          | Biome; `bun run format` applies its fixes                                               |
| `bun run content:check` | validates every article in both languages                                               |
| `bun run content:index` | writes `src/content/generated/*.json` (not committed)                                   |
| `bun run sounds`        | downloads the source recordings and rebuilds `src/demos/audio/*.mp3` (needs ffmpeg)     |
| `bun run sounds:check`  | each sound file has a recipe and a credit; each source is declared CC0 or public domain |

## How it is put together

A static site: Vite, React 19, TypeScript and three.js, built with Bun. There is no server and no database.

| Path                          | Role                                                                                               |
| ----------------------------- | -------------------------------------------------------------------------------------------------- |
| `src/content/types.ts`        | the shape of a technique, a movement, a person, a milestone, a glossary term                       |
| `src/content/taxonomy.ts`     | the list of valid ids: 11 groups, 158 techniques, 22 intents, 14 movements, 42 people              |
| `src/content/<kind>/`         | the articles in Vietnamese, one file each                                                          |
| `src/content/en/<kind>/`      | the same tree in English                                                                           |
| `scripts/build-index.ts`      | a light index of all articles per language, so the first page load stays small                     |
| `src/content/load.ts`         | loads a full article on demand: each one is its own chunk                                          |
| `src/engine/`                 | camera maths (`rig.ts`), the three.js stage (`stage.ts`), the move of every technique (`shots.ts`) |
| `src/demos/`                  | the 3D viewfinder, the rig diagram, the editing bench, the time demo, the colour room              |
| `src/demos/sound.ts`          | plays the recordings of the editing bench in step with the playhead (Web Audio)                    |
| `scripts/sounds.ts`           | the source, licence and cut of every recording in `src/demos/audio/`, and the script that makes it |
| `src/pages/`                  | the pages                                                                                          |
| `src/entry-server.tsx`        | the app rendered to HTML at build time, for `scripts/prerender.ts`                                 |
| `src/i18n/`                   | the two languages and their addresses                                                              |
| `src/seo/meta.ts`             | title and description of every page, in both languages                                             |
| `src/site.ts`                 | name, address, repository and contact of the site                                                  |
| `scripts/validate-content.ts` | checks the articles: fields, lengths, `[[id]]` links, Wikipedia-only URLs, untranslated text       |
| `scripts/prerender.ts`        | after `vite build`: one HTML file per page with its content, `sitemap.xml`, the 404 pages          |
| `scripts/llms.ts`             | `llms.txt` and `llms-full.txt`: the site and its whole text in Markdown, for language models       |
| `scripts/pages-files.ts`      | `_headers` (security headers, Content-Security-Policy, caching) and `_redirects`                   |
| `tests/`                      | `unit/`: no browser needed; `browser/`: the built site, one test per bug fixed                     |
| `docs/`                       | the writing guide and the translation guide                                                        |

## Two languages

English lives at the root, Vietnamese under `/vi` with Vietnamese addresses. The EN/VI button in the header keeps
you on the same page and at the same heading.

- Interface text: `tx('tiếng Việt', 'English')` from `src/i18n`.
- Articles: two parallel trees with the same shape. An entry without an English file falls back to Vietnamese,
  and the validator reports English files that still contain Vietnamese.
- Text inside the simulations: `src/demos/i18n/en.ts`.

## Addresses

| Address                                             | Shows                                                                |
| --------------------------------------------------- | -------------------------------------------------------------------- |
| `/`                                                 | the home page, in English                                            |
| `/vi`                                               | the home page, in Vietnamese                                         |
| `/techniques`, `/vi/ky-thuat`                       | every technique, with filters                                        |
| `/techniques/dolly-zoom`, `/vi/ky-thuat/dolly-zoom` | one technique                                                        |
| `/group/lens`, `/vi/nhom/lens`                      | one of the 11 groups                                                 |
| `/lab`, `/vi/phong-lab`                             | the camera lab                                                       |
| `/intents/tension`, `/vi/cam-xuc/tension`           | techniques for one intent                                            |
| `/history`, `/vi/lich-su`                           | the timeline                                                         |
| `/schools/film-noir`, `/vi/truong-phai/film-noir`   | a movement                                                           |
| `/people/orson-welles`, `/vi/tac-gia/orson-welles`  | a filmmaker                                                          |
| `/films`, `/glossary`, `/references`                | films, terms, sources (`/vi/phim`, `/vi/thuat-ngu`, `/vi/tham-khao`) |
| `/sitemap.xml`                                      | every page in both languages, for search engines                     |
| `/llms.txt`                                         | the site and a link to every article, for language models            |
| `/llms-full.txt`                                    | the whole handbook in one Markdown file, in English                  |

Addresses have no trailing slash. Before version 1.0.0 Vietnamese was at the root and English under `/en`: those
addresses (`/ky-thuat/…`, `/en/techniques/…`) redirect to the new ones.

## Search engines

The app is a single-page app, but every address is also a real HTML file, written at build time by
`scripts/prerender.ts`:

- In `<head>`: its own title and description, a canonical link, `hreflang` links between the two languages,
  Open Graph tags and structured data (WebSite, Article, ProfilePage, CollectionPage, BreadcrumbList).
- In `<body>`: the page itself, rendered by the app (`src/entry-server.tsx`), so the whole article is there
  without JavaScript. In the browser React hydrates that HTML instead of building the page again.
- The dates in the sitemap (`lastmod`) and in the structured data are those of the commits of the page's
  content, not the day of the build. This needs the whole git history (`fetch-depth: 0` in CI).

An address that does not exist answers with a real 404, in the language of its folder.

## Deploying

The site is static: `dist/` can go to any static host. This repository deploys it to
[Cloudflare Pages](https://pages.cloudflare.com). Its free plan covered a site like this when this was written:
check the current limits before relying on it.

```text
dist/
  index.html, techniques.html, techniques/dolly-zoom.html, …    English
  vi.html, vi/ky-thuat.html, vi/ky-thuat/dolly-zoom.html, …     Vietnamese
  404.html, vi/404.html
  assets/                 hashed JS, CSS and fonts, cached for a year
  _headers                security headers, Content-Security-Policy, caching
  _redirects              the addresses used before 1.0.0
  sitemap.xml, robots.txt, og.png, llms.txt, llms-full.txt
  favicon.ico, favicon.svg, apple-touch-icon.png, icon-512.png
```

Pages are `name.html`, not `name/index.html`, because Cloudflare Pages serves `name.html` at `/name` and would
redirect `/name` to `/name/` for the other layout. To move the site to another domain, change `SITE_URL` in
[src/site.ts](src/site.ts) and the sitemap line in [public/robots.txt](public/robots.txt).

CI ([.github/workflows/ci.yml](.github/workflows/ci.yml)) checks and builds on every push and pull request. On
`main` it also deploys, once two repository secrets exist:

| Secret                  | Value                                                                     |
| ----------------------- | ------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | an API token with the permission Account → Cloudflare Pages → Edit        |
| `CLOUDFLARE_ACCOUNT_ID` | the account id (Cloudflare dashboard → Workers & Pages → right-hand side) |

The first deployment creates the Pages project (`scene-p10node`, or the repository variable
`CLOUDFLARE_PAGES_PROJECT`). After it, add the custom domain once: Pages project → Custom domains →
`scene.p10node.org`. Without the secrets the deploy job ends with a warning instead of failing, so forks can run
CI.

## Releases

Versions follow [semantic versioning](https://semver.org); changes are listed in [CHANGELOG.md](CHANGELOG.md). To
release: set `version` in `package.json`, add its section to the changelog, then

```sh
git tag v1.2.3 && git push origin v1.2.3
```

The [release workflow](.github/workflows/release.yml) builds the site and attaches it to a GitHub release.

## Licence

- Code, including the simulations: [MIT](LICENSE).
- Articles, glossary, timeline and the text of the site: [CC BY 4.0](LICENSE-CONTENT.md). Credit "Scene, p10node".
- Sounds of the simulations: public domain and CC0 recordings, credited in [LICENSE-CONTENT.md](LICENSE-CONTENT.md).
- Typefaces (Big Shoulders Display, Literata, JetBrains Mono): SIL Open Font License.

## Contact

team@p10node.com
