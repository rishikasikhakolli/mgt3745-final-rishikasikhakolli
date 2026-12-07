# FEATURES.md

## Features

| ID | Feature | Kano | Status |
|---|---|---|---|
| F-01 | Text reviews | Must-be | Built (HW3), server-backed (HW4) |
| F-02 | Photos and spot names saved on the server | Must-be | Built 2026-11-19 (ADR-001) |
| F-03 | Category-Based Ranking | Must-be | Built (HW5) |
| F-04 | Sharing by link | Performance | Built: the live URL is the shared feed |
| F-05 | Trip tabs (see one trip at a time) | Performance | Deferred |
| F-06 | More than one photo, or videos, per post | Attractive | Deferred: asked for by 2 of 3 users (docs/FEEDBACK.md) |
| F-07 | "Traveled with" | Attractive | Not yet built |
| F-08 | In-App Photo Editing | Indifferent | Not yet built |
| F-09 | "Share this trip" button | Performance | Built 2026-12-07 (DECISION-001: iterate) |

## Excluded
- Trip booking
- In-app chat or messaging
- User accounts or login (ADR-001: anyone with the link can post)
- Likes, followers, or public profiles (PROJECT.md reframe)

## Acceptance criteria (EARS)
- F-01a: THE SYSTEM SHALL return all entries in creation order.
- F-01b: WHEN a valid entry is submitted, THE SYSTEM SHALL store it and confirm.
- F-01c: IF the entry text is missing, THEN THE SYSTEM SHALL reject it and say why.
- F-01d: IF the server cannot be reached, THEN THE SYSTEM SHALL tell the user on the page.
- F-01e: IF the entry text is empty or contains only whitespace, THEN THE SYSTEM SHALL reject it and say why.

*Final project: photos and spot names (ADR-001)*
- F-02a: WHEN a review is saved, THE SYSTEM SHALL store its photo and spot name on the server so they show on any device.
- F-02b: WHEN a photo is chosen, THE SYSTEM SHALL shrink it to at most 1000 pixels wide before upload.
- F-02c: IF the spot name is missing, THEN THE SYSTEM SHALL reject the review and say why.
- F-02d: IF the chosen file is not an image, THEN THE SYSTEM SHALL reject it and say "Please select a valid image file."
- F-02e: IF the photo is too large to store, THEN THE SYSTEM SHALL reject it and ask for a smaller image.


*Final project: share button (DECISION-001)*
- F-09a: WHEN the user taps "Share this trip" on a phone, THE SYSTEM SHALL open the phone's share menu with a short message and the site link.
- F-09b: WHEN the user clicks "Share this trip" on a computer, THE SYSTEM SHALL copy the message and link and confirm "Link copied!"
- F-09c: IF the link cannot be shared or copied, THEN THE SYSTEM SHALL show the link so the user can copy it by hand.

*HW5 — Category-Based Ranking, delegated to bolt.new*
- F-03a: WHEN a review is saved, THE SYSTEM SHALL prompt the user to select a category from {Food, Landmark, Views, Activity}.
- F-03b: THE SYSTEM SHALL store the selected category with its entry and display it on the review card.
- F-03c: WHEN the user selects a filter, THE SYSTEM SHALL display only entries matching that category.
- F-03d: IF the category is missing or outside the allowed set, THEN THE SYSTEM SHALL reject it naming the allowed categories.
- F-03e: WHEN no filter is selected, THE SYSTEM SHALL display entries from all categories.

## Verification

| Statement | HW3 verdict | HW4 verdict | HW5 verdict | Reason | Final Verdict | 
|---|---|---|---|---|---|
| Return entries in order | PASS | PASS | PASS | |
| Store valid entry | PASS | PASS | PASS | |
| Reject missing text | PASS | PASS | PASS | |
| Survive cleared cache | CANNOT TEST YET | PASS | PASS | Loaded the page from a private window with no local data and the review text loaded from D1 via the Worker, not localStorage. |
| Server unreachable | CANNOT TEST YET | | | With wifi off, saving shows "Could not reach the server. Please try again." If the connection drops after the page loads, reloading the feed now shows "Could not reach the server. Check your internet connection." instead of a blank list (hand-built, DDR-012). | PASS, 2026-12-02 |
| Server returns 500 | | PASS | PASS | Temporarily removed the D1 binding from wrangler.toml and redeployed, confirming the Worker's catch block returns a 500 with a readable error message instead of crashing silently. |
| Second client writes to the same table | | DEFERRED | DEFERRED | ADR-002 says so |
| Category prompt appears before save completes | | | PASS | Verified in live server |
| Category saved and displayed on card | | | PASS | Verified in live server |
| Filter narrows the list correctly | | | PASS | Verified in live server |
| Invalid/missing category rejected with 400 | | | PASS | Verified via curl and evals/worker.test.js's "IF the category is missing or outside the allowed set..." test, both confirming a 400 naming the allowed categories. |
| Photo and spot name show on any device | | | | Posted on my laptop; the photo and spot name showed on my phone. | PASS, 2026-11-19 |
| Photo shrunk before upload | | | | In a browser test before deploying, a 3000x2000 photo was saved at 1000x667 (DDR-008). | PASS, 2026-11-19 |
| Missing spot name rejected | | | | Worker returns 400 "spot name must not be empty." | PASS, 2026-11-19 |
| Non-image file rejected | | | | Choosing a PDF shows "Please select a valid image file." | PASS, 2026-11-19 |
| Too-large photo rejected | | | | In a Worker test before deploying, a photo over the size limit returned 400 (DDR-008). | PASS, 2026-11-19 |
| Share button copies link on a computer | | | | Clicked "Share this trip" on the live site on my laptop and "Link copied!" appeared and the pasted text had the message and link (F-09b). | PASS, 2026-12-07 |
| Share button opens share menu on a phone | | | | Tapped "Share this trip" on the live site on my phone and the share menu opened with the message and link (F-09a). | PASS, 2026-12-07 |
