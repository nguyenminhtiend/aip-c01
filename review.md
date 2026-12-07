# AIP-C01 plan review — 06 Dec 2026

Input for expanding `plan.md` day by day. The checks covered:

- the live exam guide, its five domain pages and the service/technology appendices;
- current AWS documentation for each technical claim in the plan;
- about 20 first-hand candidate reports from 2025-2026 (Reddit could not be reached).

## Verdict

The plan's structure is sound:

- 50 hours split 13/12/13/12.
- All 98 skill IDs are present and correctly numbered.
- All 36 links resolve.
- Assessments are well sequenced and each has a review block.
- The hours roughly follow the domain weights.

Two weaknesses remain:

- **The checklist drops the official examples.** About 40 of the 98 skill statements name services or techniques that the plan never practises. Exam answer options are built from those names.
- **The labs are weighted toward the newest services.** AgentCore is not named in any skill statement; it appears only in the service list. Step Functions is named 11 times, but the plan used it only for approval.

`plan.md` now has 38 targeted fixes for factual drift and the highest-impact gaps; see `git diff`. The lists below cover what is still to add during the day-by-day expansion.

## When expanding each day

Split each day's work into three tiers so the 1-2 hour blocks stay realistic. The densest days are 05, 13 and 16.

1. **Build** — the one thing you deploy.
2. **Compare on paper** — alternatives and their trade-offs.
3. **Name-check** — each official example service, with one use case and its closest alternative.

Give each day an "Official examples" line listing the services named in its skills.

### Remaining official examples not yet in the schedule

| Day | Skill | Add |
|---|---|---|
| 03 | 1.1.3, 1.2.1, 1.3.3 | Well-Architected **Generative AI Lens**; model benchmarks and limitation analysis; SageMaker endpoint payload formats |
| 04 | 1.3.1, 1.3.2, 1.3.4 | **Glue Data Quality**, **Data Wrangler**, Lambda validators, CloudWatch data-quality metrics; Bedrock multimodal models as a processing path; **Comprehend entity extraction** and Bedrock-based reformatting |
| 05 | 1.4.1-1.4.5, 1.5.1, 1.5.2 | **OpenSearch Neural plugin**; DynamoDB metadata store; RDS with S3 document repository; S3 object metadata and tags for authorship and domain; sharding, multi-index and hierarchical indexing; connectors for wikis and document-management systems; Lambda custom chunking; batch embedding generation |
| 06 | 1.5.5, 4.2.2 | Lambda query decomposition; Step Functions query transformation; hybrid search with custom scoring |
| 07 | 1.6.1-1.6.6 | Guardrails as responsible-AI rules; **Comprehend intent recognition**; CloudTrail and CloudWatch Logs to track prompt usage; Lambda output verification and CloudWatch regression metrics; reusable Flow components and pre/post-processing nodes |
| 08-09 | 2.1.1, 2.1.5, 3.4.1 | Agent Squad vs Strands; API Gateway feedback collection; agent traces as a reasoning display; Bedrock Agents Classic concepts (action groups, OpenAPI schemas, return of control, aliases, traces) |
| 11 | 1.2.3, 2.2.2 | Cross-Region **model deployment** (the same SageMaker model in a second Region), as distinct from inference profiles; token-processing capacity |
| 13 | 2.3.1, 2.3.2, 2.4.2-2.4.4, 2.5.3 | Data-synchronization patterns; Lambda webhook handlers; SSE and chunked transfer encoding; X-Ray across service boundaries; metrics-based routing and API Gateway request transformations; Step Functions document processing with Bedrock Data Automation and a Lambda CRM enrichment |
| 14 | 2.5.2, 2.5.6 | Amplify AI kit UI components; Q Developer error-pattern recognition |
| 15 | 3.2.2 | Bedrock's native data-privacy behaviour (customer data is not used for training) |
| 16 | 3.1.2-3.1.5, 3.3.4, 3.4.1, 3.4.3 | **Text-to-SQL for deterministic results**; toxicity evaluation; confidence scoring and semantic-similarity verification; JSON Schema output; safety classifiers and automated adversarial testing; bias drift and **Model Monitor**; token-level redaction; CloudWatch confidence metrics; Lambda compliance checks |
| 17 | 5.1.7 | Reasoning quality in multi-step agent workflows |
| 19 | 4.3.3, 4.3.4, 4.3.6, 5.2.1, 5.2.5 | Forensic traceability; user-interaction tracking; multi-agent coordination tracking; reasoning-path tracing; dynamic chunking as an overflow fix; CloudWatch Logs plus X-Ray prompt-observability pipeline |
| 25 | Appendix | Container orchestration (ECS, EKS, Fargate, ECR) and serverless; both are listed technologies the plan barely touches |

