# Writing guide: Learn articles

Reference for writing the Learn articles. Not published: the build skips
files that start with `_`.

---

## 1. What the articles are for

One job: turn a stranger into someone who books a Productivity Assessment
with a problem already defined and some numbers in hand.

Each article does three things:

1. **Trust.** Shows you understand their floor.
2. **Education.** Teaches them to see one problem in hours and dollars.
3. **Next step.** Gives them something to measure, or something to bring to you.

The reading path you are building:

> Recognize a problem → understand why it happens (lean) → measure it (KPIs,
> key performance indicators) → decide if it's worth fixing (payback) → know
> the options (process fix, fixture, cobot, retrofit) → bring it to you →
> see it proven (case study)

That is the site's See → Measure → Automate → Prove method. Keep the two
aligned: the articles teach the method the site sells.

---

## 2. The reader

Write for one person: the owner or operations manager of a 10–100 person
shop in BC.

- Knows their floor better than you. Don't explain their job; explain what
  they can't see from where they stand.
- Short on time. Reads on a phone between problems.
- Skeptical of consultants, vendors and buzzwords. Has likely bought
  something that didn't pay back.
- Decides in dollars, hours and risk, not percentages or methodology.
- Doesn't need the history of Toyota.

Test every paragraph: would this reader stop here?

---

## 3. What builds trust

| Do | Instead of |
|---|---|
| Floor details only someone who has been there knows | General statements anyone could write |
| Show the math, numbers labelled as examples | "Save up to 30%" |
| Say when *not* to do it, including when not to hire you | Every problem ending in automation |
| Name the tradeoffs and what goes wrong | Only the upside |
| Shop language | "Leverage", "optimize", "seamless", "Industry 4.0 transformation" |
| Your own experience: trades, BCIT, past projects (anonymized) | Borrowed examples |
| Link the official source for facts you didn't produce | Unsourced claims |

The strongest trust signal a consultant has is advising against spending
when the numbers don't support it. Articles like "Is my shop too small" and
"Fix the process first" should genuinely say no sometimes.

**Credentials.** Keep "EIT" visible wherever a title appears. Don't word
anything as an engineering sign-off. Safety assessments go to a qualified
person; no safeguarding instructions.

### Examples from your day job

Lean work done for an employer is the most credible material you have: it is
the theory-to-practice experience the articles promise. Use the method and
the lessons; keep the employer out.

- **Generalize.** Never publish their data, part numbers, product types,
  customers or results. Use invented round numbers, labelled as examples.
- **Anonymize harder than feels necessary.** A product type plus a location
  can identify a local manufacturer. "A high-mix assembly shop" is enough.
- **Assume the employer and coworkers will read it.** Write nothing you
  wouldn't say to them directly.
- **Timing.** Don't publish anything resembling a project the employer
  hasn't decided on yet.
- **Contract.** Check the employment agreement for confidentiality,
  intellectual property, outside-work and non-solicitation clauses before
  publishing, and before taking clients in the same industry.
- **No employer name or case study** without written permission.
- **Write from what you did, not what you read.** Cite the book for the
  method (e.g. Rother and Shook, *Learning to See*, for value stream mapping).
  The article's value is what happened when you applied it.
- **Write each lean article after doing that step for real.** A project's
  order of work is a ready-made article sequence.

---

## 4. House formula: theory → practice → KPI

Every article follows the same spine, so readers learn what to expect.

1. **Answer first.** 2–3 sentences: the situation they recognize, then the
   bottom line. No warm-up.
2. **The idea, plainly.** One definition. Define every acronym on first use.
3. **What it looks like on a real floor.** A concrete scene: the station, the
   operator, what is actually happening. This is the theory-to-practice
   bridge, and where your experience shows.
4. **How to measure it.** The KPI, the formula, how to collect it by hand
   this week, what the number does and doesn't tell you.
5. **Worked example.** Round numbers, labelled as an example, ending in hours
   and dollars.
6. **When it doesn't apply, and common mistakes.**
7. **Try this on your floor.** One task, one sheet, one week.
8. **Next step.** What to bring to you. One call to action.

Skeleton to copy into a new file:

