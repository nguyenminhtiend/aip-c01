# AIP-C01 progress

**Initialized: 2026-12-07.** Repository scope is established. Domain 1–4 research was completed on 2026-12-07 and re-checked by a [same-day source audit](reviews/2026-12-07-research-audit.md). Days 01–03 are generated and reviewed; [Day 03](lessons/day-03.md) includes locally checked TypeScript code and original questions. Live AWS measurements, assessment results and learner exit-test completion remain pending. [plan.md](plan.md) remains the authoritative 28-day / 50-hour roadmap.

## Initialization

- [x] Read and preserve the existing roadmap, sequence, time allowances and exit tests.
- [x] Establish [curriculum standards](AGENTS.md) and the five repository directories.
- [x] Check the current official exam guide and register its [sources](research/README.md).
- [x] Map 5 domains, 20 tasks and 98 skills, plus 20 concepts and 106 service/feature entries, in [COVERAGE-MATRIX.md](COVERAGE-MATRIX.md).
- [x] Complete the [initialization review](reviews/initialization.md) and structural checks.

## State definitions

| State | Meaning |
|---|---|
| Not started | No work or completion evidence recorded for this stage. |
| In progress | Work has begun; record the artifact and next step. |
| Done | Stage criteria in AGENTS.md are met, with a real evidence link. |
| Blocked | Record the missing access, decision or dependency and the next action. |

**Research** checks the day's skill statements/examples and current implementation facts. **Generation** creates the requested day-appropriate lesson, exercise, assessment guidance or review sheet. **Verification** reviews that material and records any necessary execution. **Learner** records the learner's exit-test result. Never infer one state from another. The exam-scope research completed during initialization does not complete daily research. Domain research can contribute to several days without completing each day's other domains, prerequisites or implementation checks.

Current daily totals: research **3/28** done (**18/28 in progress** with Domain 1, Domain 2, Domain 3 and/or Domain 4 contributions); generation **3/28** done; verification **3/28** done; learner **0/28** done. Days 01–02 verification covers sources, documents and diagnostic methods. Day 03 verification covers sources, documents, original question rationales and local TypeScript/synthetic tests; cloud invocation and measured exit-test evidence remain unexecuted. Signed-in assessment access/execution is unverified.

## Domain research tracker

| Domain | Research | Research artifact | Research verification | Learner | Evidence / limits |
|---|---|---|---|---|---|
| D1 | Done: 28/28 skills | Done: research note only | Done: source and document review | Not started | [Findings](research/domain-01.md), [review](reviews/domain-01-research.md); no lab execution. Region/model/store/package choices and access remain blocked before a runnable lab. |
| D2 | Done: 25/25 skills | Done: research note only | Done: source and document review | Not started | [Findings](research/domain-02.md), [review](reviews/domain-02-research.md); no lab execution. Runtime/protocol/model/Region/mode choices and account access remain blocked before runnable labs. |
| D3 | Done: 15/15 skills | Done: research note only | Done: source and document review | Not started | [Findings](research/domain-03.md), [review](reviews/domain-03-research.md); no lab execution. Selected versions/model/Region/guardrail configuration, retention eligibility and account access remain blocked before runnable labs. |
| D4 | Done: 16/16 skills | Done: research note only | Done: source and document review | Not started | [Findings](research/domain-04.md), [review](reviews/domain-04-research.md); no lab execution or benchmarks. Selected SDK/model/Region/mode/store/cache configuration and account access remain blocked before runnable labs. |
| D5 | In progress: 1/14 skills | [Day 03 research](research/day-03-model-apis.md) for 5.2.2 | Done for selected source/document and local failure checks; remaining 13 pending | Not started | Integration diagnosis only; no full D5 research note or live troubleshooting evidence. |

Domain notes are separate from daily lesson generation. Their reviews check research coverage and evidence; Day 03 adds local code checks without establishing live model behavior or a passed exit test. Day 03 has selected its model/Region/SDK; other labs' execution choices and all account-specific checks remain pending. Appendix research remains partial.

## Daily tracker

