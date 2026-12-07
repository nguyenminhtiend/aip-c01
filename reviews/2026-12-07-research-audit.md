# Research audit — Domains 1–4

**Date:** 2026-12-07. **Scope:** all files in [research/](../research/README.md): the index and the [Domain 1](../research/domain-01.md), [Domain 2](../research/domain-02.md), [Domain 3](../research/domain-03.md) and [Domain 4](../research/domain-04.md) notes. This review checks for missing or incorrect information after the four domain reviews. It is a source/document review, not lab execution or learner assessment.

## Method

1. Structural audit of every note: reference definitions against uses, duplicate labels, range references such as `[B3]–[B8]`, local links and heading anchors.
2. Retrieval of every unique cited URL with `curl -L`: HTTP status, final destination, title and page text.
3. Re-extraction of every Domain 1–4 task and skill statement from the current guide. Each statement's named examples were compared with the corresponding research section.
4. Claim checks against retrieved page text, prioritizing changeable facts: dates, lifecycle and access notices, numeric limits, Region lists, quota/billing rules, prices, API field names and documentation conflicts already recorded in the notes.
5. Targeted retrieval of new official sources for each gap found, then a re-run of the structural and link checks.

Working files (fetch/audit scripts, page snapshots and manifests) were temporary scratch material outside the repository. They are not AWS outputs.

## Verification record

| Check | Result |
|---|---|
| Exam baseline | Pass: the guide still shows 31/26/20/12/11% weights; domain pages contain 28/25/15/16/14 unique skill IDs. |
| References and links | Pass before and after edits: every reference label is defined and used, with no duplicates or broken range references. All local links and anchors resolve. After edits: 81/94/74/72 references in Domains 1–4 and 246 unique external URLs. |
| Source retrieval | Pass after correction: all 239 original URLs returned HTTP 200. One redirected to a different page and was replaced (finding 1). The MCP `latest` redirect to `2026-07-28` is intentional and already documented. All 8 newly cited URLs return 200 without redirect. |
| Skill-example coverage | Four gaps found and filled (findings 2–5). All other named examples in the 84 Domain 1–4 statements were already covered. |
| Claim accuracy | No incorrect claim found among the facts checked against current source text. Verified examples: connector restriction from 2026-09-30; managed-KB search/reranking fields; hybrid-search guide/API conflict; Titan V2 limits; metadata 10 KB limit; invocation-logging default and Mantle exclusion; CloudTrail event classes; Lambda 1,800/5,400 s limits; REST streaming 15-minute total and 5-minute/30-second idle limits; Express/Standard semantics; Agents Classic date, allowlist and frozen catalog; Q Developer and X-Ray dates; `AWS_NEW_RETRIES_2026`; Serverless 6,144 MB and exclusions; async 1 GB/one hour; batch `toolConfig` rejection; prompt-routing limits; guardrail Regions, tiers, limits and prices; retention modes; Model Monitor access; Glue 6.1 lineage; structured-output limits; Comprehend PII/toxicity limits; log-masking ingestion rule; `CountTokens`; caching table; burndown example; Mantle RPM rule; latency-preview Regions; Cost Anomaly Detection timing; `Invocations` exclusions; `serviceTier`; tier quota sharing. |
| Recorded documentation conflicts | Still present and still correctly described: hybrid-search guide versus API reference, burndown example wording, Nova Pro latency-profile prose versus table, broad Provisioned Throughput statement versus custom on-demand deployment, and the `guardContent` word-filter conflict (wording refined, finding 7). |
| Roadmap | Unchanged: `plan.md` is not modified. |

## Findings and corrections

| # | Finding | Classification | Correction |
|---|---|---|---|
| 1 | Domain 3 `[O3]` cited `AlarmThatSendsEmail.html`, which now redirects to the general alarms page. | Incorrect citation (closed) | Replaced with `CloudWatch_Alarms.html`; the replacement page supports the cited missing-data and alarm-action claim. |
| 2 | Skill 1.1.3 names the “AWS WA Tool Generative AI Lens,” but the note covered only the lens guidance. | Missing information (closed) | Added the WA Tool workload-review purpose and how the lens is obtained: imported as a custom lens from GitHub, not taken from the Lens Catalog. New sources `[A5]`, `[A6]`. |
| 3 | Skill 1.5.2 asks for evaluation of Bedrock embedding models, but the note detailed only Titan V2. | Missing information (closed) | Added the current Knowledge Bases embedding list, dimensions, binary-vector support and the OpenSearch-only binary-vector storage constraint. New source `[K19]`. |
| 4 | Skill 1.2.4 names automated deployment pipelines; the note did not say how registry approval triggers deployment. | Missing information (closed) | Added approval-status CI/CD transitions with SageMaker project templates and the CodeCommit template retirement. New sources `[D9]`, `[D10]`. |
| 5 | Skill 4.1.4 names semantic caching, but the note did not record that ElastiCache for Valkey 8.2+ provides vector search. | Missing information (closed) | Added the AWS semantic-cache pattern and warned that its sample namespace/key has no tenant scope. New source `[E2]`. |
| 6 | Current lifecycle and audit details were absent: the 2026-09-07 model lifecycle policy (Domain 1), `RenderPrompt`/`ApplyGuardrail` data events (Domain 1) and Comprehend prompt-safety classification with its new-customer restriction (Domain 3). | Missing information (closed) | Added to 1.2.1, 1.6.3, 3.1.4, 3.1.5 and the availability tables, with sources `[B7]`, `[P8]`, `[C3]` and new `[C4]`. Also added the managed-KB filter restriction (Domain 1), the Kiro migration pointer (Domain 2) and an MCP state note for 2.1.1. |
| 7 | The Converse guardrail page now has an “Important” box saying unwrapped content is “skipped entirely,” sharpening the conflict with its word-filter example. | Qualified risk (retained) | Wording updated; the note still requires a selected-filter test instead of a universal claim. |
| 8 | Housekeeping: missing comma in the research index; the naming convention omitted `domain-XX.md`; `PROGRESS.md` omitted Domain 4 from its opening status. | Internal inconsistency (closed) | Corrected. No progress state, count or roadmap entry changed. |

## Limits

- Claim checks covered the high-risk and changeable facts listed above, not every sentence of the roughly 1,700-line corpus. Design recommendations and exercise briefs were reviewed for consistency, not re-derived.
- Some AWS documentation pages redirect `curl` to the guide root even though browsers can open them. Three ElastiCache vector-search pages did; the walkthrough page that was fetched successfully is the cited evidence.
- No AWS account, model call, deployment, measurement or cleanup was executed. Account access, quotas and selected-model support remain execution blockers, as each domain note records.
- Domain 5 research and the full per-entry appendix audit remain pending; this audit did not start them.
