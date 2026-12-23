# dapowell.co.uk: brief for a blank-canvas redesign

A design brief for my portfolio site, prepared December 2026. This page has everything you need. The folders hold the site code, screenshots and CV PDF.

---

## 1. What Dan wants from you

Look at the site with fresh eyes and show what it could be. Treat the design as a blank canvas: layout, structure, navigation, type, colour, imagery and interactions are all open. The facts are not (section 4).

Please return:

1. **A short, honest critique** of the site today. What would a Head of Design remember after 30 seconds?
2. **Two or three different directions.** Each needs a one-line idea, the page structure, type, colour, and the home page's first screen. Make them properly different, not one layout in three colours.
3. **One recommendation**, with the trade-offs.
4. **A working home page** for the recommended direction, plus one case study in the same style. Build them as plain HTML, CSS and JavaScript, for phone first.
5. **A list of anything you changed or dropped** from the current copy, and why.

Don't publish or upload anything. Dan approves first.

## 2. Who it's for

- **Dan:** Design Operations Manager at J.P. Morgan Chase, based in Essex, UK. He trained as a graphic designer. 18 years in design, 13 of them in Design Ops.
- **Readers:** Heads of Design, VPs of Design and other senior design people.
- **Job of the site:** show that he builds the systems large design teams run on, with proof, and make it easy to email him, download the CV or connect on LinkedIn.
- **Tone:** low-key and confident. No availability line.

## 3. The site today

![Current home page](screenshots/live-home-desktop.png)

- **Address:** https://dapowell.co.uk
- **Pages:** `/`, `/system/` (his five-part method), `/cv/`, and four case studies: `/work/planning/`, `/work/adoption/`, `/work/zero-to-one/`, `/work/ai-in-regulated-orgs/`. Also `/cv.pdf`.
- **Two versions exist.** The live site is the older one. An updated version is finished but not uploaded. Section 8 has the updated copy, so use that and not the live wording.
- **Current look:** near-black background, rounded colour tiles in a bento grid, very large light numerals, monospaced capital labels in pills, stickers on the hero that visitors can add to, and small interactive charts.
- **Colours:** ink `#1D1D1B`, paper `#EAE4DA`, orange `#ED773C`, mustard `#EAC119`, lavender `#808BC5`, sky `#9ED6DF`, green `#245E55`, pink `#EAA7C7`, red `#C63F3E`.
- **Type:** Inter Tight, Instrument Serif italic for one accent word, JetBrains Mono for labels.
- **Hosting:** Fasthosts (Apache), uploaded by FTP. It has to run as static files, with no server code or database.

## 4. Rules that don't change

**Facts**

- Use only the facts and numbers in section 8. Don't invent, round up or combine figures. If something is missing, leave a marked gap and ask.
- Don't invent quotes, logos, clients or testimonials. There is one real quote.
- Experience is "18 years in design, 13 in Design Ops".

**Role and employer**

- For the J.P. Morgan Chase role, use "manage" or "run", never "lead" or "led". The one exception is "Co-leading the Claude Code pilot".
- Write "J.P. Morgan Chase" in full as the employer. "The bank" is fine in running text.
- Don't name the bank's internal platforms or business units. Say "the bank's internal developer platform".
- Don't use the bank's logo or brand styling.
- Use only the J.P. Morgan Chase details in section 8. Don't add to them.

**Voice**

- British English, first person, plain and short. No hype, no em dashes.
- Never use "passionate", "thrilled", "delighted" or "synergy".
- Write "Design Ops" in labels. Case study titles can keep "design operations".
- Don't mention SwiftUI.

**Privacy**

- No phone number anywhere, including the PDF.

**Must keep, in any form you like**

- All four case studies, the CV with a PDF download, email and LinkedIn links.
- The existing page addresses, or redirects from them.
- Contrast of at least 4.5:1 for text, keyboard access, visible focus, and reduced motion respected.

## 5. Dan's decisions so far

