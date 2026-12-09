# EVALS.md

## Final

### Success criteria
| Row | What must be true | Checked by | Where |
|---|---|---|---|
| F-01a | Entries come back in creation order | test | `evals/worker.test.js` "F-01a" |
| F-01b | A valid entry is stored and confirmed | test | `evals/worker.test.js` "F-01b" |
| F-01c, F-01e | Missing or whitespace-only text is rejected with a reason | test | `evals/worker.test.js` "F-01c", "F-01e" |
| F-01d | If the server can't be reached, the page says so | human | FEATURES.md Verification, "Server unreachable" (wifi-off test, 2026-12-02) |
| F-02a | Photo and spot name are saved and show on any device | test, human | `evals/worker.test.js` "F-02a" (two tests, incl. the HW4 mismatch bug); posted on laptop, checked on phone 2026-11-19 |
| F-02b | Photos are shrunk to 1000px wide before upload | human | FEATURES.md Verification, "Photo shrunk before upload" |
| F-02c | Missing spot name is rejected | test | `evals/worker.test.js` "F-02c" |
| F-02d | Non-image files are rejected | test, human | `evals/worker.test.js` "F-02d"; choosing a PDF on the live site |
| F-02e | Photos too large to store are rejected | test | `evals/worker.test.js` "F-02e" |
| F-03b, F-03d | Category is stored; invalid categories are rejected | test | `evals/worker.test.js` "F-03b", "F-03d" |

### Error-analysis log
Every failure observed during the final project, sorted by count.

