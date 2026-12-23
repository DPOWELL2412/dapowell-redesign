# Deliverable 5: copy changes

This list covers every copy item changed, reordered, or dropped in `redesign-prototype/` compared with `README.md` Section 8 and the updated (not live) site in `updated-site-not-live/`. Facts and numbers are unchanged. The prototype builds the home page and the adoption case study only.

## Scope of this prototype

- Built: `/` and `/work/adoption/`.
- Noted, not built: `/work/planning/`, `/work/zero-to-one/`, `/work/ai-in-regulated-orgs/`, `/system/`, `/cv/`.
- Download CV points at `cv.pdf` in this folder, copied from `Daniel-Powell-CV.pdf` so the prototype works as static files. The source PDF was not modified.
- `/cv/` as an HTML page is not in this prototype. The CV remains available as a PDF download, which Section 4 requires.

## Home: structure and order

Section 8 lists home copy as title, description, headline, intro, case study cards, scale, predictability, Figma adoption, systems built, career, quote, and closing line. The updated home page order is hero, case studies, scale, predictability, systems, adoption, contact, quote, career.

The prototype order is:

1. Masthead
2. Headline, intro, three proof rows, primary links
3. Four case studies as a numbered contents list
4. How I work: The Five Bars (summary)
5. Predictability and Figma adoption as tables, plus scale facts
6. Systems built, grouped by employer
7. Career ledger table
8. Samantha Best quote
9. Full closing line and contact links

Why: Direction A leads with results, then the work, then the method. Career now sits with the rest of the proof, before the quote and close.

## Home: kept as written

- Browser title
- Search description, with one cut: "Case studies, method and CV" became "Case studies, method, CV" so the description stays under 160 characters
- Headline: I build the systems large design teams run on.
- Intro: Planning, tooling and AI adoption for design teams, from digital ventures to global banks. Now at J.P. Morgan Chase. Graphic designer by training.
- All four case study clients, themes, numbers, titles, and questions
- Scale facts: 6 markets (Pizza Hut), 80+ offices (BCG), 450+ trained (BCG), 1,500+ people (J.P. Morgan Chase)
- Predictability figures: 74% to 92%, up to 25% to ±4%, 18% to under 5%
- Figma adoption figures: +75%, −50%, −40%, with 80 champions
- Systems built items and figures, except the one shortened label noted below
- Career employers, scales, roles, and summaries
- Quote: "One of the most effective partners I've worked with." Samantha Best, Figma (now Sierra)
- Contact email, LinkedIn URL, and CV download

## Home: changed

- Masthead role line is now "Design Operations Manager, J.P. Morgan Chase". The updated site used "Design Operations Manager · Essex, UK". Essex remains in the footer. The employer is named in full, as Section 4 requires.
- Experience line "18 years in design, 13 in Design Ops." is on the home page under the intro. The updated site showed it as a hero pill. The wording is the Section 4 form.
- Year ranges use "to" instead of an en dash: "2013 to now", "2022 to now", "2021 to 2022", "2013 to 2021", "2012 to 2013", "2008 to 2012". Abbreviated years "2021 – 22" and "2013 – 21" are written in full.
- Predictability is a table with From and To columns, captioned "Predictability across 4 programmes, Q1 to Q3 2024". The updated chart note said "where it started in Q1". The prototype note says the on-time and forecast figures start from Q1 2024, which fixes the Section 7 loose end.
- Figma adoption is a table, not a three-slide pager.
- Scale facts are a plain list. The 1,500-dot chart and its radio controls are gone.
- Case studies are a numbered contents list. "Read the story →" is dropped. The adoption title is the working link. The other three titles stay visible, with the live route noted, because those pages are not in this prototype.
- "How I work: The Five Bars" is a short ruled summary on the home page, drawn from the `/system/` copy in Section 8. Each bar keeps its name, one-line definition, and one result. The full method page is linked as route `/system/` and is not built here.
- VS Code + GitHub Copilot label is now "every designer uses both". The Section 8 / updated-site label "every designer in the function uses both" was the long pop-up string flagged in Section 7. The fact is the same.
- Closing line is the full approved sentence: "Want to compare notes on running design at scale? Get in touch." The updated home contact tile stopped at "Want to compare notes on running design at scale?"
- Contact labels are "Email me", "Download CV", and "LinkedIn". The updated site used "LinkedIn ↗".
- Primary links sit with the first-screen proof, and again at the close.

## Home: dropped

These items are interface or decoration on the updated site, not Section 8 facts:

- Stickers, "Stick a fact", "Click anywhere to stick a fact", "Tap to stick a fact", and the fake Daniel / You cursors
- Bento tile labels such as "0→1 to enterprise" and "1 dot = 1 market, office, person or user"
- Predictability Q1 2024 / Q3 2024 toggle, bars, and the large swapping numeral
- Systems built hover/tap bars, legend, and "Hover a bar for what it was and what it changed."
- Career "Hover a row" / "Tap a row" gating. Every career summary is visible in the table.
- Footer line "From 0→1 to enterprise"
- Header pills Work, How I work, CV, Email me, replaced by the Direction A Menu and in-page links
- Umami event attributes (analytics is not installed)

No Section 8 home fact was dropped. Hover-only and tap-only detail is now ordinary HTML.

## Adoption case study: kept as written

- Browser title
- Search description
- Title: Rolling Figma out to 1,500+ people, and getting them to use it
- Question, intro, and the three headline figures +75%, −50%, −40%
- Metadata: Adoption · Tooling · Measurement
- Complexity, What I did, The system, What changed, Outcome, including every sentence and number
- Samantha Best quote
- Closing line and the three contact links

## Adoption case study: changed

- "J.P. Morgan Chase · 2022 – now" is now "J.P. Morgan Chase · 2022 to now".
- Back link reads "Back to home" and returns to the prototype home page. The updated site used "← Work" to `/#work`.
- The three figures are a ruled strip with the Section 8 labels "Usage, year one", "Onboarding time and cost", and "Support tickets".
- A generic champions-model diagram is added: Self-serve docs and playbook, 80 Champions across 5 regions, 1,500+ users supported in local time zones. It uses only Section 8 facts. It is not a bank screenshot.
- "Next story" to `/work/zero-to-one/` is omitted, because that page is not in this prototype. The home contents list still names that case study and its route.

## Adoption case study: dropped

- Coloured story band, italic accent on "use it", and "LinkedIn ↗"
- Next-story pager

## Rules checked in the prototype copy

- British English, first person
- No em dashes in visible copy
- None of: passionate, thrilled, delighted, synergy, spearheaded, leveraged, orchestrated
- J.P. Morgan Chase role uses manage / run. The only "leading" lines kept from Section 8 are the BCG career summary and "Co-leading the Claude Code pilot"
- No SwiftUI, no phone number, no availability line
- Experience stays "18 years in design, 13 in Design Ops"
