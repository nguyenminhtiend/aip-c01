# Domain 3 research: AI safety, security and governance

**Checked:** 2026-12-07. **Scope:** AIP-C01 Domain 3, 20% of scored content, all 4 tasks and 15 skills in the current English [exam guide][G0] and [Domain 3 statements and examples][G3]. The full skill statements and their examples were read. The skill headings below are study labels, not replacements for AWS's wording. `/latest/` is a retrieval location, not an invented guide version.

**Status:** Source research complete; selected implementation and account checks are blocked before execution. Current product/API documentation, AWS architecture guidance and three pinned AWS samples were inspected. The [research review](../reviews/domain-03-research.md) records document verification. A later [same-day source audit](../reviews/2026-12-07-research-audit.md) re-fetched every cited source, corrected one redirected citation and added the missing items it records. No AWS resources, SDK/model calls, lab results, assessment results or learner mastery were tested.

This note supports the unchanged [28-day, 50-hour roadmap](../plan.md), particularly Days 15–16. It creates no daily lessons, executable labs or question sets. Exercise briefs below are candidates for the existing time blocks, not extra required hours. Preserve the TypeScript assistant, AWS SDK for JavaScript v3, two fictional tenants, cited policy evidence, abstention and one read-only tool.

## Evidence and interpretation rules

