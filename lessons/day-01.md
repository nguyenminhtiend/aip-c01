# Day 01 — Baseline and Exam Map

**Roadmap allowance:** 60 minutes. **Audience:** Tien, with AWS Solutions Architect Professional experience and existing knowledge of embeddings, retrieval-augmented generation (RAG), agents and evaluation. **Sources checked:** 2026-12-07. **Verification:** source and document checks are recorded in the [Day 01 review](../reviews/day-01-review.md); your assessment and exit test are not yet completed.

**Prerequisites:** a browser with JavaScript, working AWS Skill Builder sign-in, a timer and a copy of the [diagnostic template](../assessments/day-01-diagnostic-template.md). The roadmap expects account setup before Day 01. No AWS deployment, SDK installation or paid subscription is required for this activity.

This lesson preserves the Day 01 activity and exit test in the authoritative roadmap, [plan.md](../plan.md).

## What you will produce

By minute 60, you should have:

- A first-attempt result for the free official 20-question set, with confidence recorded before feedback.
- A quick rating for all 20 official tasks, separating AWS familiarity from evidence of GenAI implementation knowledge.
- A sanitized record of misses and correct guesses, including the deciding requirement and closest alternative.
- Three ranked weak task areas, with evidence limits and the next scheduled opportunity to check them.

