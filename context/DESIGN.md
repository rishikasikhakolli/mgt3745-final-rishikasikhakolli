---
tokens:
  color:
    ink:     { $type: color, $value: "#1A1A1A" }
    paper:   { $type: color, $value: "#FFFFFF" }
    accent:  { $type: color, $value: "#DD2A7B" }
    warning: { $type: color, $value: "#C53030" }
  font:
    body:    { $type: fontFamily, $value: ["Roboto", "system-ui"] }
  space:
    unit:    { $type: dimension, $value: "8px" }
  radius:
    card:    { $type: dimension, $value: "8px" }
---
# Design rationale

These values come from STYLE.md, which owns Travlr's tokens; styles.css uses the same values. If one changes, all three change.

- **Ink on paper:** near-black text on a plain white page, so each travel photo is the loudest thing on the card.
- **Accent (pink):** only for buttons, selected category chips, and large headings. At 4.47:1 against white it is just under the body-text minimum, so it is never used for paragraphs (STYLE.md, Contrast).
- **Warning (red):** only for error messages, such as "Could not reach the server" or a rejected photo. Never for categories, decoration, or success messages, so red always means something went wrong.
- **Body font:** Roboto, falling back to the system font, for clean, quick reading of short reviews.
- **Space unit and card radius:** an 8px rhythm and softly rounded sections keep the page calm and casual, like a travel diary rather than a business app.