| Day | Existing roadmap activity | Hours | Research | Generation | Verification | Learner | Evidence / next action |
|---|---|---:|---|---|---|---|---|
| 01 | [Baseline and exam map](plan.md#day-01--baseline-and-exam-map-1-h) | 1 | Done | Done | Done | Not started | [Research](research/day-01-baseline-and-exam-map.md), [lesson](lessons/day-01.md), [baseline instructions](assessments/day-01-baseline.md), [diagnostic template](assessments/day-01-diagnostic-template.md), [document review](reviews/day-01-review.md). Confirm signed-in access; take the cold set and supply three weak task areas. |
| 02 | [Official Pretest](plan.md#day-02--official-pretest-3-h) | 3 | Done | Done | Done | Not started | [Research](research/day-02-pretest.md), [guide](lessons/day-02.md), [pending result template](assessments/day-02-result.md), [review](reviews/day-02-review.md). Source/document verification only. Full 3 h preserved for the timed sitting; analysis in Day 03. Account access, first-attempt results and time-pressure misses pending. |
| 03 | [Requirements and model APIs](plan.md#day-03--requirements-and-model-apis-2-h) | 2 | Done | Done | Done | Not started | [Research](research/day-03-model-apis.md), [lesson](lessons/day-03.md), [TypeScript lab](labs/day-03-model-apis/README.md), [original drill](assessments/day-03-quiz.md), [review](reviews/day-03-review.md). Sources/documents and local type/synthetic checks verified. Pretest review input, AWS access and two-model measurements pending; no cloud calls performed. |
| 04 | [Validate and ingest source data](plan.md#day-04--validate-and-ingest-source-data-2-h) | 2 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md), [Domain 2](research/domain-02.md) and [Domain 3 source research](research/domain-03.md); finish day-specific research and checks before generation. |
| 05 | [Build the knowledge base](plan.md#day-05--build-the-knowledge-base-2-h) | 2 | In progress | Not started | Not started | Not started | [Domain 1 source research](research/domain-01.md), [Domain 4 source research](research/domain-04.md); finish day-specific research and checks before generation. |
| 06 | [Diagnose retrieval quality](plan.md#day-06--diagnose-retrieval-quality-2-h) | 2 | In progress | Not started | Not started | Not started | [Domain 1 source research](research/domain-01.md), [Domain 4 source research](research/domain-04.md); finish day-specific research and checks before generation. |
| 07 | [Version and test prompts](plan.md#day-07--version-and-test-prompts-1-h) | 1 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md) and [Domain 2 source research](research/domain-02.md); finish day-specific research and checks before generation. |
| 08 | [Tool use and agent choices](plan.md#day-08--tool-use-and-agent-choices-2-h) | 2 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md), [Domain 2](research/domain-02.md) and [Domain 3 source research](research/domain-03.md); finish day-specific research and checks before generation. |
| 09 | [Run an agent](plan.md#day-09--run-an-agent-2-h) | 2 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md) and [Domain 2 source research](research/domain-02.md), [Domain 4 source research](research/domain-04.md); finish day-specific research and checks before generation. |
| 10 | [Orchestrate with Step Functions](plan.md#day-10--orchestrate-with-step-functions-2-h) | 2 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md) and [Domain 2 source research](research/domain-02.md); finish day-specific research and checks before generation. |
| 11 | [Choose inference and deployment](plan.md#day-11--choose-inference-and-deployment-15-h) | 1.5 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md) and [Domain 2 source research](research/domain-02.md), [Domain 4 source research](research/domain-04.md); finish day-specific research and checks before generation. |
| 12 | [Customize, release and roll back](plan.md#day-12--customize-release-and-roll-back-2-h) | 2 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md) and [Domain 2 source research](research/domain-02.md); finish day-specific research and checks before generation. |
| 13 | [Enterprise APIs and events](plan.md#day-13--enterprise-apis-and-events-15-h) | 1.5 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md) and [Domain 2 source research](research/domain-02.md); finish day-specific research and checks before generation. |
| 14 | [Integration and service sweep](plan.md#day-14--integration-and-service-sweep-1-h) | 1 | In progress | Not started | Not started | Not started | [Domain 2 source research](research/domain-02.md); finish day-specific research and checks before generation. |
| 15 | [Tenant access and privacy](plan.md#day-15--tenant-access-and-privacy-2-h) | 2 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md), [Domain 2](research/domain-02.md) and [Domain 3 source research](research/domain-03.md); finish day-specific research and checks before generation. |
| 16 | [Safety, governance and fairness](plan.md#day-16--safety-governance-and-fairness-2-h) | 2 | In progress | Not started | Not started | Not started | [Domain 1 source research](research/domain-01.md) and [Domain 3 source research](research/domain-03.md); finish day-specific research and checks before generation. |
| 17 | [Evaluate retrieval, answers and tools](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h) | 2 | In progress | Not started | Not started | Not started | [Domain 3 source research](research/domain-03.md), [Domain 4 source research](research/domain-04.md); finish day-specific research and checks before generation. |
| 18 | [Cost, latency and quotas](plan.md#day-18--cost-latency-and-quotas-15-h) | 1.5 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md) and [Domain 2 source research](research/domain-02.md), [Domain 4 source research](research/domain-04.md); finish day-specific research and checks before generation. |
| 19 | [Observability and fault isolation](plan.md#day-19--observability-and-fault-isolation-15-h) | 1.5 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md), [Domain 2](research/domain-02.md) and [Domain 3 source research](research/domain-03.md), [Domain 4 source research](research/domain-04.md); finish day-specific research and checks before generation. |
| 20 | [Regression and release decisions](plan.md#day-20--regression-and-release-decisions-1-h) | 1 | In progress | Not started | Not started | Not started | [Domain 1 source research](research/domain-01.md) and [Domain 3 source research](research/domain-03.md), [Domain 4 source research](research/domain-04.md); finish day-specific research and checks before generation. |
| 21 | [Independent full mock](plan.md#day-21--independent-full-mock-3-h) | 3 | Not started | Not started | Not started | Not started | Await requested day work. |
| 22 | [Review every miss and correct guess](plan.md#day-22--review-every-miss-and-correct-guess-2-h) | 2 | Not started | Not started | Not started | Not started | Await requested day work. |
| 23 | [Repair the highest-priority gap](plan.md#day-23--repair-the-highest-priority-gap-15-h) | 1.5 | Not started | Not started | Not started | Not started | Await requested day work. |
| 24 | [Repair the next gap](plan.md#day-24--repair-the-next-gap-15-h) | 1.5 | In progress | Not started | Not started | Not started | [Domain 1](research/domain-01.md) and [Domain 2 source research](research/domain-02.md); finish day-specific research and checks before generation. |
| 25 | [Sweep the full blueprint](plan.md#day-25--sweep-the-full-blueprint-1-h) | 1 | Not started | Not started | Not started | Not started | Await requested day work. |
| 26 | [Official Practice Exam](plan.md#day-26--official-practice-exam-3-h) | 3 | Not started | Not started | Not started | Not started | Await requested day work. |
| 27 | [Repair remaining errors](plan.md#day-27--repair-remaining-errors-2-h) | 2 | Not started | Not started | Not started | Not started | Await requested day work. |
| 28 | [Make the booking decision](plan.md#day-28--make-the-booking-decision-1-h) | 1 | Not started | Not started | Not started | Not started | Await requested day work. |

| Week | Days | Preserved hours |
|---|---|---:|
| 1 | 01-07 | 13 |
| 2 | 08-14 | 12 |
| 3 | 15-21 | 13 |
| 4 | 22-28 | 12 |
| **Total** | **28** | **50** |

## Coverage and assessment tracking

- Skill research: **85/98** source-researched (all Domain 1–4 skills plus D5 **5.2.2**), with [Domain 1](reviews/domain-01-research.md), [Domain 2](reviews/domain-02-research.md), [Domain 3](reviews/domain-03-research.md), [Domain 4](reviews/domain-04-research.md) and [Day 03](reviews/day-03-review.md) reviews. Day 03 source/document and local-code verification covers its **10 mapped skills at the stated daily depth**; partial later-day examples remain explicit. Complete end-to-end technical verification remains **0/98** because live execution/evaluation is absent. Day 01's all-skill orientation does not complete the remaining D5 implementation research. All day mappings are preserved; research is not mastery.
- Appendix evidence: [Domain 1](research/domain-01.md#appendix-context-and-remaining-gaps), [Domain 2](research/domain-02.md#appendix-context-and-remaining-gaps), [Domain 3](research/domain-03.md#appendix-context-and-remaining-gaps) and [Domain 4 context](research/domain-04.md#appendix-context-and-remaining-gaps) cover relevant concepts/services, but **0/20 concepts** and **0/106 named service/feature entries** have a separately completed appendix audit. Keep broader per-entry use cases/comparisons and category completion pending.
- Day 01 question set: [free official links and baseline instructions](assessments/day-01-baseline.md) and [diagnostic template](assessments/day-01-diagnostic-template.md) are available; actual first-attempt results and three weakest tasks remain **pending**. Public reachability/free-resource description checked 2026-12-07; signed-in item identity, enrollment, launch and feedback behavior remain unverified.
- Day 02 [instructions](lessons/day-02.md) and [result template](assessments/day-02-result.md) are generated; sitting, score, domain/task diagnosis and learner exit test remain **pending**. Keep all 3 h for the timed pretest and explanations in Day 03's first 20 minutes and recap. Additional analysis is a separately recorded proposal, not an automatic extension of the roadmap.
- Day 03 [lab](labs/day-03-model-apis/README.md) and [ten original questions](assessments/day-03-quiz.md) are generated; TypeScript and nine offline tests pass. The 120-minute schedule includes the first 20 minutes of pretest review. Account access, actual quality/latency/tokens/cost, private experiment report and learner exit test remain **pending**. Local synthetic events do not satisfy the measured exit test.
- Day 21 independent mock and Day 26 official practice exam: not taken; keep these sets untouched by daily drills. See [assessment conventions](assessments/README.md).
- Days 23-24 repair topics: intentionally unselected until actual error evidence exists. The plan already assigns some comparison skills to Day 24.
- Day 28 readiness decision: pending learner evidence. This tracker does not add a new score target or booking rule.

## Open dependencies

| Dependency | State | Required evidence / handling |
|---|---|---|
| Account, model/Region and lab environment access | Unverified | Day 03 pins two models, us-east-1 and SDK/tool versions with local checks. Confirm account/model/default-project permissions, quotas and refreshed rates before live execution; other lab choices remain pending. |
| Skill Builder and independent assessment availability | Public sources checked; account checks pending | [Day 02 research](research/day-02-pretest.md) records direct URL reachability, subscriptions and a conditional full-length fallback. Confirm enrolled title, entitlement, language, count, timer, score format and separate untouched sets. |
| Current product behavior and lifecycle notes | In progress | [Domain 1](research/domain-01.md), [Domain 2](research/domain-02.md), [Domain 3](research/domain-03.md) and [Domain 4](research/domain-04.md) researched, including lifecycle, MCP/SDK versions, safety/privacy, governance, caching, quotas, performance and observability constraints; Domain 5 and selected execution checks remain pending. |
| Detailed curriculum generation | Days 01–03 generated; Days 04–28 pending | Day 01/02 assessment materials and [Day 03 lesson/lab/drill](lessons/day-03.md) are available. Day 03 cloud measurements remain unexecuted. Domain research remains separate; other days await a request. |

## Update procedure

1. Start with the existing day and mapped official IDs; identify prerequisites and research needs.
2. Record dated research sources and unresolved questions. Update only the research state supported by that evidence.
3. Create the requested day artifact, then record generation separately from its review.
4. Save verification in reviews, label unexecuted labs, and add real evidence links to this tracker and the matrix.
5. Record learner completion only from an actual exit-test result. Keep errors, correct guesses and fresh retests linked to skill IDs.
6. Recalculate the totals when statuses change. Record any guide refresh or remaining coverage gap without silently changing the roadmap.