| Failure (a few words) | Count | Source | Category |
|---|---|---|---|
| File pasted or saved incompletely, or in the wrong place (Worker paste cut off; test file in evals/queries/; extra brace and apostrophe in hand-built code) | 3 | me | process |
| Edited or committed to the wrong place (direct commits instead of PRs; PR #7 changed the root AGENTS.md) | 2 | me | process |
| Live site couldn't reach the Worker: CORS allowed only my old HW5 Codespace address | 1 | config | architecture |
| Browser kept the old app.js after deploy, so the new Worker rejected saves ("spot name must not be empty") | 1 | cache | deploy |
| Feed went blank with no message when the server was unreachable (F-01d) | 1 | app | error handling |
| `npx wrangler login` failed in Codespaces; `--device` worked | 1 | tool | setup |

### Evals
- **Code:** `npm test`: 11 tests, 11 passing (`evals/worker.test.js`). The tests run the real Worker against a fake database, so they never touch the live D1.
- **Judgment:** 6 questions, two graders (me and a peer), agreement 6 of 6 ([docs/JUDGMENT.md](../docs/JUDGMENT.md)). Every answer was Pass, so the set confirms the basics but is too easy to show what to improve.

### Riskiest assumption (RAT)
Friends will actually open a shared Travlr link and look at the trip cards. I'll know it's false if fewer than 2 of my 3 real users open the feed after I share it with them.

### Prediction Stake (before build, 2026-11-12)
- **Tight:** At least 2 of my 3 real users will open the Travlr link within 24 hours of my sending it.
     - Resolved 2026-11-19: 3 of 3 opened the link within 24 hours ([docs/FEEDBACK.md](../docs/FEEDBACK.md)). Held.
- **Loose:** Users will react more to the photos than to the review text.
  - Resolved 2026-12-07: Held. 2 of 3 users' comments were about photos or media ("I wish I could input all the foods in one post"; "It would be cool to add videos"), and 0 of 3 commented on the review text ([docs/FEEDBACK.md](../docs/FEEDBACK.md)).
- **Open:** At least one user will ask how to post their own trip. Resolves when I collect feedback in docs/FEEDBACK.md.
  - Resolved 2026-12-07: Did not happen. No user asked how to post their own trip; all 3 posted on their own without asking ([docs/FEEDBACK.md](../docs/FEEDBACK.md)), which suggests posting was clear enough not to need explaining.

### RAT verdict (2026-12-07)
**Held.** The riskiest assumption was that friends would actually open a shared Travlr link and look at the trip cards, and it would be false if fewer than 2 of 3 real users opened it. All 3 of 3 opened the link within 24 hours and posted a review ([docs/FEEDBACK.md](../docs/FEEDBACK.md)). The new risk is coming back: no one posted again after the first day ([docs/DECISION-001.md](../docs/DECISION-001.md)).

### Production verdict (2026-12-07)
**Ready for a small, trusted group of friends; not ready for a public launch.**

Ready because:
- All 11 code evals pass, and every Must-be row passes on the live site (FEATURES.md).
- Both judgment graders passed all 6 questions (docs/JUDGMENT.md).
- The guardrail held: 0 missing or mismatched reviews on a second device (DECISION-001).
- Error states are handled: offline, wrong file type, missing fields (F-01d, F-02d).
- It runs on free tiers well inside their limits (docs/SOURCING-AUDIT.md).

Not ready for the public because:
- There are no accounts: anyone with the link can read and post, and no one can delete a post (ADR-001, FEATURES.md Excluded).
- Everyone shares one feed, and it shows oldest first, so old test posts appear before real trips (docs/JUDGMENT.md, Notes).
- No one came back after the first day (DECISION-001), and the share button to help with that is only days old.

Before a wider release: clear out the test posts, show newest first or add trip tabs (F-05), and add a way to delete your own post.

## HW5 History

Kept as written in HW5. Links in this section refer to files in the HW5 repository (https://github.com/rishikasikhakolli/mgt3745-hw5); files with the same names in this repository (docs/JUDGMENT.md, evals/worker.test.js) are the final project's versions.

The verification table from HW3, grown up. Five sections, in this order.

The first two are written and committed BEFORE any tool sees the spec.

## 1. RAT statement
<!-- One sentence. The assumption that, if false, makes this build pointless,
     and what would show it is false. -->
The riskiest assumption is that bolt.new will save the category through my Worker/D1 backend instead of faking it in the browser; I'll know this is false if the category disappears on reload, or if bolt's code stores it somewhere other than the Worker.

## 2. Prediction Stake (before build, 09/29/26 @ 6 PM)
<!-- At least one of each. Never edit the prediction text; add resolutions below it. -->
- **Tight:** At least 3 of 7 EARS rows will pass on the tool's first output.
  - Resolved 2026-09-29: 5 of 7.
- **Loose:** bolt will follow STYLE.md tokens better than AI Studio.
  - Resolved 2026-09-29: bolt matched 7 of 8 STYLE.md tokens exactly while AI Studio renamed them and matched only 4.
- **Open:** The tool will introduce a dependency I did not ask for. Resolves when I read package.json.
  - Resolved 2026-09-29: False. No dependency added — bolt's export used only vanilla DOM APIs (fetch, FileReader, querySelectorAll), package.json unchanged.

## 3. Success criteria
| EARS row (feature) | Checked by | Where |
|---|---|---|
| WHEN a review is saved, THE SYSTEM SHALL prompt the user to select a category from {Food, Landmark, Views, Activity}. | human | [Category Selection](https://github.com/rishikasikhakolli/mgt3745-hw5/blob/main/docs/CategorySelection.md) |
| THE SYSTEM SHALL store the selected category with its entry and display it on the review card. | test | [`evals/worker.test.js#L40`](../evals/worker.test.js#L40) |
| WHEN the user selects a filter, THE SYSTEM SHALL display only entries matching that category. | human | [Category Selection](https://github.com/rishikasikhakolli/mgt3745-hw5/blob/main/docs/CategorySelection.md) |
| IF the category is missing or outside the allowed set, THEN THE SYSTEM SHALL reject it with a 400 naming the allowed categories. | test | [`evals/worker.test.js#L54`](../evals/worker.test.js#L54) |
| WHEN no filter is selected, THE SYSTEM SHALL display entries from all categories. | judgment | docs/JUDGMENT.md #10 |

## 4. Error-analysis log
<!-- Every failure observed, a few words each, counted, sorted by count. -->
| Failure (a few words) | Count | Source | Category |
|---|---|---|---|
| Post-save modal for category couldn't work once category needed same-request validation | 1 | AI Studio | architecture |
| Discarded Worker/D1 persistence, rebuilt entirely in localStorage | 1 | bolt | architecture |
| Renamed all STYLE.md tokens, matched only 4 of 8 values | 1 | AI Studio | STYLE |
| App's real styles.css tokens (blue primary, system fonts) don't match STYLE.md's documented tokens (pink, Roboto) — pre-existing, surfaced by judgment eval | 1 | app | STYLE |
| "Only 3 files changed" isn't literally true once worker.js/schema.sql are required for a delegated feature | 1 | rubric wording | scope |

## 5. Evals
- **Code:** `npm test` with `API=https://mgt3745-hw4.travlr.workers.dev`; 6 tests, 6 passing. Screenshot in README.
- **Judgment:** docs/JUDGMENT.md, 10 questions, two graders, agreement 90%.

## Verification table (carried from HW4)
<!-- Paste your HW4 verification table here; it is the ancestor of section 3. -->
| Statement | HW3 verdict | HW4 verdict | Reason |
|---|---|---|---|
| Return entries in order | PASS | PASS | |
| Store valid entry | PASS | PASS | |
| Reject missing text | PASS | PASS | |
| Survive cleared cache | CANNOT TEST YET | PASS | Loaded the page from a private window with no local data and the review text loaded from D1 via the Worker, not localStorage. |
| Server unreachable | | CANNOT TEST YET | I don't yet have a reliable way to simulate a true network outage from inside Codespaces. |
| Server returns 500 | | PASS | Temporarily removed the D1 binding from wrangler.toml and redeployed, confirming the Worker's catch block returns a 500 with a readable error message instead of crashing silently. |
| Second client writes to the same table | | DEFERRED | ADR-002 says so |
