# Day 03 — Original model/API drill

**Allowance:** 15 minutes: about 10 minutes for first answers and 5 for explanations. **Checked:** 2026-12-07. These ten scenarios are original teaching questions, not copied from official, vendor or recalled exam items. They do not use the reserved Day 02, Day 21 or Day 26 sets and do not constitute a full mock.

Answer before reading the key. Record H/M/L confidence; review correct guesses alongside misses. For each error, save skill, KG/SC/RI/TP cause, strongest distractor, deciding fact and fresh retest evidence in your [private report copy](../labs/day-03-model-apis/report-template.md). A raw result out of ten is a drill score, not an AWS scaled score or pass prediction.

## Questions

### Q01 — A hard location boundary

**Skill:** 1.1.1. **Choose ONE.** A fictional assistant must process model inputs only in `us-east-1`. The selected model supports direct in-Region inference there. Which design best satisfies that requirement while testing feasibility?

A. Use a `us.` inference profile because a US geography and one US Region are equivalent.
B. Use the base model ID on the `us-east-1` runtime endpoint and validate the full data path against the boundary.
C. Use a global inference profile and place the frontend in `us-east-1`.
D. Ask the model in its system prompt to keep processing within `us-east-1`.

### Q02 — Fair evidence for model choice

**Skills:** 1.1.2, 1.2.1. **Choose ONE.** Two supported models can read the same policy passages. The team needs to choose one that meets an answer-quality floor and response-time ceiling. Which experiment gives the strongest initial evidence?

A. Choose the model with the highest public benchmark score without testing this workload.
B. Send easy prompts to the cheaper model and the difficult cases to the larger model, then compare average scores.
C. Keep cases, prompt and generation controls fixed, pair the two models' runs, and measure quality, first text, complete time and tokens against targets fixed beforehand.
D. Choose whichever returns the most text, because longer answers demonstrate higher quality.

### Q03 — Reuse with a visible boundary

**Skill:** 1.1.3. **Choose ONE.** Several teams duplicate model-call parsing and inconsistent metrics. They also need an architectural check. Which change best fits the need?

A. Use one adapter contract for supported calls/errors/measurements, keep model-specific capability checks explicit, and apply the Lens model-selection and workload-metrics checks.
B. Make the wrapper silently ignore unsupported fields so every model appears compatible.
C. Treat a completed Well-Architected review as proof that every live response is correct.
D. Copy each provider's model body into every caller to avoid shared responsibilities.

### Q04 — Valid JSON, wrong contract

**Skills:** 1.3.3, 5.2.2. **Choose ONE.** A developer sends a Converse request object as the body of a SageMaker endpoint request. The container documents a different input schema, and returns a validation error. What is the best first repair?

A. Retry the same body repeatedly because a JSON parser accepted it locally.
B. Change the endpoint name to a Bedrock foundation-model ID.
C. Put the SageMaker endpoint name in Converse's `modelId` field.
D. Separate the outer InvokeEndpoint fields from the container's body schema, serialize the documented container input, and inspect the resulting response.

### Q05 — What the first timer measures

**Skills:** 2.4.2, 4.2.1. **Choose ONE.** A stream sends message-start at 120 ms, an empty text delta at 180 ms, first nonempty generated text at 650 ms and the completed answer at 3,200 ms. Which report is accurate for this lab?

A. TTFT is 120 ms and complete response latency is also 120 ms.
B. Client-observed first-text proxy for TTFT is 650 ms; complete-response latency is 3,200 ms.
C. TTFT is 180 ms because an empty delta is still a token.
D. Streaming reduced the total generation time to 650 ms.

### Q06 — Isolating a sampling change

**Skill:** 4.2.4. **Choose TWO.** A later controlled experiment will test whether one Nova model's sampling configuration improves policy-answer consistency. Which TWO actions best support an interpretable comparison?

A. Keep model, prompt, cases and output cap fixed; compare one declared temperature change, checking repeated answer quality and consistency.
B. Change the model, temperature and source passages together and attribute any improvement to temperature.
C. Set temperature to zero and skip factual checks because this guarantees truth.
D. Check the selected model/API's parameter location; for the documented Nova Converse topK option, use the model-specific `additionalModelRequestFields.inferenceConfig` nesting.
E. Put topK in base Converse inferenceConfig for every provider because all models expose identical controls.

