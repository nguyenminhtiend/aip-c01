# Domain 2 research: implementation and integration

**Checked:** 2026-12-07. **Scope:** AIP-C01 Domain 2, 26% of scored content, all 5 tasks and 25 skills in the current English [exam guide][G0] and [Domain 2 statements and examples][G2]. The full statements and examples were read. Headings below are study labels; AWS defines scope. This is a dated retrieval of `/latest/`, not an AWS guide version number.

**Status:** Source research complete, with execution dependencies explicitly blocked below. Product documentation, architecture guidance and selected sample source were inspected. No account access, deployment, model/tool invocation, paid subscription, performance result or learner outcome was tested. The [research review](../reviews/domain-02-research.md) records document verification separately. A later [same-day source audit](../reviews/2026-12-07-research-audit.md) re-fetched every cited source and added the missing items it records.

This note supports the unchanged [28-day, 50-hour roadmap](../plan.md). It creates no daily lessons, executable labs or question sets. Exercise briefs fit the existing build/rehearse and comparison blocks; they are not additional required study hours. Keep the main assistant in TypeScript with AWS SDK for JavaScript v3, two fictional tenants, source citations, abstention on missing evidence and one read-only policy tool.

## Evidence and scope conventions

- **Published behavior:** attributed to the linked product, API, framework or protocol documentation. Every registered source was checked on the date above; the register gives recommended sections and covered IDs.
- **Design recommendations:** the workload decisions, trade-offs and exercise proposals below apply published behavior to this project. They are not AWS defaults or predictions of question frequency. “Exam trap” means an easy technical distinction to miss, not a claim about actual exam items.
- **Account observations:** none. A public page or sample does not establish permissions, model availability, available quota or a successful lab.
- **Execution blocked:** select and pin the actual Node.js, SDK, Strands/MCP versions, model/version, Region and invocation mode before a runnable lab. Confirm joint feature support, lifecycle, identity, quotas and prices. Research and paper comparisons can proceed without those choices.
- **Examples versus scope:** Agent Squad and Strands are frameworks, MCP is a protocol, and Step Functions is managed orchestration. AgentCore is in the service appendix, not named in these skill statements. Keep it an optional comparison rather than replacing the guide's examples. [G2][GS]

