# Domain 1 research: models, data, retrieval and prompts

**Checked:** 2026-12-07. **Scope:** AIP-C01 Domain 1, 31% of scored content, all 6 tasks and 28 skills in the current English [official exam guide][G0] and [Domain 1 statements and examples][G1]. These are dated reads of AWS's /latest/ guide, not an invented guide version. Skill headings below are study labels; the linked guide defines the full scope.

**Status:** Domain research complete with explicitly blocked execution choices below. Documentation and selected sample source were inspected; no AWS account, model invocation, deployment, paid subscription, lab or learner result was tested. The [research review](../reviews/domain-01-research.md) records document verification separately. A later [same-day source audit](../reviews/2026-12-07-research-audit.md) re-fetched every cited source and added the missing items it records.

This note supports the existing [28-day, 50-hour roadmap](../plan.md). It adds no required hours, daily lessons, executable labs or question sets. Exercises below are design briefs for the existing build/rehearse and comparison blocks. The TypeScript policy assistant must keep two fictional tenants separate, cite evidence, abstain when evidence is missing and expose only a read-only tool.

## How to use the evidence

- **Published behavior** is attributed to official product/API documentation. Every source in the registers was checked on the date above; recommended sections and covered IDs appear there.
- **Research recommendations** are the service choices, trade-offs and proposed exercises below. They apply the documented capabilities to this project; they are not AWS defaults or predictions about question frequency.
- **Account observations:** none. Documentation availability does not establish permissions, model entitlement, quotas or successful execution.
- **Blocked implementation choices:** choose the actual Region, model/version, invocation mode, knowledge-base type, store and package versions before writing a runnable lab. Then confirm their joint support, current rates and account access. These blocks do not prevent research or diagram exercises.