```markdown
---
title: "The question they would type"
description: One sentence, under ~155 characters, with the words they'd search.
category: methods
pubDate: 2026-12-01
draft: true
---

<!-- Answer first: the situation + the bottom line, 2–3 sentences. -->

## What it is
## What it looks like on the floor
## How to measure it
## Example
## When it doesn't apply
## Try this on your floor this week
## Next step
```

---

## 5. KPI rules

For every KPI you introduce, give the reader all of this:

| Item | Example: changeover time |
|---|---|
| What it measures | Last good part of job A to first good part of job B |
| Formula | End time − start time, per changeover |
| How to collect it by hand | Operator writes start and stop times on a sheet at the machine |
| How often | Every changeover, for two weeks |
| What decision it drives | Whether to prepare tools and fixtures before the machine stops |
| How it misleads | Leaves out inspection time if "first good part" isn't defined |
| Dollars | Changeover hours per week × burdened labour rate, or × lost output if it's the bottleneck |

Principles:

- **Clipboard first.** If the reader can't measure it by hand this week, it's
  the wrong first KPI. This also sets up machine monitoring later: here's how
  to do it by hand, and here's when automating the measurement is worth it.
- **Measure the bottleneck.** Gains at other stations often add no output.
- **Translate to hours and dollars.** Percentages alone don't move an owner.
- **Same method before and after.** A baseline taken one way and a result
  taken another proves nothing. This is the Prove step; write about it.
- **Normalize.** Product mix and volume change between before and after;
  compare per part or per hour.
- **Show the spread, not just the average.** "Changeovers average 40 minutes"
  hides that half take 20 and some take two hours.
- **Be careful with benchmarks.** The widely quoted "85% world-class OEE"
  comes from high-volume production. A job shop measured against it looks bad
  for no reason. Compare against the shop's own baseline.
- **Few KPIs.** Recommend 3–5 for a small shop, not a 20-tile dashboard.

Candidate KPIs: OEE (overall equipment effectiveness) and its three parts;
throughput at the bottleneck; cycle time vs. takt time; changeover time;
first-pass yield and scrap rate; unplanned downtime, MTBF (mean time between
failures) and MTTR (mean time to repair); on-time delivery; lead time and WIP
(work in progress); labour hours per part; overtime hours.

---

## 6. Turning readers into briefs

The goal is a customer who arrives with possible work already framed. Design
for that directly.

- **Homework that doubles as intake.** Every article ends with a sheet or a
  short list of questions. What they fill in is what you'd ask for at the
  assessment anyway.
- **A "project candidate" one-pager** (printable PDF): the station or process,
  what it makes, volume, how often it runs, people on it per shift, the
  problem, any numbers they have (downtime, scrap, changeover, overtime),
  what they've tried. Articles and the contact page link to it. A filled-in
  sheet is the brief you analyze.
- **Worksheets**, one per topic cluster: downtime tally sheet, changeover
  timing sheet, eight-wastes walk checklist, bottleneck finder, burdened
  labour rate (or an extension of the payback calculator).
- **One call to action per article, matched to readiness.**
  - Lean basics: "try the sheet".
  - Measuring: "send me what you found".
  - Deciding (payback, retrofit, cobots): "book the assessment".
- **Contact form (optional change):** add a field for "What have you measured
  so far?" and one for which article brought them. Needs a matching Notion
  property and a Worker change.

---

## 7. Topic map

**Bold** = outline already drafted. Write the pillar of a cluster first;
each supporting article links to its pillar and to the next stage.

**Cluster 1: Lean in practice** (new). Pillar: *Fix the process before you
automate it.*
- Where to start in a high-mix shop: runners, repeaters and strangers
  (parts built most months, some months, or once or twice)
- Group parts into product families before you map anything
- Value stream mapping: by hand on the floor first, clean copy after
- Takt time vs. cycle time
- How many operators does a cell need? (Total work content ÷ takt. If the
  answer is just over a whole number, remove waste before adding a person.)
- Find your bottleneck in one shift (TOC, theory of constraints)
- The eight wastes, found on a one-hour floor walk
- Cutting changeover time (SMED, single-minute exchange of die)
- Standard work: why automation needs it first
- 5S that lasts past the first month

**Cluster 2: Measuring.** Pillar: *The five numbers a small shop should
track.*
- Is your time study data good enough to decide on? (Checks: too many times
  ending in 0 or 5, duplicates, extreme batches. Use the median; re-time only
  the shortlist instead of cleaning everything.)
