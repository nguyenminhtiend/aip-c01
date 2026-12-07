# AIP-C01 in four weeks

AWS Certified Generative AI Developer - Professional / Prepared for Tien

**Reviewed against AWS sources: 07 Dec 2026**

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

Use the weekly checkboxes below and update the corresponding blueprint skills each day. On a normal two-hour day, allow about 25 minutes for the AWS task guide, 65 for the exercise and 30 for fresh questions or a recap. Scale that split for shorter days. Reserve continuous three-hour blocks for Day 02 and both full mocks; confirm actual assessment lengths during setup, and review in the separate scheduled blocks. Add time if using an approved extension. Deploy one implementation per lab; compare alternatives on paper unless the day explicitly calls for a measured comparison. Use the question block for about 10-15 fresh, domain-tagged questions from a bank you have not reserved for a mock.

For Days 03-20, keep three tiers inside the existing time block: **Build/rehearse** one small implementation or worked diagram; **Compare on paper** the alternatives; then use the **Official examples** line to name a use case and the nearest alternative for each item. These examples come from the linked skill statements; they are not a requirement to deploy every service. On dense Days 05, 13 and 16, keep comparisons brief and move unresolved topics to the repair blocks. Extend the plan if their exit tests still cannot be met.

Prioritize the behaviors and examples in the official task guide, including Bedrock, Lambda, Step Functions, CloudWatch, API Gateway, Guardrails, SageMaker AI, Comprehend and OpenSearch. AgentCore is in the service appendix but is not named in the 98 skill statements. Use it as an optional hosting path for the Strands exercise. Study Bedrock Agents, Prompt Flows, custom Knowledge Bases, Kendra and Q Developer even where account access has changed. Treat newer product capabilities as supporting context; service mention counts and candidate reports do not establish actual exam question frequency.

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

- [ ] **Build/rehearse:** Review the pretest's main misses first. Define quality, latency, residency and cost targets for the policy assistant. With AWS SDK for JavaScript v3, call Converse and ConverseStream through a reusable adapter and benchmark two supported models on the same inputs.
- [ ] **Compare on paper:** Inspect one model-specific InvokeModel payload and one SageMaker endpoint request format. Compare modality, context size, streaming/tools, inference parameters and model limitations. Apply two checks from the Well-Architected Generative AI Lens.

**Official examples:** Bedrock APIs and JSON requests; SageMaker endpoint inputs; AWS Well-Architected Framework and Generative AI Lens; capability benchmarks and limitation analysis (1.1.1-1.1.3, 1.2.1, 1.3.3).

**Exit test:** Record quality, first-token time, token use and estimated cost for both models; state whether the proof of concept meets the business targets.

### Day 04 — Validate and ingest source data (2 h)

- [ ] **Build/rehearse:** Prepare two fictional provider policy folders with a PDF, text and one malformed record. Validate schemas, normalize and deduplicate text, retain source/version metadata, and quarantine invalid records before ingestion. Implement only the document path.
- [ ] **Compare on paper:** Choose Glue Data Quality, SageMaker Data Wrangler or a Lambda validator for a quality rule; define a CloudWatch rejection metric. Map text, image, audio and tabular inputs to Bedrock multimodal models, SageMaker Processing, Transcribe, Textract or Bedrock Data Automation. Contrast Comprehend entity extraction with Bedrock text reformatting and deterministic Lambda normalization.

**Official examples:** Glue Data Quality, Data Wrangler, Lambda, CloudWatch, Bedrock multimodal models and text reformatting, SageMaker Processing, Transcribe, Comprehend entity extraction (1.3.1-1.3.4).

**Exit test:** Trace a clean record to an ingestion-ready document and a rejected record to quarantine. Indexing follows on Day 05.

### Day 05 — Build the knowledge base (2 h)

- [ ] **Build/rehearse:** Create one custom Bedrock Knowledge Base with S3 and one supported vector store. Record the embedding model, dimensions and domain fit. Supply tenant, version and effective-date attributes in each document's `.metadata.json` sidecar (at most 10 KB; use a numeric date such as 20261207 for range filters). Update one source, synchronize and verify the change with Retrieve.
- [ ] **Compare on paper:** Compare OpenSearch Serverless with Aurora PostgreSQL/pgvector; sketch OpenSearch Neural plugin integration, an RDS index with S3 documents, and a vector database with DynamoDB metadata. Compare sharding, separate domain indexes and hierarchical indexing. Distinguish S3 object metadata/tags for timestamps, authorship and domain from the retrieval metadata sidecar; copying attributes into the index requires ingestion logic. Compare fixed, semantic and hierarchical chunking with a Lambda custom chunker, and outline Lambda-driven embedding batches. Sketch wiki/document-management connectors and incremental sync by S3 events or an EventBridge schedule; identify changes that require re-embedding.

**Official examples:** Bedrock Knowledge Bases, OpenSearch Neural plugin and vector search, RDS/S3, DynamoDB metadata alongside a vector database, Aurora/pgvector, S3 metadata/tags, repository connectors, Lambda custom chunking and batch embeddings, Titan embeddings (1.4.1-1.4.5, 1.5.1-1.5.3).

