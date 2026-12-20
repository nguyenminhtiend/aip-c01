# Research and official sources

The exam-scope baseline was checked on **2026-12-07** against the current English AWS documentation under `/latest/`. This is a dated retrieval, not an invented AWS guide version. [Domain 1 service and skill research](domain-01.md) was completed on 2026-12-07, with a [recorded review](../reviews/domain-01-research.md). [Domain 2 implementation and integration research](domain-02.md) was completed on 2026-12-07, with its [research review](../reviews/domain-02-research.md). [Domain 3 safety, security and governance research](domain-03.md) was completed on 2026-12-07, with its [research review](../reviews/domain-03-research.md). [Domain 4 operations and optimization research](domain-04.md) was completed on 2026-12-07, with its [research review](../reviews/domain-04-research.md). A [same-day source audit](../reviews/2026-12-07-research-audit.md) re-fetched all 239 cited sources, re-checked the Domain 1–4 notes against the full skill statements and recorded the resulting additions and one URL correction. Domain 5 and the full appendix audit remain pending.

## Official source register

[Day 01 baseline and exam-map research](day-01-baseline-and-exam-map.md) checks current exam facts, all task/skill statements for orientation and the free official question-set links as of 2026-12-07. Signed-in access and assessment execution remain unverified. This scope review does not complete detailed Domain 5 or appendix implementation research.

| ID | Source | Baseline use | State |
|---|---|---|---|
| OFF-ROOT | [Exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) | Domain weights, exam structure and target-job scope. | Scope checked 2026-12-07 |
| OFF-D1 | [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html) | 6 tasks / 28 skill IDs; [detailed findings](domain-01.md). | Research and document review completed 2026-12-07; execution unverified |
| OFF-D2 | [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html) | 5 tasks / 25 skill IDs; [detailed findings](domain-02.md). | Research and document review completed 2026-12-07; execution unverified |
| OFF-D3 | [Domain 3](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html) | 4 tasks / 15 skill IDs; [detailed findings](domain-03.md). | Research and document review completed 2026-12-07; execution unverified |
| OFF-D4 | [Domain 4](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html) | 3 tasks / 16 skill IDs; [detailed findings](domain-04.md). | Research and document review completed 2026-12-07; execution unverified |
| OFF-D5 | [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain5.html) | 2 tasks / 14 skill IDs. | Scope checked 2026-12-07 |
| OFF-CONCEPTS | [Technology and concept appendix](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html) | 20 listed concepts; mapped separately from skills. | Scope checked 2026-12-07 |
| OFF-SERVICES | [In-scope service appendix](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html) | 106 named services/features in 13 categories. | Inventory checked 2026-12-07 |
| OFF-EXCLUSIONS | [Out-of-scope service appendix](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-out-of-scope-services.html) | Scope boundary; recheck before researching peripheral services. | Scope checked 2026-12-07 |
| OFF-NAMES | [Service-name guidance](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-service-mentions.html) | Short service names and limits of abbreviation help. | Scope checked 2026-12-07 |

See [COVERAGE-MATRIX.md](../COVERAGE-MATRIX.md) for the baseline and [initialization review](../reviews/initialization.md) for validation evidence. These source checks establish curriculum scope; they do not validate every product claim already present in the roadmap.

## Research note convention

[Day 04 source-ingestion research](day-04-source-ingestion.md), checked 2026-12-11, covers seven skills across Domains 1–3, the typed S3 metadata handoff and current connector and extraction constraints. The source-document lab ran locally.

[Day 03 model/API research](day-03-model-apis.md), checked 2026-12-07, covers all ten mapped skills across D1/D2/D4/D5, selected models/Region/SDK, request contracts, streaming, dated regional rates and integration diagnosis. It contributes source research for D5 skill 5.2.2; the remaining D5 implementation research and full appendix audit remain pending. Account access and live model measurements are unverified.

[Day 02 assessment research](day-02-pretest.md), checked 2026-12-07, records official links, subscription requirements, fallback constraints and diagnostic methods. Public-source research is complete with enrolled access, count/timing, feedback and results explicitly pending. It does not complete technical skill or appendix research.

Use `domain-XX.md` for domain-wide skill research, `day-XX-topic.md` for daily research, or `shared-topic.md` for a fact reused across days. Each note must record its official skill/concept/service references, date, source URLs and sections, verified claims, relevant API/model/Region/version limits, unresolved questions and the artifacts that will use it. Follow [AGENTS.md](../AGENTS.md).

For service-appendix research, track each named item from the matrix individually: purpose, one relevant use case, nearest alternative and current source/access constraints. A checked category requires evidence for every entry, not just its most familiar service.

## Research backlog

The areas below remain the cross-domain backlog. [Domain 1](domain-01.md), [Domain 2](domain-02.md), [Domain 3](domain-03.md) and [Domain 4 findings](domain-04.md) provide partial evidence in these areas; they do not complete daily research or establish account-specific access. Resolve selected implementation details before runnable labs.

| Area | Checks needed before generating the relevant material |
|---|---|
| Model calls and deployment | Selected models/Regions, SDK versions, payloads, streaming/tool support, inference modes, quotas and pricing. |
| Ingestion and retrieval | Knowledge-base type, connectors, metadata/indexing behavior, search/filter/reranking support and cleanup dependencies. |
| Agents and workflows | Framework/protocol versions, state and identity boundaries, tool hosting, stopping conditions and callback support. |
| Security and governance | Tenant authorization, sensitive-data handling, logging controls, safety limitations and evidence requirements. |
| Evaluation and operations | Supported evaluation methods, metric definitions, held-out cases, caching scope, performance measurement and cost accounting. |
| Availability and assessments | Service lifecycle/current names, account access, Skill Builder enrollment, assessment timing/score format and reserved-set overlap. |

On an exam-guide refresh, compare IDs, full statements/examples, weights, concepts and service lists. Record additions, removals and changed meanings in a review; update mappings and progress without silently rewriting the 28-day roadmap.
