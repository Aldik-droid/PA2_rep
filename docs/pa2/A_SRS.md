# Software Requirements Specification (PA2, component A)

Project: LLM-Assisted Web Accessibility Auditor with Automated Fix Suggestions: Comparison with axe-core and Lighthouse
Team: Omar Aktoty, Zharylkassyn Aldiyar, Tagishev Aldiyar (SE-2402)
Supervisor: Talapiden Kulyash
Version: 1.0. Priorities match B_product_backlog.md.

1. Scope

The system is a web service. A developer submits one public URL or one HTML file. The service scans the rendered page with axe-core and Lighthouse, runs a contextual model review, explains each finding in plain language, proposes a constrained code change, checks the change by scanning again, and exports the result. Authenticated pages, automatic deployment to production, and conformance certificates are out of scope. This document rewrites the rough requirements R1 to R12 of the Project Sketch and the requirements FR1 to FR9 and NFR1 to NFR4 of the report as testable requirements. All numerical targets are proposed, not achieved.

2. Component names used in all PA2 documents and in the source code

web-client: SubmitView, ReportView, ReviewView, ComparisonView.
api-server: InputGuard, JobController, ReportService, ExportService, RunRecorder.
job-queue: the queue that separates browser work from interactive requests.
audit-worker: PageRenderer, RuleScanner (axe-core and Lighthouse).
patch-coordinator: ContextBuilder, ContextualReviewer, PatchValidator, CandidateApplier, RescanVerifier, ReviewQueue.
model-adapter: ProviderClient, PromptTemplates, ResponseParser.
audit-store: job metadata, JSON reports, run records.
object-storage: temporary snapshots and exports.
benchmark-runner: command-line tool that runs the four evaluation configurations.

3. Functional requirements

Priority uses MoSCoW. The test column gives the identifier of the automated test or documented manual test that will check the criterion. Source gives the rough requirement of the Project Sketch (R) and the user goal of Sketch 1 (Developer D1 to D5, QA engineer Q1 to Q4, Evaluator E1 to E3).

| ID | Type | Priority | Requirement | Acceptance criterion | Test | Source |
| --- | --- | --- | --- | --- | --- | --- |
| FR-1 | Functional | Must | The system accepts a public HTTP or HTTPS URL and creates an audit job. | A POST request with a valid fixture URL returns status 202 and a job identifier within 2 seconds, and the job status can be read. | T-FR-1 | R1, D1 |
| FR-2 | Functional | Must | The system accepts an uploaded HTML file. | A fixture file of 1 MB is accepted and creates a job. A file of 3 MB and a file of another type are both rejected with an error code and no job is created. | T-FR-2 | R1, D1 |
| FR-3 | Functional | Must | The system rejects malformed addresses and destinations in private networks before any browser request. | At least 20 negative fixtures (malformed URL, loopback, link-local, private range, cloud metadata address, redirect to a private address, changed DNS answer) are all rejected, and the request log shows 0 browser requests for them. | T-FR-3 | R2 |
| FR-4 | Functional | Must | The system scans the rendered page with axe-core and keeps the scan data. | A fixture page with 5 seeded violations produces a report that lists all 5, and each entry has a non-empty rule identifier, impact, element selector, and the scanner version. | T-FR-4 | R3 |
| FR-5 | Functional | Must | The system runs a contextual model review of alternative text, link purpose, and form labels, also when the scanners report no violation. | A fixture with 3 misleading but non-empty alternative texts and a clean scanner result sends all 3 elements to review, which is shown by the request log of the model-adapter test double. | T-FR-5 | R4, D2 |
| FR-6 | Functional | Must | The system labels each finding as scanner-confirmed, model-suggested, or human-confirmed. | In the exported result of a fixture with findings of all three origins, 100% of findings have exactly one of the three labels. | T-FR-6 | R5 |
| FR-7 | Functional | Must | The system explains each finding with user impact, affected element, evidence, and repair rationale. | For 10 fixture findings the four fields are non-empty and every explanation links to a stored page context. | T-FR-7 | R6, D2 |
| FR-8 | Functional | Must | The system accepts a model repair only as a structured patch limited to a target selector. | At least 10 invalid fixtures (wrong schema, missing target selector, script tag, event handler attribute) are all rejected and the original HTML stays unchanged. | T-FR-8 | R7 |
| FR-9 | Functional | Must | The system shows each candidate change as a diff. | For 5 fixture patches the displayed diff equals the expected diff text exactly. | T-FR-9 | R7, D3 |
| FR-10 | Functional | Must | The system applies a candidate patch to an isolated copy, scans it again, and rejects it if a new serious or critical violation appears. | In a set of 10 fixture patches, 5 correct and 5 deliberately harmful, all 5 harmful patches are rejected, at least 4 correct patches are accepted, and the decisions are identical in 3 repeated runs. | T-FR-10 | R8 |
| FR-11 | Functional | Should | The system limits repair to 2 attempts per issue group. | With a model test double that always fails, exactly 2 attempts are recorded and the status becomes requires review. | T-FR-11 | R8 |
| FR-12 | Functional | Should | The reviewer can approve or reject each model suggestion in a queue. | After a click on approve the label becomes human-confirmed. After reject the proposal stays stored. Both decisions have a timestamp. | T-FR-12 | Q1, Q2 |
| FR-13 | Functional | Should | The system shows scanner findings and contextual findings in one comparison view. | For a fixture with 4 scanner findings and 3 model findings the view shows the counts 4 and 3 in two separate groups. | T-FR-13 | Q3 |
| FR-14 | Functional | Must | The system exports the original HTML, the corrected HTML, the diff, and a machine-readable result file. | The result file validates against the published JSON schema, and a re-scan of the exported corrected HTML for 3 supported fixtures gives the same findings as the verified page state. | T-FR-14 | R9, D4, Q4 |
| FR-15 | Functional | Could | The developer can run the audit again on the corrected HTML. | Uploading the exported corrected HTML of a fixture creates a new job whose report has fewer findings than the original report. | T-FR-15 | D5 |
| FR-16 | Functional | Must | The system records tokens, cost, duration, and active review time for every run and exports the run records. | An exported record of one run has non-empty fields for tokens, duration, and cost source, shows human time separately from automated waiting time, and marks any assumed value as assumed. | T-FR-16 | R10, E2, E3 |
| FR-17 | Functional | Must | The benchmark-runner runs the four evaluation configurations (scanner report only, deterministic repair, model without verification, hybrid pipeline). | On a smoke set of 3 pages with 3 repetitions the tool produces 36 run records, one for each combination. | T-FR-17 | E1 |

