# AIP-C01 curriculum generation standards

## Purpose and boundaries

Build an evidence-based study curriculum for the AWS Certified Generative AI Developer - Professional (AIP-C01) exam. Read [plan.md](plan.md), [COVERAGE-MATRIX.md](COVERAGE-MATRIX.md) and [PROGRESS.md](PROGRESS.md) before changing curriculum content.

- Preserve the existing 28-day, 50-hour roadmap, its sequence, assessment reservations and daily exit tests. Do not rewrite it or add study time without a request to change the plan.
- This initialization task establishes structure, standards and coverage only. Do not generate detailed lessons, executable labs or new question sets during initialization.
- Follow the requested day or topic in later work. Record gaps and dependencies instead of silently dropping skills or expanding scope.
- Inspect existing material before writing. Ask only when ambiguity materially affects correctness; make low-risk, reversible decisions independently.
- Keep changes focused and maintainable. Verify claims and artifacts before reporting completion, and state any remaining verification gaps.

## Repository responsibilities

| Location | Responsibility |
|---|---|
| [plan.md](plan.md) | Authoritative study sequence, time budget, project and exit tests. |
| [COVERAGE-MATRIX.md](COVERAGE-MATRIX.md) | Official scope, skill-to-day mappings and links to eventual evidence. |
| [PROGRESS.md](PROGRESS.md) | Research, generation, verification and learner completion status. |
| [research/](research/README.md) | Dated official sources, claim checks, availability notes and unresolved questions. |
| [lessons/](lessons/README.md) | Day-specific teaching material when requested. |
| [labs/](labs/README.md) | Reproducible exercises, code, diagrams, expected results and cleanup. |
| [assessments/](assessments/README.md) | Original practice questions, assessment instructions and sanitized results. |
| [reviews/](reviews/README.md) | Factual reviews, coverage audits, verification evidence and open findings. |

## Sources and factual accuracy

1. Use the latest official AWS exam guide to establish exam scope, domain weights, task IDs and skill IDs. Read each relevant full skill statement and its examples; the matrix's brief labels are study aids.
2. Use current AWS product/API documentation to establish implementation behavior. Use official SDK/framework/protocol documentation for the selected tool versions. AWS blogs and samples provide supporting examples; third-party courses and candidate reports cannot define scope or question frequency.
3. For each research note, record the checked date, exact source URL and section, covered IDs, supported claim, constraints and open questions. Cite sources next to substantive factual claims in generated material.
4. Verify changeable details before relying on them: model and Region support, invocation mode, knowledge-base type, SDK/API/protocol version, quotas, pricing and lifecycle status. Do not invent defaults, API fields, console controls or service capabilities.
5. Separate published behavior, an inference, an account-specific observation and an untested assumption. A reachable page does not prove enrollment, model access, permissions, available quotas or successful lab execution.
6. Keep exam-guide service names alongside verified current names where necessary. A rename, restricted new-customer access or deprecation does not by itself remove an item from exam scope. Record conflicts and dates in research.
7. Review the technology and service appendices as well as all 98 skills. Their lists are non-exhaustive; ordering and mention counts do not establish exam weighting. Refresh the baseline if AWS changes the guide.

## Teaching standards

- Follow the plan's revision audience and TypeScript policy-assistant project. Explain technical terms in familiar language, expand unfamiliar abbreviations and use a concrete example for each major idea.
- Teach a service or pattern through its purpose, how it works, when to choose it, its limitations and its nearest alternative. State the workload constraint that decides between plausible choices.
- Distinguish an AWS feature from application code or workflow logic needed around it. Explain authorization, state, failure handling, observability, evaluation and cost where relevant.
- Cover the relevant official examples through the plan's build/rehearse, compare-on-paper and official-examples tiers. Do not require deploying every named service.
- Fit the scheduled time and exit test. Separate optional background from required work. If an exit test needs untaught prerequisites or more time, record the gap and proposed repair rather than claiming it is satisfied.

Every future daily lesson must contain:

1. Day, roadmap time allowance, prerequisites, official task/skill IDs, checked sources/date and verification status.
2. Measurable learning objectives tied to the day's existing exit test.
3. Plain-language explanations, a concrete worked example and the relevant service comparisons.
4. The scheduled exercise or diagram, with links to its lab instructions and expected evidence.
5. Original practice or recall checks, with explanations and references where questions are generated.
6. The unchanged roadmap exit test, a short recap and unresolved gaps or optional follow-up.

Assessment and review days should have instructions appropriate to that day rather than an invented technical lesson.

## Lab standards

- Use fictional provider policies and sanitized fixtures. Preserve the roadmap's two-tenant access boundary, source citations, abstention behavior and read-only tool.
- Use TypeScript and AWS SDK for JavaScript v3 for the main assistant. Name and justify any separate language/runtime required by a selected official tool.
- Record prerequisites, versions, account/Region/model requirements, permissions, setup, commands, expected observations, failure cases and cleanup. Include expected costs or billable resources, supported alternatives and a diagram-only path when the roadmap permits one.
- Keep credentials, account identifiers and sensitive prompts/documents out of committed examples and logs. Derive tenant authorization from authenticated server-side identity; content filtering or retrieval instructions do not establish authorization.
- Define success before execution. For a change in retrieval, prompting or performance, keep a baseline, a controlled comparison and the relevant quality measure.
- Distinguish a documented procedure, a reviewed diagram and an executed lab. Record actual commands, environment, results and date before calling a lab tested. Do not fabricate outputs.
- Inventory separately billed dependencies and verify their cleanup. Repository initialization does not authorize deploying resources or purchasing subscriptions.

## Assessment standards

- Generate original scenario questions aligned to named official skills. Include the deciding constraint, correct answer, rationale for every option and supporting sources. State how many answers a multiple-response item requires.
- Do not reproduce protected question banks, official assessment questions or recalled live exam questions. Store only sanitized score summaries and error classifications from external assessments.
- Preserve the plan's untouched assessment sets: Day 02 pretest, Day 21 independent mock and Day 26 official practice exam, with the specified fallbacks. Daily drills must not expose reserved items.
- Track wrong answers and correct guesses by skill ID, error category, strongest distractor, deciding fact and fresh retest evidence. Keep held-out evaluation cases separate from tuning cases.
- Distinguish raw percentages from AWS scaled scores. Do not convert between them, equate 750 with 75%, or present a practice target as an AWS pass guarantee.

## Verification and progress rules

- **Research done:** relevant skill statements/examples and current implementation sources have been read, claims and constraints recorded, and material uncertainties resolved or explicitly blocked.
- **Generation done:** the requested artifact exists, follows these standards and maps to its intended skills. This means a draft exists, not that it has passed review.
- **Verification done:** a recorded review checks scope, factual accuracy, internal consistency, links, answer rationales and the exit-test path. Execute any code needed to substantiate a claim of tested behavior; otherwise label it unexecuted.
- **Learner done:** the learner supplies evidence of passing the exit test. Authoring or reviewing material cannot establish learner mastery.
- Keep all four states separate in PROGRESS.md. Initialization and blueprint checks do not mark daily research, lessons, labs or study complete.
- Replace pending matrix evidence with real relative links to research, teaching, assessment and review artifacts as they become available. Never add a working-looking link to a file that does not exist.
- Check that the matrix has every current official skill exactly once, domain weights total 100%, day links resolve, and the roadmap is unchanged unless its modification was requested. Review appendix coverage separately.
- Report findings as blockers, qualified risks or acceptable choices with evidence. Close findings only after a recorded correction or explicit resolution.
