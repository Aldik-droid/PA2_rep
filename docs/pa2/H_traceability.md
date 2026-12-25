# Traceability table (PA2, component H)

Project: LLM-Assisted Web Accessibility Auditor with Automated Fix Suggestions: Comparison with axe-core and Lighthouse
Version: 1.0. Sources: A_SRS.md (requirements and tests), B_product_backlog.md (items), D_architecture.md (components).

Test status: Implemented means that an automated test exists in the folder poc (proof of concept). Planned means that the test is part of the backlog item and does not exist yet. Stretch means that the backlog item is not in the sprint plan (see G_effort_and_sprint_plan.md).

| Requirement | Backlog item | Architecture component | Test | Test status |
| --- | --- | --- | --- | --- |
| FR-1 | BI-02, BI-27 | web-client (SubmitView), api-server (JobController) | T-FR-1 | Planned |
| FR-2 | BI-03 | api-server (JobController) | T-FR-2 | Planned |
| FR-3 | BI-04 | api-server (InputGuard) | T-FR-3 | Planned |
| FR-4 | BI-01, BI-05, BI-06 | audit-worker (PageRenderer, RuleScanner) | T-FR-4 | Implemented for axe-core on fixtures; Lighthouse planned |
| FR-5 | BI-07 | patch-coordinator (ContextBuilder, ContextualReviewer), model-adapter | T-FR-5 | Planned |
| FR-6 | BI-09, BI-31 | api-server (ReportService), audit-store | T-FR-6 | Planned |
| FR-7 | BI-10, BI-27 | patch-coordinator (ContextualReviewer), web-client (ReportView) | T-FR-7 | Planned |
| FR-8 | BI-11 | patch-coordinator (PatchValidator), model-adapter (ResponseParser) | T-FR-8 | Implemented |
| FR-9 | BI-12 | patch-coordinator (CandidateApplier), web-client (ReportView) | T-FR-9 | Implemented |
| FR-10 | BI-13 | patch-coordinator (CandidateApplier, RescanVerifier), audit-worker (RuleScanner) | T-FR-10 | Implemented |
| FR-11 | BI-14 | patch-coordinator (RescanVerifier) | T-FR-11 | Stretch, planned |
| FR-12 | BI-15 | web-client (ReviewView), patch-coordinator (ReviewQueue) | T-FR-12 | Stretch, planned |
| FR-13 | BI-16 | web-client (ComparisonView) | T-FR-13 | Stretch, planned |
| FR-14 | BI-17, BI-27 | api-server (ExportService), object-storage | T-FR-14 | Planned |
| FR-15 | BI-18 | api-server (JobController) | T-FR-15 | Stretch, planned |
| FR-16 | BI-19 | api-server (RunRecorder), audit-store | T-FR-16 | Planned |
| FR-17 | BI-20 | benchmark-runner | T-FR-17 | Planned |
| NFR-1 | BI-21 | audit-worker, job-queue | T-NFR-1 | Stretch, planned |
| NFR-2 | BI-22 | api-server, model-adapter (ProviderClient) | T-NFR-2 | Planned |
| NFR-3 | BI-23 | patch-coordinator (ContextBuilder, with redaction), object-storage | T-NFR-3 | Planned |
| NFR-4 | BI-01, BI-24 | api-server (RunRecorder), audit-store | T-NFR-4 | Planned |
| NFR-5 | BI-25 | web-client | T-NFR-5 | Stretch, planned |
| NFR-6 | BI-26 | audit-worker (PageRenderer), job-queue | T-NFR-6 | Planned |

Explanation of cells. There are no empty cells. Every test identifier exists in A_SRS.md. The status Planned means that the test will be written in the sprint of the backlog item, and the status Stretch means that the item is outside the sprint plan, so its test is written only if the item is done.

Reverse check (each architecture component serves at least one requirement)

| Component | Requirements |
| --- | --- |
| web-client | FR-1, FR-7, FR-9, FR-12, FR-13, NFR-5 |
| api-server | FR-1, FR-2, FR-3, FR-6, FR-14, FR-15, FR-16, NFR-2, NFR-4 |
| job-queue | NFR-1, NFR-6 |
| audit-worker | FR-4, FR-10, NFR-1, NFR-6 |
| patch-coordinator | FR-5, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, NFR-3 |
| model-adapter | FR-5, FR-8, NFR-2 |
| audit-store | FR-6, FR-16, NFR-4 |
| object-storage | FR-14, NFR-3 |
| benchmark-runner | FR-17 |