### Q07 — JavaScript async versus durable work

**Skill:** 2.4.1. **Choose ONE.** A report request can outlast the frontend deadline. It must survive the API caller returning. Which design addresses that requirement?

A. Add `async` to the JavaScript handler and assume work survives after the runtime ends.
B. Increase temperature so report generation is automatically faster.
C. Authorize and validate the request, durably enqueue a job, return its ID, and let an idempotent worker store an owned result for later reads.
D. Turn on API Gateway basic request validation and assume it creates background processing and enforces tenant ownership.

### Q08 — A capability gate before price

**Skill:** 1.2.1. **Choose ONE.** A new workload must accept an image directly. Current model cards list Micro as text-only and Lite as accepting text, images and video. Both can stream text. Which conclusion is justified before workload testing?

A. Micro is eligible because text streaming implies image understanding.
B. Both models must produce images because Lite accepts images.
C. Lite is already proven accurate for the new workload because its context window is larger.
D. Micro fails the direct-image input requirement; Lite remains a candidate whose task quality, cost, location and access still require checking.

### Q09 — HTTP success followed by failure

**Skills:** 2.4.2, 5.2.2. **Choose ONE.** A streaming call initially succeeds and emits partial text, then emits a modeled stream error before final usage metadata. How should the adapter record it?

A. Preserve partial text and the error category, mark the attempt failed, and keep unknown usage/cost unknown.
B. Mark it successful because the initial HTTP status was successful.
C. Treat each received text chunk as one token and calculate a definitive bill.
D. Discard the attempt and replace it with a successful retry without recording either the failure or added usage.

### Q10 — A cost calculation is one gate

**Skills:** 1.1.2, 4.2.1. **Choose ONE.** A hypothetical uncached Standard Micro response reports 1,000 input and 100 output tokens. For this question use USD 0.035/million input and 0.14/million output. It meets the cost ceiling but includes an unsupported policy exception. Which conclusion is correct?

A. Estimated cost is USD 0.049, and cost proves overall success.
B. Estimated cost is USD 0.000049, and the response passes all targets because it is inexpensive.
C. Estimated model-token cost is USD 0.000049; the quality failure means this response fails the combined targets.
D. Estimated cost is zero because streaming itself is free.

---

## Answer key — read after locking first answers

### Q01 — B

**Deciding constraint:** one named processing Region, not a whole geography.

- **A:** incorrect. A geography profile can route among Regions; “US” does not mean only `us-east-1`.
- **B:** correct. Direct in-Region inference is compatible with the stated boundary; the complete data path still needs checking.
- **C:** incorrect. Frontend placement does not restrict a global inference destination.
- **D:** incorrect. Prompt text is not an infrastructure routing or residency control.

Sources: [Micro regional options](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-micro.html), [cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html).

### Q02 — C

**Deciding constraint:** comparable workload evidence against predetermined targets.

- **A:** incorrect. A public benchmark supplements, rather than replaces, workload-specific testing.
- **B:** incorrect. Different case difficulty confounds the model comparison.
- **C:** correct. Fixed inputs/controls and paired observations expose the model's quality, responsiveness and token trade-offs.
- **D:** incorrect. Verbosity is not evidence of supported policy facts and can add latency/cost.

Sources: [workload-specific model tests](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf02-bp03.html), [performance metrics](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf01-bp02.html).

### Q03 — A

**Deciding constraint:** consistent components with truthful capability and evidence boundaries.

- **A:** correct. Common behavior can be reused while provider-specific limits remain visible; the two Lens checks connect selection to evidence.
- **B:** incorrect. Silently dropping a required field can change behavior and conceal incompatibility.
- **C:** incorrect. Architecture review is not output validation or a running-workload test.
- **D:** incorrect. Duplication preserves inconsistent parsing/measurements rather than addressing them.

Sources: [Converse shared/model-specific contract](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html), [Lens metrics guidance](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf01-bp02.html).

### Q04 — D

**Deciding constraint:** the deployed container accepts a different schema.

- **A:** incorrect. JSON syntax validity does not establish container-contract validity; identical retries do not repair this error.
- **B:** incorrect. EndpointName identifies a deployed SageMaker endpoint, not a Bedrock foundation model.
- **C:** incorrect. A SageMaker endpoint is not automatically a Converse target.
- **D:** correct. Check the outer API envelope and the model container's input/response contracts separately, then retest.