4. Non-functional requirements

| ID | Type | Priority | Requirement | Acceptance criterion | Test | Source |
| --- | --- | --- | --- | --- | --- | --- |
| NFR-1 | Performance | Should | The system completes a page audit quickly on the declared benchmark environment. | The median time from job creation to finished report over 10 benchmark pages is at most 120 seconds. | T-NFR-1 | R11 |
| NFR-2 | Security | Must | Model credentials stay on the server. | A scan of the built web-client bundle and of all API responses finds 0 matches for the credential pattern of the model provider. | T-NFR-2 | R2 |
| NFR-3 | Privacy | Must | Sensitive page content is removed before a model request and stored page content is deleted after the retention period. | A fixture with 5 sensitive strings (email, phone number, card-like number, name field, token) shows 0 of them in the recorded model request, and stored snapshots are deleted at most 24 hours and 5 minutes after creation. | T-NFR-3 | R2 |
| NFR-4 | Traceability | Must | The system records the versions and settings of every run. | In 20 recorded runs, 100% have non-empty values for the scanner versions, model identifier, prompt identifier, and patch outcome. | T-NFR-4 | R10 |
| NFR-5 | Usability | Should | The auditor interface can be used with the keyboard and has labelled controls. | The 5 main screens can be used from start to finish with the keyboard only, and an axe-core scan of these screens reports 0 serious or critical violations. | T-NFR-5 | R12 |
| NFR-6 | Reliability | Must | A page that does not finish rendering does not block other jobs. | A fixture page that needs 90 seconds ends with the status failed (timeout) within 65 seconds, and the next queued job starts and finishes. | T-NFR-6 | R3 |

Note on FR-6: until the review queue (FR-12) exists, the label human-confirmed is set by the minimal approve or reject API call of backlog item BI-31.

5. Coverage of user goals of Sketch 1

Developer. D1 Submit a URL or an HTML file: FR-1, FR-2. D2 Read a plain-language explanation: FR-5, FR-7. D3 Review a suggested change as a diff: FR-8, FR-9. D4 Download the corrected HTML: FR-14. D5 Re-run the audit after a change: FR-15.
QA engineer. Q1 Review model-suggested findings in a queue: FR-6, FR-12. Q2 Approve or reject a change: FR-12. Q3 Compare scanner and contextual findings: FR-13. Q4 Export machine-readable results: FR-14.
Evaluator. E1 Run the four configurations: FR-17. E2 Record tokens, cost, duration, and review time: FR-16. E3 Export run records: FR-16.
External systems. The target website is read by FR-4 and the LLM provider is used by FR-5 and FR-8.

6. Mapping from the rough requirements of the Project Sketch

R1 to FR-1 and FR-2. R2 to FR-3, NFR-2, NFR-3. R3 to FR-4 and NFR-6. R4 to FR-5. R5 to FR-6. R6 to FR-7. R7 to FR-8 and FR-9. R8 to FR-10 and FR-11. R9 to FR-14. R10 to FR-16 and NFR-4. R11 to NFR-1. R12 to NFR-5.

7. Open points for the team

The model provider is not chosen yet and will be fixed after a small comparison on a development set. The thresholds in FR-10, NFR-1, and NFR-3 are proposed values that the team should confirm. The numbers of fixtures in the acceptance criteria are minimum numbers and may grow.
