---
name: generate-day
description: Generate or revise complete AIP-C01 study material for one specified roadmap day in this repository, including lessons, labs, questions, review evidence and progress updates. Use when asked to prepare a day's material, not when only reviewing the plan or setting up this command.
---

# Generate study material for one day

Use `$generate-day 03` to generate Day 03, or replace `03` with another day from `01` through `28`. Accept an unpadded number or `Day 03` and normalize filenames to two digits. If the day is missing, invalid or conflicting, ask for the intended day before generating content. Do not assume the next incomplete day.

Generate the complete study material for the requested day only. Prioritize AWS-specific exam knowledge over general AI fundamentals. Follow the repository's revision audience and TypeScript policy-assistant project.

## Establish the day's scope

Read these files from the repository root before writing:

- `AGENTS.md`, `plan.md`, `COVERAGE-MATRIX.md` and `PROGRESS.md`.
- The relevant directory READMEs under `research/`, `lessons/`, `labs/`, `assessments/` and `reviews/`.
- Relevant domain research, its reviews and unresolved findings, plus any existing material for this day and its prerequisites.

`plan.md` is the authoritative study plan in this repository; the supplied prompt's `STUDY-PLAN.md` refers to this file. Preserve the existing 28-day, 50-hour sequence, assessment reservations and exit tests.

Extract the day's title, allocated time, required exercise, comparisons, official examples and exact exit test. Collect every skill mapped to the day across all domains in the coverage matrix, including supporting skills outside the day's primary domain. Check relevant appendix entries separately. Do not infer full skill coverage from a short label or a single example.

Read the relevant full skill statements and examples in the current official AWS exam guide. Verify implementation claims with current official AWS product/API documentation and the selected SDK, framework or protocol documentation. Refresh changeable model/Region support, invocation modes, configuration, versions, quotas, lifecycle status and pricing as needed. Record checked dates, exact URLs and sections, constraints and unresolved questions in research notes. Reuse existing research where it supports the claim; fill missing day-specific research without expanding into unrelated domains.

## Create the material

Make the lesson self-contained for the intended revision audience, with supporting files linked directly from it:

- Day, title, time allowance, prerequisites, official task/skill IDs, checked date and verification status.
- A mandatory study schedule whose minutes fit the allocated time, including required reading, prior-assessment review, exercise, questions and recap where scheduled. Separate optional deep dives. Record an unmet prerequisite or time-budget gap and a proposed repair rather than silently adding mandatory work.
- Measurable objectives tied to the unchanged roadmap exit test.
- Detailed exam-oriented technical explanations in plain language, expanded unfamiliar abbreviations and concrete worked examples. Explain purpose, behavior, selection constraints, limitations and the nearest alternative for each major service or pattern.
- Verified source links beside substantive factual claims and required reading with exact sections and estimated reading time. Distinguish published behavior, inference, account observations and untested assumptions.
- Architecture or request-flow diagrams in Markdown/Mermaid where useful, and service comparisons that identify the deciding workload constraint. Cover the roadmap's build/rehearse, compare-on-paper and official-examples tiers.
- Important configuration, limitations, failure cases and exam traps. Distinguish AWS features from application logic needed for authorization, state, observability, evaluation and cost.
- Step-by-step TypeScript labs using AWS SDK for JavaScript v3 where the day calls for a lab. Include complete code and fictional fixtures, prerequisites and selected versions, model/Region/access/permission requirements, setup and run commands, expected observations, failure cases, cost assumptions and separately billed dependencies, cleanup and how to confirm cleanup. Define success before execution; include a baseline and controlled comparison where required. Use a diagram-only alternative only where the roadmap permits it, and state any exit-test evidence it cannot provide.
- Original scenario-based questions appropriate to the day's question block. Map each to official skills; state the deciding constraint, required answer count for multiple-response items, correct answers, explanations for every option and supporting sources. Keep questions separate from the answer key and preserve the reserved external assessment sets.
- Completion criteria, the exact roadmap exit test, expected evidence to save, a short recap, revision notes and unresolved gaps. Learner completion requires actual learner evidence.

For assessment, repair and review days, produce instructions appropriate to the scheduled activity. Do not force a technical lesson, a new lab or an invented replacement exam onto those days. Use sanitized assessment summaries and error logs without reproducing protected questions or answers. If learner results are unavailable, document the dependency and provide the review procedure without inventing results.

## Save artifacts

Follow the existing directory conventions, inspect existing files before revising them and preserve learner work:

| Artifact | Location |
|---|---|
| Lesson or day-appropriate study instructions | `lessons/day-XX.md` |
| Scheduled lab instructions, code and fixtures | `labs/day-XX-topic/README.md` and adjacent files |
| Original practice questions and explained answers, when appropriate | `assessments/day-XX-quiz.md` |
| New day-specific claim checks, when needed | `research/day-XX-topic.md` |
| Factual review, checks, execution evidence and open findings | `reviews/day-XX-review.md` |

Create only applicable artifacts and link them from the lesson. Update directory indexes or introductory statements when new material makes them inaccurate. Authoring lab instructions does not authorize provisioning AWS resources, paid model calls or subscription purchases; execute cloud work only when separately authorized. Label expected output as expected and record actual execution evidence only when execution occurs.

## Verify and update tracking

Review scope, factual claims, links and anchors, question rationales, internal consistency, time budget and the path to the exit test. Run appropriate local checks for generated code when available; record commands, environment, actual results and verification gaps in the review. Keep documented procedures, reviewed diagrams and executed labs distinct. Classify findings as blockers, qualified risks or acceptable choices and close them only with correction evidence or explicit resolution.

Update the requested day's row in `PROGRESS.md`, keeping research, generation, verification and learner states separate and evidence-based. Recalculate affected totals and correct stale summaries. Never mark learner work done because material was authored or reviewed.

Update relevant evidence cells in `COVERAGE-MATRIX.md` with real relative links to existing research, lesson, lab, assessment and review artifacts, preserving prior evidence. Identify partial coverage and remaining gaps. Preserve unique skill rows, domain weights and day assignments; confirm the matrix still contains every current official skill exactly once, weights total 100%, day links resolve and `plan.md` remains unchanged. If the current exam guide differs from the baseline, record the differences and unresolved mapping work rather than silently changing the roadmap.

Finish by reporting the generated files, mandatory study time, verification performed and any remaining blockers or unexecuted work. Do not claim the learner has passed the exit test.
