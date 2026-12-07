# AIP-C01 in four weeks

AWS Certified Generative AI Developer - Professional / Prepared for Tien

**Reviewed against AWS sources: 06 Dec 2026**

**28 days / 50 planned study hours / 5 domains**

This is a revision plan for someone who already understands AWS architecture, embeddings, RAG, agents and evaluation. AWS targets candidates with at least two years building production applications on AWS or open-source technologies, general AI/ML or data engineering experience, and one year implementing GenAI solutions; these are recommended experience levels, not certification prerequisites.

The 50 hours include selected reading, small labs, the pretest, two full mocks and review. They do not cover the entire Skill Builder path or learning AWS from scratch. Prepare lab access before starting; allow extra time for setup problems, approved exam-time extensions and unresolved gaps. Use your diagnostic to redistribute time or extend the plan. Study customization choices and deployment as decisions; model development and training, advanced ML techniques, and data/feature engineering are outside the exam's stated job-task scope.

## What the exam measures

75 multiple-choice or multiple-response questions in 180 minutes. AWS scores 65 and embeds 10 unidentified unscored items. Scores range from 100 to 1,000; 750 passes overall, with no separate domain pass requirement. A scaled 750 does not mean 75% correct. Multiple-response items have two or more correct answers among five or more options; you must select all correct answers to receive credit. The guide lists no other item types (some beta-era reports mentioned ordering or matching items). Unanswered items are incorrect and guessing has no penalty.

Candidates describe long scenario stems in which two options look defensible and one stated constraint decides: least operational overhead, lowest cost, latency, residency or compliance. Read the final sentence first, name the deciding constraint, then eliminate options that violate it. Expect options that pair a real service with a feature it does not have, or that meet only part of the requirement.

## Coverage and navigation

