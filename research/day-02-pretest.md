# Day 02 research — Official Pretest

**Checked:** 2026-12-07. **Scope:** assessment access, simulation and diagnostic handling for [Day 02](../plan.md#day-02--official-pretest-3-h). Public-source research is complete with the account checks below explicitly pending. No assessment was launched, purchased or answered.

## Scope and existing evidence

The roadmap assigns **three uninterrupted hours to the assessment**, with explanation review in the first 20 minutes of Day 03 and its recap block. Its exit test is: **Save first-attempt results and flag time-pressure misses.** [Roadmap](../plan.md#day-02--official-pretest-3-h)

Day 01 [instructions](../lessons/day-01.md) and a [blank diagnostic template](../assessments/day-01-diagnostic-template.md) are present, but no completed Day 01 result or learner error log is saved. Day 01 results and its three weakest tasks are **pending**, not zero scores. Day 02 results are also pending. The lesson provides a confidence-label crosswalk and a procedure that works without those results.

Day 02 is a diagnostic across the blueprint; no technical skill or appendix entry is assigned exclusively to it in the matrix. Intended diagnostic scope is D1 tasks 1.1–1.6, D2 2.1–2.5, D3 3.1–3.4, D4 4.1–4.3 and D5 5.1–5.2. Actual item-to-skill mappings remain pending. A full-length test does not prove that it sampled every skill or appendix service.

## Sources and claim checks

All sources below were checked on **2026-12-07**. Section names identify the exact evidence to revisit; catalog reachability is qualified separately.

| Ref | Exact source and section | Supported claim | Constraints / open checks |
|---|---|---|---|
| R1 | [AWS certification page](https://aws.amazon.com/certification/certified-generative-ai-developer-professional/), **Exam overview** and **Prepare for the exam**, steps 2 and 4 | Current certification exam: 75 questions, 180 minutes. AWS positions the Pretest to identify knowledge gaps and the Practice Exam to assess readiness. | Certification-exam duration does not establish the enrolled pretest's timer. English page used; some localized pages still describe a pretest at step 4. |
| R2 | [AWS exam guide](https://docs.aws.amazon.com/aws-certification/latest/ai-professional-01/ai-professional-01.html), **Exam content** and **Content outline** | Weights 31/26/20/12/11; multiple-choice/multiple-response rules; unanswered is incorrect; no guessing penalty. Real exam has 65 scored plus 10 unidentified unscored items; 100–1,000 scale and 750 threshold. | Do not assume that a practice assessment reproduces the scored/unscored split or score scale. No raw-to-scaled conversion. Domain weights are not task weights or guaranteed practice-set counts. |
| R3 | [AIP-C01 Skill Builder path](https://skillbuilder.aws/category/exam-prep/generative-ai-developer-professional-AIP-C01), linked by R1's **Follow the 4-step plan** | AWS's current navigation entry point for exam preparation. | HTTP 200 / JavaScript shell; catalog cards and enrolled availability could not be inspected. |
| R4 | [Direct English Official Pretest](https://skillbuilder.aws/learn/24FDAZ9UKG/official-pretest-aws-certified--generative-ai-developer--professional-aipc01--english/VFBSB1C83U), course URL | Direct pretest URL is reachable without an HTTP redirect. | Only a generic AWS Skill Builder / JavaScript-required shell is exposed publicly here. Course identity, current version, count, timer, modes, feedback and launch must be confirmed after sign-in; URL reachability alone is not content or entitlement verification. |
| R5 | [Direct English Official Practice Exam](https://skillbuilder.aws/learn/HNPB91W7JE/official-practice-exam-aws-certified-generative-ai-developer--professional-aipc01--english/WQAJK2UA19), course URL | Separate practice-exam URL, already reserved in the roadmap for Day 26. | Same JavaScript-shell limitation. No questions were opened; format and retake/overlap behavior remain unverified. |
| R6 | [AWS digital training](https://aws.amazon.com/training/digital/), **Start your learning journey**; [subscription comparison](https://skillbuilder.aws/subscriptions), **AWS Certification Official Pretests and Practice Exams** | AWS advertises the monthly individual plan at USD 29 and full exam-preparation resources. Indexed subscription comparison identifies official full-length pretests/practice exams as subscription resources. | Subscription comparison itself returns a JavaScript shell to direct retrieval. Budget for a paid individual entitlement or assigned Team access; confirm the selected assessment's entitlement before paying. No claim of a free trial or promotion. Follow-up recheck, 2026-12-07: the [exam-preparation page](https://aws.amazon.com/certification/certification-prep/), **Available with a subscription**, lists Official Practice Exams but no Pretests; the R1 page's steps 2 and 4 carry no free/subscription label. The Pretest's entitlement is therefore an account check, not a verified published fact. |
| R7 | [AWS Training FAQ](https://aws.amazon.com/training/faqs/), **Digital Training → How do I access free digital training?** and **Individual subscription → What is… / How is…priced? / Does…auto-renew? / How do I login…? / Can I purchase…using…Organization SSO?** | Builder ID is the individual sign-in route; organizations can use their sign-in route for Team access. Monthly subscription USD 29; annual USD 449. Annual adds Digital Classroom; monthly already includes exam preparation. Subscriptions renew automatically; individual purchase cannot use Organization SSO. | Recheck checkout price, applicable taxes, assigned access and billing dates. No annual upgrade is needed solely for this assessment. No purchase authorized or made. |
| R8 | [Tutorials Dojo AIP-C01 course](https://portal.tutorialsdojo.com/courses/aws-certified-generative-ai-developer-professional-aip-c01-practice-exams/), **Course Description** and **Course Content → Timed Mode** | Independent paid candidate fallback with timed sets, end-of-set explanations and reports. Public outline lists separate timed Sets 1 and 2. Randomized mode draws from the shared bank. | Product page contains stale marketing about AWS's official tests. It cannot establish AWS scope, scoring, quality equivalence or question frequency. Enrolled timing and bank overlap require confirmation. |
| R9 | [Tutorials Dojo administrator's set-count reply](https://portal.tutorialsdojo.com/forums/discussion/how-many-practice-tests-does-this-tutorials-dojo-practice-exams-have-in-total/), **Nikee-TutorialsDojo, 15 Apr 2026** | Vendor administrator states Set 1 = 75, Set 2 = 75, diagnostic = 10 and then-current Set 3 = 51 questions. Supports choosing Sets 1 and 2 as candidate full-length reservations. | Older reply; current outline includes additional sets without verified counts. Reconfirm the purchased version. Do not substitute its short diagnostic, assume every set has 75, or assume cross-mode items are unique. |

R9 was readable by direct HTTP retrieval; the web reader could not consistently open it. R4 was also checked with a direct Python standard-library HTTP request: status 200, exact final URL retained, generic title only. A browser-rendering attempt failed because the browser access host was unavailable. No authenticated course metadata or account state was observed.

## Implementation of the study procedure

The pacing checkpoints, confidence scale, four error categories and weighted priority formula in the [lesson](../lessons/day-02.md) are **local study methods**, not AWS scoring rules or measured claims about the pretest. They preserve the roadmap's existing 55/110/165-minute checkpoints and 15-minute review reserve for a 75-item, 180-minute simulation.

The result template separates reported domain feedback from learner-derived counts. Missing feedback stays pending or explicitly unavailable. A task/skill is assigned only after checking its full official statement and examples in the [official domain sources](README.md#official-source-register); ambiguous mappings remain pending. No new technical behavior is taught or certified by this assessment guide.

## Account checks before the timed sitting

| Check | Current state | Action |
|---|---|---|
| Day 01 first-attempt summary / weak tasks | Pending | Add sanitized evidence if it exists; keep it separate from Day 02. Do not retake Day 01 as a substitute. |
| Pretest title, AIP-C01 version and selected language | Pending | Confirm the enrolled listing says **Official Pretest**, not **Official Practice Exam**. |
| Entitlement: free, Individual subscription or assigned Team access | Pending | Sign in with the identity holding access; check whether Skill Builder shows the Pretest as free or subscription and verify launch eligibility without starting an attempt. |
| Actual item count, timer, timed mode and feedback timing | Pending | Read launch instructions. Plan 180 minutes for the assessment; record any mismatch before starting. |
| Navigation/marking and permitted scratch notes | Pending | Use only features and notes permitted by the platform. No invented control names. |
| Pretest / practice-exam bank overlap and retake rules | Unverified | Preserve first attempts; treat recognized items as exposed evidence. No claim that distinct titles guarantee disjoint questions. |
| Independent Sets 1 and 2, if needed | Pending | Confirm 75 questions each, 180-minute simulation and separate untouched sets; isolate their bank from daily drills. |
| Results, report format and observed domain/task performance | Pending | Learner must sit the assessment. No score, ranking or completion can be supplied from documentation. |

Access failure blocks the official sitting, not the creation of these instructions. The roadmap fallback is usable only after its full-length and freshness checks pass. If neither route is available, record Day 02 as blocked for the learner and keep its result pending; do not consume Day 26 or invent an assessment.

## Artifacts and limits

- [Day 02 study instructions](../lessons/day-02.md).
- [First-attempt result and analysis template](../assessments/day-02-result.md).
- [Verification and findings](../reviews/day-02-review.md).

No AWS resources, model calls, code labs, original question set or assessment answers are needed for this day. The technical Domain 5 research and full appendix audit remain pending independently of this assessment-access research.
