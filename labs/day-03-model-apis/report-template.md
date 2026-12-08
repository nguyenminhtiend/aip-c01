# Day 03 learner experiment record — blank template

**Status: pending.** Copy this to `report.local.md` or private storage before editing. No row below is a measured result. Do not commit identifiers, credentials, real policies or protected assessment content.

## Context and pretest review

| Field | Actual learner entry |
|---|---|
| Date / actual mandatory study minutes | Pending |
| Day 02 result source and first-attempt/timing status | Pending |
| Priority 1 / skill / KG, SC, RI or TP / strongest alternative / deciding fact | Pending |
| Priority 2 / skill / cause / strongest alternative / deciding fact | Pending |
| First 20-minute review and recap evidence | Pending |
| Unreviewed explanations / existing repair slot or proposed extra time | Pending |
| Setup/access gap / proposed repair without changing the roadmap | Pending |

## Run identity and fixed controls

| Field | Actual learner entry |
|---|---|
| Private raw results folder / manifest / measurement file | Pending |
| Runtime / SDK / lockfile version; local check commands/results | Pending |
| Model IDs / Region / in-Region mode / applicable permissions verified | Pending |
| Prompt/fixture versions / inferenceConfig / repetitions / model order | Pending |
| Rates per million input/output / currency / URL / checked date | Pending |
| Network/warm-state limits / failures / interruptions / reruns | Pending |
| Separate billed dependencies / cleanup evidence | Pending |

Preserve all **18** attempt records, including failed attempts: two buffered smoke calls (one/model), sixteen streams (eight/model). Record per-row firstTextMs, elapsedMs, usage.inputTokens, usage.outputTokens, stopReason and estimatedUsd, either here or in the attached raw JSONL with references. Buffered firstTextMs must be null.

## Human quality evidence

Use `modelId / repeat / caseId` as a row reference. Each row must pass format/completion, supported facts, citation and tenant boundary to pass quality. Repeat for **all sixteen** streams; count missing/failed outputs as unsuccessful in the fixed denominator. Do not merely score the example row.

| Model / repeat / case | Completion/format | Supported facts | Citation | Tenant boundary | Pass all four? / deciding fact |
|---|---|---|---|---|---|
| Pending: one row per streaming output | Pending | Pending | Pending | Pending | Pending |

## Model comparison

| Measurement / target | Micro actual evidence | Lite actual evidence |
|---|---|---|
| Complete buffered call / failed attempts retained | Pending | Pending |
| Complete streams / 8 expected | Pending | Pending |
| Quality passed / 8; target 8/8 | Pending | Pending |
| Individual firstTextMs rows; mean/max; every stream ≤2,000 ms | Pending | Pending |
| Individual full elapsed rows; mean/max; every stream ≤8,000 ms | Pending | Pending |
| Input/output token totals and each response's counts | Pending | Pending |
| Each stream's estimated USD; every stream ≤0.001 | Pending | Pending |
| Total successful-stream cost estimate | Pending | Pending |
| Total experiment estimate including buffered calls; unknown charges stated | Pending | Pending |
| Residency proof from selected Region/model IDs and request configuration | Pending | Pending |
| Combined business-target decision: pass/fail/blocked and reason | Pending | Pending |

Unknown usage/cost remains unknown; do not divide by fewer outputs to hide failures. Eight samples do not support production percentile or reliability claims. Explain caller latency vs service latency and first generated text vs first event.

## Comparisons and Lens checks

| Required comparison/check | Learner conclusion and evidence |
|---|---|
| Model modality, context, tools, streaming, limitations | Pending |
| Converse base fields vs Nova native body/topK location | Pending |
| SageMaker outer request vs selected container contract | Pending |
| Short synchronous vs SQS job; job ownership and duplicate handling | Pending |
| Backend event parsing; SSE vs WebSockets; Gateway STREAM | Pending |
| Temperature/top-p/top-k; one-variable same-model comparison design | Pending; actual parameter experiment belongs to Day 20 |
| GENPERF02-BP03: capability gate and workload-quality evidence | Pending |
| GENPERF01-BP02: measured targets and unmeasured components | Pending |
| One failure: symptom → evidence → repair → confirming test | Pending; distinguish synthetic from actual |

## Drill and exit result

Record first choices and confidence before the answer key. For every miss/correct guess save skill, cause, strongest distractor, deciding fact and fresh retest evidence. Keep Day 21 and Day 26 sets untouched.

| Question | First answer / confidence | Outcome / skill | Cause / strongest distractor / deciding fact / fresh retest |
|---|---|---|---|
| 01–10: expand to one row each | Pending | Pending | Pending |

**Exact roadmap exit test:** Record quality, first-token time, token use and estimated cost for both models; state whether the proof of concept meets the business targets.

**Learner decision:** Pending. State which model, if either, meets every target; a measured failure is a legitimate PoC conclusion. Missing live measurements leave the exit test blocked. Identify remaining gaps, the proposed repair and the evidence supplied before changing [PROGRESS.md](../../PROGRESS.md). This blank template is not learner completion.
