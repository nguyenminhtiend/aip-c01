# Domain 3 research review

**Date:** 2026-12-07. **Scope:** [Domain 3 research](../research/domain-03.md), its matrix/progress links and source-register update. This is a source/document review, not executed AWS behavior or learner assessment.

The current English exam guide, full Domain 3 skill statements/examples, concept list and service appendix were read. Product/API documentation, AWS Security Reference Architecture guidance, the Generative AI/Responsible AI lenses and pinned AWS sample source were inspected. The research note records dates, exact URLs, recommended sections, covered IDs, claims, constraints and unresolved execution dependencies.

## Verification record

| Check | Actual result |
|---|---|
| Domain 3 coverage | Pass: 4 task sections and 15 unique skill headings match the current official guide exactly, with task counts 5/3/4/3. Every skill has required knowledge/services, selection/trade-offs, limitations/traps, exercises/low-cost alternatives and recommended reading. The review also checked each full official statement/example against its section. |
| Matrix baseline | Pass: the current five domain pages and matrix contain the same 98 unique skills and 20 tasks. Weights 31/26/20/12/11 total 100%. Official task-page anchors resolve in the retrieved HTML. |
| Edit boundaries | Pass: every skill label and roadmap-day assignment is preserved; all 83 non-Domain-3 evidence rows are unchanged. The 15 Domain 3 evidence cells now link to their research sections. The research index was updated to avoid stale pending-domain claims. |
| Sources and samples | Pass: 73 defined/used sources comprise 70 official scope/product/API/architecture/pricing URLs and 3 immutable AWS sample paths. Retrieval content/destinations were checked, including corrected URLs that initially redirected to generic service pages. Sample source was read through the GitHub connector at commit `f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc`; no sample was executed. |
| Links and Markdown | Pass: 427 local link occurrences across the five changed/new files resolve, including anchors. Source references are defined/used; table column counts, final newlines and trailing whitespace checks pass. New untracked documents are included in the audit. |
| Roadmap preservation | Pass: `plan.md` matches its pre-edit snapshot byte for byte. All 28 days, 50 hours, 13/12/13/12 weekly split, assessment reservations and daily exit tests are consequently preserved. |
| Appendix coverage | Pass: current inventories retain 20 concepts and 106 named service/feature entries. Relevant Domain 3 context is recorded separately; no whole concept/service category is newly marked audited. |
| Progress separation | Pass: research is 68/98 skills across Domains 1–3. Daily research is 19 in progress / 0 done; daily generation, verification and learner states remain not started for all 28 days. Lesson/lab/assessment folders still contain only READMEs. |
| Exit-test path | Reviewed: Day 15 still needs actual positive/negative authorization evidence. Day 16 retains its policy decision, audit evidence and disaggregated result; the note distinguishes proposed/synthetic records from real execution and flags its dense time block. Local/diagram paths cannot prove cloud detection, audit capture, notifications or learner success. No assessment questions were created, so answer-rationale review is not applicable. |

Verification commands: `python3 /tmp/aip-c01-domain3-research/fetch.py` retrieved the main source batches, with supplemental retrieval for corrected metadata/deletion/model-card URLs. `python3 /tmp/aip-c01-domain3-research/audit.py` checked the downloaded guide, source manifest, pre-edit snapshots, all skill/day mappings, links, Markdown and progress counts. The final audit passed, as did `git diff --check` and `git diff --exit-code -- plan.md`. These are document checks, not model/application tests.

## Findings and resolutions

- **Execution blocker — environment/access:** Selected runtime/SDK/validator versions, model/Region/mode, knowledge-base type, guardrail policies/tier/version/language, retention eligibility, IAM/resource permissions, quotas and costs remain unselected or account-unverified. These block executable-lab claims, not completed source research or permitted paper comparisons.
- **Qualified risk — screening gaps:** Current documentation excludes Knowledge Base references and tool results/definitions/generated tool arguments from attached Guardrails coverage. The research requires explicit checks and separate authorization. The Converse guide also has broad selective-evaluation wording alongside a word-filter exception; the note records that conflict and requires a selected-filter test instead of a universal claim.
- **Qualified risk — current availability and privacy:** Standard guardrail inference has cross-Region and policy-specific Region limits; training-data privacy is separate from model-specific retention/review. Model Monitor is closed to new customers and Agents Classic access is restricted. Each is dated and sourced; none is silently removed from exam scope.
- **Qualified risk — evidence quality:** CloudWatch metrics need a defined producer/evaluator, small subgroup checks cannot prove unbiased behavior, and a trace/rationale or valid JSON cannot prove factual correctness. Glue lineage is release/permission dependent and best effort. Source attribution, audit events and application decisions remain separate evidence.
- **Qualified risk — sample assumptions:** The streaming sample has older model/chunk assumptions and a text-unit display formula that overcounts exact multiples. Neither sample buffering nor published notebook output establishes safe split-identifier handling. The note retains patterns while requiring current limits, sanitized data, held-out cases, reviewed versions and actual execution evidence.
- **Acceptable choice — bounded scope:** Seven proposed exercise briefs reuse existing roadmap blocks; diagrams/local comparisons avoid unnecessary paid deployments. No daily lessons, executable labs, question sets, cloud resources or subscriptions were created. The 28-day plan and assessment reservations remain unchanged.

## Environment and evidence limits

Workspace: `/Users/messi/Projects/Others/aip-c01`. Temporary source snapshots, manifests and audit scripts/results are under `/tmp/aip-c01-domain3-research/`; they are research working files, not AWS outputs. No account entitlement, deployed authorization, model response, safety/PII detection, measured latency/cost, audit delivery, remediation or cleanup was executed.

Preserved `plan.md` SHA-256: `8674f798c789294630defa5f37cf289aaf0337016480d706c0260b870117567b`.
