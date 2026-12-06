# AGENTS.md

Instructions for any AI builder working in this repository (GitHub Copilot, Claude, Google AI Studio). CLAUDE.md is the always-on rule list; this file says what each builder may and may not do here.

## Before any change
1. Read context/CLAUDE.md, then the FEATURES.md row you are working on.
2. Run `npm test` and note the result.

## Allowed
- Change app.js, index.html, and styles.css for a FEATURES.md row named in the request.
- Add or update tests in evals/, named with the row ID (for example, "F-02c: …").

## Not allowed without an ADR
- Changing where data is stored. Reviews, photos, and spot names live in D1 (docs/ADR-001.md); never move them to localStorage. (In HW5, bolt.new did exactly this.)
- Changing worker/wrangler.toml, the D1 schema, or the CORS origin in worker/src/index.js.
- Adding a dependency. Every new tool needs a TOOLS.md row first.

## Never
- Touch the live D1 database from tests. Tests use the fake database in evals/worker.test.js.
- Put a token, key, or password in any file.

## After any change
- Run `npm test`; every test must still pass.
- Say what you could not verify.
