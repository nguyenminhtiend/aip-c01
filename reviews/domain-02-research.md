# Domain 2 research review

**Date:** 2026-12-07. **Scope:** [Domain 2 research](../research/domain-02.md), its matrix links, progress and source-register updates. This is a source/document review, not lab execution or learner assessment.

The current English exam guide and full Domain 2 statements/examples were read. Product/API, framework/protocol, AWS architecture guidance and pinned sample source were inspected. Exact URLs, recommended sections, skill mappings, checked date and execution limits are recorded in the research note. Samples are supporting examples, not the authority for current product support or exam weighting.

## Verification record

| Check | Result |
|---|---|
| Official Domain 2 coverage | Pass: 5 task sections and 25 unique skill headings match the current guide exactly; task skill counts are 7/3/5/4/6. Every full statement/example was checked against its research section. |
| Per-skill research requirements | Pass: every section records knowledge/services, selection/trade-offs, limitations/traps, an exercise/low-cost alternative and recommended reading sections. Task overviews and exercise briefs retain the guide's named examples. |
| Matrix baseline | Pass: all 98 unique skill IDs match the current five domain pages; 20 tasks and weights 31/26/20/12/11 are preserved, totaling 100%. |
| Change boundaries | Pass: all 98 skill labels/day assignments are preserved; all 73 non-Domain-2 evidence rows are unchanged from the pre-edit snapshot. Only Domain 2 evidence cells gained skill-specific research links. |
| Sources and sample provenance | Pass: 94 used/defined reference links comprise 86 scope/product/architecture/framework/protocol/pricing URL entries and 8 pinned sample/source paths. Retrieval destinations/content were inspected, including the MCP latest redirect and corrected deep links; generic service-home redirects and failed candidate URLs were excluded. The 8 immutable GitHub paths were read through the connector. No sample was executed. |
| Local links and Markdown | Pass: 393 local link occurrences across the five changed/new documents resolve, including anchors. Source references are all defined/used; tables have consistent column counts; endings and trailing whitespace pass. |
| Appendix inventory | Pass: the current 20 concepts and 106 named service/feature entries match the existing inventory. Context remains partial; no appendix category is marked complete. |
| Roadmap and exit tests | Pass: `plan.md` is byte-for-byte unchanged from its pre-edit copy. All 28 days, 50 hours, weekly 13/12/13/12 split, assessment reservations and daily exit tests are consequently preserved. |
| Progress separation | Pass: 53/98 skills are source-researched across Domains 1–2. Daily research is 18 in progress / 0 done. Daily generation, verification and learner states remain not started for all 28 days. Lesson/lab/assessment folders contain only their READMEs. |

Verification used `python3 /tmp/aip-c01-domain2-research/fetch.py` and supplemental official-source retrieval batches; pinned sample content was inspected through the GitHub connector. `python3 /tmp/aip-c01-domain2-research/audit.py` checks the downloaded guide, pre-edit snapshots, source manifests, links, references, tables and progress counts. The final audit passed; `git diff --check` and `git diff --exit-code -- plan.md` also passed. The audit explicitly checks untracked documents because Git diff alone does not inspect them. No application test suite applies to this documentation-only work.

## Findings and evidence boundaries

- **Execution blocker — environment/access:** Exact runtime/SDK/framework/protocol versions, model/Region/mode, account permissions, quotas and costs remain unselected or unverified. Resolve these before executable labs; they do not block completed source research or allowed diagrams.
- **Qualified risk — custom-model deployment wording:** The general Provisioned Throughput page and specific custom-model on-demand guide differ in breadth. Both are cited; the research requires model-specific support checks and makes no universal Provisioned Throughput requirement.
- **Qualified risk — changing versions/lifecycle:** MCP latest currently resolves to 2026-07-28, while older implementations retain session behavior. The Agent Squad repository has moved from AWS Labs. Classic account restrictions, Q Developer IDE lifecycle, X-Ray instrumentation maintenance and SDK retry opt-in are recorded with dated sources. No topic is declared out of exam scope because of a lifecycle change.
- **Qualified risk — sample assumptions:** Python notebooks contain older model IDs, placeholder roles and unpinned upgrades. TypeScript samples contain write tools, demo identity and broad logging. The note identifies the inspected pattern and required adaptation to the read-only two-tenant assistant; no sample was executed or certified production-ready.
- **Qualified risk — schedule/evidence:** Days 13/14 remain dense comparison blocks. Offline estimates and stub traces cannot prove the measured Day 03/18 exits, actual Day 09 agent run or Day 15 authorization behavior. The note retains allowed paper paths and records gaps without changing the schedule.
- **Acceptable choice — scope:** No daily lessons, executable labs, question sets or cloud resources were generated. Source/document verification is separate from daily generation, execution and learner completion. No answer-rationale review applies because no assessment questions were produced.

The exit-test review checks the route to the existing evidence, including when a paper substitute is sufficient and when it cannot establish the result. It does not establish a passed exit test. Appendix context is partial; no concept/service category is marked fully audited.

## Environment and limits

Workspace: `/Users/messi/Projects/Others/aip-c01`. Research working files and audit scripts are under `/tmp/aip-c01-domain2-research/`; they are temporary source/check material, not service outputs. No AWS account, deployment, SDK/model invocation, timing/token measurement, subscription entitlement or cleanup was tested.

Preserved `plan.md` SHA-256: `8674f798c789294630defa5f37cf289aaf0337016480d706c0260b870117567b`.
