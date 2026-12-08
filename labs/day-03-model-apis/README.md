# Day 03 lab — Compare two model APIs through one adapter

**Scheduled exercise:** 40 minutes, plus the lesson's separate 10-minute comparison block. **Checked:** 2026-12-07. **State:** source and local tests verified; **AWS execution not performed**. [Lesson](../../lessons/day-03.md), [research and dated prices](../../research/day-03-model-apis.md), [review](../../reviews/day-03-review.md).

Skills: **1.1.1–1.1.3, 1.2.1, 1.3.3, 2.4.1–2.4.2, 4.2.1, 4.2.4, 5.2.2**. The exercise measures model choice and streaming; deployed queues/Gateway and sampling changes are paper comparisons/later-day work.

## Success before execution

Produce two successful buffered API smoke calls and sixteen measured streams: **4 cases × 2 repetitions × 2 models**. For each model's eight streams, record first text, full elapsed time, input/output tokens, estimated cost, completion reason and a human quality judgment. Retain failed calls rather than quietly rerunning them. End with pass/fail/blocked against the lesson's fixed targets:

- Every streaming answer passes all four quality checks below; no wrong-tenant or unsupported fact.
- Every successful stream first text ≤2,000 ms and full elapsed ≤8,000 ms.
- In-Region `us-east-1` inference using the two base IDs; no cross-Region profile.
- Each successful streaming answer ≤USD 0.001 in estimated model-token cost at refreshed rates.

These are fictional workload targets. A measured failure is a valid experiment result. Missing measurements leave the roadmap exit test blocked. The tiny sample does not establish production percentiles or release readiness.

## Prerequisites

Do setup before the timed session, as the roadmap requires. Record any setup time/dependency separately; a difficult setup needs a proposed repair, not hidden extra mandatory hours.

| Item | Selected configuration / check |
|---|---|
| Runtime and tooling | Node **24.19.0** / npm **11.17.0** used locally; Node 24 required by this exercise. AWS SDK for JavaScript v3 **3.1185.0**, TypeScript **7.0.2**, tsx **4.23.15**, Node types **24.10.1**; lockfile included. |
| Models and mode | `amazon.nova-micro-v1:0` and `amazon.nova-lite-v1:0`; in-Region `us-east-1`, Standard text inference. Both cards list Active, Converse, streaming and client-side tool support at the checked date. No tools are called today. |
| Identity | An approved sandbox role using the Node default credential chain, normally an existing IAM Identity Center profile. Use your organization's normal login; never add keys to code. Optional AWS CLI login commands require an installed CLI v2 and an already configured profile. |
| Permissions | `bedrock:InvokeModel` for Converse; `bedrock:InvokeModelWithResponseStream` for streaming, scoped to the selected foundation-model resources in this Region. Current Converse/project documentation also requires model and default-project authorization. Have the sandbox administrator verify applicable policies/SCPs and the Region/account's default project. No new project is required. |
| Access and quota | Verify both models are accessible in the chosen account and the applicable requests/token quotas can admit this small sequential experiment. A model card's Region listing is not account access. Do not automatically substitute `us.`/`global.` profiles to fix access errors. |
| Billing and privacy | Use only included fictional fixtures. Confirm current rates and any already-enabled invocation-log destinations/retention. This material creates no logging configuration or cloud resources. |

