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

1. Quiet name and role, then inline text links
2. Living headline, intro, experience, and three short proof lines
3. Case studies as a quiet index
4. Expandable Five Bars
5. Expandable predictability and Figma figures, plus scale
6. Expandable systems built
7. Expandable career
8. Samantha Best quote
9. Full closing line and contact links

Why: the first screen stays calm and scannable. Longer proof sits behind native disclosures, in the same spirit as a quiet personal site. The disclosures work with JavaScript disabled.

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

- Masthead role line is "Design Operations Manager, J.P. Morgan Chase". The updated site used "Design Operations Manager · Essex, UK". Essex remains in the footer.
- Experience line "18 years in design, 13 in Design Ops." sits under the intro.
- First-screen proof lines are shortened for scanning: "£160k saved in year one", "74 to 92% on-time milestones", and "3 months to AI tool approval". The fuller Section 8 wording stays in the case studies and disclosures: Figma rollout to 1,500+ people, on-time milestones across 4 programmes, Q1 to Q3 2024, and 3 months from first request to approval, for every designer.
- Year ranges use "to" instead of an en dash.
- Case studies are a quiet index. Each item keeps the title, client, theme, result, and question. The adoption title is the working link. The other three titles stay visible, with the live route noted.
- The Five Bars, predictability and Figma figures, systems built, and career sit in native `<details>` disclosures. The summary lines are "Expand and read The Five Bars", "Expand and read predictability and Figma figures", "Expand and read systems built, 2013 to now", and "Expand and read the career".
- Predictability remains a semantic table, without boxed borders. The note says the on-time and forecast figures start from Q1 2024.
- Career is a quiet list rather than a hover ledger. Every summary stays in the disclosure.
- VS Code + GitHub Copilot label is "every designer uses both".
- Closing line is the full approved sentence: "Want to compare notes on running design at scale? Get in touch."
- Contact labels are "Email me", "Download CV", and "LinkedIn".
- The headline reveals once on load. There is no replay control.

## Home: dropped

These items are interface or decoration on the updated site, not Section 8 facts:

- Stickers, "Stick a fact", and the fake Daniel / You cursors
- Bento tile labels and the 1,500-dot chart
- Predictability Q1 / Q3 toggle and decorative bars
- Systems built hover/tap bars
- Career hover gating
- Footer line "From 0→1 to enterprise"
- Header pills, and the later boxed Menu button
- Numbered section badges and heavy rules from the first prototype pass
- Umami event attributes

No Section 8 home fact was dropped.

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
- Back link reads "← Daniel Powell" and returns to the prototype home page. The nav keeps Case studies, Download CV, and Email me, without a second Home link.
- The three figures sit unboxed, with the Section 8 labels "Usage, year one", "Onboarding time and cost", and "Support tickets".
- The champions model is a thin vertical line diagram: Self-serve docs and playbook, 80 Champions across 5 regions, 1,500+ users supported in local time zones.
- "Next story" to `/work/zero-to-one/` is omitted, because that page is not in this prototype.

## Adoption case study: dropped

- Coloured story band, italic accent on "use it", and "LinkedIn ↗"
- Next-story pager
- Boxed diagram frames and numbered section badges from the first prototype pass

## Rules checked in the prototype copy

- British English, first person
- No em dashes in visible copy
- None of: passionate, thrilled, delighted, synergy, spearheaded, leveraged, orchestrated
- J.P. Morgan Chase role uses manage / run. The only "leading" lines kept from Section 8 are the BCG career summary and "Co-leading the Claude Code pilot"
- No SwiftUI, no phone number, no availability line
- Experience stays "18 years in design, 13 in Design Ops"