Read by task: [1.1](#task-11--requirements-and-design), [1.2](#task-12--model-selection-and-lifecycle), [1.3](#task-13--input-validation-and-processing), [1.4](#task-14--vector-store-architecture-and-maintenance), [1.5](#task-15--retrieval), [1.6](#task-16--prompt-engineering-and-governance).

## Availability and interpretation checks

| Issue | Verified conclusion and handling |
|---|---|
| Exam baseline | Current guide identifiers and weights match the matrix: 98 unique skills across 20 tasks, including 28 Domain 1 skills. Read the full examples rather than treating the matrix labels as scope. [G0][G1] |
| Model compatibility | Use individual model cards for supported APIs, modalities, context, Regions and inference modes. A common Converse interface does not make every model feature interchangeable. Model activation, Marketplace prerequisites and additional account access are separate checks. [B2][B4] |
| Regional resilience | Inference profiles route a particular model across Regions; application fallback to another model is a different decision. Geographic routing can leave the source Region, and global routing can leave the geography. Profiles do not support Provisioned Throughput. [B5][B6] |
| Knowledge-base type | Fully managed retrieval uses managedSearchConfiguration, hybrid retrieval and managed reranking by default when using managed embeddings. Custom knowledge bases use vectorSearchConfiguration. Managed knowledge bases do not support the `startsWith` and `stringContains` metadata filters. Do not copy one type's settings into the other. The roadmap's Day 05 uses a custom knowledge base. [K8][K12] |
| Connector lifecycle | From 2026-09-30, creation of new Confluence, SharePoint, Salesforce and Web Crawler connectors on customer-managed knowledge bases is unsupported; existing connectors continue. Compare them on paper or use an eligible managed path. This does not remove the integration skill. [K6] |
| Hybrid-search documentation conflict | The user guide lists RDS, OpenSearch Serverless and MongoDB with a filterable text field; the API reference describes OpenSearch Serverless only. Use the common documented OpenSearch Serverless path for a later live comparison. Treat other store/API/SDK combinations as requiring confirmation, rather than promising support. [K9][K16] |
| Prompt governance | Prompt versions and variants are documented features. Human approval, release gates and regression decisions need surrounding workflow or application logic. CloudWatch stores metrics/logs; a validator must calculate pass/fail. [P1][P2][D2] |
| Protocol version | The published MCP 2026-07-28 revision has a stateless protocol core. Older client/server implementations can use earlier lifecycle rules. Choose compatible implementations and verify their actual version; stateless transport does not eliminate application conversation state. [T2][T3] |

## Task 1.1 — Requirements and design

Design from measurable business constraints, prove feasibility, and reuse components with explicit responsibilities. Main roadmap evidence: Day 03, with deployment/integration comparisons on Days 11–13.

### 1.1.1 — Requirements and architecture

- **Knowledge and services:** Translate a business goal into quality, latency, throughput, cost, residency, freshness and integration requirements. Trace identity → authorized retrieval → model → validated answer. Relevant building blocks are Bedrock, SageMaker AI, S3, a vector store, Lambda, API Gateway and workflow orchestration. The Generative AI Lens starts with workload scoping and success measures. [A1]
- **Selection and trade-offs:** Prefer Bedrock when supported managed models meet constraints and hosting work should be small. Consider SageMaker hosting when the model artifact, serving container or deployment controls are deciding requirements. Use retrieval-augmented generation (RAG: supplying retrieved evidence with a question) for changing policies; consider customization for persistent task/behavior needs. [A1][A2]
- **Limitations and traps:** Fluency is not evidence of policy accuracy. A prompt saying “tenant A only” is not authorization. Include data processing and fallback Regions in residency analysis, not just the application's Region. [A4][B6]
- **Exercise and inexpensive path:** In E01, draw a request for each tenant plus missing evidence and denied identity. Record a quality floor and latency/cost ceilings before choosing a service. A reviewed diagram costs no AWS usage; later Day 03 calls provide the actual feasibility evidence.
- **Read:** [A1], “Scoping” and “Model selection”; [A2], “Implementation steps”; [A4], the tenant-isolation discussion.

### 1.1.2 — Proof of concept

- **Knowledge and services:** A proof of concept tests a claim with representative inputs before wider deployment. Compare supported Bedrock models through the same TypeScript adapter, keeping test cases, prompt and generation limits controlled. Measure answer quality, time to first token, total latency, token use and estimated cost. [A3][T1]
- **Selection and trade-offs:** Use small direct SDK calls for a model/API hypothesis; add the knowledge base when the hypothesis concerns grounded answers. Prefer a narrow experiment over deploying every candidate architecture. A faster model wins only if it meets the same quality floor. [A2][A3]
- **Limitations and traps:** Generic benchmark leadership does not prove performance on fictional provider policies. A handful of successful requests does not establish production availability or tail latency. Keep held-out cases out of tuning. [A2]
- **Exercise and inexpensive path:** E01 compares two supported models on identical cases and reports whether each target was met. Inspect S1 and the JavaScript v3 examples first. A no-call alternative is an experiment sheet with unfilled result fields; it does not satisfy Day 03's measured exit test.
- **Read:** [A3], “Implementation guidance”; [T1], Converse/ConverseStream examples; [S1], overview and invocation cells.

### 1.1.3 — Reusable components and architecture checks

- **Knowledge and services:** Separate model adaptation, authenticated tenant policy, retrieval, prompt-version selection, output validation and telemetry. Apply the Lens practices for workload-specific model selection and quality/performance measurement. Use versioned CDK/CloudFormation definitions when provisioning later. [A1][A2][A3] The guide's “AWS WA Tool Generative AI Lens” example is a workload review: the AWS Well-Architected Tool applies lenses to a defined workload, and each lens has its own questions, best practices, notes and improvement plan. The Generative AI Lens is not listed in the Tool's Lens Catalog; AWS directs reviewers to import it as a custom lens from the public Well-Architected custom-lens GitHub repository. [A5][A6]
- **Selection and trade-offs:** A shared Bedrock adapter reduces duplicated request handling. Keep model-specific options explicit instead of hiding incompatibilities. Centralize common controls while allowing different latency or residency policies by workload.
- **Limitations and traps:** A shared wrapper cannot create unsupported model capabilities. Passing an architecture review is distinct from proving a running workload. Infrastructure reproducibility alone does not restore the correct model, prompt and index versions.
- **Exercise and inexpensive path:** E01 identifies each component's inputs, errors and owner; E08 adds a release manifest. Record two concrete Lens checks: justified model selection and measured quality/latency. Component contracts and a rollback diagram are sufficient for the comparison portion. Reading the lens questions in the documentation is enough; importing a custom lens into the WA Tool is optional and has not been tested here.
- **Read:** [A2] and [A3], “Implementation guidance”; [A5], “Lens availability”; [A6], lens types; [B1], request/response fields; [D4], model versions and lineage.

## Task 1.2 — Model selection and lifecycle

Choose models with evidence, make supported choices configurable, plan failures and control customized-model releases. Main roadmap blocks: Days 03, 10–13 and the evidence-selected Day 24 repair.

### 1.2.1 — Model capabilities and limitations

- **Knowledge and services:** Compare modality, language/domain fit, context budget, output limits, tool/streaming support, latency, price and hosting options. Bedrock model cards and workload tests answer different questions: supported capability versus achieved quality. [B2][A2]
- **Selection and trade-offs:** Start with models that meet mandatory residency and API requirements, then choose the least costly candidate meeting the quality/latency target. A smaller model can reduce spend; a larger one may improve difficult reasoning but still needs evidence. [A2]
- **Limitations and traps:** Context capacity includes instructions, retrieved material, conversation and generated output according to the selected model's rules. Model support does not imply account access. Check lifecycle before adopting a sample's model ID; migration is not automatic at retirement. For models launched on or after 2026-09-07, the model card can show an “EOL no sooner than” date and a 6-month or 45-day Legacy period. Once Legacy begins, new customers cannot adopt the model, existing customers may lose access after 15 days of inactivity, and new Provisioned Throughput or fine-tuning jobs cannot be created. Older models follow the separate legacy lifecycle page. [B2][B4][B7]
- **Exercise and inexpensive path:** E01 produces a two-model capability and measurement table. Offline, reject candidates against documented constraints without making calls; mark performance cells unmeasured.
- **Read:** [B2], selected model's “Supported APIs,” “Features” and “Regional availability”; [B7], lifecycle states; [A2], ground-truth testing.

### 1.2.2 — Configuration-driven provider switching

- **Knowledge and services:** API Gateway provides an application boundary, Lambda runs routing/adaptation code, and AppConfig distributes configuration. AppConfig supports validated configuration, staged changes and alarm-triggered rollback. The configuration may select model/provider, prompt and supported parameters. [D1]
- **Selection and trade-offs:** Use a shared Converse contract where supported, plus explicit adapters for model-specific InvokeModel bodies or SageMaker endpoint formats. Runtime configuration suits controlled operational changes; source-controlled static configuration is simpler when switching need not be immediate. [B1][I8]
- **Limitations and traps:** AppConfig does not translate incompatible payloads. API Gateway request transformation is not an automatic quality-aware router. “Without code modifications” requires the target provider's adapter and contract to exist first.
- **Exercise and inexpensive path:** E07 sketches a configuration change between two existing adapters, an unsupported-feature rejection and rollback. A local configuration file and stub adapters demonstrate the contract with no cloud resources; AppConfig deployment remains a later implementation option.
- **Read:** [D1], “AI configuration management,” validators and deployment benefits; [B1], base/model-specific parameters; [I8], Body, ContentType and response contract.

### 1.2.3 — Resilience and regional fallback

- **Knowledge and services:** Distinguish retrying a transient error, opening a circuit after repeated failures, probing recovery and serving a degraded response. Step Functions Retry/Catch controls workflow failures; a circuit breaker needs explicit state and recovery logic. [D2][D3]
- **Selection and trade-offs:** Use an eligible inference profile for same-model regional routing; use separate application configuration for switching models. A multi-Region application also needs data, identity, prompts and dependencies available in allowed locations. Degrading to a cited excerpt or a clear unavailable response can be safer than an unvalidated model fallback. [B5]
- **Limitations and traps:** Regional routing does not guarantee recovery from capacity pressure. Check destination-region IAM and service control policies (SCPs), invocation quotas and allowed processing geography. Geographic and global profiles have different policy requirements. Bounded retries avoid multiplied SDK/workflow retry storms. [B6][B8]
- **Exercise and inexpensive path:** E07 traces throttle → bounded retry → open circuit → approved fallback → recovery probe. Mock errors and a state diagram cost no inference. Record degraded quality, duplicate handling and the maximum attempt budget.
- **Read:** [D2], Retry/Catch, MaxAttempts, MaxDelaySeconds and JitterStrategy; [D3], implementation/state; [B5][B6], routing and policy requirements.

### 1.2.4 — Customized-model release and retirement

- **Knowledge and services:** Track base model, low-rank adaptation (LoRA: a small set of additional learned weights), adapter compatibility, serving image, evaluation and release versions. SageMaker Model Registry catalogs versioned model packages and approval status. SageMaker deployment guardrails support controlled endpoint updates and rollback. [D4][D5][D8] For the guide's automated deployment pipelines: with SageMaker-provided project templates, changing a model version to Approved initiates CI/CD deployment. Changing an Approved version to Rejected redeploys the latest version that remains Approved. Projects provide templates for CodeBuild/CodePipeline or third-party CI/CD; templates using CodeCommit have been unsupported since 2024-09-09. [D9][D10]
- **Selection and trade-offs:** Consider an adapted model for specialized behavior after simpler prompt/RAG approaches have been evaluated. Multi-adapter serving can share a base model, reducing duplication while introducing adapter-routing and compatibility management. Merge or load adapters only as supported by the selected serving stack. [D8]
- **Limitations and traps:** A registered/approved package is not proof that traffic was deployed successfully. Without a project template or your own event-driven pipeline, changing approval status deploys nothing. Deployment guardrails apply to real-time and asynchronous endpoints; check feature exclusions. Fine-tuning is not a substitute for continuously refreshed policy evidence. Training a model is outside this exercise. [D5][D9][A2]
- **Exercise and inexpensive path:** E08 traces registration → approval → canary → quality/error alarm → rollback → retirement, preserving model/prompt compatibility. A paper release is allowed on Day 12; no GPU endpoint or training job is needed.
- **Read:** [D4], registry workflow; [D9], approval-status transitions and CI/CD actions; [D10], project templates; [D5], endpoint types, traffic shifting and exclusions; [D8], “Multi-LoRA Serving.”

## Task 1.3 — Input validation and processing

Validate before indexing or inference; use the right modality processor and preserve the original evidence. Main roadmap blocks: Days 03–04.

### 1.3.1 — Input quality validation

- **Knowledge and services:** Check required fields, types, encoding, duplicates, dates, source IDs and extraction completeness. Glue Data Quality evaluates rules written in Data Quality Definition Language (DQDL); Data Wrangler provides visual preparation and quality reports; Lambda can implement focused validation. Emit rejection/freshness metrics to CloudWatch. [I1][I2]
- **Selection and trade-offs:** Use Glue for reusable checks across catalog/ETL datasets, Data Wrangler for interactive exploration, and deterministic TypeScript/Lambda rules for this small document path. Data Wrangler is integrated into SageMaker Canvas; do not assume an old Studio Classic screenshot is the current setup. [I2]
- **Limitations and traps:** A data-quality score is not model-answer accuracy. Glue rules cannot directly evaluate nested/list-type data without appropriate flattening. A metric does not quarantine records; pipeline code must route failures. [I1]
- **Exercise and inexpensive path:** E02 sends one valid policy through normalization and one malformed record to quarantine, recording reasons and source IDs. Run the same rules locally without Glue jobs or Canvas sessions.
- **Read:** [I1], “How it works,” “Considerations” and DQDL links; [I2], quality report and Canvas notice.

### 1.3.2 — Text, images, audio and tables

- **Knowledge and services:** Separate extraction from understanding. Transcribe converts speech to text; Textract Core extracts text, forms and tables; Bedrock multimodal models interpret supported inputs; Bedrock Data Automation produces structured representations from unstructured content. SageMaker Processing runs custom processing containers/jobs. [I3][I4][I5][I6]
- **Selection and trade-offs:** Choose Transcribe for speech and transcript features, Textract Core for layout/cell-level extraction, BDA for managed multimodal transformation, and Processing for dependencies or algorithms needing a custom batch environment. Direct multimodal inference avoids a separate extraction stage when the model supports the required input/output and traceability is adequate. [I3][I5][I6]
- **Limitations and traps:** A scanned PDF is not equivalent to clean text. Check language, format, size, mode and Region for the selected path. Textract Insights is a newer generative capability with its own availability; it should not be conflated with Core APIs. [I4][I5]
- **Exercise and inexpensive path:** E02 maps a policy paragraph, scanned table, short audio clip and CSV to processing paths. Use sanitized pre-extracted fixtures for comparison; implement only the roadmap's document path.
- **Read:** [I3], Processing job lifecycle; [I4], batch/streaming and availability; [I5], Core versus Insights; [I6], use cases.

### 1.3.3 — Model-specific inference inputs

- **Knowledge and services:** Understand JSON bodies, content types, message roles/content blocks, inference parameters and response parsing. Converse standardizes supported conversation calls; InvokeModel keeps model-specific request bodies. SageMaker InvokeEndpoint sends a body matching the deployed container's contract. [B1][I8][T1]
- **Selection and trade-offs:** Use Converse to reduce supported-provider request variation. Use a native invocation when a required model feature/API demands it. A SageMaker adapter must know the container's schema; endpoint hosting does not define one universal generative-model payload.
- **Limitations and traps:** With a Prompt Management prompt ARN, Converse forbids inline additionalModelRequestFields, inferenceConfig, system and toolConfig; define those through the managed prompt. Do not double-encode binary content when the selected SDK expects bytes. [B1]
- **Exercise and inexpensive path:** E01 reviews a Converse conversation, one native request and one endpoint contract. Local serialization/schema checks catch malformed requests without invoking a model; successful network behavior still requires later execution.
- **Read:** [B1], “Request,” “messages” and Prompt Management restrictions; [I8], request/response syntax; [T1], JavaScript v3 examples.

### 1.3.4 — Normalize and enrich source input

- **Knowledge and services:** Use deterministic code for whitespace, date/unit normalization and stable deduplication; Comprehend detects named entities; Bedrock can restructure ambiguous text. Preserve raw source, version and transformation provenance. [I7][P11]
- **Selection and trade-offs:** Use Lambda/local TypeScript when the rule is exact and reproducibility matters. Use entity extraction when categories such as organizations and dates are needed. Use generative reformatting when flexible language interpretation helps, accepting extra latency, cost and validation.
- **Limitations and traps:** Entity confidence describes the detected entity type, not whether the policy is true. Generated normalization can alter a limit, exception or effective date; keep and compare the source. Deduplication must not collapse different tenants' conflicting policies. [I7]
- **Exercise and inexpensive path:** E02 normalizes two equivalent dates, preserves a policy exception and keeps tenant-specific variants separate. Compare an inspected Comprehend response and a proposed Bedrock transformation against a local deterministic result; no API call is required for that comparison.
- **Read:** [I7], entity types, scores and DetectEntities/BatchDetectEntities; [P11], clear instructions and examples.

## Task 1.4 — Vector-store architecture and maintenance

Treat documents, vector representations, retrieval attributes, permissions and refresh as separate responsibilities. Main roadmap blocks: Days 04–05, with privacy and operations on Days 15 and 19.

### 1.4.1 — Architecture for semantic retrieval

- **Knowledge and services:** Embeddings represent meaning as numeric vectors; the store performs similarity search. Compare custom/managed Bedrock Knowledge Bases, OpenSearch neural integration, PostgreSQL/pgvector with S3 documents, and DynamoDB as a separate metadata/state store beside a vector database. OpenSearch ML connectors call Bedrock/SageMaker using an IAM role; a neural ingestion/search pipeline connects the model, embedding processor and vector index. [K1][V1][V7][K18]
- **Selection and trade-offs:** Knowledge Bases reduces ingestion/retrieval integration work. Direct OpenSearch gives search-pipeline control; Aurora can fit existing SQL/data operations. DynamoDB can track ingestion status or document metadata while the chosen vector engine owns vector queries. Do not infer a particular DynamoDB vector capability from the guide's architecture example.
- **Limitations and traps:** “Managed vector store functionality” does not mean all store choices are free or fully managed in the same way. Hierarchical chunking and a hierarchy of domain indexes are different designs. Service/engine versions govern neural plugin and connector behavior. [K2][V1][V7]
- **Exercise and inexpensive path:** E03 draws all four patterns with the owner of text, embeddings, metadata and identity. Build only the selected custom-KB path later; review the other diagrams at no AWS cost.
- **Read:** [K1], Knowledge Bases overview; [V1][V7], connector prerequisites; [K18], Aurora prerequisites.

### 1.4.2 — Retrieval metadata and tenant boundaries

- **Knowledge and services:** Define tenant, document/version ID, effective date, authorship and domain. Distinguish S3 object metadata/tags from Bedrock document metadata sidecars and indexed attributes. The custom S3 connector documents filename.extension.metadata.json in the same location, with a 10 KB maximum. [V5][K15]
- **Selection and trade-offs:** Use indexed metadata for filtering, object metadata/tags for source-object management, and a business store when more complex state is needed. Use numeric dates for numeric range filters, consistently encoded. Derive tenant constraints from authenticated server identity and combine them with user search filters.
- **Limitations and traps:** S3 tags are not automatically a retrieval authorization policy. With simplified sidecar values, metadata is filterable but excluded from embeddings; includeForEmbedding changes semantic representation. Tenant-specific answer instructions do not isolate data. [K15][A4]
- **Exercise and inexpensive path:** E03 designs sidecars for two conflicting policies; E05 tests forged/missing tenant identity before retrieval. Locally review filter construction and expected source IDs; the eventual live test must inspect raw references.
- **Read:** [K15], “Document metadata fields”; [V5], user-defined metadata; [A4], metadata-filter construction and authorization caveat.

### 1.4.3 — Index scaling and organization

- **Knowledge and services:** Distinguish shards (partitions), replicas (copies), domain-specific indexes and hierarchical retrieval. OpenSearch shard sizing balances distribution/recovery against per-shard CPU and memory overhead. Vector index memory, concurrency, ingestion rate and filters affect performance. [V2][V3]
- **Selection and trade-offs:** Split domain indexes when isolation, lifecycle or specialized query behavior justifies additional operations. A shared index with selective filters simplifies a small corpus. A hierarchy can narrow candidates but can misroute a query before the correct document is considered.
- **Limitations and traps:** More shards do not guarantee faster search. Managed OpenSearch domains and Serverless collections have different operational controls; do not apply domain shard instructions to Serverless. The service's general shard-size guidance is not a measured vector-search optimum for this corpus. [V3][V4]
- **Exercise and inexpensive path:** E03 compares a shared filtered index, separate provider/domain indexes and a parent-child retrieval scheme. Record fan-out, duplication, failure recovery and likely cost drivers. A paper capacity estimate avoids provisioning a cluster.
- **Read:** [V3], shard overhead/reindexing; [V2], k-NN memory/monitoring; [V4], Serverless vector collection limitations.

### 1.4.4 — Repository and wiki connectors

- **Knowledge and services:** Map repository authentication, document extraction, source IDs, metadata and deletion handling to ingestion. Bedrock connectors reduce source-specific code; a Lambda/Step Functions pipeline can fetch an authorized source API and stage supported documents in S3. [K6][K15]
- **Selection and trade-offs:** Prefer a supported connector when its source/type, authentication and refresh behavior match the requirement. Choose a custom export pipeline when a connector is unavailable or transformation/control is essential, accepting responsibility for retries and source-permission handling.
- **Limitations and traps:** Creating restricted custom connectors is not a valid new-account lab path. Successful ingestion does not establish end-user access: preserve source access policy and enforce the chosen application's retrieval authorization. Connector support differs by knowledge-base type and modality. [K6][K12]
- **Exercise and inexpensive path:** E03 traces an internal wiki → sanitized export → validation → S3 → index, including a permission change and deletion. Use local export fixtures rather than a paid enterprise repository or restricted connector.
- **Read:** [K6], restriction notice and supported types; [K12], managed source choices; [K15], connection/metadata configuration.

### 1.4.5 — Refresh and synchronization

- **Knowledge and services:** Use stable IDs/version checks, incremental sync, failure records and freshness probes. StartIngestionJob initiates source synchronization; a scheduler or S3 event can trigger orchestration. S3 events are delivered at least once, so design duplicate-safe handling. [K7][V6]
- **Selection and trade-offs:** Scheduled refresh is simpler when minutes/hours of staleness are acceptable. Event-driven ingestion reduces delay but adds duplicate handling, coalescing and retry work. Direct ingestion needs its own reconciliation with the authoritative source.
- **Limitations and traps:** Updating S3 alone does not prove the index changed. Sync processes additions, modifications and deletions; the docs describe metadata-only optimization only in certain cases, so do not guarantee every metadata edit avoids re-embedding. Prevent event loops when staging output. [K7][V6]
- **Exercise and inexpensive path:** E03 records the old retrieved passage, changes one policy, syncs, then checks new version and deletion. Offline, simulate the event/version ledger and stale-index detection; that does not complete Day 05's live retrieval exit test.
- **Read:** [K7], “How a knowledge base handles resyncs” and API workflow; [V6], delivery behavior and loop warning.

## Task 1.5 — Retrieval

Diagnose whether evidence was absent, poorly ranked or lost during generation before changing the model. Main roadmap blocks: Days 05–06, tool access on Days 08–09 and cost comparisons on Day 18.

### 1.5.1 — Document segmentation

- **Knowledge and services:** Fixed chunks bound text length; semantic chunking follows meaning; hierarchical chunking retrieves small children and returns broader parents. A custom transformation Lambda can supply specialized chunks using no built-in chunking and S3 intermediate storage. [K4][K5]
- **Selection and trade-offs:** Fixed sizes are a simple baseline. Preserve headings and exceptions together for policy documents. Hierarchical context can improve completeness but increase prompt tokens; overlap improves boundary coverage while duplicating storage/content.
- **Limitations and traps:** Hierarchical replacement can return fewer results than requested. No-chunking loses the documented page-number citation/filter capability. Do not assume the managed KB's chunking choices equal the custom path. A source's tables/figures can also affect returned context. [K4][K12]
- **Exercise and inexpensive path:** E04 compares the same “limit plus exception” passage under two segmentations, holding query/embedding constant. Inspect S3's four strategy sections, but do not deploy all its knowledge bases. Local text splitting and expected-source review are the low-cost rehearsal.
- **Read:** [K4], standard/hierarchical/semantic sections; [K5], transformation contracts; [S3], strategy examples. Plan cleanup from current service documentation rather than assuming the notebook supplies it.

### 1.5.2 — Embedding model and dimensions

- **Knowledge and services:** Choose embeddings for language, domain, modality and measured retrieval. Titan Text Embeddings V2, amazon.titan-embed-text-v2:0, accepts up to 8,192 tokens or 50,000 characters and offers 1,024 default, 512 or 256 dimensions. Similarity search is performed by the vector store. [K13] To evaluate “Amazon Bedrock embedding models,” compare more than Titan V2. The current Knowledge Bases list also includes Titan Embeddings G1 - Text (1,536 floating-point dimensions); Cohere Embed English and Multilingual v3 (1,024 dimensions, floating-point or binary); and Titan Multimodal Embeddings G1, Cohere Embed v3 Multimodal and Nova Multimodal Embeddings (1,024 dimensions). Titan V2 also offers binary vectors. Regional support varies by model. [K19]
- **Selection and trade-offs:** Smaller vectors reduce storage/search work but may reduce retrieval quality. Binary vectors reduce storage further, but the model must support them and Knowledge Bases currently stores them only in OpenSearch Serverless or OpenSearch Managed clusters; managed clusters need engine 2.16 or later. A multilingual model fits mixed-language policies; a multimodal model fits image or visual retrieval. Measure on exact codes and paraphrases rather than assuming dimensions determine quality. Lambda can orchestrate bounded batches of individual calls; that is distinct from a supported service batch-inference job. [K19][K2]
- **Limitations and traps:** Use matching document/query embedding configurations; changing models can require a new compatible index and re-embedding. Titan embeddings do not accept generation controls such as topP. Its multilingual/cross-language behavior needs workload evaluation, and embedding quotas are expressed in requests per minute. [K13][K2]
- **Exercise and inexpensive path:** E04 records embedding model/dimensions with every result and outlines retry/checkpoint behavior for a batch. Use a small fixed corpus for paid comparison; a local design exercise cannot claim equivalent Titan vectors or measured quality.
- **Read:** [K13], V2 limits/languages/inference types; [K19], “Supported models for vector embeddings” and vector types; [K2], vector field compatibility.

### 1.5.3 — Deploy and configure vector search

- **Knowledge and services:** Match embedding dimensions/type, vector index, text and metadata fields, permissions and network reachability. OpenSearch supports k-nearest-neighbor search; Aurora's Bedrock path needs supported PostgreSQL/pgvector, RDS Data API and Secrets Manager configuration. [V2][K18]
- **Selection and trade-offs:** Use custom Knowledge Bases to manage retrieval integration while retaining store selection. Direct-store access gives query control with more application work. S3 Vectors is another documented store choice for cost-sensitive/infrequent queries, but does not remove feature/latency checks or change the roadmap automatically. [K2]
- **Limitations and traps:** A database with some vector feature is not automatically a supported Bedrock store configuration. Check the selected engine/extension and schema. Removing the custom knowledge base does not delete its vector store. [K18][K11]
- **Exercise and inexpensive path:** E03 checks a store configuration against embedding/schema requirements and lists all billable dependencies. A prepared managed lab may reduce setup; local PostgreSQL/vector or in-memory rehearsal demonstrates concepts, not managed-service compatibility.
- **Read:** [K2], chosen-store tab; [K18], prerequisites and table/index setup; [V2], k-NN usage; [K11], deletion behavior.

### 1.5.4 — Keywords, semantics, hybrid search and reranking

- **Knowledge and services:** Keywords retain exact lexical signals; semantic search finds meaning; hybrid combines both; reranking reorders an initial candidate set against the query. Bedrock rerankers and direct OpenSearch search pipelines occupy different parts of that path. [K9][K14][V2]
- **Selection and trade-offs:** Try hybrid for exact policy codes plus natural language; rerank when useful candidates exist but order is poor. Tune candidate count against recall, latency and extra processing cost. A reranker cannot recover a document absent from its candidates.
- **Limitations and traps:** Custom KB search-type values are SEMANTIC/HYBRID, not a keyword-only mode or arbitrary score-fusion configuration. Hybrid needs a compatible store/text field; see the documentation conflict above. Managed retrieval follows its own fixed hybrid behavior and reranking options. [K16][K8]
- **Exercise and inexpensive path:** E04 contrasts exact ID, paraphrase and unrelated query on the same corpus. Compare one retrieval change to baseline, scoring retrieval separately from answers. Offline, inspect S4's requests and manually rank fixed candidates; label performance unmeasured.
- **Read:** [K9], search type; [K16], overrideSearchType; [K14], reranking workflow; [S4], Retrieve configuration.

### 1.5.5 — Query expansion, decomposition and transformation

- **Knowledge and services:** Expansion adds related query terms; decomposition splits a multi-part question; transformation rewrites it for a backend. Bedrock can generate expansions, Lambda can validate/decompose, and Step Functions can orchestrate bounded subqueries. RetrieveAndGenerate exposes QUERY_DECOMPOSITION through orchestration configuration. [K9][K17]
- **Selection and trade-offs:** Expand vocabulary mismatch; split “What are A's and B's limits?” into independently authorized retrievals; rewrite a follow-up using approved conversation context. Keep a simple retrieval baseline because extra calls increase cost and latency.
- **Limitations and traps:** Do not invent an expansion flag on Retrieve. Query rewriting can change the question, lose exact identifiers or infer the wrong tenant. Enforce the same server-side identity/filter on every subquery and bound fan-out.
- **Exercise and inexpensive path:** E04 maps one failure to each method and records original/transformed queries, expected source IDs and evidence coverage. Handwritten transformations over a local corpus rehearse the decision without paid orchestration or model calls.
- **Read:** [K9], “Query modifications” and RetrieveAndGenerate request nesting; [K17], supported transformation type; [D2], bounded workflow failures.

### 1.5.6 — Standard retrieval interfaces

- **Knowledge and services:** Expose a retrieval operation with validated query/filter inputs and structured text, source/version IDs and errors. Converse client-side tools return a tool-use request for the application to execute. MCP standardizes tool discovery/calls between a client and server; the application must still authorize access to business data. [P9][T4][T5]
- **Selection and trade-offs:** Use a function/tool schema for one model application; use MCP when several compatible clients need a shared tool interface. A standard HTTPS API is sufficient when protocol discovery adds little value. Keep the internal authorization/retrieval implementation reusable.
- **Limitations and traps:** The model's requested tenant/filter is untrusted. Client-side tool execution belongs to application code; match results to tool-use IDs and bound retries/timeouts. Verify tool/streaming support on the selected model. Protocol and SDK versions must agree. [P9][T3]
- **Exercise and inexpensive path:** E05 traces model → validated read-only retrieval → result/citation → answer, plus timeout and forged tenant input. A local tool/MCP stub costs no hosting; later live behavior must be tested separately.
- **Read:** [P9], tool-use request and tool result workflow; [T4], schemas, results, errors and security; [T5], authorization; [T3], lifecycle changes; [S6], basic tool example.

## Task 1.6 — Prompt engineering and governance

Treat instructions, context, versions, validation and workflow as distinct parts of a prompt system. Main roadmap blocks: Day 07, with workflow/governance/regression on Days 10, 16 and 20.

### 1.6.1 — Instructions and output constraints

- **Knowledge and services:** Separate role/task instructions, trusted evidence, user input, examples, output schema and abstention rule. Prompt Management stores reusable parameterized prompts; Guardrails applies supported content/privacy policies. Application validation checks structural and business constraints. [P1][P3][P11]
- **Selection and trade-offs:** Use deterministic schema validation for mandatory fields, model instructions for answer behavior, and Guardrails for supported safety controls. For the assistant, require source IDs and an evidence-based abstention rather than asking the model to sound confident.
- **Limitations and traps:** Instructions do not guarantee schema compliance or truth. Guardrails is not tenant authorization and is not applied to raw retrieved references at runtime; protect those explicitly. Check feature/model support rather than assuming one configuration covers all content. [P3][K8]
- **Exercise and inexpensive path:** E06 inspects three proposed outputs: valid cited answer, unsupported answer and malformed JSON. Run local validation over authored fixtures; later model-generated results need separate evaluation.
- **Read:** [P11], instruction/examples/output guidance; [P1], variables/variants; [P3], safeguard types; [K8], references warning.

### 1.6.2 — Clarification and conversation context

- **Knowledge and services:** Resolve ambiguity before retrieval when it changes the answer. DynamoDB can persist tenant/user-scoped history; the application selects history for subsequent requests. Step Functions can represent clarification stages. Comprehend custom classification can categorize intents after suitable training. [B1][P4]
- **Selection and trade-offs:** Use explicit application state for a small fixed dialog; use workflow orchestration for long-lived business steps. Use deterministic routing for a few exact commands, custom classification for stable labeled categories, or an evaluated model when language flexibility is important.
- **Limitations and traps:** Generic entity detection is not a ready-made custom intent classifier. Do not reuse one user's history for another tenant. DynamoDB TTL deletion is asynchronous; check expiry in application access rather than expecting immediate removal. Clarify a missing policy date without substituting a user-supplied tenant for authentication. [I9]
- **Exercise and inexpensive path:** E06 draws ambiguous question → clarification → stored context → authorized retrieval, with expiration and context-budget handling. A local state table and transcript fixtures avoid DynamoDB/classifier charges.
- **Read:** [B1], conversation messages; [P4], training versus inference and real-time/batch options; [I9], expiry/deletion behavior; [D2], timeout/error paths.

### 1.6.3 — Prompt versions, approval and audit

- **Knowledge and services:** Distinguish editable draft, saved version, experiment variant and deployed reference. Combine Prompt Management with a versioned S3/source repository, approval workflow and release manifest. CloudTrail records supported API activity; configured invocation/application logs provide different evidence. [P1][P2][P7][P8]
- **Selection and trade-offs:** Managed prompt versions simplify reuse; a repository/S3 workflow fits code-reviewed templates but needs its own release controls. Use a pinned prompt version for reproducibility and an auditable configuration change for promotion/rollback.
- **Limitations and traps:** A saved version is not evidence of human approval. CloudTrail is not a full prompt/output archive. Check event classification and selectors: retrieval/flow and other runtime operations can require explicitly enabled data events. To track runtime use of a managed prompt, record `RenderPrompt` data events for the `AWS::Bedrock::Prompt` resource type. Guardrail evaluations during model invocation appear as `ApplyGuardrail` data events for `AWS::Bedrock::Guardrail`. Data events incur charges. Invocation logging is disabled by default and endpoint-dependent. [P7][P8]
- **Exercise and inexpensive path:** E06 records prompt hash/version, model/config, reviewer decision and rollback reference; a local manifest and simulated audit rows suffice for design. Keep sensitive prompts out of committed logs.
- **Read:** [P2], draft/version behavior; [P8], management/data events; [P7], supported endpoints/destinations and configuration.

### 1.6.4 — Prompt quality and regression

- **Knowledge and services:** Lambda or test code checks schemas, required citations, abstention and expected facts. Step Functions can run edge cases and aggregate outcomes; CloudWatch receives calculated regression metrics and alarms. Bedrock evaluation distinguishes retrieval evidence quality from generated-answer quality. [P10][D2]
- **Selection and trade-offs:** Use deterministic checks for exact requirements and a human or validated model judge for semantic quality. Fix the model, cases and retrieval inputs when isolating a prompt change; vary one factor where possible.
- **Limitations and traps:** CloudWatch cannot infer correctness from latency/token metrics. Well-formed JSON can still contain a wrong limit. Keep held-out evaluation independent from tuning, and do not expose reserved pretest/mock items as regression fixtures.
- **Exercise and inexpensive path:** E06 compares two prompt versions on approved, missing-evidence and conflicting-policy cases. Require no cross-tenant evidence, valid citations and appropriate abstention before promotion. Local fixture checks are free of AWS usage; model/judge calls need a separate budget.
- **Read:** [P10], retrieve-only versus retrieve-and-generate metrics; [A3], measurement guidance; [D2], orchestrated failure handling.

### 1.6.5 — Iterative prompt refinement

- **Knowledge and services:** Improve instructions, input structure, examples and output specification based on classified failures. Prompt Management supports comparing variants. The guide includes chain-of-thought instruction patterns; study the intent of decomposing a task and checking steps, without treating generated explanations as proof. [P1][P11][G1]
- **Selection and trade-offs:** Repair an ambiguous instruction before increasing model size. Change retrieval when the source evidence is missing. A more explicit prompt can improve consistency while consuming more context and tokens; compare the same cases before and after.
- **Limitations and traps:** “Think step by step” is not a correctness guarantee, and model-specific reasoning features should not be assumed portable. Request a short answer justification grounded in source passages or inspect tool actions/intermediate results; avoid using hidden reasoning as a required audit artifact.
- **Exercise and inexpensive path:** E06 changes one vague output rule and assesses format, factual support, abstention and cost together. Draft variants and score fixture outputs offline; leave actual improvement unclaimed until a controlled run and fresh retest.
- **Read:** [P11], clear structure/examples; [P1], prompt variants/testing; [A3], quality alongside runtime measures.

### 1.6.6 — Conditional prompt chains

- **Knowledge and services:** Bedrock Flows, called Prompt Flows in the guide, connects prompt, condition, knowledge-base and Lambda nodes. Node input/output expressions transfer data; Lambda supplies custom pre/post-processing. Published flow versions are immutable snapshots and aliases select a deployed version. [P5][P6]
- **Selection and trade-offs:** Use a fixed chain for a known sequence, branching when validated input/results determine the next step. Use Step Functions when durable business orchestration or broader integration requirements decide. An agent fits model-directed tool planning but needs additional bounds.
- **Limitations and traps:** A natural-language instruction to branch is not a configured condition node. Flow execution does not remove IAM, input validation, timeout or error handling requirements. A flow alias is distinct from a prompt version. [P5][P6]
- **Exercise and inexpensive path:** E06 draws normalize → retrieve → evidence-present condition → answer/abstain → validate, then an error and rollback path. Inspect S5 without invoking it. A reviewed diagram fits the comparison block; deployment is unnecessary.
- **Read:** [P6], condition, prompt and Lambda nodes; [P5], test/version/alias workflow; [S5], Prompt Management and Flows sections.

## Exercise options and cost controls

These are proposed evidence targets, not runnable lab instructions or completed exercises. Keep each option inside its mapped roadmap block; do not add every optional comparison to the build.

| Brief | Existing days | Proposed evidence | Low-cost alternative and practical limit |
|---|---|---|---|
| E01 — Requirements, adapter and two-model proof | 03; architecture comparisons 11, 13 | Constraint sheet, request contracts and a controlled quality/first-token/total-time/token/cost comparison. | Read T1/S1 and use local adapters/fixtures. Offline design cannot replace Day 03's measured result. |
| E02 — Validate and normalize | 04 | Valid record → ingestion-ready text; malformed record → quarantine; source/version provenance and modality-choice table. | Local TypeScript validation with pre-extracted fictional PDF/audio/table text. Do not deploy Glue/Canvas/Processing merely to compare them. |
| E03 — Index, metadata and refresh | 05; 15, 19 follow-up | Store configuration, tenant/date/version attributes, old/new retrieved passage, deletion check and freshness signal. | Review one architecture and mock sync ledger locally. A small local vector index teaches mechanics but does not verify the AWS integration or the required live update. |
| E04 — Controlled retrieval change | 06; cost follow-up 18 | Fixed corpus/queries, baseline, one change, expected evidence IDs, retrieval relevance/coverage and latency; answer scoring separate. | Manually rank a few candidates or use local lexical/vector search. Use only a tiny capped paid corpus when AWS behavior is needed. |
| E05 — Read-only retrieval tool | 08–09; authorization 15 | Tool contract, validated arguments, rejected forged identity, cited structured result, timeout/error trace. | Local tool/MCP server or stub; no AgentCore deployment required. |
| E06 — Prompt versions and workflow | 07; 10, 16, 20 follow-up | Known-good prompt version, schema/citation/abstention checks, clarification/conditional-flow diagram and rollback rule. | Local templates, fixture validation and reviewed diagrams. They cannot substantiate model-quality improvements. |
| E07 — Routing and resilience | 10–11, 13; repair 24 when selected | Configuration-to-adapter map, allowed Regions, retry budget, circuit states, degraded response and recovery probe. | Mock throttles/outages and inspect policies on paper. No real regional outage or duplicate deployment needed. |
| E08 — Customized-model lifecycle | 12 | Base/adapter/image/version manifest, registry approval, staged release, alarm, rollback and retirement diagram. | Paper exercise explicitly fits the roadmap. No training, GPU endpoint or extra runtime is required. |

For later paid exercises, price the **selected** model/Region/mode before making calls. Estimate input tokens × input rate plus output tokens × output rate, then add applicable embeddings, retrieval/reranking, parsing/chunking, Guardrails, orchestration, storage and hosting. Normalize by successful policy answers, not just requests. Prices and billing units vary; there is no verified dollar estimate until the deployment choices exist. The current [Bedrock pricing page][B9] is the starting point, not a promise of free usage.

Inventory separately billed resources before execution: vector-store capacity/storage, Aurora/database resources if chosen, S3 data/versions/intermediate outputs, SageMaker endpoints/jobs, Lambda/workflows/queues, secrets/keys, private endpoints and retained logs where used. Delete resources after their final use and verify cleanup. Custom-KB deletion leaves the vector store behind. Semantic chunking has extra model-processing cost. [K11][K4]

No local rehearsal requires a new paid service. An already available managed training lab is an option only after confirming its entitlement, services and time limits. No enrollment was checked here.

## AWS samples inspected

Checked source commit: **f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc**, repository commit timestamp **2026-11-20T20:14:55Z**. These immutable links identify the inspected files. Source inspection does not mean execution, verified outputs or a complete security review.

| Sample | Skills / recommended cells | Use and constraints |
|---|---|---|
| [S1 — Converse introduction][S1] | 1.1.2, 1.2.1, 1.3.3; overview, Converse/stream calls. | Request/response pattern. Python notebook; use T1 for the main TypeScript implementation. Recheck listed model IDs and access instructions. |
| [S2 — Metadata filtering][S2] | 1.4.2, 1.5.4; sidecars and Retrieve filters. | Inspect filter construction. The sample is not a complete authenticated tenant boundary. Provisioning helpers create billable resources. |
| [S3 — Advanced chunking][S3] | 1.5.1; fixed, semantic, hierarchical and Lambda sections. | Compare contracts without deploying its multiple knowledge bases. Its introductory statement about the limited built-in options conflicts with its later sections; K4 is authoritative. |
| [S4 — Retrieve and hybrid search][S4] | 1.5.4–1.5.5; retrieval configuration and prompt assembly. | Illustrates candidate retrieval separately from answer generation. Older Claude/model references and LangChain dependencies need rechecking; do not run installation cells blindly. |
| [S5 — Prompt Management/Flows][S5] | 1.6.1, 1.6.3, 1.6.6; create/manage prompts, flow/version/alias calls. | API sequence, not built-in human approval or regression enforcement. Use current P1/P5/P6 contracts before adapting. |
| [S6 — Converse function calling][S6] | 1.5.6; basic tool definition, tool-use response and tool result. | Replace weather/web examples with the fictional read-only policy lookup; validate identity and arguments in application code. |

The notebooks use Python/boto3 and are supporting reading. The main assistant stays TypeScript with AWS SDK for JavaScript v3. No framework, package lock or protocol implementation was selected or installed; pin exact runtime/SDK/dependency versions in any later lab.

## Source register and recommended sections

All entries below were retrieved and relevant content read on **2026-12-07**. Source labels resolve to exact external URLs at the end of this file. Sections are given by heading rather than guessed URL fragments. Unless noted above, these support published behavior; exercise designs and project choices remain research recommendations.

### Scope and architecture

| Source | Recommended sections / supported claim | Covered IDs |
|---|---|---|
| [G0 — Exam guide][G0] | Content outline and target-job boundaries; domain weights. | Domain baseline |
| [G1 — Domain 1][G1] | Every task/skill statement and its examples. | All 28 |
| [GC — Concepts][GC], [GS — Services][GS] | Non-exhaustive appendix scope; relevant items reviewed separately below. | Appendix context |
| [A1 — Generative AI lifecycle][A1] | Scoping, model selection, development/integration and deployment. | 1.1.1–1.1.3, 1.2.4 |
| [A2 — GENPERF02-BP03][A2] | Ground-truth model tests, supported customization decisions and documented selection. | 1.1.1–1.1.3, 1.2.1, 1.2.4 |
| [A3 — GENPERF01-BP02][A3] | Quality and runtime measures, implementation guidance. | 1.1.2–1.1.3, 1.6.4–1.6.5 |
| [A4 — Tenant-aware retrieval architecture][A4] | Tenant instruction versus authorization; server-built filters. Blog supports architecture, not exam scope. | 1.1.1, 1.4.2, 1.6.1 |
| [A5 — Generative AI Lens][A5] | “Lens availability”: import the lens into the WA Tool as a custom lens from the public GitHub repository. | 1.1.3 |
| [A6 — WA Tool lenses][A6] | Lens Catalog versus custom lenses; per-lens questions, best practices, notes and improvement plan. | 1.1.3 |

### Models, resilience and deployment

| Source | Recommended sections / supported claim | Covered IDs |
|---|---|---|
| [B1 — Converse][B1] | Request/messages, inference fields, prompt-ARN restrictions, conversation context and SDK bytes. | 1.1.3, 1.2.2, 1.3.3, 1.6.2 |
| [B2 — Models at a glance][B2] | Follow each candidate's card for APIs, features, context and regional availability. No selected model's access tested. | 1.2.1, 1.3.2, 1.5.6 |
| [B4 — Model access][B4] | Default access, activation/Marketplace prerequisites and separate account-level access. | 1.1.2, 1.2.1 |
| [B5 — Cross-Region inference][B5] | Geographic/global comparison; profile scope and Provisioned Throughput exclusion. | 1.1.1, 1.2.3 |
| [B6 — Geographic profiles][B6] | Processing locations, IAM and SCP requirements. | 1.2.3 |
| [B7 — Model lifecycle][B7] | Active/Legacy/EOL for models launched on or after 2026-09-07; EOL-no-sooner-than date, 6-month/45-day Legacy periods, 15-day inactivity access loss and customization/Provisioned Throughput limits. | 1.2.1, 1.2.4 |
| [B8 — Scaling and throughput][B8] | Quotas, retries/backoff and throttling investigation. | 1.2.3, 1.5.2 |
| [B9 — Pricing][B9] | Selected model and feature's billing units; reprice before execution. | All paid exercise options |
| [D1 — AppConfig][D1] | AI configuration management, validators, rollout/rollback. | 1.2.2 |
| [D2 — Step Functions errors][D2] | Retry/Catch, attempt/delay limits, jitter and fallback transitions. | 1.2.3, 1.5.5, 1.6.2–1.6.4 |
| [D3 — Circuit breaker guidance][D3] | Intent, state, considerations and Step Functions implementation. | 1.2.3 |
| [D4 — Model Registry][D4] | Version groups, metadata, lineage, approval and deployment workflow. | 1.1.3, 1.2.4 |
| [D5 — Deployment guardrails][D5] | Real-time/async scope, blue/green and rolling updates, alarms/exclusions. | 1.2.4 |
| [D8 — Model optimization][D8] | Multi-LoRA Serving and supported serving-stack considerations. | 1.2.4 |
| [D9 — Model approval status][D9] | Approval-status transitions and the CI/CD action each triggers with SageMaker-provided project templates. | 1.2.4 |
| [D10 — SageMaker Projects][D10] | MLOps/CI/CD templates using CodeBuild/CodePipeline or third-party tools; CodeCommit templates unsupported since 2024-09-09. | 1.2.4 |
| [T1 — JavaScript v3 examples][T1] | Converse, streaming and native Bedrock Runtime examples. SDK version family verified; exact package release deferred. | 1.1.2, 1.3.3 |

### Input processing

| Source | Recommended sections / supported claim | Covered IDs |
|---|---|---|
| [I1 — Glue Data Quality][I1] | DQDL, catalog/ETL entry points, score definition and nested-data limitation. | 1.3.1 |
| [I2 — Data Wrangler][I2] | Canvas integration notice, preparation and quality reports. | 1.3.1 |
| [I3 — SageMaker Processing][I3] | Managed processing job/container, input/output and resource lifecycle. | 1.3.2 |
| [I4 — Transcribe][I4] | Speech-to-text, batch versus streaming and Region/language links. | 1.3.2 |
| [I5 — Textract][I5] | Core extraction versus Insights; choose by output/mode/availability. | 1.3.2 |
| [I6 — Bedrock Data Automation][I6] | Multimodal transformation and assistant/document use cases. | 1.3.2 |
| [I7 — Comprehend entities][I7] | Entity types, confidence and synchronous/batch operations. | 1.3.4 |
| [I8 — InvokeEndpoint API][I8] | Container-specific Body/ContentType contract and response/errors. | 1.2.2, 1.3.3 |
| [I9 — DynamoDB TTL][I9] | Expiration timestamps and asynchronous deletion; application checks remain necessary. | 1.6.2 |

### Ingestion, stores and retrieval

| Source | Recommended sections / supported claim | Covered IDs |
|---|---|---|
| [K1 — Knowledge Bases][K1] | Retrieval/generation responsibilities and supported architectures. | 1.4.1 |
| [K2 — Store prerequisites][K2] | Chosen-store field mapping, dimensions, permissions and S3 Vectors discussion. | 1.4.1, 1.5.2–1.5.3 |
| [K4 — Chunking][K4] | Fixed/semantic/hierarchical behavior, no-chunking citation limitation and cost. | 1.5.1 |
| [K5 — Custom transformations][K5] | Lambda/S3 contracts and no-chunking option. | 1.5.1 |
| [K6 — Data sources][K6] | Connector restriction date, supported types/modality considerations. | 1.4.4 |
| [K7 — Synchronization][K7] | StartIngestionJob, incremental changes and metadata-only caveat. | 1.4.5 |
| [K8 — Retrieve][K8] | Managed/custom configuration differences, default reranking, raw references. | 1.4.1, 1.5.4, 1.6.1 |
| [K9 — Query configuration][K9] | Search-type prerequisites, filters and query modification. Note API-reference conflict above. | 1.4.2, 1.5.4–1.5.5 |
| [K11 — Delete KB][K11] | Custom vector-store resource remains after KB deletion. | 1.5.3, cleanup |
| [K12 — Create managed KB][K12] | Managed/custom embeddings, supported source/chunking choices. | 1.4.1, 1.4.4, 1.5.1 |
| [K13 — Titan embeddings][K13] | V2 dimensions/limits, language caveat and RPM quota note. | 1.5.2 |
| [K14 — Rerankers][K14] | Candidate reranking and integration choices. | 1.5.4 |
| [K15 — Custom S3 connector][K15] | Document metadata fields, naming/size, includeForEmbedding and sync. | 1.4.2, 1.4.4 |
| [K16 — Vector-search API type][K16] | Search configuration values and narrower hybrid-support description. | 1.5.4 |
| [K17 — Query-transformation API type][K17] | QUERY_DECOMPOSITION enum. | 1.5.5 |
| [K18 — Aurora integration][K18] | PostgreSQL/pgvector, Data API, Secrets Manager and table/index prerequisites. | 1.4.1, 1.5.3 |
| [K19 — Supported KB models][K19] | Embedding models, Regions, vector types and dimensions. | 1.5.2 |
| [V1 — OpenSearch ML connectors][V1], [V7 — Connector creation][V7] | Bedrock/SageMaker integration, IAM and plugin configuration. Older example model IDs require lifecycle checks. | 1.4.1 |
| [V2 — OpenSearch k-NN][V2] | Vector mapping/search and memory/monitoring considerations. | 1.4.3, 1.5.3–1.5.4 |
| [V3 — Sharding][V3] | Partition sizing, overhead and reindexing considerations for managed domains. | 1.4.3 |
| [V4 — Serverless vector search][V4] | Collection behavior/limitations distinct from provisioned domains. | 1.4.3 |
| [V5 — S3 metadata][V5] | Object/user metadata, distinct from indexed retrieval attributes. | 1.4.2 |
| [V6 — S3 events][V6] | At-least-once delivery, destinations and execution-loop warning. | 1.4.5 |

### Prompts, tools and evidence

| Source | Recommended sections / supported claim | Covered IDs |
|---|---|---|
| [P1 — Prompt Management][P1] | Variables, variants, testing and integration workflow. | 1.6.1, 1.6.3, 1.6.5 |
| [P2 — Prompt versions][P2] | Editable draft and deployable snapshot/version. | 1.6.3 |
| [P3 — Guardrails][P3] | Safeguard types and scope; supplement application validation. | 1.6.1 |
| [P4 — Comprehend classification][P4] | Custom model training versus classification; intent-category use case. | 1.6.2 |
| [P5 — Bedrock Flows][P5] | Test, immutable version, alias and invocation workflow. | 1.6.6 |
| [P6 — Flow nodes][P6] | Condition evaluation, prompt nodes and Lambda input/output contracts. | 1.6.6 |
| [P7 — Invocation logging][P7] | Disabled default, supported bedrock-runtime operations/destinations; bedrock-mantle excluded. | 1.6.3 |
| [P8 — CloudTrail][P8] | API activity, event classification and explicit data-event selectors, including `RenderPrompt` (`AWS::Bedrock::Prompt`) and `ApplyGuardrail` (`AWS::Bedrock::Guardrail`). | 1.6.3 |
| [P9 — Client-side tools][P9] | Application executes tool-use requests and returns results; model-specific support. | 1.5.6 |
| [P10 — RAG metrics][P10] | Retrieval relevance/coverage versus answer correctness/faithfulness/citation metrics. | 1.6.4 |
| [P11 — Prompt design][P11] | Clear instructions, examples and response structure. | 1.3.4, 1.6.1, 1.6.5 |
| [T2 — MCP specification][T2], [T3 — Published revision][T3] | Architecture, tools, authorization and 2026-07-28 lifecycle. No client/server implementation tested. | 1.5.6 |
| [T4 — MCP tools][T4], [T5 — MCP authorization][T5] | Tool schemas/results/errors/security and protocol authorization requirements. | 1.5.6 |

## Appendix context and remaining gaps

The [technology appendix][GC] and [service appendix][GS] were read separately from the 28 skills. This note researches the Domain 1 subset: RAG/vector stores, prompts, model/API integration, evaluation, resilience, configuration, release control and their supporting services. Every relevant example in the Domain 1 skill statements is addressed above, including the easily missed WA Tool Generative AI Lens review, non-Titan Bedrock embedding models, approval-triggered deployment pipelines, Data Wrangler, OpenSearch neural integration, DynamoDB beside a vector store, LoRA, MCP, Comprehend intent classification and prompt approval/regression examples.

It does **not** complete all 20 appendix concepts or all 106 named services/features. The matrix retains the broader service-category backlog; do not mark a whole category researched because Bedrock or one database was examined. The existing Day 14/25 sweep still applies.

| Finding | Classification | Resolution or next evidence |
|---|---|---|
| No account/model/store environment or exact SDK/framework versions selected | Execution blocker only | Before a runnable lab: verify chosen model card, Region/mode, active lifecycle, access, package versions, quotas and rates; record actual commands/results. Research and offline diagrams can proceed. |
| Hybrid support differs between current user guide and API type | Qualified risk | Recorded with both sources. Use the shared documented OpenSearch Serverless path first; verify other store/SDK combinations before teaching an executable claim. |
| Connector restrictions and older AWS sample instructions | Qualified risk | Preserve exam examples, use supported sources or paper comparisons, and update IDs/contracts before execution. Samples are unexecuted. |
| Dense Days 05 and 07 | Qualified risk | All Domain 1 examples are retained, but one build plus concise comparisons must fit the existing block. The research note is reference material, not a requirement to read every linked page that day. Record uncompleted comparisons for existing repair blocks; propose a plan change only if evidence shows the exit test cannot fit. |
| Day 03/05 require observations that offline substitutes cannot provide | Qualified risk | Do not mark those exit tests passed from diagrams. Prepare access outside the revision budget as the roadmap specifies; record a blocked exit test if access remains unavailable. |
| No detailed lessons, executable labs, questions or cloud resources produced | Acceptable choice | Matches this research request. Generation, execution and learner states remain separate. |

[G0]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html
[G1]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html
[GC]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html
[GS]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html
[A1]: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lifecycle.html
[A2]: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf02-bp03.html
[A3]: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/genperf01-bp02.html
[A4]: https://aws.amazon.com/blogs/machine-learning/customize-answers-per-tenant-in-amazon-bedrock-managed-knowledge-base/
[A5]: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/generative-ai-lens.html
[A6]: https://docs.aws.amazon.com/wellarchitected/latest/userguide/lenses.html
[B1]: https://docs.aws.amazon.com/bedrock/latest/userguide/conversation-inference.html
[B2]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-cards.html
[B4]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html
[B5]: https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html
[B6]: https://docs.aws.amazon.com/bedrock/latest/userguide/geographic-cross-region-inference.html
[B7]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-lifecycle.html
[B8]: https://docs.aws.amazon.com/bedrock/latest/userguide/scaling-throughput-best-practices.html
[B9]: https://aws.amazon.com/bedrock/pricing/
[D1]: https://docs.aws.amazon.com/appconfig/latest/userguide/what-is-appconfig.html
[D2]: https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html
[D3]: https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/circuit-breaker.html
[D4]: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry.html
[D5]: https://docs.aws.amazon.com/sagemaker/latest/dg/deployment-guardrails.html
[D8]: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-inference-architecture-and-best-practices-on-aws/model-optimization.html
[D9]: https://docs.aws.amazon.com/sagemaker/latest/dg/model-registry-approve.html
[D10]: https://docs.aws.amazon.com/sagemaker/latest/dg/sagemaker-projects-whatis.html
[I1]: https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html
[I2]: https://docs.aws.amazon.com/sagemaker/latest/dg/data-wrangler.html
[I3]: https://docs.aws.amazon.com/sagemaker/latest/dg/processing-job.html
[I4]: https://docs.aws.amazon.com/transcribe/latest/dg/what-is.html
[I5]: https://docs.aws.amazon.com/textract/latest/dg/what-is.html
[I6]: https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html
[I7]: https://docs.aws.amazon.com/comprehend/latest/dg/how-entities.html
[I8]: https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html
[I9]: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html
[K1]: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html
[K2]: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-setup.html
[K4]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html
[K5]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-custom-transformation.html
[K6]: https://docs.aws.amazon.com/bedrock/latest/userguide/data-source-connectors.html
[K7]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-data-source-sync-ingest.html
[K8]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html
[K9]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
[K11]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-delete.html
[K12]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-managed-create.html
[K13]: https://docs.aws.amazon.com/bedrock/latest/userguide/titan-embedding-models.html
[K14]: https://docs.aws.amazon.com/bedrock/latest/userguide/rerank.html
[K15]: https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html
[K16]: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_KnowledgeBaseVectorSearchConfiguration.html
[K17]: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_agent-runtime_QueryTransformationConfiguration.html
[K18]: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraPostgreSQL.VectorDB.html
[K19]: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-supported.html
[V1]: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ml-amazon-connector.html
[V2]: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/knn.html
[V3]: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/bp-sharding.html
[V4]: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/serverless-vector-search.html
[V5]: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingMetadata.html
[V6]: https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html
[V7]: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/ml-create.html
[P1]: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html
[P2]: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management-deploy.html
[P3]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html
[P4]: https://docs.aws.amazon.com/comprehend/latest/dg/how-document-classification.html
[P5]: https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html
[P6]: https://docs.aws.amazon.com/bedrock/latest/userguide/flows-nodes.html
[P7]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
[P8]: https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html
[P9]: https://docs.aws.amazon.com/bedrock/latest/userguide/tool-use-client-side.html
[P10]: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-evaluation-metrics.html
[P11]: https://docs.aws.amazon.com/bedrock/latest/userguide/design-a-prompt.html
[T1]: https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/javascript_bedrock-runtime_code_examples.html
[T2]: https://modelcontextprotocol.io/specification/2026-07-28
[T3]: https://blog.modelcontextprotocol.io/posts/2026-07-28/
[T4]: https://modelcontextprotocol.io/specification/2026-07-28/server/tools
[T5]: https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization
[S1]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/introduction-to-bedrock/converse_api/01_converse_api.ipynb
[S2]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/rag/knowledge-bases/features-examples/03-optimizing-accuracy-retrieved-results/metadata_filtering.ipynb
[S3]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/rag/knowledge-bases/features-examples/03-optimizing-accuracy-retrieved-results/advanced_chunking_options.ipynb
[S4]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/rag/knowledge-bases/features-examples/01-rag-concepts/03_customized_rag_retreive_api_hybrid_search_langchain.ipynb
[S5]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/agents-and-function-calling/bedrock-flows/Getting_started_with_Prompt_Management_Flows.ipynb
[S6]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/agents-and-function-calling/function-calling/function_calling_with_converse/function_calling_with_converse.ipynb
