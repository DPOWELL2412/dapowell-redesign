# Deliverable 5: copy changes

This list covers every copy item changed, reordered, or dropped in `redesign-prototype/` compared with `README.md` Section 8 and the updated (not live) site in `updated-site-not-live/`. Facts and numbers are unchanged.

## Scope

The prototype is now the full static site:

- `/`
- `/work/`
- `/work/planning/`
- `/work/adoption/`
- `/work/zero-to-one/`
- `/work/ai-in-regulated-orgs/`
- `/system/`
- `/cv/`
- `/cv.pdf`, rebuilt from `cv-print.html` with `build-cv-pdf.mjs`. It uses Newsreader and DM Mono on the paper background, and the same content and job titles as `/cv/`. `Daniel-Powell-CV.pdf` was not modified.

## Shared changes

- Year ranges and dates use "to" instead of an en dash.
- Contact labels are "Email me", "Download CV", and "LinkedIn". The updated site used "LinkedIn ↗".
- Closing line is the full approved sentence: "Want to compare notes on running design at scale? Get in touch."
- Inner pages use "← Daniel Powell" as the only link back home. Case study pages also have previous and next links.
- Placeholder notes that a page was not built are gone.
- Footer line "From 0→1 to enterprise" is dropped.
- Coloured bands, italic accent words, numbered pills, and "Next story" labels from the updated site are dropped. The facts stay.

## Home

- Search description: "Case studies, method and CV" became "Case studies, method, CV" so it stays under 160 characters.
- Masthead role is "Design Operations Manager, J.P. Morgan Chase". Essex stays in the footer.
- The first-screen proof list is removed. "£160k saved in year one" now sits on the meta line: "18 years in design, 13 in Design Ops. £160k saved in year one." The on-time and approval figures stay on the case study rows.
- Case studies are a quiet index, and every title now links to its page.
- Homepage `#work` and `/work/` list the AI adoption case study first, then planning, Figma adoption, and zero to one. Rows stay numbered `01` to `04`. The Figma row metric is "£160k saved in year one". The other row metrics stay "3 months to approval", "74→92% on-time", and "30% faster onboarding".
- The Samantha Best quote now sits directly after the case studies.
- A short career list is shown directly: J.P. Morgan Chase, Pizza Hut, and BCG, with the existing Section 8 summaries. Earlier roles stay on the CV.
- The homepage disclosures for The Five Bars, the predictability and Figma tables, and Systems built are removed. Those facts stay on `/system/`, the case studies, and the CV.
- The headline is shown in full on load. The typing reveal and cursor are gone.
- Stickers, charts, hover bars, and the boxed Menu are dropped. No Section 8 home fact was dropped.

## Case studies

- Planning, adoption, zero to one, and AI keep the Section 8 titles, questions, intros, figures, and section copy.
- Previous and next links follow the new order: AI adoption, planning, Figma adoption, then zero to one.
- Planning adds one CV fact that Section 8 lists on the CV, not in the case study: the Monday.com tracker cut status reporting time by 30%.
- Zero to one adds two CV facts: 4 of 6 markets ran the cadence in full, and design review turnaround fell 15%.
- Zero to one also has a short BCG section using Section 8 systems and CV facts: 80+ offices, response −30%, 500+ operators, cost −20%, 2,000+ downloads, 100+ Figma rollout, work 25% faster, 450+ trained. The updated case study page itself is Pizza Hut only.
- Adoption keeps the champions diagram, redrawn as a thin line model.
- `/work/` is a case studies index, so that address no longer 403s.

## How I work

- The Five Bars page keeps the Section 8 copy, including "When it's missing" and "What I put in place".
- "3.5 wks" is written "3.5 weeks".
- Planning and adoption bars link to their case studies.

## CV

- Search description is shortened to stay under 160 characters: "CV of Daniel Powell, Design Operations Manager at J.P. Morgan Chase. 18 years in design, 13 in Design Ops. PDF download."
- The J.P. Morgan Chase title is "Design Operations Manager". "Studio & Tooling" is left off, because Section 4 says not to name the bank's internal business units.
- Experience, quote, side projects, skills, education, and interests otherwise follow Section 8.
- Each job now leads with the title, then the employer and dates on the next line. The wording is unchanged.
- The downloadable PDF follows that same order and the web CV job titles.
- Plannery stays "A native iPhone planner app." SwiftUI is not mentioned.

## 2 January 2027

- Case study order is now AI adoption, planning, Figma adoption, zero to one.
- The Figma row uses "£160k saved in year one".
- Homepage lower half shows the quote, then a short career list. Systems built, the results tables, and the Five Bars summary are no longer repeated on the homepage.
- CV job titles lead each role. The PDF matches the web CV.
- The homepage headline is visible immediately.
- "Download CV" is removed from the site nav. The CV page and the closing contact block still link to `cv.pdf`.
- Three case study directions are published under `/options/` for review. They do not replace the current pages.
- The real pages follow the system colour scheme, with a text toggle for light and dark. The CV PDF stays light. `/options/` is unchanged.

## Rules checked

- British English, first person
- No em dashes in visible copy
- None of: passionate, thrilled, delighted, synergy, spearheaded, leveraged, orchestrated
- J.P. Morgan Chase role uses manage / run. Kept from Section 8: BCG "Led" and "leading", and "Co-leading the Claude Code pilot"
- No SwiftUI, no phone number, no availability line
- Experience stays "18 years in design, 13 in Design Ops"
- Only quote: Samantha Best, Figma (now Sierra)
