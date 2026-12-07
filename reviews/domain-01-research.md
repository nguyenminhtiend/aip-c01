# Domain 1 research review

**Date:** 2026-12-07. **Scope:** [Domain 1 research](../research/domain-01.md), its matrix links and progress records. This is a source/document review, not lab execution or learner assessment.

## Review criteria and evidence

The current English AWS exam guide, full Domain 1 skill statements/examples, technology appendix and service appendix were read. Relevant implementation documentation and six AWS sample notebooks were inspected. Exact sources, recommended sections, covered IDs, checked date, sample commit and remaining constraints are recorded in the research note.

Structural verification compares the downloaded current guide with the matrix and research headings, checks links and status counts, and compares the roadmap with its pre-edit copy. Source retrieval checks inspect response destinations/titles and content; HTTP success alone is not treated as proof of service behavior or entitlement.

| Check | Result |
|---|---|
| Official Domain 1 coverage | Pass: the 6 task sections and 28 unique research skill headings match the current official Domain 1 IDs exactly. Full statements and examples were read and checked against the corresponding research sections. |
| All-domain matrix baseline | Pass: the current guide has 20 tasks and 98 unique skills, with domain skill counts 28/25/15/16/14; matrix IDs match exactly. Weights remain 31/26/20/12/11 and total 100%. |
| Research fields for every skill | Pass: all 28 sections contain knowledge/services, selection/trade-offs, limitations/traps, exercise/inexpensive path and recommended reading sections. Source claims and constraints were reviewed; no answer rationales were generated. |
| Matrix skill-to-day assignments | Pass: all 98 labels/day mappings match the pre-edit matrix; the 70 non-Domain-1 evidence rows are unchanged. Only the 28 Domain 1 evidence cells gained research links. |
| Local links, anchors, source references and tables | Pass: 343 local links across the five changed/new documents resolve, including anchors; all 76 external reference definitions are used and defined. Markdown tables have consistent cell counts; file endings/trailing whitespace pass. |
| External sources and sample provenance | Pass: all 70 cited scope/product/architecture/protocol URLs have content-bearing successful retrievals with relevant titles/content, not service-home redirects. Six additional sample paths were checked against the repository tree and read as notebook JSON at commit f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc. No sample was executed. |
| Appendix inventory | Pass: 20 current concept entries and 106 current service/feature names match the existing inventory. Domain 1 context remains partial; no full appendix category is marked complete. |
| Roadmap sequence, hours, reservations and exit tests | Pass: plan.md is byte-for-byte unchanged from the pre-edit copy; 28 days total 50 hours, split 13/12/13/12. Assessment reservations and every exit test are consequently preserved. |
| Daily and domain progress states | Pass: domain research and its document review are recorded separately. Daily research is 17 in progress / 0 done; daily generation, verification and learner states remain not started on all 28 days. Lesson/lab/assessment folders still contain only their READMEs. |

## Factual review and findings

- **Qualified risk — hybrid-search documentation conflict:** The current query-configuration guide lists RDS, OpenSearch Serverless and MongoDB with a filterable text field, while the API type describes OpenSearch Serverless only. Both sources are preserved. The proposed executable comparison uses their common documented path; other combinations require confirmation.
- **Qualified risk — lifecycle and samples:** Restricted new custom connectors remain covered as exam examples. Selected sample notebooks have older model/access/dependency instructions, and the chunking notebook contains conflicting introductory text. Current product documentation takes precedence; no sample was executed.
- **Qualified risk — roadmap capacity:** Dense comparisons remain research reference material inside the original Day 05/07 allowances. Offline substitutes do not establish the measured Day 03/05 exit tests. Any actual shortfall must be recorded before proposing a schedule change.
- **Execution blocker — environment choices/access:** Account/Region/model/mode/store compatibility, permissions, quotas, exact dependency versions and deployment costs are unverified. They must be resolved before a runnable lab; they do not block the completed research or paper exercises.
- **Acceptable choice — scope:** No lessons, executable labs, original questions or deployments were generated. Domain research is complete with the above limits; daily research has only partial contributions, and daily generation/verification/learner completion remain separate.

The review checks each skill for technical knowledge, relevant services/features, a deciding workload constraint, alternatives/trade-offs, limitations, source sections and an exercise with an inexpensive option. Answer-rationale review is not applicable because no assessment questions were produced. The exit-test review checks the route to the existing evidence and labels substitutes that cannot establish it; it does not certify a passed test.

## Verification environment and limits

Local workspace: /Users/messi/Projects/Others/aip-c01. Checks use Python 3 standard-library text/HTML parsing, urllib source retrieval and Git whitespace/diff checks. Downloaded sources and pre-edit copies are temporary research working files, not committed service outputs.

Commands executed: python3 /tmp/aip-c01-domain1-research/fetch.py for the main official-source retrieval batch; additional urllib batches for supplemental sources and pinned sample JSON; python3 /tmp/aip-c01-domain1-research/audit.py for structural/source-register checks; git diff --check; and git diff --exit-code -- plan.md. These all passed after correcting a column offset in the temporary audit script. The script separately checks whitespace on untracked documents, because Git diff alone does not inspect them.

Preserved plan.md SHA-256: 8674f798c789294630defa5f37cf289aaf0337016480d706c0260b870117567b.

No cloud commands, SDK/model calls, deployed code, timings, token measurements or cleanup claims were tested. No application test suite is applicable to this documentation-only work.
