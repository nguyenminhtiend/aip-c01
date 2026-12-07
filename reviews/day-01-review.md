# Day 01 material review

**Date:** 2026-12-07. **Scope:** [lesson](../lessons/day-01.md), [baseline instructions](../assessments/day-01-baseline.md), [diagnostic template](../assessments/day-01-diagnostic-template.md), [research](../research/day-01-baseline-and-exam-map.md), directory indexes and Day 01 tracking changes.

**Verification state:** done for source/document scope. This is not signed-in assessment execution or learner completion. The open access and learner-timing risks below are carried forward explicitly.

## Review boundaries

- The unchanged roadmap allows 60 minutes and requires “Record your three weakest task areas.” The lesson uses a 5/35/7/7/6-minute schedule, with no extra questions, technical lab, deployment or subscription.
- The assessment is taken before the blueprint and self-check. No protected question content or practice answer key is included. The worked example uses invented diagnostic counts only.
- All 20 tasks have official links, full skill ranges and short self-check prompts. The learner's architecture and AI background informs the diagnostic without preassigning strengths.
- Incorrect answers, correct guesses, pre-feedback confidence, strongest distractors, deciding facts, pending skill mappings and fresh retest evidence have separate fields. Ranking discloses sparse/unsampled/unknown evidence and uses primary tasks to avoid double counting.
- Day 02, Day 21 and Day 26 assessments remain reserved. Day 01 creates no learner result and does not increase technical skill or appendix completion totals.

## Verification results

| Check | Actual result |
|---|---|
| Live official source checks | Pass: current exam overview/guide, five full domain pages, preparation policy, account guidance and appendices read; claims/limits recorded in the research register. |
| Domain/task/skill equality | Pass: weights 31/26/20/12/11 total 100%; all 20 official tasks in the self-check; its 20 skill ranges expand to the same 98 unique official skills. |
| Matrix preservation | Pass: all 98 original skill rows, including day mappings/evidence, are unchanged; orientation is tracked in a separate section. |
| Appendices checked separately | Pass: 20 official concepts match the matrix inventory count; all 106 service/feature names match their existing order across 13 categories. No detailed appendix completion was awarded. |
| Roadmap preservation | Pass: byte-for-byte match with the pre-edit copy; 28 days / 50 hours, weekly totals 13/12/13/12. Day 01 activity/exit test unchanged. |
| Local links and headings | Pass: all relative links and heading fragments in the five Day 01 artifacts and updated indexes/trackers resolve. |
| Official external links | Pass: 16 unique external URLs in the checked documents returned HTTP 200; all referenced official task fragments exist. This is reachability, not signed-in course verification. |
| Diagnostic arithmetic | Pass: invented example produces W=1.00, 1.00, 0.50; the N tie-break gives the documented order. Manual review confirms no division for unmeasured tasks, primary-task counting, distinct M/G and H as a subset of M, and provisional priorities when all observed W values are zero. |
| Timing and assessment integrity | Pass as document design: 5+35+7+7+6=60 minutes; pre-feedback confidence, first responses, sparse evidence and forced-feedback handling explicit. No learner timed trial was performed. |
| Progress separation | Pass: Day 01 Research/Generation/Verification are Done; Learner is Not started. No Day 01 result exists; technical skill verification remains 0/98. |
| Formatting | Pass: Markdown table column counts, file endings, whitespace and `git diff --check`. |

The executed Python audit used `urllib.request`, `html.parser`, ID/range extraction, Markdown heading/link checks, `Counter` comparisons and SHA-256 against a pre-edit roadmap copy. Commands executed: `python3 /tmp/aip-c01-day01-verify.py`, a separate Python appendix inventory comparison, `git diff --check`, `git diff --exit-code -- plan.md` and `shasum -a 256 plan.md`. Source HTML, pre-edit copies and audit output were held in a temporary work directory; no official question content was downloaded.

