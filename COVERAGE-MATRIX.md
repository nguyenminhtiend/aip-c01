# AIP-C01 coverage matrix

**Official scope checked: 2026-12-07.** Source: the current English [AWS exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html). See the [source register](research/README.md) and [initialization review](reviews/initialization.md).

This matrix preserves the study-day assignments in [plan.md](plan.md). Skill IDs are official; task titles and focus labels below are brief study aids. Read the linked full AWS statements, including their examples, before treating a skill as addressed. Some mapped days provide prerequisites or review rather than the main explanation.

**Domain 1 research is available for all 28 skills** in [research/domain-01.md](research/domain-01.md), with a [recorded research review](reviews/domain-01-research.md). **Domain 2 research is available for all 25 skills** in [research/domain-02.md](research/domain-02.md), with its [research review](reviews/domain-02-research.md). **Domain 3 research is available for all 15 skills** in [research/domain-03.md](research/domain-03.md), with its [research review](reviews/domain-03-research.md). **Domain 4 research is available for all 16 skills** in [research/domain-04.md](research/domain-04.md), with its [research review](reviews/domain-04-research.md). [Day 01 orientation and baseline instructions](#day-01-orientation-and-diagnostic) are generated and document-reviewed. [Day 03 teaching, executable lab source and original drill](lessons/day-03.md) are generated with [source/document and local-code verification](reviews/day-03-review.md). Live model measurements, assessment results and learner evidence remain pending. A planned day or researched skill is not a verified lesson or learner mastery; track those separate states in [PROGRESS.md](PROGRESS.md).

## Domain baseline

Weights apply to scored exam content, not guaranteed question counts or prescribed study hours. The published guide and appendices are non-exhaustive and can change.

| Domain | Official domain | Weight | Tasks | Skills |
|---|---|---:|---:|---:|
| D1 | [Foundation Model Integration, Data Management, and Compliance](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html) | 31% | 6 | 28 |
| D2 | [Implementation and Integration](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html) | 26% | 5 | 25 |
| D3 | [AI Safety, Security, and Governance](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html) | 20% | 4 | 15 |
| D4 | [Operational Efficiency and Optimization for GenAI Applications](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html) | 12% | 3 | 16 |
| D5 | [Testing, Validation, and Troubleshooting](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain5.html) | 11% | 2 | 14 |
| **Total** | | **100%** | **20** | **98** |

## Day 01 orientation and diagnostic

The [Day 01 lesson](lessons/day-01.md) maps all five domains and 20 tasks within the unchanged one-hour baseline activity. Its [task self-check](assessments/day-01-diagnostic-template.md#task-self-assessment) lists each task and its official skill range. These are orientation/diagnostic links, not additional skill-to-day assignments or implementation/mastery evidence; the 98 skill rows below retain their original mappings and identify technical evidence separately.

| Domain | Tasks oriented and self-assessed | Evidence |
|---|---|---|
| D1 | 1.1–1.6 | [Task map](lessons/day-01.md#after-the-assessment-blueprint-overview); [self-check](assessments/day-01-diagnostic-template.md#task-self-assessment) |
| D2 | 2.1–2.5 | [Task map](lessons/day-01.md#after-the-assessment-blueprint-overview); [self-check](assessments/day-01-diagnostic-template.md#task-self-assessment) |
| D3 | 3.1–3.4 | [Task map](lessons/day-01.md#after-the-assessment-blueprint-overview); [self-check](assessments/day-01-diagnostic-template.md#task-self-assessment) |
| D4 | 4.1–4.3 | [Task map](lessons/day-01.md#after-the-assessment-blueprint-overview); [self-check](assessments/day-01-diagnostic-template.md#task-self-assessment) |
| D5 | 5.1–5.2 | [Task map](lessons/day-01.md#after-the-assessment-blueprint-overview); [self-check](assessments/day-01-diagnostic-template.md#task-self-assessment) |

Research: [dated source/claim checks](research/day-01-baseline-and-exam-map.md). Assessment: [official-set access and cold-attempt procedure](assessments/day-01-baseline.md), [blank diagnostic and weakest-task method](assessments/day-01-diagnostic-template.md). Verification: [recorded Day 01 review](reviews/day-01-review.md). Learner: **not started**; no result file or weakest-task result has been supplied. Public URLs are reachable; signed-in resource access and assessment behavior are unverified. Appendix orientation does not complete any per-entry appendix audit.

## Day 02 assessment checkpoint

The [Day 02 guide](lessons/day-02.md) and [result template](assessments/day-02-result.md) provide a three-hour timed diagnostic across D1 tasks 1.1–1.6, D2 2.1–2.5, D3 3.1–3.4, D4 4.1–4.3 and D5 5.1–5.2. This is intended assessment scope, not evidence that a form samples all 98 skills. Actual question-to-skill mappings and learner performance remain **pending**. The 98 skill rows retain their original roadmap assignments; later technical evidence is tracked separately.

| Stage | Day 02 evidence | Limits |
|---|---|---|
| Research | [Dated source, subscription and access checks](research/day-02-pretest.md) | Public URLs checked; signed-in title, access, timer/count and report behavior pending. |
| Generation | [Assessment instructions](lessons/day-02.md), [first-attempt and diagnostic template](assessments/day-02-result.md) | Full 3 h reserved for assessment; explanation review in Day 03. No new questions or technical lab. |
| Verification | [Day 02 review](reviews/day-02-review.md) | Document/source review; no assessment execution or learner result. |
| Learner | [Pending first-attempt record](assessments/day-02-result.md#exit-test-evidence-and-later-review-status) | Exit test pending: save first-attempt results and flag time-pressure misses. |

Day 01 results remain pending. Day 21's independent mock and Day 26's separate Official Practice Exam remain reserved. This checkpoint does not complete any skill or appendix entry and does not add study time.

## Day 03 technical evidence

The [120-minute lesson](lessons/day-03.md) covers all ten mapped skills across D1/D2/D4/D5 with [dated claims and limits](research/day-03-model-apis.md), a [TypeScript adapter/paired experiment](labs/day-03-model-apis/README.md), [ten original questions and option rationales](assessments/day-03-quiz.md), and [recorded source/document/local checks](reviews/day-03-review.md). Generation and local verification are complete; the AWS benchmark is **unexecuted**, pretest review inputs remain pending, and learner completion is **not started**.

Coverage is explicitly partial where later mapped days own depth: enterprise/queued/browser integration on Day 13, deployment on Days 11/12, optimization on Day 18, and a controlled parameter change on Day 20. The local subject fixture is not production authentication. Appendix context below does not complete a category audit. No skill/day assignment, domain weight, reserved assessment or roadmap exit test has changed.

## Skill-to-roadmap coverage

### D1 — Foundation Model Integration, Data Management, and Compliance

Research checked 2026-12-07: 6 tasks / 28 skills. Links below identify skill-specific knowledge, services, decisions, limitations, sources and proposed exercises. Document review is recorded; cloud execution and daily exit tests are unverified.

#### 1.1 — Design a solution

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html#ai-professional-01-task-1-1)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 1.1.1 | Requirements and architecture | [03](plan.md#day-03--requirements-and-model-apis-2-h), [11](plan.md#day-11--choose-inference-and-deployment-15-h), [13](plan.md#day-13--enterprise-apis-and-events-15-h) | [Research](research/domain-01.md#111--requirements-and-architecture); [Day 03 claims](research/day-03-model-apis.md#dated-claim-register); [lesson](lessons/day-03.md), [lab](labs/day-03-model-apis/README.md), [drill](assessments/day-03-quiz.md), [local/document review](reviews/day-03-review.md); daily depth only, live/learner evidence pending |
| 1.1.2 | Proof-of-concept validation | [03](plan.md#day-03--requirements-and-model-apis-2-h) | [Research](research/domain-01.md#112--proof-of-concept); [Day 03 claims](research/day-03-model-apis.md#dated-claim-register); [lesson](lessons/day-03.md), [lab](labs/day-03-model-apis/README.md), [drill](assessments/day-03-quiz.md), [local/document review](reviews/day-03-review.md); daily depth only, live/learner evidence pending |
| 1.1.3 | Reusable components and architecture checks | [03](plan.md#day-03--requirements-and-model-apis-2-h), [12](plan.md#day-12--customize-release-and-roll-back-2-h) | [Research](research/domain-01.md#113--reusable-components-and-architecture-checks); [Day 03 claims](research/day-03-model-apis.md#dated-claim-register); [lesson](lessons/day-03.md), [lab](labs/day-03-model-apis/README.md), [drill](assessments/day-03-quiz.md), [local/document review](reviews/day-03-review.md); daily depth only, live/learner evidence pending |

#### 1.2 — Choose and manage models

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html#ai-professional-01-task-1-2)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 1.2.1 | Model capability selection | [03](plan.md#day-03--requirements-and-model-apis-2-h) | [Research](research/domain-01.md#121--model-capabilities-and-limitations); [Day 03 claims](research/day-03-model-apis.md#dated-claim-register); [lesson](lessons/day-03.md), [lab](labs/day-03-model-apis/README.md), [drill](assessments/day-03-quiz.md), [local/document review](reviews/day-03-review.md); daily depth only, live/learner evidence pending |
| 1.2.2 | Configurable provider switching | [13](plan.md#day-13--enterprise-apis-and-events-15-h), [24](plan.md#day-24--repair-the-next-gap-15-h) | [Research](research/domain-01.md#122--configuration-driven-provider-switching); teaching/assessment pending |
| 1.2.3 | Resilience and regional fallback | [10](plan.md#day-10--orchestrate-with-step-functions-2-h), [11](plan.md#day-11--choose-inference-and-deployment-15-h), [13](plan.md#day-13--enterprise-apis-and-events-15-h), [24](plan.md#day-24--repair-the-next-gap-15-h) | [Research](research/domain-01.md#123--resilience-and-regional-fallback); teaching/assessment pending |
| 1.2.4 | Customized-model deployment lifecycle | [12](plan.md#day-12--customize-release-and-roll-back-2-h) | [Research](research/domain-01.md#124--customized-model-release-and-retirement); teaching/assessment pending |

#### 1.3 — Prepare inputs

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html#ai-professional-01-task-1-3)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 1.3.1 | Input quality validation | [04](plan.md#day-04--validate-and-ingest-source-data-2-h) | [Research](research/domain-01.md#131--input-quality-validation); teaching/assessment pending |
| 1.3.2 | Multimodal processing paths | [04](plan.md#day-04--validate-and-ingest-source-data-2-h) | [Research](research/domain-01.md#132--text-images-audio-and-tables); teaching/assessment pending |
| 1.3.3 | Model-specific input formatting | [03](plan.md#day-03--requirements-and-model-apis-2-h), [04](plan.md#day-04--validate-and-ingest-source-data-2-h) | [Research](research/domain-01.md#133--model-specific-inference-inputs); [Day 03 claims](research/day-03-model-apis.md#dated-claim-register); [lesson](lessons/day-03.md), [lab](labs/day-03-model-apis/README.md), [drill](assessments/day-03-quiz.md), [local/document review](reviews/day-03-review.md); daily depth only, live/learner evidence pending |
| 1.3.4 | Input normalization and enrichment | [04](plan.md#day-04--validate-and-ingest-source-data-2-h) | [Research](research/domain-01.md#134--normalize-and-enrich-source-input); teaching/assessment pending |

#### 1.4 — Design and maintain a vector store

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html#ai-professional-01-task-1-4)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 1.4.1 | Vector-store architecture | [05](plan.md#day-05--build-the-knowledge-base-2-h) | [Research](research/domain-01.md#141--architecture-for-semantic-retrieval); teaching/assessment pending |
| 1.4.2 | Retrieval metadata design | [05](plan.md#day-05--build-the-knowledge-base-2-h), [15](plan.md#day-15--tenant-access-and-privacy-2-h) | [Research](research/domain-01.md#142--retrieval-metadata-and-tenant-boundaries); teaching/assessment pending |
| 1.4.3 | Index scaling strategies | [05](plan.md#day-05--build-the-knowledge-base-2-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-01.md#143--index-scaling-and-organization); teaching/assessment pending |
| 1.4.4 | Repository and wiki integration | [04](plan.md#day-04--validate-and-ingest-source-data-2-h), [05](plan.md#day-05--build-the-knowledge-base-2-h) | [Research](research/domain-01.md#144--repository-and-wiki-connectors); teaching/assessment pending |
| 1.4.5 | Source refresh and synchronization | [05](plan.md#day-05--build-the-knowledge-base-2-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-01.md#145--refresh-and-synchronization); teaching/assessment pending |

#### 1.5 — Retrieve the right evidence

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html#ai-professional-01-task-1-5)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 1.5.1 | Document segmentation | [05](plan.md#day-05--build-the-knowledge-base-2-h), [06](plan.md#day-06--diagnose-retrieval-quality-2-h) | [Research](research/domain-01.md#151--document-segmentation); teaching/assessment pending |
| 1.5.2 | Embedding selection and configuration | [05](plan.md#day-05--build-the-knowledge-base-2-h), [06](plan.md#day-06--diagnose-retrieval-quality-2-h), [18](plan.md#day-18--cost-latency-and-quotas-15-h) | [Research](research/domain-01.md#152--embedding-model-and-dimensions); teaching/assessment pending |
| 1.5.3 | Vector search deployment | [05](plan.md#day-05--build-the-knowledge-base-2-h) | [Research](research/domain-01.md#153--deploy-and-configure-vector-search); teaching/assessment pending |
| 1.5.4 | Search strategies and reranking | [06](plan.md#day-06--diagnose-retrieval-quality-2-h) | [Research](research/domain-01.md#154--keywords-semantics-hybrid-search-and-reranking); teaching/assessment pending |
| 1.5.5 | Query expansion and decomposition | [06](plan.md#day-06--diagnose-retrieval-quality-2-h) | [Research](research/domain-01.md#155--query-expansion-decomposition-and-transformation); teaching/assessment pending |
| 1.5.6 | Standardized retrieval access | [08](plan.md#day-08--tool-use-and-agent-choices-2-h), [09](plan.md#day-09--run-an-agent-2-h) | [Research](research/domain-01.md#156--standard-retrieval-interfaces); teaching/assessment pending |

#### 1.6 — Govern prompts

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html#ai-professional-01-task-1-6)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 1.6.1 | Instructions and response constraints | [07](plan.md#day-07--version-and-test-prompts-1-h) | [Research](research/domain-01.md#161--instructions-and-output-constraints); teaching/assessment pending |
| 1.6.2 | Clarification and conversation context | [07](plan.md#day-07--version-and-test-prompts-1-h), [10](plan.md#day-10--orchestrate-with-step-functions-2-h) | [Research](research/domain-01.md#162--clarification-and-conversation-context); teaching/assessment pending |
| 1.6.3 | Prompt versioning and approval | [07](plan.md#day-07--version-and-test-prompts-1-h), [16](plan.md#day-16--safety-governance-and-fairness-2-h) | [Research](research/domain-01.md#163--prompt-versions-approval-and-audit); teaching/assessment pending |
| 1.6.4 | Prompt regression checks | [07](plan.md#day-07--version-and-test-prompts-1-h), [10](plan.md#day-10--orchestrate-with-step-functions-2-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | [Research](research/domain-01.md#164--prompt-quality-and-regression); teaching/assessment pending |
| 1.6.5 | Iterative prompt refinement | [07](plan.md#day-07--version-and-test-prompts-1-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | [Research](research/domain-01.md#165--iterative-prompt-refinement); teaching/assessment pending |
| 1.6.6 | Conditional prompt chains | [07](plan.md#day-07--version-and-test-prompts-1-h), [10](plan.md#day-10--orchestrate-with-step-functions-2-h) | [Research](research/domain-01.md#166--conditional-prompt-chains); teaching/assessment pending |

### D2 — Implementation and Integration

Research checked 2026-12-07: 5 tasks / 25 skills. Skill links record knowledge, services, trade-offs, limitations, verified sources and proposed low-cost exercises. This is source/document verification; cloud execution and daily exit tests remain unverified.

#### 2.1 — Design agents and tools

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html#ai-professional-01-task-2-1)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 2.1.1 | Agent memory and state | [09](plan.md#day-09--run-an-agent-2-h) | [Research](research/domain-02.md#211--agent-memory-and-state); teaching/assessment pending |
| 2.1.2 | Structured task decomposition | [08](plan.md#day-08--tool-use-and-agent-choices-2-h), [10](plan.md#day-10--orchestrate-with-step-functions-2-h) | [Research](research/domain-02.md#212--structured-task-decomposition); teaching/assessment pending |
| 2.1.3 | Timeouts and execution limits | [09](plan.md#day-09--run-an-agent-2-h), [10](plan.md#day-10--orchestrate-with-step-functions-2-h) | [Research](research/domain-02.md#213--execution-limits-and-failure-boundaries); teaching/assessment pending |
| 2.1.4 | Specialists and ensemble coordination | [14](plan.md#day-14--integration-and-service-sweep-1-h) | [Research](research/domain-02.md#214--specialists-and-ensemble-coordination); teaching/assessment pending |
| 2.1.5 | Human review and feedback | [09](plan.md#day-09--run-an-agent-2-h), [10](plan.md#day-10--orchestrate-with-step-functions-2-h) | [Research](research/domain-02.md#215--human-review-feedback-and-resumption); teaching/assessment pending |
| 2.1.6 | Validated tool execution | [08](plan.md#day-08--tool-use-and-agent-choices-2-h), [09](plan.md#day-09--run-an-agent-2-h) | [Research](research/domain-02.md#216--validated-tool-execution); teaching/assessment pending |
| 2.1.7 | MCP hosting and clients | [09](plan.md#day-09--run-an-agent-2-h), [14](plan.md#day-14--integration-and-service-sweep-1-h) | [Research](research/domain-02.md#217--mcp-hosting-and-clients); teaching/assessment pending |

#### 2.2 — Deploy models

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html#ai-professional-01-task-2-2)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 2.2.1 | Inference deployment choices | [11](plan.md#day-11--choose-inference-and-deployment-15-h) | [Research](research/domain-02.md#221--inference-deployment-choices); teaching/assessment pending |
| 2.2.2 | Model loading and GPU sizing | [11](plan.md#day-11--choose-inference-and-deployment-15-h) | [Research](research/domain-02.md#222--model-loading-memory-and-token-capacity); teaching/assessment pending |
| 2.2.3 | Smaller models and cascading | [11](plan.md#day-11--choose-inference-and-deployment-15-h), [18](plan.md#day-18--cost-latency-and-quotas-15-h) | [Research](research/domain-02.md#223--smaller-models-and-cascading); teaching/assessment pending |

#### 2.3 — Integrate enterprise systems

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html#ai-professional-01-task-2-3)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 2.3.1 | Legacy connectivity and synchronization | [13](plan.md#day-13--enterprise-apis-and-events-15-h) | [Research](research/domain-02.md#231--legacy-connectivity-and-synchronization); teaching/assessment pending |
| 2.3.2 | Events and webhook integration | [13](plan.md#day-13--enterprise-apis-and-events-15-h) | [Research](research/domain-02.md#232--microservices-webhooks-and-events); teaching/assessment pending |
| 2.3.3 | Federation and access boundaries | [13](plan.md#day-13--enterprise-apis-and-events-15-h), [15](plan.md#day-15--tenant-access-and-privacy-2-h) | [Research](research/domain-02.md#233--federation-and-access-boundaries); teaching/assessment pending |
| 2.3.4 | Hybrid integration and residency | [13](plan.md#day-13--enterprise-apis-and-events-15-h), [24](plan.md#day-24--repair-the-next-gap-15-h) | [Research](research/domain-02.md#234--hybrid-connectivity-edge-and-residency); teaching/assessment pending |
| 2.3.5 | Release pipelines and AI gateways | [12](plan.md#day-12--customize-release-and-roll-back-2-h), [13](plan.md#day-13--enterprise-apis-and-events-15-h) | [Research](research/domain-02.md#235--release-pipelines-and-ai-gateways); teaching/assessment pending |

#### 2.4 — Integrate model APIs

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html#ai-professional-01-task-2-4)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 2.4.1 | Synchronous and queued calls | [03](plan.md#day-03--requirements-and-model-apis-2-h), [13](plan.md#day-13--enterprise-apis-and-events-15-h) | [Research](research/domain-02.md#241--synchronous-requests-and-queued-jobs); [Day 03 claims](research/day-03-model-apis.md#dated-claim-register); [lesson](lessons/day-03.md), [lab](labs/day-03-model-apis/README.md), [drill](assessments/day-03-quiz.md), [local/document review](reviews/day-03-review.md); daily depth only, live/learner evidence pending |
| 2.4.2 | Streaming response delivery | [03](plan.md#day-03--requirements-and-model-apis-2-h), [13](plan.md#day-13--enterprise-apis-and-events-15-h) | [Research](research/domain-02.md#242--streaming-delivery); [Day 03 claims](research/day-03-model-apis.md#dated-claim-register); [lesson](lessons/day-03.md), [lab](labs/day-03-model-apis/README.md), [drill](assessments/day-03-quiz.md), [local/document review](reviews/day-03-review.md); daily depth only, live/learner evidence pending |
| 2.4.3 | Rate limits and recovery | [13](plan.md#day-13--enterprise-apis-and-events-15-h), [18](plan.md#day-18--cost-latency-and-quotas-15-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-02.md#243--rate-limits-and-recovery); teaching/assessment pending |
| 2.4.4 | Model routing decisions | [10](plan.md#day-10--orchestrate-with-step-functions-2-h), [11](plan.md#day-11--choose-inference-and-deployment-15-h), [13](plan.md#day-13--enterprise-apis-and-events-15-h), [24](plan.md#day-24--repair-the-next-gap-15-h) | [Research](research/domain-02.md#244--model-routing-decisions); teaching/assessment pending |

#### 2.5 — Build application workflows

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html#ai-professional-01-task-2-5)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 2.5.1 | GenAI API contracts | [13](plan.md#day-13--enterprise-apis-and-events-15-h) | [Research](research/domain-02.md#251--genai-api-contracts); teaching/assessment pending |
| 2.5.2 | Declarative and API-first interfaces | [07](plan.md#day-07--version-and-test-prompts-1-h), [14](plan.md#day-14--integration-and-service-sweep-1-h) | [Research](research/domain-02.md#252--declarative-ui-api-first-and-visual-workflows); teaching/assessment pending |
| 2.5.3 | Document and CRM workflows | [04](plan.md#day-04--validate-and-ingest-source-data-2-h), [13](plan.md#day-13--enterprise-apis-and-events-15-h) | [Research](research/domain-02.md#253--document-and-crm-workflows); teaching/assessment pending |
| 2.5.4 | Verified coding assistance | [14](plan.md#day-14--integration-and-service-sweep-1-h) | [Research](research/domain-02.md#254--verified-coding-assistance); teaching/assessment pending |
| 2.5.5 | Agents versus prompt chains | [08](plan.md#day-08--tool-use-and-agent-choices-2-h), [14](plan.md#day-14--integration-and-service-sweep-1-h) | [Research](research/domain-02.md#255--agents-versus-prompt-chains); teaching/assessment pending |
| 2.5.6 | Integration failure investigation | [14](plan.md#day-14--integration-and-service-sweep-1-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-02.md#256--integration-failure-investigation); teaching/assessment pending |

### D3 — AI Safety, Security, and Governance

Research checked 2026-12-07: 4 tasks / 15 skills. Skill links record technical knowledge, services, selection criteria, limitations, verified sources and proposed exercises. This is source/document verification; cloud execution and daily exit tests remain unverified.

#### 3.1 — Apply safety controls

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html#ai-professional-01-task-3-1)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 3.1.1 | Input moderation | [16](plan.md#day-16--safety-governance-and-fairness-2-h) | [Research](research/domain-03.md#311--input-moderation); teaching/assessment pending |
| 3.1.2 | Output safety checks | [16](plan.md#day-16--safety-governance-and-fairness-2-h) | [Research](research/domain-03.md#312--output-safety-and-deterministic-result-paths); teaching/assessment pending |
| 3.1.3 | Grounding and accuracy checks | [16](plan.md#day-16--safety-governance-and-fairness-2-h), [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h) | [Research](research/domain-03.md#313--grounding-accuracy-and-structure); teaching/assessment pending |
| 3.1.4 | Layered safety controls | [15](plan.md#day-15--tenant-access-and-privacy-2-h), [16](plan.md#day-16--safety-governance-and-fairness-2-h) | [Research](research/domain-03.md#314--independent-controls-at-each-boundary); teaching/assessment pending |
| 3.1.5 | Adversarial-input detection | [16](plan.md#day-16--safety-governance-and-fairness-2-h) | [Research](research/domain-03.md#315--adversarial-input-detection); teaching/assessment pending |

#### 3.2 — Protect data

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html#ai-professional-01-task-3-2)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 3.2.1 | Private connectivity and authorization | [15](plan.md#day-15--tenant-access-and-privacy-2-h) | [Research](research/domain-03.md#321--private-connectivity-and-tenant-authorization); teaching/assessment pending |
| 3.2.2 | Privacy and data retention | [15](plan.md#day-15--tenant-access-and-privacy-2-h) | [Research](research/domain-03.md#322--sensitive-data-discovery-retention-and-privacy); teaching/assessment pending |
| 3.2.3 | Masking and anonymization | [15](plan.md#day-15--tenant-access-and-privacy-2-h) | [Research](research/domain-03.md#323--masking-pseudonymization-and-useful-answers); teaching/assessment pending |

#### 3.3 — Govern models and evidence

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html#ai-professional-01-task-3-3)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 3.3.1 | Model documentation and lineage | [16](plan.md#day-16--safety-governance-and-fairness-2-h) | [Research](research/domain-03.md#331--model-documentation-and-data-lineage); teaching/assessment pending |
| 3.3.2 | Source attribution and audit | [04](plan.md#day-04--validate-and-ingest-source-data-2-h), [16](plan.md#day-16--safety-governance-and-fairness-2-h) | [Research](research/domain-03.md#332--source-attribution-and-audit-events); teaching/assessment pending |
| 3.3.3 | Organizational oversight | [16](plan.md#day-16--safety-governance-and-fairness-2-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | [Research](research/domain-03.md#333--organizational-oversight-and-release-decisions); teaching/assessment pending |
| 3.3.4 | Continuous governance and redaction | [16](plan.md#day-16--safety-governance-and-fairness-2-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | [Research](research/domain-03.md#334--continuous-monitoring-redaction-and-remediation); teaching/assessment pending |

#### 3.4 — Evaluate responsible AI

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html#ai-professional-01-task-3-4)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 3.4.1 | Explanations and uncertainty evidence | [08](plan.md#day-08--tool-use-and-agent-choices-2-h), [16](plan.md#day-16--safety-governance-and-fairness-2-h) | [Research](research/domain-03.md#341--explanations-and-uncertainty-evidence); teaching/assessment pending |
| 3.4.2 | Fairness evaluation | [16](plan.md#day-16--safety-governance-and-fairness-2-h), [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h) | [Research](research/domain-03.md#342--fairness-evaluation-and-controlled-comparisons); teaching/assessment pending |
| 3.4.3 | Policy enforcement and ownership | [16](plan.md#day-16--safety-governance-and-fairness-2-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | [Research](research/domain-03.md#343--policy-enforcement-and-accountable-exceptions); teaching/assessment pending |

### D4 — Operational Efficiency and Optimization for GenAI Applications

Research checked 2026-12-07: 3 tasks / 16 skills. Skill links record knowledge, services, selection criteria, limitations, verified sources and proposed exercises. Source/document review is recorded; benchmarks, cloud execution and daily exit tests remain unverified.

#### 4.1 — Manage cost and capacity

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html#ai-professional-01-task-4-1)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 4.1.1 | Token use and context reduction | [18](plan.md#day-18--cost-latency-and-quotas-15-h) | [Research](research/domain-04.md#411--token-use-and-context-reduction); teaching/assessment pending |
| 4.1.2 | Cost-aware model selection | [11](plan.md#day-11--choose-inference-and-deployment-15-h), [18](plan.md#day-18--cost-latency-and-quotas-15-h) | [Research](research/domain-04.md#412--cost-aware-model-selection); teaching/assessment pending |
| 4.1.3 | Batching and capacity utilization | [11](plan.md#day-11--choose-inference-and-deployment-15-h), [18](plan.md#day-18--cost-latency-and-quotas-15-h) | [Research](research/domain-04.md#413--batching-and-capacity-utilization); teaching/assessment pending |
| 4.1.4 | Caching and invalidation | [18](plan.md#day-18--cost-latency-and-quotas-15-h) | [Research](research/domain-04.md#414--caching-and-invalidation); teaching/assessment pending |

#### 4.2 — Tune performance

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html#ai-professional-01-task-4-2)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 4.2.1 | Latency and responsiveness | [03](plan.md#day-03--requirements-and-model-apis-2-h), [18](plan.md#day-18--cost-latency-and-quotas-15-h) | [Research](research/domain-04.md#421--latency-and-responsiveness); [Day 03 claims](research/day-03-model-apis.md#dated-claim-register); [lesson](lessons/day-03.md), [lab](labs/day-03-model-apis/README.md), [drill](assessments/day-03-quiz.md), [local/document review](reviews/day-03-review.md); daily depth only, live/learner evidence pending |
| 4.2.2 | Retrieval speed and relevance | [06](plan.md#day-06--diagnose-retrieval-quality-2-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-04.md#422--retrieval-speed-and-relevance); teaching/assessment pending |
| 4.2.3 | Concurrency and token throughput | [18](plan.md#day-18--cost-latency-and-quotas-15-h) | [Research](research/domain-04.md#423--concurrency-and-token-throughput); teaching/assessment pending |
| 4.2.4 | Sampling-parameter comparisons | [03](plan.md#day-03--requirements-and-model-apis-2-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | [Research](research/domain-04.md#424--model-parameter-comparisons); [Day 03 claims](research/day-03-model-apis.md#dated-claim-register); [lesson](lessons/day-03.md), [lab](labs/day-03-model-apis/README.md), [drill](assessments/day-03-quiz.md), [local/document review](reviews/day-03-review.md); daily depth only, live/learner evidence pending |
| 4.2.5 | Token capacity and headroom | [11](plan.md#day-11--choose-inference-and-deployment-15-h), [18](plan.md#day-18--cost-latency-and-quotas-15-h) | [Research](research/domain-04.md#425--token-capacity-and-headroom); teaching/assessment pending |
| 4.2.6 | End-to-end performance profiling | [18](plan.md#day-18--cost-latency-and-quotas-15-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-04.md#426--end-to-end-performance-profiling); teaching/assessment pending |

#### 4.3 — Observe the system

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html#ai-professional-01-task-4-3)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 4.3.1 | Application and business observability | [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-04.md#431--application-and-business-observability); teaching/assessment pending |
| 4.3.2 | Quality and cost monitoring | [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-04.md#432--quality-token-and-cost-monitoring); teaching/assessment pending |
| 4.3.3 | Dashboards and forensic evidence | [19](plan.md#day-19--observability-and-fault-isolation-15-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | [Research](research/domain-04.md#433--dashboards-and-forensic-evidence); teaching/assessment pending |
| 4.3.4 | Tool and coordination metrics | [09](plan.md#day-09--run-an-agent-2-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-04.md#434--tool-and-coordination-metrics); teaching/assessment pending |
| 4.3.5 | Vector-store health and freshness | [05](plan.md#day-05--build-the-knowledge-base-2-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-04.md#435--vector-store-health-and-freshness); teaching/assessment pending |
| 4.3.6 | GenAI regression investigation | [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Research](research/domain-04.md#436--genai-regression-investigation); teaching/assessment pending |

### D5 — Testing, Validation, and Troubleshooting

[Day 03 research](research/day-03-model-apis.md) provides selected implementation evidence for 5.2.2, with local failure-handling checks. The remaining 13 D5 skills still await detailed implementation research; no live troubleshooting or learner mastery is established.

#### 5.1 — Evaluate the application

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain5.html#ai-professional-01-task-5-1)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 5.1.1 | Answer quality metrics | [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h) | Pending |
| 5.1.2 | Model and configuration comparisons | [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | Pending |
| 5.1.3 | User feedback and annotation | [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | Pending |
| 5.1.4 | Continuous quality gates | [20](plan.md#day-20--regression-and-release-decisions-1-h) | Pending |
| 5.1.5 | Human and automated evaluation | [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h) | Pending |
| 5.1.6 | Retrieval evaluation | [06](plan.md#day-06--diagnose-retrieval-quality-2-h), [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h) | Pending |
| 5.1.7 | Agent outcome evaluation | [09](plan.md#day-09--run-an-agent-2-h), [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h) | Pending |
| 5.1.8 | Stakeholder performance reporting | [20](plan.md#day-20--regression-and-release-decisions-1-h) | Pending |
| 5.1.9 | Update and canary validation | [12](plan.md#day-12--customize-release-and-roll-back-2-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | Pending |

#### 5.2 — Diagnose failures

[Official skill statements and examples](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain5.html#ai-professional-01-task-5-2)

| Skill ID | Focus (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| 5.2.1 | Overflow and truncation diagnostics | [19](plan.md#day-19--observability-and-fault-isolation-15-h) | Pending |
| 5.2.2 | API and tool mismatches | [03](plan.md#day-03--requirements-and-model-apis-2-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | [Day 03 research](research/day-03-model-apis.md#scope-and-completeness); [lesson](lessons/day-03.md), [lab](labs/day-03-model-apis/README.md), [drill](assessments/day-03-quiz.md), [local/document review](reviews/day-03-review.md); daily depth only, live/learner evidence pending |
| 5.2.3 | Prompt failure reproduction | [07](plan.md#day-07--version-and-test-prompts-1-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | Pending |
| 5.2.4 | Retrieval and embedding repairs | [05](plan.md#day-05--build-the-knowledge-base-2-h), [06](plan.md#day-06--diagnose-retrieval-quality-2-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h) | Pending |
| 5.2.5 | Prompt maintenance and observability | [07](plan.md#day-07--version-and-test-prompts-1-h), [19](plan.md#day-19--observability-and-fault-isolation-15-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | Pending |

## Technology and concept appendix

[Official concept list](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html). C01-C20 are local tracking references in the source-list order, not AWS skill IDs. These assignments use existing roadmap exercises and the Day 25 sweep; they add no study days.

| Ref | Concept (study aid) | Roadmap days | Evidence |
|---|---|---|---|
| C01 | Retrieval-augmented answers | [05](plan.md#day-05--build-the-knowledge-base-2-h), [06](plan.md#day-06--diagnose-retrieval-quality-2-h), [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h) | Pending |
| C02 | Embeddings and vector stores | [05](plan.md#day-05--build-the-knowledge-base-2-h), [06](plan.md#day-06--diagnose-retrieval-quality-2-h) | Pending |
| C03 | Prompt design and control | [07](plan.md#day-07--version-and-test-prompts-1-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | Pending |
| C04 | Model integration | [03](plan.md#day-03--requirements-and-model-apis-2-h), [11](plan.md#day-11--choose-inference-and-deployment-15-h), [13](plan.md#day-13--enterprise-apis-and-events-15-h) | [Day 03 API context](research/day-03-model-apis.md#appendix-context); partial, deployment/enterprise depth pending |
| C05 | Agent systems | [08](plan.md#day-08--tool-use-and-agent-choices-2-h), [09](plan.md#day-09--run-an-agent-2-h), [14](plan.md#day-14--integration-and-service-sweep-1-h) | Pending |
| C06 | Responsible AI | [16](plan.md#day-16--safety-governance-and-fairness-2-h) | Pending |
| C07 | Moderation and safe content | [16](plan.md#day-16--safety-governance-and-fairness-2-h) | Pending |
| C08 | Evaluation and validation | [17](plan.md#day-17--evaluate-retrieval-answers-and-tools-2-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | Pending |
| C09 | AI workload cost | [18](plan.md#day-18--cost-latency-and-quotas-15-h) | Pending |
| C10 | Application performance | [18](plan.md#day-18--cost-latency-and-quotas-15-h) | Pending |
| C11 | Monitoring and tracing | [19](plan.md#day-19--observability-and-fault-isolation-15-h) | Pending |
| C12 | Security and governance | [15](plan.md#day-15--tenant-access-and-privacy-2-h), [16](plan.md#day-16--safety-governance-and-fairness-2-h) | Pending |
| C13 | API integration design | [13](plan.md#day-13--enterprise-apis-and-events-15-h) | Pending |
| C14 | Event-based integration | [13](plan.md#day-13--enterprise-apis-and-events-15-h) | Pending |
| C15 | Serverless execution | [09](plan.md#day-09--run-an-agent-2-h), [13](plan.md#day-13--enterprise-apis-and-events-15-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending |
| C16 | Container platforms | [09](plan.md#day-09--run-an-agent-2-h), [11](plan.md#day-11--choose-inference-and-deployment-15-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending |
| C17 | Infrastructure definitions | [12](plan.md#day-12--customize-release-and-roll-back-2-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending |
| C18 | AI release automation | [12](plan.md#day-12--customize-release-and-roll-back-2-h), [20](plan.md#day-20--regression-and-release-decisions-1-h) | Pending |
| C19 | Hybrid cloud integration | [13](plan.md#day-13--enterprise-apis-and-events-15-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending |
| C20 | Enterprise connectivity | [13](plan.md#day-13--enterprise-apis-and-events-15-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending |

## In-scope service appendix

[Official service list](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html). The baseline contains **106 named services/features in 13 categories**. Names below follow the exam guide, including its feature entries and older product names; they are not claims about present account availability. The list is broader than the services explicitly named by the 98 skills.

[Domain 1](research/domain-01.md#appendix-context-and-remaining-gaps), [Domain 2](research/domain-02.md#appendix-context-and-remaining-gaps) and [Domain 3 research](research/domain-03.md#appendix-context-and-remaining-gaps) provide partial service/concept context; this does not complete any whole appendix category. Counts below track fully audited categories. The existing Day 14 scan and Day 25 sweep apply to every category. Earlier days introduce selected services. For each named entry, retain a use case, nearest alternative and dated official source in research before marking its category verified. A deployment is required only where the roadmap calls for one. Missing knowledge goes into the existing repair blocks or a recorded extension decision.

| Category | Official names in this baseline | Entries | Roadmap sweep days | Evidence |
|---|---|---:|---|---|
| Analytics | Amazon Athena; Amazon EMR; AWS Glue; Amazon Kinesis; Amazon OpenSearch Service; Amazon Quick Sight; Amazon Managed Streaming for Apache Kafka (Amazon MSK) | 7 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/7) |
| Application Integration | Amazon AppFlow; AWS AppConfig; Amazon EventBridge; Amazon SNS; Amazon SQS; AWS Step Functions | 6 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/6) |
| Compute | AWS App Runner; Amazon EC2; AWS Lambda; AWS Lambda@Edge; AWS Outposts; AWS Wavelength | 6 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/6) |
| Containers | Amazon ECR; Amazon ECS; Amazon EKS; AWS Fargate | 4 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/4) |
| Customer Engagement | Amazon Connect | 1 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/1) |
| Database | Amazon Aurora; Amazon DocumentDB; Amazon DynamoDB; Amazon DynamoDB Streams; Amazon ElastiCache; Amazon Neptune; Amazon RDS | 7 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/7) |
| Developer Tools | AWS Amplify; AWS CDK; AWS CLI; AWS CloudFormation; AWS CodeArtifact; AWS CodeBuild; AWS CodeDeploy; AWS CodePipeline; Kiro; AWS Tools and SDKs; AWS X-Ray | 11 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/11); [Day 03 SDK context](research/day-03-model-apis.md#appendix-context) |
| Machine Learning | Amazon Augmented AI; Amazon Bedrock; Amazon Bedrock AgentCore; Amazon Bedrock Knowledge Bases; Amazon Bedrock Prompt Management; Amazon Bedrock Prompt Flows; Amazon Comprehend; Amazon Kendra; Amazon Lex; Amazon Q Business; Amazon Q Business Apps; Amazon Q Developer; Amazon Quick; Amazon Rekognition; Amazon SageMaker AI; Amazon SageMaker Clarify; Amazon SageMaker Data Wrangler; Amazon SageMaker Ground Truth; Amazon SageMaker JumpStart; Amazon SageMaker Model Monitor; Amazon SageMaker Model Registry; Amazon SageMaker Neo; Amazon SageMaker Processing; Amazon SageMaker Unified Studio; Amazon Textract; Amazon Titan; Amazon Transcribe | 27 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/27); [Day 03 Bedrock/SageMaker context](research/day-03-model-apis.md#appendix-context) |
| Management and Governance | AWS Auto Scaling; AWS Chatbot; AWS CloudTrail; Amazon CloudWatch; Amazon CloudWatch Logs; Amazon CloudWatch Synthetics; AWS Cost Anomaly Detection; AWS Cost Explorer; Amazon Managed Grafana; AWS Service Catalog; AWS Systems Manager; AWS Well-Architected Tool | 12 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/12); [Day 03 Well-Architected context](research/day-03-model-apis.md#appendix-context) |
| Migration and Transfer | AWS DataSync; AWS Transfer Family | 2 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/2) |
| Networking and Content Delivery | Amazon API Gateway; AWS AppSync; Amazon CloudFront; Elastic Load Balancing (ELB); AWS Global Accelerator; AWS PrivateLink; Amazon Route 53; Amazon VPC | 8 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/8) |
| Security, Identity, and Compliance | Amazon Cognito; AWS Encryption SDK; IAM; IAM Access Analyzer; IAM Identity Center; AWS KMS; Amazon Macie; AWS Secrets Manager; AWS WAF | 9 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/9) |
| Storage | Amazon EBS; Amazon EFS; Amazon S3; Amazon S3 Intelligent-Tiering; Amazon S3 Lifecycle policies; Amazon S3 Cross-Region Replication | 6 | [14](plan.md#day-14--integration-and-service-sweep-1-h), [25](plan.md#day-25--sweep-the-full-blueprint-1-h) | Pending (0/6) |

## Scope boundaries and maintenance

- The guide excludes building/training models, advanced ML work and data/feature engineering as target job tasks. Its explicit customization deployment, model lifecycle and input-processing skills still require coverage. See [target-job scope](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html#ai-professional-01-target).
- Consult the [out-of-scope service list](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-out-of-scope-services.html) when deciding whether to expand a topic. Do not turn a peripheral service into a new required lesson merely because it exists.
- Read the [service-name guidance](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-service-mentions.html); short names are used on the exam, and abbreviation help has limits.
- Keep domain weights separate from service mention counts. A service appearing only in an appendix still belongs in the sweep; a newer feature does not prove a new exam objective.
- Before later curriculum generation, check relevant current product documentation as required by [AGENTS.md](AGENTS.md). The baseline check does not verify all product behavior, prices, entitlements or labs.
- Refresh this matrix when the official guide changes. Compare full skill statements/examples as well as ID sets, weights, concepts and service entries. Record the difference in reviews and flag any roadmap gap before proposing a schedule change.