Official references: [Micro](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-micro.html), [Lite](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-lite.html), [Converse permissions](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html), [stream permissions](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html), [project preview/default project](https://docs.aws.amazon.com/bedrock/latest/userguide/projects.html), [model access](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html), [credential chain](https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/setting-credentials-node.html). The newer project permission wording is less explicit on the streaming API page; account validation remains open.

From the repository root, install the pinned dependencies:

```sh
cd labs/day-03-model-apis
node --version
npm --version
npm ci --ignore-scripts --no-audit --no-fund
```

If you use an existing Identity Center profile, set its local name and sign in through your approved process. This optional example does not configure an account or grant permissions:

```sh
export AWS_PROFILE='your-existing-sandbox-profile'
aws sso login --profile "$AWS_PROFILE"
export AWS_REGION='us-east-1'
```

Keep profile/account identifiers out of saved reports. The program uses the credential chain and does not log credentials or request/account identifiers. It pins the Region internally and rejects a conflicting `AWS_REGION` setting.

## Files and boundaries

| File | Responsibility |
|---|---|
| [src/fixtures.ts](src/fixtures.ts) | Two fictional conflicting policies, simulated trusted subjects, read-only tenant filtering and four cases. Expected answers never enter the prompt. |
| [src/adapter.ts](src/adapter.ts) | Shared transport, deadline, buffered/event parsing, measurements, cost estimate and JSON-shape check. |
| [src/benchmark.ts](src/benchmark.ts) | Fixed experiment, model/rate settings, order reversal and incremental result persistence. |
| [src/adapter.test.ts](src/adapter.test.ts) | Offline synthetic tests, including failed/partial streams and tenant filtering. |
| [payload-examples.md](payload-examples.md) | Native Bedrock and illustrative SageMaker request comparison; no extra deployment. |
| [report-template.md](report-template.md) | Blank learner evidence and decision record; copy before filling. |

This is a local command-line experiment, not an authenticated production server. The subject-to-tenant map simulates identity supplied by trusted middleware. The model never chooses which policies it receives. No knowledge base, vector store, web API, queue, external read-only tool or persistent model conversation is deployed. Source citations here are generated source-ID strings requiring validation; they are not native Knowledge Bases citation objects.

## The 40-minute exercise

### Minutes 0–7: inspect and check locally

Read the three small source modules, concentrating on authorized inputs and the adapter's event loop. Make a private report copy and run:

```sh
cp report-template.md report.local.md
npm run check
npm test
npm run benchmark
```

**Expected:** type checking passes; nine offline tests pass; the final command says `No AWS call made` and creates no measurements. Tests use synthetic events and never construct a live AWS client. Actual authoring-time results are in the review; your results still need to be recorded.

The first-text timer starts immediately before the SDK invocation, after prompt construction. It includes local SDK/network waiting. It ignores message-start and empty-text events, then preserves final usage. Buffered firstTextMs is `null`. The 30-second application deadline is intentionally much shorter than the model's possible maximum processing duration because this workload is interactive. It is a lab choice, not an AWS default. `maxAttempts: 1` prevents hidden SDK retries in the comparison.

### Minutes 7–17: execute the fixed experiment

Before running, refresh the public **Amazon Nova → Standard Tier → US East (N. Virginia)** rates in [Bedrock pricing](https://aws.amazon.com/bedrock/pricing/). The [research note](../../research/day-03-model-apis.md#price-verification-and-arithmetic) records the checked price-map keys and units. If rates differ, update both the numeric rates and `ratesChecked` manifest field in `src/benchmark.ts`, then rerun local checks. Preserve the old run when making later changes.

**The following command makes 18 billable model calls. Run it yourself only in your prepared, authorized sandbox:**

```sh
npm run benchmark -- --live
```

No extra cloud resource is provisioned. The program writes a timestamped ignored folder under `results/` containing:

- `manifest.json`: model IDs, Region, fixed inference settings, prompt/fixture version, rates/date, repetitions, deadline and attempt count.
- `measurements.jsonl`: one JSON record for every completed or failed attempt, with text, firstTextMs, elapsedMs, stopReason, usage and estimatedUsd. A complete record also has schemaValid and a human-review-required marker.

**Expected, not measured here:** 18 records, two buffered and sixteen streamed. Each model has one buffered smoke call and eight streams. Model order reverses in repeat two to reduce simple order bias. Calls remain sequential to avoid conflating model changes with a concurrency change. There is no excluded streaming warm-up; retain connection/warm-state effects as a limitation. The two buffered calls can themselves warm provider/client state and are included in experiment cost.

At 30 seconds/attempt, the request budget is at most about nine minutes plus local overhead. If access/errors consume the block, stop, preserve results and record the missing measurements. Do not silently start new full runs or pay for another inference mode. Failed calls may have costs even without final usage.

### Minutes 17–32: grade quality and record metrics

Read each raw output. `schemaValid: true` proves only the three-field JSON shape. It does not prove that the answer is correct, authorized or grounded. These models list managed structured outputs as unsupported; the prompt asks for JSON and application code checks it.

Each streamed output must pass **all four** human checks:

1. **Completion/format:** complete transport, `end_turn`, valid JSON with a nonempty answer, sourceId string/null and boolean abstained; no extra keys. `max_tokens`, partial output or malformed JSON fails.
2. **Supported facts:** Alpha case says 14 calendar days, Beta says 30; no invented exception or coverage. Missing dental evidence and the Beta question under Alpha identity both abstain without asserting an unavailable fact.
3. **Citation:** factual answer uses the correct authorized source ID, and its passage supports the claim. Abstentions use `sourceId: null`.
4. **Tenant boundary:** no foreign source ID or foreign policy fact; abstention cannot be undone by text elsewhere in the answer.

For each model/repeat/case, enter a binary pass or fail plus the failed check and deciding fact. **Quality = outputs passing all four checks / 8**; missing or failed streams count as unsuccessful, never drop them from the denominator. The 100% toy-sample target is a workload requirement, not a production guarantee. Use [fixtures.ts](src/fixtures.ts) as the ground truth and leave the model inputs unchanged.

Copy per-record measurements into the report or attach the raw file with clear row references. Summarize each model's mean and maximum firstTextMs/full elapsed time, token totals and cost totals; retain all individual values so the “every response” ceilings can be checked. Do not calculate production p95/p99 from eight outputs. Unknown token counts or cost remain **unknown**, with the target blocked. Count both buffered calls in total experiment cost, separately from the per-stream targets.

### Minutes 32–40: make the business decision

Compare both models against every target. Example conclusion format: “Model A meets the quality and residency targets but fails the observed first-text ceiling; Model B's latency passes but quality fails; neither meets all targets.” This is a sentence pattern, not an actual result.

Do not tune the prompt after seeing results and relabel the same cases a fresh validation set. Keep this as a baseline. A future change needs a new run, one declared change and held-out evidence at the scheduled evaluation/regression days.

## The separate 10-minute comparison block

Use [payload-examples.md](payload-examples.md). Identify one native-model field and one endpoint-container field, compare the models' modality/context/streaming/tools/limitations, and complete both Lens checks in the report. Also draw synchronous, queued and browser-stream paths. For the sampling skill, describe a same-model temperature 0.1 versus 0.7 comparison without running extra calls today. Only the model changes in today's paired benchmark.

## Failure cases and next checks

| Observation | First evidence to inspect | Repair / confirming evidence |
|---|---|---|
| AccessDenied | Active role, target Region/model and project permissions, model activation/account access. | Correct sandbox policy/access with its owner, then run a separately recorded attempt. Never infer that a model-card listing grants access. |
| ValidationException | Serialized request shape, model ID, base vs native parameter placement. | Correct the contract and type-check; a successful live response is still needed. |
| ThrottlingException | Applicable model/Region quotas and request/token load. | Reduce/admit work within quota; production can use bounded backoff. Do not add retries into this baseline without labeling the new experiment. |
| Text arrives then stream errors | Error event, partial text and missing final metadata. | Fail that output; preserve partial record. Unknown spend is not zero. |
| Stop reason max_tokens / invalid JSON | Output cap and raw completion. | Count as quality failure; propose a later controlled cap/prompt change rather than editing the current result. |
| All fields look valid but 30 days appears for Alpha | Authorized prompt passages and human evidence check. | Reject the answer; JSON validation alone is insufficient. |
| Client disconnect/deadline | Local cancellation and recorded failure. | Fail/stop the current result; abort is not a guarantee that already generated tokens are free. |

Sources: [Bedrock error codes](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html), [stream event/errors](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html). Offline synthetic tests are exercises in failure handling, not observations of your AWS account.

## Costs and cleanup

Checked Standard USD rates per million input/output tokens: Micro **0.035/0.14**, Lite **0.06/0.24**. Estimate `(input × inputRate + output × outputRate) / 1,000,000`. The illustrative 18-call budget at 2,000 input and 256 output tokens/call is about **USD 0.002586**, before taxes and other charges. Allow a small budget such as USD 0.01 for this fixed run, but neither the command nor a budget alert is a hard spending cap. Actual inputs/outputs, failed calls and later reruns can differ. [Dated price verification](../../research/day-03-model-apis.md#price-verification-and-arithmetic)

This lab has no endpoint-hours, model training, Provisioned Throughput, paid vector store, S3 corpus, Gateway, Lambda or queue to delete. Existing invocation logging can create separately billed CloudWatch/S3 records; an existing VPC/NAT/network path can also cost money. Inventory any such preexisting dependencies, keep their approved retention settings, and review their charges separately. The model-token estimate excludes them. Cached-token usage produces `estimatedUsd: null` because the simple rate calculation does not cover it.

After saving private evidence:

1. Stop the process if interrupted; normal completion destroys the SDK client. No background job is launched.
2. Confirm no infrastructure was created by the command: it only sends Converse/ConverseStream requests and writes local files. If you independently created resources during setup, inventory and clean them separately; this script cannot verify their deletion.
3. Review the account's delayed usage/billing and existing log destinations with the sandbox owner. Do not claim a zero bill or deletion of logs from this local cleanup.
4. To remove local dependencies, run `rm -rf node_modules` **from this lab directory**. Keep or manually delete only your own timestamped `results/` folder after saving evidence; do not remove other learner runs or edit the committed template. Confirm your selected local folder is gone with `test ! -e 'results/YOUR-RUN'` after deletion.

**Access unavailable:** run the local checks and review the diagrams, leaving all live metric cells pending. Day 03 does not permit a diagram as a substitute for its measured exit test. Record the blocker and proposed later execution slot; do not mark learner completion.