### 2026 changes to know for context, not as core material

- Bedrock service tiers: Reserved, Priority, Standard, Flex.
- Fully managed Knowledge Bases and agentic retrieval.
- AgentCore Policy and Evaluations, both GA March 2026.
- Converse-format batch inference.
- Claude structured outputs.
- The `bedrock-mantle` endpoint. Model invocation logging does not capture it.
- Cross-account Guardrails enforcement.
- MCP's stateless revision of July 2026.

## What candidates report

This is mostly passers' reports from 2026 (Japanese blogs, dev.to and builder.aws.com), so treat it as indicative.

- **Most cited topics:**
  1. Knowledge Bases and RAG design: chunking, embeddings, hybrid search vs reranking, Retrieve vs RetrieveAndGenerate.
  2. Guardrails and PII: ANONYMIZE vs BLOCK; Guardrails vs Comprehend vs Macie.
  3. Evaluation: LLM-as-judge, human review.
  4. Logging and audit: CloudTrail vs CloudWatch Logs vs invocation logs.
  5. RAG vs fine-tuning vs prompting.
- **Lighter or mixed:** agents (reports conflict), SageMaker (light), cross-Region inference (one report).
- **Surprises:** Kendra appeared after its closure was announced. Others mentioned AppConfig, Managed Grafana, A2I, App Runner, Outposts and Wavelength.
- **Domain 5:** one 794 scorer said it stayed their weakest area.
- **Question style:**
  - Long stems with two defensible options; one constraint decides.
  - Distractors that pair a real service with an invented feature.
  - "Overhead" can mean build effort or latency.
  - One word, such as "labeled" vs "unlabeled" data, can flip the answer between fine-tuning and continued pre-training.
- **Time:** the beta (85 questions, 205 minutes) was tight. Standard-exam reports range from using all 180 minutes to finishing 30-60 minutes early, and focus dips around question 60. The plan's pacing of 2.2 minutes per question is appropriate.
- **Practice resources:**
  - The free 20-question official set was rated the closest match.
  - One taker said the Official Pretest rarely resembled the exam.
  - A 2026 Tutorials Dojo forum thread called its AIP-C01 set poorly aligned; the vendor said it was revising it.
  - Correlation between practice and real scores is weak: 75-85% on Udemy sets led to 760-764, and a 60% pretest led to 779.
- **Study time:** experienced engineers reported 20-60 hours and scores of 750-794. 50 hours is workable but leaves a thin margin, so the plan's 800 personal buffer is sensible.

## Fact-check summary

