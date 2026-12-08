# Day 03 — Inspect three request contracts

**Checked:** 2026-12-07. These are paper comparisons inside the existing 10-minute block. Only the adapter's Converse/ConverseStream requests are executable in this lab. No native call or SageMaker endpoint is deployed or invoked here.

## 1. Common Bedrock conversation

SDK command input, using a base model ID and an authorized fictional passage:

```json
{
  "modelId": "amazon.nova-micro-v1:0",
  "system": [{"text": "Answer only from the supplied policy; cite its ID or abstain."}],
  "messages": [{"role": "user", "content": [{"text": "ALPHA-CANCEL-v1: cancellation within 14 calendar days. How long can I cancel?"}]}],
  "inferenceConfig": {"maxTokens": 256, "temperature": 0.1, "topP": 0.9}
}
```

Converse buffers the complete response; ConverseStream returns events. Extract text from output content blocks or text deltas respectively, and retain usage/stopReason. `modelId` is an SDK input/URI parameter, not text inside a model's prompt. [Converse API](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html), [ConverseStream API](https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html)

## 2. Model-specific InvokeModel body

For **Nova v1**, the serialized JSON body can look like this:

```json
{
  "schemaVersion": "messages-v1",
  "system": [{"text": "Answer only from the supplied policy; cite its ID or abstain."}],
  "messages": [{"role": "user", "content": [{"text": "ALPHA-CANCEL-v1: cancellation within 14 calendar days. How long can I cancel?"}]}],
  "inferenceConfig": {"maxTokens": 256, "temperature": 0.1, "topP": 0.9, "topK": 20}
}
```

The SDK envelope around that body is:

```ts
// Inspection only; nativeBody is the JSON object above.
const request = {
  modelId: 'amazon.nova-micro-v1:0',
  contentType: 'application/json',
  accept: 'application/json',
  body: new TextEncoder().encode(JSON.stringify(nativeBody)),
};
// new InvokeModelCommand(request)
```

`topK` illustrates a Nova-native setting; for **Converse**, its documented location is `additionalModelRequestFields: { inferenceConfig: { topK: 20 } }`. Do not place it inside base Converse inferenceConfig or assume another provider uses the same nesting. Native response/body decoding also differs. This optional field is deliberately absent from the live baseline. [Nova Invoke example](https://docs.aws.amazon.com/nova/latest/userguide/using-invoke-api.html), [Nova Converse topK example](https://docs.aws.amazon.com/nova/latest/userguide/using-converse-api.html)

Nova's complete-schema page has conflicting default/maximum descriptions. The lab selects values well below both stated output limits and makes no claim about disputed defaults. Micro is text-only even when generic family examples show images/audio. [Recorded constraint](../../research/day-03-model-apis.md#dated-claim-register)

## 3. SageMaker endpoint request

**Illustrative custom-container contract:** suppose a separately documented text-generation container accepts `inputs` and `parameters.max_new_tokens`. These names are chosen for this paper example; they are not universal SageMaker fields or a claim about an actual deployed endpoint.

```ts
// Inspection only. This lab does not install the SageMaker Runtime SDK or deploy an endpoint.
const containerBody = {
  inputs: 'ALPHA-CANCEL-v1: cancellation within 14 calendar days. How long can I cancel?',
  parameters: { max_new_tokens: 256, temperature: 0.1 },
};
const request = {
  EndpointName: 'fictional-policy-text-endpoint',
  ContentType: 'application/json',
  Accept: 'application/json',
  Body: new TextEncoder().encode(JSON.stringify(containerBody)),
};
// new InvokeEndpointCommand(request) from @aws-sdk/client-sagemaker-runtime
```

The outer API fields are SageMaker's contract. The byte payload and response interpretation are the deployed container's contract. Converse JSON sent unchanged to an arbitrary endpoint can fail even if it is valid JSON. Select the real container/model documentation before implementing an adapter. [InvokeEndpoint: Request Syntax and Body](https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html)

## 4. Compare delivery and settings

```mermaid
flowchart LR
  C[Authenticated client] --> V[Application validation and authorization]
  V --> S[Short request: SDK call and response]
  V --> Q[Long work: SQS job and job ID]
  Q --> W[Idempotent worker invokes model]
  W --> R[Owned result and status store]
  V --> B[Streaming backend parses Bedrock events]
  B --> F[SSE frames or WebSocket messages]
```

This is a reviewed design, not a deployed queue or API. SQS has no automatic model-result store; application code owns job state and result reads. SSE means server-sent events, one-way HTTP updates; use WebSockets when two-way messages are required. Gateway REST proxy streaming needs `STREAM`; a buffered integration can hide all early text. [SQS duplicate delivery](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html), [Gateway streaming](https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html), [Gateway WebSockets](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-overview.html)

In the report, name the deciding constraint for each: direct synchronous call vs queued job; SSE vs WebSockets; Micro vs Lite; Converse vs native InvokeModel; Bedrock vs SageMaker. Then explain temperature/top-p/top-k and design a one-variable parameter comparison for the later Day 20 block. A generic parameter name, a returned tool request or a successful HTTP status does not establish compatible settings, authorized execution or complete output.