- Pareto your labour minutes (quantity × time), not your part list
- **OEE explained**
- Tracking downtime by hand
- How to run a time study: stopwatch or video, broken into elements
- Tracking setup, cycle and changeover time without replacing your ERP
  (enterprise resource planning system)
- Kanban with cards first, backed by the ERP you already have
- Burdened labour rate: what an hour actually costs
- Before and after: how to prove an improvement worked

**Cluster 3: Deciding.**
- **How to calculate automation payback**
- **Is my shop too small for automation?**
- **Cobots vs. industrial robots**
- **Retrofit or replace?**
- **Funding and tax breaks for BC manufacturers**

**Cluster 4: Proof.**
- Case studies (`src/content/case-studies/_template.md`). Until a client
  gives written permission, write field notes from your own past work,
  anonymized, in the same baseline → change → result shape.

The `category` field allows only `benefits` and `methods`. Lean articles fit
`methods` for now; if Cluster 1 grows, add a third category (a small code
change).

**Suggested first five.** Start with work you have already done; later
articles link back to these.

1. Fix the process before you automate it: the pillar, states your position.
2. Is your time study data good enough to decide on?: done first-hand, and
   few articles cover it.
3. Pareto your labour minutes; runners, repeaters and strangers: done
   first-hand, gives the reader a first analysis to run on their own records.
4. How to calculate automation payback: outline exists, links the calculator.
5. Is my shop too small for automation?: the most common objection.

After that, follow the order you do the work in: product families, re-timing
the shortlist, current-state map, future-state map, cell design and takt,
kanban and labour tracking. Machine-focused topics (OEE, downtime) fit
whenever a machine-heavy example is at hand.

---

## 8. Craft

- **One question per article.** If it answers two, split it.
- **Title = the question they'd type.** "How do I cut changeover time?" beats
  "SMED: A Primer".
- **Answer in the first three sentences.** Readers decide there whether to
  continue, and search engines and AI answer tools tend to quote the first
  clear answer.
- **Length follows the question.** 800–1,500 words is typical. Stop when it's
  answered.
- **Short sentences, active voice, shop words.** Read it aloud.
- **Draft fast, then cut 20%.**
- **Keep a field-notes file.** Every question a prospect asks, every
  objection, every floor observation. That is your topic list and your
  examples.
- **Visuals:** real floor photos (with permission), hand sketches, simple
  charts, the worksheets. No stock or AI-generated images.
- **Test before publishing.** Give it to one shop owner or foreman. Ask where
  they stopped reading, and whether they'd forward it to anyone.

---

## 9. Search basics

- Title and `description` use the words the reader would search.
- H2 headings phrased as the sub-questions.
- Link 2–3 related articles plus the pillar. Link the payback calculator
  wherever numbers come up.
- Local angle only where it's natural (BC funding, Lower Mainland examples).
- Time-sensitive articles (funding, tax): verify, link the official page, and
  state in the text when it was last checked.

---

## 10. Cadence and reuse

- Two articles a month is sustainable alongside client work. Twelve strong
  articles beat forty thin ones. Don't publish a draft to fill the page.
- Reuse every article: a LinkedIn post (summary plus one chart or sketch), an
  email to contacts, a printed sheet left after a site visit.
- Use them in sales: send the relevant article before an assessment so the
  customer arrives prepared, and after a call ("here's the sheet I
  mentioned").

---

## 11. Measure the articles too

The site has no analytics installed. Add a cookie-free one (Cloudflare Web
Analytics is free) before publishing, or you can't tell which articles work.

| Leading | Lagging |
|---|---|
| Views per article, and where readers came from | Form submissions that mention an article |
| Payback calculator use | Assessments booked |
| Worksheet downloads | Share of leads arriving with numbers already measured |

Review quarterly. Write more of what produces briefs, not what produces views.

---

## 12. Don't

- Promise specific savings or results.
- Give safety or safeguarding instructions.
- State tax rules or funding eligibility without checking; point readers to
  the program or their accountant.
- Name a client, or show their floor, without written permission.
- Criticize named vendors or competitors.
- Imply a P.Eng. licence.