| Topic | Decision |
| --- | --- |
| Closing line | Stays "Want to compare notes on running design at scale? Get in touch." |
| Experience | 18 years in design, 13 in Design Ops |
| Contact email | powell.daniel@icloud.com for now. |
| Analytics | Umami Cloud, free plan. Not installed: it needs his website ID |

**Still open**

- **Typeface.** Three options were mocked up (section 7). He hasn't picked one, and you're free to propose others.
- **Figma result on the CV.** The CV bullet leaves out "+75% usage in year one". Claude recommends putting it back.

## 6. What Dan shared, and what we took from it

### The Trillion-Dollar Design Bet (report)

https://businessvalueofdesign.org/report.pdf
Benedict Sheppard, December 2026. An independent report on what design is worth to large companies.

- Around 40 of the world's 100 largest companies had a senior design leader in 2021. By 2026 it was around 24.
- One reason it gives: design's value was real but rarely put into numbers, so it was judged on cost.
- It wants design measured as strictly as revenue and cost, and AI judged on outcomes, not on how many tools were rolled out.
- It asks design leaders to set the quality bar and tell an AI draft from finished work.

**For this site:** lead with results in time and money. Show judgement, not tool lists. Don't quote the report's market figures on a personal site.

### How to Stop Your Website Looking Like AI Slop (article on X)

https://x.com/tobiadonadon_/status/2134770918245212185
Tobi (@tobiadonadon_), 20 December 2026. The author is promoting a free font-picking skill: https://www.tobiadonadon.com/projects/construct/material/skills/type

- Signs of a default AI-made site: Inter everywhere, one coloured italic word in the headline, tiny spaced-out capitals above each section, and pale grey text.
- **Dan's site has the first three.** This is the strongest reason to rethink the look.
- His test: swap your headline into Inter. If it looks the same, your font isn't doing anything.
- Useful basics: 16 to 18px body text, lines under 75 characters, a small set of sizes on one ratio, tighter spacing only on large type, real italics, aligned figures, and no single words left on a last line.
- He suggests avoiding Inter, Roboto, Open Sans, Lato, Poppins, Montserrat, Fraunces, Space Grotesk and Bricolage Grotesque.

### Instagram reel on SEO and AI search

https://www.instagram.com/reel/Dg1FvVXI16r/
niki.aroca, 11 December 2026. Dan found it interesting on SEO and on getting cited by AI search.

- **Not reviewed.** Instagram hides it without a sign-in, so nothing here comes from it. The caption asks people to comment for a direct message. If you can watch it, check its advice against Google's guide below.

### Google's guide to AI search (found while checking the reel)

https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

- Google's AI results use its normal search systems, so ordinary good SEO is what counts.
- It favours first-hand experience and original views over generic tips.
- It says llms.txt files, special AI markup and chopping content into chunks aren't needed for Google.

**For this site:** Dan's real case studies are the asset. Clear pages with a real point of view matter more than tricks.

## 7. Recommendations

These are Claude's suggestions, not Dan's instructions. Challenge them.

**Design**

