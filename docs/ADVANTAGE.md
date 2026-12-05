# Advantage

A rights-aware multilingual reading room: complete poems with source metadata, shelf export of IDs only, and CSP-locked static build — showcasing careful product engineering outside TACITUS core.

## Verify in minutes

```sh
npm ci
npm test
npm run smoke
./scripts/preview.sh
```

`./scripts/preview.sh` (also `npm run preview`) rebuilds `dist/` and serves it at
**http://127.0.0.1:8772**. Override with `PORT=…` if needed.

### What an auditor should notice in ~2 minutes

1. **Complete texts with sources** — open a poem; edition/rights sit beside the
   verse, not buried in a footer dump.
2. **Multilingual honesty** — filter Italian / French / Polish; Side by side
   keeps originals next to labelled English (AI translations are marked).
3. **Private shelf** — save a poem, open Saved, export IDs only; nothing leaves
   the browser as reading history.
4. **Static CSP build** — `dist/_headers` ships a hash-locked policy without
   `unsafe-inline`; smoke already asserted the artifact.

Publishing the same `dist/` tree: [HOSTING.md](HOSTING.md). Walkthrough:
[TOUR.md](TOUR.md).
