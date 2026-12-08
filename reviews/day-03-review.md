# Day 03 — Material and local-code review

**Date:** 2026-12-07. **Result:** sources, documents and local code verified; AWS benchmark **unexecuted**; learner exit test **pending**. This review covers the [lesson](../lessons/day-03.md), [lab and adjacent files](../labs/day-03-model-apis/README.md), [original drill](../assessments/day-03-quiz.md), [day research](../research/day-03-model-apis.md), five directory indexes and the matrix/progress updates.

## Scope and content findings

- All ten Day 03 mappings were collected across D1/D2/D4/D5 and checked against current full skill statements/examples. The material includes the pretest handoff, business targets, reusable SDK adapter, two-model benchmark, three input contracts, two Lens checks, supporting transport/sampling/diagnosis comparisons and unchanged exit test.
- The mandatory schedule is **20 + 25 + 40 + 10 + 15 + 10 = 120 minutes**. The first 20 minutes and recap preserve Day 02 review. Prepared code supports the small 40-minute exercise; account/dependency setup stays a prerequisite already required by the roadmap. Optional deployment, tuning and larger evaluation do not add mandatory time.
- Model comparison uses four fixed cases, two repeats and two models; only the model changes inside each pair. Order reverses in repeat two. Both buffered smoke calls remain billable and separate from the sixteen streaming observations. There is no claim that this small sample establishes production percentiles or release readiness.
- The simulated trusted subject selects passages before inference. Expected answers never enter prompts. JSON-shape checks are separated from human factual/citation/abstention judgments; candidate model output is not served to a user as an accepted answer. No external tool or real authentication is claimed.
- All ten questions have named skills, a deciding constraint, the required answer count, correct answers and explanations for every option. Q06 has five options and asks for two. These are original items; reserved external sets and learner records are unchanged.
- Native Nova and illustrative SageMaker container bodies are distinct from their SDK envelopes. Native/SageMaker code snippets are paper examples, not executed integrations. Parameter-change measurement remains on Day 20; Gateway/SQS/browser integration stays partial for Day 13.

## Actual verification evidence

Environment: macOS workspace, Node **24.19.0**, npm **11.17.0**, Python **3.15.2**. Pinned SDK **3.1185.0**, TypeScript **7.0.2**, tsx **4.23.15**, Node types **24.10.1**. Commands below ran from the lab directory except the document/Git checks. No credentials were inspected and no cloud invocation command ran.

| Command / check | Actual result |
|---|---|
| `npm view` package versions/engines; `npm install --ignore-scripts --no-audit --no-fund` | Registry versions resolved; 35 packages installed; exact/transitive versions saved in package-lock.json. |
| `npm run check` | Passed: strict TypeScript checking with no emit. Initial checking found incomplete synthetic SDK fixtures and optional usage/stop fields; fixtures and runtime guards were corrected before the passing run. |
| `npm test` | Passed **9/9**, no failures: correct first-text boundary, buffered null timing, midstream failure with partial evidence, incomplete stream, request error, deadline abort, cost units/unknown cache case, tenant filtering and JSON shape vs factual validity. These are synthetic local executions. |
| `npm run benchmark` without `--live` | Passed: printed `No AWS call made`; no manifest or measurement folder created. |
| Source inspection and dated price check | Current AWS model cards, runtime/API, native schema, SDK, Lens, access/project, transport/error and scope pages inspected. Standard N. Virginia prices resolved from the AWS page's price-map keys, not from unrendered placeholders. Publication date and units recorded in research. |
| `python3 /tmp/aip-c01-day03/audit.py` | Passed with zero errors; final scope and preservation results below. |
| `git diff --check`; `git diff --exit-code -- plan.md` | Passed. The document audit additionally covers whitespace in new/untracked files. |

The temporary source cache, baseline snapshots and audit script are under `/tmp/aip-c01-day03/`; they are authoring evidence, not learner measurements. The lab's local tests are committed source so the learner can reproduce those checks.