1. **Give it a look only Dan could own.** Good raw material: he's a trained graphic designer (grid, baseline, rhythm), he builds systems, and he DJs.
2. **Choose type for a reason.** Mocked up so far: Familjen Grotesk (closest to today), Sofia Sans Condensed (Claude's pick, because big bold numbers suit a results-led site) and Literata (calm and editorial, but the numbers lose impact).
3. **Drop the AI-made signs:** the coloured italic word, the spaced-out capitals, and possibly the bento grid, which is now common too.
4. **Question the interactions.** The stickers and "systems built" bars are fun. Do they help a busy reader, or hide the proof behind a hover?

**Content**

5. **Put the strongest proof first:** £160k saved, 74→92% milestones on time, AI tools approved in 3 months.
6. **Show the work.** The site is nearly all text and numbers. Diagrams of the planning rhythm, champions network or operating model would help. Redraw them generically and never use internal bank screenshots.
7. **Write one useful article,** such as "How do you get designers to adopt a new tool?", using general lessons only.

**Being found**

8. Add the site to Google Search Console and Bing Webmaster Tools, and submit the sitemap.
9. Link to it from LinkedIn and the Design Ops Desk listing.
10. Keep what works: one main heading per page, question-style intros, descriptions under 160 characters, structured data and a sitemap.

**Known loose ends in the updated version**

- The home chart note says "where it started in Q1". It should say Q1 2024.
- The label "VS Code + GitHub Copilot · every designer in the function uses both" is too long for its pop-up.
- The share image says "I build the systems design teams run on". The headline says "large design teams".
- `/work/` returns a 403 error. It should redirect to the case studies.

## 8. Approved copy and facts

This is the updated wording, not yet live. You can restructure and shorten it, but keep every fact and number as written.

### Home (`/`)

- Browser title: Daniel Powell · Design Operations Manager · design tooling and AI adoption
- Search description: Daniel Powell, Design Operations Manager at J.P. Morgan Chase. Design tooling and AI adoption. 18 years in design, 13 in Design Ops. Case studies, method and CV.

**Headline:** I build the systems large design teams run on.

**Intro:** Planning, tooling and AI adoption for design teams, from digital ventures to global banks. Now at J.P. Morgan Chase. Graphic designer by training.

**Case study cards**

| Client and theme | Number | Title | Question |
| --- | --- | --- | --- |
| J.P. Morgan Chase · Planning | 74→92% on-time milestones | Making 4 programmes predictable | How do you make delivery predictable across 4 design programmes? |
| J.P. Morgan Chase · Adoption | +75% usage, year one | Rolling Figma out to 1,500+ people, and getting them to use it | How do you get 1,500+ people to actually use Figma? |
| Pizza Hut Digital Ventures · 0→1 | 30% faster designer onboarding | Building design operations from zero | How do you set up design operations from nothing, across 6 markets? |
| J.P. Morgan Chase · AI adoption | 3 months from first request to approval, for every designer | Bringing AI tools to designers in a regulated enterprise | How do you get AI tools approved for designers in a regulated bank? |

**Scale:** 6 markets (Pizza Hut) · 80+ offices (BCG) · 450+ trained (BCG) · 1,500+ people (J.P. Morgan Chase)

**Predictability across 4 programmes, Q1 to Q3 2024:** milestones on time 74% to 92% · forecast variance up to 25% to ±4% · sprint rollover 18% to under 5%

**Figma adoption:** +75% usage in the first year · −50% onboarding time and cost · −40% support tickets, with 80 champions

**Systems built, 2013 to now**

- **BCG:** Request intake and training programme (London Visual Services); Central in-house design team (80+ offices · response −30%); Outsourced production model (500+ operators · cost −20%); Design request app (2,000+ downloads); Figma rollout (100+ people · work 25% faster); Events design system (turnaround −15%); Workshops and training (450+ trained)
- **Pizza Hut:** One operating model (6 markets); Critiques, health checks, retros (4 of 6 markets in full); Figma, zeroheight, Jira as one (single source of truth); Figma-to-Jira handoff (build from approved designs)
- **J.P. Morgan Chase:** Figma rollout (1,500+ people · +75% usage); Champions network (80 people · 5 regions); One planning rhythm (74% → 92% on time); Dependency mapping, risk triggers (3.5 weeks earlier); Definition of Ready (rollover <5%); Global approval steps (approval −25%); Programme tracker (status reporting time −30%); VS Code + GitHub Copilot (every designer in the function uses both); AI onboarding agent (5-person team · ~20% less onboarding time); Claude Code pilot (co-leading · 25% trained so far)

**Career**

| Employer | Years | Scale | Role | Summary |
| --- | --- | --- | --- | --- |
| J.P. Morgan Chase | 2022 – now | Enterprise | Design Operations Manager | Planning, tooling and AI adoption for a global design function. |
| Pizza Hut | 2021 – 22 | 0→1 | Design Operations Lead | Design operations from scratch: one operating model and shared standards for every market. |
| BCG | 2013 – 21 | Global | Global Brand & Design Operations Lead | 8 years, from visual services to leading a central design team for offices worldwide. |
| Equifax | 2012 – 13 | UK | PowerPoint & Design Manager | One design process, so every team told the same story. |
| Graphic design | 2008 – 12 | After Farnham | Graphic designer | Where it started: the grid, the baseline, the rhythm. |

**Quote:** "One of the most effective partners I've worked with." Samantha Best, Figma (now Sierra)

**Closing line:** Want to compare notes on running design at scale? Links: Email me (powell.daniel@icloud.com), Download CV (`/cv.pdf`), LinkedIn (https://www.linkedin.com/in/daniel-powell)

### How I work (`/system/`)

- Browser title: The Five Bars · Daniel Powell
- Search description: A model for running design at scale: planning, tooling, governance, adoption and measurement, with the case studies behind each.

The Five Bars

#### A model for running design at scale.

Five layers I put in place in every design organisation I've worked in. Each one fixes a specific failure, and each depends on the others.

01 · Planning

##### One rhythm for planning, capacity and milestones across every programme.

**When it's missing:** Each team plans its own way. Risks surface late and work rolls over. Milestones move without anyone deciding to move them. Capacity is a guess.

**What I put in place:** Shared sprint planning, capacity forecasting and milestone reviews across 4 programmes, plus a Definition of Ready for design work.

74→92% on-time milestones, Q1 to Q3 2024

<5% sprint rollover, from 18%

02 · Tooling

##### Tools that act as one source of truth, not a collection.

**When it's missing:** Scattered tools, duplicate truths and manual trackers. The same information lives in three places, and nobody trusts any of them.

**What I put in place:** Figma, zeroheight and Jira joined into one set-up across 6 markets. A manual Confluence process replaced with a Monday.com tracker.

−30% status reporting time

2,000+ downloads of a request app I built

03 · Governance

##### Decisions and risks have a clear route, adaptable locally.

**When it's missing:** Approvals stall and dependencies stay hidden until they break. Approvals wait on one person. Dependencies are discovered at handoff.

**What I put in place:** Standard dependency mapping with automated risk triggers, and design approval steps for global programmes that regions can adapt.

3.5 wks earlier warning on risks

−25% approval time

04 · Adoption

##### A licence isn't adoption. People are.

**When it's missing:** Rollouts end at access, and support doesn't scale. Licences go up and usage doesn't. Support tickets grow with headcount.

**What I put in place:** Phased rollouts, 80 champions across 5 regions and self-serve documentation. The same playbook since BCG.

+75% Figma usage in year one

−40% support tickets

05 · Measurement

##### If it isn't measured, it's an opinion.

**When it's missing:** The value of operations stays invisible to leadership. Operations work is described, not quantified. Budgets are defended with anecdotes.

**What I put in place:** Forecast variance and onboarding cost tracked as standard. Results are reported in time and money, such as the £160k the Figma rollout saved in its first year.

±4% forecast variance, from up to 25%

−50% onboarding time and cost

£160k saved in the first year

How they connect

##### One loop, not five projects.

Planning sets the rhythm. Governance gives it routes for decisions and risk. Tooling makes the rhythm and the routes visible in one place. Adoption turns them into habits people keep. Measurement shows whether any of it works, and feeds the next plan.

### Case study: planning (`/work/planning/`)

- Browser title: Making 4 programmes predictable · Daniel Powell
- Search description: How do you make delivery predictable across 4 design programmes? In Q1 2024, 74% of major milestones landed on time, and forecasts could be out by up to 25%.

J.P. Morgan Chase · 2022 – now

#### Making 4 programmes predictable.

How do you make delivery predictable across 4 design programmes?

4 programmes in a 300+ person Experience Design function. In Q1 2024, 74% of major milestones landed on time, and forecasts could be out by up to 25%.
- 74→92% On-time milestones
- 25%→±4% Forecast variance
- 18→<5% Sprint rollover

Planning · Governance · Measurement

##### Complexity: Different ways of working across the programmes.

Every change had to work for programme leads and their product and engineering partners. Each programme planned in its own way, so dependencies between them only showed up when something broke.

##### What I did: Same rhythm, same rules, earlier signals.
- Sprint planning, capacity forecasting and milestone reviews run the same way across all 4 programmes
- Standard dependency mapping in Jira, with automated risk triggers
- A Definition of Ready, so design work only enters a sprint when it can be finished
- Design approval and stakeholder review steps that regions can adapt locally

##### The system: One planning system, owned by the programmes.

The rhythm sits with the programme leads, not with me. My job is the system: the cadence, the rules for entering a sprint, and the signals that warn us early.

##### What changed: Risks arrive 3.5 weeks earlier. Work enters sprints ready.

Risks and blockers now surface 3.5 weeks earlier on average, and sprint rollover fell from 18% of committed points to under 5%.

##### Outcome: Forecasts you can plan around.

On-time delivery of major milestones went from 74% to 92% between Q1 and Q3 2024. Forecast variance tightened from up to 25% to within ±4%. Approval time fell by 25%.

### Case study: adoption (`/work/adoption/`)

- Browser title: Rolling Figma out to 1,500+ people, and getting them to use it · Daniel Powell
- Search description: How do you get 1,500+ people to actually use Figma? Getting licences out was the easy part. Getting people to change how they work was the job.

J.P. Morgan Chase · 2022 – now

#### Rolling Figma out to 1,500+ people, and getting them to use it.

How do you get 1,500+ people to actually use Figma?

1,500+ people across 5 regions needed to move to Figma. Getting licences out was the easy part. Getting people to change how they work was the job.
- +75% Usage, year one
- −50% Onboarding time and cost
- −40% Support tickets

Adoption · Tooling · Measurement

##### Complexity: Five regions, round-the-clock work.

Teams worked across time zones and started from different places. A central team could never support everyone directly.

##### What I did: Make adoption local.
- A phased rollout and onboarding programme for 1,500+ people worldwide
- 80 Figma Champions across 5 regions
- Self-serve documentation, so champions could point people to answers instead of repeating them

##### The system: A champions network, not a help desk.

Champions sit inside teams and time zones, backed by documentation they own with me. The network gives round-the-clock cover without a central queue.

##### What changed: People learn from someone in their own team.

Questions get answered where the work happens. Support tickets fell by 40%.

##### Outcome: £160k saved and usage up 75% in year one.

Usage rose 75% in year one, and onboarding time and cost fell by 50%. The rollout saved more than £160k in its first year.

“One of the most effective partners I've worked with.” Samantha Best, Figma (now Sierra)

### Case study: zero to one (`/work/zero-to-one/`)

- Browser title: Building design operations from zero · Daniel Powell
- Search description: How do you set up design operations from nothing, across 6 markets? Each market worked its own way, with scattered tools and design systems.

Pizza Hut Digital Ventures · 2021 – 2022

#### Building design operations from zero.

How do you set up design operations from nothing, across 6 markets?

There was no design operations function. Six international markets each worked their own way, with scattered tools and design systems.
- 30% Faster designer onboarding
- 6/6 Markets on shared standards
- 6 months Time taken

Tooling · Governance · Planning

##### Complexity: Remote, international, everyone at once.

Each market had its own design leads, researchers, product and engineering partners. Change had to work for all six at the same time.

##### What I did: One operating model, shared rituals, one set of tools.
- One operating model to scale across all 6 markets
- Design critiques, health checks, retrospectives and async working
- Milestone plans and delivery checkpoints with design leads in each market
- Figma, zeroheight and Jira pulled into one set-up
- A handoff process linking Figma specs to Jira tickets

##### The system: A single source of truth for design, product and engineering.

A shared documentation hub for critique notes, decision logs and review records, and one tool set every market used.

##### What changed: Engineering builds from the latest approved designs.

Decisions were written down where every market could see them, and handoff stopped relying on whoever remembered the latest file.

##### Outcome: Six markets, one standard, in 6 months.

Designer onboarding was 30% faster within 6 months, and every market worked to shared standards.

### Case study: AI (`/work/ai-in-regulated-orgs/`)

- Browser title: Bringing AI tools to designers in a regulated enterprise · Daniel Powell
- Search description: How do you get AI tools approved for designers in a regulated bank? VS Code and GitHub Copilot approved for every designer in the function within 3 months.

J.P. Morgan Chase · 2022 – now

#### Bringing AI tools to designers in a regulated enterprise.

How do you get AI tools approved for designers in a regulated bank?

Modern AI tools were changing how engineers worked. Designers wanted the same, but in a regulated firm, access has to clear governance and controls first.
- 3 months From first request to approval, for every designer
- 100% Designers trained and compliant
- ~20% Less time spent on onboarding by the 5-person team

Governance · Adoption · Tooling

##### Complexity: Controls built for engineering.

Approval routes, controls and training all had to cover designers, not just engineers, and work across the design function.

##### What I did: Governance first, then people, then tools.
- Worked with governance and technology partners to get VS Code and GitHub Copilot approved for every designer in the function, within the bank's controls, within 3 months of the first ask
- A champions network and adoption strategy, reusing the Figma playbook
- Co-leading the Claude Code pilot (AI coding) across our 300+ person design function, through the bank's internal developer platform. I'm setting up the champions and the rollout plan. About 75 people (25%) trained so far.
- Came up with an AI onboarding agent and built it myself. It was in use within 4 weeks, and it gives new joiners their onboarding-day information on demand

##### The system: The same adoption playbook, a third time.

BCG at 100+ designers, Figma at 1,500+ people, and now AI tools: approval routes, champions and self-serve help, in that order.

##### What changed: New joiners get answers on demand.

The 5-person onboarding team uses the agent every week and spends around 20% less time on onboarding. It's now being considered for a global rollout.

##### Outcome: Judged on results, not tools switched on.

Every designer in the function has VS Code and GitHub Copilot, inside the bank's controls. The measure is the result: approval in 3 months, and around 20% less time spent on onboarding.

### CV (`/cv/`)

- Browser title: Daniel Powell · CV · Design Operations Manager
- Search description: CV of Daniel Powell, Design Operations Manager · design tooling and AI adoption. Experience across J.P. Morgan Chase, Pizza Hut Digital Ventures and BCG, and a PDF to download.

CV

#### Daniel Powell

Design Operations Manager · design tooling and AI adoption. I've spent 18 years in design, 13 of them in Design Ops. I started as a graphic designer, and I still design, prototype and build things myself in Figma, code and AI tools.

##### Experience

**Jul 2022 – Present**

Design Operations Manager, Studio & Tooling

J.P. Morgan Chase · London
- Manage the design operating model for 4 programmes in a 300+ person Experience Design function: tooling, onboarding, planning cadence and delivery.
- Ran the Figma rollout to 1,500+ users worldwide. Set up 80 champions across five regions and ran every training session myself. It saved over £160k in its first year.
- Brought in a Definition of Ready for design intake, with Jira dependency mapping and automated risk triggers. Risks surface 3.5 weeks earlier, and sprint rollover fell from 18% to under 5%.
- Put the 4 programmes on a steady planning cadence of sprint planning, capacity forecasting and milestone reviews. On-time major milestones rose from 74% to 92% between Q1 and Q3 2024, and forecast variance tightened from up to 25% to within ±4%.
- Got VS Code and GitHub Copilot approved for every designer in the function, through the bank's governance and controls, within 3 months of the first ask. Every designer has both, and I trained them all to use them.
- Co-leading the Claude Code pilot (AI coding) across our 300+ person design function, through the bank's internal developer platform. I'm setting up the champions and the rollout plan. About 75 people (25%) trained so far.
- Had the idea for an AI onboarding agent and built it. It was in use within 4 weeks. The 5-person onboarding team uses it weekly and spends around 20% less time on onboarding. It's now being considered for a global rollout.
- Cut design approval time by 25% with review steps regional teams could adapt. Replaced a manual Confluence process with a Monday.com tracker that cut time spent on status reporting by 30%.

**Jul 2021 – Jul 2022**

Design Operations Lead

Pizza Hut Digital Ventures · Remote
- Set up design operations from scratch across 6 markets.
- Wrote one operating model for all six. Within 6 months designer onboarding was 30% faster and every market worked to the same standards.
- Pulled design systems and tools into one set-up across Figma, zeroheight and Jira, with Figma specs linked to Jira tickets.
- Set the cadence of critiques, retros and async working. Of the 6 markets, 4 ran it in full, and design review turnaround fell 15%.

**2018 – Jun 2021**

Global Brand & Design Operations Lead

The Boston Consulting Group · London · Global
- Led a global team of 10 designers and managed 5 directly.
- Ran the Figma rollout for 100+ designers and marketers. Design work got 25% faster.
- Built a design system for external events and trained vendors to support marketers. Creative turnaround fell by 15%.
- Ran workshops and training for 450+ internal designers and outside agencies.

**2015 – 2018**

Senior Global Production Coordinator

The Boston Consulting Group · London · Global
- Set up a central in-house design team after spotting a gap in local marketing support. It now supports 80+ offices, and response times fell by 30%.
- Managed a 500+ operator outsourced production vendor account across Mumbai, Chennai and Manila. Costs fell by 20%.
- Built a design request app for consultants, with 2,000+ downloads across BCG.

**2013 – 2015**

Visual Services Expert

The Boston Consulting Group · London
- Set up the central request intake mailbox and tracker for London Visual Services and rebuilt the office training programme.

**2012 – 2013**

UK PowerPoint & Design Manager

Equifax · UK
- Managed all creative channels across the UK business and introduced a design process so every team used the same messaging.
- Produced complex presentations for 100+ sales staff, executives and the UK Managing Director, helping win two major clients from competitors.

**2008 – 2012**

Graphic designer

Earlier career
- Graphic design roles after graduating from Farnham.

##### Said of me

“One of the most effective partners I've worked with.”

Samantha Best, Figma (now Sierra)

##### Side projects

Design Ops Desk: A Grok Bot template that takes the routine side of Design Ops off leads and teams of one: seat audits, intake and capacity, onboarding plans, ritual calendars and a metrics pack. It acts only on the user's yes. Live in the Grok Bot Directory, with users.

Plannery: A native iPhone planner app. Used every day at home.

Home tools: A one-page home budget tracker with a change log and a "to confirm" tag instead of guesses, plus about 10 Grok Bots of my own for writing, planning and admin.

##### Skills and tools

Operating model, planning cadence, capacity planning, dependency mapping, tooling governance, tracking adoption, champions networks, onboarding, vendor management. Figma, Jira, Confluence, zeroheight, Monday.com, Adobe Creative Suite, VS Code, GitHub Copilot, Claude Code (pilot), AI coding tools.

##### Education

BA (Hons) Design for Graphic Communication, University for the Creative Arts, Farnham · 2005 – 2008

National Diploma in Graphic Design, South East Essex College · 2001 – 2005

AI for Design Workflows, Nielsen Norman Group · 2026

Becoming a UX Strategist, Nielsen Norman Group · 2025

Interests: Music and DJing.

---

## 9. What's in this repo

- [`screenshots/`](screenshots): the live site, the updated version, and one font option
- [`live-site/`](live-site): code for the site as it was online on 22 December 2026
- [`updated-site-not-live/`](updated-site-not-live): the finished update, with the copy in section 8. Its home page is one HTML file. The other pages are a Next.js export, so rebuild from the copy rather than editing them
- [`Daniel-Powell-CV.pdf`](Daniel-Powell-CV.pdf): the updated CV
- Fonts mocked up so far, all on Google Fonts: [Familjen Grotesk](https://fonts.google.com/specimen/Familjen+Grotesk), [Sofia Sans Condensed](https://fonts.google.com/specimen/Sofia+Sans+Condensed), [Literata](https://fonts.google.com/specimen/Literata)
