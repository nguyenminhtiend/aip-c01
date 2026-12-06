# AIP-C01 in four weeks

AWS Certified Generative AI Developer - Professional / Prepared for Tien

**Reviewed against AWS sources: 06 Dec 2026**

**28 days / 50 planned study hours / 5 domains**

This is a revision plan for someone who already understands AWS architecture, embeddings, RAG, agents and evaluation. AWS targets candidates with at least two years building production applications on AWS or open-source technologies, general AI/ML or data engineering experience, and one year implementing GenAI solutions; these are recommended experience levels, not certification prerequisites.

The 50 hours include selected reading, small labs, the pretest, two full mocks and review. They do not cover the entire Skill Builder path or learning AWS from scratch. Prepare lab access before starting; allow extra time for setup problems, approved exam-time extensions and unresolved gaps. Use your diagnostic to redistribute time or extend the plan. Study customization choices and deployment; training a foundation model from scratch and advanced ML are outside the exam's stated job-task scope.

## What the exam measures

75 multiple-choice or multiple-response questions in 180 minutes. AWS scores 65 and embeds 10 unidentified unscored items. Scores range from 100 to 1,000; 750 passes overall, with no separate domain pass requirement. A scaled 750 does not mean 75% correct. Multiple-response items require all correct choices and no incorrect choices. Unanswered items are incorrect and guessing has no penalty.

## Coverage and navigation