| Domain | Topic | Weight | Tasks / skills | Checklist |
|---|---|---:|---|---|
| D1 | Models, data and compliance | 31% | 6 tasks / 28 skills | [D1](#models-data-and-compliance) |
| D2 | Implementation and integration | 26% | 5 tasks / 25 skills | [D2](#implementation-and-integration) |
| D3 | Safety, security and governance | 20% | 4 tasks / 15 skills | [D3](#safety-security-and-governance) |
| D4 | Operational efficiency and optimization | 12% | 3 tasks / 16 skills | [D4](#operational-efficiency-and-optimization) |
| D5 | Testing, validation and troubleshooting | 11% | 2 tasks / 14 skills | [D5](#testing-and-troubleshooting) |

The checklist covers all 20 published tasks and 98 skill IDs. Its short titles and practice prompts are study aids; read each linked official skill statement, including its examples, before marking it covered. AWS describes the exam guide and service lists as non-exhaustive and subject to change. Recheck them before booking.

## One project for the month

Use fictional policy documents for two providers, including a shared topic with different rules. Build a TypeScript document assistant that cites a source, abstains on missing evidence, and can call one read-only tool. Deploy only the components needed for the exercise.

## How to allocate the time

Use the weekly checkboxes below and update the corresponding blueprint skills each day. On a normal two-hour day, allow about 25 minutes for the AWS task guide, 65 for the exercise and 30 for fresh questions or a recap. Scale that split for shorter days. Day 02 and both full mock days need a continuous three-hour block; review uses separate scheduled blocks. Add time if using an approved extension. Deploy one implementation per lab; compare alternatives on paper unless the day explicitly calls for a measured comparison. Use the question block for about 10-15 fresh, domain-tagged questions from a bank you have not reserved for a mock.

Weight study by what the guide names. The skill statements name Amazon Bedrock most often, then Lambda, Step Functions, CloudWatch and API Gateway, followed by Guardrails, SageMaker AI, Comprehend and OpenSearch. AgentCore appears only in the in-scope service list. Expect answer options built from these services, and when expanding a day, list the services named in its skills' examples. Exam items also lag product launches: learn the behavior the guide names first (Bedrock Agents, Prompt Flows, custom Knowledge Bases, Kendra, Q Developer), even where a service has since closed to new customers. Treat 2026 additions such as managed Knowledge Bases, the AgentCore harness and Bedrock service tiers as context that may help eliminate options, not as core material.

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

**Exit test:** Record quality, first-token time, token use and estimated cost for both models; state whether the proof of concept meets the business targets.

### Day 04 — Validate and ingest source data (2 h)

- [ ] Prepare two fictional provider policy folders. Include a PDF, text and one malformed record. Map image, audio and tabular inputs to Textract, Transcribe, Bedrock Data Automation or SageMaker Processing as appropriate; implement only the document path. Validate schemas, normalize and deduplicate text, retain source/version metadata, and quarantine invalid records before ingestion.

**Exit test:** Trace a clean record to an ingestion-ready document and a rejected record to quarantine. Indexing follows on Day 05.

### Day 05 — Build the knowledge base (2 h)

- [ ] Create one custom Bedrock Knowledge Base with S3 and one supported vector store. Record the embedding model (for example, Titan Text Embeddings), dimensions and domain fit; compare fixed, semantic and hierarchical chunking. Supply tenant, version and effective-date attributes in each document's `.metadata.json` sidecar (at most 10 KB; store the date as a NUMBER such as 20261206 so range filters work). Compare OpenSearch Serverless with Aurora PostgreSQL/pgvector, including indexing and partitioning trade-offs. Update one source, synchronize and verify the change with Retrieve; sketch how an S3 event or EventBridge schedule would trigger incremental sync, and explain when re-embedding and rebuilding the index would be required.

**Lab distinction:** This exercise uses a custom knowledge base so you can inspect its vector-store configuration. Fully managed Knowledge Bases (generally available since June 2026) use `managedSearchConfiguration`: the service chooses the search strategy, there is no search-type override, and reranking/filter options differ. Follow the documentation for your chosen knowledge-base type.

**Exit test:** Show the old and new retrieved passage for the same question.

### Day 06 — Diagnose retrieval quality (2 h)

- [ ] Compare Retrieve with RetrieveAndGenerate. Try an exact policy code, a paraphrase and a two-part question. Compare semantic and supported hybrid search, then test tenant filtering, reranking, query expansion and decomposition. Treat keyword-only search as a conceptual or direct-store comparison: the custom Knowledge Bases API exposes `SEMANTIC` and `HYBRID`, with hybrid requiring a supported store (Amazon RDS, OpenSearch Serverless or MongoDB) and a filterable text field. Distinguish missing candidates from poor ranking and query handling.

**Exit test:** For each miss, name one measurable change and retest.

### Day 07 — Version and test prompts (1 h)

- [ ] Use Bedrock Prompt Management or a versioned template repository for variables, role instructions, structured output and an abstain rule; compare a plain instruction with a chain-of-thought instruction pattern. Validate output against a schema. Walk through a clarifying follow-up using conversation history persisted in DynamoDB. Draw a Bedrock Flow with a branch and run three regression cases across two prompt versions.

**Exit test:** Keep a known-good version and the rule for rolling back.

**Evidence to keep:** A working retrieval call, a source update you can trace, and one query whose failure you can explain.

**Resources:** [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html) · [Bedrock retrieval APIs](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html) · [Search, filters and reranking](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html) · [Bedrock samples](https://github.com/aws-samples/amazon-bedrock-samples)

## Week 2 — Agents, integration and deployment (12 hours)

Extend the assistant with one tool. Decide when an agent, a workflow or a direct API call should own the next action.

### Day 08 — Tool use and agent choices (2 h)

- [ ] With client-side Converse tool use, inspect the tool request, validate and authorize its arguments, execute a read-only policy lookup, and return a structured result to the model. Expose retrieval through a tool schema or MCP interface. Compare a direct tool call, a bounded ReAct-style agent loop and a deterministic workflow. Review Agents Classic action groups and traces from documentation if account access is unavailable.

**Exit test:** Draw the boundary between model, application and tool.

### Day 09 — Run an agent (2 h)

- [ ] Deploy a Strands agent with one tool on AgentCore Runtime, or use an AgentCore managed harness if setup is quicker; the skill statements name Strands, while AgentCore appears only in the service list. Keep the deployment small. Trace a tool call and a failure. Compare session state with long-term Memory, Gateway with tool execution, and Identity with business authorization. Identify MCP client/server roles, and compare a stateless Lambda MCP server with an ECS-hosted server for complex or long-running tools. MCP's July 2026 revision made the protocol stateless, so decide on runtime limits, dependencies and long-lived connections rather than session affinity. Set an iteration limit, tool timeout and least-privilege execution role.

**Exit test:** Explain where identity, state and the stopping condition belong.

### Day 10 — Orchestrate with Step Functions (2 h)

- [ ] Design a Step Functions Standard workflow that waits for a human decision before applying a fictional policy change. Add timeout, bounded retries, a circuit breaker, duplicate-delivery handling and a rejected-approval path. Explain how the task token resumes execution. Express workflows run for at most five minutes and support only request-response integrations; Standard adds `.sync` and `.waitForTaskToken` where the target service supports them. Compare that constraint with Bedrock Flows. On paper, reuse Step Functions for the other patterns the guide names: a bounded ReAct/chain-of-thought loop with a stop condition, content-based routing to specialized models, a clarification step and a Lambda moderation check.

**Exit test:** Walk through an approval, a timeout and a duplicate event, and name the stop condition of the reasoning loop.

### Day 11 — Choose inference and deployment (1.5 h)

- [ ] Compare Bedrock on-demand, provisioned and batch inference with SageMaker AI real-time, asynchronous and serverless endpoints. Match each to bursty chat, predictable interactive traffic or overnight processing, checking model/Region support and provisioned-capacity commitments. Note the Bedrock service tiers added after the guide was written (Reserved, Priority, Standard, Flex), and that a customized Bedrock model needs Provisioned Throughput unless on-demand custom model deployment supports it. Review GPU memory, model loading, container scaling and model cascading. Distinguish application routing among models from supported Bedrock prompt routing and cross-Region routing of the same model.

**Exit test:** Select a deployment for each workload and defend the trade-off.

### Day 12 — Customize, release and roll back (2 h)

- [ ] Choose prompt changes, RAG or fine-tuning for three requirements. Trace a LoRA-adapted model from versioned artifact to SageMaker Model Registry, staged endpoint traffic, alarm, rollback and retirement. Sketch a CodeBuild/CodePipeline gate with evaluation and security checks, and describe reproducible provisioning with CDK or CloudFormation. A paper exercise is sufficient; no model training or paid endpoint deployment is required.

**Exit test:** Restore a known-good model and prompt version in the release diagram.

### Day 13 — Enterprise APIs and events (1.5 h)

- [ ] Map API Gateway, Lambda, SQS, EventBridge and an existing service. Design an API contract with token limits, timeouts and errors; trace streaming through a supported REST proxy integration or WebSocket path, and add an idempotent background worker. Identify API Gateway request validation and usage-plan throttling, SDK exponential backoff with jitter, dead-letter handling, federation, private connectivity and allowed Regions. Sketch an AppConfig-driven model adapter and centralized GenAI gateway, including fallback and audit controls; contrast Outposts/on-premises integration with Wavelength edge use cases.

**Exit test:** Draw both request paths and show how a duplicate is handled.

### Day 14 — Integration and service sweep (1 h)

- [ ] Review Bedrock Flows (Prompt Flows in the guide), OpenAPI, Amplify, AppConfig, Q Developer and its successor Kiro (Q Developer IDE plugins reach end of support on April 30, 2027), Kendra and Q Business (closed to new customers since July 30, 2026, still in scope), AWS Quick (listed in the guide as Amazon Quick) and AWS Agent Squad. Inspect one AI-generated SDK suggestion against its API contract and a test. Compare a single agent, a supervisor with specialists, and ensemble aggregation. Scan the official in-scope list, starting with the services flagged under [in-scope services](#what-to-study-and-practice), and flag unfamiliar ones for targeted reading, including any access/lifecycle restrictions; a service can remain exam-relevant after closing to new customers.

**Exit test:** Write one service-choice question for each unfamiliar category.

**Evidence to keep:** One tool trace, an approval diagram, an inference choice for three traffic patterns, and a rollback plan.

**Resources:** [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html) · [AgentCore lab](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-get-started.html) · [Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html) · [API Gateway streaming](https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html) · [Classic lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html)

## Week 3 — Security, quality and operations (13 hours)

Use the assistant to test who can retrieve a document, how well it answers, and what one good answer costs.

### Day 15 — Tenant access and privacy (2 h)

- [ ] Put a distinct policy in each fictional tenant. Derive the retrieval filter on the server from authenticated identity and authorize tool access there too. Test both tenants, a forged tenant parameter and missing identity; reject unauthorized requests before retrieval. Inspect raw references and scope response caches by authorization and source/prompt/model versions. Review IAM, KMS, VPC endpoints/PrivateLink, applicable Lake Formation controls, S3 Lifecycle retention, CloudWatch data-access monitoring and protected logging. Contrast Macie discovery, Comprehend PII detection and Guardrails masking; content filters do not enforce tenant authorization.

**Exit test:** Each tenant retrieves only its allowed policy; forged or missing identity cannot retrieve documents or reuse the other tenant's cached answer.

### Day 16 — Safety, governance and fairness (2 h)

- [ ] Configure or inspect input/output Guardrails, including content/prompt-attack filters, denied topics, sensitive-data and grounding checks. Use harmless fixtures for prompt injection and jailbreak detection, recording both missed detections and false positives. Compare synchronous streaming checks with asynchronous delivery; asynchronous mode can expose unchecked chunks and does not support sensitive-information masking. Draw the defense-in-depth layers the guide names: a Comprehend pre-filter, Guardrails, Lambda post-validation and API Gateway response filtering. Trace a SageMaker AI model card, Glue Data Catalog lineage, prompt approval, CloudWatch Logs decision logs and CloudTrail audit evidence; define a policy owner and human escalation. Compare quality across two language groups as a small fairness smoke test, not proof of unbiased behavior, and note where SageMaker Clarify and CloudWatch fairness metrics would fit.

**Exit test:** Keep a policy decision, audit evidence and a disaggregated quality result.

### Day 17 — Evaluate retrieval, answers and tools (2 h)

- [ ] Create a golden dataset of 10-15 labeled cases covering exact IDs, paraphrases, follow-ups, abstention, tenant isolation and tool failure. Keep some cases held out from prompt tuning. Score retrieval precision/recall at k and latency separately from answer faithfulness, correctness, relevance, consistency, fluency and citation accuracy. Add tool-choice accuracy, completion rate and execution efficiency. Inspect Bedrock Model Evaluations/RAG evaluation and an agent evaluation (AgentCore Evaluations scores tool selection and goal success), and compare human review, an LLM judge and deterministic checks; a tiny lab set is a smoke test, not a production acceptance sample.

**Exit test:** Identify a retrieval miss and a generation error on different cases.

### Day 18 — Cost, latency and quotas (1.5 h)

- [ ] Compare prefix/prompt caching with exact (request-hash) and semantic response caching, plus CloudFront edge caching, including model support, minimum prefixes, expiry, tenant scope and invalidation. Calculate cost per successful answer across model tokens, embeddings, retrieval/reranking, guardrails, storage and hosting. Measure first-token and total latency, and inspect applicable request/token quotas. Compare batching, prompt compression/context pruning, output caps, smaller-model routing and capacity headroom. For latency, consider parallel independent calls, precomputation, supported latency-optimized inference (the guide's term; still a preview for a few older models) and the Priority service tier. Distinguish SageMaker endpoint auto-scaling from Bedrock-managed capacity.

**Exit test:** Propose one measured improvement for a burst and one for steady load.

### Day 19 — Observability and fault isolation (1.5 h)

- [ ] Build a dashboard sketch with latency, tokens, throttles, tool errors against per-tool usage baselines, index freshness, drift and AWS Cost Anomaly Detection alerts. Profile retrieval, inference and downstream calls separately. Compare CloudWatch metrics, opt-in Bedrock model invocation logging, Logs Insights, CloudTrail audit and instrumented X-Ray/distributed traces. Supply evaluation-derived custom quality metrics; token/latency metrics alone cannot detect hallucinations. Diagnose stale ingestion, context overflow, malformed tool output and embedding/model-dimension mismatch; include an index-validation or maintenance action.

**Exit test:** Record symptom, first signal, repair and a confirming metric.

### Day 20 — Regression and release decisions (1 h)

- [ ] Use regression cases to tune two prompt or model configurations, changing supported temperature/top-p/top-k parameters deliberately. Compare repeated outputs for consistency and semantic drift, then assess the chosen configurations on the held-out cases without tuning against those results. Design an A/B test or canary with synthetic user journeys (CloudWatch Synthetics), a quality floor, a latency limit and a rollback owner. Outline feedback annotation (Ground Truth or Augmented AI), protected logging and automated stakeholder reporting in Quick Sight or Managed Grafana covering cost, quality, policy violations and business impact.

**Exit test:** Write a short release decision with a reproducible reason.

### Day 21 — Independent full mock (3 h)

- [ ] Use one untouched 75-question test from a single independent provider (see [resources](#what-to-study-and-practice)). Reserve that set in advance so daily drills do not expose its questions. Use normal exam conditions. Mark uncertain answers and record confidence before seeing explanations. Use your approved time allowance if different; review happens on Day 22.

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

- [ ] Audit the [blueprint checklist](#blueprint-checklist) you have updated throughout the month. Mark a task complete only when you can explain all its official skills in a new scenario. Review the technology and service appendices for unfamiliar names, including IaC, containers, data stores and enterprise integration. Assign any unresolved item a specific drill; extend the plan if the remaining work exceeds the repair blocks.

**Exit test:** Account for all 20 tasks and flag any untested skill.

### Day 26 — Official Practice Exam (3 h)

- [ ] Sit the untouched Official Practice Exam under your exam-time allowance. Use elapsed-time checkpoints, answer every item and mark uncertain choices. Save the scaled score and feedback before reviewing explanations on Day 27. If unavailable in your account/language, use another reserved independent 75-question set and record its raw percentage; do not convert it to an AWS scaled score or apply the 800-point target.

**Exit test:** Record the first-attempt score and the two hardest trade-offs.

### Day 27 — Repair remaining errors (2 h)

- [ ] Review wrong and guessed-right answers. Use AWS docs and an unseen variant to check each recurring gap. Practice the multi-response format. Complete resource cleanup and confirm that separately billed stores, endpoints and other test deployments have been removed; delete resources after their final use throughout the month, rather than waiting until today.

**Exit test:** Document the fix and a successful fresh attempt.

### Day 28 — Make the booking decision (1 h)

- [ ] Use the [readiness checklist](#exam-readiness). If a gap remains, add study blocks targeted at the failed skills and try another unseen set. If ready, keep the provisional booking and confirm your exam time, language, accommodation and identification requirements; otherwise reschedule it more than 24 hours before the appointment. Request accommodations before registering, including ESL +30 if eligible. Candidates aged 13-17 also need parent/legal-guardian consent under AWS's teen testing policy.

**Exit test:** Decide whether to sit or extend, using your evidence.

**Evidence to keep:** A first-attempt final assessment result labeled as scaled or raw, a completed blueprint check, and a specific plan for any remaining gap.

**Resources:** [Skill Builder exam path](https://skillbuilder.aws/category/exam-prep/generative-ai-developer-professional-AIP-C01) · [Service list](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html) · [Before testing](https://aws.amazon.com/certification/policies/before-testing/)

## Blueprint checklist

### Models, data and compliance

Domain 1 / 31% / Test yourself without notes. Tick a task when you can answer each prompt and apply it to a different workload.

#### 1.1 Design a solution

- [ ] **1.1.1** Design a policy assistant that meets business, latency, residency, integration and deployment constraints. — *Day 03, 11, 13*

- [ ] **1.1.2** Run a small proof of concept and compare measured quality, latency, cost and business value with its targets. — *Day 03*

- [ ] **1.1.3** Specify a reusable invocation component and two Well-Architected checks. — *Day 03, 12*

#### 1.2 Choose and manage models

- [ ] **1.2.1** Select a model using task quality, modality, context size, price and latency. — *Day 03*

- [ ] **1.2.2** Switch providers by configuration and name the adapter that handles API differences. — *Day 13, 24*

- [ ] **1.2.3** Design bounded retries, circuit breaking, regional routing and graceful degradation; distinguish them from model switching. — *Day 10, 13, 24*

- [ ] **1.2.4** Trace a customized model through registration, release, rollback and retirement. — *Day 12*

#### 1.3 Prepare inputs

- [ ] **1.3.1** Reject a malformed record using Glue Data Quality, Data Wrangler or code. — *Day 04*

- [ ] **1.3.2** Choose processing paths for text, a scanned PDF/image, an audio file and tabular data. — *Day 04*

- [ ] **1.3.3** Turn a source record into the payload required by the chosen model. — *Day 03, 04*

- [ ] **1.3.4** Remove duplicate text and preserve the source ID when normalizing data. — *Day 04*

#### 1.4 Design and maintain a vector store

- [ ] **1.4.1** Sketch sources, indexes and metadata in a vector-store architecture; choose OpenSearch or Aurora/pgvector for the workload. — *Day 05*

- [ ] **1.4.2** Define metadata for tenant, document version and effective date. — *Day 05, 15*

- [ ] **1.4.3** Explain when index partitioning or sharding helps and what it costs. — *Day 05, 19*

- [ ] **1.4.4** Explain how source documents and metadata enter the index from a repository. — *Day 04, 05*

- [ ] **1.4.5** Prove an updated document is searchable and detect a stale copy. — *Day 05, 19*

#### 1.5 Retrieve the right evidence

- [ ] **1.5.1** Compare fixed, semantic and hierarchical chunking for a policy manual. — *Day 05, 06*

- [ ] **1.5.2** Select embeddings using domain fit, retrieval quality and dimensions; explain batching and re-embedding after a model change. — *Day 05, 06, 18*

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

- [ ] **2.1.2** Decompose a request into an observable sequence of model/tool steps, explain ReAct, and bound execution. — *Day 08, 10*

- [ ] **2.1.3** Choose IAM boundaries, a timeout and a stop condition for a tool loop. — *Day 09, 10*

- [ ] **2.1.4** Compare a single model, supervisor/specialist coordination and ensemble aggregation; defend the overhead and selection logic. — *Day 14*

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

- [ ] **2.3.4** Trace hybrid/edge data paths, compare Outposts and Wavelength roles, and rule out disallowed processing Regions. — *Day 13, 24*

- [ ] **2.3.5** Place an evaluation gate, audit trail and rollback in a shared AI gateway release. — *Day 12, 13*

#### 2.4 Integrate model APIs

- [ ] **2.4.1** Choose synchronous invocation or a queued job for a given response deadline. — *Day 03, 13*

- [ ] **2.4.2** Trace streaming from Bedrock through a supported application/API integration to SSE or a WebSocket. — *Day 03, 13*

- [ ] **2.4.3** Coordinate bounded backoff, rate limits, timeouts and graceful degradation. — *Day 13, 18*

- [ ] **2.4.4** Choose explicit model selection, rules-based routing or a supported prompt router. — *Day 11, 24*

#### 2.5 Build application workflows

- [ ] **2.5.1** Design an API contract for streaming, token limits, timeouts and error responses. — *Day 13*

- [ ] **2.5.2** Choose an OpenAPI interface, a UI integration or a visual flow for the user. — *Day 07, 14*

- [ ] **2.5.3** Embed a document-processing step into an existing business workflow. — *Day 04, 13*

- [ ] **2.5.4** Explain AI-assisted code generation, refactoring, testing and optimization; verify an SDK suggestion against its contract and a test. — *Day 14*

- [ ] **2.5.5** Choose between a Strands agent, multi-agent coordination and a prompt chain. — *Day 08, 14*

- [ ] **2.5.6** Use correlated logs and a trace to locate an integration failure. — *Day 19*

#### Case to rehearse

An overnight report can wait, a chat needs immediate feedback, and a human must approve a policy update. Pick an inference path and an orchestration pattern for each. Show how a failed tool call is recorded.

**Resources:** [AWS Domain 2 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html) · [Client-side tool use](https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html) · [Callback support](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html)

### Safety, security and governance

Domain 3 / 20% / Use the tenant test, guardrail fixtures and audit trail to answer each prompt. Candidates report safety and PII controls inside scenarios from every domain.

#### 3.1 Apply safety controls

- [ ] **3.1.1** Place and test a filter on user input. — *Day 16*

- [ ] **3.1.2** Validate generated output before release, including the moderation/latency trade-off for streaming. — *Day 16*

- [ ] **3.1.3** Check a factual answer against its cited evidence. — *Day 16, 17*

- [ ] **3.1.4** Place independent checks at input, retrieval, tool execution and output. — *Day 15, 16*

- [ ] **3.1.5** Test prompt-injection and jailbreak detection with harmless fixtures; measure missed detections and false positives. — *Day 16*

#### 3.2 Protect data

- [ ] **3.2.1** Trace private connectivity, applicable IAM/Lake Formation controls and server-enforced tenant access to retrieval, tools and response caches. — *Day 15*

- [ ] **3.2.2** Choose discovery, retention and redaction for a sensitive data flow. — *Day 15*

- [ ] **3.2.3** Mask identifiers while preserving enough information to answer the question. — *Day 15*

#### 3.3 Govern models and evidence

- [ ] **3.3.1** Build a model card and a lineage record that survives a model release. — *Day 16*

- [ ] **3.3.2** Follow a citation to the exact source, version and audit event. — *Day 04, 16*

- [ ] **3.3.3** Map organizational/regulatory requirements to controls, evidence, change approvers and escalation owners. — *Day 16, 20*

- [ ] **3.3.4** Detect misuse, drift and policy violations; redact sensitive logs and show auditable alerting/remediation. — *Day 16, 19, 20*

#### 3.4 Evaluate responsible AI

- [ ] **3.4.1** Expose evidence, uncertainty and an escalation path in the user-facing answer. — *Day 16*

- [ ] **3.4.2** Compare failure rates by subgroup and investigate a gap. — *Day 16, 17*

- [ ] **3.4.3** Translate a written policy into a test, a control and an owner. — *Day 16, 20*

**Resources:** [AWS Domain 3 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html) · [Guardrails with streaming](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-streaming.html)

### Operational efficiency and optimization

Domain 4 / 12% / Use the cost model and dashboard to answer each prompt.

#### 4.1 Manage cost and capacity

- [ ] **4.1.1** Estimate token use, compress/prune context or cap output, and measure quality loss. — *Day 18*

- [ ] **4.1.2** Choose the least costly model that meets the quality target. — *Day 11, 18*

- [ ] **4.1.3** Compare batching, on-demand, provisioned capacity and applicable auto-scaling using utilization and a traffic profile. — *Day 11, 18*

- [ ] **4.1.4** Choose prompt, exact-response or semantic caching and define invalidation. — *Day 18*

#### 4.2 Tune performance

- [ ] **4.2.1** Compare first-token/total latency and the cost of streaming, parallel calls, precomputation and supported latency-optimized inference. — *Day 03, 18*

- [ ] **4.2.2** Separate vector query latency from poor candidate relevance. — *Day 06, 19*

- [ ] **4.2.3** Relate concurrency, batching and token quotas to throughput. — *Day 18*

- [ ] **4.2.4** Change temperature or top-p and compare results on a fixed dataset. — *Day 03, 20*

- [ ] **4.2.5** Size capacity from token traffic, utilization and required headroom. — *Day 11, 18*

- [ ] **4.2.6** Profile retrieval, model inference and downstream calls separately. — *Day 18, 19*

#### 4.3 Observe the system

- [ ] **4.3.1** Connect application traces, model calls and a business outcome. — *Day 19*

- [ ] **4.3.2** Chart tokens, quality drift, errors and cost anomalies; distinguish native metrics, invocation logs and custom evaluation metrics. — *Day 19*

- [ ] **4.3.3** Give operations and governance teams the relevant dashboard and audit evidence. — *Day 19, 20*

- [ ] **4.3.4** Track tool-call success, latency and frequency by tool. — *Day 09, 19*

- [ ] **4.3.5** Monitor freshness, vector-query latency and ingestion failures; choose an index optimization or data-quality repair. — *Day 05, 19*

- [ ] **4.3.6** Use a fixed dataset and output differences to investigate a quality regression. — *Day 17, 19*

**Resources:** [AWS Domain 4 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html) · [Prompt caching](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html)

### Testing and troubleshooting

Domain 5 / 11% / Name the failure, the next observation you would collect, and the test that would prove recovery.

#### 5.1 Evaluate the application

- [ ] **5.1.1** Grade factual accuracy, relevance, consistency and fluency on labeled cases. — *Day 17*

- [ ] **5.1.2** Compare two configurations on quality, latency, cost and business outcomes; explain Bedrock Model Evaluations and A/B/canary testing. — *Day 17, 20*

- [ ] **5.1.3** Collect thumbs-down feedback and send a representative sample for annotation. — *Day 17, 20*

- [ ] **5.1.4** Block a prompt release when its regression suite crosses a threshold. — *Day 20*

- [ ] **5.1.5** Choose deterministic rules, a human or an LLM judge for each type of rubric. — *Day 17*

- [ ] **5.1.6** Measure retrieval precision/recall at k, evidence coverage and retrieval latency independently of answer quality. — *Day 06, 17*

- [ ] **5.1.7** Score tool choice, task completion and efficiency separately. — *Day 09, 17*

- [ ] **5.1.8** Present quality, cost and business-impact comparisons to stakeholders and outline automated reporting. — *Day 20*

- [ ] **5.1.9** Use synthetic user journeys and a canary to validate an update. — *Day 12, 20*

#### 5.2 Diagnose failures

- [ ] **5.2.1** Identify where context truncation removed the passage needed for an answer. — *Day 19*

- [ ] **5.2.2** Use request validation and logs to isolate an API or tool-schema mismatch. — *Day 03, 19*

- [ ] **5.2.3** Compare prompt versions to reproduce a wrong answer. — *Day 07, 19*

- [ ] **5.2.4** Separate missing documents, embedding drift/model mismatch, bad chunking and poor ranking; retest after repair. — *Day 05, 06, 19*

- [ ] **5.2.5** Catch an outdated template or JSON contract with a versioned regression test. — *Day 07, 20*

#### Four scenarios to practice aloud

**The answer contradicts a policy.**

Inspect the returned passage first. Missing evidence points to ingestion, filtering or retrieval. If the correct passage is present, test prompting and answer faithfulness.

**Two tenants ask the same question.**

Use the authenticated tenant to restrict retrieval. Check raw references. Scope any response cache by authorization and relevant data/prompt versions before sharing an entry.

**A regional endpoint is throttled.**

Inspect the model and the quota for the invocation mode/profile actually in use. A geographic cross-Region inference profile routes the same model among Regions in one geography; a global profile routes among all supported commercial Regions. Check residency, IAM/SCP permissions for every destination Region and profile-specific quotas; inference profiles do not apply to Provisioned Throughput. Regional routing does not guarantee recovery from throttling or failure; add bounded retries, circuit breaking and an explicit fallback/degraded path. Switching models requires separate selection logic.

**A canary sounds fluent but invents details.**

Use held-out evidence and faithfulness scores alongside latency and cost. Stop promotion or roll back when the quality threshold fails.

**Resources:** [AWS Domain 5 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain5.html) · [Cross-Region inference](https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html) · [Inference profiles](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles.html) · [RAG evaluation metrics](https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html)

## Exam readiness

Use first attempts on unseen questions. The suggested score buffer and pacing targets below are personal study targets.

### Use the right assessment at the right time

Day 1 introduces the format with 20 free official questions. Day 2 establishes a baseline with the Official Pretest, reviewed on Day 3. Day 21 rehearses with an independent full mock, reviewed on Day 22. Day 26 uses the Official Practice Exam for a final first-attempt signal, reviewed on Day 27. Reserve those sets before daily practice, and treat any recognized/overlapping questions as review rather than unseen evidence. Keep results labeled as raw percentages or scaled scores; independent percentages cannot be converted into AWS scaled scores.

### Use your baseline to change the plan

If two or more domains show repeated misses, spend the next two review blocks on those tasks, then reassess. If most errors concern one topic, keep the four-week schedule and transfer time from familiar services. If the full diagnostic is already strong, shorten familiar labs after demonstrating their exit tests.

### Booking checklist

- [ ] I can apply all 98 skills in the [blueprint checklist](#blueprint-checklist), checked against their official statements, with a concrete example and the nearest alternative.

- [ ] I completed an unseen final full mock under time. For the official mock, 800 or higher is a suggested personal buffer above the exam's 750 threshold, not an AWS readiness requirement or a pass guarantee. If using the independent fallback, I recorded its raw score and provider's readiness guidance separately, without applying the 800-point target.

- [ ] I reviewed misses and correct guesses from both mocks, and can solve fresh variants of the recurring ones.

- [ ] I can finish a full unseen set under my approved allowance and still return to marked questions.

### Pacing for the standard 180 minutes

Aim to finish question 25 by 55 minutes elapsed, 50 by 110 minutes and 75 by 165 minutes. Reserve 15 minutes for review. Select an answer before moving on. If English is your second language and you qualify, request ESL +30 in your certification account before registering. For a 210-minute allowance, try 65, 130 and 195 minutes.

### Miss log example

Task 1.2.3 | Requirement: keep the same model during regional capacity pressure | Wrong choice: switch providers | Deciding fact: an eligible cross-Region inference profile routes the same model among its destination Regions | Next check: verify residency, IAM/SCP access, model/profile quotas and the fallback path.

### If a readiness check fails

Start with two short sessions on the failed skills, extend further if needed, and take a fresh timed set. Use the first-attempt final assessment together with the new evidence. A repeated question-bank score is a poor measure of transfer.

**Resources:** [Exam scoring](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) · [Official practice guidance](https://aws.amazon.com/certification/certification-prep/) · [Scheduling and ESL](https://aws.amazon.com/certification/policies/before-testing/)

## Resources and study costs

Use the official task pages to resolve scope questions and product documentation to resolve implementation questions. The links below open the source directly.

### What to study and practice

- [AWS exam and exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html) — Exam rules, all five domains and individual skill statements.

- [Official Skill Builder path](https://skillbuilder.aws/category/exam-prep/generative-ai-developer-professional-AIP-C01) — Start here for the question set, pretest, walkthroughs, labs and final practice exam.

- [Official Practice Exam (English)](https://skillbuilder.aws/learn/HNPB91W7JE/official-practice-exam-aws-certified-generative-ai-developer--professional-aipc01--english/WQAJK2UA19) — Reserve for Day 26: 75 questions, 180 minutes and scaled scoring. Retakes reuse the same questions in a different order. Confirm enrollment and language availability before starting the plan.

- [Frank Kane/Sundog](https://www.sundog-education.com/) or [Tutorials Dojo](https://portal.tutorialsdojo.com/product-category/practice-exams/) — Choose one independent source and reserve complete, unseen 75-question sets; shorter diagnostic/review sets are not full mocks. Verify its current AIP-C01 coverage and full-set count before buying: a 2026 Tutorials Dojo forum thread called its AIP-C01 set poorly aligned, and candidates report that third-party scores predict real results weakly. Candidates rate the free 20-question official set as the closest match to the exam.

- [Technologies and concepts](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html) — Use on Day 25 to sweep hybrid cloud, IaC, containers and enterprise integration.

- [In-scope services](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html) — For each unfamiliar service, name one use case and its closest alternative. Start with exam-relevant services the schedule mentions briefly or not at all: Cognito, IAM Identity Center, WAF, Secrets Manager, DynamoDB, ElastiCache, Neptune, CloudFront and Lambda@Edge, SNS, Kinesis, Lex, Rekognition, SageMaker Clarify, Model Monitor, Ground Truth, Augmented AI, JumpStart, EKS/Fargate/ECR and Route 53.

- [Out-of-scope services](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-out-of-scope-services.html) — Use this and the exam guide to limit time spent on specialist topics.

- [Bedrock sample repository](https://github.com/aws-samples/amazon-bedrock-samples) — Choose a small example for invocation, RAG, agents or evaluation.

### Lab references

- [AgentCore managed harness](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-get-started.html) — Build one tool-using agent. Classic action groups can be studied from their lifecycle guide.

- [Agents Classic lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html) — Agents Classic closed to new customers on July 30, 2026; accounts with Bedrock Agents activity in the previous 12 months keep access.

- [Step Functions integration patterns](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html) — Check callback, synchronous and request-response support by workflow type.

- [SageMaker deployment guardrails](https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html) — Review traffic shifting, alarms and rollback for a customized model.

- [Tenant-aware retrieval](https://aws.amazon.com/blogs/machine-learning/customize-answers-per-tenant-in-amazon-bedrock-managed-knowledge-base/) — Managed-KB retrieval instructions plus a metadata filter built on the server from the authenticated tenant; the post notes that retrieval instructions are not an authorization boundary.

- [Retrieval configuration](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html) — Check supported search types, metadata sidecars, filters, reranking and query decomposition for the selected knowledge-base type.

- [Guardrails with streaming](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-streaming.html) — Understand synchronous versus asynchronous screening and the sensitive-information masking restriction.

- [Prompt caching](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html) — Check model/API support, cacheable prefix sizes, TTLs and read/write charges.

- [Model invocation logging](https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html) — Configure supported request/response logging explicitly and protect its destinations.

- [Bedrock scaling and throughput](https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html) — Check the applicable quotas and diagnose throttling for the chosen model.

- [Knowledge-base cleanup](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-delete.html) — Deleting a custom knowledge base does not delete its vector store.

### Resource budget in USD

At review time, the exam lists at $300 and one month of individual Skill Builder starts at $29. The base subtotal is $329 before applicable tax, an independent question bank, personal AWS charges or further subscription months. An eligible unused 50% certification benefit reduces that subtotal to $179. Recheck prices and voucher eligibility before paying; extending the schedule can add a subscription month.

### Lab setup and cleanup

Complete these checks before Day 01; initial account/environment setup is outside the 50-hour revision budget:

- [ ] Confirm access to the question set, pretest and final official exam in your chosen language, or reserve separate independent fallbacks. Check that daily drills will not expose the reserved questions.
- [ ] Request ESL +30 or other accommodations first, then book a provisional exam slot a few days after Day 28 to fix the deadline. AWS allows free rescheduling or cancellation until 24 hours before the appointment; check any reschedule limit in your certification account.
- [ ] Prepare Node.js/TypeScript, AWS SDK for JavaScript v3, AWS credentials and a least-privilege lab role. Verify access to two suitable Bedrock models, an embedding model, the selected vector store and one AgentCore route in a supported Region. Use the AgentCore CLI/SDK version required by its current guide; its quickstart may use Python separately from the TypeScript assistant.
- [ ] Prefer a managed Skill Builder lab when it supports the exercise. For personal AWS work, use fictional data, set a spending budget, and record every billable resource. Keep the application thin; a diagram and a worked failure case are sufficient for deployment, approval orchestration and hybrid-network comparisons.
- [ ] Remove resources after their final use. Delete the knowledge base and separately clean up its vector store/capacity, S3 objects/versions, endpoints, AgentCore resources and retained logs as applicable. Confirm deletion rather than assuming removal of one parent resource removes all dependencies. Keep only the small resources needed for later exercises within your budget.

Account-specific model access, quotas and paid Skill Builder enrollment must be confirmed in your account; public documentation alone cannot verify those entitlements. If setup or a required lab exceeds its block, extend the schedule instead of silently dropping the exit test.

**Resources:** [Exam pricing](https://aws.amazon.com/certification/certified-generative-ai-developer-professional/) · [Skill Builder pricing](https://aws.amazon.com/training/digital/) · [Certification benefits](https://aws.amazon.com/certification/benefits/)
