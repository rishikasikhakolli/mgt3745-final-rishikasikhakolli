# DECISION-001: Travlr as a link, or add a "Share Trip" button

## Committed before the evidence (2026-11-17)
Default action: Keep Travlr as it is (a shared link, no accounts, no reminders) and spend December on polish.

Owner and deadline: Rishika Sikhakolli, 2026-12-07

Evidence that would change it:
- Outcome: Number of reviews real users post after the share date (2026-11-19), counted with [evals/queries/reviews-after-share.sql](../evals/queries/reviews-after-share.sql)
- Threshold: At least 6 reviews from real users by 2026-12-07. If fewer, I'll add a "share this trip" button that copies the link with a short message, so posters remind friends to check it.
- Guardrail: 0 missing or mismatched reviews when checking the feed on a second device. If this breaks, I fix it before anything else.

## Resolved beneath (2026-12-07)
Result: 7 reviews were posted after 2026-11-19 (evals/queries/reviews-after-share.sql). 4 were my own tests (ids 20–22 on 2026-11-19 during the photo build, id 26 on 2026-12-02), so **3 reviews came from real users** (ids 23–25), one from each of my 3 users (docs/FEEDBACK.md), all on the day I shared the link. That is below the threshold of 6. Leading indicator: 3 of 3 users opened the link within 24 hours. Guardrail: held. On my phone, every review shows its own photo and spot name, with 0 missing or mismatched.

Limitation: I asked each user to try Travlr once and never told them it was meant to be used again on later trips. So "no one came back" may mean they didn't know there was a reason to, rather than that they didn't want to.

Decision: **Iterate.** Users open the link and post once, but nothing brings them back. That fits the limitation above: without a prompt, people don't return. Following the rule committed on 2026-11-17, I'll add a "share this trip" button that copies the link with a short message, so posters can easily remind friends to check it and keep posting. In addition, making it obvious that this is an application to use versus a class test.

Reversal trigger: If real users post 6 or more reviews within two weeks of the button going live, with no extra reminders from me, the button did its job and Travlr stays as it is. If they still post only once, the problem isn't reminders so need to revisit with what users asked for: more than one photo per post, or trip tabs (FEATURES.md F-05, F-06).
