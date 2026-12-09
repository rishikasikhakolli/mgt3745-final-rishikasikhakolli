# Travlr

**One sentence:** Travlr lets casual travelers post a photo, the spot's name, and a short review so friends can follow their trip without the pressure of your average social media application.

**Deployed:** [Travlr URL](https://rishikasikhakolli.github.io/mgt3745-final-rishikasikhakolli/) · [Worker API](https://mgt3745-hw4.travlr.workers.dev/entries)

**Status:** Working. Reviews, photos, and spot names save to the server and show on any device. Older reviews (before 2026-11-19) show without photos because those were only stored in the original browser.

**Hours spent:** ~26 on the final repo (as of 2026-12-09), plus earlier work on this problem in HW1–HW5 (~45 hours)

## See It Work

![The product in use](docs/img/see-it-work.gif)

## Who It Is For

Casual travelers who take lots of photos and want a quick, low-pressure way to share highlights with friends. Today they text scattered photos or skip posting because social media feels too formal or judged, and they forget details because nothing was recorded. See [context/USERS.md](context/USERS.md).

## Run It

```bash
npm install
npm test                       # code evals in evals/
npx wrangler login --device    # sign in to Cloudflare (works in Codespaces)
npx wrangler dev               # runs the Worker locally
```

## The Record

| Artifact | Link |
|---|---|
| Problem and success measures | [context/PROJECT.md](context/PROJECT.md) |
| Users and jobs | [context/USERS.md](context/USERS.md) |
| Features (EARS rows) | [context/FEATURES.md](context/FEATURES.md) |
| Architecture and ADRs | [context/ARCHITECTURE.md](context/ARCHITECTURE.md), [docs/ADR-001.md](docs/ADR-001.md) |
| Evals, RAT, Stakes, production verdict | [context/EVALS.md](context/EVALS.md) |
| Delegation log | [docs/DDR-LOG.md](docs/DDR-LOG.md) |
| Decision memo | [docs/DECISION-001.md](docs/DECISION-001.md) |
| Real-user feedback | [docs/FEEDBACK.md](docs/FEEDBACK.md) |
| Scaffold audits | [docs/AUDIT.md](docs/AUDIT.md) |
| Sourcing audit | [docs/SOURCING-AUDIT.md](docs/SOURCING-AUDIT.md) |
| Tools and Trust Boundary | [context/TOOLS.md](context/TOOLS.md) |
| Deployment notes | [docs/DEPLOY.md](docs/DEPLOY.md) |
| Self-review with Homogenization Check | [docs/SELF-REVIEW.md](docs/SELF-REVIEW.md) |
| Judgment eval | [docs/JUDGMENT.md](docs/JUDGMENT.md) |
| Code evals and decision metric | [evals/worker.test.js](evals/worker.test.js), [evals/queries/reviews-after-share.sql](evals/queries/reviews-after-share.sql) |
| Worker (backend) | [worker/](worker/) |
| Agent pointer files | [AGENTS.md](AGENTS.md), [.github/copilot-instructions.md](.github/copilot-instructions.md) |
| Prompt file used (Audit 1, DDR-001) | [.github/prompts/audit.prompt.md](.github/prompts/audit.prompt.md) |
| Pull request template | [.github/pull_request_template.md](.github/pull_request_template.md) |

## AI Use

Claude (Claude Opus 5.5) helped draft most of the documentation (ADR-001, the Audit 1 findings, the HW7 sourcing audit rows, FEATURES.md, USERS.md, ARCHITECTURE.md, DESIGN.md, EVALS.md, DEPLOY.md, and the self-review) and wrote the photo build, the code evals, and the share button. GitHub Copilot ran the /audit prompt file for Audit 1. I hand-built the offline message (F-01d), recruited and observed the real users, made every decision (the reframe, the RAT, the Gate, the rings, the DECISION-001 call), ran every command and deploy myself, and tested everything on the live site. A peer, not an AI, was the second judgment grader. Each use is logged with its verification in [docs/DDR-LOG.md](docs/DDR-LOG.md).