Read by task: [2.1](#task-21--agents-and-tools), [2.2](#task-22--model-deployment), [2.3](#task-23--enterprise-integration), [2.4](#task-24--foundation-model-apis), [2.5](#task-25--application-patterns-and-development-tools).

## Availability, versions and interpretation checks

| Issue | Verified conclusion and curriculum handling |
|---|---|
| Blueprint | The current guide retains 20 tasks / 98 skills; Domain 2 has 7/3/5/4/6 skills in Tasks 2.1–2.5. Weights remain 31/26/20/12/11. Appendices are non-exhaustive and do not establish service frequency. [G0][G2][GC][GS] |
| Strands language and version | Current framework docs include TypeScript state, sessions, custom tools and MCP examples. The pinned TypeScript custom-tool sample specifies Node.js ≥22 and `@strands-agents/sdk: ^1.19.0`; this range is not an exact dependency lock. Do not copy Python parameter names or assume every runtime implements an identical API. [F1]–[F5][S3] |
| Agent Squad provenance | The exam says “AWS Agent Squad.” AWS architecture guidance describes classifier-based routing and human handoff. The former `awslabs/agent-squad` repository currently redirects to `2FastLabs/agent-squad`; its pinned README records the move. Retain the exam name, distinguish AWS guidance from current project maintenance, and do not interpret README performance/grounding claims as measured guarantees. [A8][F6] |
| MCP revision | `/specification/latest` currently resolves to 2026-07-28: a stateless core with per-request context/capabilities. Earlier clients may require session initialization and session infrastructure. Inspect the actual client/server compatibility; stateless protocol transport does not erase application state or authorization. [M0][M1][A6] |
| Human approval | Standard supports callbacks where the integration allows them; Express supports request-response only and lasts at most five minutes. Standard can run up to one year. Synchronous Express execution is at-most-once; asynchronous Express is at-least-once. These workflow guarantees do not eliminate duplicate messages or explicit retries in downstream systems. [W1][W4] |
| Lambda timeout | Current timeout and quota pages agree on 1,800 seconds / 30 minutes; specified asynchronous/event-source invocations on Managed Instances can allow 5,400 seconds / 90 minutes, with exclusions. A synchronous caller can stop waiting earlier. Do not reuse a historical 15-minute limit as a universal current rule, or enlarge an interactive deadline to the service maximum. [W5][W6] |
| API Gateway streaming | REST APIs support response streaming through `HTTP_PROXY`/`AWS_PROXY` integrations with transfer mode `STREAM`; default is `BUFFERED`. Current maximum stream duration is 15 minutes, with separate idle limits. This is not blanket streaming support for HTTP APIs, request bodies or arbitrary AWS integrations. [I1][I2] |
| Customized models | The general Provisioned Throughput page says customized models require it, while the specific on-demand deployment guide documents `CreateCustomModelDeployment`. Treat the broad statement as insufficient for a particular model: verify that model's supported deployment path. Do not teach that every custom model always needs Provisioned Throughput. [B5][B15][B4] |
| Bedrock Agents Classic | Service-specific notice: closed to new customers from July 30, 2026; accounts with activity in the preceding 12 months are allowlisted. Its model catalog is frozen at the effective date. Keep the exam's Bedrock agent concepts and Day 08 paper comparison; use Strands for the planned live agent path. [B12] |
| Developer and tracing tools | Q Developer IDE plugin support ends April 30, 2027; AWS points users to Kiro for similar capabilities. X-Ray SDKs/daemon entered maintenance on February 25, 2026; current guidance recommends OpenTelemetry for instrumentation. The X-Ray tracing service remains relevant to the guide. Retain exam names and verify the selected developer surface before a lab. [Q1][O2] |
| SDK retries | The current cross-SDK retry guide explicitly requires `AWS_NEW_RETRIES_2026=true` for the new behavior it describes. Verify support in the selected JavaScript v3 release and configure bounded attempts deliberately; do not import new timing/default claims into an older SDK. [O1] |

## Task 2.1 — Agents and tools

**Official task:** implement agentic AI solutions and tool integrations. Required competence is to place identity, state, reasoning steps, human decisions and tool execution in the right component. Compare a direct SDK call, a bounded agent and durable orchestration before adding coordination. Main roadmap blocks: Days 08–10 and 14. [G2][F5][W1]

### 2.1.1 — Agent memory and state

- **Knowledge and services:** Separate conversation messages, application state, invocation-only context, saved sessions, long-term memory and authoritative business records. Strands manages an agent's messages/state and offers session persistence; Agent Squad routes among specialists while retaining conversation context. DynamoDB/S3 can be application persistence choices; AgentCore Memory is an optional managed comparison. The guide's “MCP for agent-tool interactions” example concerns tool access, not memory storage: the 2026-07-28 protocol core is stateless, so conversation and business state stay with the agent or application. See [2.1.7](#217--mcp-hosting-and-clients). [F1][F2][F6][T3][M1]
- **Selection and trade-offs:** Use one Strands agent for the single read-only tool. Consider Agent Squad when intent routing across existing specialists is the requirement. Persist a session when it must survive restarts; use a business database for policy truth. Memory retrieval introduces retention, relevance and access-control work.
- **Limitations and traps:** An in-memory agent object is not durable storage. A saved transcript is not automatically semantic long-term memory. Namespace sessions by authenticated tenant/user and enforce ownership on reads; a client-provided session ID cannot authorize access. State excluded from the model prompt still needs protection. [F1][F2][A7]
- **Exercise and low-cost alternative:** E02 traces a follow-up, a restart and an attempted cross-tenant session read. Use local saved fictional messages and explicit unmeasured fields; managed memory deployment is unnecessary.
- **Read:** [F1], “Conversation History,” “Agent State,” “Invocation State”; [F2], session contents and storage; [F6], routing/context; [S4], state access and persistence hooks.

### 2.1.2 — Structured task decomposition

- **Knowledge and services:** ReAct alternates choosing an action, observing its result and deciding the next step. A prompt chain has predetermined stages; an agent selects actions dynamically. Step Functions can make branches, counters, waits and failures explicit, calling Bedrock or Lambda between states. The guide also names chain-of-thought approaches; understand structured intermediate work without requiring disclosure of private model reasoning. [W2][W3][F5]
- **Selection and trade-offs:** Choose a direct tool call for one known lookup, a bounded agent for variable tool sequences, and Step Functions for an auditable process with durable waits and explicit recovery. Orchestration adds transitions, payload boundaries and latency.
- **Limitations and traps:** A request to “think step by step” does not implement a retry policy or prove correctness. Log chosen actions, observations, citations and decisions needed to audit the workflow. Step Functions' optimized Bedrock integration has specific APIs and payload handling; it is not a transparent ConverseStream relay. [W3]
- **Exercise and low-cost alternative:** E01/E03 decompose “find the current policy and explain missing evidence” into a bounded lookup/validation/answer path. Rehearse a reviewed state diagram with a no-evidence exit, without paid calls.
- **Read:** [W3], supported APIs and S3 input/output; [W2], Retry/Catch; [F5], workflow, graph and agent-as-tool choices.

### 2.1.3 — Execution limits and failure boundaries

- **Knowledge and services:** Define an overall deadline, maximum model/tool steps, per-call timeout, token/spend allowance, IAM resource boundaries and a circuit breaker. Step Functions provides Retry/Catch and timeout controls; Lambda bounds a tool invocation; IAM restricts access. A circuit breaker needs failure state, an open interval and a recovery probe. [W2][W5][A5]
- **Selection and trade-offs:** Retry brief transient failures within the remaining deadline; open a circuit for a failing dependency and degrade to a clear unavailable/abstain response. Use narrowly scoped roles and server-side policy in addition to model instructions. [A7]
- **Limitations and traps:** IAM does not enforce an agent's iteration count. A timeout does not reliably undo work already started elsewhere. SDK, workflow and queue retries can multiply attempts. Align deadlines with the caller and queue visibility rather than relying on the maximum Lambda duration. [W5][I5][O1]
- **Exercise and low-cost alternative:** E02/E03 trace a repeated tool failure until the stop condition fires, including recovery and one duplicate. Inject fictional errors locally or walk the diagram; no cloud circuit-breaker deployment is needed.
- **Read:** [W2], `TimeoutSeconds`, `MaxAttempts`, `MaxDelaySeconds`, `JitterStrategy`; [A5], issues/state and implementation; [W6], current execution limits.

### 2.1.4 — Specialists and ensemble coordination

- **Knowledge and services:** Distinguish routing to one specialist, a supervisor delegating work, parallel independent calls, and an ensemble whose results need aggregation. Relevant options are Strands agents-as-tools/graphs/swarms, Agent Squad classification/supervision, and application code or Step Functions for joining results. [F5][F6][A8]
- **Selection and trade-offs:** Use specialists when isolated expertise, context or tools improve a measured task. Prefer a single model if it meets quality targets. Parallel branches can reduce elapsed time for independent work while increasing model calls, tokens and coordination costs. [A1][A4]
- **Limitations and traps:** Routing is not ensemble aggregation. Multiple agreeing models can share the same error; majority voting is not a grounding check. Aggregation must resolve conflicts against authorized source evidence, preserve citations and handle a missing specialist. [A1][A7]
- **Exercise and low-cost alternative:** E04 compares one agent, supervisor/specialists and two-model aggregation for fictional provider-policy questions. Rehearse conflicting and timed-out results with canned responses; mark quality, cost and latency unmeasured.
- **Read:** [F5], “Do you need more than one agent?” and pattern decisions; [F6], classifier flow and `SupervisorAgent`; [A8], Agent Squad architecture steps.

### 2.1.5 — Human review, feedback and resumption

- **Knowledge and services:** Feedback records an opinion; approval authorizes a specific pending action. API Gateway/Lambda can collect feedback or authenticated review decisions. A Step Functions Standard callback task waits for a task token returned through `SendTaskSuccess`/`SendTaskFailure`; set an expiry and rejection path. [W1][I3]
- **Selection and trade-offs:** Use feedback for evaluation and improvement. Use a callback when a workflow must pause for a human, rather than leaving Lambda running while someone reviews. Keep the policy-change example a paper exercise so the assistant's executable tool stays read-only.
- **Limitations and traps:** An API endpoint alone does not resume execution. Protect task tokens, bind approval to the exact tenant/action/version and reject expired or duplicate decisions. Token-returning principals must be in the workflow's AWS account; an authenticated backend can mediate external reviewers. Express does not support `.waitForTaskToken`. [W1][W4]
- **Exercise and low-cost alternative:** E03 walks approval, rejection, timeout and replay with a fictional pending policy change. A reviewed diagram satisfies the roadmap's design path; it is not evidence of an executed callback.
- **Read:** [W1], “Wait for a Callback”; [W4], integration support/execution guarantees; [A8], human handoff versus automated agent responses.

### 2.1.6 — Validated tool execution

- **Knowledge and services:** Define a tool name, purpose, input schema and result/error contract. With Converse client-side tools, the model requests a `toolUse`; the application validates/authorizes, executes the tool and returns a matching `toolResult`. Strands TypeScript supports custom tool callbacks; Lambda is one hosting option. [B3][F3][S1]
- **Selection and trade-offs:** Use a typed local tool for the small policy lookup; use Lambda when a separately permissioned function is useful. Use MCP when shared discovery/access across clients justifies the protocol. Keep deterministic schema and ownership checks outside the model.
- **Limitations and traps:** Describing a function does not execute it. Current Strands docs distinguish Zod runtime validation from plain JSON Schema definitions without runtime validation. Even schema-valid arguments may identify another tenant's resource. Return structured failure, bounded retries and a supported error status rather than inventing a successful lookup. [F3][B3]
- **Exercise and low-cost alternative:** E01 tests valid lookup, malformed arguments, unknown tool, forged tenant and timeout. Local fictional fixtures establish the validator contract without inference; the full model/tool trace still requires the scheduled run.
- **Read:** [B3], request/execute/result sequence; [F3], TypeScript tool creation and Tool Context; [S3], factory/schema/callback implementation.

### 2.1.7 — MCP hosting and clients

- **Knowledge and services:** An MCP server exposes tools; a client discovers/invokes them; the agent/model decides when they help. Compare a lightweight stateless Lambda endpoint with an ECS service for heavier dependencies, longer work or connection needs. Strands offers an MCP client; AgentCore Runtime/Gateway are optional hosting/adaptation choices. [F4][M1][T3]
- **Selection and trade-offs:** Choose Lambda when each request fits its execution limits and dependencies; choose ECS when process lifetime, connection handling or resource control decides. Containers require image/service/scaling management. Keep long-running business state in a datastore with authenticated ownership, independent of transport. [A6][W6]
- **Limitations and traps:** MCP is not the model API or a complete authorization system. Verify actual protocol/transport versions; older session clients cannot automatically use the new stateless core. Validate tool input/output and token audience; do not pass through arbitrary upstream credentials. Tool annotations such as read-only are not enforcement. [M2][M3]
- **Exercise and low-cost alternative:** E02 compares Lambda/ECS request flows and a client/server compatibility record. A local read-only server or message transcript avoids ECS/AgentCore charges; it does not prove managed deployment.
- **Read:** [M1], base protocol; [M2], listing/calling, schemas and annotations; [M3], roles/token validation; [A6], mixed-version migration; [S5], MCP client lifecycle.

## Task 2.2 — Model deployment

**Official task:** implement model deployment strategies. Know the difference between calling a managed model and hosting model weights, then select capacity against quality, response deadline, traffic and operating cost. Main blocks: Day 11 and Day 18 comparisons; no paid endpoint deployment is required. [G2][D1][A2]

### 2.2.1 — Inference deployment choices

- **Knowledge and services:** Compare Bedrock on-demand, Provisioned Throughput and batch inference with SageMaker AI real-time, asynchronous, serverless and Batch Transform options. Lambda can invoke a model endpoint; that does not mean the FM's weights run inside Lambda. [B5][B6][D1]
- **Selection and trade-offs:** Use on-demand for a small/bursty supported workload, consider purchased capacity for sustained predictable demand, and use batch when results can arrive later. SageMaker offers model/container control with endpoint, scaling and artifact responsibilities. Its async path queues S3-backed input/output and can be configured to scale to zero. A hybrid serving design can combine approved Bedrock calls and a SageMaker-hosted model behind separate adapters; justify each path's control and operating cost. [D2][A7]
- **Limitations and traps:** SageMaker Serverless is CPU/memory constrained, excludes GPUs and VPC configuration, and is not a generic large-GPU-LLM substitute. Bedrock batch is not a low-latency chat queue and is not supported for provisioned models. Converse batch jobs reject `toolConfig`; native InvokeModel batch tool-call formatting is a separate supported path, not an interactive tool executor. Check model/Region support and custom-model exceptions. [D3][B6][B15]
- **Exercise and low-cost alternative:** E05 chooses a deployment for bursty chat, steady interaction and overnight documents, listing support/cost assumptions. The Day 11 decision table needs no paid endpoint.
- **Read:** [D1], feature/use-case table; [D2], “How It Works”; [D3], exclusions; [B5][B6], capacity and batch restrictions; [B18], model/Region table.

### 2.2.2 — Model loading, memory and token capacity

- **Knowledge and services:** Size memory for weights, runtime overhead and the key/value (KV) cache used while generating tokens. Input processing (prefill), output generation (decode), context length and concurrency affect different bottlenecks. Study SageMaker Large Model Inference containers, GPU instance selection, sharding/tensor parallelism, continuous batching and startup/loading time. [A2][A3][D4]
- **Selection and trade-offs:** First prove the model fits, then benchmark the target input/output lengths and concurrency. Quantization can reduce memory but needs quality checks; sharding fits a larger model while adding communication. Faster artifact/image loading helps scale-out, but does not replace warm capacity when a strict latency target requires it. [A2]
- **Limitations and traps:** Parameter count alone is insufficient. A model fitting once can still exhaust memory under longer contexts or concurrent decoding. GPU utilization alone misses queue delay and KV-cache pressure. Container startup, artifact download and weight loading are distinct delays. Do not apply one model's cache estimate to every architecture. [A2][A3]
- **Exercise and low-cost alternative:** E05 produces a symbolic memory/capacity worksheet and explains a cold-start versus out-of-memory symptom. Use documented specifications and clearly labeled estimates; no GPU rental or model training is required.
- **Read:** [A2], workload, memory, token throughput and scaling sections; [A3], engine tuning, parallelism and KV cache; [D4], linked LMI container documentation entry point.

### 2.2.3 — Smaller models and cascading

- **Knowledge and services:** A cascade tries a cheaper/smaller model and escalates when a validated decision rule says the result is inadequate. Compare this with selecting one model before invocation, and Bedrock intelligent prompt routing among supported models within a family. Application code, configuration and Step Functions can implement explicit policies. [A1][B7][I10]
- **Selection and trade-offs:** Use a small model for routine tasks only if it meets a measured quality floor. Cascading can save on easy requests but escalated requests pay for both calls and wait longer. A static rule is easier to audit; a learned router needs calibration and monitoring on the workload. [A4]
- **Limitations and traps:** Self-reported confidence is not a reliable correctness threshold without validation. Prompt routing is optimized for English and cannot adjust to application-specific performance data. Its quality fallback is not automatically a transport-error failover policy. Do not allow an escalation to violate tenant access, residency or citation rules. [B7][A7]
- **Exercise and low-cost alternative:** E05 compares a fixed baseline with a small→large cascade on the same held-out policy cases, recording escalation rate and cost per successful answer. Offline, design the experiment using canned outputs and leave result cells unmeasured; Day 18's measured exit test still needs actual evidence.
- **Read:** [B7], limitations, routing criteria/fallback and supported pairs; [A1], workload evaluation; [A4], cost modelling.

## Task 2.3 — Enterprise integration

**Official task:** design and implement enterprise integration architectures. Required knowledge spans API/event boundaries, identity, synchronization, hybrid routing and controlled releases. The common project constraint is that every integration must preserve authenticated tenant ownership and policy version evidence. Main blocks: Days 12–13, with Days 15/24 comparisons. [G2][A4][A7]

### 2.3.1 — Legacy connectivity and synchronization

- **Knowledge and services:** Connect an existing application through an API adapter or asynchronous events. Keep the system of record authoritative, carry object/version/event identifiers, and distinguish accepting an update from making it searchable. API Gateway/Lambda can adapt a legacy API; EventBridge/SQS decouple delivery and processing. [A4][I5][I6]
- **Selection and trade-offs:** Use synchronous requests when the user needs the immediate result. Use events/queues for background enrichment, bursts and retry isolation. A periodic reconciliation can repair missed synchronization, while event-triggered updates improve freshness; this is application workflow, not automatic consistency supplied by the FM.
- **Limitations and traps:** A delivered event does not prove the index has synchronized. Duplicates, stale updates, deletes and out-of-order versions need explicit handling. A queue does not make a downstream update exactly once. Preserve the tenant boundary in documents, metadata and results. [I5][A7]
- **Exercise and low-cost alternative:** E06 draws source update→validation→index job→completion and handles a duplicate/older event. Paper event envelopes and a local version ledger cost no cloud usage; live search freshness remains Day 05 evidence.
- **Read:** [I5], at-least-once delivery and partial batches; [I6], delivery retries/DLQ; [A4], microservice decomposition; [domain-01.md](domain-01.md#145--refresh-and-synchronization), ingestion freshness research.

### 2.3.2 — Microservices, webhooks and events

- **Knowledge and services:** API Gateway provides an API boundary, Lambda handles webhook/application logic, EventBridge filters/routes events, and SQS buffers work for consumers. An event bus and a work queue have different jobs. [I3][I5][I6]
- **Selection and trade-offs:** Use a webhook for a vendor's push interface; verify the sender according to that vendor's contract before accepting work. Put lengthy processing behind a queue and acknowledge only after durable acceptance. Use EventBridge when independent subscribers need routing; use SQS when a consumer needs buffering and back-pressure.
- **Limitations and traps:** EventBridge target delivery retry is distinct from the target's later business failure. Configure a delivery DLQ and consumer failure handling for their respective boundaries. Retrying a whole SQS batch can redo successful items; use partial batch responses and idempotent handlers. [I5][I6]
- **Exercise and low-cost alternative:** E06 traces a webhook, a burst, one failed record and a duplicate with a stable idempotency key. A reviewed contract and local event fixtures fit Day 13; no enterprise connector needs deployment.
- **Read:** [I5], polling/batching and failures; [I6], retry exhaustion and DLQ; [I3], request validation versus backend checks.

### 2.3.3 — Federation and access boundaries

- **Knowledge and services:** Federation lets a trusted identity provider establish a principal without copying long-lived credentials. Understand SAML/OIDC, IAM roles/temporary credentials, IAM Identity Center for workforce access, Cognito for application identity, and separate authorization to invoke models versus access tenant data. [I7][A7]
- **Selection and trade-offs:** Use workforce federation for employees; use an appropriate application identity path for users. Let a server role invoke only approved models and downstream resources. API Gateway authorizers and backend policy must translate authenticated claims into permitted operations; credential propagation to external systems requires its own audience/scope rules. [I7][M3]
- **Limitations and traps:** Authentication is not tenant authorization. A shared Lambda execution role does not automatically isolate user data. API keys and usage plans are not authorization. Retrieval instructions, tool descriptions and Guardrails do not grant access. [I11][A7]
- **Exercise and low-cost alternative:** E06 traces identity→API authorization→model role→authorized policy/tool read, then rejects forged tenant and missing identity. A local principal-to-resource policy table is free of AWS usage; account-specific IAM effectiveness remains untested.
- **Read:** [I7], federation options; [A7], identity/data security; [I11], API-key best practices; [M3], intended-audience validation.

### 2.3.4 — Hybrid connectivity, edge and residency

- **Knowledge and services:** Outposts provides supported AWS infrastructure/services at a customer site; Wavelength places supported resources in carrier locations associated with an AWS Region. Draw data-plane and control-plane traffic, secure routing and any managed model calls. VPC/PrivateLink provide private Bedrock connectivity; hybrid links and DNS/routing need their own design. [I8][I9][B14]
- **Selection and trade-offs:** Choose on-premises processing when sensitive content must stay there; consider carrier-edge compute when network proximity is the requirement. Send only permitted sanitized material to a regional FM. If raw documents cannot leave the site, an in-Region Bedrock call containing those documents fails the constraint even over a private link. [A7]
- **Limitations and traps:** Outposts/Wavelength do not imply every regional service or GPU is locally available. Private connectivity is not data residency. Cross-Region inference may process in destination Regions; inspect the actual profile from each source Region and applicable IAM/SCP controls, not only its geographic prefix. [I8][I9][B9][B21]
- **Exercise and low-cost alternative:** E06 draws approved and forbidden data flows and compares local processing with a cloud call. The Day 13/24 diagram path requires no hardware, VPN, circuit or edge deployment.
- **Read:** [I8], resources/service support; [I9], concepts/resources; [B14], endpoint considerations/policy; [B21], destination verification.

### 2.3.5 — Release pipelines and AI gateways

- **Knowledge and services:** CodeBuild runs build/test/security commands; CodePipeline coordinates stages and artifacts. A GenAI release also versions prompt, model configuration, tool schema, retrieval configuration and evaluation evidence. An AI gateway centralizes approved access, routing, quotas and telemetry through API Gateway plus application controls. [Q6][A4]
- **Selection and trade-offs:** Use a shared gateway when common governance across applications justifies an additional dependency. Keep per-application authorization, token accounting and workload-specific quality gates explicit. Use staged deployment and CloudWatch alarms with SageMaker deployment guardrails when hosting supported endpoints; AppConfig can control staged routing/configuration changes. [D5][I10]
- **Limitations and traps:** CodePipeline is not a model-quality judge; CodeBuild must run an evaluator and enforce a threshold. Security scanning does not establish answer quality. Stage rollback reuses prior artifacts/variables within its documented limits; it does not undo database effects, recreate retired models or restore all external state. [Q5][D6]
- **Exercise and low-cost alternative:** E06 records a version manifest and held-out gate, then restores a known-good model/prompt pair on the Day 12 release diagram. Local checks and a paper pipeline require no CodeBuild minutes or endpoint fleet.
- **Read:** [A4], asset promotion and AI gateways; [Q6], build/test actions; [Q5], rollback considerations; [D5], traffic shifting/rollback and exclusions.

## Task 2.4 — Foundation model APIs

**Official task:** implement FM API integrations. Know request contracts, response delivery, asynchronous acceptance, retry ownership and routing. Use a TypeScript adapter with explicit capabilities and per-request authorization. Main blocks: Days 03/10/11/13, with operational comparisons on Days 18–19/24. [G2][B1][T1]

### 2.4.1 — Synchronous requests and queued jobs

- **Knowledge and services:** Converse supplies a common conversation format on `bedrock-runtime`; InvokeModel uses the model-specific body. SDK calls can originate from local code, Lambda or containers. API Gateway performs configured basic validation; SQS plus a worker implements an application asynchronous path with job status/results. [B1][T1][I3][I5]
- **Selection and trade-offs:** Use synchronous calls when results fit the caller's deadline. For lengthy work, return accepted/job ID after durable enqueue, then authorize status/result reads. Use Bedrock batch for supported offline datasets; an SQS worker calling Converse is still ordinary inference, not Bedrock batch pricing. [B6]
- **Limitations and traps:** An async JavaScript function does not create a durable background job. Request validation checks parameter presence and matching body schemas; it does not validate token budgets, parameter meaning or tenant ownership. Model-specific parameters and permissions still differ behind a common API. [I3][B1]
- **Exercise and low-cost alternative:** E07 draws synchronous and queued paths with status, expiry, duplicate handling and failures. Stub the SDK/worker locally; Day 03's actual model measurements cannot be replaced by stubs.
- **Read:** [B1], request/response fields and Prompt Management restrictions; [T1], JavaScript v3 invocation examples; [I3], basic validation; [I5], consumer semantics.

### 2.4.2 — Streaming delivery

- **Knowledge and services:** ConverseStream/InvokeModelWithResponseStream produce event streams. The backend must parse events and bridge text/errors/metadata to the browser. Server-sent events (SSE) use an HTTP response for one-way updates; WebSockets support two-way messages. API Gateway REST proxy streaming requires explicit `STREAM` configuration and a streaming-capable backend. In the documented Lambda proxy format, API Gateway adds `Transfer-Encoding: chunked` when neither transfer encoding nor content length is provided; SSE event framing is additional application logic. [B2][I1][I2][I4][I12]
- **Selection and trade-offs:** Use SSE/streamed HTTP for incremental text when the client mainly receives output; use WebSockets when bidirectional interaction is needed. Streaming improves perceived first output, not necessarily total generation time or correctness. Include client disconnect, cancellation and partial-result behavior in the contract.
- **Limitations and traps:** An HTTP 200 can precede a later stream error; handle stream events as well as request errors. A tool-input delta is not a validated complete argument. REST response streaming excludes endpoint caching and VTL response transformations. Asynchronous Guardrails can expose unchecked chunks and cannot mask sensitive information. [B2][I1][T2]
- **Exercise and low-cost alternative:** E07 traces normal completion, midstream failure and client disconnect. A local synthetic stream can check framing, buffering and error rendering; it does not measure Bedrock streaming or prove API Gateway deployment.
- **Read:** [B2], response events and permissions; [I1], considerations/idle limits; [I2][I12], Lambda streaming format/headers; [I4], two-way communication; [T2], screening modes.

### 2.4.3 — Rate limits and recovery

- **Knowledge and services:** Separate validation/access errors from transient service failures and throttling. Bound SDK backoff with jitter, application deadlines, circuit breakers and fallback. API Gateway protects an API boundary; model request/token quotas still need separate accounting. Instrument model/downstream spans and correlate them in X-Ray using supported OpenTelemetry instrumentation. [O1][I11][T4][O2]
- **Selection and trade-offs:** Retry only eligible errors while useful time remains. Queue when delayed completion is acceptable; reject/degrade when the interactive deadline is exhausted. Validate fallback quality and residency before use. Adaptive retry can delay initial requests and deserves care when sharing a client among independent throttling domains. [O1][A5]
- **Limitations and traps:** API Gateway usage quotas are best effort, not hard cost caps. Retrying malformed input or denied access usually repeats the failure. Multiple retry layers can amplify load. A failure after partial streaming needs an explicit client recovery policy; do not silently append a second model's full answer. [I11][B2]
- **Exercise and low-cost alternative:** E07/E08 inject a throttle, access denial and timeout, recording first signal, bounded attempts and degraded output. Local fixtures avoid invocation charges; real latency/quota validation remains pending.
- **Read:** [O1], mode/attempt configuration, opt-in note and error classification; [A5], recovery probe; [T4], quota diagnostics; [O2], instrumentation migration.

### 2.4.4 — Model routing decisions

- **Knowledge and services:** Static configuration maps a route to a model; content routing classifies a request; metric-based routing uses measured quality/cost/latency. Step Functions Choice states/application code can implement decisions; AppConfig can distribute validated routing configuration. API Gateway transformations adapt request formats. [I10][W2][A4]
- **Selection and trade-offs:** Start with explicit rules when constraints are known. Use specialized content routing for distinct tasks and evaluate classifier errors. Compare supported Bedrock intelligent prompt routing when a same-family choice meets requirements. An inference profile routes the same model across Regions; a cascade may call more than one model. [B7][B20]
- **Limitations and traps:** API Gateway request transformation alone is not a quality-aware router. Bedrock prompt routing does not learn from application-specific metrics. “Fallback model” in router configuration is a quality anchor, not a guarantee of service-outage recovery. Cross-Region profiles currently do not support Provisioned Throughput. [B7][B20]
- **Exercise and low-cost alternative:** E05/E07 routes routine policy lookup, complex explanation and disallowed geography, recording the deciding constraint and rejection. A routing table and canned classifier outputs fit the paper path; benchmark claims remain unmeasured.
- **Read:** [B7], supported pairs/limitations/fallback; [B20][B21], profile behavior and destinations; [I10], validators/staged deployment; [A4], gateway routing.

## Task 2.5 — Application patterns and development tools

**Official task:** implement application integration patterns and development tools. Required knowledge is to design the client contract, select reusable interface/workflow tools, integrate business processing and validate coding/troubleshooting assistance. Main blocks: Days 04/07/08/13–14/19. [G2][Q3][A4]

### 2.5.1 — GenAI API contracts

- **Knowledge and services:** Specify authenticated inputs, context/output budgets, model capabilities, stream events, errors, cancellation, correlation/job IDs and retry behavior. API Gateway/Lambda own the application contract; Bedrock owns its model API. Token capacity must account for instructions, history, retrieved evidence and output according to the selected model. [B1][B4][I1][T4]
- **Selection and trade-offs:** Keep one stable client contract where capabilities overlap and expose incompatible features explicitly. Validate before costly inference. Choose a background contract for work exceeding the deadline. Preserve abstention/citations in both streamed and complete answers.
- **Limitations and traps:** Character/byte limits are not token limits. A larger `maxTokens` value does not enlarge the model context. A gateway timeout may leave backend work running. Once response headers/chunks are sent, represent later failures as documented stream events rather than pretending to replace the HTTP status. [I1][B2]
- **Exercise and low-cost alternative:** E07 specifies over-budget input, retryable timeout and partial stream behavior with fictional payloads. An OpenAPI draft and event examples cost no AWS usage; API Gateway import/runtime compatibility remains unexecuted.
- **Read:** [B1], inference parameters/model-specific fields; [B2], streaming metadata/errors; [I1][I3], streaming and basic validation constraints; [T4], token quota management.

### 2.5.2 — Declarative UI, API-first and visual workflows

- **Knowledge and services:** Amplify provides application/backend integration and declarative UI patterns; its Gen 2 AI kit documents React hooks/conversation components. OpenAPI describes an API contract. Bedrock Prompt Flows is the guide's name for current Bedrock Flows, connecting model/prompt, condition and integration nodes with versioned aliases. [Q4][Q7][B10]
- **Selection and trade-offs:** Choose Amplify for supported application/UI integration, OpenAPI for a contract used by multiple clients, and Flows for a composed GenAI workflow where supported nodes meet the requirement. Compare Step Functions when durable approvals and broad service orchestration decide. These choices can coexist; they solve different layers. [W1]
- **Limitations and traps:** A generated UI or schema does not implement server-side business authorization. The cited Amplify AI kit pages explicitly describe Gen 2 and distinguish the latest Amplify path; do not mix their setup/package instructions. A visual builder still needs IAM, created node resources, validation and release control. [Q7][B10]
- **Exercise and low-cost alternative:** E08 maps a chat form, the API contract and a branch/abstain flow to their owners. Inspect S2 for prompt/flow versioning and alias changes; use a wireframe/diagram without deploying Amplify or Flows.
- **Read:** [Q7], setup, generation/conversation UI and signed-in user requirements; [B10], create/test/version/deploy; [S2], version/alias operations and cleanup.

### 2.5.3 — Document and CRM workflows

- **Knowledge and services:** Lambda can adapt a customer relationship management (CRM) API; Step Functions coordinates validation, extraction, review and completion. Bedrock Data Automation (BDA) converts documents/images/audio/video into structured insights; custom output uses blueprints for selected extraction fields. [B11][B19][W1]
- **Selection and trade-offs:** Use deterministic parsing for known structured fields, a document extraction service for supported documents, and BDA when managed multimodal extraction/normalization fits the requirement. Surround extraction with business validation and review. Keep the main assistant's tool read-only: CRM enrichment is a fictional data-flow comparison, not permission to modify a real CRM. [A4]
- **Limitations and traps:** BDA extraction does not prove a business fact or authorize a write. Check selected format, size/pages, language, Region and output-mode support before implementation. Workflow retries must not duplicate CRM changes. Source object/version and tenant identifiers must survive processing and quarantine. [B19][I5]
- **Exercise and low-cost alternative:** E06 reuses Day 04's valid/malformed policy records in a document→extraction→validation→fictional enrichment diagram. Use sanitized canned extraction JSON instead of paid BDA processing; mark extraction quality untested.
- **Read:** [B11], use cases; [B19], standard/custom output, projects and linked prerequisites; [W1], integration boundaries; [A4], decomposition and promotion.

### 2.5.4 — Verified coding assistance

- **Knowledge and services:** Q Developer can suggest code, explain/refactor existing code, propose performance optimizations and help generate tests or diagnose problems. Verify suggested AWS SDK v3 commands, fields, permissions and error handling against the exact API/SDK documentation. AI component quality still requires meaningful application tests and evaluation; performance claims need a controlled before/after measurement. [Q2][Q3][Q8][T1]
- **Selection and trade-offs:** Use assistance for a narrow adapter/refactor/test task where outputs can be reviewed. Keep human ownership of architecture and acceptance criteria. The product can save drafting time while adding review effort for invented APIs, insecure examples or misleading tests.
- **Limitations and traps:** Plausible code is not an executed test. A passing mocked test can miss a wrong service contract. Q Developer IDE plugins have the dated end-of-support notice above; distinguish the exam's Q Developer feature from AWS's suggested migration product, Kiro. Do not send real credentials or sensitive prompts to examples. [Q1][A7]
- **Exercise and low-cost alternative:** E08 checks one SDK suggestion against T1/B2 and a schema/timeout failure fixture, explaining a correction and confirming evidence. Inspect a prepared suggestion if IDE access is unavailable; no subscription or assistant outcome is assumed.
- **Read:** [Q2], inline suggestions; [Q3], example tasks/unit tests and issue reporting; [Q8], explain/refactor/fix/test/optimize; [Q1], lifecycle; [T1], JavaScript v3 examples.

### 2.5.5 — Agents versus prompt chains

- **Knowledge and services:** Prompt chaining passes one model result into the next stage; workflow logic defines the sequence. A tool-using agent chooses actions, and multi-agent coordination adds separate specialists and handoffs. Compare Strands/Agent Squad, Bedrock Flows and Step Functions at those responsibility boundaries. [F5][F6][B10][W1]
- **Selection and trade-offs:** For the policy assistant, prefer retrieval→validation→answer when the path is known; use an agent when the required lookup sequence varies. Add specialists only when isolated roles/tools or measured quality justify them. Use Standard workflows for durable human pauses.
- **Limitations and traps:** A chain with three prompts is not automatically a multi-agent system. A flexible agent does not provide business-process durability by itself. Each extra stage can compound error and token cost; carry structured evidence/citations and validate handoffs. A low-code flow still needs permissions and bounded execution. [A4][B10]
- **Exercise and low-cost alternative:** E01/E04 compares the same fictional question in a chain, one agent and supervisor/specialists. Use canned intermediate results and a failure diagram; do not deploy every pattern or report unmeasured superiority.
- **Read:** [F5], agents-as-tools/workflow/graph/swarm; [F6], classifier versus supervisor; [B10], nodes/versions; [S2], prompt-to-prompt flow example.

### 2.5.6 — Integration failure investigation

- **Knowledge and services:** Correlate an application request with model, retrieval and tool spans, error type, prompt/model/source version and latency/token metadata. CloudWatch Logs Insights queries emitted logs; X-Ray shows instrumented traces. Q Developer may suggest a hypothesis. Bedrock invocation logging is separately configured. [O2][O3][O4][Q3]
- **Selection and trade-offs:** Use structured logs for exact schema/version errors and traces for which dependency consumed time. Enable prompt/response logging only after retention/access/redaction decisions. Use a small sanitized reproduction and the service API contract to test an AI-assisted explanation.
- **Limitations and traps:** Logs Insights cannot query prompts that were never logged. Invocation logging is disabled by default and currently covers supported `bedrock-runtime` calls, excluding `bedrock-mantle`. A trace does not prove factual correctness; X-Ray does not automatically collect arbitrary prompt bodies. Query scans, logs and traces can incur charges. [O3][O4][O2]
- **Exercise and low-cost alternative:** E08 follows one malformed tool argument and one timeout: symptom→first signal→hypothesis→repair→fresh confirming observation. Local sanitized log/span fixtures cost no telemetry usage; no service outage or successful repair was executed here.
- **Read:** [O3], operations, destinations and entry format; [O4], querying/scanned-data charges; [O2], context propagation/library instrumentation; [Q3], troubleshooting assistance.

## Deployment and integration decision reference

These are project recommendations to rehearse, conditional on the selected model/Region and measured quality. They add no deployments to the roadmap.

| Deciding workload constraint | Candidate | Nearest alternative and cost/behavior trade-off |
|---|---|---|
| Small bursty supported-model chat | Bedrock on-demand called by the TypeScript backend | SageMaker endpoint gives hosting control but adds container/capacity responsibility. Lambda is the caller, not the managed model host. [B1][D1] |
| Predictable sustained model traffic | Compare Bedrock Provisioned Throughput with eligible service tiers | Estimate utilization before purchasing. Provisioned Throughput, Reserved tier capacity and SageMaker Serverless provisioned concurrency are different mechanisms with different support/billing. [B5][B13][D3] |
| Offline document set | Supported Bedrock batch | SQS worker gives per-job application control but normal model calls are not automatically discounted batch inference. SageMaker Batch Transform suits a hosted model artifact. [B6][D1] |
| Large payload/long processing with hosted model | SageMaker asynchronous inference | It uses S3 input/output, queues requests, supports up to 1 GB/one hour and configurable scale-to-zero. Interactive real-time inference has a different contract; inspect exclusions before adopting it. [D2] |
| Small CPU model with idle traffic | SageMaker Serverless | Cold starts and current GPU/VPC exclusions can rule it out; compare a real-time endpoint. Maximum configured memory is currently 6,144 MB. [D3] |
| Human approval lasting beyond a request | Standard callback workflow | Express does not support callbacks. Do not keep a Lambda invocation open for the human wait. [W1][W4] |
| Incremental browser text | REST proxy streaming/SSE | WebSockets suit bidirectional messages but need connection lifecycle/routing management. Neither transport implements model grounding or tenant authorization. [I1][I4] |
| Short stateless MCP tool | Lambda plus compatible HTTP/protocol adapter | ECS fits heavier/longer process needs with container/service costs. Older MCP sessions require compatibility handling. [M1][A6][W6] |
| Data must remain on the customer's premises | Supported local processing/hosting architecture | A private connection to a regional service does not meet a prohibition on sending raw data off-site. Outposts/Wavelength service/hardware support must be verified separately. [I8][I9][A7] |

## Practical exercise briefs and evidence boundaries

All briefs are **proposed and unexecuted**. Use one implementation or reviewed diagram per existing block and brief comparisons for the rest. They supply evidence targets for later authoring; they are not lab commands or new assessment items. No reserved Day 02/21/26 material is used.

| Brief | Existing days / covered skills | Evidence to request later | Low-cost path and limit |
|---|---|---|---|
| E01 — Read-only lookup boundary | 08; 2.1.2, 2.1.6, 2.5.5 | Authorized model→application→tool trace; invalid/unknown/denied/error cases; source citation and missing-evidence abstention | Local fixtures and a tool contract; only an actual model/tool run establishes that integration worked. |
| E02 — State, bounded agent and MCP | 09; 2.1.1, 2.1.3, 2.1.5–2.1.7 | Successful/failed call; owner of identity/state/stop condition; restart and tenant isolation; protocol compatibility; Lambda/ECS comparison | Local Strands/read-only MCP path if prepared; otherwise record execution blocked. Diagram-only comparisons do not pass Day 09's scheduled run. |
| E03 — Approval and reasoning workflow | 10; 2.1.2, 2.1.3, 2.1.5, 2.4.4 | Standard state diagram; approval/rejection/expiry/duplicate trace; bounded retry/circuit recovery and reasoning stop | Worked diagram is permitted by Day 10. The fictional change is never executed against a business system. |
| E04 — Coordination choices | 14, with 08 comparison; 2.1.4, 2.5.5 | Single-agent, supervisor and ensemble decision; conflict/missing-specialist handling; routing versus joining results | Canned outputs and a comparison sheet; measured quality/latency/cost stay blank until tested. |
| E05 — Deployment and routing worksheet | 11 and 18, with 24 only if selected; 2.2.1–2.2.3, 2.4.4 | Three workload choices; model support; weights/cache/loading/token sizing; static/router/cascade/profile comparison | Day 11 is a paper decision exercise. Day 18's claimed improvement needs a baseline and controlled measurement; offline estimates cannot establish it. |
| E06 — Enterprise boundary and release | 12–13; 2.3.1–2.3.5, 2.5.3; reuse 04 fixtures/15 authorization | Sync/background paths; webhook/idempotency and index freshness; federated identity; hybrid residency; version manifest, evaluation/security gate and rollback | Existing diagram path: fictional CRM/BDA outputs, no GPU endpoints, Outposts hardware, pipelines or hybrid links. Day 15 still requires actual tenant-denial evidence when requested. |
| E07 — API/streaming/failure contract | 03/13, comparisons 10/11/18/24; 2.4.1–2.4.4, 2.5.1 | Request/stream/job schema; context/deadline/attempt budget; partial-stream failure; routing rejection and duplicate handling | Local adapter/stub stream or worked diagram. Day 03 requires real model metrics; Day 13 permits the contract/diagram. |
| E08 — Interfaces and diagnosis | 07/14/19; 2.5.2, 2.5.4, 2.5.6 | Amplify/OpenAPI/Flows choice; a verified SDK suggestion; sanitized error-to-signal-to-repair evidence | Inspect source and prepared suggestion/logs without Q enrollment, UI deployment or telemetry ingestion. Day 07 release rule and Day 19 confirming metric still need their day-specific work. |

**Cost accounting before execution:** direct inference estimate = input tokens × selected input rate + output tokens × selected output rate, using the rate's stated unit. A cascade sums every attempted model call plus router overhead. Add applicable retrieval/reranking, Guardrails, BDA, hosting/endpoint time, workflow transitions/duration, Lambda, API Gateway/streaming, queue/event delivery, storage, networking and telemetry. Compare cost per successful answer, not just per model call. Current prices vary by model, Region, mode and tier; no fixed dollar estimate or free-tier eligibility is asserted without those selections. Use the current [Bedrock][P1], [SageMaker AI][P2] and [API Gateway][P3] pricing pages and the architecture's cost model. [A4]

The no-cloud diagram/fixture paths incur no AWS usage charges; local machine costs are not estimated. Before a paid run, set a small request/data budget and list separately billed resources. Stop/remove endpoints, provisioned capacity, ECS/AgentCore services, pipelines, buckets/versions, queues, logs and network resources after their final use as applicable. Verify each dependency's deletion and any commitment term; deleting an application diagram's parent resource is not cleanup evidence. Provisioned Throughput billing continues until deletion and committed terms can restrict deletion. [B5][P1][P2][P3]

## Verified source register

**All entries checked 2026-12-07.** Links identify exact pages; the section column states what to read. Claim summaries are limited to the scope used in this note. Constraints/open execution checks apply even when a page was successfully retrieved. Framework/sample source is supporting evidence, not an exam-frequency source.

### Exam and architecture

| Source | Recommended section / supported claim | Covered IDs | Constraints / open checks |
|---|---|---|---|
| [G0] / [G2] | Content outline; every Domain 2 task, full skill statement and examples | All 25 | Scope/weights, not implementation contracts; refresh if the guide changes. |
| [GC] / [GS] / [GX] | Technology, in-scope and out-of-scope appendices | All, appendix context | Non-exhaustive; separate full appendix audit still pending. |
| [A1] | “Implementation guidance/steps”: evaluate/select on workload quality | 2.1.4, 2.2.3 | Requires representative/held-out evidence, not generic leaderboard rank. |
| [A2] | Workload definition; memory/KV cache/sharding; token throughput; scaling/cold starts | 2.2.1–2.2.2 | Exact hardware, context, concurrency and container not selected. |
| [A3] | Inference Engine Tuning; Parallelism; KV Cache Management; phase characteristics | 2.2.2 | Serving-engine/model-specific; numeric examples are not universal sizing rules. |
| [A4] | Microservices; asset promotion; AI gateways; latency reduction/cost modelling | 2.1.4, 2.2.3, 2.3.1–2.3.2, 2.3.5, 2.4.4, 2.5.3, 2.5.5 | Reference architecture requires workload controls, tests and cost inputs. |
| [A5] | Issues/considerations; implementation and breaker states | 2.1.3, 2.4.3 | Application/workflow state must implement and validate recovery behavior. |
| [A6] | “What changes in your architecture”; mixed-version lane and state ownership | 2.1.7 | AWS blog supports deployment comparisons; protocol spec defines messages. |
| [A7] | Hosting/infrastructure; identity/data; inference authorization; output handling | 2.1.1, 2.1.3–2.1.4, 2.2.1, 2.3.3–2.3.5, 2.5.4 | Endpoint/tenant policies and network configuration remain untested. |
| [A8] | “Agent Squad,” architecture steps: classifier, specialized agents and human queue | 2.1.1, 2.1.4–2.1.5, 2.5.5 | Supporting AWS solution; old example model IDs/deployments need revalidation. |

### Frameworks, workflow and protocol

| Source | Recommended section / supported claim | Covered IDs | Constraints / open checks |
|---|---|---|---|
| [F1] / [F2] | State lifetimes; saved session contents; TypeScript storage/session usage | 2.1.1 | Pin implementation/storage; enforce authenticated session ownership and retention. |
| [F3] | TypeScript `tool()` with Zod versus plain JSON Schema; callbacks/context | 2.1.6 | Schema-only definitions do not supply runtime validation; authorization is separate. |
| [F4] | Quickstart, TypeScript MCP client and transport/lifecycle choices | 2.1.7 | Verify exact SDK transport/revision compatibility, not examples alone. |
| [F5] | Need for multiple agents; tools/workflow/graph/swarm and failure choices | 2.1.2, 2.1.4, 2.5.5 | Feature names and hooks differ by language/release. |
| [F6] | Pinned README: new home; classifier/context flow; supervisor | 2.1.1, 2.1.4, 2.5.5 | Current upstream project moved from AWS Labs; no runtime/marketing claims tested. |
| [M0] / [M1] | Latest redirect; Key Details/Base Protocol, feature roles | 2.1.7 | Latest currently 2026-07-28; installed implementations may use earlier revisions. |
| [M2] / [M3] | Tool listing/calling, input/output schemas, annotations; OAuth roles/token audience | 2.1.6–2.1.7, 2.3.3 | Tool metadata is untrusted; business authorization and implementation checks remain. |
| [W1] | Integration support; Request Response; `.sync`; callback/task-token account boundary | 2.1.2, 2.1.5, 2.5.2–2.5.3, 2.5.5 | Verify target's supported pattern; callback service code unexecuted. |
| [W2] | Timeout/error names, Retry/Catch, backoff/attempt caps/jitter | 2.1.2–2.1.3, 2.4.3 | SDK/workflow/queue retry budgets must agree; errors have different handling. |
| [W3] | Supported optimized Bedrock APIs; `Body` versus S3 `Input`/`Output` | 2.1.2 | Optimized inline body limit is 256 KiB; integration-specific fields are not raw Bedrock fields. |
| [W4] | Standard/Express duration, integration and execution-guarantee comparison | 2.1.3, 2.1.5, 2.5.5 | Synchronous Express at-most-once versus asynchronous at-least-once matters. |
| [W5] / [W6] | Timeout configuration; function execution quotas | 2.1.3, 2.1.7, 2.4.1 | Current 30/eligible 90-minute limits are not interactive deadline recommendations. |

### Models, APIs and deployment

| Source | Recommended section / supported claim | Covered IDs | Constraints / open checks |
|---|---|---|---|
| [B1] | Converse request/response fields, model-specific fields and prompt restrictions | 2.4.1, 2.5.1 | Common envelope does not guarantee feature parity; use selected model documentation. |
| [B2] | ConverseStream permissions, response events, stream errors/metadata | 2.4.2–2.4.3, 2.5.1 | Backend must parse and bridge the stream; HTTP success is not final completion. |
| [B3] | Client-side tool sequence and structured success/error results | 2.1.6 | Application executes/authorizes; example's model ID/language are not project selections. |
| [B4] / [B16] / [B22] | Individual model pages: APIs/features/Regions; lifecycle states; access prerequisites | 2.2.1–2.2.3, 2.4.1–2.4.4, 2.5.1 | Choose a current supported model/mode; entitlement/Marketplace prerequisites unverified. |
| [B5] / [B15] | Purchased Model Units/commitments versus custom-model on-demand deployment | 2.2.1 | Broad/specific custom-model wording differs; verify selected model's supported path. |
| [B6] / [B18] | Batch input/output and restrictions; supported Regions/models | 2.2.1, 2.4.1 | Not chat; no provisioned-model batch; Converse batch `toolConfig` is rejected. |
| [B7] | Supported model pairs/Regions; limitations; quality criteria/fallback | 2.2.3, 2.4.4 | Same-family constraints; English optimization; no workload-metric adaptation. |
| [B8] / [B9] / [B20] / [B21] | Profile types, geographic controls, cross-Region constraints and destination verification | 2.2.1, 2.3.4, 2.4.4 | Verify from each source Region; IAM/SCP controls and actual destinations matter. |
| [B10] | Design/test/version/deploy phases and alias routing | 2.5.2, 2.5.5 | Nodes need resources/IAM; current name Flows, exam name Prompt Flows. |
| [B11] / [B19] | Data Automation use cases; standard/custom extraction and projects | 2.5.3 | Document exercise only; follow linked format/language/size/Region requirements before execution. |
| [B12] | Maintenance effective date, account eligibility, frozen model catalog | 2.1.2, 2.1.6, 2.5.5 context | Classic account availability is unverified; paper comparison remains in scope. |
| [B13] | Reserved/Priority/Standard/Flex and model-specific support | 2.2.1 | Not synonymous with Provisioned Throughput; verify price/support per model. |
| [B14] | Interface endpoints, endpoint policy and connection considerations | 2.3.3–2.3.4 | Private network path does not provide tenant authorization or guarantee locality. |
| [D1] / [D2] / [D3] | Deployment feature table; async S3/queue flow; serverless memory/exclusions/cold starts | 2.2.1 | No endpoint selected or deployed; inspect feature compatibility and pricing. |
| [D4] | LMI container documentation entry point | 2.2.2 | No serving-engine/container release selected; pin that tool's own docs before code. |
| [D5] / [D6] | Deployment guardrails and Model Registry version/approval functions | 2.3.5 | Guardrails apply to supported real-time/async endpoints; catalog approval is not deployment. |
| [T1] | JavaScript v3 Bedrock Runtime Converse/stream/tool examples | 2.1.6, 2.4.1–2.4.2, 2.5.4 | Inspect the selected example/model support; no packages installed or calls run. |
| [T2] / [T3] / [T4] | Streaming Guardrails; AgentCore component overview; scaling/token quota guidance | 2.1.1, 2.1.7, 2.4.3, 2.5.1 | Guardrail async masking restriction; AgentCore optional; quota values/account access unverified. |

### Enterprise, operations, developer tools and cost

| Source | Recommended section / supported claim | Covered IDs | Constraints / open checks |
|---|---|---|---|
| [I1] / [I2] / [I12] | REST response-streaming considerations; Lambda proxy metadata, headers and configuration | 2.4.2, 2.5.1 | Only supported proxy types; 15-minute total, 5-minute Regional/private and 30-second edge idle limits; no request streaming. |
| [I3] / [I4] | Basic REST validation; WebSocket two-way communication/routes | 2.3.2, 2.4.1–2.4.2, 2.5.1 | Validation is not authorization/token budgeting; WebSocket lifecycle must be implemented. |
| [I5] / [I6] | Lambda/SQS duplicates, batches/failures; EventBridge target retries/DLQ | 2.3.1–2.3.2, 2.4.1, 2.5.3 | Delivery acceptance and processing completion are different; idempotency required. |
| [I7] | Federation through Identity Center, IAM and Cognito identity pools | 2.3.3 | Select correct workforce/application flow; no tenant/access policy tested. |
| [I8] / [I9] | Outposts supported resources/services; Wavelength concepts/resources | 2.3.4 | Hardware, Region, carrier and service eligibility must be checked; no implied local Bedrock. |
| [I10] / [I11] | AppConfig validators/staged rollout; usage-plan limits and API-key cautions | 2.3.3, 2.3.5, 2.4.3–2.4.4 | Config does not translate APIs; usage-plan quotas are not hard limits or authentication. |
| [O1] | Opt-in notice; retry modes, attempt semantics, error classification and SDK support | 2.1.3, 2.4.3 | Configure selected JS SDK explicitly; do not assume new behavior/defaults without support. |
| [O2] | Maintenance notice; OTel concepts, context propagation and migration | 2.4.3, 2.5.6 | New instrumentation choice unselected; service tracing is not payload capture or correctness proof. |
| [O3] / [O4] | Invocation logging operations/destinations/format; Logs Insights querying | 2.5.6 | Logging opt-in and endpoint restrictions; sensitive-data review and scanned-data costs. |
| [Q1] / [Q2] / [Q3] / [Q8] | IDE lifecycle and Kiro migration pointer; suggestions; chat example tasks and explain/refactor/test/optimize | 2.5.4, 2.5.6 | Surface/access unverified; suggestions are hypotheses until independently checked. |
| [Q4] / [Q7] | Gen 2 AI kit context; setup, React hooks and authenticated conversations | 2.5.2 | Version-specific example, separate from latest Amplify; no deployment/package compatibility tested. |
| [Q5] / [Q6] | CodePipeline rollback limits; CodeBuild test/build actions and artifacts | 2.3.5 | Evaluation/security commands and full release rollback remain application responsibilities. |
| [P1] / [P2] / [P3] | Applicable model/mode/tier, endpoint and API streaming price sections | 2.2.1–2.2.3, 2.4.2–2.4.3 | No fixed Region/usage plan chosen; no paid run or fixed total quoted. |

## AWS sample inspection and reuse limits

**Checked 2026-12-07; source inspection only.** Bedrock sample commit: `f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc`. Strands sample commit: `0c1a4c460c5e3aa589bef0d544728314d9d94891`. Agent Squad README commit: `729d5f52869c8280f599a9fa5cf27fc1df445602`. These pins identify reviewed source; they are not claims that its dependencies, model IDs or deployments work today.

| Sample | Inspected sections/files and relevance | Reuse constraints / inexpensive path |
|---|---|---|
| [S1] | Converse function-calling notebook: tool specification, tool-use/result correlation, sequential/parallel function examples; 2.1.6, 2.4.1–2.4.2 | Python/boto3 reference only; old model ID and unpinned installs require replacement/checks. Port the contract to the TypeScript assistant; validate/authorize before dispatch. No need to run the notebook. |
| [S2] | Prompt Management/Flows notebook: prompt version, flow definition, version/alias creation, invocation and cleanup; 2.5.2, 2.5.5 | Python only to read this official example, not a separate project runtime requirement. Placeholder role, old model and upgrade installs are not lab-ready. Compare source/diagram and do not treat “optional cleanup” as permission to retain billed resources. |
| [S3] / [S3T] / [S3P] | TypeScript custom-tools README, `src/tools/AppointmentTools.ts` and `package.json`: Zod schema, factory/callback and dependency/runtime requirements; 2.1.6 | Contains create/update tools and an unscoped list: do not deploy or copy its business behavior into this read-only two-tenant project. Reuse only the tool-definition pattern with server-side ownership and a read-only lookup. Dependencies use ranges. |
| [S4] | TypeScript state `src/agent.ts`: saved history, application state and persistence hooks; 2.1.1 | Demo user ID/state and logging are not authenticated tenancy or safe production logging. Replace with trusted server identity and sanitized events; inspect locally without model calls. |
| [S5] | TypeScript Express chatbot `src/mcp/mcpTools.ts`: connect/list/disconnect and optional MCP errors; 2.1.7 | A no-auth public documentation server is a sample choice, not an enterprise authorization pattern. Empty tool discovery after a connection error must not masquerade as successful tool operation. |
| [F6] / [A8] | Current upstream Agent Squad README plus AWS architecture: classification/context versus supervisor/human handoff; 2.1.1, 2.1.4–2.1.5, 2.5.5 | Record repository transfer, retain exam name and use paper comparison. No new external model provider or paid router is required. |

## Appendix context and remaining gaps

Relevant concept entries include FM integration, agentic systems, API design, event-driven architecture, serverless computing, container orchestration, infrastructure as code, CI/CD, hybrid cloud and enterprise integration. Relevant named services include Bedrock/Prompt Flows/AgentCore, Lambda, Step Functions, ECS, API Gateway, SQS, EventBridge, AppConfig, IAM/Identity Center/Cognito, Outposts, Wavelength, SageMaker AI/Model Registry, Amplify, CodeBuild/CodePipeline, CloudWatch/Logs and X-Ray. [GC][GS]

This research supplies context for those entries, not a completed audit of all 20 concepts or 106 service/feature entries. Day 25 still needs its separate item-by-item use case/nearest-alternative sweep, including EKS/Fargate/ECR distinctions and less-used enterprise services. Do not expand Domain 2 into specialist deployment work for explicitly out-of-scope services merely because they appear in an architecture example. [GX]

| Finding | Classification | Resolution / next evidence |
|---|---|---|
| Actual model/Region/mode, account permissions, runtime/dependency pins and quotas unselected | Execution blocker only | Resolve before a runnable lab; record actual commands/results. Research and allowed diagrams are complete with this boundary. |
| Broad Provisioned Throughput wording versus custom on-demand guide | Qualified risk | Both sources retained; use selected model-specific support. No universal custom-model hosting claim is made. |
| Framework/protocol evolution, moved Agent Squad repository and dated samples | Qualified risk | Preserve exam examples and pins; verify installed interfaces and protocol revision before execution. SDK retry opt-in is explicit. |
| Classic/Q Developer/X-Ray instrumentation lifecycle | Qualified risk | Record dated restrictions/current alternatives without declaring exam topics removed. Use accessible source/diagram fallbacks where the roadmap permits. |
| Dense Day 13/14 comparisons | Qualified risk | Use one contract/diagram plus short comparisons within 1.5 h/1 h. This reference is not a requirement to read/deploy every linked item. Record actual shortfalls for existing repair blocks; request a plan change only if needed. |
| Offline substitutes cannot prove Day 03 measurements, Day 09 run, Day 15 tenant tests or Day 18 improvement | Qualified risk | Keep execution/learner states pending or blocked until actual evidence. Day 10–13 paper paths remain permitted by the existing roadmap. |
| No daily lessons, executable labs, new questions or resource deployment | Acceptable choice | Matches this request; generation, daily verification and learner mastery are not inferred from research. |


[G0]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html
[G2]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html
[GS]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html
[GC]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html
[F1]: https://strandsagents.com/latest/documentation/docs/user-guide/concepts/agents/state/
[F5]: https://strandsagents.com/latest/documentation/docs/user-guide/concepts/multi-agent/multi-agent-patterns/
[S3]: https://github.com/strands-agents/samples/blob/0c1a4c460c5e3aa589bef0d544728314d9d94891/typescript/01-learn/02-custom-tools/README.md
[A8]: https://docs.aws.amazon.com/solutions/multi-agent-orchestration-on-aws/
[F6]: https://github.com/2FastLabs/agent-squad/blob/729d5f52869c8280f599a9fa5cf27fc1df445602/README.md
[M0]: https://modelcontextprotocol.io/specification/latest
[M1]: https://modelcontextprotocol.io/specification/2026-07-28
[A6]: https://aws.amazon.com/blogs/architecture/mcp-went-stateless-is-your-aws-mcp-server-deployment-well-architected/
[W1]: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html
[W4]: https://docs.aws.amazon.com/step-functions/latest/dg/choosing-workflow-type.html
[W5]: https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
[W6]: https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
[I1]: https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html
[I2]: https://docs.aws.amazon.com/apigateway/latest/developerguide/response-streaming-lambda-configure.html
[B5]: https://docs.aws.amazon.com/bedrock/latest/userguide/prov-throughput.html
[B15]: https://docs.aws.amazon.com/bedrock/latest/userguide/deploy-custom-model-on-demand.html
[B4]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-cards.html
[B12]: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html
[Q1]: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/q-developer-ide-end-of-support.html
[O2]: https://docs.aws.amazon.com/xray/latest/devguide/xray-sdk-migration.html
[O1]: https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html
[F2]: https://strandsagents.com/latest/documentation/docs/user-guide/concepts/agents/session-management/
[T3]: https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html
[A7]: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/model-inference.html
[S4]: https://github.com/strands-agents/samples/blob/0c1a4c460c5e3aa589bef0d544728314d9d94891/typescript/01-learn/05-agent-state/src/agent.ts
[W2]: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
[W3]: https://docs.aws.amazon.com/step-functions/latest/dg/connect-bedrock.html
[A5]: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html
[I5]: https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html
[A1]: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf02-bp03.html
[A4]: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-lifecycle-operational-excellence/preprod-architecting.html
[I3]: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-method-request-validation.html
[B3]: https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html
[F3]: https://strandsagents.com/latest/documentation/docs/user-guide/concepts/tools/custom-tools/
[S1]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/agents-and-function-calling/function-calling/function_calling_with_converse/function_calling_with_converse.ipynb
[F4]: https://strandsagents.com/latest/documentation/docs/user-guide/concepts/tools/mcp-tools/
[M2]: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
[M3]: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
[S5]: https://github.com/strands-agents/samples/blob/0c1a4c460c5e3aa589bef0d544728314d9d94891/typescript/01-learn/07-express-chatbot/src/mcp/mcpTools.ts
[I12]: https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode-lambda.html
[Q8]: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/explain-update-code.html
[D1]: https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html
[A2]: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/right-sizing-and-auto-scaling.html
[B6]: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference.html
[D2]: https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html
[D3]: https://docs.aws.amazon.com/sagemaker/latest/dg/serverless-endpoints.html
[B18]: https://docs.aws.amazon.com/bedrock/latest/userguide/batch-inference-supported.html
[A3]: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/system-optimizations.html
[D4]: https://docs.aws.amazon.com/sagemaker/latest/dg/large-model-inference-container-docs.html
[B7]: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html
[I10]: https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html
[I6]: https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-rule-retry-policy.html
[I7]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html
[I11]: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-api-usage-plans.html
[I8]: https://docs.aws.amazon.com/outposts/latest/userguide/what-is-outposts.html
[I9]: https://docs.aws.amazon.com/wavelength/latest/developerguide/what-is-wavelength.html
[B14]: https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html
[B9]: https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html
[B21]: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-support.html
[Q6]: https://docs.aws.amazon.com/codebuild/latest/userguide/how-to-create-pipeline.html
[D5]: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html
[Q5]: https://docs.aws.amazon.com/codepipeline/latest/userguide/stage-rollback.html
[D6]: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html
[B1]: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
[T1]: https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/javascript_bedrock-runtime_code_examples.html
[B2]: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ConverseStream.html
[I4]: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-websocket-api-overview.html
[T2]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-streaming.html
[T4]: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
[B20]: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
[Q3]: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/q-in-IDE-chat.html
[Q4]: https://docs.amplify.aws/react/ai/
[Q7]: https://docs.amplify.aws/react/ai/set-up-ai/
[B10]: https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html
[S2]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/agents-and-function-calling/bedrock-flows/Getting_started_with_Prompt_Management_Flows.ipynb
[B11]: https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html
[B19]: https://docs.aws.amazon.com/bedrock/latest/userguide/bda-how-it-works.html
[Q2]: https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/inline-suggestions.html
[O3]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
[O4]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/AnalyzingLogData.html
[B13]: https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html
[P1]: https://aws.amazon.com/bedrock/pricing/
[P2]: https://aws.amazon.com/sagemaker/ai/pricing/
[P3]: https://aws.amazon.com/api-gateway/pricing/
[GX]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-out-of-scope-services.html
[B16]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html
[B22]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html
[B8]: https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html
[S3T]: https://github.com/strands-agents/samples/blob/0c1a4c460c5e3aa589bef0d544728314d9d94891/typescript/01-learn/02-custom-tools/src/tools/AppointmentTools.ts
[S3P]: https://github.com/strands-agents/samples/blob/0c1a4c460c5e3aa589bef0d544728314d9d94891/typescript/01-learn/02-custom-tools/package.json
