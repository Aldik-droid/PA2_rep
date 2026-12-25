# Product backlog (PA2, component B)

Project: LLM-Assisted Web Accessibility Auditor with Automated Fix Suggestions: Comparison with axe-core and Lighthouse
Team: Omar Aktoty, Zharylkassyn Aldiyar, Tagishev Aldiyar (SE-2402)

Version: 1.0. The same items must be entered on the project task board. The file backlog.csv can be imported.

The backlog is ordered. Items with the priority Must are the minimum viable product (MVP). The riskiest item BI-13 is ordered early because it is the riskiest. Its proof of concept was done in the PA2 week (folder poc); the production version is scheduled in Sprints 3 to 5. The items BI-06, BI-19, BI-20, and BI-24 were raised to Must because the evaluation of the research questions cannot run without them. Owners are proposals taken from Table III of the report, balanced so that each member has about 48 hours, and must be confirmed by the team.

| Order | Item | Requirement | Title | Priority | Estimate (h) | Proposed owner | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | BI-01 | FR-4, NFR-4 | Repository layout, CI pipeline (format, type check, tests) and fixture set of 12 pages with seeded violations | Must | 8 | Tagishev Aldiyar | To do |
| 2 | BI-05 | FR-4 | audit-worker: render the page with PageRenderer, scan with axe-core, store rule id, impact, selector, versions | Must | 10 | Zharylkassyn Aldiyar | To do |
| 3 | BI-11 | FR-8 | patch-coordinator: PatchValidator with patch schema, selector scope, rejection of scripts and event handlers | Must | 8 | Tagishev Aldiyar | To do |
| 4 | BI-13 | FR-10 | patch-coordinator: CandidateApplier and RescanVerifier on an isolated copy, regression decision (proof of concept) | Must | 14 | Tagishev Aldiyar | To do |
| 5 | BI-02 | FR-1 | api-server: URL submission endpoint, job creation, status endpoint | Must | 4 | Zharylkassyn Aldiyar | To do |
| 6 | BI-03 | FR-2 | api-server: HTML upload endpoint with size and type checks | Must | 3 | Omar Aktoty | To do |
| 7 | BI-04 | FR-3 | api-server: InputGuard with URL validation, DNS and redirect checks, connection-time blocking, 20 negative fixtures | Must | 10 | Zharylkassyn Aldiyar | To do |
| 8 | BI-26 | NFR-6 | audit-worker: render timeout, resource limits, queue continues after a failed job | Must | 4 | Zharylkassyn Aldiyar | To do |
| 9 | BI-07 | FR-5 | patch-coordinator: ContextBuilder and ContextualReviewer for alt text, link purpose, labels (also on clean scans) | Must | 12 | Tagishev Aldiyar | To do |
| 10 | BI-09 | FR-6 | Finding labels (scanner-confirmed, model-suggested, human-confirmed) in data model and API | Must | 4 | Omar Aktoty | To do |
| 11 | BI-12 | FR-9 | Diff generation and diff display | Must | 4 | Omar Aktoty | To do |
| 12 | BI-10 | FR-7 | Explanation of each finding (impact, element, evidence, rationale) with context link | Must | 8 | Omar Aktoty | To do |
| 13 | BI-22 | NFR-2 | Server-side credential handling and bundle secret scan in CI | Must | 2 | Omar Aktoty | To do |
| 14 | BI-23 | NFR-3 | Redaction of sensitive content before model requests and 24 hour retention job | Must | 6 | Omar Aktoty | To do |
| 15 | BI-17 | FR-14 | ExportService: original HTML, corrected HTML, diff, JSON result with schema | Must | 6 | Omar Aktoty | To do |
| 16 | BI-27 | FR-1, FR-7, FR-14 | web-client: SubmitView, ReportView with explanations and export buttons | Must | 14 | Omar Aktoty | To do |
| 17 | BI-06 | FR-4 | audit-worker: Lighthouse accessibility run and merge into the report | Must | 6 | Zharylkassyn Aldiyar | To do |
| 18 | BI-24 | NFR-4 | Record scanner versions, model identifier, prompt identifier, patch outcome for every run | Must | 3 | Zharylkassyn Aldiyar | To do |
| 19 | BI-19 | FR-16 | RunRecorder: tokens, cost, duration, active review time, export of run records | Must | 8 | Tagishev Aldiyar | To do |
| 20 | BI-20 | FR-17 | benchmark-runner: four configurations, repetitions, run records | Must | 12 | Zharylkassyn Aldiyar | To do |
| 21 | BI-31 | FR-6 | api-server: minimal approve or reject call that sets human-confirmed | Must | 3 | Omar Aktoty | To do |
| 22 | BI-15 | FR-12 | web-client ReviewView and ReviewQueue: approve or reject with timestamp | Should | 8 | Omar Aktoty | To do |
| 23 | BI-16 | FR-13 | web-client ComparisonView: scanner findings and contextual findings side by side | Should | 5 | Omar Aktoty | To do |
| 24 | BI-14 | FR-11 | Limit of 2 repair attempts per issue group and requires-review status | Should | 3 | Tagishev Aldiyar | To do |
| 25 | BI-08 | FR-5 | Rendered screenshots as extra input for image checks | Should | 6 | Zharylkassyn Aldiyar | To do |
| 26 | BI-21 | NFR-1 | Measure and tune audit time on 10 benchmark pages | Should | 5 | Zharylkassyn Aldiyar | To do |
| 27 | BI-25 | NFR-5 | Keyboard use and labelled controls in the web-client, self-audit with axe-core | Should | 6 | Omar Aktoty | To do |
| 28 | BI-18 | FR-15 | Re-run the audit on exported corrected HTML | Could | 3 | Omar Aktoty | To do |
| 29 | BI-28 | scope exclusion | Auditing of authenticated pages | Won't | 0 | none | To do |
| 30 | BI-29 | scope exclusion | Automatic deployment of fixes to a production website | Won't | 0 | none | To do |
| 31 | BI-30 | scope exclusion | Issuing a conformance certificate | Won't | 0 | none | To do |

Totals by priority (hours)

| Priority | Items | Hours |
| --- | --- | --- |
| Must | 21 | 149 |
| Should | 6 | 33 |
| Could | 1 | 3 |
| Won't | 3 | 0 |
| All | 31 | 185 |

Hours of Must items by owner

| Owner | Must hours |
| --- | --- |
| Omar Aktoty | 50 |
| Zharylkassyn Aldiyar | 49 |
| Tagishev Aldiyar | 50 |

Coverage check. Every requirement FR-1 to FR-17 and NFR-1 to NFR-6 of A_SRS.md appears in the column Requirement of at least one item. The Won't items record the scope exclusions of the report and have no estimate.

Capacity. The Must items need 149 hours. The comparison with the available hours of the team is in G_effort_and_sprint_plan.md. The Should items and the Could item (36 hours) are a stretch goal and are not in the sprint plan.