| Domain | Topic | Weight | Tasks / skills | Checklist |
|---|---|---:|---|---|
| D1 | Models, data and compliance | 31% | 6 tasks / 28 skills | [D1](#models-data-and-compliance) |
| D2 | Implementation and integration | 26% | 5 tasks / 25 skills | [D2](#implementation-and-integration) |
| D3 | Safety, security and governance | 20% | 4 tasks / 15 skills | [D3](#security-and-operations) |
| D4 | Operational efficiency and optimization | 12% | 3 tasks / 16 skills | [D4](#41-manage-cost-and-capacity) |
| D5 | Testing, validation and troubleshooting | 11% | 2 tasks / 14 skills | [D5](#testing-and-troubleshooting) |

The checklist covers all 20 published tasks and 98 skill IDs. Its short titles and practice prompts are study aids; read each linked official skill statement, including its examples, before marking it covered. AWS describes the exam guide and service lists as non-exhaustive and subject to change. Recheck them before booking.

## One project for the month

Use fictional policy documents for two providers, including a shared topic with different rules. Build a TypeScript document assistant that cites a source, abstains on missing evidence, and can call one read-only tool. Deploy only the components needed for the exercise.

## How to allocate the time

Use the weekly checkboxes below and update the corresponding blueprint skills each day. On a normal two-hour day, allow about 25 minutes for the AWS task guide, 65 for the exercise and 30 for fresh questions or a recap. Scale that split for shorter days. Day 02 and both full mock days need a continuous three-hour block; review uses separate scheduled blocks. Add time if using an approved extension. Deploy one implementation per lab; compare alternatives on paper unless the day explicitly calls for a measured comparison.

- Start the [daily schedule](#week-1--bedrock-apis-ingestion-and-retrieval-13-hours)
- Use the [readiness checklist](#exam-readiness)
- Open the [study resources and setup checklist](#resources-and-study-costs)

**Resources:** [Official exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) · [Exam format and price](https://aws.amazon.com/certification/certified-generative-ai-developer-professional/) · [Skill Builder path](https://skillbuilder.aws/category/exam-prep/generative-ai-developer-professional-AIP-C01)

## Week 1 — Bedrock APIs, ingestion and retrieval (13 hours)

Build a document assistant that can show which source passage supports an answer.

### Day 01 — Baseline and exam map (1 h)

- [ ] Take the free 20-question official set cold. Mark correct guesses alongside misses. Start a log with the AWS task ID, the deciding requirement, your choice, and the closest alternative.

**Exit test:** Record your three weakest task areas.

### Day 02 — Official Pretest (3 h)

- [ ] Take the Skill Builder Official Pretest in a single sitting. Save the separate Official Practice Exam for Day 26. If the pretest is unavailable, use a fresh full-length independent test and reserve a different one for Day 21. Save explanations for review in the first 20 minutes of Day 03 and its recap block; use the results to choose the first weak-area drills.

**Exit test:** Save first-attempt results and flag time-pressure misses.

### Day 03 — Requirements and model APIs (2 h)

- [ ] Review the pretest's main misses first. Define quality, latency, residency, and cost targets for a fictional policy assistant. With AWS SDK for JavaScript v3, call Converse and ConverseStream. Inspect one model-specific InvokeModel payload and compare two supported models on the same inputs. Check model support for streaming, tools and inference parameters; use a reusable invocation adapter and a Well-Architected review.

**Exit test:** Record quality, first-token time and token use in one comparison.

### Day 04 — Validate and ingest source data (2 h)

- [ ] Prepare two fictional provider policy folders. Include a PDF, text and one malformed record. Map image, audio and tabular inputs to Textract, Transcribe, Bedrock Data Automation or SageMaker Processing as appropriate; implement only the document path. Validate schemas, normalize and deduplicate text, retain source/version metadata, and quarantine invalid records before ingestion.

**Exit test:** Trace one clean and one rejected record from source to index.

### Day 05 — Build the knowledge base (2 h)

- [ ] Create one custom Bedrock Knowledge Base with S3 and one supported vector store. Record the embedding model, dimensions and domain fit; compare fixed, semantic and hierarchical chunking. Supply tenant, version and effective-date attributes in each document's `.metadata.json` sidecar. Compare OpenSearch Serverless with Aurora PostgreSQL/pgvector, including indexing and partitioning trade-offs. Update one source, synchronize and verify the change with Retrieve; explain when re-embedding and rebuilding the index would be required.

**Lab distinction:** This exercise uses a custom knowledge base so you can inspect its vector-store configuration. Fully managed Knowledge Bases use `managedSearchConfiguration`, always use hybrid retrieval, and have different reranking/filter options. Follow the documentation for your chosen knowledge-base type.

**Exit test:** Show the old and new retrieved passage for the same question.

### Day 06 — Diagnose retrieval quality (2 h)

- [ ] Compare Retrieve with RetrieveAndGenerate. Try an exact policy code, a paraphrase and a two-part question. Compare semantic and supported hybrid search, then test tenant filtering, reranking, query expansion and decomposition. Treat keyword-only search as a conceptual or direct-store comparison: the custom Knowledge Bases API exposes `SEMANTIC` and `HYBRID`, with hybrid requiring a supported store and filterable text field. Distinguish missing candidates from poor ranking and query handling.

**Exit test:** For each miss, name one measurable change and retest.

### Day 07 — Version and test prompts (1 h)

- [ ] Use Bedrock Prompt Management or a versioned template repository for variables, role instructions, structured output and an abstain rule. Validate output against a schema. Walk through a clarifying follow-up using persisted conversation history. Draw a Bedrock Flow with a branch and run three regression cases across two prompt versions.

**Exit test:** Keep a known-good version and the rule for rolling back.

**Evidence to keep:** A working retrieval call, a source update you can trace, and one query whose failure you can explain.

**Resources:** [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html) · [Bedrock retrieval APIs](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html) · [Search, filters and reranking](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html) · [Bedrock samples](https://github.com/aws-samples/amazon-bedrock-samples)

## Week 2 — Agents, integration and deployment (12 hours)

Extend the assistant with one tool. Decide when an agent, a workflow or a direct API call should own the next action.

### Day 08 — Tool use and agent choices (2 h)

- [ ] With client-side Converse tool use, inspect the tool request, validate its arguments, execute a read-only policy lookup, and return the result to the model. Compare a direct tool call, an agent loop and a deterministic workflow. Review Classic action groups and traces.

**Exit test:** Draw the boundary between model, application and tool.

### Day 09 — Run an agent (2 h)

- [ ] Use an AgentCore managed harness with one tool, or deploy a Strands agent on Runtime. Trace a tool call and a failure. Compare session state with long-term Memory, Gateway with tool execution, and Identity with business authorization. Recognize MCP client/server roles.

**Exit test:** Explain where identity, state and the stopping condition belong.

### Day 10 — Orchestrate approval and recovery (2 h)

- [ ] Design a Step Functions Standard workflow that waits for a human decision before applying a fictional policy change. Add timeout, retry, duplicate-delivery handling and a failed-approval path. Compare Standard callbacks, Express workflows and Bedrock Flows.

**Exit test:** Walk through an approval, a timeout and a duplicate event.

### Day 11 — Choose inference and deployment (1.5 h)

- [ ] Compare Bedrock on-demand, provisioned and batch inference with a SageMaker AI real-time endpoint. Match each to bursty chat, predictable interactive traffic or overnight processing. Review GPU memory, model loading, container scaling and model cascading.

**Exit test:** Select a deployment for each workload and defend the trade-off.

### Day 12 — Customize, release and roll back (2 h)

- [ ] Choose prompt changes, RAG or fine-tuning for three requirements. Trace a LoRA-adapted model from versioned artifact to SageMaker Model Registry, staged endpoint traffic, alarm and rollback. Sketch a CodeBuild/CodePipeline quality gate. A paper exercise is sufficient.

**Exit test:** Restore a known-good model and prompt version in the release diagram.

### Day 13 — Enterprise APIs and events (1.5 h)

- [ ] Map API Gateway, Lambda, SQS, EventBridge and an existing service. Add streaming for interactive requests and an idempotent worker for batch jobs. Identify throttling, retries, dead-letter handling, federation, private connectivity and allowed Regions.

**Exit test:** Draw both request paths and show how a duplicate is handled.

### Day 14 — Integration and service sweep (1 h)

- [ ] Review Bedrock Flows, OpenAPI, Amplify, AppConfig, Kiro/Q Developer, legacy Kendra/Q Business, and Agent Squad. Compare simple and multi-agent designs. Scan the official in-scope list and flag every service whose GenAI role you cannot describe.

**Exit test:** Write one service-choice question for each unfamiliar category.

**Evidence to keep:** One tool trace, an approval diagram, an inference choice for three traffic patterns, and a rollback plan.

**Resources:** [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html) · [AgentCore lab](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-get-started.html) · [Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html) · [Classic lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html)

## Week 3 — Security, quality and operations (13 hours)

Use the assistant to test who can retrieve a document, how well it answers, and what one good answer costs.

### Day 15 — Tenant access and privacy (2 h)

- [ ] Put a distinct policy in each fictional tenant. Derive the filter on the server from authenticated identity, then inspect the raw retrieved references. Review IAM, KMS, PrivateLink, data retention and private logging. Contrast Macie discovery, Comprehend PII detection and Guardrails masking.

**Exit test:** Tenant A retrieves its policy and zero references belonging to B.

### Day 16 — Safety, governance and fairness (2 h)

- [ ] Configure or inspect input/output Guardrails, denied topics, sensitive-data and grounding checks. Test harmless blocked/allowed fixtures. Trace lineage, reviewer and prompt version. Compare quality across two language groups and design a human escalation for uncertain answers.

**Exit test:** Keep a policy decision, audit evidence and a disaggregated quality result.

### Day 17 — Evaluate retrieval, answers and tools (2 h)

- [ ] Create 10-15 labeled questions with expected passages, answers, or abstention. Score retrieval coverage/relevance and answer faithfulness/correctness separately. Add tool success and completion rate. Compare human review, an LLM judge, and deterministic checks.

**Exit test:** Identify a retrieval miss and a generation error on different cases.

### Day 18 — Cost, latency and quotas (1.5 h)

- [ ] Compare prefix/prompt caching with exact and semantic response caching. Calculate cost per successful answer, measure first-token and total latency, and inspect model-specific request/token limits. Compare batching, output caps, smaller-model routing and provisioned capacity.

**Exit test:** Propose one measured improvement for a burst and one for steady load.

### Day 19 — Observability and fault isolation (1.5 h)

- [ ] Build a dashboard sketch with latency, tokens, throttles, tool errors, index freshness and answer quality. Compare CloudWatch metrics/logs, CloudTrail audit and distributed traces. Diagnose each case with one signal first: stale index, context overflow or malformed tool response.

**Exit test:** Record symptom, first signal, repair and a confirming metric.

### Day 20 — Regression and release decisions (1 h)

- [ ] Run the labeled set on two prompt or model versions. Design a canary with a quality floor, a latency limit and a rollback owner. Review how you would sample user feedback, redact logs and present cost, quality and business impact together.

**Exit test:** Write a short release decision with a reproducible reason.

### Day 21 — Independent full mock (3 h)

- [ ] Use one fresh full-length test from a single independent provider, such as Frank Kane or Tutorials Dojo. Use normal exam conditions. Mark uncertain answers and record confidence before seeing explanations. Use your approved time allowance if different.

**Exit test:** Save elapsed time and a list of missed or guessed task IDs.

**Evidence to keep:** A tenant-isolation test, a labeled evaluation, a cost comparison, and a first-attempt timed mock.

**Resources:** [Domain 3](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html) · [Domain 4](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html) · [Domain 5](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain5.html) · [RAG metrics](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html)

## Week 4 — Repair weak areas and rehearse (12 hours)

Use new scenarios to find out whether you can transfer what you learned.

### Day 22 — Review every miss and correct guess (2 h)

- [ ] Classify Day 21 errors by service behavior, misunderstood requirement, API/configuration detail or pacing. For each, identify the strongest distractor and the fact that rules it out. Verify disputed explanations in AWS documentation.

**Exit test:** Rank the three recurring mistakes with the biggest exam impact.

### Day 23 — Repair the highest-priority gap (1.5 h)

- [ ] Select the weakest task that is frequent in your errors or belongs to a higher-weight domain. Repeat its lab with one changed constraint, then answer five fresh questions. If the first weak area is RAG, switch from paraphrases to exact identifiers.

**Exit test:** Answer a new version correctly and explain your reasoning.

### Day 24 — Repair the next gap (1.5 h)

- [ ] Choose the next weakest task. Work through permissions versus guardrails, model routing versus regional routing, or provisioned versus batch inference as needed. Review a nearby lower-weight task so an entire domain cannot slip through.

**Exit test:** Explain two plausible choices and the requirement that decides.

### Day 25 — Sweep the full blueprint (1 h)

- [ ] Use the task and skill index on pages 6-9. Mark a task complete only when you can explain its listed skills in a new scenario. Review the official technology and service appendices for unfamiliar names. Assign any unresolved item a specific drill.

**Exit test:** Account for all 20 tasks and flag any untested skill.

### Day 26 — Official Practice Exam (3 h)

- [ ] Sit the untouched Official Practice Exam under your exam-time allowance. Use elapsed-time checkpoints, answer every item and mark uncertain choices. Save the scaled score and feedback before reviewing explanations.

**Exit test:** Record the first-attempt score and the two hardest trade-offs.

### Day 27 — Repair remaining errors (2 h)

- [ ] Review wrong and guessed-right answers. Use AWS docs and an unseen variant to check each recurring gap. Practice the multi-response format. Retire any lab resources that incur charges and confirm that test deployments have been removed.

**Exit test:** Document the fix and a successful fresh attempt.

### Day 28 — Make the booking decision (1 h)

- [ ] Use the readiness checklist on page 10. If a gap remains, add a small study block targeted at the failed skill and try another unseen set. If ready, confirm your exam time, language, accommodation and identification requirements.

**Exit test:** Decide whether to sit or extend, using your evidence.

**Evidence to keep:** A first-attempt official score, a completed blueprint check, and a specific plan for any remaining gap.

**Resources:** [Skill Builder exam path](https://skillbuilder.aws/category/exam-prep/generative-ai-developer-professional-AIP-C01) · [Service list](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html) · [Before testing](https://aws.amazon.com/certification/policies/before-testing/)

## Blueprint checklist

### Models, data and compliance

Domain 1 / 31% / Test yourself without notes. Tick a task when you can answer each prompt and apply it to a different workload.

#### 1.1 Design a solution

- [ ] **1.1.1** Pick a model architecture for a regional policy assistant with a latency limit. — *Day 03*

- [ ] **1.1.2** Define one experiment that could disprove your model choice. — *Day 03*

- [ ] **1.1.3** Specify a reusable invocation component and two Well-Architected checks. — *Day 03, 12*

#### 1.2 Choose and manage models

- [ ] **1.2.1** Select a model using task quality, modality, context size, price and latency. — *Day 03*

- [ ] **1.2.2** Switch providers by configuration and name the adapter that handles API differences. — *Day 13, 24*

- [ ] **1.2.3** Distinguish cross-Region failover from switching to another model. — *Day 13, 24*

- [ ] **1.2.4** Trace a customized model through registration, release, rollback and retirement. — *Day 12*

#### 1.3 Prepare inputs

- [ ] **1.3.1** Reject a malformed record using Glue Data Quality, Data Wrangler or code. — *Day 04*

- [ ] **1.3.2** Choose a parser or processor for a scanned PDF, an audio file and a table. — *Day 04*

- [ ] **1.3.3** Turn a source record into the payload required by the chosen model. — *Day 03, 04*

- [ ] **1.3.4** Remove duplicate text and preserve the source ID when normalizing data. — *Day 04*

#### 1.4 Design and maintain a vector store

- [ ] **1.4.1** Choose OpenSearch or Aurora/pgvector for an existing workload. — *Day 05*

- [ ] **1.4.2** Define metadata for tenant, document version and effective date. — *Day 05, 15*

- [ ] **1.4.3** Explain when index partitioning or sharding helps and what it costs. — *Day 05, 19*

- [ ] **1.4.4** Explain how source documents and metadata enter the index from a repository. — *Day 04, 05*

- [ ] **1.4.5** Prove an updated document is searchable and detect a stale copy. — *Day 05, 19*

#### 1.5 Retrieve the right evidence

- [ ] **1.5.1** Compare fixed, semantic and hierarchical chunking for a policy manual. — *Day 05, 06*

- [ ] **1.5.2** Check embedding dimensions and plan a re-embedding if the model changes. — *Day 05*

- [ ] **1.5.3** Select a managed retrieval path or a self-managed vector search deployment. — *Day 05*

- [ ] **1.5.4** Decide when keywords, vectors, hybrid retrieval or reranking will help. — *Day 06*

- [ ] **1.5.5** Decide whether to expand a short query or split a compound question. — *Day 06*

- [ ] **1.5.6** Expose the same retrieval capability through a tool schema or MCP client. — *Day 08, 09*

#### 1.6 Govern prompts

- [ ] **1.6.1** Set instructions, expected output schema and refusal conditions. — *Day 07*

- [ ] **1.6.2** Preserve conversational context across a clarifying follow-up. — *Day 07*

- [ ] **1.6.3** Identify who approved a template and which version served a request. — *Day 07, 16*

- [ ] **1.6.4** Run prompt regression cases and document failed expectations. — *Day 07, 20*

- [ ] **1.6.5** Revise an ambiguous prompt and measure whether formatting improves. — *Day 07, 20*

- [ ] **1.6.6** Draw a conditional prompt chain and choose a place to validate its output. — *Day 07, 10*

A new policy is in S3, but the assistant quotes last month’s amount. Check the retrieved chunk, source version, sync status and filter before changing the model.

**Resources:** [AWS Domain 1 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html) · [Retrieve documentation](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html)

### Implementation and integration

Domain 2 / 26% / For integration questions, identify the caller, the owner of state, the execution boundary and the recovery path.

#### 2.1 Design agents and tools

- [ ] **2.1.1** Decide what to keep in session state, long-term memory or a business database. — *Day 09*

- [ ] **2.1.2** Decompose a request into tool steps and bound the execution. — *Day 08, 10*

- [ ] **2.1.3** Choose IAM boundaries, a timeout and a stop condition for a tool loop. — *Day 09, 10*

- [ ] **2.1.4** Choose a supervisor, specialist or single-model design and defend the overhead. — *Day 14*

- [ ] **2.1.5** Insert a human approval and explain how execution resumes. — *Day 10*

- [ ] **2.1.6** Validate tool arguments, handle an error and return a structured result. — *Day 08, 09*

- [ ] **2.1.7** Choose Lambda or ECS for an MCP server given session and runtime needs. — *Day 09, 14*

#### 2.2 Deploy models

- [ ] **2.2.1** Compare a Bedrock invocation, provisioned throughput and a SageMaker endpoint. — *Day 11*

- [ ] **2.2.2** Diagnose slow startup and GPU memory pressure when loading a model. — *Day 11*

- [ ] **2.2.3** Route simple requests to a smaller model and measure the quality trade-off. — *Day 11, 18*

#### 2.3 Integrate enterprise systems

- [ ] **2.3.1** Connect a legacy application through an API or an asynchronous event. — *Day 13*

- [ ] **2.3.2** Separate an interactive API request from an event-driven background job. — *Day 13*

- [ ] **2.3.3** Trace a federated caller through to its allowed model and data. — *Day 13, 15*

- [ ] **2.3.4** Trace data across a hybrid boundary and rule out disallowed processing Regions. — *Day 13, 24*

- [ ] **2.3.5** Place an evaluation gate, audit trail and rollback in a shared AI gateway release. — *Day 12, 13*

#### 2.4 Integrate model APIs

- [ ] **2.4.1** Choose synchronous invocation or a queued job for a given response deadline. — *Day 03, 13*

- [ ] **2.4.2** Trace streaming from Bedrock through the application to SSE or a WebSocket. — *Day 03, 13*

- [ ] **2.4.3** Coordinate bounded backoff, rate limits, timeouts and graceful degradation. — *Day 13, 18*

- [ ] **2.4.4** Choose explicit model selection, rules-based routing or a supported prompt router. — *Day 11, 24*

#### 2.5 Build application workflows

- [ ] **2.5.1** Design an API contract for streaming, token limits, timeouts and error responses. — *Day 13*

- [ ] **2.5.2** Choose an OpenAPI interface, a UI integration or a visual flow for the user. — *Day 07, 14*

- [ ] **2.5.3** Embed a document-processing step into an existing business workflow. — *Day 04, 13*

- [ ] **2.5.4** Evaluate an AI coding suggestion against an SDK contract and a test. — *Day 14*

- [ ] **2.5.5** Choose between a Strands agent, multi-agent coordination and a prompt chain. — *Day 08, 14*

- [ ] **2.5.6** Use correlated logs and a trace to locate an integration failure. — *Day 19*

#### Case to rehearse

An overnight report can wait, a chat needs immediate feedback, and a human must approve a policy

update. Pick an inference path and an orchestration pattern for each. Show how a failed tool call is

recorded.

**Resources:** [AWS Domain 2 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html) · [Client-side tool use](https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html) · [Callback support](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html)

### Security and operations

Domains 3 and 4 / 20% and 12% / Use the tenant test, cost model and dashboard to answer each prompt.

#### 3.1 Apply safety controls

- [ ] **3.1.1** Place and test a filter on user input. — *Day 16*

- [ ] **3.1.2** Validate generated output before releasing it to the caller. — *Day 16*

- [ ] **3.1.3** Check a factual answer against its cited evidence. — *Day 16, 17*

- [ ] **3.1.4** Place independent checks at input, retrieval, tool execution and output. — *Day 15, 16*

- [ ] **3.1.5** Evaluate safe test fixtures for instruction conflicts and record false positives. — *Day 16*

#### 3.2 Protect data

- [ ] **3.2.1** Trace private connectivity, IAM scope and tenant-scoped retrieval. — *Day 15*

- [ ] **3.2.2** Choose discovery, retention and redaction for a sensitive data flow. — *Day 15*

- [ ] **3.2.3** Mask identifiers while preserving enough information to answer the question. — *Day 15*

#### 3.3 Govern models and evidence

- [ ] **3.3.1** Build a model card and a lineage record that survives a model release. — *Day 16*

- [ ] **3.3.2** Follow a citation to the exact source, version and audit event. — *Day 04, 16*

- [ ] **3.3.3** Name the owner who approves changes and the reviewer for escalations. — *Day 16*

- [ ] **3.3.4** Alert on policy violations and show an auditable remediation path. — *Day 16, 19*

#### 3.4 Evaluate responsible AI

- [ ] **3.4.1** Expose evidence, uncertainty and an escalation path in the user-facing answer. — *Day 16*

- [ ] **3.4.2** Compare failure rates by subgroup and investigate a gap. — *Day 16, 17*

- [ ] **3.4.3** Translate a written policy into a test, a control and an owner. — *Day 16, 20*

#### 4.1 Manage cost and capacity

- [ ] **4.1.1** Reduce context or response tokens and measure quality loss. — *Day 18*

- [ ] **4.1.2** Choose the least costly model that meets the quality target. — *Day 11, 18*

- [ ] **4.1.3** Compare batching, provisioned capacity and on-demand for a traffic profile. — *Day 11, 18*

- [ ] **4.1.4** Choose prompt, exact-response or semantic caching and define invalidation. — *Day 18*

#### 4.2 Tune performance

- [ ] **4.2.1** Compare first-token latency with end-to-end latency after enabling streaming. — *Day 03, 18*

- [ ] **4.2.2** Separate vector query latency from poor candidate relevance. — *Day 06, 19*

- [ ] **4.2.3** Relate concurrency, batching and token quotas to throughput. — *Day 18*

- [ ] **4.2.4** Change temperature or top-p and compare results on a fixed dataset. — *Day 03, 20*

- [ ] **4.2.5** Size capacity from token traffic, utilization and required headroom. — *Day 11, 18*

- [ ] **4.2.6** Profile retrieval, model inference and downstream calls separately. — *Day 18, 19*

#### 4.3 Observe the system

- [ ] **4.3.1** Connect application traces, model calls and a business outcome. — *Day 19*

- [ ] **4.3.2** Chart tokens, quality drift, errors and cost anomalies. — *Day 19*

- [ ] **4.3.3** Give operations and governance teams the relevant dashboard and audit evidence. — *Day 19, 20*

- [ ] **4.3.4** Track tool-call success, latency and frequency by tool. — *Day 09, 19*

- [ ] **4.3.5** Monitor index freshness, vector search latency and ingestion failures. — *Day 05, 19*

- [ ] **4.3.6** Use a fixed dataset and output differences to investigate a quality regression. — *Day 17, 19*

**Resources:** [AWS Domain 3 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html) · [AWS Domain 4 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html)

### Testing and troubleshooting

Domain 5 / 11% / Name the failure, the next observation you would collect, and the test that would prove recovery.

#### 5.1 Evaluate the application

- [ ] **5.1.1** Grade factual accuracy, relevance, consistency and fluency on labeled cases. — *Day 17*

- [ ] **5.1.2** Compare two configurations on quality, latency and cost. — *Day 17, 20*

- [ ] **5.1.3** Collect thumbs-down feedback and send a representative sample for annotation. — *Day 17, 20*

- [ ] **5.1.4** Block a prompt release when its regression suite crosses a threshold. — *Day 20*

- [ ] **5.1.5** Choose deterministic rules, a human or an LLM judge for each type of rubric. — *Day 17*

- [ ] **5.1.6** Measure whether retrieved passages are relevant and cover the expected evidence. — *Day 06, 17*

- [ ] **5.1.7** Score tool choice, task completion and efficiency separately. — *Day 09, 17*

- [ ] **5.1.8** Summarize measured gains and regressions for a release decision. — *Day 20*

- [ ] **5.1.9** Use synthetic user journeys and a canary to validate an update. — *Day 12, 20*

#### 5.2 Diagnose failures

- [ ] **5.2.1** Identify where context truncation removed the passage needed for an answer. — *Day 19*

- [ ] **5.2.2** Use request validation and logs to isolate an API or tool-schema mismatch. — *Day 03, 19*

- [ ] **5.2.3** Compare prompt versions to reproduce a wrong answer. — *Day 07, 19*

- [ ] **5.2.4** Separate missing documents, stale embeddings, bad chunking and poor ranking. — *Day 05, 06*

- [ ] **5.2.5** Catch an outdated template or JSON contract with a versioned regression test. — *Day 07, 20*

#### Four scenarios to practice aloud

**The answer contradicts a policy.**

Inspect the returned passage first. Missing evidence points to ingestion, filtering or retrieval. If the correct passage is present, test prompting and answer faithfulness.

**Two tenants ask the same question.**

Use the authenticated tenant to restrict retrieval. Check raw references. Scope any response cache by authorization and relevant data/prompt versions before sharing an entry.

**A regional endpoint is throttled.**

Inspect the model and applicable request/token quota. Regional routing can serve that model elsewhere if residency permits. Switching models requires its own selection logic.

**A canary sounds fluent but invents details.**

Use held-out evidence and faithfulness scores alongside latency and cost. Stop promotion or roll back when the quality threshold fails.

**Resources:** [AWS Domain 5 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain5.html) · [Inference profiles](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html) · [RAG evaluation metrics](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html)

## Exam readiness

Use first attempts on unseen questions. The suggested score buffer and pacing targets below are personal study targets.

### Use the right assessment at the right time

Day 1 introduces the format with 20 free official questions. Day 2 establishes a baseline with the Official Pretest. Day 21 rehearses with an independent full mock. Day 26 uses the Official Practice Exam for a final first-attempt signal. Keep results labeled as raw percentages or scaled scores.

### Use your baseline to change the plan

If two or more domains show repeated misses, spend the next two review blocks on those tasks, then reassess. If most errors concern one topic, keep the four-week schedule and transfer time from familiar services. If the full diagnostic is already strong, shorten familiar labs after demonstrating their exit tests.

### Booking checklist

- [ ] I can answer every task checklist on pages 6-9 with a concrete example and identify the nearest alternative.

- [ ] I completed the official mock under time. An initial score of 800 or higher is my suggested buffer above the exam’s 750 threshold.

- [ ] I reviewed misses and correct guesses from both mocks, and can solve fresh variants of the recurring ones.

- [ ] I can finish a full unseen set under my approved allowance and still return to marked questions.

### Pacing for the standard 180 minutes

Aim to finish question 25 by 55 minutes elapsed, 50 by 110 minutes and 75 by 165 minutes. Reserve 15 minutes for review. Select an answer before moving on. If English is your second language and you qualify, request ESL +30 in your certification account before registering. For a 210-minute allowance, try 65, 130 and 195 minutes.

### Miss log example

Task 2.4.4 | Requirement: keep the same model during regional capacity pressure | Wrong choice: switch providers | Deciding fact: an eligible cross-Region profile routes that model across Regions | Next check: verify residency and model support.

### If a readiness check fails

Add two short sessions on the failed skills and take a fresh timed set. Use the first-attempt official result together with the new evidence. A repeated question-bank score is a poor measure of transfer.

**Resources:** [Exam scoring](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) · [Official practice guidance](https://aws.amazon.com/certification/certification-prep/) · [Scheduling and ESL](https://aws.amazon.com/certification/policies/before-testing/)

## Resources and study costs

Use the official task pages to resolve scope questions and product documentation to resolve implementation questions. The links below open the source directly.

### What to study and practice

- [AWS exam and exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) — Exam rules, all five domains and individual skill statements.

- [Official Skill Builder path](https://skillbuilder.aws/category/exam-prep/generative-ai-developer-professional-AIP-C01) — Start here for the question set, pretest, walkthroughs, labs and final practice exam.

- [Technologies and concepts](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html) — Use on Day 25 to sweep hybrid cloud, IaC, containers and enterprise integration.

- [In-scope services](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html) — For each unfamiliar service, name one use case and its closest alternative.

- [Out-of-scope services](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-out-of-scope-services.html) — Use this and the exam guide to limit time spent on specialist topics.

- [Bedrock sample repository](https://github.com/aws-samples/amazon-bedrock-samples) — Choose a small example for invocation, RAG, agents or evaluation.

### Lab references

- [AgentCore managed harness](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-get-started.html) — Build one tool-using agent. Classic action groups can be studied from their lifecycle guide.

- [Agents Classic lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html) — Agents Classic closed to new customers July 30, 2026. Existing access can differ.

- [Step Functions integration patterns](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html) — Check callback, synchronous and request-response support by workflow type.

- [SageMaker deployment guardrails](https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html) — Review traffic shifting, alarms and rollback for a customized model.

- [Tenant-aware retrieval](https://aws.amazon.com/blogs/machine-learning/customize-answers-per-tenant-in-amazon-bedrock-managed-knowledge-base/) — Work through a metadata filter derived from the authenticated tenant.

- [Bedrock scaling and throughput](https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html) — Check the applicable quotas and diagnose throttling for the chosen model.

### Resource budget in USD

The exam lists at $300 and one month of individual Skill Builder starts at $29. That gives $329 before applicable tax, independent mocks or personal AWS use. If an unused 50% certification benefit is available, the same plan is $179. Choose one independent question bank or use an existing entitlement.

### Lab setup and cleanup

Prefer a managed Skill Builder lab where available. For personal AWS work, use fictional data, check feature availability in your Region, and remove billable resources after the exercise, including any provisioned model endpoint or vector-store capacity. A diagram and a worked failure case are enough for the deployment and hybrid-network exercises.

**Resources:** [Exam pricing](https://aws.amazon.com/certification/certified-generative-ai-developer-professional/) · [Skill Builder pricing](https://aws.amazon.com/training/digital/) · [Certification benefits](https://aws.amazon.com/certification/benefits/)