**Lab distinction:** This exercise uses a custom knowledge base so you can inspect its vector-store configuration. For fully managed Knowledge Bases, the current [Retrieve documentation](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html) explicitly specifies hybrid retrieval through `managedSearchConfiguration`, with no semantic-only option; reranking/filter options differ. Connector availability also depends on knowledge-base type: [new customer-managed connectors for Confluence, SharePoint, Salesforce and Web Crawler are restricted](https://docs.aws.amazon.com/bedrock/latest/userguide/data-source-connectors.html). Keep those connector comparisons on paper or use a supported managed lab.

**Exit test:** Show the old and new retrieved passage for the same question.

### Day 06 — Diagnose retrieval quality (2 h)

- [ ] **Build/rehearse:** Compare Retrieve with RetrieveAndGenerate using an exact policy code, a paraphrase and a two-part question. Measure a baseline and one retrieval improvement, including tenant filtering and reranking where supported. Distinguish missing candidates from poor ranking and query handling.
- [ ] **Compare on paper:** Map Bedrock query expansion, Lambda decomposition and Step Functions query transformation to different failure cases. Contrast reranking with hybrid retrieval and custom score fusion in a direct-store implementation. The custom Knowledge Bases API exposes `SEMANTIC` and `HYBRID`; hybrid needs a supported store (RDS, OpenSearch Serverless or MongoDB) and a filterable text field. Keyword-only search and custom hybrid scoring require a suitable direct-store/application path.

**Official examples:** Bedrock query expansion and reranker models, OpenSearch semantic/hybrid search, Lambda decomposition, Step Functions query transformation, index/query optimization and custom hybrid scoring (1.5.4-1.5.5, 4.2.2).

**Exit test:** For each miss, name one measurable change and retest.

### Day 07 — Version and test prompts (1 h)

- [ ] **Build/rehearse:** Version a template with variables, role instructions, structured output and an abstain rule. Validate three cases against a schema across two prompt versions; record the known-good version.
- [ ] **Compare on paper:** Walk through a Step Functions clarification with DynamoDB history and a custom Comprehend intent classifier. Map Guardrails to responsible-AI rules, S3 to template storage, CloudTrail/CloudWatch Logs to supported usage/access evidence, and Lambda/CloudWatch to output checks and regression metrics. Sketch a Bedrock Flow with branching, reusable prompt components and pre/post-processing; compare plain instructions with the guide's chain-of-thought instruction pattern.

**Official examples:** Bedrock Prompt Management, Guardrails and Prompt Flows; Step Functions, Comprehend, DynamoDB, S3, CloudTrail, CloudWatch Logs/metrics and Lambda output verification (1.6.1-1.6.6). Approval and regression orchestration require application/workflow logic around the relevant APIs.

**Exit test:** Keep a known-good version and the rule for rolling back.

**Evidence to keep:** A working retrieval call, a source update you can trace, and one query whose failure you can explain.

**Resources:** [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html) · [Bedrock retrieval APIs](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html) · [Search, filters and reranking](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html) · [Bedrock samples](https://github.com/aws-samples/amazon-bedrock-samples)

## Week 2 — Agents, integration and deployment (12 hours)

Extend the assistant with one tool. Decide when an agent, a workflow or a direct API call should own the next action.

### Day 08 — Tool use and agent choices (2 h)

- [ ] **Build/rehearse:** With client-side Converse tool use, inspect the request, validate and authorize arguments, execute a read-only policy lookup, and return a structured result. Expose retrieval through a tool schema or MCP interface.
- [ ] **Compare on paper:** Compare a direct tool call, a bounded ReAct-style agent loop and a deterministic workflow. Review Bedrock Agents Classic action groups, OpenAPI/function schemas, return of control, aliases and traces; use documentation if account access is unavailable. Use an execution trace to explain tool decisions and evidence to a user without treating it as proof of correctness.

**Official examples:** Function calling and MCP retrieval clients, Strands custom tools, Lambda argument validation/error handling, Step Functions reasoning patterns and Bedrock agent tracing (1.5.6, 2.1.2, 2.1.6, 3.4.1). Agents Classic configuration is supporting context for the guide's Bedrock agent references.

**Exit test:** Draw the boundary between model, application and tool.

### Day 09 — Run an agent (2 h)

- [ ] **Build/rehearse:** Run a Strands agent with one tool using the local assistant or a prepared managed lab. Trace a successful call and a failure; set an iteration limit, tool timeout and least-privilege execution role. An AgentCore Runtime deployment is optional if already prepared and within the block.
- [ ] **Compare on paper:** Compare Strands with AWS Agent Squad for multi-agent coordination, session state with persistent memory, and an API Gateway feedback endpoint with approval orchestration. Identify MCP client/server roles and compare Lambda with ECS for lightweight versus complex/long-running tools. Check the client/server protocol version: the July 2026 MCP revision has a stateless core, while older implementations may still use sessions. If using AgentCore, distinguish Runtime, Memory, Gateway and Identity from business authorization.

**Official examples:** Strands Agents, AWS Agent Squad, MCP, Lambda, ECS, IAM, Step Functions stopping/approval patterns and API Gateway feedback collection (2.1.1, 2.1.3, 2.1.5-2.1.7). AgentCore remains an optional service-appendix comparison.

**Exit test:** Explain where identity, state and the stopping condition belong.

### Day 10 — Orchestrate with Step Functions (2 h)

- [ ] **Build/rehearse:** Design a Step Functions Standard workflow that waits for a human decision before applying a fictional policy change. Include timeout, bounded retries, a circuit breaker, duplicate-delivery handling and rejection; explain how the task token resumes execution. A worked diagram is sufficient.
- [ ] **Compare on paper:** Express workflows run for at most five minutes and support only request-response integrations; Standard adds `.sync` and `.waitForTaskToken` where the target service supports them. Compare Bedrock Flows. Reuse Step Functions for a bounded ReAct/chain-of-thought loop, content-based routing, clarification, Lambda moderation and prompt regression cases.

**Official examples:** Step Functions circuit breakers, reasoning loops, stopping conditions, review/approval and content routing; Lambda timeouts/moderation and IAM boundaries (1.2.3, 1.6.2, 1.6.4, 2.1.2-2.1.5, 2.4.4, 3.1.1).

**Exit test:** Walk through an approval, a timeout and a duplicate event, and name the stop condition of the reasoning loop.

### Day 11 — Choose inference and deployment (1.5 h)

- [ ] **Build/rehearse:** Produce a deployment decision table for bursty chat, predictable interactive traffic and overnight processing. Compare Bedrock on-demand, Provisioned Throughput and batch inference with supported SageMaker AI real-time, asynchronous and serverless endpoints; no paid endpoint deployment is required.
- [ ] **Compare on paper:** Check model/Region support, GPU memory, loading, container scaling and input/output token-processing capacity. Distinguish application model selection/cascading, supported Bedrock prompt routing, Bedrock inference profiles and deployment of the same SageMaker model in a second Region. The latter needs replicated artifacts, regional endpoints and application failover. Note current Bedrock service tiers (Reserved, Priority, Standard, Flex); check whether a customized model supports on-demand deployment or requires Provisioned Throughput.

**Official examples:** Lambda invocation, Bedrock Provisioned Throughput/cross-Region inference, cross-Region model deployment, SageMaker endpoints, container/GPU sizing and smaller-model cascading (1.1.1, 1.2.3, 2.2.1-2.2.3).

**Exit test:** Select a deployment for each workload and defend the trade-off.

### Day 12 — Customize, release and roll back (2 h)

- [ ] **Build/rehearse:** Trace a LoRA-adapted model from versioned artifact to SageMaker Model Registry, staged endpoint traffic, alarm, rollback and retirement. Sketch a CodeBuild/CodePipeline gate with evaluation and security checks. A paper exercise is sufficient; no model training or paid endpoint deployment is required.
- [ ] **Compare on paper:** Choose prompt changes, RAG or fine-tuning for three requirements; explain how reproducible CDK or CloudFormation provisioning supports a rollback.

**Official examples:** SageMaker AI, LoRA/adapters, Model Registry, deployment/retirement pipelines, CodeBuild, CodePipeline and automated security/testing gates (1.1.3, 1.2.4, 2.3.5, 5.1.9). CDK/CloudFormation also support the IaC appendix topic.

**Exit test:** Restore a known-good model and prompt version in the release diagram.

### Day 13 — Enterprise APIs and events (1.5 h)

- [ ] **Build/rehearse:** Draw an interactive request path and an idempotent background path through API Gateway, Lambda, SQS/EventBridge and an existing service. Specify token limits, timeouts, request validation, errors, throttling, bounded SDK backoff with jitter and dead-letter handling; keep this a worked contract/diagram.
- [ ] **Compare on paper:** Trace SSE/chunked HTTP over a supported REST proxy streaming integration versus WebSockets. Add X-Ray correlation across service boundaries, a Lambda webhook, source-to-index data synchronization, federation, private connectivity and allowed Regions. Sketch AppConfig/static routing versus metrics-based and Step Functions content-based routing, with API Gateway request transformations; transformations adapt requests and application/workflow logic owns the model decision. Reuse the event path for Step Functions document processing with Bedrock Data Automation and Lambda CRM enrichment. Contrast Outposts/on-premises and Wavelength edge roles.

**Official examples:** API Gateway, Lambda/webhooks, SQS, EventBridge, AppConfig, Bedrock streaming, SSE/WebSockets/chunked transfer, X-Ray, Step Functions routing/document processing, Bedrock Data Automation, CodePipeline/CodeBuild, Outposts and Wavelength (1.2.2-1.2.3, 2.3.1-2.3.5, 2.4.1-2.4.4, 2.5.1, 2.5.3).

**Exit test:** Draw both request paths and show how a duplicate is handled.

### Day 14 — Integration and service sweep (1 h)

- [ ] **Build/rehearse:** Inspect one AI-generated SDK suggestion against its API contract and a test. Use a logged schema/timeout error to explain Q Developer's error-pattern assistance and the evidence needed to verify its proposed fix.
- [ ] **Compare on paper:** Compare Amplify declarative/AI kit UI components, OpenAPI and Bedrock Flows; then single-agent, supervisor/specialist and ensemble patterns with Strands or Agent Squad. Scan the service appendix and flag unfamiliar choices for Day 25. Keep exam names alongside current names: Q Developer IDE plugins reach end of support on April 30, 2027, with Kiro as the migration path; Kendra and Q Business closed to new customers in July 2026 but remain in scope; Amazon Quick is now AWS Quick. Check the linked lifecycle notes before choosing a live lab.

**Official examples:** Amplify, OpenAPI, Bedrock Prompt Flows/chaining, Strands, AWS Agent Squad, Q Developer, CloudWatch Logs Insights and X-Ray (2.1.4, 2.5.2, 2.5.4-2.5.6). Kendra, Q Business and Quick are service-appendix comparisons.

**Exit test:** Write one service-choice question for each unfamiliar category.

**Evidence to keep:** One tool trace, an approval diagram, an inference choice for three traffic patterns, and a rollback plan.

**Resources:** [Domain 2](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html) · [AgentCore lab](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-get-started.html) · [Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html) · [API Gateway streaming](https://docs.aws.amazon.com/apigateway/latest/developerguide/response-transfer-mode.html) · [Classic lifecycle](https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html)

## Week 3 — Security, quality and operations (13 hours)

Use the assistant to test who can retrieve a document, how well it answers, and what one good answer costs.

### Day 15 — Tenant access and privacy (2 h)

- [ ] **Build/rehearse:** Derive retrieval filters and tool authorization on the server from authenticated identity. Test both fictional tenants, a forged tenant parameter and missing identity; reject unauthorized requests before retrieval. Inspect raw references and scope response caches by authorization and source/prompt/model versions.
- [ ] **Compare on paper:** Review IAM, KMS, VPC endpoints/PrivateLink, applicable Lake Formation controls, S3 Lifecycle retention, CloudWatch data-access monitoring and protected logging. Contrast Macie discovery, Comprehend PII detection and Guardrails masking/blocking. Bedrock inputs and outputs are not used to train AWS or third-party models under the published [Bedrock privacy FAQ](https://aws.amazon.com/bedrock/faqs/); customer-configured logs, retention, access and redaction still need controls. Content filters do not enforce tenant authorization.

**Official examples:** VPC endpoints, IAM, Lake Formation, CloudWatch, Comprehend PII, Macie, Bedrock native privacy/Guardrails, S3 Lifecycle and anonymization (3.2.1-3.2.3).

**Exit test:** Each tenant retrieves only its allowed policy; forged or missing identity cannot retrieve documents or reuse the other tenant's cached answer.

### Day 16 — Safety, governance and fairness (2 h)

- [ ] **Build/rehearse:** Configure or inspect input/output Guardrails and run a small set of harmless safety fixtures. Include prompt injection, unsupported factual claims and sensitive identifiers; record missed detections and false positives. Validate an answer's JSON Schema and cited evidence. Keep a policy decision, its owner and audit evidence.
- [ ] **Compare on paper:** Contrast moderation/toxicity evaluation, safety classifiers and automated adversarial regression. Compare synchronous with asynchronous streaming checks; async can expose unchecked chunks and cannot mask sensitive information. Place Comprehend, Guardrails, Lambda validation and API Gateway response filtering in a defense-in-depth diagram. For structured facts, trace text-to-SQL into validated, authorized, read-only queries and deterministic result formatting; generated SQL can still be wrong, and schema validity does not prove factual accuracy. Compare semantic-similarity/evidence checks with calibrated confidence scores published as custom CloudWatch metrics. Trace SageMaker model cards, Glue lineage/Data Catalog, CloudTrail and protected decision logs; add Lambda compliance checks and alert/remediation ownership. Sketch token-level redaction with buffering across token boundaries before release/logging. Compare two language groups as a fairness smoke test, and locate supported SageMaker Clarify/Model Monitor bias-drift monitoring; it does not automatically monitor arbitrary Bedrock answers.

**Official examples:** Guardrails, toxicity evaluation, text-to-SQL, Knowledge Bases, confidence/similarity verification, JSON Schema, Comprehend, Lambda, API Gateway, safety classifiers/adversarial tests, SageMaker model cards, Glue/Data Catalog, CloudTrail, CloudWatch Logs/custom confidence and fairness metrics, token-level redaction and policy checks (3.1.1-3.1.5, 3.3.1-3.3.4, 3.4.1-3.4.3). Clarify/Model Monitor add service-appendix context; fairness and confidence metrics require an evaluation method and instrumentation.

**Exit test:** Keep a policy decision, audit evidence and a disaggregated quality result.

### Day 17 — Evaluate retrieval, answers and tools (2 h)

- [ ] **Build/rehearse:** Create 10-15 labeled cases covering exact IDs, paraphrases, follow-ups, abstention, tenant isolation and tool failure; hold some out from tuning. Score retrieval precision/recall at k and latency separately from answer faithfulness, correctness, relevance, consistency, fluency and citations. Add tool-choice accuracy, completion rate, efficiency and multi-step reasoning quality using observed actions, intermediate results and evidence.
- [ ] **Compare on paper:** Inspect Bedrock Model Evaluations/RAG evaluation and a Bedrock agent evaluation approach; compare human review, an LLM judge and deterministic checks. Treat an LLM judge as another evaluator to validate. A tiny lab set is a smoke test, not a production acceptance sample.

**Official examples:** Bedrock Model Evaluations and agent evaluations, A/B/canary comparisons, LLM-as-a-judge, human feedback/annotation, retrieval relevance/context matching and multi-step reasoning assessment (5.1.1-5.1.3, 5.1.5-5.1.7). Relate these to the earlier evidence and fairness checks (3.1.3, 3.4.2).

**Exit test:** Identify a retrieval miss and a generation error on different cases.

### Day 18 — Cost, latency and quotas (1.5 h)

- [ ] **Build/rehearse:** Calculate cost per successful answer across tokens, embeddings, retrieval/reranking, Guardrails, storage and hosting. Measure first-token/total latency and inspect request/token quotas; propose one improvement and measure its quality trade-off.
- [ ] **Compare on paper:** Compare prompt/prefix caching, exact request hashing, semantic response caching and CloudFront edge caching, including model support, minimum prefixes, expiry, tenant scope and invalidation. Compare batching, compression/pruning, output caps, smaller-model routing, concurrent invocations and token-capacity headroom. For latency, consider independent parallel calls, precomputation, supported latency-optimized inference (currently a model/Region-limited preview) and the Priority service tier. Distinguish SageMaker endpoint auto-scaling from Bedrock-managed capacity.

**Official examples:** Semantic/prompt/edge caching, request hashing and result fingerprints, batching and capacity/utilization planning, model cascading, compression/pruning, precomputation, parallel calls, streaming, latency-optimized Bedrock inference, token/concurrency optimization and API profiling (4.1.1-4.1.4, 4.2.1, 4.2.3, 4.2.5-4.2.6).

**Exit test:** Propose one measured improvement for a burst and one for steady load.

### Day 19 — Observability and fault isolation (1.5 h)

- [ ] **Build/rehearse:** Sketch a dashboard and trace one failed request across retrieval, inference and downstream calls. Record latency, tokens, throttles, tool success/latency/frequency against baselines, index freshness and evaluation-derived quality metrics. Diagnose context overflow and one retrieval/tool failure; record repair and confirming evidence.
- [ ] **Compare on paper:** Correlate CloudWatch Logs/Logs Insights with instrumented X-Ray traces and protected Bedrock invocation logs; distinguish them from CloudTrail audit. Include user interactions, source/prompt/model versions, multi-agent handoffs, decision/action paths and output diffs for forensic investigation. Check that the chosen endpoint supports invocation logging: `bedrock-mantle` calls are currently excluded. For overflow, compare dynamic chunking, context selection and prompt compression, then retest the needed evidence. For retrieval failures, inspect stale sync, embedding/dimension mismatch, drift and index validation. Add AWS Cost Anomaly Detection and alert/remediation ownership; token/latency metrics alone cannot detect hallucinations.

**Official examples:** CloudWatch metrics, Logs/Logs Insights, Bedrock Model Invocation Logs, distributed/X-Ray tracing, tool and multi-agent coordination tracking, user-interaction/audit evidence, golden datasets, output diffs, reasoning-path tracing, dynamic chunking and prompt-observability pipelines (2.5.6, 3.3.4, 4.2.2, 4.2.6, 4.3.1-4.3.6, 5.2.1-5.2.5).

**Exit test:** Record symptom, first signal, repair and a confirming metric.

### Day 20 — Regression and release decisions (1 h)

- [ ] **Build/rehearse:** Use regression cases to tune two prompt/model configurations with supported temperature/top-p/top-k settings. Compare consistency and semantic drift, then assess held-out cases without tuning against those results. Write a release decision with a quality floor, latency limit and rollback owner.
- [ ] **Compare on paper:** Design an A/B test or canary with CloudWatch Synthetics user journeys. Outline Ground Truth/Augmented AI feedback annotation, protected logging, compliance checks and automated reporting in AWS Quick Sight or Managed Grafana covering cost, quality, policy violations and business impact.

**Official examples:** Bedrock Prompt Management/Prompt Flows A/B testing, LLM-as-a-judge, model-specific sampling parameters, continuous regression/deployment gates, human annotation/feedback, synthetic workflows, output validation and stakeholder reporting (1.6.4-1.6.5, 3.3.3-3.3.4, 3.4.2-3.4.3, 4.2.4, 5.1.2-5.1.5, 5.1.8-5.1.9, 5.2.5). Synthetics, Ground Truth, Augmented AI, Quick Sight and Managed Grafana are service-appendix examples.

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

- [ ] Audit the [blueprint checklist](#blueprint-checklist) you have updated throughout the month. Mark a task complete only when you can explain all its official skills and example choices in a new scenario. Sweep the technology and service appendices: compare serverless Lambda with ECS/EKS orchestration, Fargate compute and ECR image storage; then review IaC, data stores and enterprise integration. Give each unfamiliar item a use case and nearest alternative, and assign unresolved items a specific drill; extend the plan if they exceed the repair blocks. No cluster deployment is needed.

**Official appendix examples:** Serverless computing, container orchestration, ECS, EKS, Fargate, ECR, IaC, hybrid cloud and enterprise integration.

**Exit test:** Account for all 20 tasks and flag any untested skill.

### Day 26 — Official Practice Exam (3 h)

- [ ] Sit the untouched Official Practice Exam under its confirmed time limit and your approved allowance. Use elapsed-time checkpoints, answer every item and mark uncertain choices. Save its reported score format and feedback before reviewing explanations on Day 27. If unavailable in your account/language, use another reserved independent 75-question set and record its raw percentage; do not convert it to an AWS scaled score or apply the 800-point target.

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

- [ ] **1.1.3** Specify a reusable invocation component and two checks from the Well-Architected Generative AI Lens. — *Day 03, 12*

#### 1.2 Choose and manage models

- [ ] **1.2.1** Select a model using benchmarks, limitations, modality, context size, price and latency. — *Day 03*

- [ ] **1.2.2** Switch providers by configuration and name the adapter that handles API differences. — *Day 13, 24*

- [ ] **1.2.3** Design bounded retries, circuit breaking, regional routing and graceful degradation; distinguish inference profiles, cross-Region model deployment and model switching. — *Day 10, 11, 13, 24*

- [ ] **1.2.4** Trace a customized model through registration, release, rollback and retirement. — *Day 12*

#### 1.3 Prepare inputs

- [ ] **1.3.1** Reject a malformed record using Glue Data Quality, Data Wrangler or Lambda/code, and define a CloudWatch quality metric. — *Day 04*

- [ ] **1.3.2** Choose processing paths for text, a scanned PDF/image, an audio file and tabular data. — *Day 04*

- [ ] **1.3.3** Format Bedrock JSON/conversation inputs and compare a SageMaker endpoint's model-specific payload. — *Day 03, 04*

- [ ] **1.3.4** Compare Comprehend entity extraction, Bedrock reformatting and Lambda normalization; preserve source IDs and remove duplicates. — *Day 04*

#### 1.4 Design and maintain a vector store

- [ ] **1.4.1** Sketch sources, indexes and metadata; compare Knowledge Bases, OpenSearch Neural integration, RDS/S3 and DynamoDB metadata alongside a vector store. — *Day 05*

- [ ] **1.4.2** Define tenant, version, date, authorship and domain attributes; distinguish S3 metadata/tags from indexed retrieval metadata. — *Day 05, 15*

- [ ] **1.4.3** Compare sharding, separate domain indexes and hierarchical indexing, including their costs. — *Day 05, 19*

- [ ] **1.4.4** Trace documents and metadata from a repository/wiki connector to the index; check knowledge-base-type support. — *Day 04, 05*

- [ ] **1.4.5** Prove an updated document is searchable and detect a stale copy. — *Day 05, 19*

#### 1.5 Retrieve the right evidence

- [ ] **1.5.1** Compare fixed, semantic and hierarchical chunking with Lambda custom processing for a policy manual. — *Day 05, 06*

- [ ] **1.5.2** Select embeddings using domain fit, retrieval quality and dimensions; outline Lambda-driven batches and re-embedding after a model change. — *Day 05, 06, 18*

- [ ] **1.5.3** Select a managed retrieval path or a self-managed vector search deployment. — *Day 05*

- [ ] **1.5.4** Decide when keywords, vectors, hybrid retrieval or reranking will help. — *Day 06*

- [ ] **1.5.5** Choose Bedrock expansion, Lambda decomposition or Step Functions query transformation for a failed query. — *Day 06*

- [ ] **1.5.6** Expose the same retrieval capability through a tool schema or MCP client. — *Day 08, 09*

#### 1.6 Govern prompts

- [ ] **1.6.1** Set role instructions, output format and refusal conditions; place responsible-AI rules in Guardrails. — *Day 07*

- [ ] **1.6.2** Trace clarification through Step Functions, a custom Comprehend intent classifier and DynamoDB history. — *Day 07, 10*

- [ ] **1.6.3** Identify template approval/version evidence using Prompt Management, S3, supported CloudTrail events and CloudWatch access logs. — *Day 07, 16*

- [ ] **1.6.4** Map Lambda output checks, Step Functions edge-case tests and CloudWatch regression metrics to a failed prompt release. — *Day 07, 10, 20*

- [ ] **1.6.5** Revise an ambiguous prompt and measure whether formatting improves. — *Day 07, 20*

- [ ] **1.6.6** Draw a conditional Bedrock Flow with reusable prompt components and pre/post-processing validation. — *Day 07, 10*

A new policy is in S3, but the assistant quotes last month’s amount. Check the retrieved chunk, source version, sync status and filter before changing the model.

**Resources:** [AWS Domain 1 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html) · [Retrieve documentation](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html)

### Implementation and integration

Domain 2 / 26% / For integration questions, identify the caller, the owner of state, the execution boundary and the recovery path.

#### 2.1 Design agents and tools

- [ ] **2.1.1** Compare Strands and Agent Squad, and decide what belongs in session state, persistent memory or a business database. — *Day 09*

- [ ] **2.1.2** Decompose a request into an observable sequence of model/tool steps, explain ReAct, and bound execution. — *Day 08, 10*

- [ ] **2.1.3** Choose IAM boundaries, a timeout and a stop condition for a tool loop. — *Day 09, 10*

- [ ] **2.1.4** Compare a single model, supervisor/specialist coordination and ensemble aggregation; defend the overhead and selection logic. — *Day 14*

- [ ] **2.1.5** Distinguish API Gateway feedback collection from Step Functions human approval and execution resumption. — *Day 09, 10*

- [ ] **2.1.6** Validate tool arguments, handle an error and return a structured result. — *Day 08, 09*

- [ ] **2.1.7** Choose Lambda or ECS for an MCP server given runtime, dependency, connection and protocol-version needs. — *Day 09, 14*

#### 2.2 Deploy models

- [ ] **2.2.1** Compare a Bedrock invocation, provisioned throughput and a SageMaker endpoint. — *Day 11*

- [ ] **2.2.2** Diagnose loading/GPU memory pressure and size token-processing capacity for a containerized model. — *Day 11*

- [ ] **2.2.3** Route simple requests to a smaller model and measure the quality trade-off. — *Day 11, 18*

#### 2.3 Integrate enterprise systems

- [ ] **2.3.1** Connect a legacy application through APIs/events and explain its data-synchronization pattern. — *Day 13*

- [ ] **2.3.2** Place API Gateway, a Lambda webhook and EventBridge in interactive/background paths. — *Day 13*

- [ ] **2.3.3** Trace a federated caller through to its allowed model and data. — *Day 13, 15*

- [ ] **2.3.4** Trace hybrid/edge data paths, compare Outposts and Wavelength roles, and rule out disallowed processing Regions. — *Day 13, 24*

- [ ] **2.3.5** Place an evaluation gate, audit trail and rollback in a shared AI gateway release. — *Day 12, 13*

#### 2.4 Integrate model APIs

- [ ] **2.4.1** Choose synchronous invocation or a queued job for a given response deadline. — *Day 03, 13*

- [ ] **2.4.2** Trace Bedrock streaming through supported chunked HTTP/SSE or WebSocket integrations. — *Day 03, 13*

- [ ] **2.4.3** Coordinate bounded backoff, rate limits, timeouts and degradation; use X-Ray to trace service boundaries. — *Day 13, 18, 19*

- [ ] **2.4.4** Compare static, metrics-based and Step Functions content routing; explain API Gateway request transformation and supported prompt routing. — *Day 10, 11, 13, 24*

#### 2.5 Build application workflows

- [ ] **2.5.1** Design an API contract for streaming, token limits, timeouts and error responses. — *Day 13*

- [ ] **2.5.2** Choose OpenAPI, Amplify declarative/AI kit UI components or Bedrock Flows for an integration. — *Day 07, 14*

- [ ] **2.5.3** Sketch Step Functions document processing with Bedrock Data Automation and Lambda CRM enrichment. — *Day 04, 13*

- [ ] **2.5.4** Explain AI-assisted code generation, refactoring, testing and optimization; verify an SDK suggestion against its contract and a test. — *Day 14*

- [ ] **2.5.5** Choose between a Strands agent, multi-agent coordination and a prompt chain. — *Day 08, 14*

- [ ] **2.5.6** Use Logs Insights, X-Ray and a verified Q Developer error-pattern suggestion to locate an integration failure. — *Day 14, 19*

#### Case to rehearse

An overnight report can wait, a chat needs immediate feedback, and a human must approve a policy update. Pick an inference path and an orchestration pattern for each. Show how a failed tool call is recorded.

**Resources:** [AWS Domain 2 task guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html) · [Client-side tool use](https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html) · [Callback support](https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html)

### Safety, security and governance

Domain 3 / 20% / Use the tenant test, guardrail fixtures and audit trail to answer each prompt. Candidates report safety and PII controls inside scenarios from every domain.

#### 3.1 Apply safety controls

- [ ] **3.1.1** Place and test a filter on user input. — *Day 16*

- [ ] **3.1.2** Compare output moderation/toxicity checks, safe text-to-SQL result paths and streaming screening trade-offs. — *Day 16*

- [ ] **3.1.3** Verify cited evidence using grounding/similarity checks, calibrated confidence and JSON Schema; explain each check's limits. — *Day 16, 17*

- [ ] **3.1.4** Place independent checks at input, retrieval, tool execution and output. — *Day 15, 16*

- [ ] **3.1.5** Test injection/jailbreak detection with harmless automated fixtures and safety classifiers; measure misses and false positives. — *Day 16*

#### 3.2 Protect data

- [ ] **3.2.1** Trace private connectivity, applicable IAM/Lake Formation controls and server-enforced tenant access to retrieval, tools and response caches. — *Day 15*

- [ ] **3.2.2** Explain Bedrock's native training-data privacy and choose discovery, retention and redaction for sensitive data/logs. — *Day 15*

- [ ] **3.2.3** Mask identifiers while preserving enough information to answer the question. — *Day 15*

#### 3.3 Govern models and evidence

- [ ] **3.3.1** Build a model card and a lineage record that survives a model release. — *Day 16*

- [ ] **3.3.2** Follow a citation to the exact source, version and audit event. — *Day 04, 16*

- [ ] **3.3.3** Map organizational/regulatory requirements to controls, evidence, change approvers and escalation owners. — *Day 16, 20*

- [ ] **3.3.4** Detect misuse, bias drift and policy violations; place token-level redaction and auditable alerting/remediation. — *Day 16, 19, 20*

#### 3.4 Evaluate responsible AI

- [ ] **3.4.1** Explain an agent trace with evidence, custom CloudWatch confidence metrics and an escalation path. — *Day 08, 16*

- [ ] **3.4.2** Compare failure rates by subgroup and investigate a gap. — *Day 16, 17*

- [ ] **3.4.3** Translate policy into Guardrails, model-card limitations, Lambda compliance checks and an owner. — *Day 16, 20*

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

- [ ] **4.2.2** Separate query latency from relevance; compare index/query tuning and direct-store custom hybrid scoring. — *Day 06, 19*

- [ ] **4.2.3** Relate concurrency, batching and token quotas to throughput. — *Day 18*

- [ ] **4.2.4** Change temperature or top-p and compare results on a fixed dataset. — *Day 03, 20*

- [ ] **4.2.5** Size capacity from token traffic, utilization and required headroom. — *Day 11, 18*

- [ ] **4.2.6** Profile retrieval, model inference and downstream calls separately. — *Day 18, 19*

#### 4.3 Observe the system

- [ ] **4.3.1** Connect application traces, model calls and a business outcome. — *Day 19*

- [ ] **4.3.2** Chart tokens, quality drift, errors and cost anomalies; distinguish native metrics, invocation logs and custom evaluation metrics. — *Day 19*

- [ ] **4.3.3** Connect user interactions and model behavior to dashboards, business impact and forensic audit evidence. — *Day 19, 20*

- [ ] **4.3.4** Track tool success, latency, frequency and multi-agent handoffs against usage baselines. — *Day 09, 19*

- [ ] **4.3.5** Monitor freshness, vector-query latency and ingestion failures; choose an index optimization or data-quality repair. — *Day 05, 19*

- [ ] **4.3.6** Use golden cases, output diffs and reasoning/action-path traces to investigate a quality regression. — *Day 17, 19*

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

- [ ] **5.1.7** Score tool choice, task completion, efficiency and evidence-supported multi-step reasoning separately. — *Day 09, 17*

- [ ] **5.1.8** Present quality, cost and business-impact comparisons to stakeholders and outline automated reporting. — *Day 20*

- [ ] **5.1.9** Use synthetic user journeys and a canary to validate an update. — *Day 12, 20*

#### 5.2 Diagnose failures

- [ ] **5.2.1** Locate truncated evidence and compare dynamic chunking, context selection and prompt repairs; retest the answer. — *Day 19*

- [ ] **5.2.2** Use request validation and logs to isolate an API or tool-schema mismatch. — *Day 03, 19*

- [ ] **5.2.3** Compare prompt versions to reproduce a wrong answer. — *Day 07, 19*

- [ ] **5.2.4** Separate missing documents, embedding drift/model mismatch, bad chunking and poor ranking; retest after repair. — *Day 05, 06, 19*

- [ ] **5.2.5** Diagnose prompt confusion with CloudWatch Logs/X-Ray and catch template/schema regressions with versioned tests. — *Day 07, 19, 20*

#### Four scenarios to practice aloud

**The answer contradicts a policy.**

Inspect the returned passage first. Missing evidence points to ingestion, filtering or retrieval. If the correct passage is present, test prompting and answer faithfulness.

**Two tenants ask the same question.**

Use the authenticated tenant to restrict retrieval. Check raw references. Scope any response cache by authorization and relevant data/prompt versions before sharing an entry.

**A regional endpoint is throttled.**

Inspect the model and the quota for the invocation mode/profile actually in use. A geographic cross-Region inference profile routes the same model among Regions in one geography; a global profile routes among supported commercial Regions worldwide. Check residency, profile-specific IAM/SCP rules and quotas: geographic profiles require access to every destination Region, while global profiles require an SCP allowance for the `aws:RequestedRegion` value `unspecified`. Inference profiles do not apply to Provisioned Throughput. Regional routing does not guarantee recovery from throttling or failure; add bounded retries, circuit breaking and an explicit fallback/degraded path. Switching models requires separate selection logic.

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

- [ ] I completed an unseen final full mock under time. If the official mock reports on AWS's 100-1,000 scale, 800 or higher is a suggested personal buffer above the exam's 750 threshold, not an AWS requirement or pass guarantee. For a raw-percentage report or independent fallback, I recorded the raw score and provider's readiness guidance separately, without applying the 800-point target.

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

- [Official Practice Exam (English)](https://skillbuilder.aws/learn/HNPB91W7JE/official-practice-exam-aws-certified-generative-ai-developer--professional-aipc01--english/WQAJK2UA19) — Reserve for Day 26. Confirm enrollment, language, question count, time limit, score format and retake rules in the enrolled version before Day 01; its public page requires JavaScript and did not expose those details during this check. Plan a three-hour full-mock block and record the result as scaled or raw according to the actual report. Question reuse on retakes is unverified, so use the first attempt as your readiness signal.

- [Frank Kane/Sundog](https://www.sundog-education.com/) or [Tutorials Dojo](https://portal.tutorialsdojo.com/product-category/practice-exams/) — Choose one independent source and reserve complete, unseen 75-question sets; shorter sets are not full mocks. Verify current AIP-C01 coverage, authorship, full-set count and overlap before buying. The [Tutorials Dojo feedback thread](https://portal.tutorialsdojo.com/forums/discussion/practice-test-needs-revamp/) is anecdotal feedback, not a controlled comparison or a current verdict on its question bank. Use official examples to learn the format, and do not treat any practice percentage as a prediction of the AWS scaled score.

- [Technologies and concepts](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html) — Use on Day 25 to sweep hybrid cloud, IaC, containers and enterprise integration.

- [In-scope services](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html) — For each unfamiliar service, name one use case and its closest alternative. Start with exam-relevant services the schedule mentions briefly or not at all: Cognito, IAM Identity Center, WAF, Secrets Manager, DynamoDB, ElastiCache, Neptune, CloudFront and Lambda@Edge, SNS, Kinesis, Lex, Rekognition, SageMaker Clarify, Model Monitor, Ground Truth, Augmented AI, JumpStart, EKS/Fargate/ECR and Route 53.

- [Out-of-scope services](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-out-of-scope-services.html) — Use this and the exam guide to limit time spent on specialist topics.

- [Bedrock sample repository](https://github.com/aws-samples/amazon-bedrock-samples) — Choose a small example for invocation, RAG, agents or evaluation.

### Lab references

- [AgentCore managed harness](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-get-started.html) — Optional hosting comparison after the Strands tool exercise; use a prepared lab or run Strands locally if setup would exceed the block. Study Classic action groups from their lifecycle guide.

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

### Current behavior and lifecycle references

Use these to distinguish the exam guide's names from implementation choices available in your account:

- [Kendra availability](https://docs.aws.amazon.com/kendra/latest/dg/kendra-availability-change.html) and [Q Business history](https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/doc-history.html) — Both restrict new customers as of July 2026. AWS's general announcement and Q Business documentation differ on the exact July date; check the service-specific notice for lab access.
- [Q Developer IDE lifecycle](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/q-developer-ide-end-of-support.html) and [Quick rename](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-quick-aws-quick/) — The IDE plugin support ends April 30, 2027; Amazon Quick/Quick Sight became AWS Quick/Quick Sight on November 9, 2026. These changes do not remove the guide's named services from study scope.
- [MCP protocol/deployment update](https://aws.amazon.com/blogs/architecture/mcp-went-stateless-is-your-aws-mcp-server-deployment-well-architected/) — The July 28, 2026 revision makes the protocol core stateless; verify the versions your tools actually implement before applying that behavior.
- [Bedrock service tiers](https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html) and [latency-optimized inference](https://docs.aws.amazon.com/bedrock/latest/userguide/latency-optimized-inference.html) — Check model, Region, quota and pricing support; Priority and the latency-optimized preview are separate choices.

Candidate reports can suggest practice topics, but their topic counts, study hours and scores are self-reported. They do not establish exam weighting, a required study duration or a pass guarantee. The pretest's exact length/timing, practice-exam retake behavior, provider set counts, reschedule limits and delivery-specific break rules still require confirmation in the relevant account or policy before relying on them.

### Resource budget in USD

At review time, the exam lists at $300 and one month of individual Skill Builder starts at $29. The base subtotal is $329 before applicable tax, an independent question bank, personal AWS charges or further subscription months. An eligible unused 50% certification benefit reduces that subtotal to $179. Recheck prices and voucher eligibility before paying; extending the schedule can add a subscription month.

### Lab setup and cleanup

Complete these checks before Day 01; initial account/environment setup is outside the 50-hour revision budget:

- [ ] Confirm access and the actual length, timing and score format of the question set, pretest and final official exam in your chosen language, or reserve separate independent fallbacks. The three-hour pretest block is a planning allowance; add time if the enrolled assessment differs. Check that daily drills will not expose reserved questions.
- [ ] Request ESL +30 or other accommodations first, then book a provisional exam slot a few days after Day 28 to fix the deadline. AWS allows free rescheduling or cancellation until 24 hours before the appointment; check any reschedule limit in your certification account.
- [ ] Prepare Node.js/TypeScript, AWS SDK for JavaScript v3, AWS credentials and a least-privilege lab role. Verify access to two suitable Bedrock models, an embedding model and the selected vector store. Prepare Strands locally or in a managed lab; if choosing optional AgentCore hosting, verify its Region and required CLI/SDK first. Its quickstart may use Python separately from the TypeScript assistant.
- [ ] Prefer a managed Skill Builder lab when it supports the exercise. For personal AWS work, use fictional data, set a spending budget, and record every billable resource. Keep the application thin; a diagram and a worked failure case are sufficient for deployment, approval orchestration and hybrid-network comparisons.
- [ ] Remove resources after their final use. Delete the knowledge base and separately clean up its vector store/capacity, S3 objects/versions, endpoints, AgentCore resources and retained logs as applicable. Confirm deletion rather than assuming removal of one parent resource removes all dependencies. Keep only the small resources needed for later exercises within your budget.

Account-specific model access, quotas and paid Skill Builder enrollment must be confirmed in your account; public documentation alone cannot verify those entitlements. If setup or a required lab exceeds its block, extend the schedule instead of silently dropping the exit test.

**Resources:** [Exam pricing](https://aws.amazon.com/certification/certified-generative-ai-developer-professional/) · [Skill Builder pricing](https://aws.amazon.com/training/digital/) · [Certification benefits](https://aws.amazon.com/certification/benefits/)
