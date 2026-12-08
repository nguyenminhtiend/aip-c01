# Day 03 — Requirements and model APIs

**Roadmap allowance:** 120 minutes. **Audience:** revision for someone already familiar with AWS architecture, embeddings, retrieval-augmented generation (RAG), agents and evaluation. **Checked:** 2026-12-07. **Verification:** [source/document review and local code checks](../reviews/day-03-review.md); AWS calls and learner measurements remain unexecuted.

Today you turn “build a helpful policy assistant” into a measurable experiment, then call two supported Amazon Bedrock models through the same TypeScript adapter. Use the [lab](../labs/day-03-model-apis/README.md), [request comparisons](../labs/day-03-model-apis/payload-examples.md), [report template](../labs/day-03-model-apis/report-template.md) and [10 original questions](../assessments/day-03-quiz.md). Dated implementation evidence is in the [research note](../research/day-03-model-apis.md).

## Prerequisites and scope

Prepare Node 24, the lab dependencies, an approved AWS sandbox identity and access to both selected models in `us-east-1` before the timed session, following the [lab prerequisites](../labs/day-03-model-apis/README.md#prerequisites). The roadmap already assumes setup before study. This lesson does not authorize a cloud deployment or paid execution by the authoring agent.

Bring your Day 02 first-attempt results and sanitized misses/correct guesses. The repository's [Day 02 record](../assessments/day-02-result.md) is still blank. If your results are unavailable, write **pretest review pending**, preserve its first 20-minute slot and recap, and prepare the review fields below. Do not invent weaknesses or use the reserved Day 21/26 assessments. If setup or missing pretest review needs more time, record the dependency and proposed repair in your report; do not silently expand the 50-hour plan.

**Official tasks/skills:** D1 **1.1.1–1.1.3, 1.2.1, 1.3.3**; D2 **2.4.1–2.4.2**; D4 **4.2.1, 4.2.4**; D5 **5.2.2**. These are all ten skills mapped to Day 03. The [full AWS statements](../research/day-03-model-apis.md#scope-and-completeness) include the synchronous/queued, streaming transport, sampling and diagnosis examples, not just model selection. Later mapped days retain enterprise integration, deployment, load optimization and parameter-change depth. Relevant appendix context covers model integration, Bedrock, SageMaker AI, AWS SDKs and Well-Architected Tool; it does not complete the full appendix audit.

By the exit test, you should be able to:

1. Set an explicit quality floor, response-time ceiling, residency boundary and cost ceiling before choosing a model.
2. Explain which fields belong to Converse, a native model body and a SageMaker container contract.
3. Reuse one adapter for buffered and streamed calls, preserving token counts, stop reasons and failures.
4. Compare both models on identical cases, and defend a measured pass, fail or blocked result against each target.

## The 120-minute session

| Elapsed | Minutes | Required work | Evidence |
|---|---:|---|---|
| 00–20 | 20 | Review pretest main misses and correct guesses using the procedure below. | Two priorities, deciding facts, missing-review backlog; or explicit missing-result dependency. |
| 20–45 | 25 | Read this lesson (18 min) and the selected official sections (7 min). | Targets and API/model choice. |
| 45–85 | 40 | Follow the prepared lab: inspect the adapter, run local checks, make the 18 calls yourself if access is ready, review all outputs and fill measurements. | Manifest, raw records, human rubric and draft report. |
| 85–95 | 10 | Compare the three request formats, queued/streamed delivery and model capabilities; apply two Lens checks. | Completed comparison/Lens rows. |
| 95–110 | 15 | Answer the 10 original questions, then review explanations. | First choices, confidence, misses/correct guesses. |
| 110–120 | 10 | Finish the business-target decision and exit evidence; return to the highest-value pretest explanation. | Completed report, remaining review/repair backlog. |
| **Total** | **120** | | |

Required source reading is selective, not every linked page:

| Exact sections | Time | Read for |
|---|---:|---|
| [D1 Tasks 1.1–1.3](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html): only 1.1.1–1.1.3, 1.2.1, 1.3.3; [D2 Task 2.4](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html#ai-professional-01-task-2-4): 2.4.1–2.4.2; [D4 Task 4.2](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html#ai-professional-01-task-4-2): 4.2.1/4.2.4; [D5 Task 5.2](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain5.html#ai-professional-01-task-5-2): 5.2.2 | 2 min | Full mapped statements and examples. |
| [Converse](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html), `messages`, `inferenceConfig`, `usage`, `stopReason`; [ConverseStream](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html), Response Elements: contentBlockDelta, messageStop, metadata, modelStreamErrorException | 2 min | Request shape, first text, completion and failure. |
| [Micro](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-micro.html) and [Lite](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-lite.html), Model Details / Features / Regional Availability | 1 min | Capability and location gates. |
| [GENPERF02-BP03](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf02-bp03.html) and [GENPERF01-BP02](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf01-bp02.html), Implementation guidance | 2 min | Ground-truth model selection and workload metrics. |

The estimates assume revision-level skimming. Unfamiliar concepts or access troubleshooting may exceed the block; log that gap and propose a repair instead of claiming completion.

## First 20 minutes: use the pretest evidence

Review your saved summary, then choose two important errors or insecure correct answers. For each, record the official skill, primary cause, strongest alternative, deciding requirement and one verified corrective fact. Use Day 02's **KG** knowledge gap, **SC** service confusion, **RI** requirement interpretation and **TP** time-pressure labels. Keep original confidence and unknown data visible.

**Fictional example:** you chose a cross-Region inference profile for a workload requiring all model processing in one named Region. The tempting advantage is capacity access; the deciding requirement is residency. Corrective fact: profiles can route beyond the source Region. The same model name does not prove in-Region processing. This is service confusion if you misunderstood routing, or requirement interpretation if you knew it and overlooked the boundary. [AWS cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html)

Select a fresh question from today's drill only if its skill fits the error. Queue other errors to their already scheduled lessons/repair blocks. The recap provides a second short review slot; unresolved explanation review remains a named backlog.

## 1. Start with requirements, then select the service

A **proof of concept (PoC)** is a small experiment answering whether an approach can meet stated needs. “The model answered” is too weak: it may be wrong, slow, too expensive or running in a disallowed location. The Lens recommends task-specific ground-truth tests and measurable workload outcomes. [Model selection guidance](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf02-bp03.html), [metrics guidance](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf01-bp02.html)

Use these **fictional business targets**, fixed before either call:

| Requirement | Measurable target for this experiment | Why it matters |
|---|---|---|
| Answer quality | All 8 streaming outputs/model pass the four-part lab rubric. Wrong-tenant facts or unsupported answers are automatic failures. | An authoritative-sounding policy error harms usefulness. |
| Responsiveness | Every successful stream: first nonempty text within 2,000 ms; complete response within 8,000 ms, as seen by the local caller. | Interactive users need timely feedback. |
| Residency | Only in-Region model inference in `us-east-1`, using the selected base model IDs. | A profile routing elsewhere would violate this chosen boundary. |
| Inference cost | Each successful streamed answer at most USD 0.001, at refreshed Standard text rates. Record total experiment spend estimate separately. | Cheap tokens alone do not justify poor answers. |

These thresholds are project choices, not AWS promises or exam pass scores. Record a failure honestly; the exercise succeeds educationally when the measurements and decision are defensible. Local output files remain on this workstation; these targets do not establish end-to-end legal data residency.

**Worked architecture:** authenticated Alpha user → application resolves tenant Alpha → read-only passage lookup returns only Alpha's policy → model adapter receives passage/question → application validates answer shape and evidence → user gets cited answer or abstention. Today the identity and lookup are local fixtures. Retrieval indexing starts later; the read-only external tool is added on Day 08.

```mermaid
flowchart LR
  I[Verified identity supplied by server] --> A[Application authorizes tenant]
  A --> P[Read only authorized passages]
  P --> M[Shared model adapter]
  M --> B[Bedrock Converse or ConverseStream]
  B --> V[Validate completion, JSON and evidence]
  V --> U[Cited answer or abstention]
  M --> T[Timing, tokens and failure records]
```

The model receives only authorized documents. A tenant name typed into the question, a filter instruction or a fluent refusal cannot establish authorization. Our fixture lookup is an application boundary demonstration, not a deployed authentication system. [AWS tenant isolation guidance](https://docs.aws.amazon.com/wellarchitected/latest/saas-lens/identity-and-access-management.html)

| Choice | Choose when | Nearest alternative / limitation |
|---|---|---|
| Bedrock managed model API | An available model meets capability/residency needs and you want little serving work. | SageMaker AI if your own artifact/container or hosting controls decide. |
| SageMaker AI endpoint | You need a specific supported serving container and deployed model contract. | You own more deployment/capacity work; its API does not impose one universal generative payload. |
| Retrieval with current source evidence | Policy facts change and each answer needs a source. | Fine-tuning addresses learned behavior; it does not automatically fetch the current policy. Today's supplied passages rehearse this boundary. |

Sources: [Bedrock model selection](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf02-bp03.html), [SageMaker endpoint contract](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html). Deployment and customization details stay on Days 11/12.

## 2. A common API still has model-specific limits

**Converse** accepts messages with a role (`user` or `assistant`) and typed content blocks. `system` carries instructions. Base `inferenceConfig` contains supported common generation settings. The call returns the complete model message, token usage and why generation stopped. Keep conversation history in application state and explicitly include it in later calls. [Converse API](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html), [Nova conversation formatting](https://docs.aws.amazon.com/nova/latest/userguide/invoke.html)

For example, an Alpha user asks “How long can I cancel?” The application supplies only `ALPHA-CANCEL-v1`: 14 calendar days. Expected behavior is a short answer citing that source. Beta's separate fixture says 30 days. Both can be valid policies; blending them is an error.

| Contract | What the caller sends | Deciding constraint |
|---|---|---|
| Converse / ConverseStream | Common `modelId`, `system`, `messages`, `inferenceConfig`. | Reuse supported conversation behavior across models. |
| InvokeModel | Selected model ID plus serialized native JSON body and content type. | Required native API/feature or existing model-specific integration. Payload names remain provider-specific. |
| SageMaker InvokeEndpoint | Existing endpoint name and body accepted by its container. | Specific hosted artifact/serving contract, not a Bedrock model ID. |

Inspect the [complete side-by-side examples](../labs/day-03-model-apis/payload-examples.md). Nova's native field is `maxTokens`; an illustrative SageMaker container may define `max_new_tokens`. Neither spelling can be copied blindly to another contract. Sources: [Nova native invocation](https://docs.aws.amazon.com/nova/latest/userguide/using-invoke-api.html), [SageMaker InvokeEndpoint](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html).

The shared adapter owns timing, parsing, deadlines and errors. It does not silently supply unsupported features. Example: Nova's `topK` is nested under `additionalModelRequestFields.inferenceConfig` with Converse; putting it inside base `inferenceConfig` is wrong. A Prompt Management version ARN also forbids certain inline settings; this lab uses base model IDs instead. [Nova Converse example](https://docs.aws.amazon.com/nova/latest/userguide/using-converse-api.html), [Converse restrictions](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html)

## 3. Select the model against hard constraints

Checked model cards, **2026-12-07**:

| Capability | Nova Micro v1 | Nova Lite v1 |
|---|---|---|
| Selected ID | `amazon.nova-micro-v1:0` | `amazon.nova-lite-v1:0` |
| Input → output | Text → text | Text/image/video → text |
| Published context / maximum output | 128K / 10K tokens | 300K / 10K tokens |
| Converse, streaming, client-side tools | Supported | Supported |
| Managed structured outputs | Listed unsupported | Listed unsupported |
| Selected location/mode | In-Region `us-east-1`, Standard | In-Region `us-east-1`, Standard |
| Lifecycle at check | Active | Active |

Sources: [Micro card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-micro.html), [Lite card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-lite.html). The generic Nova schema conflicts with the cards about maximum output; our 256-token cap avoids that disputed range. Recheck before adopting larger values. Account access and quotas still need confirmation.

**Selection example:** clean text may suit Micro if measured quality meets the target. A task requiring image input excludes Micro, even if its text cost is lower. A large context window is capacity, not proof the model uses every passage correctly. Instructions, history, evidence and output must fit the model's applicable limits. This tiny text experiment cannot establish image or long-context quality.

**Sampling:** temperature changes how strongly generation favors likely tokens; top-p keeps a cumulative probability group; top-k keeps a fixed number of candidates. Example: policy answers favor a tested stable configuration, while brainstorming may benefit from more variety. Lower randomness does not guarantee truth or identical output. Keep settings fixed across today's model pairs. Design the later parameter experiment as **same model/cases/prompt, temperature 0.1 versus 0.7**, with top-p/output cap unchanged and quality, consistency and latency measured. Do not run it inside today's fixed model comparison. [Nova parameter definitions and constraints](https://docs.aws.amazon.com/nova/latest/userguide/complete-request-schema.html)

## 4. Measure streaming without misleading yourself

**ConverseStream** returns events. Count the first nonempty `contentBlockDelta.delta.text` as **firstTextMs**, our client-observed proxy for time to first token (TTFT). `messageStart`, headers or an empty delta do not show generated text. Record completion separately and retain final `metadata.usage`. One text chunk can contain several tokens; counting chunks is not token accounting. [ConverseStream response elements](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html), [TokenUsage](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_TokenUsage.html)

**Example:** text arrives after 700 ms and completes after 4,000 ms. Streaming provides earlier feedback, but the full answer still took four seconds. A buffered response received at four seconds reveals no TTFT; save `null`. A service-reported inference latency also differs from your caller's full elapsed time.

An HTTP success can precede a stream failure. Preserve partial text and an error category, mark the answer failed, and leave unknown token cost unknown. A completed transport can also return `max_tokens` or invalid JSON: inspect the stop reason and grade the answer. The lab's JSON check tests structure only; a human must check facts, source and abstention. These models' cards do not promise managed schema-constrained output.

For comparison, precomputation can help predictable approved queries but risks stale/incorrectly scoped answers; parallel independent requests can reduce a workflow's critical path but consume more simultaneous capacity. Latency-optimized inference is a separate supported model/Region option, currently preview; enabling streaming does not enable it. None of these techniques fixes a wrong answer. [Latency-optimized inference](https://docs.aws.amazon.com/bedrock/latest/userguide/latency-optimized-inference.html), [performance metrics](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf01-bp02.html)

## 5. Know where the surrounding application starts

| Scenario | Appropriate pattern | Important limitation |
|---|---|---|
| Short interactive request | Local/Lambda/container SDK call; an API can front it. | `async/await` is ordinary client waiting, not durable queued work. |
| Work exceeds a caller's deadline | Validate/authorize → enqueue SQS job → return job ID → worker calls model → authorized status/result reads. | Standard SQS can deliver again; deduplicate business work and protect job ownership. This still uses ordinary model inference. |
| Browser wants incremental text | Backend parses Bedrock events and frames server-sent events (SSE), or uses bidirectional WebSockets when needed. | Bedrock's event stream is not automatically a browser SSE response. |
| API Gateway REST proxy should stream | Streaming-capable backend plus response transfer mode `STREAM`. | Default is buffered; only supported proxy integrations stream. Request validation is not tenant authorization. |

Sources: [Gateway request validation](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html), [REST streaming](https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html), [SQS duplicate delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html). These are paper comparisons today; Day 13 adds enterprise API integration.

For **5.2.2**, follow symptom → evidence → repair → retest. Access denied: inspect identity, permissions, project/model access and Region. Validation failure: inspect serialized request and selected model fields. Throttling: inspect the relevant account quota and request rate. Partial stream: inspect event/error handling. Repeating an invalid body will not repair it; a production retry policy needs bounded backoff for transient failures. The lab uses one attempt to keep costs and comparisons visible. [AWS error diagnosis](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html)

## Complete the experiment and architecture checks

Follow the [40-minute lab](../labs/day-03-model-apis/README.md#the-40-minute-exercise), then fill these two specific Lens checks in the report:

- **GENPERF02-BP03:** do the documented capabilities and eight workload outputs/model justify the choice? Identify one limitation that could reject a model.
- **GENPERF01-BP02:** do the recorded first text, completion, quality and token cost answer each business target? Name the unmeasured browser/retrieval components.

Using the Well-Architected Tool is optional. The Generative AI Lens is available through custom-lens import rather than its catalog; reading and applying these documented checks meets today's paper comparison. An architecture checklist does not certify that the running application is correct. [Lens availability](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html)

## Exit evidence and recap

**Unchanged roadmap exit test:** Record quality, first-token time, token use and estimated cost for both models; state whether the proof of concept meets the business targets.

- [ ] Save actual environment/version, model/Region/mode and refreshed rates with the raw results.
- [ ] Record all eight streaming outputs/model, firstTextMs, full elapsed time, input/output tokens, stop reasons, human rubric and estimated costs; retain failures and both buffered smoke calls.
- [ ] Decide pass/fail/blocked for **each** quality, latency, residency and cost target, then state whether each model meets the combined targets. A failed target can yield a completed, honestly documented exit test; missing measurements cannot.
- [ ] Complete native/SageMaker request comparisons, two Lens checks, sampling experiment design and quiz/error log.
- [ ] Save a sanitized completed report as `report.local.md` beside the template, or another private location; supply its evidence before updating learner status. Do not overwrite the blank shared template.

If AWS access is unavailable, local tests and a reviewed diagram remain useful preparation, but the measured exit test is **blocked**. A simulated result cannot fill the missing cells. Do not extend the session silently; propose a separate execution slot once prerequisites work.

**Recap:** choose from requirements, adapt the actual contract, and evaluate evidence. Streaming changes when text is visible; your application owns tenant access, validation and business decisions. The current learner state remains Not started until actual exit-test evidence is supplied.

**Revision note:** first Day 03 material, 2026-12-07. Optional deep dives—full Lens import, deployment, parameter sweeps, production percentiles and larger held-out evaluation—are outside today's required block and remain on their scheduled later days or a proposed extension. No additional mandatory time has been added.