Sources: [InvokeEndpoint Request Syntax and Body](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html), [Converse target parameters](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html).

### Q05 — B

**Deciding constraint:** first visible generated text differs from first event and final completion.

- **A:** incorrect. Message-start contains no answer text, and does not prove completion.
- **B:** correct. The lab's proxy is measured at the first nonempty text delta; full latency remains separately recorded.
- **C:** incorrect. An empty delta supplies no generated text; chunk count is not token count.
- **D:** incorrect. Early text does not establish reduced total generation time.

Source: [ConverseStream event definitions](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html). The client timing boundary is this experiment's explicit measurement choice.

### Q06 — A and D

**Deciding constraint:** isolate the change and honor the selected model's parameter contract.

- **A:** correct. A one-variable comparison supports attributing observed differences to that declared change, subject to sample/randomness limitations.
- **B:** incorrect. Several changes prevent a temperature-specific conclusion.
- **C:** incorrect. Reduced randomness does not prove factual truth, and the documented selected Nova range should also be checked before choosing zero.
- **D:** correct. Nova's documented Converse example nests topK inside model-specific fields, unlike the native-body setting.
- **E:** incorrect. Base Converse fields and supported model-specific controls are not interchangeable across providers.

Sources: [Nova Converse topK example](https://docs.aws.amazon.com/nova/latest/userguide/using-converse-api.html), [sampling definitions/ranges](https://docs.aws.amazon.com/nova/latest/userguide/complete-request-schema.html). The source's conflicting defaults are recorded in [research R8](../research/day-03-model-apis.md#dated-claim-register); no disputed default is required here.

### Q07 — C

**Deciding constraint:** durable work independent of the request lifetime.

- **A:** incorrect. JavaScript async changes waiting/control flow; it does not add durable job storage or extend a terminated runtime.
- **B:** incorrect. Temperature is a sampling setting, not a durable-processing mechanism or guaranteed speed control.
- **C:** correct. A queued job and worker separate the lifetimes; ownership checks and duplicate handling remain application work.
- **D:** incorrect. Basic API validation does not create a queue, worker or business authorization system.

Sources: [SQS at-least-once delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html), [API Gateway validation scope](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html). The job/result design is application architecture applying those documented features.

### Q08 — D

**Deciding constraint:** direct-image input is mandatory.

- **A:** incorrect. Streaming text output says nothing about accepting images.
- **B:** incorrect. Input and output modalities differ; these cards list text output.
- **C:** incorrect. Context capacity does not establish achieved accuracy on this workload.
- **D:** correct. Apply the hard capability gate first, then validate remaining constraints and quality.

Sources: [Micro capabilities](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-micro.html), [Lite capabilities](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-nova-lite.html).

### Q09 — A

**Deciding constraint:** the result is incomplete and final usage is unavailable.

- **A:** correct. The failure and partial evidence remain visible; unknown cost cannot be fabricated.
- **B:** incorrect. Stream errors can occur after the response begins.
- **C:** incorrect. Text deltas are not one-token billing units; a definitive charge needs actual usage/billing evidence.
- **D:** incorrect. Dropping the failed attempt hides reliability and possible additional spend; any retry is a separately recorded attempt.

Sources: [ConverseStream errors/metadata](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html), [TokenUsage](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_TokenUsage.html).

### Q10 — C

**Deciding constraint:** the combined targets include factual quality.

- **A:** incorrect. The units are per million: `(1000×0.035 + 100×0.14)/1,000,000 = 0.000049`, not 0.049. Cost alone is insufficient.
- **B:** incorrect. The arithmetic is correct, but unsupported policy content fails quality.
- **C:** correct. Record the low cost and quality failure separately; the combined target fails.
- **D:** incorrect. Streamed inference still consumes billable model tokens.

Sources: [dated Standard-rate check](../research/day-03-model-apis.md#price-verification-and-arithmetic), [quality-aware workload metrics](https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf01-bp02.html). These numbers are a hypothetical calculation, not learner measurements.

## After the drill

Do not retake these same ten items and call the result fresh evidence. For every miss and correct guess, explain why the closest alternative fails its deciding requirement. Link the relevant official skill/source and record a later fresh retest. Finish the lesson's exact exit test using the actual two-model experiment, not the quiz score.
