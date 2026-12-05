# Poetry I Like


**Verify in ~10 minutes:** [docs/GOLDEN_PATH.md](docs/GOLDEN_PATH.md)
[Why this repo](docs/ADVANTAGE.md)

[![CI](https://github.com/sargonxg/Poetry-I-Like/actions/workflows/check.yml/badge.svg)](https://github.com/sargonxg/Poetry-I-Like/actions/workflows/check.yml)

A quiet browser reading room with **145 complete poems by 126 poets**, including
**10 Italian, 10 French and 10 Polish originals** with English translations. Nine
modern favourites link to readable editions. They are counted separately from poems.

Search a remembered line, choose a language or theme, save a poem, or read a
shuffled shelf without repeats. Original, English and side-by-side views keep
the source text close to each translation. The forest and optional rain stay
behind the reading; sound starts only when chosen.

## Run locally

Node.js 20 or later. No package dependencies or API keys.

```sh
git clone https://github.com/sargonxg/Poetry-I-Like.git
cd Poetry-I-Like
npm ci
npm test
npm run build
npm run dev
```

Open http://127.0.0.1:5175.

| Command | What it does |
| --- | --- |
| `npm ci` | Install from the lockfile (scripts only; no runtime npm deps) |
| `npm test` | Builds `dist/`, then checks collection, reader helpers and CSP |
| `npm run build` | Writes a self-contained `dist/index.html` |
| `npm run dev` | Rebuilds and serves on http://127.0.0.1:5175 |
| `npm run preview` | Builds and serves `dist/` on http://127.0.0.1:8772 (`./scripts/preview.sh`) |
| `npm run smoke` | Builds and asserts `dist/` plus key UI strings |

A short walkthrough with the same commands lives in [docs/TOUR.md](docs/TOUR.md).
Static publish steps: [docs/HOSTING.md](docs/HOSTING.md). `npm run build` creates a
self-contained `dist/index.html`, including the collection, Source Serif 4,
illustration and reader. It also opens directly as a local file. External edition
links need an internet connection; reading and locally synthesized sound do not.

## Read and return

The library starts with complete poems. Reading links have a separate shelf.
Search works across titles, poets and original lines; language and theme
filters combine. The random shelf visits every selection before reshuffling.

Save poems in this browser. Export/import a shelf of IDs, share a poem or line
bookmark, copy a source citation, print, or download a private note. Notes remain
in the tab and clear when switching poems; download a note before leaving it.

Reading settings offer size, spacing, line focus, plain paper and sound. No
account, analytics, model endpoint or reading history leaves the browser.

## Sources, translations and audit

`data/poems.json` is the canonical collection. Each full text carries an edition,
rights basis and source check. `data/source-audit-20261112.json` documents
source-text verification, excerpt corrections and held records. Broken compound
PoetryDB URLs were replaced with verified title endpoints. Three edition
variants were replaced with the exact source text; Giusti's Sant'Ambrogio is
now the complete 96-line poem.

Full texts use public-domain originals. PoetryDB collection data is CC BY 4.0;
original texts and translations have distinct rights. Modern favourites such as
Krynicki, Montale and Sbarbaro remain external references with no protected verse
stored. Book listings, lectures and unavailable links are excluded from that
shelf. [Concordia Discors](https://concordiadiscors.org/poetry/) provides reading
inspiration; a collection listing does not count as a complete poem.

New English translations are **AI-generated for this project** and labelled in
the reader, exports and each record. They are not established published
translations; no human editorial review is claimed. Read the original alongside
them. Source Serif 4 is by Adobe, distributed under its retained OFL licence.

## Static hosting

```sh
npm run build
```

Deploy only `dist/`. Step-by-step for GitHub Pages or any static host:
[docs/HOSTING.md](docs/HOSTING.md). A Workers Static Assets configuration is
included; it does not activate a route, configure authentication or set a
spending cap. An owner-private copy needs whole-host Cloudflare Access
configured separately. No database, bucket, backend, subscription or scheduled
work is required.

**Owner note:** package and GitHub About currently point at this README
(`…/Poetry-I-Like#readme`), not a separate live demo. A public demo URL must be
set in GitHub **About → Website**; that field cannot be changed via git.

## Verification

`npm test` checks content/rights separation, multilingual minimums, translation
attribution, search, saved shelves, bookmark validation, non-repeating shuffles,
settings and emitted CSP hashes. Browser captures and their limits are recorded
in `docs/`. The following captures show this multilingual reader integrated into
the personal site in Chromium CI on November 12, 2026. The return link belongs
to that integration; the reading interface and collection are this app's build.

![Italian original and attributed English translation, side by side](docs/screenshots/multilingual-desktop.webp)

[Phone reading view](docs/screenshots/multilingual-mobile.webp). These are real
rendered captures, not mockups. Browser emulation does not certify physical
devices or screen-reader use. See the personal-site validation run
[43260842008](https://github.com/sargonxg/Gc-personal-site/actions/runs/43260842008)
for integrated tests; that repository is private.
