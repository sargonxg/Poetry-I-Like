# Tour · Poetry I Like

Verified on Node.js 20+ with the repository root as the working directory.
This app has no npm package dependencies beyond the scripts in `package.json`.

## Install and check

```sh
npm ci
npm test
```

`npm test` builds `dist/` first, then runs the Node test suite over the collection,
reader helpers and CSP hashes.

## Build and open

```sh
npm run build
npm run dev
```

Open http://127.0.0.1:5175. `npm run dev` rebuilds, then serves the self-contained
`dist/index.html` on loopback only.

Optional smoke assertion (build + key strings in `dist/`):

```sh
npm run smoke
```

## Five-minute reading path

1. Search a remembered line, or filter by language (**Italian**, **French**, **Polish**).
2. Open a poem; use **Side by side** when a labelled English translation is present.
3. Press **Aa** for size, spacing, plain paper and optional forest sound.
4. Save a poem, then open the **Saved** shelf; export IDs if you want a portable shelf.
5. On a phone, use **Library** — Escape or Close returns focus to the Library button.

## Static copy

```sh
npm run build
```

Deploy only `dist/`. The single HTML file also opens as a local file for offline reading;
source edition links still need the internet.