Day 01 provides orientation and a diagnostic across tasks **1.1–1.6, 2.1–2.5, 3.1–3.4, 4.1–4.3 and 5.1–5.2**. Their skill ranges appear in the template. An overview does not teach or verify mastery of all 98 skills. See the [coverage matrix](../COVERAGE-MATRIX.md#day-01-orientation-and-diagnostic).

## The 60-minute session

Read only the setup and assessment instructions before taking the set. Save the exam map and task checklist below for after you lock your answers.

| Elapsed time | Minutes | Action | Evidence |
|---|---:|---|---|
| 00–05 | 5 | Open the [official set and baseline instructions](../assessments/day-01-baseline.md); copy the template and check access. | Set identity, language and attempt status. |
| 05–40 | 35 | Answer all 20 questions without preparation or assistance. Record confidence before feedback. | Attempt log and elapsed time. |
| 40–47 | 7 | Read the exam facts/map below; complete the template's 20-task self-check from existing experience. | Twenty self-ratings; untested areas visible. |
| 47–54 | 7 | Review official feedback; tag items by task and briefly classify every miss and correct guess, following the [worked example](#after-the-assessment-a-worked-gap-log-entry). | Sanitized gap log; unresolved mappings marked. |
| 54–60 | 6 | Apply the [weak-area method](../assessments/day-01-diagnostic-template.md#choose-your-three-weakest-task-areas) and save the result. | Three task IDs, evidence and follow-up. |
| **Total** | **60** | | |

The 35-minute attempt is a local diagnostic allowance, not an AWS-published limit for the practice set or a full-exam pace target. It gives about 105 seconds per item, including notes; the real exam averages 144 seconds (180 minutes / 75 items). Add `rushed` to an item's note when you hurry it, so the review can separate a **pacing** miss from a knowledge gap. At minute 40, record any unanswered items and use the remaining blocks; an unfinished attempt stays incomplete. If access fails within the first five minutes, record the blocker and resume the session once access works. Do not consume a reserved assessment or extend today's study time silently.

## After the assessment: current exam facts

| Feature | Current official position |
|---|---|
| Exam | AWS Certified Generative AI Developer - Professional, AIP-C01. |
| Duration and length | Standard allowance: 180 minutes, 75 questions. Delivery is through a Pearson VUE test center or online proctoring. |
| Multiple choice | Choose one answer from four options. |
| Multiple response | Two or more answers are correct among at least five options; all correct responses are needed for credit. Follow the selection instructions on each item. |
| Scored content | 65 scored questions plus 10 unidentified, unscored questions. Treat every item seriously. |
| Scoring | Scaled range 100–1,000; 750 is the overall passing score. There is no separate domain passing requirement. |
| Guessing | Unanswered items are incorrect; guessing has no penalty. |

Sources: [AWS exam overview](https://aws.amazon.com/certification/certified-generative-ai-developer-professional/) and [exam guide: question types, unscored content and exam results](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html).

**750 does not mean 75% correct.** Keep your practice result as a raw count/percentage if that is what is reported; do not convert it into an AWS scaled score. This small set is a diagnostic, with no Day 01 pass threshold or pass prediction.

## After the assessment: blueprint overview

Weights describe scored exam content. They do not specify task weights or guarantee the distribution of this 20-question set. The [official guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) currently contains 5 domains, 20 tasks and 98 skills.

| Official domain | Weight | Task map, using short study labels | Skills |
|---|---:|---|---:|
| [D1 — Foundation Model Integration, Data Management, and Compliance](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html) | 31% | 1.1 requirements/design; 1.2 models/configuration; 1.3 input processing; 1.4 vector stores; 1.5 retrieval; 1.6 prompts/governance. | 28 |
| [D2 — Implementation and Integration](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html) | 26% | 2.1 agents/tools; 2.2 deployment; 2.3 enterprise integration; 2.4 model APIs; 2.5 application patterns/developer tools. | 25 |
| [D3 — AI Safety, Security, and Governance](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html) | 20% | 3.1 input/output safety; 3.2 security/privacy; 3.3 governance/compliance; 3.4 responsible AI. | 15 |
| [D4 — Operational Efficiency and Optimization for GenAI Applications](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html) | 12% | 4.1 cost/resources; 4.2 performance; 4.3 monitoring. | 16 |
| [D5 — Testing, Validation, and Troubleshooting](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain5.html) | 11% | 5.1 evaluation; 5.2 troubleshooting. | 14 |
| **Total** | **100%** | **20 tasks** | **98** |

**Reading the IDs:** AWS nests skills inside tasks inside domains. Skill **1.2.3** is the third skill of Task **1.2** (selecting and configuring foundation models, or FMs), which sits in Domain **1**. Today, tag each item with one primary task; add a skill ID only when its full official statement fits.

Use the [task checklist](../assessments/day-01-diagnostic-template.md#task-self-assessment) for the next level of detail. Its prompts summarize scope; the linked AWS statements and examples remain authoritative. The [concept appendix](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html) and [service appendix](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html) broaden the map beyond named skills; their order does not establish weighting. No detailed appendix study is required today.

Your architecture background is useful evidence for networking, permissions, reliability, cost and operations. Your AI knowledge is useful evidence for model and application concepts. Rate each task on whether you can apply that knowledge to an AWS GenAI workload, name a real limitation and defend a choice. Service-name recognition alone earns no mastery rating. Record whether a gap concerns an AWS feature, an AI concept, or applying both together; do not reread general AWS fundamentals today.

## After the assessment: a worked gap-log entry

**Fictional example, not from the official set.** It reuses the roadmap's [miss log example](../plan.md#miss-log-example). Most items are short scenarios in which two options look workable and one stated constraint decides, such as least operational overhead, lowest cost, latency or data residency. Log that constraint as the *deciding requirement*.

Scenario: a chat assistant must keep using the **same** Amazon Bedrock model when its usual Region runs short of capacity. You choose “switch to another provider's model” at confidence 3, and feedback marks it wrong.

| Template field | Example entry |
|---|---|
| Attempt-log note | `same model under regional capacity pressure / switch provider / route across Regions` |
| Local item; task/skill | 07; Task 1.2, skill 1.2.3, inferred tag |
| Outcome; original confidence | M with confidence 3, so also **H** (confident miss) |
| Error category; knowledge gap | AWS behavior: did not know Bedrock can route one model across Regions. If you knew the feature but missed “same model”, log **requirement misread** instead. |
| Strongest distractor; deciding fact | Switching providers keeps the service running but changes the model. An eligible cross-Region inference profile routes requests for the same model among its destination Regions; residency, access and quota checks still apply. |
| Supporting AWS URL | [Bedrock cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html) |
| Existing review day; fresh retest | Day 11 (also Days 10, 13 and 24); pending |

Why 1.2.3: its [official statement](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html#ai-professional-01-task-1-2) covers continuous operation during service disruptions and names Bedrock Cross-Region Inference as an example. In the weak-area method this miss adds 2 to the numerator of W, and as an H it wins ties against ordinary misses. Review confident misses early: they suggest a misconception rather than a blank.

## Completion criteria

**Unchanged roadmap exit test:** Record your three weakest task areas.

- [ ] All 20 items have a recorded first response and pre-feedback confidence; timing and any prior exposure/forced feedback are disclosed.
- [ ] The reported result is saved with its actual score format; correct guesses remain visible alongside misses.
- [ ] All 20 task self-ratings are recorded. Every miss/guess has a task mapping, or an explicitly unresolved mapping with a next check.
- [ ] Three distinct task IDs are ranked, with supporting observations and a provisional label where evidence is thin.
- [ ] Remaining gaps and retests are queued into existing review/repair blocks; Day 02, Day 21 and Day 26 sets remain reserved.
- [ ] The sanitized completed copy is saved as `assessments/day-01-result.md`, including actual study time. No official questions, option text, answer keys or screenshots are copied.

Then supply that result as learner evidence before changing Day 01's learner state in [PROGRESS.md](../PROGRESS.md). A template, a reviewed lesson or a high raw percentage alone cannot establish completion. A repeat or feedback-exposed attempt can support a provisional weak-area list, but the cold-baseline limitation remains open.

**Recap:** today measures what to revisit. Day 02's separate pretest supplies a broader signal; its explanation review stays in Day 03. Detailed teaching and fresh retests belong in their scheduled blocks. Source/access limits are in the [research note](../research/day-01-baseline-and-exam-map.md); no technical lab or new question set is scheduled today.

**Open checks:** the signed-in set's title, question count, feedback behavior and score format stay unverified until you open it; record them in the template's session record.

**Revision note:** 2026-12-07 follow-up review added ID reading, a worked gap-log entry, the pace comparison and open checks. See the [Day 01 review](../reviews/day-01-review.md#follow-up-lesson-review--2026-12-07).