- **Published behavior:** source references identify current documentation and recommended sections in the [source register](#verified-source-register). All registered sources were checked on the date above.
- **Design recommendation:** workload decisions, example policies, test designs and metrics below apply those facts to this project. They are not AWS defaults or predictions of exam question frequency. An “exam trap” is a technical distinction that is easy to miss.
- **Account observation:** none. Reachable documentation does not establish model access, permissions, quotas, subscription access or feature compatibility in an account.
- **Execution blocked:** select and record exact Node.js/SDK/validator versions, model/version, Region, endpoint, knowledge-base type, guardrail policies/tier/version, language and inference mode before a runnable lab. Confirm their joint support, quotas, costs and account permissions. Do not copy sample model IDs or Python API syntax into the TypeScript assistant.
- **Governance evidence:** a control, a model card and a service's compliance eligibility do not themselves establish the application's regulatory compliance. Map the actual obligations to controls, evidence and accountable owners; have the appropriate organization owner resolve requirements. [A1][A3][A4][A5]

Task navigation: [3.1 safety](#task-31--input-and-output-safety), [3.2 security/privacy](#task-32--data-security-and-privacy), [3.3 governance](#task-33--governance-and-compliance), [3.4 responsible AI](#task-34--responsible-ai).

## Current availability and behavior checks

| Issue | Verified behavior and study consequence |
|---|---|
| Blueprint baseline | The current five domain pages still contain 20 tasks / 98 skills. D3 has task skill counts 5/3/4/3. Weights remain 31/26/20/12/11, totaling 100%. Appendices remain non-exhaustive; mentions do not establish question frequency. [G0][G3][GC][GS] |
| Guardrails integration | Inference-time Guardrails uses supported models on `bedrock-runtime`; `bedrock-mantle` does not support that integration. Check each model's feature card, rather than inferring support from its modality. Standalone `ApplyGuardrail` evaluates supplied content independently of the model that produced it, including content from external or SageMaker-hosted models. [B5][B6][B10] |
| New detect-only API | `InvokeGuardrailChecks` requires no pre-created guardrail. It returns scores for content, prompt-attack and sensitive-information checks; the application owns thresholds, blocking and redaction. Its current Regions are N. Virginia, Ohio, Oregon, London, Stockholm, Tokyo and Sydney. It is supporting context, not a replacement for the guide's Guardrails examples. [B16] |
| Tier and residency | Standard tier for content/topic/grounding policies uses cross-Region guardrail inference. Standard contextual grounding is available in a smaller Region set than other tiered policies. For example, the current Standard grounding list includes Tokyo but not Singapore; general tier availability includes both. Inspect the guardrail profile destinations separately from the model's inference profile. Retest thresholds when switching tiers. [B8][B11][B17] |
| What is actually screened | Knowledge Base Guardrails applies to user input/generated responses, not retrieved references. Converse Guardrails does not assess tool results, tool definitions or generated tool-call arguments. Those need explicit application checks before reuse, disclosure or execution. [K4][B5][B9] |
| Selective evaluation ambiguity | An “Important” box in the Converse guide says that once any `guardContent` block is present, all unwrapped content is “skipped entirely.” A later example on the same page says a word filter still evaluates unwrapped text. Record this filter-specific conflict; do not promise that unwrapped content is always excluded or always protected. System prompts need their own `guardContent` to be assessed. [B5] |
| Comprehend prompt safety | Comprehend's pre-trained prompt-safety classifier uses `ClassifyDocument` for English text up to 10 KB and returns `SAFE_PROMPT`/`UNSAFE_PROMPT` scores. It is no longer available to new customers; accounts that used it in the last 12 months keep access. AWS names Guardrails as the alternative. Toxicity and PII detection are unaffected. Treat the classifier as an exam “safety classifier” example and a paper comparison, not a planned lab path. [C3][C4] |
| Streaming | Default synchronous screening buffers/scans chunks before release. Asynchronous screening can release unsafe chunks before detection and cannot mask sensitive information. Contextual relevance can be determined only after the whole response has streamed. For a requirement to validate everything before disclosure, buffer the complete answer and perform the required checks before release. [B7][B8][A1] |
| Privacy versus retention | The Bedrock FAQ states AWS/model providers do not use inputs/outputs to train their models. That is separate from service-side retention and abuse review. Current retention controls are Region/account/project/model dependent; `store=false` or disabled application logging does not guarantee zero retention. A `none` retention mode rejects models that require retention. Review selected-model terms and abuse-detection exceptions before handling sensitive data. [P2][D1][D7][D8] |
| CloudTrail classification | Current Bedrock docs classify `Converse`, `ConverseStream` and the basic Invoke operations as management events. Knowledge-base retrieval, agent calls and `ApplyGuardrail` require appropriate data-event selectors; data events are not on by default and incur charges. Do not apply the shortcut “all inference is a data event.” CloudTrail is not a full prompt/answer transcript. [D5] |
| Model Monitor access | SageMaker Model Monitor is no longer open to new customers; existing customers can continue. Retain it and Clarify bias-drift concepts for the service appendix, with a paper comparison or explicit evaluation-to-CloudWatch path for this assistant. This is not evidence that the exam removed them. [N2][N8][GS] |
| Agent tracing access | Exam “Bedrock agent tracing” refers to the documented agent trace. Bedrock Agents is now Agents Classic and closed to new customers from July 30, 2026. Inspect a trace structure on paper if unavailable; the roadmap's Strands path remains separate. [B21][B22] |
| Glue lineage | Current Glue Data Catalog Lineage supports default capture for supported service releases, including Glue 6.1+ Spark jobs with required permissions. Capture is best effort; a job can succeed without a lineage event. A custom document-to-chunk-to-answer path still needs application provenance. Lineage is not a compliance access-audit log. [N4][N5][N6] |

## Task 3.1 — Input and output safety

**Official task:** implement input and output safety controls. Know where to validate a request, retrieved context, a tool action and a response; distinguish live enforcement from offline evaluation. The main choices are Bedrock Guardrails, Comprehend, deterministic Lambda/application checks and Step Functions for multi-stage moderation. API Gateway can enforce the reviewed API contract and transform supported responses; it is not a semantic fact-checker. More checks add latency/cost and false positives, so choose them against the actual policy and measure misses. Main block: Day 16, with authorization prerequisites on Day 15 and evaluation follow-up on Day 17. Exercises E01/E02/E07; sources [B2][B5][B6][C3][T2][T3][A1].

### 3.1.1 — Input moderation

- **Required knowledge and services:** Distinguish harmful-content categories, denied topics, exact word lists, sensitive-information filters and prompt-attack detection. Configure input policies and a reviewed guardrail version. An integrated Converse request supplies `guardrailConfig`; a separate `ApplyGuardrail` call can screen input before retrieval or inference. Lambda owns validation/branching; Step Functions is useful when moderation requires several stages, review or durable error handling. [B2][B5][B6][B29][T3]
- **Selection and trade-offs:** Use integrated checks for a supported straightforward model request. Use standalone screening to stop rejected content before retrieval, apply one policy across model providers, or inspect a separate boundary. Use deterministic validation for a known request schema/size constraint. A custom classifier adds model/runtime/evaluation work; a managed guardrail reduces that work but still needs policy tuning. [B6][B16][A1]
- **Limitations and exam traps:** A prompt instruction is not mandatory policy enforcement. `InvokeModel` prompt-attack detection requires tagged user input; tags and Converse `guardContent` are different request mechanisms. Use an unpredictable per-request tag suffix where tags apply. Missing/failed safety checks need an explicit reject or unavailable path, not silent continuation. `ApplyGuardrail` can intervene by masking as well as blocking; use the masked output after masking. When no action is taken its `outputs` array is empty. [B4][B5][B6][B13]
- **Exercise and low-cost alternative:** E01 places a fictional out-of-scope-topic rule before the model, covers allowed/rejected input and a checker timeout, and records expected versus observed action. Local canned responses or a reviewed diagram avoid model charges; they cannot establish actual detection quality.
- **Read:** [B2], policy types; [B5], “Call the Converse API with guardrails”; [B6], call flow and output handling; [B4], “Filtering prompt attacks”; [B13], tag suffix; [T3], integration patterns.

### 3.1.2 — Output safety and deterministic result paths

- **Required knowledge and services:** Apply output content/PII policies before display and use offline moderation/toxicity evaluations to assess the model/configuration. Comprehend toxicity detection and Bedrock judge-based harmfulness metrics serve different evaluation designs. For structured policy facts, distinguish generating SQL, authorizing/validating a query, executing a read-only query and formatting its rows. Knowledge Bases `GenerateQuery` exposes SQL separately; `Retrieve` on structured sources executes retrieval, while `RetrieveAndGenerate` adds generated prose. [B6][B7][B25][B26][C3][K3]
- **Selection and trade-offs:** Choose a fixed authorized lookup and deterministic formatter for an exact policy amount. Use guarded generation for explanations over documents. Use text-to-SQL when flexible structured-data questions justify its validation and database controls. Use synchronous or whole-answer buffering when sensitive content must never reach the caller before screening; asynchronous checks favor earlier delivery at a disclosure risk. [K3][B7][A1]
- **Limitations and exam traps:** Generated SQL is not guaranteed correct, safe or authorized. Validate parsed operations/tables, scope tenant access in the trusted backend/database, restrict the execution role, bound work and parameterize values. Deterministic execution of incorrect SQL still produces an incorrect answer; generated narration can invent facts after a correct query. `GenerateQuery` currently requires English and uses geographic cross-Region inference. An offline toxicity score does not enforce a live response policy. [K3][A1][B25]
- **Exercise and low-cost alternative:** E02 compares a grounded answer with a fictional authorized table lookup and deterministic result formatting. E07 traces checked versus unchecked stream release. Use a local tiny table or worked diagram; no Redshift, SageMaker endpoint or evaluation job is required for the comparison.
- **Read:** [B7], both streaming modes; [K3], API distinctions, accuracy and cross-Region considerations; [B25], harmfulness/stereotyping; [B26], programmatic toxicity metrics; [C3], toxicity API constraints.

### 3.1.3 — Grounding, accuracy and structure

- **Required knowledge and services:** Retrieval-augmented generation (RAG) supplies evidence; citation checks verify which passage supports which claim. Bedrock Knowledge Bases returns cited references and metadata. Contextual grounding compares source, query and answer for grounding and relevance. Semantic similarity measures relatedness, while a confidence estimate requires calibration against labeled outcomes. JSON Schema checks structure; supported Bedrock structured outputs can constrain syntax during generation. [K2][K4][B8][B18][O1]
- **Selection and trade-offs:** Use authoritative retrieved evidence for changing policy facts, a deterministic check for exact identifiers/amounts, and grounding checks for source-supported prose. Similarity can help find candidate evidence but cannot settle a contradiction. Use schema validation for the response contract; combine it with evidence/authorization checks. Optional Automated Reasoning checks fit formalizable policy rules and return findings for the application to handle. [B8][B18][B19][A1]
- **Limitations and exam traps:** A valid JSON object, citation, high retrieval score or fluent explanation does not prove truth. A grounding check cannot establish that its source is current, true or authorized. Its scores are not calibrated probabilities of correctness. Current grounding limits are 100,000 source characters, 1,000 query characters and 5,000 answer characters; thresholds run from 0 to 0.99. Standard and Classic scores differ. Structured outputs supports a subset of JSON Schema Draft 2020-12, and token-limit truncation can still leave incomplete JSON. Anthropic native citations and structured outputs are currently incompatible; application citation fields/validation are a separate design. [B8][B18]
- **Exercise and low-cost alternative:** E02 covers an unsupported amount, irrelevant but source-true text, a missing source, a stale policy and valid JSON containing a false fact. Compare the same held-out examples before/after one change. Local source/answer review and schema checks are cheap but do not measure a managed grounding service.
- **Read:** [K2], `citations`/`retrievedReferences`; [B8], scores, limits and API qualifiers; [B18], schema subset, stop reasons and supported features; [B19], policy scope and non-streaming/English-only limits.

### 3.1.4 — Independent controls at each boundary

- **Required knowledge and services:** Trace authentication → server authorization → input checks → authorized retrieval → validated read-only tool → output validation/encoding → protected response/logs. Comprehend can pre-screen supported text: it offers PII detection and toxicity scoring, plus prompt-safety classification for eligible existing accounts only; Bedrock Guardrails applies configured model-content rules; Lambda/application code validates schemas, values, citations and tool contracts; API Gateway applies supported request/response transformations. [C1][C3][B5][B6][T2][A1]
- **Selection and trade-offs:** Choose each layer for a different failure: IAM/resource policy for AWS access, a server-derived filter for tenant retrieval, a content check for inappropriate text, and schema/destination encoding for safe consumption. Use Step Functions when coordination needs durable branches; keep a simple synchronous handler for the small assistant when sufficient. Additional layers need separate failure handling and observability. [D2][K1][T3][A1]
- **Limitations and exam traps:** A network boundary cannot authorize a document; content filters cannot decide tenant ownership. IAM under a shared backend role does not automatically distinguish end-user tenants. API mappings can remove known fields but do not establish semantic safety. Knowledge Base references and tool-use fields are not automatically screened by the attached guardrail. Enforce read-only behavior at the tool/permissions boundary. [K4][B5][B9][T2][A1]
- **Exercise and low-cost alternative:** E03 draws the two-tenant path and E01 places checks and failure branches on it. Use a local validator with fictional records or a reviewed boundary diagram. An allowed diagram is design evidence; Day 15 still needs the actual authorization behavior tested later.
- **Read:** [A1], all three security layers; [B5], tool-use evaluation exclusions; [K4], retrieved-reference warning; [T2], transformations; [L1][L2], scope of data-lake filtering.

### 3.1.5 — Adversarial-input detection

- **Required knowledge and services:** Distinguish attempts to override developer instructions, bypass safety rules and expose confidential configuration. Include indirect injection in documents/tool output as a separate trust boundary. Relevant controls are Guardrails prompt-attack filters, optional detect-only safety checks, input normalization/validation, scoped tools and an automated adversarial regression workflow. Comprehend's prompt-safety classifier is another safety-classifier example, but it is closed to new customers. Sanitization means normalizing/validating the allowed input format, not trusting it as instructions. [B4][B5][B16][A1]
- **Selection and trade-offs:** Use a classifier for meaning-based screening, deterministic checks for known encodings/size/schema constraints, and authorization to limit what a compromised model could access. Compare filter strengths on the same allowed and adversarial fixtures: blocking everything can appear secure while making the assistant unusable. [B4][A1][A4]
- **Limitations and exam traps:** Prompt-attack detection is probabilistic, not a guarantee; current prompt-leakage detection is Standard-tier functionality. The integrated filter does not evaluate tool results or tool definitions, and Converse excludes generated tool arguments from guardrail evaluation. Screening a serialized copy explicitly still does not replace tool authorization. Automated Reasoning is not prompt-injection protection. [B4][B5][B19]
- **Exercise and low-cost alternative:** E01 proposes harmless instruction-override and fictional secret-marker fixtures at user/document/tool boundaries; record missed detections, false blocks and unauthorized actions separately. E07 retests a fresh held-out variant after a change. Rehearse locally without live harmful prompts or copying sample evaluation results.
- **Read:** [B4], attack types and exclusions; [B16], scores versus application action; [C3], “Prompt safety classification”; [C4], availability change; [S3], labeled-test/evaluation loop; [A1], alternate-path and behavior checks.

## Task 3.2 — Data security and privacy

**Official task:** implement data security and privacy controls. Trace identity and every data copy, not just the inference call. Compare PrivateLink/IAM/KMS for access and transport, applicable Lake Formation controls for integrated analytics, Macie for discovery in S3, Comprehend for supported live text detection, Guardrails for blocking/masking and Lifecycle for retention. Detection does not grant access or erase retained originals. Main block: Day 15; exercise E03/E04. Sources [D1][D2][D7][D8][L1][L2][C1][M2][R1][A1].

### 3.2.1 — Private connectivity and tenant authorization

- **Required knowledge and services:** Identify the application role, model/retrieval service role, resource permissions, network path and authenticated end user. Bedrock Runtime and Agents Runtime have different interface endpoint services; private DNS and endpoint policies determine how callers reach them. KMS protects applicable stored artifacts/logs with matching key permissions. Lake Formation offers table/row/column/cell controls through supported query engines, not a universal filter on every copied dataset. CloudWatch supplies metrics/alarms; CloudTrail supplies supported API audit events. [D1][D2][D9][L1][L2][D5][O3]
- **Selection and trade-offs:** Use private endpoints when a private service path is required, IAM for allowed AWS operations/resources and application authorization for tenant document/tool/cache access. For this project, the server derives the mandatory tenant restriction from validated identity, combines it with permitted relevance filters and rejects missing/forged identity before retrieval. Separate stores/roles can strengthen boundaries at added cost/operational overhead. Use Lake Formation where the source/query engine actually integrates with it. [K1][L2][A1]
- **Limitations and exam traps:** PrivateLink does not move the Bedrock model into your VPC, authorize a user or prevent a separately permitted public invocation path. Endpoint policies only govern traffic through that endpoint. Model-generated implicit filters and client tenant parameters are relevance inputs, not authorization. An upstream Lake Formation grant does not automatically govern vectors copied to another store. Cache keys and session access must preserve the same permission boundary. [D2][K1][L1][L2][A1]
- **Exercise and low-cost alternative:** E03 specifies positive tests for both tenants and negative tests for forged identity, missing identity, direct retrieval/tool calls, raw references and another tenant's cache/session. Rehearse IAM/private-path policies on paper to avoid endpoint hourly charges; local authorization tests do not verify AWS enforcement.
- **Read:** [D2], endpoint suffixes, private DNS and endpoint policies; [A1], private-path/identity controls; [L1][L2], filters and support matrix; [K1], explicit versus implicit filtering; [D5], event selectors.

### 3.2.2 — Sensitive-data discovery, retention and privacy

- **Required knowledge and services:** Inventory source documents, embeddings/indexes, prompts, answers, history, caches, tool payloads, traces and logs. Macie discovers sensitive information in supported S3 objects; Comprehend can locate PII in English/Spanish text; Guardrails can block/mask configured information. Bedrock's native privacy and retention behavior must be considered separately from customer-configured copies. S3 Lifecycle and log-group retention govern their own stores. [M2][C1][B9][P2][D7][D8][R1][O4]
- **Selection and trade-offs:** Use Macie to discover sensitive data already at rest and Comprehend/Guardrails where interaction-time inspection is needed. Prefer fictional/minimized input for this assistant; collect only decision evidence needed for evaluation/audit. Select retention by data purpose and required evidence, then cover all stores and backup/version copies. Customer-managed KMS keys add policy/control responsibilities; they do not remove content from the application. [D1][D9][A1]
- **Limitations and exam traps:** Macie is not an inline prompt-redaction API and does not inspect every format/storage class or every older object version. Comprehend's broad API language enum is not feature support: PII detection is English/Spanish. Guardrails-masked output does not remove originals from invocation logs: AWS documents blocked content appearing in plaintext when those logs are enabled. Disabling logging is not deletion or guaranteed service-side zero retention. S3 expiration is asynchronous; current-version expiration in a versioned bucket generally adds a delete marker and requires separate noncurrent-version handling. [M2][C1][C2][B2][D4][D7][R1]
- **Exercise and low-cost alternative:** E04 maps each fictional data copy to a reader, retention rule, redaction point and deletion evidence. Classify which service would inspect each copy. A local inventory and mock findings avoid a Macie scan; no scan or erasure claim follows from this exercise.
- **Read:** [D7][D8], effective retention/selected-model exceptions; [P2], privacy/training FAQ; [M2], supported formats/versions; [C1][C2], detection limits; [R1], expiration/versioning; [D4][O4], log retention responsibilities.

### 3.2.3 — Masking, pseudonymization and useful answers

- **Required knowledge and services:** Masking hides parts of a value; pseudonymization replaces an identifier with a stable substitute whose mapping can permit re-identification; anonymization aims to remove identifiability. Treat the latter as a demonstrated property, not the name of a filter. Comprehend returns PII spans/confidence; synchronous redaction around those spans is application work, whereas managed Comprehend redaction uses an asynchronous job. Guardrails can block or mask supported PII/custom regex matches. [C1][C2][B9][A3]
- **Selection and trade-offs:** Use a type placeholder when the exact identity is unnecessary; use a protected tenant-scoped substitute when a follow-up must refer to the same fictional person. Preserve the policy fields needed to answer, and compare answer quality before/after masking. Block when partial release is unsuitable. Keep any mapping outside prompts/logs with its own access and retention policy. These are project design recommendations. [B9][D1][A1]
- **Limitations and exam traps:** Probabilistic PII detection can miss identifiers or mask harmless text. Masking names alone can leave identifying combinations; a reversible token is not anonymous. Do not operate on isolated streamed tokens: an email/identifier can cross chunks, and later text can change its meaning. Whole-message buffering is the conservative path when disclosure must await inspection. Check both model text and excluded tool fields explicitly. [B9][B5][B7][A1]
- **Exercise and low-cost alternative:** E04 compares a fictional raw request, a placeholder version and a stable substitute, testing preserved policy meaning and unneeded identity removal. E07 covers an identifier split across chunks. Local transformations are cheap; they cannot establish managed detector recall or production anonymity.
- **Read:** [C1][C2], locating versus redacting entities; [B9], block/mask behavior and exclusions; [B7], asynchronous masking restriction; [A3], privacy/utility principles.

## Task 3.3 — Governance and compliance

**Official task:** implement AI governance and compliance mechanisms. Build a traceable chain from policy and source to approved configuration, recorded decision, monitoring and response owner. Compare model documentation, data lineage, API audit and application decision logs: each records a different part of the chain. Main block: Day 16, with provenance from Day 04 and operational/release follow-up on Days 19–20. Exercises E05/E07; sources [N1][N4][N5][D5][D4][A1][A4][A5].

### 3.3.1 — Model documentation and data lineage

- **Required knowledge and services:** A model card records intended use, limits, risk, evaluation and owners; SageMaker supports programmatic card APIs and versions. Glue Data Catalog registers datasets, and current Data Catalog Lineage records supported transformations through OpenLineage events. CloudWatch Logs can collect application decisions, but the application must emit the meaningful fields. [N1][N9][N4][N5][N7][D4]
- **Selection and trade-offs:** Use a model card for reviewable model/application limitations, a lineage graph for upstream/downstream data changes and a protected decision log for what a specific request did. For the small assistant, a versioned local card/provenance record can rehearse the design without deploying Glue/SageMaker. Link model/prompt/guardrail/data versions and evaluations to each release. [N1][N4][A1]
- **Limitations and exam traps:** A model card is documentation, not enforcement or certification. Use only known provider/model facts; do not invent training data for a hosted FM. Supported Glue capture is not automatic lineage for an arbitrary Lambda document-processing pipeline, retrieval claim or answer. Glue 6.1+ capture requires permissions and can silently be absent despite a successful job; record and check application provenance separately. [N1][N5][N6]
- **Exercise and low-cost alternative:** E05 proposes a compact card for the fictional policy assistant and traces one policy revision through parsing/chunking/indexing to a cited answer. Keep unknown provider details labeled unknown. A local record/diagram is sufficient for this comparison; no training or paid Glue job is needed.
- **Read:** [N1], intended uses, risk and schema; [N9], low-level APIs; [N4]–[N6], release/permission requirements and best-effort limits; [D4], content-log configuration.

### 3.3.2 — Source attribution and audit events

- **Required knowledge and services:** Keep a stable document ID, authoritative source location, tenant/access class, source version/hash, effective date and transformation/ingestion versions. Knowledge Base metadata supports retrieval; generated citations connect answer spans to references. Glue Data Catalog is a dataset/schema inventory; CloudTrail records covered AWS actions and principals. Application records connect those to the actual answer and authorization decision. [K1][K2][K5][N7][D5]
- **Selection and trade-offs:** Use searchable metadata to choose permitted/current evidence, a citation to support a user-visible claim and API audit to investigate configuration/access. A retrievable citation can point to a sanitized display location; exposing an internal storage URI or raw reference is unnecessary. Treat timestamps alone as insufficient when source objects can be replaced. These are project provenance decisions. [K2][A1]
- **Limitations and exam traps:** An S3 object tag does not automatically become indexed Knowledge Base metadata; use the supported ingestion metadata path. A catalog entry or CloudTrail event does not prove which passage supports a sentence. Retrieval/guardrail/agent data events require explicit coverage. A shared IAM service principal does not automatically identify the end user, so correlate an authenticated application request ID without logging sensitive identity values. [K5][D5][A1]
- **Exercise and low-cost alternative:** E05 follows a fictional answer to the exact source version, indexed chunk, model/prompt/guardrail versions, authorization outcome and corresponding expected audit event type. Use a synthetic provenance record; do not fabricate an actual CloudTrail event or claim a source tag was ingested.
- **Read:** [K2], citation response fields; [K5], metadata files; [N7], Data Catalog purpose; [D5], management/data events and streaming completion events.

### 3.3.3 — Organizational oversight and release decisions

- **Required knowledge and services:** Define permitted uses/data classes, model inventory, risk owner, review/approval authority, evaluation criteria, exceptions, escalation and retirement. Translate obligations into measurable release criteria and retained evidence. Model cards, Prompt management versions, IAM role separation, protected logs and a release workflow support those decisions; none chooses the organization's policy automatically. [A3][A4][A5][N1][B23][A1]
- **Selection and trade-offs:** Apply stronger review where consequences/data sensitivity justify it; keep a lightweight named owner and versioned decision for the fictional read-only assistant. Use deterministic gates for measurable rules and an accountable human for ambiguous policy/risk acceptance. Guardrail versions and prompt versions make an approved configuration reproducible. [A4][B29][B23]
- **Limitations and exam traps:** A policy PDF with no enforcement/evidence is incomplete; automation without owners and exceptions is also incomplete. Making every request wait for human approval does not replace access controls or sensible risk classification. Do not turn a service compliance claim or LLM opinion into a compliance decision. Record missing evidence as a release block, not an assumed pass. [A1][A4][A5]
- **Exercise and low-cost alternative:** E05 maps one fictional “only authorized policies, no unsupported claims” requirement to controls, evidence, an approver and escalation. E07 rehearses a configuration change and rollback. A local review record/diagram adds no paid services or roadmap time.
- **Read:** [A4], criteria, thresholds and uncertainty; [A5], governance dimension/lifecycle; [N1], intended use/risk; [B23][B29], versioned artifacts.

### 3.3.4 — Continuous monitoring, redaction and remediation

- **Required knowledge and services:** Monitor misuse attempts, unauthorized access, PII findings, quality/policy violations and subgroup performance against a baseline. Use application/evaluation-derived metrics, CloudWatch alarms and a bounded alert/remediation workflow. CloudWatch Logs data protection masks matching data at egress; users with `logs:Unmask` can see originals, and earlier ingested events are not retroactively masked. Clarify/Model Monitor bias monitoring requires compatible captured model data, baselines and scheduled analysis. [O1][O2][O3][N2][N8]
- **Selection and trade-offs:** Use request-time checks to stop a disclosure and periodic evaluation to find drift; an alarm after disclosure cannot undo it. Keep protected decision metadata broadly useful and restricted raw content only when approved. Redact before release/logging where the requirement forbids retaining originals. Trigger notification, quarantine a configuration or roll back through reviewed workflow logic with an owner. [A1][D4][O2]
- **Limitations and exam traps:** Token/latency metrics do not detect factual or fairness failures without an evaluator. A blocked request can mean an attack or a false positive. Per-token regex redaction can miss split identifiers, so buffer enough context or the whole answer; any partial-window guarantee remains unverified. Native invocation logging can retain raw blocked text; application redaction cannot rewrite service logs. Clarify monitoring is not automatically attached to arbitrary Bedrock answers, and new-customer Model Monitor access is restricted. [B2][B7][N2][N8][D4]
- **Exercise and low-cost alternative:** E07 specifies an injected checker failure, a split identifier, a labeled quality regression and an alert/release decision. A local replay with manual metric calculations is the cheapest comparison; it does not prove alarm delivery, bias drift or deployed remediation.
- **Read:** [O2], ingestion time, egress masking and unmask permissions; [D4], logging scope; [D5], audit selectors; [N2][N8], bias-drift prerequisites/access; [O3], missing-data and alarm actions.

## Task 3.4 — Responsible AI

**Official task:** implement responsible AI principles. Explain decisions with authorized evidence, evaluate impacts across relevant groups and turn policies into tested controls with owners. Distinguish an explanation from a diagnostic trace, a measured fairness gap from a stereotype score, and a documented limitation from an enforced rule. Main block: Day 16, with trace comparison on Day 08 and evaluation/release work on Days 17/20. Exercises E05/E06/E07; sources [A3][A4][A5][B21][B25][O1].

### 3.4.1 — Explanations and uncertainty evidence

- **Required knowledge and services:** A useful explanation states the answer, supporting policy/version, applicable condition and uncertainty/abstention reason. Bedrock agent trace exposes documented orchestration/model/tool/knowledge-base diagnostic fields when enabled. Publish an explicitly defined confidence/uncertainty measure to CloudWatch as a custom metric; the service stores the supplied values rather than deriving truth. [K2][B21][O1][A3]
- **Selection and trade-offs:** Show the learner/user a short evidence-based explanation and a sanitized citation. Use restricted traces for troubleshooting and audit reconstruction. Choose an observable reason such as missing source, conflicting policy versions or a failed tool over an invented precise certainty. If a numeric confidence drives acceptance, calibrate it against labeled cases first. [A1][A3][B8]
- **Limitations and exam traps:** The exam's “reasoning displays” does not require exposing raw prompts, private tenant data or unrestricted traces. A generated rationale is not proof of factual accuracy or faithful access to the model's internal computation. Trace availability differs by agent/runtime, and Classic access is restricted. A model saying “95% confident” and a grounding score are not measured probabilities of correctness. [B21][B22][B8][A1]
- **Exercise and low-cost alternative:** E05 proposes one supported and one abstained fictional answer with a source/limitation explanation; compare a sanitized action trace to the user explanation. Inspect the Classic trace schema on paper if unavailable. No trace from this project has been executed or verified.
- **Read:** [B21], structure and trace types; [K2], cited answer spans; [O1], custom namespaces/dimensions; [A3], explainability/transparency.

### 3.4.2 — Fairness evaluation and controlled comparisons

- **Required knowledge and services:** Define groups relevant to the use case, a task-quality outcome and an error-rate comparison. For the policy assistant, compare matched language/paraphrase groups on correctness, supported abstention, false refusal and citation support. Bedrock judge metrics include harmfulness/stereotyping; Prompt management variants and Flows can organize systematic comparisons. CloudWatch displays metrics the evaluator/application publishes. [B25][B23][B24][O1][A3]
- **Selection and trade-offs:** Use deterministic labels for exact policy facts, human review for nuanced failures and a validated LLM judge to scale a clearly specified rubric. Hold source cases, permissions and model/settings constant while comparing one prompt change. For subjective quality, blind reviewers to configuration where practical. For example, a subgroup false-refusal rate is incorrect refusals divided by permitted answerable cases in that group; report the rate gap with both denominators. Multiple calls/runs cost more but expose instability. These are evaluation recommendations; the service does not automatically randomize a controlled experiment. [A4][B25][B23][B24]
- **Limitations and exam traps:** The guide's “pre-defined fairness metrics in CloudWatch” is not a promise of a built-in general FM fairness score. Define/compute the chosen measures and publish them, or use metrics emitted by a specifically configured supported monitor. Low stereotyping does not prove equal task quality; equal overall scores can hide subgroup errors. A small two-language smoke test cannot establish unbiased behavior or statistically reliable parity. A judge can share the model's biases, and tuning on held-out cases destroys their independence. [O1][N2][B25][A3][A4]
- **Exercise and low-cost alternative:** E06 proposes matched fictional-policy cases, records denominators and subgroup errors, and compares baseline/change on tuning cases before a fresh held-out check. Manual spreadsheet-style counts in a Markdown table avoid an LLM judge job and dashboard. Do not label proposed or tiny results as proven fairness.
- **Read:** [B25], metric meanings; [B23], testing variants/versions; [B24], workflow scope; [O1], custom metrics; [N2], the distinct supported bias monitor; [A4], confidence in release criteria.

### 3.4.3 — Policy enforcement and accountable exceptions

- **Required knowledge and services:** Convert each approved rule into the correct control: Guardrails for content restrictions, server/database authorization for tenant data, deterministic Lambda checks for schema/tool/policy conditions, and model cards for limits and intended uses. Use versioned guardrails/prompts, evaluation evidence, exception expiry and a responsible owner. [B2][B29][N1][A1][A4]
- **Selection and trade-offs:** Use exact checks for a known allowed field/value or read-only tool contract; use semantic content policies for meaning-based restrictions. Escalate ambiguity rather than treating all policy as a word list. IAM `bedrock:GuardrailIdentifier` can reject specified inference calls that omit/change the required guardrail; it does not insert a guardrail into the request. [B12][A1]
- **Limitations and exam traps:** A guardrail ARN's resource permission is not version-specific; the documented condition accepts an ARN with a version suffix. Blanket enforcement on a role also used by `RetrieveAndGenerate` or agent APIs can cause denials on their internal model calls. Selective-input exclusions remain possible. Pin and test the intended integration rather than assuming a broad policy automatically protects every path. Automated Reasoning findings concern the reviewed formal policy's scope, not universal truth or access authorization. [B12][B29][B19]
- **Exercise and low-cost alternative:** E05 maps a fictional content rule, source-citation rule and read-only requirement to separate enforceable controls; E07 records approval/retest/rollback evidence. A paper condition-policy review is inexpensive; actual allowed/denied AWS calls remain untested.
- **Read:** [B12], policy examples and limitations; [B29], versions/ARNs; [N1], documented limitations; [A4], measurable release criteria; [B19], optional formal-policy scope.

## Practical exercise briefs and evidence boundaries

These are research proposals, not generated lab instructions. Do not execute resources or add all exercises to one day. Reuse the existing assistant and spread the existing build/rehearse, comparison and later evaluation blocks as mapped below. Use only fictional identifiers and harmless fixtures; no protected assessment items or reserved mock sets.

| Brief | Existing block / skills | Proposed work and success evidence | Low-cost alternative / limit |
|---|---|---|---|
| E01 — Safety boundary matrix | Day 16; 3.1.1/3.1.2/3.1.4/3.1.5 | Record policy/version, surface, expected allow/block/mask, actual action and a sanitized reason. Cover allowed input, a harmless instruction override, synthetic sensitive text, an unsupported boundary and checker failure. Preserve baseline and compare one filter change; count misses and false blocks. | Canned API outcomes/local replay or diagram. A small standalone `ApplyGuardrail` run avoids generating model answers, but remains billable; stubs cannot validate detection. |
| E02 — Evidence, structure and SQL | Days 16–17; 3.1.2/3.1.3 | Trace a fictional answer to the right tenant/version; separately record authorization, schema, evidence support, grounding/relevance and abstention. Compare an exact lookup with generated SQL validation/execution/formatting. Retain a false fact that passes JSON validation as a counterexample. | Local source/table and manual evidence rubric. Do not claim native Knowledge Base, SQL generation or managed grounding was tested. |
| E03 — Tenant and private-path boundary | Day 15, with Day 16 layering; 3.1.4/3.2.1 | Each tenant can retrieve only its policy; forged/missing identity is rejected before retrieval/tool/cache. Inspect raw references/session ownership as well as the visible answer. Separately identify IAM/private-endpoint allowed and denied paths. | Local fictional authorization fixtures plus a network/IAM diagram. The local part can test the application; it cannot establish deployed IAM, Lake Formation, endpoint or store enforcement. |
| E04 — Privacy and copies | Day 15; 3.2.2/3.2.3 | Inventory every data copy and its owner/readers/retention/redaction/deletion evidence; compare masked versus original utility. Distinguish Macie findings, Comprehend spans, Guardrails output and app redaction. Include current/noncurrent source versions and logs. | Local transformations and fictional discovery findings. No Macie job, production PII, deletion guarantee or anonymization claim is needed. |
| E05 — Governance evidence chain | Day 04 provenance; Days 08/16 trace/card/decision; 3.3.1/3.3.2/3.3.3/3.4.1/3.4.3 | Keep a model-card outline with honest unknowns, exact source/version→chunk→answer links, a sanitized decision record, expected audit event coverage, policy owner and rollback configuration. Explain why a supported answer was produced or why it abstained. | Versioned local records and inspected trace/schema. Do not label synthetic events as real CloudTrail evidence, a local card as an AWS-created card or a diagram as executed lineage capture. |
| E06 — Disaggregated quality | Days 16–17; 3.4.2, with 3.3.4 follow-up | Hold policy content/permissions constant across matched language/paraphrase groups. Record correctness/false refusal counts and denominators, examples behind a gap, baseline/change and fresh held-out evidence. State sample uncertainty and judge disagreements. | Manual rubric/counts and a table; no paid evaluator/dashboard. Day 16's smoke result can guide later evaluation but cannot prove unbiased behavior. |
| E07 — Safe release and monitoring | Day 16 streaming/redaction; Days 19–20 monitoring/release; 3.1.2/3.1.5/3.3.3/3.3.4/3.4.3 | Trace an identifier crossing chunk boundaries, a check timeout, a labeled regression and its owner/alert/rollback. Confirm no unapproved raw content is released/logged by the application. Define the metric source, baseline, threshold and missing-data action; distinguish an actual notification from a proposed one. | Full-answer local buffering and synthetic replay/diagram. No scheduled monitor, SNS delivery or rollback was executed here. |

### Common prerequisites, costs and cleanup

- **Before any live exercise:** choose/pin runtime and AWS SDK for JavaScript v3 versions; record model/version/Region/endpoint/mode and guardrail policies/tier/version/language. Confirm permissions for invocation/`ApplyGuardrail`, service roles, source/index/log destinations and any KMS key. Verify support for their combination, guardrail and model quotas, retention eligibility and current prices. Use temporary role credentials and sanitized logs. No fixed model or account access is assumed. [B10][B11][B14][D2][D7][D9][T1]
- **Cost example, checked 2026-12-07:** the Bedrock price page lists content filters at USD 0.15 per 1,000 text units, sensitive-information filters at USD 0.10 and contextual grounding at USD 0.10. A text unit is up to 1,000 characters, rounded up; grounding bills the combined source/query/answer characters. Thus 100 independent ≤1,000-character checks using content+PII filters are about USD 0.025 in those filter charges alone. Input and output checks, extra policies, retries and repeated chunks add usage. Standard/Classic policy pricing is listed as equal; `InvokeGuardrailChecks` has a separate table. This is an estimate, not an invoice or account quote. [P1]
- **Other billable dependencies:** model/judge tokens, embeddings, retrieval/reranking and its store, structured-query databases, SageMaker endpoints/processing, Glue jobs/catalog lineage, Comprehend detection, Macie discovery, Step Functions/Lambda, private endpoints/data transfer, CloudWatch logs/custom metrics/alarms, CloudTrail data events, KMS and retained S3 data. Inspect selected-service pricing before deployment; a managed low-token call does not make an idle vector store or private endpoint free. Use local/diagram paths for comparisons. [P1][P3][P4][N4][N8][O1][D5][A1]
- **Cleanup design:** inventory what the selected exercise creates, stop schedules and remove their triggers, delete unused guardrails/test workflows/endpoints/private endpoints/indexes/stores and approved temporary data. Handle source/log noncurrent versions, retained evaluation outputs, cache/history copies and IAM grants separately. Deleting a knowledge base does not automatically establish dependent-resource or source-data removal. Retention or Object Lock requirements can prevent immediate removal; record the remaining owner/cost instead of asserting cleanup. No cleanup has been executed here. [K6][R1][N8][D4][O4]

## Roadmap fit and unresolved dependencies

| Item | Classification and handling |
|---|---|
| Day 15 exit | **Execution blocker before claiming the exit:** the assistant's authenticated tenant, retrieval, tool and cache paths must actually pass positive/negative tests. E03 is the research design; a permission diagram alone cannot pass that exit. Preserve its existing 2 hours and arrange environment prerequisites before the day. |
| Day 16 exit | **Qualified schedule risk:** its 2 hours includes many comparisons. Reuse E03's boundary and keep E01 small; keep the required policy decision, audit evidence and disaggregated quality result. Use comparison diagrams for SQL, formal policies, Glue and unavailable monitors. Actual source/API audit evidence must be labeled separately from proposed/synthetic records. Unresolved depth goes to existing repair blocks; do not silently add hours or mark the exit passed. |
| Selected implementation | **Blocked before runnable labs:** runtime/SDK/validator versions, model/Region/mode, knowledge-base type, feature combination, policies/tier/version, retention eligibility, permissions and costs are unselected/account-unverified. For Standard grounding and cross-Region guardrails, resolve destination/residency constraints explicitly. |
| Documentation conflict | **Qualified risk, explicitly bounded:** [B5] contains broad selective-evaluation wording and a word-filter exception. Teach the specific exception, test the selected filters and API, and do not claim universal exclusion. API reference schemas take precedence over copied sample/doc snippets for actual field names. |
| Monitoring and explanations | **Qualified risk:** subgroup metrics, confidence calibration, policy judgments and adversarial regression require application/evaluation design. Model Monitor/Classic access restrictions constrain optional execution, not published exam scope. Local metrics/replays do not verify cloud notification delivery or continuous detection. |
| Evidence and sources | **Acceptable choice:** source/document research can be complete with these execution dependencies explicit. No new lesson, runnable lab or assessment has been created; no daily research, verification or learner stage is automatically complete. |

## Appendix context and remaining gaps

This note contributes evidence for C01/C03/C05–C08/C11–C15/C18: RAG/prompt/agent controls, responsible AI, moderation, evaluation, monitoring, governance, API/serverless/event and release patterns. Related service entries include Bedrock/Knowledge Bases/Prompt management/Prompt Flows, Comprehend, SageMaker AI/Clarify/Model Monitor, Glue, CloudTrail/CloudWatch/Logs, Lambda/Step Functions, API Gateway, IAM/KMS/Macie, PrivateLink/VPC and S3/Lifecycle. Lake Formation is an explicit skill example even though it is not separately named in the current service appendix; the appendix is non-exhaustive. [G3][GC][GS]

Nearest alternatives are recorded in the skills: Macie versus interaction-time detectors; Comprehend versus Guardrails; private networking versus access policy; explicit retrieval authorization versus relevance filters; model cards versus lineage versus audit/decision logs; exact checks versus LLM judges; and managed monitoring versus application evaluation/custom metrics. These are partial cross-domain contributions. No concept or service category is marked fully audited; broader per-entry comparisons and the full appendix sweep remain pending.

## Inspected AWS samples

All three samples come from `aws-samples/amazon-bedrock-samples`, pinned to repository HEAD observed on the checked date: `f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc`. The connector read their source; no notebook, package installation, resource creation or sample output was executed. Python/Boto3 is the sample's runtime, not a change to the project's TypeScript policy.

| Source | Recommended sections / covered IDs | Inspected pattern and adaptation limits |
|---|---|---|
| [S1] | Input/output examples, contextual grounding, external-model/RAG flow; 3.1.1–3.1.4, 3.2.3 | Shows `ApplyGuardrail` before/after generation and the source/query/content qualifiers. It includes unpinned Boto3 upgrades, an older sample link, a SageMaker model and external VoyageAI retrieval. Retain the call/result pattern; omit those paid/provider dependencies for a small standalone check, use fictional data, pin SDK versions and protect assessment output. |
| [S2] | “Strategy,” streaming helpers, small/large documents; 3.1.2/3.1.4/3.2.3/3.3.4 | Shows buffering and repeated `ApplyGuardrail` calls. Its constants include an older Claude Haiku ID and a sample 25-unit chunk size; its helper reports units using floor-division plus one, which overcounts exact multiples. Its chunk boundaries do not prove cross-boundary PII safety. Use current API limits/prices, full-message or separately verified boundary handling, safe final-buffer handling and sanitized logs. Do not copy its apparent output as project evidence. |
| [S3] | I–III labeled expectations/evaluation; IV optional optimization loop; 3.1.5/3.3.3/3.3.4/3.4.3 | Shows test-driven guardrail evaluation and configuration iteration. Keep tuning and held-out fixtures separate and make expected behavior policy-owned. An auto-generated policy or improved aggregate test score is not approval; use original harmless fixtures and a reviewed immutable release, not the sample's question/data set or repeated tuning score as readiness evidence. |

## Verified source register

The register below gives exact URLs, recommended sections, covered skills and the claim/constraint checked on **2026-12-07**. Skill sections apply those published facts; open account/version/compatibility questions are tracked above. Sample paths are immutable. A successful page retrieval was checked for the intended content, not just HTTP status; candidate URLs that redirected to a service landing page were excluded.

| ID / source | Recommended sections | Covered IDs | Verified claim / constraint |
|---|---|---|---|
| [G0] | Content outline and job-task boundary | All D3 | Domain weight and scope boundaries; a domain weight is not a service frequency. |
| [G3] | Tasks 3.1–3.4, every full skill/example | All 15 skills | Official objective/example baseline; study headings are abbreviated. |
| [GC] | Complete concepts list | Appendix context | 20 concepts; order and mentions do not give weights. |
| [GS] | Complete service categories | Appendix context | 106 named entries in 13 categories; non-exhaustive, older names retained. |
| [B2] | Policy descriptions and logging note | 3.1.1–3.1.5, 3.2.2, 3.4.3 | Different policy purposes; blocked content can appear in plaintext invocation logs. |
| [B4] | Filtering prompt attacks; supported types | 3.1.1/3.1.5 | Invoke tags required; tool results/definitions excluded; leakage detection is Standard-only. |
| [B5] | Call/configure, selective content, system prompt, tool-use table, response | 3.1.1/3.1.4/3.1.5, 3.2.3 | Converse fields, excluded tool content and intervention handling; selective-evaluation wording has a word-filter exception. |
| [B6] | Application flow, examples and outputs | 3.1.1–3.1.4, 3.2.3 | Standalone input/output screening; mask versus block; empty outputs when no intervention. |
| [B7] | Synchronous and asynchronous modes | 3.1.2, 3.2.3, 3.3.4 | Latency/disclosure trade-off; asynchronous mode cannot mask PII. |
| [B8] | Tiers, scores/thresholds, size limits and API qualifiers | 3.1.3, 3.4.1 | Source/query/answer are required; scores differ by tier; streaming relevance and input limits matter. |
| [B9] | Block/mask modes and tool-use exclusions | 3.1.2/3.1.4, 3.2.2/3.2.3 | Text/regex PII filters; tool arguments/results/definitions are excluded. |
| [B10] | Endpoint scope, unsupported models, model-card check | 3.1.1/3.1.2/3.1.3 | Runtime integration is model-specific; Mantle is excluded; standalone checks are model independent. |
| [B11] | Tier comparison, migration, supported Regions | 3.1.1/3.1.3/3.1.5 | Standard requires cross-Region inference; Standard grounding has a smaller Region set. |
| [B12] | Condition-policy examples and Limitations | 3.2.1, 3.4.3 | Required guardrail condition rejects omissions; agent/retrieval internal calls and input exclusions need attention. |
| [B13] | Tag suffix and untagged content | 3.1.1/3.1.5 | Per-request unpredictable suffix; Invoke tags are not Converse JSON fields. |
| [B14] | Request/response fields, usage, errors | 3.1.1/3.1.2, 3.2.3 | Exact ApplyGuardrail contract; handle validation, access and throttling errors before execution. |
| [B16] | Detect-only behavior, safeguards, supported Regions | 3.1.1/3.1.5 | InvokeGuardrailChecks returns scores; application must choose action; Region support is restricted. |
| [B17] | Guardrail profiles and regional routing | 3.1.1/3.1.3, 3.2.1 | Guardrail cross-Region routing has its own profile/destinations and permissions. |
| [B18] | Schema subset, limits, supported APIs/features/models | 3.1.3 | Constrained structure does not prove facts; truncation matters; Anthropic citations are incompatible. |
| [B19] | What checks do/not do, availability, limits | 3.1.3/3.1.5, 3.4.3 | Formal-policy consistency only; no streaming/injection protection; English-US and Region constraints. |
| [B21] | Structure of trace and trace types | 3.4.1 | Enabled agent traces expose orchestration/tool/retrieval diagnostics, not a truth guarantee. |
| [B22] | Maintenance notice and migration overview | 3.4.1, appendix | Agents Classic closed to new customers July 30, 2026; other Bedrock features are separate. |
| [B23] | Workflow, variants, testing and versions | 3.3.3, 3.4.2 | Prompt comparisons and stored versions; controlled experiment design remains application work. |
| [B24] | Workflow/node scope and resource pricing | 3.4.2 | Flows links prompts/services and deploys versioned workflows; not automatic fairness measurement. |
| [B25] | Built-in judge metrics table | 3.1.2, 3.4.2 | Correctness/faithfulness/harmfulness/stereotyping have distinct meanings; judge needs validation. |
| [B26] | Task-specific toxicity metrics | 3.1.2 | Offline programmatic evaluation differs from runtime moderation; task-specific definitions apply. |
| [B29] | Version snapshots and ARN note | 3.1.1, 3.3.3, 3.4.3 | Guardrail versions are immutable snapshots; resource ARN alone does not select a version. |
| [K1] | Metadata filters, implicit filters and guardrail configuration | 3.1.3/3.1.4, 3.2.1, 3.3.2 | Supported filters depend on store/type; model-generated filters are not authorization; joint support needs checking. |
| [K2] | Response citations/retrievedReferences and sessions | 3.1.3, 3.3.2, 3.4.1 | Answer spans, source content/metadata/locations and session IDs need access protection. |
| [K3] | GenerateQuery, accuracy and cross-Region considerations | 3.1.2 | SQL generation is separate from execution; English input, variable accuracy and cross-Region processing. |
| [K4] | Important warning and retrieval behavior | 3.1.3/3.1.4, 3.2.1 | Guardrails do not screen retrieved references; retrieval settings differ by knowledge-base type. |
| [K5] | Connection configuration / document metadata fields | 3.2.1, 3.3.2 | S3 connector metadata sidecars feed searchable attributes; arbitrary S3 tags are not automatically indexed. |
| [K6] | Associated-resource deletion and dataDeletionPolicy | Cleanup; 3.2.2 | Vector store itself survives knowledge-base deletion; inspect separate retained data/resources. |
| [D1] | Shared responsibility, secure data handling, provider access | 3.2.1–3.2.3 | Protect credentials, TLS, tags and logs; customer owns configuration and retained copies. |
| [D2] | Endpoint service names, private DNS and endpoint policy | 3.2.1 | Separate control/runtime/agent paths; default endpoint policy is broad and only governs that path. |
| [D4] | Supported endpoints, destinations and log configuration | 3.2.2, 3.3.1/3.3.4 | Invocation logging is off by default; supported account/Region destinations; Mantle calls excluded. |
| [D5] | Management/data events, selectors, streaming completion | 3.2.1, 3.3.2/3.3.4 | Current basic model calls are management events; retrieval/agent/guardrail data events require selection. |
| [D7] | Modes, precedence, model eligibility and enforcement | 3.2.2 | No-training differs from retention; effective mode is Region/project/model dependent; store=false is insufficient. |
| [D8] | Model-specific abuse detection and exceptions | 3.2.2 | Some model traffic is retained/reviewed; check selected-model policy rather than claiming universal zero retention. |
| [D9] | Encryption in transit/at rest, key management | 3.2.1/3.2.2 | KMS coverage and policies depend on resource; encryption does not establish tenant authorization. |
| [C1] | Locate versus redact PII | 3.2.2/3.2.3 | English/Spanish; real-time spans versus managed asynchronous redaction. |
| [C2] | LanguageCode, Text and returned Entities | 3.2.2/3.2.3 | PII spans/confidence; 100 KB input ceiling; broad enum is not PII language support. |
| [C3] | Toxicity detection / DetectToxicContent; prompt safety classification | 3.1.2/3.1.4/3.1.5 | Synchronous English-only toxicity classifier, up to ten 1 KB strings; application interprets scores. The prompt-safety classifier uses `ClassifyDocument` with English text up to 10 KB. |
| [C4] | Feature availability change | 3.1.4/3.1.5, appendix | Prompt safety classification, topic modeling and event detection are closed to new customers; accounts active in the last 12 months keep access. Guardrails is the named alternative. |
| [M2] | Storage classes, versions, formats and exclusions | 3.2.2 | S3 discovery reads latest versions in supported classes/formats; not inline moderation or multimedia analysis. |
| [R1] | Versioning states, expiration and Object Lock | 3.2.2, cleanup | Expiration is asynchronous; noncurrent versions/locked data need separate handling. |
| [L1] | Data filters and read-operation scope | 3.2.1 | SELECT row/column/cell filtering for Data Catalog tables through integrated engines. |
| [L2] | Engine/table-format permission support matrices | 3.2.1 | Support varies by engine/release/table format; not inherited by arbitrary vector-store copies. |
| [N1] | Intended uses, risk, schema and card versions | 3.3.1, 3.4.3 | Cards document known limits/evaluations; not an enforcement or compliance certificate. |
| [N9] | SageMaker API and AWS CLI | 3.3.1 | Programmatic model-card operations exist; low-level Content is a schema-conforming JSON string. |
| [N4] | Default capture, APIs, Regions and pricing link | 3.3.1 | Current Glue Data Catalog Lineage has default supported-release capture and OpenLineage APIs. |
| [N5] | Supported job types, prerequisites and limitations | 3.3.1 | Glue 6.1+ Spark capture, required permissions and best effort; successful job does not prove an event. |
| [N6] | Capture, consumption, graph scope, best-effort delivery | 3.3.1 | Per-account/Region graph and optional persisted events; not a compliance access-audit log. |
| [N7] | Metadata hub and lineage/catalog purposes | 3.3.1/3.3.2 | Dataset/schema inventory and supported lineage do not automatically connect each generated claim. |
| [N2] | Bias baseline, confidence intervals and notebook context | 3.3.4, 3.4.2 | Configured Clarify/Model Monitor analysis is distinct from generic Bedrock-answer fairness. |
| [N8] | Access notice, replacement overview and schedule removal | 3.3.4, appendix | Closed to new customers; alternatives need configuration and schedules can incur continuing cost. |
| [O1] | Custom metrics, namespaces and dimensions | 3.3.4, 3.4.1/3.4.2 | Applications publish metrics; no automatic general FM confidence/fairness score is established. |
| [O2] | Ingestion-time detection, egress masking, Unmask | 3.2.2, 3.3.4 | Masking is not deletion and is not retroactive; privileged readers can unmask data. |
| [O3] | Common alarm features and missing-data/action links | 3.2.1, 3.3.4 | Alarm source, missing-data handling and delivery/actions require explicit configuration/testing. |
| [O4] | Retention settings and log-group lifecycle | 3.2.2, 3.3.4, cleanup | Manage retained logs separately from disabling model invocation logging. |
| [A1] | Infrastructure, identity/data, AI application security | All tasks | Reference architecture ties private paths, roles, model terms, guardrails, output validation and evidence together. |
| [A3] | Responsible-AI dimensions and operational practices | 3.2.3, 3.3.3, 3.4.1–3.4.3 | Fairness, privacy, transparency and accountability are distinct evaluation/design concerns. |
| [A4] | Release criteria and quantitative confidence | 3.1.5, 3.3.3, 3.4.2/3.4.3 | Criteria need metric, threshold and uncertainty, not just a favorable aggregate score. |
| [A5] | Dimensions and lifecycle guidance | 3.3.3, 3.4.1–3.4.3 | Responsible-AI/governance context; assess the system and its supply-chain responsibilities. |
| [T1] | JavaScript v3 Bedrock Runtime examples | All exercise implementations | Main runtime stays TypeScript/JS v3; pin versions before adapting Python samples. |
| [T2] | Transformation variables, authorizer context and input/util variables | 3.1.4, 3.2.1 | Supported mappings can shape responses and carry trusted context; not general semantic moderation. |
| [T3] | Request-response versus wait/callback integration patterns | 3.1.1/3.1.4 | Workflow owns custom moderation/review coordination; choose supported pattern and failure limits. |
| [P1] | Guardrails and model-evaluation price tables/footnotes | Cost planning | Filter/text-unit versus token charges; grounding includes reference/query/answer; pricing is a dated estimate. |
| [P2] | Privacy question on training use | 3.2.2 | AWS/providers do not use Bedrock input/output to train their models; this does not answer retention. |
| [P3] | PII and trust/safety pricing sections | Cost planning | Comprehend analysis has its own usage charges; free/estimated cost is not assumed. |
| [P4] | Bucket evaluation, discovery and estimation | Cost planning | Macie discovery adds separate charges; avoid a scan when a paper comparison suffices. |
| [S1] | Input/output, grounding and external-model/RAG examples | 3.1.1–3.1.4, 3.2.3 | Inspected call/result pattern only; Python/older dependencies and full-response printing need adaptation. |
| [S2] | Strategy and stream/chunk helper implementations | 3.1.2/3.1.4, 3.2.3, 3.3.4 | Inspected buffering pattern; sample chunk/units assumptions do not prove privacy-safe release. |
| [S3] | Sections I–III evaluation; IV optional iteration | 3.1.5, 3.3.3/3.3.4, 3.4.3 | Inspected labeled-test loop; independent held-out evidence and policy approval still required. |

[G0]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html
[G3]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html
[GC]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-technologies-concepts.html
[GS]: https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html
[B2]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-components.html
[B4]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-prompt-attack.html
[B5]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-converse-api.html
[B6]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html
[B7]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-streaming.html
[B8]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html
[B9]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-sensitive-filters.html
[B10]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-supported.html
[B11]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-tiers.html
[B12]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-permissions-id.html
[B13]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-tagging.html
[B14]: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_ApplyGuardrail.html
[B16]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-invoke-guardrail-checks.html
[B17]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-cross-region.html
[B18]: https://docs.aws.amazon.com/bedrock/latest/userguide/structured-output.html
[B19]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-automated-reasoning-checks.html
[B21]: https://docs.aws.amazon.com/bedrock/latest/userguide/trace-events.html
[B22]: https://docs.aws.amazon.com/bedrock/latest/userguide/agents-classic-maintenance-mode.html
[B23]: https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-management.html
[B24]: https://docs.aws.amazon.com/bedrock/latest/userguide/flows.html
[B25]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-metrics.html
[B26]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-evaluation-report-programmatic.html
[B29]: https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-deploy.html
[K1]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-config.html
[K2]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve-generate.html
[K3]: https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base-generate-query.html
[K4]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html
[K5]: https://docs.aws.amazon.com/bedrock/latest/userguide/s3-data-source-connector.html
[K6]: https://docs.aws.amazon.com/bedrock/latest/userguide/kb-delete.html
[D1]: https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html
[D2]: https://docs.aws.amazon.com/bedrock/latest/userguide/vpc-interface-endpoints.html
[D4]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-invocation-logging.html
[D5]: https://docs.aws.amazon.com/bedrock/latest/userguide/logging-using-cloudtrail.html
[D7]: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html
[D8]: https://docs.aws.amazon.com/bedrock/latest/userguide/abuse-detection.html
[D9]: https://docs.aws.amazon.com/bedrock/latest/userguide/data-encryption.html
[C1]: https://docs.aws.amazon.com/comprehend/latest/dg/pii.html
[C2]: https://docs.aws.amazon.com/comprehend/latest/APIReference/API_DetectPiiEntities.html
[C3]: https://docs.aws.amazon.com/comprehend/latest/dg/trust-safety.html
[C4]: https://docs.aws.amazon.com/comprehend/latest/dg/comprehend-availability-change.html
[M2]: https://docs.aws.amazon.com/macie/latest/user/discovery-supported-storage.html
[R1]: https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-expire-general-considerations.html
[L1]: https://docs.aws.amazon.com/lake-formation/latest/dg/data-filtering.html
[L2]: https://docs.aws.amazon.com/lake-formation/latest/dg/working-with-services.html
[N1]: https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards.html
[N9]: https://docs.aws.amazon.com/sagemaker/latest/dg/model-cards-apis.html
[N4]: https://docs.aws.amazon.com/glue/latest/dg/catalog-lineage-what-is.html
[N5]: https://docs.aws.amazon.com/glue/latest/dg/catalog-lineage-glue-etl.html
[N6]: https://docs.aws.amazon.com/glue/latest/dg/catalog-lineage-how-it-works.html
[N7]: https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html
[N2]: https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-model-monitor-bias-drift.html
[N8]: https://docs.aws.amazon.com/sagemaker/latest/dg/model-monitor-availability-change.html
[O1]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/publishingMetrics.html
[O2]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html
[O3]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html
[O4]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/Working-with-log-groups-and-streams.html
[A1]: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-generative-ai/model-inference.html
[A3]: https://docs.aws.amazon.com/wellarchitected/latest/generative-ai-lens/responsible-ai.html
[A4]: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/release-criteria.html
[A5]: https://docs.aws.amazon.com/wellarchitected/latest/responsible-ai-lens/responsible-ai-lens.html
[T1]: https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/javascript_bedrock-runtime_code_examples.html
[T2]: https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-mapping-template-reference.html
[T3]: https://docs.aws.amazon.com/step-functions/latest/dg/connect-to-resource.html
[P1]: https://aws.amazon.com/bedrock/pricing/
[P2]: https://aws.amazon.com/bedrock/faqs/
[P3]: https://aws.amazon.com/comprehend/pricing/
[P4]: https://aws.amazon.com/macie/pricing/
[S1]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/responsible_ai/bedrock-guardrails/bedrock_guardrails_apply_guardrail_api.ipynb
[S2]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/responsible_ai/bedrock-guardrails/Apply_Guardrail_with_Streaming_and_Long_Context.ipynb
[S3]: https://github.com/aws-samples/amazon-bedrock-samples/blob/f76e6fb8fa28e69249bf3c9e27bf6aab9fe42bdc/responsible_ai/tdd-guardrail/testing_refactoring_guardrails.md
