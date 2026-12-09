# Self-Review

| Criterion | Evidence (link) | What I would improve |
|---|---|---|
| Specification | [PROJECT.md](../context/PROJECT.md), [USERS.md](../context/USERS.md), [FEATURES.md](../context/FEATURES.md) | Write the F-02 (photo) EARS rows *before* the build, not after. Several rows are checked only by hand (F-01d, F-02b, F-09), so a few browser tests would make them repeatable. |
| Architecture | [ADR-001](ADR-001.md), [ARCHITECTURE.md](../context/ARCHITECTURE.md), [SOURCING-AUDIT.md](SOURCING-AUDIT.md) | Photos are stored as text inside D1 rows, which works at class scale so R2 is the named next step. There are no accounts, so anyone with the link can post and no one can delete a post. |
| Implementation | Photo build: [01835f3](https://github.com/rishikasikhakolli/mgt3745-final-rishikasikhakolli/commit/01835f3), F-01d: [DDR-012](DDR-012.md), Share button: [PR #10](https://github.com/rishikasikhakolli/mgt3745-final-rishikasikhakolli/pull/10) | The feed still shows oldest first, so old test posts appear before real trips. |
| Delegation | [DDR-LOG.md](DDR-LOG.md) (DDR-001 to DDR-019), [AGENTS.md](../context/AGENTS.md), [TOOLS.md](../context/TOOLS.md) | Got better at writing DDRs throughout the semester. Some were written after by accident. |
| Verification | `npm test`: 11 of 11 ([evals/worker.test.js](../evals/worker.test.js)), [JUDGMENT.md](JUDGMENT.md), [DECISION-001](DECISION-001.md), [FEATURES.md](../context/FEATURES.md) | Questions could have been too simple. |
| Communication | [README.md](../README.md), [AUDIT.md](AUDIT.md), [DEPLOY.md](DEPLOY.md) | Some fixes went straight to main instead of through PRs by accident. |
| Craft | Live site: https://rishikasikhakolli.github.io/mgt3745-final-rishikasikhakolli/, [DESIGN.md](../context/DESIGN.md), [STYLE.md](../context/STYLE.md) | A friend opening the link lands on the posting form, not the trip. I'd show the feed first for visitors, and give old reviews a clearer look. |

***What the evidence supports:** problem-solution fit, not product-market fit. All 3 of 3 real users opened the link and posted, and 1 said they'd be very disappointed to lose it (FEEDBACK.md), but no one came back after the first day (DECISION-001), and three users is too few to claim more.*

## Homogenization Check
- I travel often, text scattered photos to friends, and forget details because nothing was written down. An AI could write a generic travel app, but not this reason for one.
- I reframed the problem from "a less judgmental social platform" to "quick, low-pressure recording that friends can follow," and when offered a technical RAT or a user one, I chose the user one.
- Three people I know opened the link and posted Amsterdam canals, a Harry Styles concert at MSG, and a San Francisco food stop. Their quotes came from them.
- I kept bolt.new on Hold because it replaced my backend in HW5, and chose AI Studio for edits because it didn't.
- I picked out which reviews were my own tests, added the limitation that I never told users to come back, and reported the result honestly (3 vs 6) instead of asking friends to post more to hit the threshold.
- The judgment eval wasn't graded by Claude, which that helped build the app.
- I typed the offline-message fix myself as the hand-built row.
