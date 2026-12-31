# Changelog

All notable changes to this project are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), the versions
[semantic versioning](https://semver.org).

## [Unreleased]

### Added

- Sound in the editing and sound simulations (all nine sound techniques, and J-cut/L-cut, smash cut,
  shot/reverse shot, split screen, continuity editing, standard cut and montage). Real recordings play in step
  with the playhead: a train, a door, footsteps, room tone, Grieg, Joplin and Sousa, LibriVox voices. Sound
  is off until the viewer presses the speaker button next to Play.
- Every recording is in the public domain or under CC0, credited in `LICENSE-CONTENT.md`.
  `scripts/sounds.ts` records the source, its licence and the cut of each file and can rebuild them;
  `bun run check` fails if a source is declared under any other licence.
- `/llms.txt` and `/llms-full.txt` ([llmstxt.org](https://llmstxt.org)) for language models, written at build
  time by `scripts/llms.ts`. `llms.txt` says what the site is and links to every technique, movement and filmmaker
  with one line about it; it is linked in the footer. `llms-full.txt` is the whole handbook in one Markdown file, in
  English: every article in full, the timeline and the glossary.
- Tests: `bun run test` (addresses, camera maths, the data of every simulation) and `bun run test:browser` (the
  built site in Chrome, under its own Content-Security-Policy). CI runs both before it deploys.

### Fixed

- On a phone, a simulation froze when a finger landed on its slider and then scrolled the page.
- A link shared with a tracking parameter (`?fbclid=…`, `?utm_source=…`) blanked the page for a moment and built it
  again. Only the filters of the technique list do that now.
- Switching language in a tab opened before a deploy left an empty page. The page is now loaded from the server;
  without a connection, a message says so.
- On the films page opened from a link to one film, "Show more" and the filters scrolled back to that film.
- The number of films was in Vietnamese on the English page.
- Every page with a 3D simulation kept its WebGL context after the reader left it, until the browser started to
  drop the oldest ones.

## [1.1.0] - 2026-12-06

### Added

- The HTML file of every page now holds the page itself, rendered at build time, not only its `<head>`: search
  engines read the whole article without running JavaScript, and the first screen no longer waits for the
  bundle. In the browser React hydrates that HTML.
- Favicons as files (`favicon.ico`, `favicon.svg`, `apple-touch-icon.png`): Google Search fetches the icon of
  a site as a file to show it next to a result. Before, the icon was embedded in the page as a data URI.
- Structured data: the author, the publisher's logo and the dates of every article.
- The two fonts of the first screen are preloaded.

### Changed

- `lastmod` in the sitemap is the date of the last commit of the page's content. Before, it was the day of the
  build for every page.
- Indexable pages allow a snippet of any length and a large image preview in search results.
- The Content-Security-Policy no longer allows `data:` images: nothing uses them now.

### Fixed

- In the glossary, a "see also" link to a movement or a filmmaker led to a page that does not exist.
- In a list of related techniques, a note that names a filmmaker put a link inside the link of the row, which
  is not valid HTML. The name is now plain text there.

## [1.0.0] - 2026-12-06

First public release.

### Added

- 158 techniques in 11 groups, each with a simulation, an article, film examples and history; 14 film
  movements, 42 filmmakers, 92 milestones, 226 glossary terms and a library of the sources cited.
- Simulations: a 3D viewfinder with a plan and a side view of the camera, an editing bench for cuts and sound,
  a time demo and a colour room. A lab to place the camera freely and have the shot named.
- Techniques by intent, a timeline, a page of every film cited, search (`⌘K` or `/`), light and dark themes.
- Two languages. A content validator for both.
- An HTML file for every page with its own title, description, canonical and `hreflang` links, Open Graph tags
  and structured data; a sitemap; real 404 pages.
- The source in the open: MIT for the code, CC BY 4.0 for the content. Continuous integration, deployment to
  Cloudflare Pages and tagged releases.

### Changed

- English is now at the root (`/techniques/dolly-zoom`) and Vietnamese under `/vi` (`/vi/ky-thuat/dolly-zoom`).
  Before, Vietnamese was at the root and English under `/en`. The old addresses redirect.
- The site is served by Cloudflare Pages instead of a container behind nginx. Security headers and the
  Content-Security-Policy moved to `_headers`.

[1.1.0]: https://github.com/p10node/scene/releases/tag/v1.1.0
[1.0.0]: https://github.com/p10node/scene/releases/tag/v1.0.0