| Claim in plan | Result |
|---|---|
| Exam format, scoring, price, counts | Correct |
| Only multiple-choice and multiple-response items | Correct; the plan now states it |
| Step Functions: Express is request-response only | Correct. Express also caps runs at 5 minutes, and `.sync`/`.waitForTaskToken` depend on the target service. Fixed |
| Guardrails async streaming: unchecked chunks, no masking | Correct |
| Agents Classic closed July 30, 2026 | Correct. "Existing" means activity in the last 12 months. Fixed |
| Managed KBs "always use hybrid" | Paraphrase only. Managed search picks the strategy and has no override. Fixed |
| Custom-KB hybrid search needs a supported store | Correct. Supported stores are RDS, OpenSearch Serverless and MongoDB. Added |
| `.metadata.json` sidecar | Correct. The limit is 10 KB, and dates should be NUMBER for range filters. Added |
| Deleting a KB keeps its vector store | Correct |
| Kendra and Q Business "legacy" | Both closed to new customers in July 2026 and are still in scope. Fixed |
| "Amazon Quick" | Renamed **AWS Quick** on Nov 9, 2026. Fixed |
| Q Developer | IDE plugins reach end of support on Apr 30, 2027; Kiro is the successor. Fixed |
| Stateless Lambda vs ECS MCP | MCP went stateless in July 2026; the decision is now about runtime limits and long-lived connections. Fixed |
| Latency-optimized inference | Still a preview for a few older models; the Priority tier is the current lever. Fixed |
| Cross-Region inference | Correct. Added geographic vs global profiles, SCPs for destination Regions, and that profiles don't apply to Provisioned Throughput |
| Tenant blog post | Exists, but it is mainly about retrieval instructions and says they are not an authorization boundary. Fixed |
| ESL +30 before registering; teen consent | Correct |
| Skill Builder $29/month; 50% benefit | Correct |

## Not verified

- That Official Practice Exam retakes reuse the same questions. Skill Builder pages are JavaScript-rendered.
- The Official Pretest's length and timing. A single community post says 75 questions in 180 minutes.
- Which Udemy AIP-C01 practice sets are by Maarek or Kane, and how many full 75-question sets each contains. Listings conflict, so check before buying.
- Any limit on the number of reschedules. Reported on re:Post, not in AWS policy text.
- Break rules for online vs test-centre delivery.

## Sources

**Official**
- [Exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html): [Domain 1](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain1.html), [2](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain2.html), [3](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain3.html), [4](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain4.html), [5](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01-domain5.html), [in-scope services](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/aip-01-in-scope-services.html)
- [Bedrock service tiers](https://docs.aws.amazon.com/bedrock/latest/userguide/service-tiers-inference.html), [managed KB](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html), [Kendra availability](https://docs.aws.amazon.com/kendra/latest/dg/kendra-availability-change.html), [AWS Quick rename](https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-quick-aws-quick/), [Q Developer IDE end of support](https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/q-developer-ide-end-of-support.html), [MCP went stateless](https://aws.amazon.com/blogs/architecture/mcp-went-stateless-is-your-aws-mcp-server-deployment-well-architected), [AWS Certification FAQ (rescheduling)](https://aws.amazon.com/certification/faq/)

**Candidate reports**
- [Greciano (beta)](https://christiangreciano.com/blog/posts/2026/1/0013_how-i-passed-aws-aip-genai-dev-pro-beta/)
- [builder.aws.com: what the blueprint doesn't reveal](https://builder.aws.com/content/3DOj66CFOoXhCRAniLyNb8xjLwZ/the-aws-generative-ai-professional-exam-what-the-blueprint-doesnt-reveal)
- [Future Architect (794)](https://future-architect.github.io/articles/20260721a/)
- [Qiita (779)](https://qiita.com/sol_na/items/453840a853edc6dfdbba)
- [Qiita (764)](https://qiita.com/ssakita/items/265e491d8a3547153db0)
- [Zenn suit9](https://zenn.dev/suit9/articles/795d73e1780bcb?locale=en)
- [Classmethod (beta)](https://dev.classmethod.jp/articles/aws-certified-generative-ai-developer-professional-aip-c01-exam-pass-report/)
- [dev.to: real questions](https://dev.to/aws-builders/how-i-passed-the-aws-certified-generative-ai-developer-professional-exam-real-questions-real-4n81)
- [dev.to: Question 55](https://dev.to/aws-builders/question-55-30-minutes-left-how-i-prepared-for-the-aws-genai-developer-professional-exam-5498)
- [Tutorials Dojo forum thread](https://portal.tutorialsdojo.com/forums/discussion/practice-test-needs-revamp/)