Preserved `plan.md` SHA-256: `8674f798c789294630defa5f37cf289aaf0337016480d706c0260b870117567b`.

Concurrent Day 02 authoring was observed during this task. Those files, their tracker updates and the unrelated `.agents/` directory were preserved. Day 01 verification does not review or claim authorship of those changes; Days 03–28 tracker rows retain their original contents. Shared progress totals must reflect the current rows rather than overwrite concurrent work with a Day 01-only total.

## Findings and limits

| Class | Finding | Handling / state |
|---|---|---|
| Qualified risk | Public Skill Builder pages require JavaScript; attempted browser access returned “The browser access host is unavailable.” | Open: signed-in identity, free enrollment, question count, launch, feedback controls and score format require learner confirmation. Materials accurately distinguish URL reachability and published resource policy from end-to-end access. |
| Qualified risk | Twenty questions may sample few tasks; self-ratings are subjective and answers can be affected by forced feedback. | Open: preserve N, confidence/exposure flags, unmeasured tasks and provisional rankings. Confirm breadth with the reserved Day 02 pretest and review on Day 03. |
| Qualified risk | No learner timed trial establishes that setup, reading, notes and review fit this person's pace. | Open: explicit 60-minute cap, short entries, no research detours. Record blocked/unfinished criteria and actual elapsed time instead of silently extending. |
| Acceptable choice | `STUDY-PLAN.md` is absent; repository standards point to `plan.md`. | Resolved by using the existing authoritative roadmap and disclosing the filename difference; no alias or replacement plan created. |
| Acceptable choice | No technical lab, original quiz or practice-answer rationale is generated for this assessment day. | Matches the roadmap and assessment-day exception in AGENTS.md. Official feedback is reviewed only after first responses are locked. |

No unresolved document blocker has been identified. Learner completion remains **not started** until actual evidence is supplied; account access can still block the learner session.

## Follow-up lesson review — 2026-12-07

**Scope:** [lesson](../lessons/day-01.md) against the AGENTS.md lesson requirements, the unchanged roadmap and live AWS sources. The exam guide's question types, scored/unscored split, 100–1,000 scale, 750 threshold, compensatory model, guessing rule and 31/26/20/12/11 weights were rechecked. So were the certification page's 75 questions, 180 minutes and Pearson VUE/online delivery, and the preparation page's free 20-question sets. All matched the lesson. The guide still lists only multiple-choice and multiple-response items.

| Class | Finding | Correction |
|---|---|---|
| Gap, corrected | No plain-language explanation of domain → task → skill IDs, although the learner must tag items by task and skill. | Added **Reading the IDs** with Skill 1.2.3 as the example. |
| Gap, corrected | No concrete worked example of a gap-log entry; the template held only an arithmetic example. | Added a fictional entry from the roadmap's miss-log example. Mapping uses the live Skill 1.2.3 statement; the deciding fact uses Domain 1 research B5. Linked from the 47–54 minute block. |
| Qualified risk, corrected | The 35-minute attempt gives about 105 s per item including notes, against the exam's 144 s average. Rushed items could be misread as knowledge gaps. | Stated the comparison; the learner marks rushed items `rushed` for the pacing category. |
| Gap, corrected | No explicit unresolved-gaps line. | Added **Open checks** for signed-in title, count, feedback behavior and score format. |
| Clarity, corrected | Learner-facing text discussed an absent `STUDY-PLAN.md`. | Reduced to a single roadmap reference; the research note keeps the filename record. |

Checks run: local link/heading audit of the Day 01 and Day 02 artifacts (0 broken); `git diff --exit-code -- plan.md` passed; SHA-256 still `8674f798c789294630defa5f37cf289aaf0337016480d706c0260b870117567b`. Live sources were read by web retrieval on 2026-12-07. The 60-minute schedule, exit test and learner state (**not started**) are unchanged; signed-in access remains unverified.