## Findings and resolution state

| Class | Finding | Resolution / evidence |
|---|---|---|
| Closed correction | Old tenant-isolation URL redirected to a generic SaaS Lens page. npm's human package page rejected automated retrieval; tsx's old site failed this Python client's certificate validation. | Replaced with the exact current SaaS identity section, official AWS SDK API reference and official tsx repository; package resolution separately verified by npm. |
| Blocker for pretest review | No Day 02 learner result has been supplied. | Preserve first 20-minute and recap slots; blank fields remain pending, with a review/backlog procedure. No diagnosis fabricated. |
| Blocker for live exit evidence | Account entitlement, IAM/default-project authorization, quotas and actual model invocations are unverified. | Executable source and documented procedure exist; do not mark cloud execution or learner completion done. The learner must execute the prepared authorized sandbox run. |
| Qualified risk | Nova complete-schema text disagrees internally on defaults and with model-card output limits. | Research R8 records the conflict. Selected 256-token cap/0.1 temperature/0.9 top-p avoids disputed values; no assumed top-k default or unsupported Micro modality taught. |
| Qualified risk | Projects on bedrock-runtime are preview; Converse's project permission wording is more explicit than ConverseStream's summary. | Current model/project guidance is cited; account policy confirmation remains required. No project provisioned or universal working IAM policy asserted. |
| Qualified risk | Tiny sample, client/network/warm-state effects, unexecuted payloads, possible unknown charges and missing held-out cases limit the conclusion. | Per-attempt records and failures retained; no production percentile, guaranteed spend, release-readiness or measured improvement claim. Held-out evaluation stays separate. |
| Qualified risk | Reading/quality review or account troubleshooting may exceed revision estimates. | 120-minute plan preserved; code prepared; record any unfinished work and proposed repair rather than extending time or claiming completion. |
| Acceptable choice | Only source/document and local synthetic checks complete Day 03 verification. | Cloud work was not authorized during material generation. The measured exit test remains unexecuted; local diagrams/tests cannot replace it. |
| Acceptable choice | Appendix context and multi-day skills remain partial. | Original assignments retained; API/deployment/optimization depth stays on the mapped later days; no category newly marked fully audited. |

Research, generation and material/local verification are Done for Day 03. Learner remains Not started; no actual quality, latency, token or bill measurement has been inserted into the curriculum.

## Final structural audit

The audit checks **14 Markdown files**, **637 relative-link references**, local/external heading fragments, **55 tables**, JSON syntax, source/document whitespace, question/option/answer counts, tracking states and preservation boundaries. All **42 distinct external URLs** in its final source/scope manifest returned HTTP 200 at their intended destination. This establishes public-source retrieval, not account access. The initial audit accidentally counted the service page's 13 table-of-contents links as services and omitted the 110–120 schedule row; inspection corrected both extractors. No curriculum count or time change was needed.

Current guide and matrix agree on **98 unique skills / 20 tasks**, domain counts **28/25/15/16/14** and weights **31/26/20/12/11 = 100%**. The live appendices retain **20 concepts / 106 named services/features / 13 categories**. Every skill label and original day assignment is preserved; only the ten Day 03 skill evidence cells changed. Appendix additions are explicitly partial. The remaining 13 D5 skills still lack detailed source research.

Only the Day 03 daily row changed. Totals are research/generation/verification **3/28 Done**, research **18/28 In progress**, learner **0/28 Done**. Other daily rows and all learner states are unchanged. The exact exit-test text and **120-minute** mandatory schedule agree with the roadmap. `plan.md` is byte-identical to its pre-edit snapshot: SHA-256 `8674f798c789294630defa5f37cf289aaf0337016480d706c0260b870117567b`; **28 days / 50 hours**, weekly **13/12/13/12**, reserved assessments preserved.

No `results/` folder, model responses, cloud execution record or learner score was generated. The source/type/local-test verification is complete within those stated limits.
